// NAME: NetEase TW
// VERSION: 1.1.0
// DESCRIPTION: Traditional Chinese under Spicy Lyrics via the local NetEase TW helper.
(() => {
  'use strict';
  const marker='data-netease-tw', id='netease-tw-style-v1';
  if(document.getElementById(id))return;
  const style=document.createElement('style');
  style.id=id;
  // Let the renderer measure each translation with its line, leaving lyric text and spans intact.
  style.textContent=[
    '[data-netease-tw]{flex-wrap:wrap!important;}',
    '[data-netease-tw]::after{',
    'content:attr(data-netease-tw)!important;display:block!important;position:static!important;',
    'flex:0 0 100%!important;grid-column:1/-1;width:100%!important;min-width:0;height:auto!important;',
    'box-sizing:border-box!important;margin:.14em 0 .22em!important;padding:0!important;',
    'font-family:"Microsoft JhengHei UI","Microsoft JhengHei","PingFang TC",sans-serif!important;',
    'font-size:max(13px,.54em)!important;font-weight:500!important;font-style:normal!important;',
    'text-align:inherit;direction:ltr;letter-spacing:.02em!important;line-height:1.38!important;',
    'white-space:normal!important;overflow-wrap:anywhere;text-transform:none!important;pointer-events:none;',
    'background:none!important;color:rgba(255,255,255,.75)!important;-webkit-text-fill-color:currentColor!important;',
    'text-shadow:0 1px 4px rgba(0,0,0,.23)!important;transform:none!important;filter:none!important;}',
    '[data-netease-tw]:is(.Active,.active,[aria-current="true"])::after{color:#fff!important;}'
  ].join('\n');
  document.head.append(style);
  const url='http://127.0.0.1:11440/lyrics';
  const ignored='rt,rp,.RomanizedRow,.Romanization,.romanization,.translation,.Translation,.slt-interleaved-translation,.slt-romanization-line,[data-slt-translation]';
  const rowSel='.line:not(.musical-line),.LyricsLine,.LyricLine,[data-lyrics-line]';
  const norm=s=>String(s||'').normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'').replace(/&/g,'and').replace(/[^\p{L}\p{N}]/gu,'');
  const bare=s=>s.replace(/[\[(（][^()\[\]（）]+[\])）]/g,'');
  const notify=s=>{try{window.Spicetify?.showNotification?.('網易雲 · '+s)}catch{}};
  const memo=new WeakMap(), previous=new WeakMap();
  // Only pronounce whole lines made of recognisable, nonlexical sounds.
  // This small local fallback never supplies translations for ordinary words.
  function sound(k){
    if(!k || k.length>96)return '';
    const bits=k.match(/a+h+|o+h+|la|na|hm+|mm+|woo+/g);
    if(!bits || bits.join('')!==k || bits.length>18 || (bits.length<2 && /^(la|na)$/.test(k)))return '';
    return bits.map(b=>({a:'啊',o:'喔',l:'啦',n:'吶',h:'嗯',m:'嗯',w:'嗚'})[b[0]]).join('、');
  }
  const activeSel='.Active,.active,[aria-current="true"]';
  function info(text){
    const key=norm(text), simpler=norm(bare(text));
    return {key,alt:simpler.length>=6 && simpler!==key?simpler:''};
  }
  function read(row) {
    const raw=row.textContent;
    const old=memo.get(row);
    if(old && old.raw===raw)return old;
    let el=row;
    if(row.querySelector(ignored+',.bg-line')){
      el=row.cloneNode(true);
      el.querySelectorAll(ignored+',.bg-line').forEach(e=>e.remove());
    }
    const data={raw,...info(el.textContent)};
    memo.set(row,data);
    return data;
  }
  function combine(a,b){
    return {key:a.key+b.key,alt:(a.alt||b.alt)?(a.alt||a.key)+(b.alt||b.key):''};
  }
  // Multiset Dice over adjacent characters works on syllable spans without word spaces.
  // Keep repeats, so one short refrain cannot stand in for several repetitions.
  function prep(a) {
    const grams=new Map();
    for(let i=1;i<a.length;i++){
      const k=a.slice(i-1,i+1);
      grams.set(k,(grams.get(k)||0)+1);
    }
    return grams;
  }
  function makeIndex(parts){
    const index=new Map();
    for(let i=0;i<parts.length;i++){
      const p=parts[i];
      for(const [id,k] of [[i*2,p.key],[i*2+1,p.alt]]){
        if(!k || k.length>500)continue;
        for(const [gram,num] of prep(k)){
          let list=index.get(gram);
          if(!list)index.set(gram,list=[]);
          list.push(id,num);
        }
      }
    }
    return index;
  }
  function similarities(k,d){
    const common=new Uint16Array(d.parts.length*2);
    for(const [gram,count] of prep(k)){
      const list=d.index.get(gram);
      if(list)for(let j=0;j<list.length;j+=2)common[list[j]]+=Math.min(count,list[j+1]);
    }
    return common;
  }
  function similarity(a,b,n){
    if(a===b)return 1;
    const small=Math.min(a.length,b.length),big=Math.max(a.length,b.length);
    if(!n || small<4 || small/big<.46)return 0;
    const dice=2*n/(small+big-2);
    if(small>=9 && (b.includes(a)||a.includes(b)))return Math.max(dice,.52+.44*small/big);
    return dice;
  }
  function indexRows(raw){
    const rows=raw.filter(r=>r.src&&norm(r.src)).map(r=>({...r,...info(r.src)}));
    // A repeated chorus may have only one labelled occurrence. Reuse only unambiguous captions.
    const translations=new Map();
    for(const r of rows)if(r.zh){
      let z=translations.get(r.key);
      if(!z)translations.set(r.key,z=new Set());
      z.add(r.zh);
    }
    for(const r of rows)if(!r.zh&&translations.get(r.key)?.size===1)r.zh=translations.get(r.key).values().next().value;
    const parts=[];
    for(let j=0;j<rows.length;j++){
      let seq=null,zh=[];
      for(let k=j;k<rows.length && k<j+3;k++){
        const r=rows[k];
        if(!r.zh || (k>j && (r.ms-rows[k-1].ms>6700 || r.ms-rows[j].ms>10500)))break;
        seq=seq?combine(seq,r):r;
        zh.push(r.zh);
        parts.push({key:seq.key,alt:seq.alt,zh:zh.join('　'),start:j,end:k+1,ms:rows[j].ms});
      }
    }
    return {rows,parts,index:makeIndex(parts),cache:new Map()};
  }
  function candidates(a,d){
    if(!a.key||a.key.length>500)return [];
    const key=a.key+'|'+a.alt;
    if(d.cache.has(key))return d.cache.get(key);
    const results=[],full=similarities(a.key,d),alt=a.alt?similarities(a.alt,d):full;
    for(let i=0;i<d.parts.length;i++){
      const b=d.parts[i];
      let sim=similarity(a.key,b.key,full[i*2]);
      if(a.alt||b.alt)sim=Math.max(sim,.969*similarity(a.alt||a.key,b.alt||b.key,alt[i*2+(b.alt?1:0)]));
      if(sim>=.44)results.push({...b,sim});
    }
    if(d.cache.size>950)d.cache.clear();
    d.cache.set(key,results);
    return results;
  }
  function slices(zh,n){
    if(n===1)return [zh];
    const chunks=zh.split(/(?<=[，。！？；、…])\s*|[　\n]+/u).map(x=>x.trim()).filter(Boolean);
    if(chunks.length===n && chunks.every(c=>/\p{Script=Han}/u.test(c)))return chunks;
    // No natural punctuation boundary. Keep one intact translation under the group.
    return Array(n-1).fill('').concat(zh);
  }
  function align(texts,d,now,active){
    const n=texts.length,m=d.rows.length;
    const captions=Array(n).fill('');
    if(!n||!m||n>1200)return captions;
    const width=m+1;
    const scores=new Float32Array((n+1)*width);
    const trace=new Int32Array(scores.length);
    const links=[];
    // A visible window may start or end anywhere. Interior gaps cost a little, so
    // strong neighbours disambiguate choruses without shifting after an omitted line.
    for(let i=1;i<=n;i++){
      const off=i*width;
      scores[off]=scores[off-width]-.4;
      for(let j=1;j<=m;j++)scores[off+j]=scores[off-width+j]-.4;
      let group=texts[i-1];
      for(let count=1;count<=Math.min(3,i);count++){
        if(count>1)group=combine(texts[i-count],group);
        if(!group.key)continue;
        const from=i-count;
        for(const c of candidates(group,d)){
          const size=c.end-c.start;
          if(count>1 && (size!==1 || c.sim<.87 || group.key.length<8 ||
             texts.slice(from,i).some(t=>!t.key || t.key.length/group.key.length<.09)))continue;
          const shorter=Math.min(group.key.length,c.key.length);
          const need=shorter<=5 ? .99 : shorter<9 ? .82 : size>1 ? .78 : .745;
          if(c.sim<need)continue;
          const tiebreak=active>=from && active<i ? .26/(1+Math.abs(c.ms-now)/3500):0;
          const value=scores[from*width+c.start]+(c.sim*4-1.5)+tiebreak-.12*(size-1)+.17*(count-1);
          if(value>scores[off+c.end]){
            scores[off+c.end]=value;
            trace[off+c.end]=links.push({from,to:i,c});
          }
        }
      }
      for(let j=1;j<=m;j++)if(scores[off+j-1]-.16>scores[off+j]){
        scores[off+j]=scores[off+j-1]-.16;
        trace[off+j]=-1;
      }
    }
    const selected=Array(n).fill(null);
    let pos=0;
    for(let j=1;j<=m;j++)if(scores[n*width+j]>scores[n*width+pos])pos=j;
    for(let i=n;i>0;){
      const step=trace[i*width+pos];
      if(step===-1){pos--;continue}
      if(!step){i--;continue}
      const edge=links[step-1];
      const chunks=slices(edge.c.zh,edge.to-edge.from);
      for(let k=edge.from;k<edge.to;k++){
        selected[k]=edge;
        captions[k]=chunks[k-edge.from];
      }
      pos=edge.c.start;
      i=edge.from;
    }
    for(let i=0;i<n;i++){
      if(selected[i]||!texts[i].key)continue;
      const p=selected[i-1]?.c,q=selected[i+1]?.c;
      const possible=candidates(texts[i],d);
      // A single hole bounded by two strong matches can tolerate more spelling variation.
      if(p && q && p.sim>=.78 && q.sim>=.78 && p.end+1===q.start){
        const sameSlot=possible.find(c=>c.start===p.end&&c.end===q.start);
        if(sameSlot && sameSlot.sim>=.49 && texts[i].key.length>=4){
          captions[i]=sameSlot.zh;continue;
        }
      }
      // Repeated vocals with identical wording can outnumber the NetEase cues.
      const safe=possible.filter(c=>c.sim>=.965&&c.end===c.start+1);
      if(safe.length && safe.every(c=>c.zh===safe[0].zh))captions[i]=safe[0].zh;
    }
    for(let i=0;i<n;i++)if(!selected[i]&&!captions[i])captions[i]=sound(texts[i].key);
    return captions;
  }
  function apply(row,value){
    if(!value){if(row.hasAttribute(marker))row.removeAttribute(marker)}
    else if(row.getAttribute(marker)!==value)row.setAttribute(marker,value);
  }
  function render(root,now){
    const rows=[],bg=[];
    for(const el of root.querySelectorAll(rowSel)){
      if(el.closest(ignored))continue;
      const parent=el.closest('[data-index]');
      (el.classList.contains('bg-line')?bg:rows).push({el,t:read(el),order:parent?Number(parent.dataset.index):NaN});
    }
    if(rows.every(r=>Number.isFinite(r.order)))rows.sort((a,b)=>a.order-b.order);
    const active=rows.findIndex(r=>r.el.matches(activeSel)||r.el.querySelector('.word.Active'));
    const prev=previous.get(root);
    if(prev && prev.data===state.data && prev.active===active && prev.rows.length===rows.length &&
      prev.bg.length===bg.length && rows.every((r,k)=>prev.rows[k].el===r.el && prev.rows[k].t===r.t && prev.rows[k].order===r.order) &&
      bg.every((r,k)=>prev.bg[k].el===r.el&&prev.bg[k].t===r.t) && Math.abs(now-prev.time)<6500)return;
    const captions=align(rows.map(r=>r.t),state.data,now,active);
    rows.forEach(({el},i)=>apply(el,captions[i]));
    // Background vocals are separate rows on some tracks. Keep them out of the lead sequence.
    for(const {el,t} of bg){
      const safe=candidates(t,state.data).filter(c=>c.sim>=.96 && c.end===c.start+1);
      apply(el,safe.length && safe.every(c=>c.zh===safe[0].zh)?safe[0].zh:sound(t.key));
    }
    previous.set(root,{data:state.data,active,rows,bg,time:now});
  }
  let state=null, enabled=true, lastWarn=0, watched=[],frame=0;
  const observer=new MutationObserver(()=>{
    if(!frame)frame=requestAnimationFrame(()=>{frame=0;safeTick()});
  });
  function watch(roots){
    if(roots.length===watched.length && watched.every((el,i)=>el===roots[i]))return;
    observer.disconnect();
    watched=roots;
    for(const root of roots)observer.observe(root,{childList:true,subtree:true});
  }
  try{enabled=localStorage.getItem('netEaseTW.on')!=='0'}catch{}
  function reset() {
    watch([]);state?.controller?.abort();
    state=null;
    document.querySelectorAll('['+marker+']').forEach(el=>el.removeAttribute(marker));
  }
  async function load(s){
    s.busy=true;
    const ctrl=s.controller=new AbortController();
    const timer=setTimeout(()=>ctrl.abort(),23000);
    try{
      const response=await fetch(url,{method:'POST',credentials:'omit',cache:'no-store',redirect:'error',
        headers:{'Content-Type':'application/json'},body:JSON.stringify(s.info),signal:ctrl.signal});
      if(state!==s)return;
      const result=await response.json();
      if(state!==s)return;
      if(!response.ok)throw new Error('upstream');
      if(result.status==='ok' && Array.isArray(result.rows)){
        s.data=indexRows(result.rows);
        requestAnimationFrame(safeTick);
      }
      else if(['no-match','no-translation'].includes(result.status)){
        s.next=Date.now()+125000;
        if(!s.warned)notify(result.status==='no-match'?'找不到相符版本，保留原文':'此版本沒有中文譯文，保留原文');
        s.warned=true;
      } else throw new Error('helper');
    }catch(error){
      if(state!==s)return;
      const remote=error.message==='upstream';
      s.next=Date.now()+(remote?45000:10000);
      if(Date.now()-lastWarn>60000){
        notify(remote?'網易雲暫時無法回應，稍後重試':'請確認 Start.cmd 正在執行，將自動重試');
        lastWarn=Date.now();
      }
    }finally{
      clearTimeout(timer);
      s.busy=false;
      s.controller=null;
    }
  }
  function tick(){
    if(!enabled)return;
    const player=window.Spicetify?.Player, item=player?.data?.item;
    const uri=item?.uri||'';
    if(state && state.uri!==uri)reset();
    if(!uri.startsWith('spotify:track:'))return;
    let roots=Array.from(document.querySelectorAll('#SpicyLyricsPage .LyricsContent,.LyricsContainer .LyricsContent'));
    if(!roots.length)roots=Array.from(document.querySelectorAll('#SpicyLyricsPage .LyricsContainer'));
    roots=roots.filter(r=>r.isConnected && r.getClientRects().length && !r.closest('[hidden],[aria-hidden="true"]'));
    watch(roots);
    if(!roots.length)return;
    if(!state){
      const title=item.name||item.metadata?.title;
      const artist=item.artists?.[0]?.name||item.metadata?.artist_name;
      if(!title||!artist)return;
      let duration=Number(item.duration?.milliseconds || item.duration_ms || item.metadata?.duration || 0);
      if(!duration)try{duration=Number(player.getDuration())}catch{}
      state={uri,info:{title,artist,duration:duration>1000?duration:0},next:0};
    }
    if(!state.data){
      if(!state.busy && Date.now()>=state.next)load(state);
      return;
    }
    let now=0;
    try{now=Number(player.getProgress())||0}catch{}
    for(const root of roots)render(root,now);
  }
  document.addEventListener('keydown',e=>{
    if(e.repeat || !e.altKey || !e.shiftKey || e.code!=='KeyN' || e.ctrlKey || e.metaKey)return;
    e.preventDefault();
    enabled=!enabled;
    try{localStorage.setItem('netEaseTW.on',enabled?'1':'0')}catch{}
    reset(); notify(enabled?'已開啟繁體歌詞':'已關閉繁體歌詞');
  });
  function safeTick(){try{tick()}catch(e){if(!window.__ntwReported){console.warn('[NetEase TW]',e);window.__ntwReported=true}}}
  setInterval(safeTick,320);
})();
