(function(){
  'use strict';
  // JS 时间从当前页面导航算起。首屏完成后批量过桥，避免逐条同步调用。
  window.__zzBootMark = function (stage) {
    try { performance.mark('ZZPerf:' + stage); } catch (_) { /* 诊断不阻断启动 */ }
  };
  window.__zzBootMark('boot_start');
  if(!Promise.withResolvers)Promise.withResolvers=function(){let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b;});return {promise,resolve,reject};};
  // Capture script failures before the later scripts (including Store) load.
  const queuedErrors = [];
  let flushing = false, errorToast, hideToast;
  async function flushErrors() {
    if (flushing || !queuedErrors.length || !window.Store?.kvSet) return;
    flushing = true;
    try {
      const previous = await window.Store.kvGet('err-log');
      let entries = Array.isArray(previous) ? previous.slice(-20) : [];
      while (queuedErrors.length) {
        const batch = queuedErrors.splice(0);
        entries = entries.concat(batch).slice(-20);
        try { await window.Store.kvSet('err-log', entries); }
        catch (e) {
          queuedErrors.unshift(...batch);
          queuedErrors.splice(0, Math.max(0, queuedErrors.length - 20));
          break;
        }
      }
    } catch (_) { /* An unavailable log must never report its own failures. */ }
    finally { flushing = false; }
  }
  function report(kind, reason, file, line, column) {
    try {
      const clean = value => String(value || '')
        .replace(/(?:https?|file):\/\/\S+/gi, '[url]')
        .replace(/(?:bearer\s+|sk-|(?:api[_-]?key|x-token|token|password|authorization)["']?\s*[:=]\s*["']?).*/gi, '[redacted]')
        .slice(0, 240);
      const frames = String(reason?.stack || '').match(/[\w.-]+\.js:\d+:\d+/g);
      queuedErrors.push({
        at: new Date().toISOString(), version: window.APP_VERSION || '', kind,
        message: clean(reason?.message || (typeof reason === 'string' ? reason : reason?.name || kind)),
        file: String(file || '').split(/[?#]/)[0].split('/').pop().slice(-80),
        line: Number(line) || 0, column: Number(column) || 0,
        frames: frames ? frames.slice(0, 5) : []
      });
      if (queuedErrors.length > 20) queuedErrors.shift();
      flushErrors();
      if (!errorToast?.isConnected) {
        errorToast = document.createElement('div');
        errorToast.className = 'v7-toast on';
        errorToast.setAttribute('role', 'status');
        errorToast.textContent = '出了点问题（详情已记录在本机日志）';
        errorToast.style.cssText = 'top:calc(env(safe-area-inset-top, 0px) + 12px);bottom:auto;z-index:1000000;white-space:normal;text-align:center;width:max-content;max-width:92vw;pointer-events:none';
        document.body.appendChild(errorToast);
      }
      clearTimeout(hideToast);
      hideToast = setTimeout(() => errorToast.remove(), 3200);
    } catch (_) { /* No recursive error handling. */ }
  }
  window.onerror = (message, file, line, column, error) => {
    report('error', error || message, file, line, column);
    return false;
  };
  window.addEventListener('unhandledrejection', event => report('unhandledrejection', event.reason));
  window.addEventListener('DOMContentLoaded', flushErrors, {once:true});
  function recover(){
    if(window.__storageBlocked)return;
    window.__storageBlocked=true;window.__bootFailed=true;
    document.getElementById('app-splash')?.remove();document.body.classList.add('loaded');
    const box=document.createElement('section');box.style.cssText='position:fixed;inset:0;z-index:999999;padding:24px;background:#fff;color:#222;overflow:auto';
    const title=document.createElement('h2');title.textContent='数据加载暂停';box.appendChild(title);
    const p=document.createElement('p');p.textContent='为保留原有记录，暂不继续写入。请导出备份后重新打开。';box.appendChild(p);
    const b=document.createElement('button');b.textContent='导出原始业务备份';b.onclick=()=>{
      const values={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^travel-app-(business|trips|done-|exp-|note-|list-)/.test(k))values[k]=localStorage.getItem(k);}
      const text=JSON.stringify({recovery:true,values},null,2);
      if(window.AndroidApp?.saveBackup)AndroidApp.saveBackup('逐站-恢复备份.json',text);
      else{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));a.download='逐站-恢复备份.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);}
    };box.appendChild(b);document.body.appendChild(box);
  }
  window.__storageFailure=recover;
  window.addEventListener('error',()=>{if(!window.__appReady)recover();});
  try{
    if(!window.AndroidApp&&localStorage.getItem('travel-app-trips')&&!localStorage.getItem('travel-app-business-v2'))localStorage.setItem('travel-app-migration-notice','1');
    if(location.protocol==='file:'&&window.AndroidApp?.captureLegacy){
      window.__bootFailed=true;
      const data={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('travel-app-'))data[k]=localStorage.getItem(k);}
      const error=AndroidApp.captureLegacy(JSON.stringify(data));if(error)throw Error(error);
      localStorage.removeItem('travel-app-ai');localStorage.removeItem('travel-app-sync-token');localStorage.removeItem('travel-app-update');
      AndroidApp.openCurrent();return;
    }
    if(window.AndroidApp?.legacyData&&!localStorage.getItem('travel-app-origin-migrated')){
      const data=JSON.parse(AndroidApp.legacyData());
      const values={};
      for(const k of Object.keys(data)){
        if(/^travel-app-(trips$|done-|exp-|note-|list-|state-at-)/.test(k)){values[k]=data[k];delete data[k];}
        if(k.startsWith('travel-app-wx-'))delete data[k];
      }
      if(!data['travel-app-business-v2']&&Object.keys(values).length)
        data['travel-app-business-v2']=JSON.stringify({schema:2,values});
      for(const [k,v] of Object.entries(data))if(k.startsWith('travel-app-')&&!['travel-app-ai','travel-app-update','travel-app-sync-token'].includes(k)){
        if(localStorage.getItem(k)===null)localStorage.setItem(k,v);
        if(k==='travel-app-business-v2'&&localStorage.getItem(k)!==v){
          const stored=JSON.parse(localStorage.getItem(k)).values;
          if(Object.keys(values).some(name=>stored[name]!==values[name]))throw Error('迁移校验失败');
        }
      }
      if(values['travel-app-trips'])localStorage.setItem('travel-app-migration-notice','1');
      localStorage.setItem('travel-app-origin-migrated','1');
    }
  }catch(e){recover();window.__bootFailed=true;}
})();
