(function(root){
  'use strict';
  let session={base_url:'',model:'',api_key:'',revision:0};
  // PWA/网页回退：无原生桥时把 AI 配置（含 Key）存 localStorage，刷新/重新打开仍可用；原生 App 有安全存储桥，不走这里
  try{ if(!root.AndroidApp){ const sv=JSON.parse(localStorage.getItem('travel-app-ai-pwa')||'null'); if(sv&&sv.api_key) session={base_url:sv.base_url||'',model:sv.model||'',api_key:sv.api_key,revision:Number(sv.revision)||0}; } }catch(e){}
  const pending=new Map();
  const bridge=()=>root.AndroidApp;
  const HINTS={401:'Key 无效或已失效，请重新填写',403:'当前 Key 无权限使用此模型或额度不足',404:'接口路径或模型名不匹配',429:'请求过于频繁或额度不足，请稍后重试',500:'服务商内部错误',502:'服务商网关异常',503:'服务商暂不可用'};
  // v7.0.0-p11 · AI 适配层：①错误透传 ②最小参数集 ③模型参数适配 ④400 参数自适应重试一次
  const PARAM_RULES=[/^kimi-k3/i,/^kimi-k[\d.]/i,/reasoner/i,/^o[134](?:[-_]|$)/i,/^gpt-5/i,/thinking/i,/^gemini-2\.5-pro/i];
  function temperatureAllowed(model){return !PARAM_RULES.some(function(r){return r.test(String(model||''));});}
  function providerMessage(raw){
    if(!raw)return '';
    let t=String(raw);
    try{const j=JSON.parse(t);const m=(j.error&&(j.error.message||j.error.code))||j.message||'';if(m)t=m;}catch(e){/* 非 JSON，按原文 */}
    t=t.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
    return t.slice(0,140);
  }
  const failure=(status,raw)=>{
    if(!status)return new Error(raw?String(raw).slice(0,140):'网络连接失败，请检查网络与接口地址');
    const pm=providerMessage(raw);
    const err=new Error('HTTP '+status+' · '+(pm||HINTS[status]||'服务商请求未成功'));
    err.status=status;err.raw=raw||'';
    return err;
  };
  function adaptParam(payload,msg){
    const regs=[['temperature',/temperature/i],['top_p',/top[_-]?p\b/i],['presence_penalty',/presence[_-]?penalty/i],['frequency_penalty',/frequency[_-]?penalty/i],['response_format',/response[_-]?format/i],['max_tokens',/max[_-]?tokens?/i]];
    for(const pair of regs){
      const k=pair[0],r=pair[1];
      if(r.test(msg)&&payload[k]!==undefined){
        if(k==='max_tokens')payload.max_tokens=Math.max(32,Math.min(Number(payload.max_tokens)||512,512));
        else delete payload[k];
        return k;
      }
    }
    return '';
  }
  function config(){
    if(bridge()?.aiConfig)return JSON.parse(bridge().aiConfig());
    return {base_url:session.base_url,model:session.model,hasKey:!!session.api_key,revision:session.revision};
  }
  function save(c){
    let u;try{u=new URL(c.base_url);}catch(e){throw Error('请填写完整的 HTTPS 接口地址');}if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash)throw Error('接口须为 HTTPS 地址，不能含账号、查询参数或片段');
    if(!String(c.model||'').trim())throw Error('请填写模型名');
    c={base_url:u.href.replace(/\/+$/,''),model:c.model.trim(),api_key:(c.api_key||'').trim()};
    if(bridge()?.aiSave){const r=JSON.parse(bridge().aiSave(JSON.stringify(c)));if(!r.ok)throw Error(r.error||'Key 保存失败');}
    else{
      if(session.base_url!==c.base_url&&!c.api_key)throw Error('更换地址时须重新填写 Key');
      session={...c,api_key:c.api_key||session.api_key,revision:session.revision+1};
      if(!session.api_key)throw Error('请填写 Key');
      localStorage.setItem('travel-app-ai-meta',JSON.stringify(config()));
      try{localStorage.setItem('travel-app-ai-pwa',JSON.stringify(session));}catch(e){}
    }
    localStorage.removeItem('travel-app-ai');
  }
  function clear(){if(bridge()?.aiClear)bridge().aiClear();session={base_url:'',model:'',api_key:'',revision:session.revision+1};localStorage.removeItem('travel-app-ai');localStorage.removeItem('travel-app-ai-meta');try{localStorage.removeItem('travel-app-ai-pwa');}catch(e){}}
  root.__nativeAI=e=>{
    const p=pending.get(e.id);if(!p)return;
    if(!e.ok){pending.delete(e.id);p.reject(failure(e.status,e.text));return;}
    if(e.text){p.text+=e.text;p.onDelta(p.text);}
    if(e.done){pending.delete(e.id);p.resolve(p.text);}
  };
  function progress(cancel,anchor){
    if(!document.createElement||!document.body)return {update(){},remove(){}};
    const box=document.createElement('aside');if(!box.appendChild)return {update(){},remove(){}};
    box.className='v7-ai-progress';box.setAttribute('role','status');
    const label=document.createElement('p');label.textContent='AI 正在回复…';
    const text=document.createElement('pre'),button=document.createElement('button');button.type='button';button.className='v7-btn-primary';button.innerHTML=root.v7icon('stop','ic-18')+'停止生成';button.onclick=cancel;
    box.appendChild(label);box.appendChild(text);box.appendChild(button);if(anchor?.isConnected){
      anchor.closest('.card')?.querySelector('.v7-ai-error')?.remove();
      anchor.after(box);
    }else document.body.appendChild(box);
    return {update(v){text.textContent=v.slice(-1200);},remove(){box.remove();}};
  }
  function buildPayload(cfg,messages,opts){
    const payload={model:cfg.model,messages:messages,stream:opts.stream!==false,max_tokens:Math.min(opts.max_tokens||2000,6000)};
    if(opts.temperature!=null&&temperatureAllowed(cfg.model))payload.temperature=opts.temperature;
    return payload;
  }
  async function chat(messages,opts={}){
    if(pending.size)throw Error('请先停止当前请求');const cfg=config();if(!cfg.hasKey||!cfg.model||!cfg.base_url)throw Error('请先填写接口、Key 和模型名');
    const u=new URL(cfg.base_url);if(u.protocol!=='https:')throw Error('此版本仅支持 HTTPS 接口，请在设置中更新地址');
    if(!Array.isArray(messages)||messages.length>30||JSON.stringify(messages).length>900000)throw Error('上下文过长，请清空对话或缩短内容');
    const ctl=new AbortController();
    let currentId='';
    const cancel=()=>{ctl.abort();if(currentId)bridge()?.aiCancel?.(currentId);pending.forEach(p=>{try{p.reject(Error('已停止生成，行程未修改'));}catch(e){/* 忽略 */}});pending.clear();};
    const panel=(opts.progress||progress)(cancel,opts.anchor),onDelta=t=>{panel.update(t);opts.onDelta?.(t);};
    const timer=setTimeout(cancel,opts.timeout||90000);
    const payload=buildPayload(cfg,messages,opts);
    const url=cfg.base_url.replace(/\/+$/,'')+(/\/chat\/completions$/.test(cfg.base_url)?'':'/chat/completions');
    try{
      for(let attempt=0;attempt<2;attempt++){
        const id='ai_'+Date.now()+'_'+Math.random().toString(36).slice(2);currentId=id;
        try{
          if(bridge()?.aiRequest){
            return await new Promise((resolve,reject)=>{pending.set(id,{resolve,reject,text:'',onDelta});bridge().aiRequest(id,JSON.stringify(payload));});
          }
          const r=await fetch(url,{method:'POST',redirect:'error',signal:ctl.signal,headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.api_key},body:JSON.stringify(payload)});
          if(!r.ok){let rt='';try{rt=await r.text();}catch(e){/* 忽略 */}throw failure(r.status,rt);}
          if(!r.headers?.get('content-type')?.includes('text/event-stream')){
            const txt=await r.text();if(txt.length>2000000)throw Error('响应过大');const j=JSON.parse(txt);
            const out=j.choices?.[0]?.message?.content;if(typeof out!=='string'||!out)throw Error('响应内容为空或格式不兼容');return out;
          }
          const reader=r.body.getReader(),decoder=new TextDecoder();let text='',buf='',size=0;
          try{while(true){const {value,done}=await reader.read();if(done)break;size+=value.length;if(size>2000000)throw Error('响应过大');buf+=decoder.decode(value,{stream:true});let n;
            while((n=buf.indexOf('\n'))>=0){const line=buf.slice(0,n).trim();buf=buf.slice(n+1);if(!line.startsWith('data:'))continue;
              const raw=line.slice(5).trim();if(raw==='[DONE]')continue;const j=JSON.parse(raw);text+=j.choices?.[0]?.delta?.content||'';onDelta(text);}
          }}finally{await reader.cancel();}
          if(!text)throw Error('AI 未返回正文');return text;
        }catch(e){
          if(ctl.signal.aborted)throw Error('已停止或请求超时，行程未修改');
          if(attempt===0&&e&&e.status===400){
            const adapted=adaptParam(payload,String(e.message||e.raw||''));
            if(adapted){try{console.log('AI adapt retry: removed/fixed '+adapted);}catch(x){/* 忽略 */}continue;}
          }
          throw e;
        }
      }
      throw Error('服务商请求未成功');
    }catch(e){if(ctl.signal.aborted)throw Error('已停止或请求超时，行程未修改');throw e;}
    finally{clearTimeout(timer);pending.delete(currentId);panel.remove();}
  }
  root.TravelAI={config,save,clear,chat,failure,temperatureAllowed};
})(window);
