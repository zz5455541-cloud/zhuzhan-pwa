/* 逐站 core · money, dates, validation and transactional business storage */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.TravelCore = api;
})(typeof window === 'object' ? window : globalThis, function () {
  'use strict';
  const clone = x => JSON.parse(JSON.stringify(x));
  const uid = () => 'z' + Date.now().toString(36) + Math.random().toString(36).slice(2, 11);
  const statePrefixes = ['done', 'exp', 'note', 'list'];
  const stateKey = (kind, name) => 'travel-app-' + kind + '-' + name;
  function fen(value) {
    const s = String(value == null ? '' : value).trim();
    if (!/^\d{1,10}(?:\.\d{1,2})?$/.test(s)) throw new Error('金额须为非负数，最多两位小数');
    const [a,b=''] = s.split('.');
    const n = Number(a) * 100 + Number(b.padEnd(2,'0'));
    if (!Number.isSafeInteger(n) || n > 99999999999) throw new Error('金额过大');
    return n;
  }
  function oldFen(value) {
    if (!Number.isFinite(Number(value)) || Number(value) < 0) throw new Error('旧金额无效');
    return fen(Number(value).toFixed(2));
  }
  function dateOK(s) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    const [y,m,d] = s.split('-').map(Number), x = new Date(Date.UTC(y,m-1,d));
    return x.getUTCFullYear()===y && x.getUTCMonth()===m-1 && x.getUTCDate()===d;
  }
  function addDays(s,n) {
    if (!dateOK(s) || !Number.isInteger(n)) throw new Error('日期无效，请检查年月日');
    const [y,m,d]=s.split('-').map(Number), x=new Date(Date.UTC(y,m-1,d+n));
    return x.toISOString().slice(0,10);
  }
  const timeOK = s => typeof s==='string' && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(s);
  function minutes(s) { if(!timeOK(s))throw new Error('时间须为 00:00–23:59');return Number(s.slice(0,2))*60+Number(s.slice(3)); }
  function cn(s) {
    if (/^\d+$/.test(s)) return Number(s);
    const m={'零':0,'〇':0,'一':1,'二':2,'两':2,'三':3,'四':4,'五':5,'六':6,'七':7,'八':8,'九':9};
    if (s==='十') return 10;
    if (s.includes('十')) {const [a,b]=s.split('十'); return (a ? m[a] : 1)*10+(b?m[b]:0);}
    return m[s] ?? null;
  }
  function dayText(text) {
    const s=String(text||''), marks=[];
    const re=/(凌晨|早上|上午|中午|下午|晚上)?\s*([零〇一二两三四五六七八九十\d]{1,3})(?:[点时]|[:：])(半|一刻|三刻|[零〇一二两三四五六七八九十\d]{1,3}(?:分)?)?/g;
    let m;
    while((m=re.exec(s))){
      if(s[m.index+m[0].length]==='点')continue;
      let h=cn(m[2]), tail=(m[3]||'').replace('分','');
      let min=tail==='半'?30:tail==='一刻'?15:tail==='三刻'?45:tail?cn(tail):0;
      if ((m[1]==='下午'||m[1]==='晚上') && h<12)h+=12;
      if (m[1]==='中午'&&h<=3)h+=12;
      if (m[1]==='凌晨'&&h===12)h=0;
      if(h==null||min==null||h<0||h>23||min<0||min>59)throw new Error('时间无效，请改成 24 小时格式');
      marks.push({at:m.index,end:re.lastIndex,time:String(h).padStart(2,'0')+':'+String(min).padStart(2,'0')});
    }
    return marks.map((m,i)=>{
      const name=s.slice(m.end,marks[i+1]?.at??s.length).trim().replace(/^[，、;；\s]*(?:去|到|在)\s*/,'').replace(/[，。,;；\s]+$/,'');
      return {time:m.time,name,place:name,act:''};
    }).filter(x=>x.name);
  }
  function parseText(raw,today){
    const text=String(raw||'').replace(/\r/g,'').trim();
    if(!text)return null;
    if(text.length>200000)throw new Error('文字过长，请分批导入');
    let date=today;
    const dm=text.match(/(20\d{2})[-/.](\d{1,2})[-/.](\d{1,2})/);
    const dm2=text.match(/(\d{1,2})月(\d{1,2})[日号]?/);
    if(dm)date=dm[1]+'-'+dm[2].padStart(2,'0')+'-'+dm[3].padStart(2,'0');
    else if(dm2)date=today.slice(0,4)+'-'+dm2[1].padStart(2,'0')+'-'+dm2[2].padStart(2,'0');
    if(!dateOK(date))throw new Error('识别的日期不存在，请修改后重试');
    const lines=text.split(/\n+/).map(x=>x.trim()).filter(Boolean),groups=new Map();
    let current=null,title='';
    for(const ln of lines){
      const m=/^(?:D(?:ay)?\s*(\d{1,2})\b|第\s*([一二两三四五六七八九十\d]{1,3})\s*[天日])\s*/i.exec(ln);
      if(m){current=Number(m[1])||cn(m[2]);if(current<1||current>60)throw new Error('天数须在 1–60 天');
        if(!groups.has(current))groups.set(current,[]);groups.get(current).push(ln.slice(m[0].length));}
      else if(current)groups.get(current).push(ln);
      else if(!title&&!/[:：点时]\d|^\d|预算|人均|^\s*D\d/i.test(ln))title=ln.slice(0,60);
    }
    let count=1;
    const dn=text.match(/([一二两三四五六七八九十\d]{1,3})\s*(?:天|日游)/);
    if(dn)count=cn(dn[1])||1;
    if(groups.size)count=Math.max(count,...groups.keys());
    if(count>60)throw new Error('最多支持 60 天，请分段创建');
    let budget=null;
    const plain=text.replace(/[（(][^）)]*[）)]/g,'');
    const total=/(?:总预算|预算|目标)\s*[：:]?\s*[¥￥]?\s*(\d{1,9}(?:\.\d{1,2})?)/.exec(plain);
    let per=/人均\s*[：:]?\s*[¥￥]?\s*(\d{1,9}(?:\.\d{1,2})?)/.exec(plain);
    if(per && /餐|饭|火锅|小吃|门票|房|船|打车|酒店/.test(plain.slice(Math.max(0,per.index-12),per.index+per[0].length+8)))per=null;
    const partyM=/人数\s*[:：]?\s*(\d+)/.exec(plain)||/(?:^|[^\d./-])(\d+)\s*人(?!数|均)/.exec(plain),party=partyM?Number(partyM[1]):1;
    if(party<1||party>20)throw new Error('人数须在 1–20 人');
    if(total||per)budget={currency:'CNY',scale:2,basis:total?'total':'per_person',party_size:party,
      ...(total?{target_total:fen(total[1])}:{target_per_person:fen(per[1])})};
    const days=[];
    for(let i=1;i<=count;i++){
      const seg=groups.size?(groups.get(i)||[]).join(' '):text;
      let stops=dayText(seg);
      if(!stops.length && seg)stops=seg.split(/[\n,，、;；]+/).map(x=>x.trim()).filter(x=>x&&!/^(20\d\d[-/.]|.*预算)/.test(x)).slice(0,12).map((name,j)=>({name,time:String(9+j).padStart(2,'0')+':00',inferred:true}));
      if(!stops.length)stops=[{name:'自由安排',time:'09:00',inferred:true}];
      const d=addDays(date,i-1);
      days.push({date:d,weekday:new Date(d+'T12:00:00').getDay()||7,
        stops:stops.map(x=>({id:uid(),name:x.name,arrive_at:x.time,duration_min:45,ticket:{required:false},_quick:true,timeInferred:!!x.inferred})),legs:[]});
    }
    return {id:uid(),name:title||'手动行程 '+date.slice(5),days,budget,assumptions:['识别结果请核对日期、费用及营业时间'],timezone:Intl.DateTimeFormat().resolvedOptions().timeZone||'Asia/Shanghai',generatedAt:new Date().toISOString(),source:'app-created'};
  }
  function budgetOf(t){
    const b=t&&t.budget;if(!b)return null;
    const party=b.party_size||1;
    if(b.target_total!=null)return Number(b.target_total);
    if(b.target_per_person!=null)return Number(b.target_per_person)*party;
    if(!b.items?.length)return null;
    let total=0;
    for(const it of b.items){if(it.total!=null)total+=Number(it.total);else if(it.per_person!=null)total+=Number(it.per_person)*party;else return null;}
    return total;
  }
  function validateTrip(raw){
    const t=clone(raw);
    if(!t||typeof t.name!=='string'||!t.name.trim()||t.name.length>120)throw new Error('行程名无效');
    if(!Array.isArray(t.days)||!t.days.length||t.days.length>60)throw new Error('行程须包含 1–60 天');
    t.id=typeof t.id==='string'&&/^[\w-]{1,90}$/.test(t.id)?t.id:uid();
    let ids=new Set();
    const str=(v,max=4000)=>{if(typeof v!=='string'||v.length>max)throw new Error('文本字段无效或过长');return v;};
    t.days.forEach(d=>{
      if(!dateOK(d.date))throw new Error('日期无效');
      d.weekday=new Date(d.date+'T12:00:00').getDay()||7;
      if(!Array.isArray(d.stops)||d.stops.length>300)throw new Error('站点列表无效或过长');
      d.stops.forEach(s=>{
        str(s.name,400);if(!timeOK(s.arrive_at))throw new Error('站点时间无效');
        s.id=typeof s.id==='string'&&/^[\w-]{1,90}$/.test(s.id)&&!ids.has(s.id)?s.id:uid();ids.add(s.id);
        if(!Number.isFinite(Number(s.duration_min))||Number(s.duration_min)<0||Number(s.duration_min)>1440)throw new Error('停留时长无效');
        s.duration_min=Number(s.duration_min);s.dayOffset=Number.isInteger(s.dayOffset)&&s.dayOffset>=0&&s.dayOffset<=60?s.dayOffset:0;
        if(s.last_entry&&!timeOK(s.last_entry))throw new Error('最晚入场时间无效');
        if(s.ticket){if(s.ticket.price!=null)s.ticket.price=oldFen(s.ticket.price)/100;if(s.ticket.note!=null)str(s.ticket.note);}
        if(s.geo&&!/^-?\d+(?:\.\d+)?,-?\d+(?:\.\d+)?$/.test(s.geo))delete s.geo;
        if(s.toNext){s.toNext.minutes=Math.min(1440,Math.max(0,Number(s.toNext.minutes)||0));s.toNext.km=Number(s.toNext.km)||0;}
      });
      d.legs=Array.isArray(d.legs)?d.legs:[];
      d.legs.forEach(l=>{l.id=l.id||uid();l.minutes=Math.min(1440,Math.max(0,Number(l.minutes)||0));for(const k of ['from','to','mode','note'])l[k]=String(l[k]||'').slice(0,4000);if(l.price!=null)l.price=oldFen(l.price)/100;});
    });
    if(t.budget){
      const b=t.budget;if((b.currency&&b.currency!=='CNY')||(b.scale!=null&&b.scale!==2))throw new Error('当前支持人民币两位小数，请先转换币种');
      for(const obj of [b,...(b.items||[])])for(const k of ['total','per_person','target_total','target_per_person'])if(obj[k]!=null&&(!Number.isSafeInteger(obj[k])||obj[k]<0))throw new Error('预算字段须为非负整数分');
      if(b.party_size!=null&&(!Number.isInteger(b.party_size)||b.party_size<1||b.party_size>20))throw new Error('人数无效');
    }
    if(t.mapImage&&!/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=\r\n]+$/.test(t.mapImage))delete t.mapImage;
    t.assumptions=Array.isArray(t.assumptions)?t.assumptions.map(x=>String(x).slice(0,4000)):[];
    return t;
  }
  function validateState(x={}){
    const s={done:{},exp:[],notes:{},list:[]};
    if(x.done&&typeof x.done==='object')for(const [k,v] of Object.entries(x.done)){
      if(k==='__proto__'||k==='constructor'||k==='prototype')continue;
      if(typeof v==='boolean'||(typeof v==='number'&&Number.isFinite(v)&&v>=0))s.done[k]=v;
    }
    if(x.exp!=null&&!Array.isArray(x.exp))throw new Error('流水格式无效');
    for(const e of (x.exp||[])){
      if(!dateOK(e.date)||!timeOK(e.time||'12:00'))throw new Error('流水日期或时间无效');
      s.exp.push({...e,id:String(e.id||uid()),amt:oldFen(e.amt)/100,date:e.date,time:e.time||'12:00',
        cat:String(e.cat||'其他'),note:String(e.note||'').slice(0,4000),place:String(e.place||'').slice(0,400)});
    }
    if(x.notes)for(const [d,v] of Object.entries(x.notes)){if(dateOK(d)&&typeof v==='string')s.notes[d]=v.slice(0,200000);}
    if(x.list!=null&&!Array.isArray(x.list))throw new Error('行李清单无效');
    s.list=(x.list||[]).map(a=>({id:String(a.id||uid()),group:a.group==='采购'?'采购':'行李',text:String(a.text||'').slice(0,1000),done:!!a.done}));
    return s;
  }
  function legAfter(d,i){
    const s=d.stops[i],next=d.stops[i+1];
    if(!s||!next)return null;
    const exact=(d.legs||[]).find(l=>l.fromId===s.id&&l.toId===next.id);
    if(exact)return exact;
    if(s.toNext)return s.toNext;
    if(d.legs?.length===d.stops.length||d.legs?.length===d.stops.length-1)return d.legs[i]||null;
    return null;
  }
  function storage(native,onError=()=>{}){
    const envelope='travel-app-business-v2',rollback='travel-app-business-rollback-v2';
    const owned=k=>k==='travel-app-trips'||k==='travel-app-seeded'||/^travel-app-(done|exp|note|list|state-at)-/.test(k);
    let values={},depth=0,staged=null,blocked=false;
    const raw=native.getItem(envelope);
    if(raw){const o=JSON.parse(raw);if(o.schema!==2||!o.values||typeof o.values!=='object')throw new Error('本地数据版本无效，请先导出原始备份');values=o.values;}
    else{
      const keys=[];
      for(let i=0;i<(native.length||0);i++)keys.push(native.key(i));
      if(!keys.length){keys.push('travel-app-trips');const r=native.getItem('travel-app-trips');if(r){for(const t of JSON.parse(r).items||[])for(const p of [...statePrefixes,'state-at'])keys.push(stateKey(p,t.name));}}
      for(const k of keys)if(k&&owned(k)){const v=native.getItem(k);if(v!=null)values[k]=v;}
      // The old origin and the native snapshot already retain the pre-upgrade copy.
      if(!native.getItem('travel-app-origin-migrated')&&!native.getItem(rollback))native.setItem(rollback,JSON.stringify({schema:2,values}));
      native.setItem(envelope,JSON.stringify({schema:2,values}));
    }
    function commit(v){
      if(blocked)throw new Error('存储写入已暂停，请导出备份后重新打开');
      try{const s=JSON.stringify({schema:2,values:v});native.setItem(envelope,s);if(native.getItem(envelope)!==s)throw Error('读回验证失败');values=v;}
      catch(e){blocked=true;onError(e);throw e;}
    }
    return {
      getItem(k){return owned(k)?(staged||values)[k]??null:native.getItem(k);},
      setItem(k,v){if(!owned(k))return native.setItem(k,String(v));if(depth){staged[k]=String(v);return;}const next={...values,[k]:String(v)};commit(next);},
      removeItem(k){if(!owned(k))return native.removeItem(k);const next=depth?staged:{...values};delete next[k];if(!depth)commit(next);},
      batch(fn){if(depth)return fn();staged={...values};depth++;try{const result=fn();commit(staged);return result;}finally{depth--;staged=null;}},
      snapshot(){return clone(values);},
      restore(v){commit(clone(v));},
      rawBackup(){return JSON.stringify({schema:2,values,legacySnapshot:native.getItem(rollback)});},
      markReady(){native.setItem('travel-app-v2-ready','1');}
    };
  }
  return {clone,uid,fen,oldFen,dateOK,addDays,timeOK,minutes,cn,dayText,parseText,budgetOf,validateTrip,validateState,legAfter,storage,stateKey,statePrefixes};
});
