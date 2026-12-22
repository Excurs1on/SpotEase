// NAME: Studio Signature
(() => {
  'use strict';
  const id='xlg-excurs1on-navmark';
  if(document.getElementById(id))return;
  const mark=document.createElement('div');
  mark.id=id;
  mark.setAttribute('aria-hidden','true');
  mark.setAttribute('inert','');
  mark.style.cssText='position:fixed!important;display:none;pointer-events:none!important;user-select:none!important;'+
    'margin:0!important;padding:0!important;border:none!important;z-index:9;box-sizing:border-box!important;'+
    'background:transparent!important;';
 const root=mark.attachShadow({mode:'open'}),key='studio.signature.v1';
 const initial={tag:'AURA',name:'Your Name',color:'#8adfff',end:'#ed9afe',ink:'#ffffff',size:100,font:'script',on:true};
 let cfg={...initial};
 try{Object.assign(cfg,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
 function draw(box,v){
   box.replaceChildren();
   const row=document.createElement('div');
   row.style.cssText='display:flex;align-items:center;justify-content:center;gap:.56em;white-space:pre;position:absolute;left:50%;top:50%;width:max-content;line-height:1.3;transform-origin:center;';
   const a=document.createElement('span'),b=document.createElement('span');
   a.textContent=v.tag.trim();b.textContent=v.name.trim();
   a.style.cssText='font:300 1.24em "Segoe UI Light","Segoe UI",sans-serif;letter-spacing:.1em;color:transparent;background:linear-gradient(115deg,'+v.color+','+v.end+');background-clip:text;-webkit-background-clip:text';
   b.style.font=({script:'italic 1.18em "Segoe Script","Brush Script MT",cursive',clean:'500 1.04em "Segoe UI",sans-serif',classic:'italic 1.21em Georgia,serif'})[v.font];
   b.style.color=v.ink;
   if(a.textContent)row.append(a);if(b.textContent)row.append(b);
   box.append(row);
   function fit(){
    row.style.fontSize=(box.clientHeight*.61*v.size/100)+'px';
    const z=Math.min(1,(box.clientWidth-3)/Math.max(1,row.offsetWidth),box.clientHeight/Math.max(1,row.offsetHeight));
    row.style.transform='translate(-50%,-50%) scale('+Math.max(0,z)+')';
   }
   fit();return fit;
 }
 const live=document.createElement('div');live.style.cssText='position:relative;width:100%;height:100%;overflow:hidden';root.append(live);
 let refit;
 function paint(){refit=draw(live,cfg);live.hidden=!cfg.on}
 paint();new ResizeObserver(()=>refit()).observe(mark);
 function edit(){
  if(document.getElementById('studio-signature-editor'))return;
  const host=document.createElement('div');host.id='studio-signature-editor';document.body.append(host);
  const s=host.attachShadow({mode:'open'});
  s.innerHTML=`<style>dialog{box-sizing:border-box;width:min(440px,95vw);padding:24px;background:#1b1b20;color:white;border:1px solid #ffffff20;border-radius:24px;font:14px "Segoe UI",sans-serif;color-scheme:dark;box-shadow:0 20px 70px #0009}dialog::backdrop{background:#0009;backdrop-filter:blur(9px)}h2{margin:0 0 18px}#sample{height:68px;background:#070709;position:relative;border-radius:14px;overflow:hidden}label,footer{display:flex;align-items:center;justify-content:space-between;margin-top:14px;gap:10px}input,select,button{background:#33333a;border:none;border-radius:9px;color:white;padding:9px;font:inherit}input[type=text],select{width:60%;box-sizing:border-box}input[type=color]{padding:2px;width:42px;height:32px}input[type=range]{width:54%}button{cursor:pointer;padding:9px 16px}#save{background:#caedff;color:black;font-weight:600}small{color:#bbb}footer{margin-top:21px}</style>
  <dialog><h2>个性签名</h2><div id="sample"></div><label>左侧文字<input type=text id=tag maxlength=12></label><label>右侧签名<input type=text id=name maxlength=28></label>
  <label>签名字体<select id=font><option value=script>手写</option><option value=clean>简洁</option><option value=classic>衬线</option></select></label>
  <label>左侧渐变<input type=color id=color aria-label=起始色><input type=color id=end aria-label=结束色>签名颜色<input type=color id=ink aria-label=签名颜色></label>
  <label>字号<input type=range id=size min=65 max=130><output></output></label>
  <label>显示在顶部<input type=checkbox id=on></label><small>任一侧可留空。空间不足时自动缩小或隐藏。</small>
  <footer><button id=reset>重置</button><button id=cancel>取消</button><button id=save>保存</button></footer></dialog>`;
  const q=x=>s.querySelector(x),d=q('dialog');
  function preview(){const v={};for(const k of Object.keys(initial)){const i=q('#'+k);v[k]=k==='on'?i.checked:i.value}
   draw(q('#sample'),v);q('output').value=v.size+'%';return v}
  function fill(v){for(const k of Object.keys(initial))q('#'+k)[k==='on'?'checked':'value']=v[k];preview()}
  d.onclose=()=>host.remove();d.oninput=preview;q('#reset').onclick=()=>fill(initial);q('#cancel').onclick=()=>d.close();
  q('#save').onclick=()=>{const v=preview();try{localStorage.setItem(key,JSON.stringify(v))}catch{q('small').textContent='无法保存，请检查本地存储。';return}cfg=v;paint();d.close()};
  d.showModal();fill(cfg);
 }
 function register(){if(!window.Spicetify?.Menu?.Item)return setTimeout(register,800);new Spicetify.Menu.Item('个性签名',false,edit).register()}
 register();
 document.addEventListener('keydown',e=>{if(e.altKey&&e.shiftKey&&e.code==='KeyS'&&!e.repeat)edit()});
  if(document.body)document.body.appendChild(mark);
  const barSel='.Root__globalNav,[data-testid="global-nav"],[data-testid="global-nav-bar"]';
  const fieldSel='[data-testid="global-nav-search-input"],.main-globalNav-searchInputContainer input,.main-globalNav-searchContainer input,.Root__globalNav input[type="search"]';
  const clusterSel='.main-globalNav-searchContainer,.main-globalNav-searchSection';
  const leftSel='.main-globalNav-historyButtons,.main-globalNav-historyButtonsWrapper,.main-topBar-historyButtons,.spicetify-topbar-button';
  const clickable='button,a[href],[role="button"],.spicetify-topbar-button,.main-globalNav-navLink,[data-testid="home-button"]';
  const onScreen=(r)=>r && r.width>1 && r.height>1 && r.bottom>0 && r.right>0 && r.left<innerWidth && r.top<innerHeight;
  function visible(el){
    if(!el || !el.isConnected || !onScreen(el.getBoundingClientRect()))return false;
    if(el.checkVisibility)return el.checkVisibility({opacityProperty:true,visibilityProperty:true});
    return getComputedStyle(el).visibility!=='hidden';
  }
  function first(root,sel){
    for(const el of root.querySelectorAll(sel))if(visible(el))return el;
    return null;
  }
  function commonParent(search,tools){
    for(let p=search?.parentElement;p && p!==document.body;p=p.parentElement){
      if(p.contains(tools))return p;
    }
    return null;
  }
  function hide(){
    if(mark.style.display!=='none')mark.style.display='none';
  }
  let frame=0,watched=null,sizes=[];
  function schedule(){
    if(!frame&&!document.hidden)frame=requestAnimationFrame(update);
  }
  const resize=new ResizeObserver(schedule);
  const mutations=new MutationObserver(schedule);
  function observe(nav,els){
    if(watched!==nav){
      mutations.disconnect();
      watched=nav;
      if(nav && nav!==document && nav!==document.body && nav.id!=='main'){
        mutations.observe(nav,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','aria-hidden','class']});
      }
    }
    const next=els.filter(Boolean);
    if(sizes.length===next.length && next.every((el,i)=>el===sizes[i]))return;
    resize.disconnect();
    for(const el of next)resize.observe(el);
    sizes=next;
  }
  function update(){
    frame=0;
    if(document.hidden)return;
    if(!document.body)return;
    if(!mark.isConnected)document.body.appendChild(mark);
    const field=first(document,fieldSel);
    const group=field?.closest(clusterSel)||first(document,clusterSel);
    const search=field||group;
    if(!search){
      const dormant=document.querySelector(barSel)||document.querySelector(clusterSel);
      observe(dormant,[dormant]);return hide();
    }
    const reference=search.getBoundingClientRect();
    const cy=reference.top+reference.height/2;
    if(cy<8||cy>112){observe(null,[]);return hide()}
    const left=first(document,leftSel);
    const nav=search.closest(barSel)||commonParent(search,left)||first(document,barSel);
    const scope=nav||document;
    // Determine the actual painted controls, not the widths of their flexible grid columns.
    const controls=[];
    for(const el of scope.querySelectorAll(clickable)){
      const r=el.getBoundingClientRect();
      if(r.left>=reference.left+3 || r.width<5 || r.height<7 || r.width>310 ||
        Math.abs(r.top+r.height/2-cy)>Math.max(12,r.height*.39) || !visible(el))continue;
      controls.push({el,r});
    }
    const fieldBox=field?.closest('.main-globalNav-searchInputContainer,.main-globalNav-searchInputWrapper,[role="search"]');
    const fr=fieldBox?.getBoundingClientRect();
    const fieldStart=onScreen(fr)&&fr.width>110&&fr.width<innerWidth*.78&&fr.left>=reference.left-90 ? fr.left:reference.left;
    const inGroup=group?.getBoundingClientRect();
    const near=r=>r.height>=26 && r.width>=24 && r.width/r.height>.65 && r.width/r.height<1.55;
    const home=controls.filter(({el,r})=>{
      if(!near(r))return false;
      if(el.matches('[data-testid="home-button"],[data-testid="global-nav-home-button"],a[href="/"]') && r.left>innerWidth*.12)return true;
      if(group?.contains(el) && Math.abs(r.left-inGroup.left)<16 && r.left<fieldStart+2)return true;
      return field && r.right<=fieldStart+3 && fieldStart-r.right<=Math.max(22,r.height*1.32) && !el.closest(leftSel);
    }).sort((a,b)=>b.r.right-a.r.right)[0];
    // If the Home control cannot be identified, leave enough space before the search field.
    const unit=home?.r.height || controls.filter(c=>near(c.r)).map(c=>c.r.height).sort((x,y)=>y-x)[0] || 48;
    const right=home?.r.left ?? (onScreen(inGroup) && inGroup.left>innerWidth*.12 ?
      Math.min(inGroup.left,fieldStart-(field?unit*1.15:0)) : fieldStart-unit*1.95);
    const button=controls.filter(({r,el})=>r.right<=right+.5 && !el.contains(home?.el||search))
      .sort((a,b)=>b.r.right-a.r.right)[0];
    observe(nav,[nav,group,field,fieldBox,left,home?.el,button?.el]);
    if(!button || right<0 || right>innerWidth*.68)return hide();
    const start=button.r.right, gap=right-start;
    const width=Math.min(unit*3.64,gap-Math.max(unit*.4,gap*.16));
    if(width<Math.max(90,unit*1.97))return hide();
    const x=(right+start)/2,y=home?home.r.top+home.r.height/2:cy;
    // Never float above another full-screen view or an open overlay covering this gap.
    const front=document.elementFromPoint(x,y);
    if(front && (front.closest('[role="dialog"],[role="menu"],[aria-modal="true"],#SpicyLyricsPage') ||
       (nav && !nav.contains(front) && !front.contains(nav) && front.getBoundingClientRect().height>unit*3)))return hide();
    if(controls.some(({r})=>r.left<x+width/2 && r.right>x-width/2))return hide();
    const px=n=>(Math.round(n*devicePixelRatio*2)/(devicePixelRatio*2))+'px';
    const h=width*86/540;
    const placement={left:px(x-width/2),top:px(y-h/2),width:px(width),height:px(h),display:'block'};
    for(const [k,v] of Object.entries(placement))if(mark.style[k]!==v)mark.style[k]=v;
  }
  window.addEventListener('resize',schedule,{passive:true});
  window.addEventListener('pageshow',schedule);
  document.addEventListener('visibilitychange',schedule);
  document.addEventListener('fullscreenchange',schedule);
  window.visualViewport?.addEventListener('resize',schedule);
  // Catch SPA navigation, replacement of the entire nav and delayed extensions.
  setInterval(schedule,1600);
  schedule();
})();
