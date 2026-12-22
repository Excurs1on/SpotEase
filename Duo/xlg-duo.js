// NAME: XLG Duo
// DESCRIPTION: Dual city clocks, album lighting, volume and the next three tracks.
// VERSION: 2.0
(() => {
'use strict';
const id='xlg-duo-island', autoSeconds=8;
if(document.getElementById(id))return;
const host=document.createElement('div');
host.id=id;
host.style.cssText='display:none;position:fixed!important;z-index:9;box-sizing:border-box!important;margin:0!important;padding:0!important;border:none!important;background:none!important;-webkit-app-region:no-drag!important';
if(document.body)document.body.append(host);
const root=host.attachShadow({mode:'open'});
function add(parent,tag,cls,txt=''){
 const el=document.createElement(tag);el.className=cls;el.textContent=txt;parent.append(el);return el;
}
add(root,'style','',[
 ':host{direction:ltr;color-scheme:dark}*{box-sizing:border-box;user-select:none;-webkit-app-region:no-drag}',
 '.pill{display:block;position:relative;width:100%;height:100%;margin:0;padding:0;border-radius:999px;overflow:hidden;text-align:left;',
 'border:1px solid #ffffff20;background:radial-gradient(90% 180% at 0 0,#88ccff12,transparent 85%),radial-gradient(85% 180% at 100% 100%,#da8dff0d,transparent 85%),#161619;',
 'font:500 13px/1.15 "Segoe UI Variable Text","Segoe UI",Inter,Arial,"Microsoft JhengHei UI",sans-serif;color:#f5f5fa;cursor:default;transition:border-color .2s,background-color .2s}',
 'button:focus-visible{outline:2px solid #afc6ff;outline-offset:2px}',
 '.face{display:flex;align-items:center;position:absolute;inset:0;pointer-events:none;transition:opacity .16s ease,transform .24s cubic-bezier(.2,.68,.21,1)}',
 '.clock{justify-content:space-between;padding-inline:7%}.city{display:flex;align-items:center;gap:7px}.stack{width:46px;display:flex;flex-direction:column;gap:1px;align-items:flex-start}',
 'time{font:600 15.5px/17px "Segoe UI Variable Text","Segoe UI",Inter,Arial,sans-serif;letter-spacing:.08px;font-variant-numeric:tabular-nums}',
 '.label{position:relative;font-size:8.3px;line-height:10px;font-weight:650;letter-spacing:.6px;color:#bdbdc8}',
 '.roll{position:absolute;left:calc(100% + 2px);letter-spacing:0;color:#ffcc8b;font-size:8px;white-space:nowrap}',
 '.sky,svg{display:block;flex:none}.sky{width:17px;height:17px}.sky svg{width:100%;height:100%}',
 '.wave{width:20px;flex:none;display:flex;justify-content:center;align-items:center;gap:2px;height:20px}',
 '.wave i{width:2px;height:15px;border-radius:3px;background:var(--ink);transform:scaleY(.25);transition:transform .25s}',
 '.playing .wave i{animation:pulse var(--speed) ease-in-out var(--delay) infinite alternate}',
 '@keyframes pulse{0%{transform:scaleY(.27)}45%{transform:scaleY(var(--peak))}100%{transform:scaleY(.42)}}',
 '.peek{padding:0 11px 0 5px;gap:8px;opacity:0;transform:translateY(85%)}.track .peek{opacity:1;transform:none}.track .clock{opacity:0;transform:translateY(-85%)}',
 '.art{position:relative;display:grid;place-items:center;overflow:hidden;height:calc(100% - 8px);aspect-ratio:1;flex:none;border-radius:50%;background:linear-gradient(135deg,#1b7785,#5b4891 57%,#a04479)}',
 'img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.meta{display:flex;flex-direction:column;flex:1;min-width:0;gap:1px}',
 '.title,.artist{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.title{font-size:13px;font-weight:650;line-height:16px}.artist{font-size:10.5px;line-height:13px;color:#c1c2ce}',
 '.peek .wave{width:18px;gap:1.5px}.compact .clock{padding-inline:10%}.compact .sky,.compact .peek .wave{display:none}',
 '.compact .peek{gap:5px}.compact .title{font-size:12px}.small .clock{padding-inline:9%}.small .wave,.small .art{display:none}',
 '.small .stack{width:41px}.small time{font-size:14px}.small .label{font-size:7.3px;letter-spacing:.2px}.small .peek{padding-inline:10px}',
 '.small .clock:before{content:"";position:absolute;left:50%;height:17px;width:1px;background:#fff3}',
 '@media(prefers-reduced-motion:reduce){.face,.pill{transition:none}.playing .wave i{animation:none;transform:scaleY(var(--peak))}}'
].join('\n'));
const icons={
 sun:'<circle cx="12" cy="12" r="5.1" fill="#ffd186"/><path stroke="#ffd186" stroke-width="1.9" stroke-linecap="round" d="M12 1.5v2.1M12 20.4v2.1M1.5 12h2.1M20.4 12h2.1M4.6 4.6l1.5 1.5M17.9 17.9l1.5 1.5M4.6 19.4l1.5-1.5M17.9 6.1l1.5-1.5"/>',
 moon:'<path fill="#a4d5ff" d="M10 2.2a10 10 0 1 0 11.8 12.6A9.8 9.8 0 0 1 10 2.2Z"/><path fill="#d8eaff" d="m17.2 2.3 1 3.2 3.2 1-3.2 1-1 3.2-1-3.2-3.2-1 3.2-1z"/>',
 skip:'<path fill="currentColor" d="M4 4.9c0-1 1-1.5 1.8-.9l10.3 7c.7.5.7 1.5 0 2L5.8 20c-.8.6-1.8.1-1.8-.9z"/><rect fill="currentColor" x="17" y="4" width="2.6" height="16" rx="1.3"/>',
 note:'<path stroke="#fff" stroke-width="2" d="M9 17V5l11-2v12M9 9l11-2"/><g fill="#fff"><ellipse cx="6" cy="17.6" rx="4" ry="3.3"/><ellipse cx="17" cy="15.6" rx="4" ry="3.3"/></g>'
};
function icon(el,name,size=17){
 if(el.dataset.icon===name)return;
 const svg=new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" aria-hidden="true">'+icons[name]+'</svg>','image/svg+xml');
 el.replaceChildren(document.importNode(svg.documentElement,true));el.dataset.icon=name;
}
function wave(parent){
 const w=add(parent,'span','wave');
 ['#6edcff','#90baff','#ba99ff','#e79cf9','#ff9ad1'].forEach((c,i)=>{
  add(w,'i','').style.cssText='--ink:'+c+';--peak:'+([.57,.95,1.22,.78,.55][i])+';--speed:'+([.92,.63,.75,.58,.84][i])+'s;--delay:-'+([.21,.43,.79,.08,.51][i])+'s';
 });
}

const ambient=document.createElement('div');
ambient.id=id+'-light';
ambient.setAttribute('aria-hidden','true');
ambient.style.cssText='display:none;pointer-events:none!important;position:fixed!important;inset:0!important;z-index:5!important;user-select:none!important;overflow:hidden!important;background:none!important;';
const shade=ambient.attachShadow({mode:'open'});
add(shade,'style','',`
 div{pointer-events:none;position:absolute;inset:0;opacity:0;transition:opacity 1.15s ease;
 box-shadow:inset 0 0 min(8vmin,74px) -15px rgba(var(--rgb),.60),inset 0 0 9px -4px rgba(var(--rgb),.51);
 background:radial-gradient(46% 13% at 79% -6%,rgba(var(--rgb),.48),transparent),
 radial-gradient(36% 16% at 18% 110%,rgba(var(--rgb),.44),transparent)}
 @media(prefers-reduced-motion:reduce){div{transition:none}}
`);
const lights=[add(shade,'div',''),add(shade,'div','')];
add(root,'style','',`
:host{--rgb:166,167,255;--mix:0;--expand-x:0px;--expand-y:0px}
[hidden]{display:none!important}
button{color:inherit;font:inherit;padding:0;margin:0;cursor:pointer;background:transparent;border:none;appearance:none}
button:focus-visible,input:focus-visible{outline:2px solid #c5d9ff;outline-offset:2px}
.wrap{position:absolute;inset:0;border-radius:999px;transition:inset .32s cubic-bezier(.2,.85,.22,1)}
.wrap.wide{inset:calc(-1 * var(--expand-y)) calc(-1 * var(--expand-x))}
.pill{cursor:pointer;box-shadow:0 0 14px -5px rgba(var(--rgb),calc(.6 * var(--mix))),inset 0 1px rgba(255,255,255,.025);
 transition:border-color .25s,background-color .25s,box-shadow .85s}
.pill:before{position:absolute;inset:0;content:"";border-radius:inherit;pointer-events:none;opacity:var(--mix);
 background-color:rgba(var(--rgb),.23);mask-image:linear-gradient(114deg,#000,#0003 53%,#000a);
 transition:opacity .8s,background-color .8s,box-shadow .8s;box-shadow:inset 0 0 0 1px rgba(var(--rgb),.24)}
.pill:not(.clocked){background-color:#1b1b20;border-color:#ffffff30}
.pill:not(.clocked) .clock{opacity:0;transform:translateY(-85%)}
.peek{padding-right:38px;gap:6px}.compact .peek{padding-right:34px}.small .peek{padding:0 30px 0 10px}
.skip{width:14px;display:none}.next .skip{display:block}.next .peek .wave,.small .skip,.compact .skip{display:none}
.meta{align-items:stretch}.now .art{border-radius:32%}
.now .meta .artist{color:#d5d5df}.now .wave{margin-left:2px}
.drawer{display:grid;place-items:center;position:absolute;right:2px;top:50%;width:30px;height:calc(100% - 4px);
 border-radius:0 99px 99px 0;transform:translateY(-50%);opacity:1;transition:opacity .18s,background-color .2s;color:#dedee9}
.drawer svg{width:15px;height:15px;transition:transform .2s}
.drawer[aria-expanded=true] svg{transform:rotate(180deg)}
.drawer:hover{background:#ffffff15;color:#fff}
.drawer:before{content:"";position:absolute;left:0;height:45%;width:1px;background:#ffffff21}
.pill.clocked+.drawer:not(:focus-visible),.pill.vol+.drawer{opacity:0;pointer-events:none}
.pill.small+.drawer{width:25px}
.vol .volume{opacity:1;transform:none}.volume{padding-inline:14px;gap:9px;opacity:0;transform:translateY(80%);font-weight:650;font-variant-numeric:tabular-nums}
.small .volume{gap:5px;padding-inline:7px;font-size:11px}
.gauge{height:5px;background:#ffffff24;flex:1;border-radius:6px;overflow:hidden}
.gauge i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#89dbff,#caafff,#ffb6dc);transition:width .1s linear}
.sheet{position:fixed;left:var(--panel-x);top:var(--panel-y);width:296px;max-height:calc(100vh - var(--panel-y) - 10px);
 overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#555 transparent;color:#fafafd;
 font:500 13px/1.35 "Segoe UI Variable Text","Segoe UI",Inter,Arial,"Microsoft JhengHei UI",sans-serif;
 border-radius:22px;border:1px solid #ffffff20;background:radial-gradient(125% 85% at 10% -15%,rgba(var(--rgb),calc(.22 * var(--mix))),transparent 95%),#19191d;
 box-shadow:inset 0 1px #ffffff0b,0 14px 38px #0008;
 padding:13px 16px 15px;animation:appear .24s cubic-bezier(.2,.7,.25,1);transform-origin:50% 0}
@keyframes appear{from{opacity:0;transform:translateY(-6px) scale(.975)}}
.top,.row,.lighting,.heading{display:flex;align-items:center}
.top{justify-content:space-between;margin-bottom:8px}
.heading{gap:8px;font-size:14px;font-weight:650;letter-spacing:.25px}
.heading svg,.lighting svg{color:rgb(var(--rgb))}
.dismiss{color:#ddd;display:grid;place-items:center;width:23px;height:23px;background:#ffffff11;border-radius:100%}
.dismiss:hover{background:#ffffff24}
ol{list-style:none;padding:0;margin:0}.row{gap:10px;padding:6px 0;min-height:50px}
.row .art{width:38px;height:38px;border-radius:9px}
.row .meta{gap:2px}.row .title{font-size:13.5px;font-weight:600;line-height:17px}
.row .artist{font-size:11.5px;line-height:15px;color:#b7b6c0}
.rank{font-size:11px;letter-spacing:.6px;color:#aaaab5;font-variant-numeric:tabular-nums}
.empty{display:block;color:#bcbcc6;padding:17px 0 22px;text-align:center}
.lighting{gap:7px;border-top:1px solid #ffffff18;margin-top:9px;padding:13px 0 2px}
.lighting label{font-size:12px;letter-spacing:.1px;white-space:nowrap}.lighting input{min-width:0;width:100%;accent-color:rgb(var(--rgb));margin:0 4px;cursor:pointer;height:17px}
.lighting output{color:#c7c7cf;font-size:11px;font-variant-numeric:tabular-nums;width:32px;flex:none;text-align:right}
@media(prefers-reduced-motion:reduce){*,*:before{animation:none!important;transition:none!important}}
`);
Object.assign(icons,{
 down:'<path d="m5 9 7 7 7-7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
 list:'<path d="M3 5h18M3 11h10M3 17h8" stroke="currentColor" stroke-linecap="round" stroke-width="2.3"/><path d="M16 10v11l7-5.5Z" fill="currentColor"/>',
 cross:'<path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>',
 sound:'<path d="M2 8h4l6-5v18l-6-5H2Z" fill="currentColor"/><path d="M15 8q4 4 0 8M18 5q7 7 0 14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
 lamp:'<g stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/></g>'
});
const wrap=add(root,'div','wrap');
const btn=add(wrap,'button','pill clocked');btn.lang='zh-Hant';btn.type='button';

const face=add(btn,'span','face clock');
function city(short){
 const place=add(face,'span','city'),sky=add(place,'span','sky'),stack=add(place,'span','stack');
 const time=add(stack,'time','','--:--'),label=add(stack,'span','label',short);
 return {time,sky,roll:add(label,'span','roll')};
}
const casa=city('CASA');wave(face);const qing=city('QINGDAO');
const zone=timeZone=>new Intl.DateTimeFormat('en-GB',{timeZone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const cas=zone('Africa/Casablanca'),qd=zone('Asia/Shanghai'),utc=zone('UTC');
function stamp(fmt,date){
 const r=Object.fromEntries(fmt.formatToParts(date).map(p=>[p.type,p.value]));
 return {hour:+r.hour,value:r.hour+':'+r.minute,day:r.year+r.month+r.day};
}
// IANA 2026c: Morocco uses +00 from 2026-09-20. Handle older embedded ICU data.
const stale=stamp(cas,new Date('2026-12-22T12:00:00Z')).hour!==12;
let minute=-1,label='';
function clocks(){
 const now=new Date(),m=Math.floor(now.getTime()/60000);
 if(m===minute)return;
 minute=m;
 const a=stamp(stale&&now.getTime()>=Date.UTC(2026,8,20,2)?utc:cas,now),b=stamp(qd,now);
 for(const [slot,z] of [[casa,a],[qing,b]]){
  slot.time.textContent=z.value;icon(slot.sky,z.hour>=6&&z.hour<18?'sun':'moon');
 }
 qing.roll.textContent=b.day>a.day?'+1':'';
 label='卡薩布蘭卡 '+a.value+'，青島 '+(b.day>a.day?'次日 ':'')+b.value;
}
const str=v=>typeof v==='string'?v.trim():'';
function cover(v){
 const s=str(v?.url||v);
 if(/^spotify:image:[\da-f]{32,64}$/i.test(s))return 'https://i.scdn.co/image/'+s.slice(14);
 return /^https:\/\/(?:[\w-]+\.)*(?:scdn\.co|spotifycdn\.com|spotifycdn\.net)\//i.test(s)?s:'';
}

function makeSong(parent){
 const art=add(parent,'span','art');icon(art,'note',18);
 const img=add(art,'img','');img.hidden=true;img.alt='';img.referrerPolicy='no-referrer';
 img.onload=()=>{img.hidden=false};img.onerror=()=>{img.hidden=true};
 const meta=add(parent,'span','meta'),title=add(meta,'span','title'),artist=add(meta,'span','artist');
 title.dir=artist.dir='auto';
 return {title,artist,img};
}
const peek=add(btn,'span','face peek'),cell=makeSong(peek);
wave(peek);icon(add(peek,'span','skip'),'skip',14);
const volume=add(btn,'span','face volume');icon(add(volume,'span',''),'sound',16);
const fill=add(add(volume,'span','gauge'),'i',''),level=add(volume,'span','');
const drawer=add(wrap,'button','drawer');drawer.type='button';drawer.title='接下來播放與氛圍光';
drawer.setAttribute('aria-label',drawer.title);drawer.setAttribute('aria-expanded','false');
drawer.setAttribute('aria-controls','xlg-sheet');icon(drawer,'down');
const panel=add(root,'section','sheet');panel.id='xlg-sheet';panel.lang='zh-Hant';panel.hidden=true;
panel.setAttribute('aria-label','接下來播放與氛圍光');
const topRow=add(panel,'div','top'),heading=add(topRow,'div','heading');
icon(add(heading,'span',''),'list',17);add(heading,'span','','接下來播放');
const close=add(topRow,'button','dismiss');close.type='button';close.setAttribute('aria-label','關閉');icon(close,'cross',14);
const list=add(panel,'ol','');
const rows=[0,1,2].map(i=>{
 const li=add(list,'li','row'),fields=makeSong(li);
 add(li,'span','rank','0'+(i+1));return {li,fields};
});
const empty=add(panel,'span','empty','目前沒有下一首');
const control=add(panel,'div','lighting');icon(add(control,'span',''),'lamp',17);
const caption=add(control,'label','','氛圍光');caption.htmlFor='xlg-intensity';
const strength=add(control,'input','');strength.id='xlg-intensity';strength.type='range';
strength.min='0';strength.max='100';strength.step='1';
const out=add(control,'output','');out.setAttribute('for',strength.id);
const pref='xlg.duo.v2.light';
let power=35;
try{const stored=localStorage.getItem(pref);if(stored!==null&&/^([0-9]{1,2}|100)$/.test(stored))power=+stored}catch{}
strength.value=String(power);
let lit=-1,color='';
function dress(){
 out.textContent=power+'%';
 strength.setAttribute('aria-valuetext',power?power+'%':'已關閉');
 host.style.setProperty('--mix',String(power?Math.min(.96,.32+power/140):0));
 host.style.setProperty('--rgb',power&&color?color:'166,167,255');
 lights.forEach((l,i)=>l.style.opacity=i===lit&&color?String(power/100):'0');
}
function tint(rgb){
 const fresh=rgb?rgb.join(','):'';
 if(fresh===color)return;
 color=fresh;
 if(color){lit=(lit+1)%2;lights[lit].style.setProperty('--rgb',color)}
 dress();
}
dress();
strength.addEventListener('input',()=>{power=+strength.value;changeArt(now);dress()});
strength.addEventListener('change',()=>{try{localStorage.setItem(pref,String(power))}catch{}});
function put(el,text){if(el.textContent!==text)el.textContent=text}
function updateSong(fields,song){
 put(fields.title,song.name);put(fields.artist,song.by||'');
 if(fields.art!==song.image){
  fields.art=song.image;fields.img.hidden=true;
  if(song.image)fields.img.src=song.image;else fields.img.removeAttribute('src');
 }
}
function refreshPanel(){
 if(panel.hidden)return;
 let n=0;
 rows.forEach(({li,fields},i)=>{
  const song=upcoming[i];li.hidden=!song;
  if(song){updateSong(fields,song);n++;li.title=song.name+' · '+song.by}
 });
 empty.hidden=!!n;
}

// Different client builds expose both flattened playback items and nested context tracks.
function track(row){
 if(!row)return null;
 const t=row.contextTrack||row.track||row.item||row,m=t.metadata||row.metadata||{};
 const uri=str(t.uri||row.uri);
 if(uri&&!/^spotify:(track|episode|local):/.test(uri))return null;
 const name=str(t.name)||str(m.title)||str(row.name);
 const by=(Array.isArray(t.artists)?t.artists.map(a=>str(a?.name||a)).filter(Boolean).join(', '):'')||
  str(m.artist_name)||str(m.show_name)||str(t.artist?.name)||str(t.show?.name);
 let imgs=t.images||t.album?.images;
 if(!Array.isArray(imgs))imgs=imgs?.items;
 const image=cover(m.image_small_url)||cover(m.image_url)||cover(m.image_large_url)||cover(m.image_xlarge_url)||
  (Array.isArray(imgs)?imgs.slice().reverse().map(cover).find(Boolean):'')||'';
 return {uri,name,by,image,key:uri||name+'\n'+by};
}
function merged(...sources){
 let base;
 for(const src of sources){
  if(!src)continue;
  const other=track(src);
  if(!other)break;
  if(!base){base=other;continue}
  if(other.uri&&base.uri?other.uri===base.uri:other.name&&other.name===base.name){
   for(const k of ['by','image','name'])base[k] ||= other[k];
  }
 }
 return base?.name?base:null;
}
function snapshot(S){
 let q,d;
 try{q=S?.Queue}catch{}
 try{d=S?.Player?.data}catch{}
 const song=merged(d?.item,d?.track,q?.track);
 const sources=[q?.nextTracks,d?.nextItems,d?.queue?.nextTracks].filter(x=>Array.isArray(x)&&x.length);
 const ahead=[];
 if(sources.length){
  for(let i=0;i<Math.min(3,sources[0].length);i++){
   const next=merged(...sources.map(src=>src[i]));
   if(!next)break;
   ahead.push(next);
  }
 }
 return {song,ahead};
}
// Read a small sample once per cover. Keep the main chromatic hue even for mostly black artwork.
function soften(rgb){
 const high=Math.max(...rgb),low=Math.min(...rgb);
 if(high-low<18)return [177,183,202];
 const scale=1/Math.max(60,high-low);
 return rgb.map(x=>Math.round(94+158*(x-low)*scale));
}
function dominant(im){
 const c=document.createElement('canvas');c.width=c.height=24;
 const ctx=c.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(im,0,0,24,24);
 const px=ctx.getImageData(0,0,24,24).data,bins=new Map();
 for(let i=0;i<px.length;i+=4){
  const r=px[i],g=px[i+1],b=px[i+2],hi=Math.max(r,g,b),lo=Math.min(r,g,b),range=hi-lo;
  if(px[i+3]<130||hi<30||range<18)continue;
  const hue=hi===r?(g-b)/range:hi===g?2+(b-r)/range:4+(r-g)/range;
  const k=Math.round((hue+6)*3)%18;
  const cluster=bins.get(k)||[0,0,0,0],weight=(range+24)*(.45+hi/390);
  cluster[0]+=weight;cluster[1]+=weight*r;cluster[2]+=weight*g;cluster[3]+=weight*b;bins.set(k,cluster);
 }
 const best=[...bins.values()].sort((a,b)=>b[0]-a[0])[0];
 return best?soften(best.slice(1).map(x=>x/best[0])):[177,183,202];
}
function sample(src){
 return new Promise(resolve=>{
  const probe=new Image();
  probe.crossOrigin='anonymous';probe.referrerPolicy='no-referrer';
  const timer=setTimeout(()=>finish(null),2500);
  function finish(value){clearTimeout(timer);probe.onload=probe.onerror=null;resolve(value)}
  probe.onload=()=>{try{finish(dominant(probe))}catch{finish(null)}};
  probe.onerror=()=>finish(null);probe.src=src;
 });
}
const palette=new Map();
let colorKey='',job=0,debounce=0;
async function obtain(song,key,token){
 let rgb=null;
 try{
  if(song.image)rgb=await sample(song.image);
  if(token!==job)return;
  if(!rgb&&/^spotify:(track|episode):[a-zA-Z0-9]+$/.test(song.uri)&&typeof window.Spicetify?.colorExtractor==='function'){
   const data=await Promise.race([window.Spicetify.colorExtractor(song.uri),new Promise(r=>setTimeout(()=>r(null),2700))]);
   const hex=[data?.VIBRANT,data?.PROMINENT,data?.LIGHT_VIBRANT].map(str).find(x=>/^#?[a-f0-9]{6}$/i.test(x));
   if(hex)rgb=soften(hex.match(/[a-f0-9]{2}/gi).map(x=>parseInt(x,16)));
  }
 }catch{}
 if(token!==job)return;
 if(rgb){
  if(palette.size>=40)palette.delete(palette.keys().next().value);
  palette.set(key,rgb);
 }
 tint(rgb||[174,157,240]);
}
function changeArt(song){
 const key=power&&song?(song.image||song.key):'';
 if(colorKey===key)return;
 colorKey=key;const token=++job;
 clearTimeout(debounce);
 if(!key)return tint(null);
 if(palette.has(key))return tint(palette.get(key));
 debounce=setTimeout(()=>obtain(song,key,token),180);
}

let now=null,upcoming=[],lastSong='',hover=false,focus=false,automatic=false,ready=false,bound=null,lock=0;
let nowUntil=0,volUntil=0,mode='clocked',displayKey='';
let displayTimer=0,volTimer=0,volTarget=null,lastWheel=-1000,scrollDelta=0;
function paint(){
 const next=upcoming[0],time=performance.now();
 const view=time<volUntil?'vol':now&&time<nowUntil?'now':next&&(hover||focus||automatic||!panel.hidden)?'next':'clocked';
 const showSong=view==='now'||view==='next';
 if(mode!==view){
  btn.classList.remove(mode);btn.classList.add(view);mode=view;
  btn.classList.toggle('track',showSong);wrap.classList.toggle('wide',view==='now');
 }
 if(showSong){
  const s=view==='now'?now:next;
  displayKey=s.key;updateSong(cell,s);
 }else displayKey='';
 const nextName=next?[next.name,next.by].filter(Boolean).join(' · '):'暫無下一首';
 const description=view==='vol'?'音量 '+level.textContent:view==='now'?'正在播放 '+now.name+' · '+now.by:'下一首 '+nextName;
 const hint=view==='now'||!ready?'按下展開佇列':'按一下切換至下一首';
 const a=label+'，'+description+'，'+hint+'，向下鍵開啟佇列';
 if(btn.getAttribute('aria-label')!==a)btn.setAttribute('aria-label',a);
 const tooltip=description+' ｜ '+hint+' · 右鍵查看佇列 · 滾輪調整音量';
 if(btn.title!==tooltip)btn.title=tooltip;
 refreshPanel();
}
function changed(song){
 if(!song)return;
 if(lastSong&&lastSong!==song.key){
  nowUntil=performance.now()+3000;clearTimeout(displayTimer);
  displayTimer=setTimeout(paint,3010);
 }
 lastSong=song.key;
}
function tick(){
 if(document.hidden||host.style.display==='none')return;
 clocks();
 const S=window.Spicetify,p=S?.Player;
 if(p&&p!==bound&&typeof p.addEventListener==='function'){
  for(const ev of ['songchange','onplaypause'])try{bound?.removeEventListener?.(ev,tick);p.addEventListener(ev,tick)}catch{}
  bound=p;
 }
 let playing=false;automatic=false;ready=false;
 try{
  const data=snapshot(S);
  now=data.song;upcoming=data.ahead;changed(now);changeArt(now);
  ready=!!upcoming[0]&&typeof p?.next==='function';playing=!!p?.isPlaying?.();
  if(playing&&ready){
   const duration=Number(p.getDuration?.()),left=duration-Number(p.getProgress?.());
   automatic=duration>15000&&left>0&&left<=autoSeconds*1000&&p.getRepeat?.()!==2;
  }
 }catch{}
 btn.classList.toggle('playing',playing);paint();
}
function openPanel(keyboard=false){
 panel.hidden=false;drawer.setAttribute('aria-expanded','true');
 tick();if(keyboard)close.focus({preventScroll:true});
}
function closePanel(refocus=false){
 if(panel.hidden)return;
 panel.hidden=true;drawer.setAttribute('aria-expanded','false');
 if(refocus)btn.focus({preventScroll:true});
 paint();
}
function togglePanel(keyboard=false){panel.hidden?openPanel(keyboard):closePanel(keyboard)}
close.addEventListener('click',()=>closePanel(true));
drawer.addEventListener('click',e=>{e.stopPropagation();togglePanel(e.detail===0)});
wrap.addEventListener('contextmenu',e=>{e.preventDefault();e.stopPropagation();togglePanel()});
wrap.addEventListener('pointerenter',()=>{hover=true;tick()});
wrap.addEventListener('pointerleave',()=>{hover=false;paint()});
wrap.addEventListener('focusin',e=>{focus=e.target.matches(':focus-visible');tick()});
wrap.addEventListener('focusout',e=>{if(!wrap.contains(e.relatedTarget)){focus=false;paint()}});
root.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  e.preventDefault();e.stopPropagation();
  if(!panel.hidden)closePanel(true);else{root.activeElement?.blur();hover=false;focus=false;paint()}
 }else if(wrap.contains(e.target)&&e.key==='ArrowDown'){
  e.preventDefault();e.stopPropagation();openPanel(true);
 }else if(['Enter',' '].includes(e.key)||e.target===strength){
  e.stopPropagation();if(e.repeat&&e.target!==strength)e.preventDefault();
 }
});
root.addEventListener('keyup',e=>{if(['Enter',' ','ArrowDown','Escape'].includes(e.key)||e.target===strength)e.stopPropagation()});
document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!e.composedPath().includes(host))closePanel()},true);
document.addEventListener('focusin',e=>{if(!panel.hidden&&!e.composedPath().includes(host))closePanel()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden&&!e.composedPath().includes(host))closePanel()},true);
window.addEventListener('blur',()=>{hover=focus=false;closePanel();paint()});
btn.addEventListener('click',async e=>{
 e.stopPropagation();
 if(mode==='vol'||performance.now()<lock)return;
 if(mode==='now'||!ready){togglePanel(e.detail===0);return}
 const key=displayKey||upcoming[0]?.key;
 tick();if(!ready||mode==='now'||!key||key!==upcoming[0]?.key)return;
 lock=performance.now()+950;
 try{await window.Spicetify.Player.next()}catch{window.Spicetify?.showNotification?.('暫時無法切換歌曲。')}
 tick();
});
function volumeIssue(){volTarget=null;volUntil=0;paint();window.Spicetify?.showNotification?.('目前的裝置無法調整音量。')}
wrap.addEventListener('wheel',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.shiftKey||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
 const p=window.Spicetify?.Player;
 if(typeof p?.getVolume!=='function'||typeof p?.setVolume!=='function')return;
 e.preventDefault();e.stopPropagation();
 const t=performance.now();
 if(t-lastWheel>240||Math.sign(scrollDelta)!==Math.sign(e.deltaY))scrollDelta=0;
 scrollDelta+=e.deltaY*(e.deltaMode===1?30:e.deltaMode===2?90:1);
 const since=t-lastWheel;lastWheel=t;
 if(Math.abs(scrollDelta)<28)return;
 const step=-Math.sign(scrollDelta);scrollDelta=0;
 try{
  const start=volTarget!==null&&since<430?volTarget:Number(p.getVolume());
  if(!Number.isFinite(start)||start<0||start>1)return;
  const val=Math.round(Math.min(1,Math.max(0,start+step*.03))*100)/100;
  volTarget=val;volUntil=t+1060;level.textContent=Math.round(val*100)+'%';fill.style.width=level.textContent;
  clearTimeout(volTimer);volTimer=setTimeout(()=>{volTarget=null;paint()},1070);paint();
  if(start!==val)Promise.resolve(p.setVolume(val)).catch(()=>{if(volTarget===val)volumeIssue()});
 }catch{volumeIssue()}
},{passive:false});

const barSel='.Root__globalNav,[data-testid="global-nav"],[data-testid="global-nav-bar"]';
const fieldSel='[data-testid="global-nav-search-input"],.main-globalNav-searchInputContainer input,.main-globalNav-searchContainer input,.Root__globalNav input[type="search"]';
const groupSel='.main-globalNav-searchContainer,.main-globalNav-searchSection';
const toolsSel='.main-globalNav-contentRight,.main-actionButtons,.main-topBar-whatsNewFeed,[data-testid="whats-new-feed-button"],[data-testid="user-widget-link"]';
function live(e){
 if(!e?.isConnected)return false;
 const r=e.getBoundingClientRect();
 return r.width>0&&r.height>0&&r.bottom>0&&r.right>0&&r.top<innerHeight&&r.left<innerWidth&&
   (e.checkVisibility?e.checkVisibility({opacityProperty:true,visibilityProperty:true}):getComputedStyle(e).visibility!=='hidden');
}
const first=sel=>Array.from(document.querySelectorAll(sel)).find(live);
let frame=0,target=null,targets=[];
function schedule(){if(!frame&&!document.hidden)frame=requestAnimationFrame(layout)}
const ro=new ResizeObserver(schedule),mo=new MutationObserver(schedule);
function watch(bar,els){
 if(target!==bar){
  mo.disconnect();target=bar;
  if(bar&&bar!==document.body&&bar.id!=='main')mo.observe(bar,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','aria-hidden']});
 }
 els=els.filter(Boolean);
 if(els.length===targets.length&&targets.every((x,i)=>x===els[i]))return;
 ro.disconnect();els.forEach(el=>ro.observe(el));targets=els;
}
function hide(){
 host.style.display='none';ambient.style.display='none';
 hover=focus=false;closePanel(false);
}
function layout(){
 frame=0;
 if(document.hidden||!document.body)return;
 if(document.fullscreenElement)return hide();
 if(!host.isConnected)document.body.append(host);
 if(!ambient.isConnected)document.body.append(ambient);
 const field=first(fieldSel),group=field?.closest(groupSel)||first(groupSel),ref=field||group;
 if(!ref){
  const dormant=document.querySelector(barSel)||document.querySelector(groupSel);
  watch(dormant,[dormant]);return hide();
 }
 const rr=ref.getBoundingClientRect(),cy=rr.top+rr.height/2;
 if(cy<12||cy>108)return hide();
 let bar=ref.closest(barSel)||first(barSel);
 if(!bar){
  const right=first(toolsSel);
  for(let p=ref.parentElement;p&&p!==document.body;p=p.parentElement)if(right&&p.contains(right)){bar=p;break}
 }
 if(!bar)return hide();
 let shell=ref;
 for(let el=ref;el&&el!==bar;el=el.parentElement){
  const r=el.getBoundingClientRect();
  if(r.left>=innerWidth*.12&&r.width>=110&&r.width<innerWidth*.68&&r.height<104&&
     r.right>=rr.right-1&&r.right-rr.right<125&&Math.abs(r.top+r.height*.5-cy)<13)shell=el;
  if(el===group)break;
 }
 const sr=shell.getBoundingClientRect();
 let start=sr.right;
 const unit=Math.max(36,Math.min(54,sr.height>=34?sr.height:48));
 watch(bar,[bar,field,group,shell,bar.querySelector(toolsSel)]);
 if(start<innerWidth*.4||start>innerWidth*.9)return hide();
 const controls=[];
 for(const el of bar.querySelectorAll('button,[data-testid="whats-new-feed-button"],.main-topBar-whatsNewFeed,a[href],[role="button"],.spicetify-topbar-button,[role="status"],.main-globalNav-browseButtonWrapper,[data-testid="user-widget-link"]')){
  const r=el.getBoundingClientRect();
  if(r.width<4||r.height<6||r.width>360||r.right<=start||Math.abs((r.top+r.bottom)/2-cy)>unit*.45||!live(el))continue;
  if(el.closest('.main-globalNav-browseButtonWrapper')||(group?.contains(el)&&!el.closest(toolsSel))){
   start=Math.max(start,r.right);continue;
  }
  controls.push({el,r});
 }
 const nearest=controls.filter(o=>o.r.right>start).sort((a,b)=>a.r.left-b.r.left)[0];
 if(!nearest)return hide();
 let end=nearest.r.left;
 if(end-start<128)return hide();
 for(let x=start+8;x<end-4;x+=15){
  const el=document.elementsFromPoint(x,cy).find(v=>v!==host);
  if(!el)continue;
  if(el.closest('[role="dialog"],[role="menu"],[aria-modal="true"],#SpicyLyricsPage'))return hide();
  if(!bar.contains(el)&&!el.contains(bar)&&el.getBoundingClientRect().height>unit*3)return hide();
  if(el===bar||el.contains(ref)||el.contains(nearest.el)||!bar.contains(el))continue;
  const r=el.getBoundingClientRect();
  if(r.left>=start-2&&r.right<=end+2&&r.height>8&&r.width<end-start-4&&
     (el.childElementCount||el.matches('svg,img,canvas')||el.textContent.trim()))end=Math.min(end,r.left);
 }
 const gap=end-start,width=Math.min(211,Math.floor(gap-Math.max(unit*.49,gap*.145)));
 if(width<120)return hide();
 const height=Math.max(36,Math.min(44,Math.floor(unit*.89)));
 const px=n=>Math.round(n*devicePixelRatio)/devicePixelRatio+'px';
 const box={left:px((start+end-width)/2),top:px(cy-height/2),width:px(width),height:px(height),display:'block'};
 for(const [k,v] of Object.entries(box))if(host.style[k]!==v)host.style[k]=v;
 host.style.setProperty('--expand-x',Math.floor(Math.min(19,(gap-width)/2-5))+'px');
 host.style.setProperty('--expand-y',Math.floor(Math.min(4,(unit-height)/2))+'px');
 host.style.setProperty('--panel-x',px(Math.min(innerWidth-306,Math.max(10,(start+end-296)/2))));
 host.style.setProperty('--panel-y',px(cy+unit/2+9));
 ambient.style.display='block';
 btn.classList.toggle('compact',width<194);
 btn.classList.toggle('small',width<151);
 tick();
}
window.addEventListener('resize',schedule,{passive:true});
window.addEventListener('pageshow',schedule);
window.addEventListener('focus',schedule);
window.visualViewport?.addEventListener('resize',schedule);
document.addEventListener('visibilitychange',()=>{if(document.hidden){hover=focus=false;closePanel(false)}else schedule()});
document.addEventListener('fullscreenchange',schedule);
setInterval(tick,1000);
setInterval(schedule,2400);
schedule();
})();
