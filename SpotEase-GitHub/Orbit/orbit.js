// NAME: Orbit
// VERSION: 3.0
// DESCRIPTION: Daily music discovery, playlist tools and desktop palettes.
(async function orbit() {
 while (!window.Spicetify?.Topbar?.Button || !Spicetify.Platform)
   await new Promise(r=>setTimeout(r,500));
 if(document.getElementById('orbit-app'))return;
 const S=Spicetify,P=S.Platform, defaults=['',''];
 const read=(k,d)=>localStorage.getItem('orbit1.'+k)??d;
 const write=(k,v)=>localStorage.setItem('orbit1.'+k,v);
 const host=document.createElement('div');host.id='orbit-app';document.body.append(host);
 const root=host.attachShadow({mode:'open'}),skin=document.createElement('style');
 document.head.append(skin);
 const paths={
   orbit:'<circle cx="12" cy="12" r="7.5"/><ellipse cx="12" cy="12" rx="12" ry="3.3" transform="rotate(-32 12 12)"/><circle cx="20" cy="7" r="1.6" fill="currentColor" stroke="none"/>',
   spark:'<path d="M10 4Q11 12 18 13Q11 14 10 22Q9 14 2 13Q9 12 10 4ZM18 2Q18 6 22 6Q18 6 18 10Q18 6 14 6Q18 6 18 2Z"/>',
   time:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
   list:'<path d="M3 6h11M3 11h8M3 16h6M19 17V5l3 1"/><ellipse cx="16" cy="18" rx="3" ry="2.5"/>',
   palette:'<path d="M12 3a9 9 0 1 0 0 18c5 0-1-6 4-6h1a4 4 0 0 0 4-4c0-5-5-8-9-8Z"/><circle cx="7" cy="12" r="1"/><circle cx="10" cy="8" r="1"/><circle cx="15" cy="8" r="1"/>',
   down:'<path d="M4 4h11a3 3 0 0 1 3 3v6l-5 8a2 2 0 0 1-3-2l1-5H5c-2 0-3-1-2.5-3L4 4Zm14 0h3v10h-3"/>',
   like:'<path d="M12 21S2 15 2 8a5.5 5.5 0 0 1 10-3A5.5 5.5 0 0 1 22 8c0 7-10 13-10 13Z"/>',
   never:'<circle cx="12" cy="12" r="9"/><path d="m6 6 12 12"/>',
   redo:'<path d="M20 10a8 8 0 1 0-.7 6M20 4v6h-6"/>',
   tune:'<path d="M3 7h4m5 0h9M3 17h9m5 0h4"/><circle cx="9.5" cy="7" r="2.5"/><circle cx="14.5" cy="17" r="2.5"/>',
   close:'<path d="M5 5 19 19M5 19 19 5"/>',
   plus:'<path d="M12 4v16M4 12h16"/>',
   play:'<path d="M6 4.1a1 1 0 0 1 1.5-.85l13 7.9a1 1 0 0 1 0 1.7l-13 7.9A1 1 0 0 1 6 19.9Z" fill="currentColor" stroke="none"/>',
   pause:'<path d="M6 5h4v14H6zM14 5h4v14h-4z" fill="currentColor" stroke-linejoin="round"/>',
   copy:'<rect x="8" y="8" width="12" height="13" rx="3"/><path d="M4 15H3V6q0-3 3-3h9v2"/>',
   export:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4"/>',
   check:'<path d="M5 12l5 5L20 6"/>'
 };
 const icon=n=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+paths[n]+'</svg>';
 root.innerHTML=`<style>:host{all:initial;color-scheme:dark;--ui:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI Variable","Segoe UI","Microsoft YaHei UI","PingFang SC",sans-serif}
*{box-sizing:border-box}
dialog{--bg:#202125;--panel:#1b1b20;--soft:#ffffff0e;--rail:#29292ee6;--fg:#f8f8fa;--secondary:#bdbec6;--sub:#ababB5;--edge:#ffffff16;--active:#ffffff1c;--tint:#ff7087;--cta:#c31943;--tintWash:rgba(255,86,118,.14);
 color-scheme:dark;overflow:hidden;color:var(--fg);padding:0;margin:auto;width:min(974px,96vw);height:min(728px,92vh);max-width:none;max-height:none;border:1px solid var(--edge);border-radius:26px;box-shadow:0 30px 100px #0007,0 2px 16px #0003,inset 0 1px #fff1;backdrop-filter:blur(44px) saturate(155%);-webkit-backdrop-filter:blur(44px) saturate(155%);background:var(--rail);font:14px/1.45 var(--ui);-webkit-font-smoothing:antialiased;text-align:left}
dialog[open]{display:grid;grid-template-columns:206px minmax(0,1fr);animation:appear .2s ease-out}
@keyframes appear{from{opacity:0;transform:scale(.98) translateY(5px)}}
dialog::backdrop{background:#06071270;backdrop-filter:blur(6px)}
[hidden]{display:none!important}
button,input{font:inherit;color:inherit;outline-offset:3px}
button{display:inline-flex;gap:7px;align-items:center;justify-content:center;cursor:pointer;color:var(--fg);background:transparent;border:none;border-radius:50px;min-height:34px;padding:6px 12px;white-space:nowrap;font-weight:550;transition:background .16s ease,transform .16s ease}
button:hover{background:var(--soft)}
button:active{transform:scale(.965)}
button:focus-visible,input:focus-visible{outline:2px solid var(--tint)}
button:disabled{opacity:.53;cursor:default}
svg{width:18px;height:18px;flex:none;vertical-align:middle;pointer-events:none}
nav{display:flex;flex-direction:column;gap:3px;padding:18px 12px 16px;min-height:0;overflow:auto;scrollbar-width:thin}
.brand{display:flex;align-items:center;gap:10px;padding:5px 10px 18px;font-weight:670;font-size:21px;letter-spacing:-.7px}
.brand i,.welcome i{display:grid;place-items:center;color:white;width:35px;height:35px;border-radius:11px;background:linear-gradient(150deg,#ff799d,#fa305a 57%,#d00d43);box-shadow:inset 0 1px 1px #ffffff77,0 4px 10px #aa114122}
.brand svg{width:25px;height:25px}
nav button{justify-content:flex-start;gap:11px;font-weight:500;border-radius:12px;min-height:39px;padding-inline:12px}
nav button svg{color:var(--tint);width:19px;height:19px}
nav button.on{background:var(--active);font-weight:640}
nav label{color:var(--sub);font-size:12px;padding:17px 12px 4px;font-weight:640}
nav .space{flex:1}
#version{color:var(--sub);font-size:12px;padding:12px 13px 0;font-variant-numeric:tabular-nums;border-top:1px solid var(--edge)}
main{background:var(--bg);min-width:0;min-height:0;display:flex;flex-direction:column;border-left:1px solid var(--edge);padding:0 26px}
header{display:flex;align-items:center;justify-content:space-between;padding:21px 0 15px;gap:8px}
header>div:first-child{flex:1;min-width:0}
h1{font-size:26px;line-height:1.2;margin:0;font-weight:700;letter-spacing:-.65px}
h2{font-size:18px;letter-spacing:-.3px;margin:0 0 6px}
p{margin:0;color:var(--secondary)}
small,#desc,#msg,#daily{font-size:12px;color:var(--secondary)}
#desc{display:block;margin-top:5px}
.tools{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.glass,footer button,.line button:not(.primary),#history.on,.undo{background:var(--soft);box-shadow:0 1px 3px #0001,inset 0 0 0 1px var(--edge),inset 0 1px #ffffff12}
.glass:hover,footer button:hover,.line button:not(.primary):hover,.undo:hover{background:var(--active)}
button.primary{background:var(--cta);color:white;box-shadow:inset 0 1px #ffffff30,0 2px 4px #00000010}
.primary:hover{filter:brightness(1.1)}
#close,.round{width:34px;min-width:34px;height:34px;padding:0}
#close svg{width:16px}
#sources,#colors{padding:15px;border-radius:18px;background:var(--soft);margin:0 0 10px}
#sources .line{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
#sources .line+.line{margin-top:9px}
#sources label{font-weight:600;font-size:13px}
input{flex:1;min-width:100px;background:var(--panel);border:1px solid var(--edge);padding:8px 12px;border-radius:10px;font-size:13px}
.line small{flex:1;min-width:125px}
#colors{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
#colors button{background:var(--panel);padding:18px 12px;justify-content:flex-start;border-radius:12px;gap:12px}
#colors button:before{content:"";width:25px;height:25px;border-radius:50%;background:linear-gradient(130deg,#ffffff30,transparent),var(--c);box-shadow:inset 0 0 0 1px #0002}
#colors button.on{box-shadow:inset 0 0 0 2px var(--tint)}
#colors button.on:after{content:"✓";margin-left:auto;font-size:17px;color:var(--tint)}
#colors small{grid-column:1/-1}
#msg,#daily{overflow-wrap:anywhere;flex:none}
#msg:not(:empty){padding:0 0 10px}
#msg.error{color:var(--tint);font-size:14px}
#daily{border-top:1px solid var(--edge);padding:11px 0 15px;display:flex;align-items:center;gap:8px;font-variant-numeric:tabular-nums}
#daily:before{content:"";width:7px;height:7px;border-radius:50%;background:var(--tint);flex:none}
#rows{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--active) transparent}
.row{display:flex;align-items:center;gap:11px;min-height:64px;border-bottom:1px solid var(--edge);padding:8px 6px;position:relative}
.row:hover{background:var(--soft);border-radius:10px}
.row>small{width:20px;text-align:center;font-variant-numeric:tabular-nums;color:var(--sub)}
.row .art{margin:0;flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:8px;overflow:hidden;background:linear-gradient(135deg,hsl(var(--h) 45% 58%),hsl(calc(var(--h) + 35) 40% 28%));color:#fffe;position:relative}
.art img{position:absolute;width:100%;height:100%;object-fit:cover;inset:0}
.row>div{flex:1;min-width:0}
.row strong,.row small,.why{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.row strong{font-size:14px;font-weight:600;line-height:1.6}
.row>div small{font-size:13px}
.why{font-size:12px;color:var(--secondary);width:clamp(84px,14vw,154px)}
.row time{color:var(--sub);font-size:12px;font-variant-numeric:tabular-nums}
.row aside{display:flex;gap:1px}
.row aside button{color:var(--secondary);width:33px;min-height:33px;padding:0}
.row aside button.on,.row aside button:hover{color:var(--tint);background:var(--tintWash)}
.row aside button.on svg{stroke-width:2.4}
.play{border-radius:50%;color:var(--tint);background:var(--tintWash);padding:0;width:35px;height:35px;flex:none}
.play svg{width:17px;height:17px}.play:hover,.playing .play{background:var(--cta);color:white}
.playing strong{color:var(--tint)}
footer{display:flex;gap:9px;padding:14px 0;align-items:center;flex-wrap:wrap}
footer .line{display:flex;flex-wrap:wrap;align-items:center;gap:8px;width:100%}footer:empty{display:none}footer .primary{margin-left:auto}
.welcome{height:100%;min-height:185px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:8px;padding:8px 12px}
.welcome i{width:70px;height:70px;border-radius:20px;margin-bottom:9px}
.welcome i svg{width:48px;height:48px}.welcome h2{font-weight:670;font-size:21px;margin:0}
.welcome p{font-size:13px;max-width:354px;line-height:1.7}
dialog[aria-busy=true] #go svg{animation:orbitspin 1s linear infinite}
@keyframes orbitspin{to{transform:rotate(360deg)}}
dialog[data-mode=light]{color-scheme:light;--bg:#fff;--panel:#fff;--rail:#f4f4f6ea;--soft:#2222340b;--fg:#1c1c1e;--secondary:#54545c;--sub:#62626b;--edge:#17172119;--active:#15152114;--tint:#b61038;--tintWash:#c4194011}
@media(prefers-color-scheme:light){
 dialog[data-mode=auto]{color-scheme:light;--bg:#fff;--panel:#fff;--rail:#f4f4f6ea;--soft:#2222340b;--fg:#1c1c1e;--secondary:#54545c;--sub:#62626b;--edge:#17172119;--active:#15152114;--tint:#b61038;--tintWash:#c4194011}
}
@media(max-width:950px){dialog[open]{grid-template-columns:167px minmax(0,1fr)}main{padding:0 18px}.why{display:none}.row{gap:8px}nav{padding-inline:8px}nav button{gap:8px}}
@media(max-width:750px),(max-height:510px){
 dialog[open]{display:flex;flex-direction:column;border-radius:19px;height:96vh}
 nav{padding:9px;flex-direction:row;flex:none;overflow-x:auto;gap:4px}
 nav .brand,nav label,nav .space,#version{display:none}
 nav button{min-height:34px;padding:5px 10px;gap:5px;font-size:13px}
 main{flex:1;border:0;padding:0 13px;overflow:auto}
 header{padding:12px 0;flex-wrap:wrap}
 h1{font-size:20px}#desc{display:none}#rows{min-height:150px}
 .row>small,.row time{display:none}.tools{gap:5px}.row{padding-inline:2px}
 #daily{padding:8px 0}footer{gap:6px;padding:9px 0}footer button{font-size:12px;padding:5px 9px}
}
@media(max-width:485px){
 .row{gap:6px}.row aside button{width:29px;min-height:32px}.row aside svg{width:16px}.row .art{width:34px;height:34px}
 .row strong{font-size:13px}.row>div small{font-size:12px}
 #go{padding-inline:10px;font-size:13px}.tools button svg{width:16px}#go svg{display:none}
 .tools{flex-wrap:nowrap}.line input{width:70px}#colors{grid-template-columns:1fr}footer button svg{display:none}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;transform:none!important}}
@media(prefers-reduced-transparency:reduce),(prefers-contrast:more){dialog{background:var(--panel);backdrop-filter:none;--edge:currentColor}dialog::backdrop{backdrop-filter:none}}
@media(forced-colors:active){button,dialog{border:1px solid ButtonText}button.on{outline:2px solid Highlight}.play{color:ButtonText}}

#appearance{margin:3px 0 20px}
#appearance h2{font-size:15px;margin-bottom:10px}
#mode{background:var(--soft);border:1px solid var(--edge);border-radius:26px;display:flex;padding:3px;gap:2px;width:fit-content;max-width:100%;margin-bottom:24px}
#mode button{padding:5px 20px;min-height:31px;font-size:13px}
#mode button.on{background:var(--panel);box-shadow:inset 0 0 0 1px var(--edge),0 1px 4px #0002}
#colors{margin-top:0}#appearance small{display:block;line-height:1.65}
#appearance+ #msg{margin-top:4px}
.row time:not(:empty){min-width:32px;text-align:right}
dialog:has(#appearance:not([hidden])) main{overflow:auto}
nav .tab:focus:not(:focus-visible){outline:0}
@media(max-width:485px){#mode button{padding-inline:12px}}
.orbit-check{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:16px 8px;border-bottom:1px solid var(--edge);font-size:14px}.orbit-check strong{flex:none;font-weight:550}.orbit-check span{text-align:right;color:var(--secondary);overflow-wrap:anywhere}
dialog{width:min(1050px,96vw);height:min(778px,93vh)}
dialog[data-mode=dark]{--bg:#151519;--rail:#1e1e24f5;--panel:#22232a;--tint:#ffa2b7;--cta:#bd2958;--active:#ffffff13}
#blend{display:flex;gap:2px;background:var(--soft);border:1px solid var(--edge);padding:3px;border-radius:25px}
#blend button{font-size:12px;min-height:29px;padding:4px 12px;color:var(--secondary)}
#blend button[aria-pressed=true]{color:var(--fg);background:var(--active);box-shadow:0 1px 3px #0002}
#mix{display:flex;align-items:center;gap:14px;margin-bottom:14px;padding:14px 16px;border-radius:20px;border:1px solid var(--edge);background:linear-gradient(112deg,#ac508b24,#7256b41a 55%,#7baafa0e)}
#mix .stats{flex:1;min-width:0}#mix strong{font-size:17px;letter-spacing:-.2px}
#mix small{display:block;margin-top:3px;line-height:1.5}#mix .disc{flex:none;width:60px;height:60px;display:grid;place-items:center;border-radius:15px;background:radial-gradient(circle,#12101c 6%,#f5cce7 7% 10%,#bc6bc3 11% 18%,transparent 19%),repeating-radial-gradient(circle,transparent 0 2px,#fff2 2.5px 3px),conic-gradient(from 40deg,#8c8dff,#32265a,#e76c92,#441b56,#8c8dff);box-shadow:inset 0 1px #ffffff52,0 4px 12px #0002}
#rows .row:hover{background:var(--soft)}.row .swap{padding:4px 7px;min-height:30px;font-weight:500;font-size:12px;color:var(--secondary);background:var(--soft)}
.row .swap:hover{background:var(--tintWash);color:var(--tint)}.why{width:clamp(95px,13vw,165px)}
#rows .row{gap:8px}nav #importLog{font-size:13px}
dialog[data-working=true] #daily:before{background:#ffc765}
@media(max-width:850px){#mix .disc{display:none}#blend button{padding:4px 7px}#mix{gap:6px;padding:9px}#mix strong{font-size:14px}.row time{display:none}}
@media(max-width:560px){#mix{flex-wrap:wrap}#mix .stats{display:none}.row .swap{padding:3px 5px}#rows .row{gap:4px}.row aside button{width:26px}#blend{margin:auto}footer{flex-wrap:nowrap;overflow:auto}}
@media(max-height:580px){#mix{display:none}main{overflow:auto}#rows{min-height:140px}}
</style>
 <dialog aria-labelledby="orbitTitle" lang="zh-CN">
 <nav aria-label="Orbit 导航">
   <div class="brand"><i>${icon('orbit')}</i>Orbit</div>
   <button class="tab">${icon('spark')}每日发现</button>
   <label>音乐库</label>
   <button id="today">${icon('time')}自动歌单</button>
   <button id="last">${icon('redo')}上次预览</button>
   <button id="importLog" title="选择 Spotify 播放历史 JSON，文件只在本机解析">${icon("export")}导入播放历史</button>
   <button id="history">${icon('like')}我的反馈</button>
   <label>工具</label>
   <button class="tab">${icon('list')}歌单整理</button>
   <button class="tab">${icon('palette')}外观</button>
   <button id="diagnose">${icon('check')}连接检查</button>
   <div class="space"></div><div id="version">Orbit 3.0</div>
 </nav>
 <main>
   <header><div><h1 id="orbitTitle">每日发现</h1><small id="desc"></small></div>
   <div class="tools"><button class="round glass" id="edit" aria-label="编辑参考歌单" title="编辑参考歌单" aria-controls="sources" aria-expanded="false">${icon('tune')}</button>
   <button id="go" class="primary"></button><button id="close" title="关闭 (Esc)" aria-label="关闭" class="glass">${icon('close')}</button></div></header>
   <div id="mix"><div class="disc"></div><div class="stats"><strong id="mixline"></strong><small id="mixsub"></small></div><div id="blend" role="group" aria-label="推荐倾向"></div></div>
   <div id="sources" hidden>
     <div class="line"><label for="srcA">歌单 A</label><input id="srcA" spellcheck="false" placeholder="Spotify 歌单链接或 ID"></div>
     <div class="line"><label for="srcB">歌单 B</label><input id="srcB" spellcheck="false" placeholder="可留空"></div>
     <div class="line"><small id="hint"></small><button id="reset">清空输入</button><button id="saveSources" class="primary">完成</button></div>
   </div>
   <section id="appearance" hidden><h2>Orbit 面板</h2><div id="mode" role="group" aria-label="明暗模式"></div><h2>Spotify 桌面配色</h2><div id="colors"></div><small>使用 mcloud 时，选择「原始外观」可让主题管理桌面颜色。</small></section>
   <div id="msg" role="status" aria-live="polite"></div>
   <div id="rows" role="region" aria-label="曲目与反馈" tabindex="0"></div>
   <footer></footer><div id="daily" role="status"></div>
 </main></dialog>`;
 const $=s=>root.querySelector(s),dlg=$('dialog'),msg=(t,error=false)=>{$('#msg').textContent=t;$('#msg').classList.toggle('error',error)};
 function labelButton(el,n,label,mini=false){
   el.innerHTML=icon(n);if(!mini)el.append(document.createTextNode(label));
   el.setAttribute('aria-label',label);el.title=label;
 }
 const actions={'复制链接':'copy','导出 TXT':'export','新建歌单':'plus','换一批':'redo','确认创建':'check'};
 const button=(parent,title,fn)=>{
   const el=document.createElement('button');el.textContent=title;el.onclick=fn;
   if(actions[title])labelButton(el,actions[title],title);
   parent.append(el);return el;
 };
 function setPanel(open){$('#mix').hidden=open||view!=='main';
   $('#sources').hidden=!open;$('#edit').setAttribute('aria-expanded',String(open));
 }
 function welcome(title,detail,n='orbit'){
   const w=document.createElement('div');w.className='welcome';
   const a=document.createElement('i'),h=document.createElement('h2'),p=document.createElement('p');
   a.innerHTML=icon(n);h.textContent=title;p.textContent=detail;w.append(a,h,p);$('#rows').replaceChildren(w);
 }
 const palettes={'原始外观':['#8ceaff','#10131b'],'冰川蓝':['#7ae8ff','#101e2e'],'暮光紫':['#d0b4ff','#241931'],'琥珀金':['#ffd571','#2b2118']};
 function theme(name){
   const [a,b]=palettes[name];dlg.style.setProperty('--accent',a);dlg.style.setProperty('--glow',a+'50');
   skin.textContent=name==='原始外观'?'':`
   body .Root__nav-bar,body .Root__now-playing-bar,body .main-nowPlayingBar-container,body .main-yourLibraryX-library,body .Root__main-view,body .main-view-container {background:linear-gradient(125deg,${b},#101114)!important}
   body .Root__main-view,body .Root__nav-bar {border-radius:16px!important}
   body .main-trackList-trackListRow:hover{background-color:${a}22!important;border-radius:10px!important}
   body .main-playPauseButton-button{background-color:${a}!important;color:#101114!important}
   body .Root__now-playing-bar{border-top:2px solid ${a}70!important}
   body .encore-dark-theme{--text-bright-accent:${a};--background-tinted-highlight:${a}22;--essential-bright-accent:${a}}
   `;
   for(const el of $('#colors').children)el.classList.toggle('on',el.textContent===name);
   write('skin',name);
 }
 for(const [n,[a]] of Object.entries(palettes))button($('#colors'),n,()=>theme(n)).style.setProperty('--c',a);
 const previousInstall=read('skin',null)!==null;
 theme(Object.hasOwn(palettes,read('skin',''))?read('skin'):'原始外观');
 function setMode(mode){
   dlg.dataset.mode=mode;
   for(const el of $('#mode').children){
     const on=el.dataset.mode===mode;
     el.classList.toggle('on',on);el.setAttribute('aria-pressed',String(on));
   }
 }
 for(const [mode,label] of [['auto','跟随系统'],['light','浅色'],['dark','深色']]){
   const b=button($('#mode'),label,()=>{setMode(mode);write('mode',mode)});b.dataset.mode=mode;
 }
 setMode(read('mode','dark'));
 let tab=0,busy=false,round=0,view='main',opened=false;
 const inputs=[...root.querySelectorAll('input')],tabs=[...root.querySelectorAll('nav .tab')];
 const link=id=>id?'https://open.spotify.com/playlist/'+id:'';
 function loadInputs(){inputs.forEach((e,i)=>{e.value=link(read(i,defaults[i]))})}
 loadInputs();inputs.forEach(e=>e.oninput=()=>{round=0;clear()});
 const navs=[...root.querySelectorAll('nav button')];
 function clear(){showing=null;$('#rows').replaceChildren();$('footer').replaceChildren();msg('')}
 function navigate(id,heading,desc=''){
   view=id;clear();$('#mix').hidden=id!=='main';summary();setPanel(id==='merge');$('#appearance').hidden=id!=='skin';
   $('#edit').hidden=id!=='main';$('#go').hidden=!['main','merge'].includes(id);
   $('#saveSources').hidden=id!=='main';
   navs.forEach(el=>{
     const active=el==={main:tabs[0],merge:tabs[1],skin:tabs[2],today:$('#today'),last:$('#last'),history:$('#history'),diagnose:$('#diagnose')}[id];
     el.classList.toggle('on',active);el.setAttribute('aria-current',active?'page':'false');
   });
   $('h1').textContent=heading;$('#desc').textContent=desc;
   $('#hint').textContent=id==='merge'?'仅用于整理，不更改推荐来源。':'只用 A 和 B 选歌，播放历史仅用于去重。';
   $('#daily').hidden=id!=='main'&&id!=='today';
   labelButton($('#go'),id==='merge'?'list':'redo',id==='merge'?'预览合并':'生成新推荐');
 }
 function select(i){
   tab=i;loadInputs();
   if(!i){
     navigate('main','每日发现',new Date().toLocaleDateString('zh-CN',{month:'long',day:'numeric',weekday:'long'})+' · 每天 09:00 更新');
     welcome('今天，听点没听过的','先试听，再选喜欢的。听过的单曲可以单独换掉，歌手不设限制。','spark');
     if(sessionUser)restoreCurrent(sessionUser);
   }else if(i===1){
     navigate('merge','歌单整理','合并歌单并按曲目 ID 去重');
     welcome('保留原来的歌单','粘贴歌单链接并预览。只有确认新建后，才会把曲目写入新歌单。','list');
   }else{
     navigate('skin','外观','面板明暗与桌面配色可分别设置');

   }
 }
 const modes={mix:'均衡',close:'熟悉风格',explore:'多找新艺人'};
 const dayKey=u=>'v3.day.'+u;
 const lastKey=u=>'v2.last.'+u;
 let showing=null;
 function drawMode(){
  for(const b of $('#blend').children)b.setAttribute('aria-pressed',String(b.dataset.id===read('v3.mode','mix')));
 }
 for(const [id,name] of Object.entries(modes)){
  const b=button($('#blend'),name,()=>{write('v3.mode',id);drawMode();msg('下一批使用「'+name+'」模式，现有结果不变。')});b.dataset.id=id;
 }
 drawMode();
 function summary(batch=null){
  $('#mixline').textContent=batch?batch.list.length+' 首 · '+new Set(batch.list.map(lead)).size+' 位主唱':'每天 20 首';
  $('#mixsub').textContent=batch?(modes[batch.mode]||'均衡')+' · '+(batch.reserve?.length||0)+' 首备选':'从两张歌单出发，排除已知熟歌';
 }
 function showBatch(uid,batch,slot){
  clear();summary(batch);showing={uid,batch,slot};
  msg(batch.info);show(batch.list,batch.title,uid);
  if(view==='main'){
   const auto=slot===dayKey(uid);
   $('#desc').textContent=auto?batch.day+' · 今日选曲':batch.day+' · 手动试听';
   const status=readJson('daily.'+uid,{});
   if(auto&&status.current?.day!==batch.day&&status.pending!==batch.day&&batch.list.length===20){
    const sync=button($('footer'),'同步今日歌单',()=>run(async()=>{
     checkPause(true);await publish(uid,batch);showBatch(uid,batch,slot);
    }));sync.className='glass';
   }
  }
 }
 function restoreCurrent(uid){
  if(view!=='main'||busy||!$('#sources').hidden||!uid)return;
  const day=stamp(new Date()),d=readJson(dayKey(uid),null),m=readJson(lastKey(uid),null);
  const a=readJson('daily.'+uid,{}).current;
  if(d?.day===day&&d.list?.length)return showBatch(uid,d,dayKey(uid));
  if(a?.day===day&&a.tracks?.length){clear();msg('今日已同步 · '+a.tracks.length+' 首');summary({list:a.tracks});show(a.tracks,titleFor(day),uid);return}
  if(m?.day===day&&m?.list?.length)showBatch(uid,m,lastKey(uid));
 }
 function replaceOne(uid,t){
  return run(async()=>{
   await requireUser(uid);
   if(!showing||showing.uid!==uid)throw changedUser();
   const {batch,slot}=showing;
   const idx=batch.list.findIndex(x=>x.uri===t.uri);if(idx<0)return;
   const fresh=readJson(slot,null);if(!fresh||fresh.token!==batch.token)throw Error('列表已更新，请重新打开每日发现。');
   record(uid,[t]);const known=history(uid),votes=votesFor(uid);
   const pool=(batch.reserve||[]).filter(x=>!known.has(x)&&votes[voteId(x)]?.value!=='never');
   const next=pool.shift();
   if(!next)throw Error('已记住这首歌。备选已用完，点「换一批」继续。');
   const updated={...batch,list:batch.list.map((x,i)=>i===idx?next:x),reserve:pool,token:crypto.randomUUID()};
   record(uid,[next]);storeJson(slot,updated);
   const top=$('#rows').scrollTop;
   showBatch(uid,updated,slot);$('#rows').scrollTop=top;
   msg('已换成「'+next.name+'」。仅调整本机试听，不改动已同步的歌单。');
  });
 }
 function parseLog(rows,known){
  if(!Array.isArray(rows))throw Error('需要 Spotify 播放历史 JSON 数组。');
  let n=0;
  for(const x of rows){
   if(!x||typeof x!=='object'||Number(x.ms_played??x.msPlayed??1)<=0)continue;
   const uri=String(x.spotify_track_uri||''),name=String(x.master_metadata_track_name||x.trackName||'');
   const a=String(x.master_metadata_album_artist_name||x.artistName||'');
   const match=/^spotify:track:[a-zA-Z0-9]{22}$/.test(uri);
   if(!match&&!(a&&name))continue;
   known.add({uri:match?uri:'log:'+key(name+'|'+a),name,artists:a?[{name:a}]:[]});n++;
  }
  return n;
 }
 $('#importLog').onclick=()=>{
  const file=document.createElement('input');file.type='file';file.accept='.json';file.multiple=true;
  file.onchange=()=>run(async()=>{
   const uid=await user(),h=index();let n=0;
   for(const f of file.files){
    if(f.size>60*1024*1024)throw Error('单个文件请控制在 60 MB 以内。');
    let data;try{data=JSON.parse((await f.text()).replace(/^\uFEFF/,''))}catch{throw Error('请选择解压后的播放历史 JSON 文件。')}
    n+=parseLog(data,h);await wait(0);
   }
   if(!n)throw Error('没有识别出 Spotify 音乐播放记录。');
   await requireUser(uid);
   const combined=[...new Set([...history(uid).export(),...h.export()])];
   storeJson(historyKey(uid),combined);
   msg('已识别 '+n+' 条播放记录。仅保存在这台电脑，用于排除熟歌，下次生成生效。');
  });
  file.click();
 };

 $('#edit').onclick=()=>{if(!$('#sources').hidden)loadInputs();setPanel($('#sources').hidden);if(!$('#sources').hidden)inputs[0].focus()};
 $('#saveSources').onclick=()=>run(async()=>{
   const ids=inputs.map(e=>e.value.trim()?parse(e.value):'');
   if(!ids[0])throw Error('请先填写歌单 A。');
   await readSources(ids.filter(Boolean),msg);ids.forEach((id,i)=>write(i,id));loadInputs();setPanel(false);msg('已保存，下次生成时生效。');
 });
 tabs.forEach((e,i)=>e.onclick=()=>select(i));
 $('#reset').onclick=()=>{inputs.forEach((e,i)=>{e.value=link(defaults[i])});round=0;msg(tab?'已清空输入。':'点击「完成」保存。')};
 $('#close').onclick=()=>dlg.close();
 const open=async()=>{
   if(!dlg.open)dlg.showModal();if(view==="main"&&!savedIds().length){setPanel(true);msg("请先填写自己的参考歌单 A，B 可选。保存后开启每日 09:00 自动私人歌单。");return}
   if(view==='main'&&!busy&&!running){
     if(sessionUser&&platformName()&&platformName()!==sessionUser)selectSafe();opened=true;await bindSession();
     if(sessionUser&&view==='main'&&!busy&&!$('#rows').querySelector('.row'))restoreCurrent(sessionUser);
   }
   syncPlay();
 };
 new S.Topbar.Button('Orbit · 音乐工具','<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><ellipse cx="12" cy="12" rx="12" ry="4" transform="rotate(-32 12 12)"/></svg>',open);
 if(S.Menu?.Item)new S.Menu.Item('Orbit · 音乐工具',false,open).register();
 function parse(v){
   const m=v.trim().match(/^(?:(?:https:\/\/open\.spotify\.com\/(?:intl-[\w-]+\/)?playlist\/)|spotify:playlist:)?([a-zA-Z0-9]{22})\/?(?:[?#].*)?$/);
   if(!m)throw Error('请填写完整的 Spotify 歌单链接或 22 位 ID。');return m[1]
 }
 // All identity tests, ranking and quotas run locally. No audio or playlist uploads.
 const valid=id=>typeof id==='string'&&/^[a-zA-Z0-9]{22}$/.test(id);
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const stamp=d=>[d.getFullYear(),('0'+(d.getMonth()+1)).slice(-2),('0'+d.getDate()).slice(-2)].join('-');
 const titleFor=d=>'Orbit · 每日发现 '+d;
 function hash(s,h=2166136261){for(const c of s)h=Math.imul(h^c.codePointAt(0),16777619);return (Math.imul(h^(h>>>16),2246822507)>>>0)}
 const noise=s=>hash(s)/4294967296;
 const key=s=>hash(s).toString(36)+'.'+hash(s,100007).toString(36);
 const norm=s=>String(s??'').normalize('NFKD').toLowerCase().replace(/\p{M}+/gu,'').replace(/[^\p{L}\p{N}]/gu,'');
 const suffix=/\s+(?:-|–|—|:)\s*(?=[^\n]*(?:mix|edit|version|remaster|reverb|slowed|sped up|acoustic|instrumental|live\b|from\b|deluxe|mono|stereo|单曲|伴奏|现场|翻唱|加速|降速)).*$/iu;
 function base(s){
   const name=String(s||'').normalize('NFKC');
   return norm(name.replace(/\([^()]*\)|\[[^\]]*\]|【[^】]*】/g,' ').replace(suffix,'').replace(/\s+(?:ft\.?|feat\.?|featuring|with)\s+.+$/i,m=>/^\s+with/i.test(m)?m:'').replace(/\s+(?:sped up|slowed|remastered|remix)(?:\s+\d{4})?$/i,''))||norm(name);
 }
 function track(row){
   const t=row?.item?.data??row?.track?.data??row?.track??row?.item??row?.data??row;
   const meta=t?.metadata??{};
   const uri=t?.uri??t?._uri??t?.link??row?.uri??(valid(t?.id)?'spotify:track:'+t.id:'');
   if(typeof uri!=='string'||!uri.startsWith('spotify:track:')||!valid(uri.slice(14)))return null;
   const raw=t.artists?.items??t.artists??t.creators??[t.artist??{name:meta.artist_name,uri:meta.artist_uri}];
   const artists=(Array.isArray(raw)?raw:[]).map(a=>({uri:a?.uri??(valid(a?.id)?'spotify:artist:'+a.id:''),name:String(a?.name??a?.profile?.name??'')})).filter(a=>a.name||a.uri);
   const ms=Number(t.duration_ms??t.duration?.totalMilliseconds??t.duration?.milliseconds??t.duration??t.trackDuration?.totalMilliseconds??t.playback?.duration_ms??meta.duration??0);
   const album=t.albumOfTrack??t.album;
   const albumId=album?.uri?.split(':').pop()||album?.id||meta.album_uri?.split(':').pop()||'';
   return {uri,albumId:valid(albumId)?albumId:'',image:artwork(t),name:String(t.name??t.title??meta.title??''),artists,by:artists.map(a=>a.name).join(', '),ms:Number.isFinite(ms)?ms:0,
     isrc:String(t.external_ids?.isrc??t.isrc??meta.isrc??'').toUpperCase(),original:t.linked_from?.uri||'',
     playable:t.is_playable!==false&&t.playability?.playable!==false&&t.isPlayable!==false&&!t.is_local};
 }
 const artistKeys=a=>[a?.uri, norm(a?.name)].filter(Boolean);
 const artistKey=a=>norm(a?.name)||a?.uri;
 function signatures(t){
   const out=['u'+t.uri];if(t.original)out.push('u'+t.original);
   if(t.isrc)out.push('i'+t.isrc);
   const name=base(t.name),p=t.artists?.[0];
   if(name&&p){
     for(const a of artistKeys(p))out.push('s'+name+'|'+a);
     if(t.ms)for(const a of t.artists)if(artistKey(a))out.push('d'+name+'|'+artistKey(a)+'|'+Math.round(t.ms/1000));
   }
   return out;
 }
 function index(previous=[]){
   const bits=new Set(previous);
   const add=t=>signatures(t).forEach(s=>bits.add(key(s)));
   const has=t=>signatures(t).some(s=>{
     if(s[0]!=='d')return bits.has(key(s));
     const i=s.lastIndexOf('|'),n=Number(s.slice(i+1));
     for(let x=-3;x<=3;x++)if(bits.has(key(s.slice(0,i+1)+(n+x))))return true;
     return false;
   });
   return {add,has,export:()=>Array.from(bits)};
 }

 function voteWeight(votes){
   const scores=new Map();
   for(const v of Object.values(votes)){
     for(const [k,factor] of [[v.tag,.6],[v.anchor,.4]])if(k){
       const n=(v.value==='like'?1:v.value==='skip' ? -1.5:-2)*factor;
       scores.set(k,(scores.get(k)||0)+n);
     }
   }
   return k=>Math.min(2,Math.max(-4,scores.get(k)||0));
 }

 function artwork(t){
   const x=t?.albumOfTrack?.coverArt?.sources??t?.album?.coverArt?.sources??t?.album?.images??t?.coverArt?.sources??t?.images??[];
   const url=(Array.isArray(x)?x.find(a=>a.width>=80&&a.width<=320)??x[0]:null)?.url||t?.imageUrl||t?.metadata?.image_url||'';
   if(typeof url!=='string')return '';
   if(/^https:\/\/(i\.scdn\.co|image-cdn-[a-z0-9-]+\.spotifycdn\.com)\//.test(url))return url;
   if(/^spotify:image:[\da-f]+$/i.test(url))return 'https://i.scdn.co/image/'+url.slice(14);
   return '';
 }
 function paintPlay(b,t){
   const selected=S.Player?.data?.item?.uri===t.uri;
   const live=selected&&(S.Player?.isPlaying?.()??!S.Player?.data?.isPaused);
   labelButton(b,live?'pause':'play',(live?'暂停 ':'播放 ')+t.name,true);
   b.parentElement?.classList.toggle('playing',!!live);
 }
 function syncPlay(){for(const b of root.querySelectorAll('.play'))if(b.orbitTrack)paintPlay(b,b.orbitTrack)}
 function addRow(t,i,uid){
   const row=document.createElement('div');row.className='row';
   const number=document.createElement('small'),cover=document.createElement('figure'),txt=document.createElement('div');
   const name=document.createElement('strong'),by=document.createElement('small'),why=document.createElement('span');
   number.textContent=String(i);cover.className='art';cover.setAttribute('aria-hidden','true');
   cover.style.setProperty('--h',String(hash(t.uri)%360));cover.innerHTML=icon('list');
   if(t.image&&/^https:\/\/(i\.scdn\.co|image-cdn-[a-z0-9-]+\.spotifycdn\.com)\//.test(t.image)){
     const img=document.createElement('img');img.loading='lazy';img.alt='';img.onerror=()=>img.remove();img.src=t.image;cover.append(img);
   }
   name.textContent=t.name;by.textContent=t.by;txt.append(name,by);txt.title=t.name+' · '+t.by+' · '+(t.reason||'');
   why.textContent=t.reason||'';why.title=why.textContent;why.className='why';
   const dur=document.createElement('time');const s=Math.round(t.ms/1000);dur.textContent=s?Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):'';
   row.append(number,cover,txt,why,dur);
   if(uid&&showing?.batch?.reserve?.length){
     const s=button(row,'换掉',()=>replaceOne(uid,t));s.className='swap';s.title='听过了，只换这一首';
   }
   if(uid)feedbackBar(row,t,uid);
   const b=button(row,'播放',async()=>{
     try{
       if(S.Player?.data?.item?.uri===t.uri&&S.Player.togglePlay)await S.Player.togglePlay();
       else await S.Player.playUri(t.uri);syncPlay();
     }catch{msg('播放失败，请检查当前播放设备。',true)}
   });
   b.className='play';b.orbitTrack=t;paintPlay(b,t);
   $('#rows').append(row);
 }
 const api='https://api.spotify.com/v1',wait=ms=>new Promise(r=>setTimeout(r,ms));
 // Keep just an expiry and reason, never account details, headers or response bodies.
 const rateKey='v2.cooldown',hour=3600000;
 let pause=null,quietUntil=0,tail=Promise.resolve(),lastStart=-Infinity;
 try{
   const saved=JSON.parse(read(rateKey,'null'));
   if(Number.isFinite(saved?.until)&&saved.until>0&&saved.until<8.64e15)pause=saved;
 }catch{}
 function storePause(value){
   pause=value;
   try{write(rateKey,JSON.stringify(value))}catch{} // Session protection still applies.
 }
 function localTime(time){
   const d=new Date(Math.ceil(time/1000)*1000);
   return stamp(d).slice(5)+' '+[d.getHours(),d.getMinutes(),d.getSeconds()].map(n=>String(n).padStart(2,'0')).join(':');
 }
 function waiting(){
   const reason=pause.quota?'429 · 接口配额已用完':'429 · 请求频繁';
   if(Date.now()>=pause.until)return reason+'。等待已结束，请手动点「生成新推荐」重试。';
   const until=(pause.estimate?'未收到等待时间，暂缓至 ':'暂停至 ')+localTime(pause.until);
   return reason+'。'+until+(pause.manual?'，到时请手动重试。':'（本机时间）。');
 }
 function blocked(){
   const e=Error(waiting());e.orbitRate=true;e.status=429;return e;
 }
 function checkPause(explicit=false){
   if(!pause)return;
   if(Date.now()<pause.until||pause.manual&&!explicit)throw blocked();
   storePause(null);
   if($('#daily').textContent.startsWith('429'))note('等待已结束，可重新生成推荐。');
   if($('#msg').textContent.startsWith('429'))msg('');
 }
 function backgroundPaused(){
   try{checkPause()}catch(e){
     note(e.message);
     if($('#msg').textContent.startsWith('429'))msg(e.message,true);
     return true;
   }
   if(Date.now()<quietUntil){
     note('升级后后台请求暂缓至 '+localTime(quietUntil)+'。如刚遇到 429，请先等待。');
     return true;
   }
   if($('#daily').textContent.startsWith('升级后'))note('后台检查已恢复，每天 09:00 更新。');
   return false;
 }

 function retryTime(raw,now){
   const s=String(raw??'').trim();
   if(!s)return 0;
   const time=/^\d+(?:\.\d+)?$/.test(s)?now+Math.max(1000,Math.ceil(+s*1000)):
     /GMT$/i.test(s)?Date.parse(s):0;
   return Number.isFinite(time)&&time>now&&time<8.64e15?time:0;
 }
 function retryHeader(h){
   if(!h)return;
   try{
     if(typeof h.get==='function')return h.get('retry-after')??h.get('Retry-After');
     if(typeof h==='string')return h.match(/(?:^|\n)retry-after\s*:\s*([^\r\n]+)/i)?.[1];
     const entries=Array.isArray(h)?h:Object.entries(h);
     const val=entries.find(p=>String(p?.[0]).toLowerCase()==='retry-after')?.[1];
     return Array.isArray(val)?val[0]:val;
   }catch{}
 }
 const ratePattern=/\b429\b|too many requests|请求频繁|QUOTA_EXCEEDED/i;
 const limitError=e=>!!e?.orbitRate||Number(e?.status)===429||ratePattern.test(String(e?.message||e));
 function detectRate(value){
   if(value?.orbitRate)throw value;
   const seen=new Set(),now=Date.now();
   let hit=false,quota=false,until=0;
   // Follow transport wrappers only. Never interpret a song title as a status.
   function scan(v,depth=0){
     if(v==null||depth>10||seen.size>32)return;
     if(typeof v==='string'){
       const s=v.trim();
       if(s[0]==='{'||s[0]==='['){
         try{scan(JSON.parse(s),depth+1);return}catch{}
       }
       if(ratePattern.test(s))hit=true;
       if(/QUOTA_EXCEEDED/i.test(s))quota=true;
       return;
     }
     if(typeof v==='number'){if(v===429)hit=true;return}
     if(typeof v!=='object'||seen.has(v))return;
     seen.add(v);
     if(typeof ArrayBuffer!=='undefined'&&(ArrayBuffer.isView(v)||v instanceof ArrayBuffer)){
       if(typeof TextDecoder!=='undefined')scan(new TextDecoder().decode(v),depth+1);
       return;
     }
     if([v.status,v.statusCode,v.code].some(n=>Number(n)===429))hit=true;
     if(v.reason==='QUOTA_EXCEEDED'||v.code==='QUOTA_EXCEEDED')quota=true;
     if(typeof v.message==='string')scan(v.message,depth+1);
     for(const t of [retryHeader(v.headers),v.retryAfter,v.retry_after,v['retry-after']])
       until=Math.max(until,retryTime(t,now));
     for(const k of ['body','data','response','result','error','cause','extensions'])scan(v[k],depth+1);
     if(Array.isArray(v.errors))for(const e of v.errors.slice(0,6))scan(e,depth+1);
   }
   scan(value);
   if(!hit&&!quota)return;
   const estimate=!until;
   if(quietUntil){quietUntil=0;try{write('v2.203Background','0')}catch{}}
   // Without an explicit time there is no safe unattended retry interval.
   storePause({until:until||now+hour,estimate,quota,manual:quota||estimate});
   const e=blocked();note(e.message);throw e;
 }
 async function inspectRate(v){
   // A Fetch Response keeps its body in a stream. Preserve the original headers.
   const r=v?.response??v;
   if(Number(r?.status)===429&&(typeof r?.text==='function'||typeof r?.json==='function')){
     let body;
     try{body=await timed(typeof r.text==='function'?r.text():r.json())}catch{}
     detectRate({response:v,body});
   }
   detectRate(v);
 }
 // One queue shared by Cosmos, native library calls and artist lookups.
 // Handle rate failures before releasing the next operation. Never replay a write.
 function dispatch(call,decode=null){
   const request=tail.then(async()=>{
     checkPause();
     const delay=1000-(Date.now()-lastStart);
     if(delay>0)await wait(delay);
     checkPause();lastStart=Date.now();
     let result;
     try{result=await timed(call())}catch(e){await inspectRate(e);throw e}
     await inspectRate(result);
     return decode?decode(result):result;
   });
   tail=request.catch(()=>{});
   return request;
 }
 function guard(e){
   if(e?.orbitUnavailable||e?.orbitRate)throw e;
   detectRate(e);
   if(httpErrorCode(e)===401)failure(401,'/me');
 }
 async function timed(work){
   let id;try{return await Promise.race([work,new Promise((_,bad)=>{id=setTimeout(()=>bad(Error('连接超时')),16000)})])}
   finally{clearTimeout(id)}
 }
 // The top bar and PlaylistAPI can be ready before CosmosAsync. Resolve the
 // current client at the point of use, including after a client reload.
 function route(method,onlyGeneric=false){
   try{
     const client=window.Spicetify?.CosmosAsync;
     if(!client)return null;
     const key={GET:'get',POST:'post',DELETE:'del'}[method];
     if(!onlyGeneric && typeof client[key]==='function')return {client,key,wrapped:false};
     for(const alt of ['request','resolve']){
       if(typeof client[alt]==='function')return {client,key:alt,wrapped:true};
     }
   }catch{} // Some clients expose the property before its getter is ready.
   return null;
 }
 function unavailable(method){
   const e=Error(method==='GET'?'[O01] Spicetify 请求接口未就绪。请完全退出并重新打开 Spotify，再点「生成新推荐」。':'[O02] Spicetify 写入接口未就绪，请检查音乐库。');
   e.orbitUnavailable=true;
   return e;
 }
 // Only derive a code from errors. Raw messages may contain private URLs or
 // account data, so never send their text to the UI or to storage.
 function httpErrorCode(err){
   const seen=new Set();
   function walk(v,depth=0){
     if(v==null||depth>9||seen.size>32)return 0;
     if(typeof v==='number')return Number.isInteger(v)&&v>=400&&v<600?v:0;
     if(typeof v==='string'){
       const s=v.trim();
       if(s.startsWith('{')||s.startsWith('[')){
         try{return walk(JSON.parse(s),depth+1)}catch{}
       }
       const code=s.match(/(?:^|\bHTTP(?:\/\S+)?\s+|\bstatus(?:\s*code)?[\s:=]+|\[)([45]\d\d)\b/i);
       if(code)return +code[1];
       const auth=s.match(/\b(401|403)\b/);
       if(auth)return +auth[1];
       if(/\b(?:unauthori[sz]ed|not authenticated|invalid[_ ](?:access[_ ])?token|login required|token (?:has )?expired)\b|未登录/i.test(s))return 401;
       if(/\b(?:forbidden|insufficient_scope|insufficient client scope|permission denied)\b|无权访问/i.test(s))return 403;
       return 0;
     }
     if(typeof v!=='object'||seen.has(v))return 0;
     seen.add(v);
     if(v.isLoggedIn===false||v.loggedIn===false)return 401;
     for(const field of ['status','statusCode','httpStatus','code','response','error','body','data','cause','message']){
       const n=walk(v[field],depth+1);if(n)return n;
     }
     if(Array.isArray(v.errors))for(const x of v.errors.slice(0,4)){
       const n=walk(x,depth+1);if(n)return n;
     }
     return 0;
   }
   return walk(err);
 }
 function networkProblem(err,path,method){
   const text=[err?.name,err?.code,err?.message,err?.cause?.code,typeof err==='string'?err:''].join(' ');
   const timeout=/timeout|timed?\s*out|ETIMEDOUT|超时/i.test(text);
   const network=/failed to fetch|fetch failed|network|offline|ERR_(?:CONNECTION|INTERNET|NAME_NOT_RESOLVED)|ECONN|ENOTFOUND|EAI_AGAIN|网络|断网/i.test(text);
   const code=timeout?'N01':network?'N02':'N03';
   const hint=timeout?'等待响应超时。':network?'网络连接失败，请检查 Spotify 能否联网。':'接口未返回可识别的错误码。';
   const e=Error('['+code+'] '+apiStage(path)+' · '+method+' · '+hint);
   e.orbitNetwork=code;
   return e;
 }
 function failure(status,path){
   const code=Number(status);
   if(code===429)detectRate({status:429});
   if(code===401||code===403){
     const where=apiStage(path);
     const hint=code===401?'登录验证失败，请检查 Spotify 登录状态。':'当前账号或客户端无法访问该接口。';
     const e=Error('Spotify '+code+' · '+where+' · '+hint);
     e.status=code;
     throw e;
   }
   const e=Error('Spotify 无法访问'+apiStage(path)+(code?' ('+code+')':''));
   if(code>=400&&code<600)e.status=code;
   throw e;
 }
 async function send(method,path,data){
   checkPause();
   const readOnly=method==='GET';
   let r=route(method);
   if(!r&&readOnly){
     // Wait at most 10 seconds per read. Never delay and replay a write.
     for(let n=0;n<40&&!r;n++){await wait(250);r=route(method)}
   }
   if(!r)throw unavailable(method);
   if(readOnly&&/^\[O0[12]\]/.test($('#daily').textContent)){
     note(route('POST')?'读取接口已就绪，等待下次自动检查。':'[O02] 写入接口尚未就绪，可先手动生成预览。');
   }
   const url=api+path;
   // Some builds expose request() even when only get() accepts HTTPS
   // Spotify URLs. Keep route()'s method-specific choice when present.
   for(let attempt=0;attempt<2;attempt++){
     let received=false;
     try{
       const args=r.wrapped?[method,url]:[url];
       if(data!==undefined)args.push(data);
       return await dispatch(()=>r.client[r.key](...args),v=>{
         received=true;return decodeReply(v,path,method);
       });
     }catch(e){
       if(e?.orbitRate)throw e;
       if(!received){
         guard(e);
         const status=httpErrorCode(e);
         if(Number(status)>=400)failure(status,path);
         const notReady=/Cannot read propert(?:y|ies) of (?:undefined|null)|is not a function/i.test(String(e?.message||''));
         if(!notReady)throw networkProblem(e,path,r.key);
         if(!readOnly||attempt)throw unavailable(method);
         await wait(250);
       }else if(!readOnly||attempt||!e?.orbitFormat)throw e;
       const other=route(method,!r.wrapped);
       if(received&&(!other||other.key===r.key))throw e;
       r=other||route(method);
       if(!r)throw unavailable(method);
     }
   }
 }
 const get=path=>send('GET',path);
 function apiStage(path){
   if(path==='/me')return '账号';
   if(path.startsWith('/me/tracks'))return '点赞库';
   if(path.startsWith('/me/player/'))return '最近播放';
   if(path.startsWith('/me/playlists'))return '音乐库歌单';
   if(path.startsWith('/me/top'))return '常听曲目';
   if(path.startsWith('/search'))return '曲库搜索';
   return '歌单';
 }
 function formatProblem(path,kind){
   const e=Error('[R01] '+apiStage(path)+'返回'+kind+'，请打开「连接检查」查看详情。');
   e.orbitFormat=true;return e;
 }
 // A shortcut can return an envelope too. Check every layer before unwrapping,
 // including serialized JSON, Response objects and typed buffers.
 async function decodeReply(value,path,method){
   let v=value;
   for(let i=0;i<9;i++){
     if(v==null||v===''){
       if(method==='DELETE')return {};
       throw formatProblem(path,'空内容');
     }
     if(typeof v==='string'){
       const text=v.trim().replace(/^\uFEFF/,'');
       if(/^(?:HTTP\/\S+\s+)?(401|403|429)\b/.test(text))failure(text.match(/\b(401|403|429)\b/)[1],path);
       try{v=JSON.parse(text)}catch{throw formatProblem(path,text.startsWith('<')?'网页':'非 JSON 内容')}
       continue;
     }
     if(typeof v!=='object')throw formatProblem(path,'未知格式');
     const http=Number(v.status??v.statusCode);
     if(http>=300||v.error||v.ok===false||Number(v.code)>=400||v.errors?.length){
       const err=v.error||v.errors?.[0];
       if(err)guard(err);
       failure(http>=300?http:httpErrorCode(v),path);
     }
     if(typeof ArrayBuffer!=='undefined'&&(ArrayBuffer.isView(v)||v instanceof ArrayBuffer)){
       if(typeof TextDecoder==='undefined')throw formatProblem(path,'二进制内容');
       v=new TextDecoder().decode(v);continue;
     }
     if(typeof v.json==='function'||typeof v.text==='function'){
       if(http===204&&method==='DELETE')return {};
       try{v=await timed(typeof v.text==='function'?v.text():v.json())}
       catch(e){guard(e);throw formatProblem(path,'不可解析的正文')}
       detectRate(v);
       continue;
     }
     if(Array.isArray(v))throw formatProblem(path,'数组');
     if(v.loggedIn===false||v.isLoggedIn===false)failure(401,path);
     if(['id','username','items','tracks','snapshot_id'].some(k=>v[k]!=null))return v;
     if(typeof v.uri==='string'&&v.uri.startsWith('spotify:user:'))return v;
     const field=['body','data','response','result'].find(k=>Object.hasOwn(v,k));
     if(field){v=v[field];continue}
     return v;
   }
   throw formatProblem(path,'过多嵌套层');
 }
 const cleanId=value=>{
   if(typeof value!=='string')return '';
   const id=value.trim();
   if(!id||id.length>256||/[\x00-\x1f\x7f:/?#]/.test(id)||/^(?:undefined|null|anonymous|guest|unknown)$/i.test(id))return '';
   return id;
 };
 function identity(profile){
   if(!profile||typeof profile!=='object'||profile.type&&profile.type!=='user')return '';
   let uriId='';
   if(typeof profile.uri==='string'&&profile.uri.startsWith('spotify:user:')){
     try{uriId=cleanId(decodeURIComponent(profile.uri.slice(13)))}catch{}
   }
   const id=cleanId(profile.id)||cleanId(profile.username);
   if(id&&uriId&&id!==uriId)throw changedUser();
   return id||uriId;
 }
 function changedUser(){
   const e=Error('[A02] 账号已切换或两个账号标识不一致，已取消。请等 Spotify 完成切换后重试。');
   e.orbitUnavailable=true;
   return e;
 }
 function platformName(){
   const api=window.Spicetify?.Platform?.UserAPI;
   return cleanId(api?.username)||cleanId(api?._username);
 }
 // An action can use a fresh desktop identity for preview if /me had a
 // transport error. Do not cache a user ID. Ask the live client each time.
 // Background jobs and any verification before a mutation never use this path.
 let readAction=null;
 async function identify(action=null){
   checkPause();
   const before=platformName();
   let profile={}, issue=action?.failure||null;
   if(!issue){
     try{profile=await get('/me')}
     catch(e){
       if(!e?.orbitFormat&&!(action&&e?.orbitNetwork))throw e;
       issue=e;
     }
   }
   const remote=identity(profile)||identity(profile.user);
   const native=window.Spicetify?.Platform?.UserAPI;
   let live='';
   if(!remote&&typeof native?.getUser==='function'){
     let v;
     try{v=await dispatch(()=>native.getUser())}
     catch(e){
       guard(e);
       const status=httpErrorCode(e);
       if(status)failure(status,'/me');
       if(issue)throw issue;
     }
     if(v?.error||v?.errors?.length||v?.ok===false||Number(v?.status??v?.statusCode??v?.code)>=400)
       failure(httpErrorCode(v),'/me');
     if([v,v?.user,v?.data].some(x=>x?.isLoggedIn===false||x?.loggedIn===false))failure(401,'/me');
     live=identity(v)||identity(v?.user)||identity(v?.data);
   }
   if(profile.isLoggedIn===false||profile.loggedIn===false)failure(401,'/me');
   const local=platformName();
   if(issue&&!live)throw issue;
   const uid=remote||live||local;
   if(!uid){
     const e=Error('[A01] 未能确认当前账号，请打开「连接检查」。无需清除缓存。');
     e.orbitUnavailable=true;throw e;
   }
   if([before,live,local].some(x=>x&&x!==uid))throw changedUser();
   if(action&&issue?.orbitNetwork)action.failure=issue;
   return {uid,source:remote?'Spotify 账号资料':live?'客户端账号':'客户端用户名',confirmed:!!(remote||live)&&!issue,issue};
 }

 async function pages(path){
   const items=[];let offset=0,first;
   for(let i=0;i<500;i++){
     const v=await get(path+'?limit=50&offset='+offset);
     if(!Array.isArray(v.items)||v.offset!=null&&v.offset!==offset)throw Error('分页格式异常');
     const marker=v.items[0]?.added_at+'|'+(v.items[0]?.track?.uri??v.items[0]?.uri??v.items[0]?.item?.uri??'');
     if(i&&marker===first&&marker!=='undefined|')throw Error('分页重复');
     if(!i)first=marker;
     items.push(...v.items);offset=items.length;
     if(!v.next&&offset>=(v.total??offset))return items;
     if(!v.items.length)throw Error('列表读取不完整');
     await wait(140);
   }
   throw Error('歌单过大，未完成分页。');
 }
 const parseRows=rows=>rows.map(track).filter(Boolean);
 async function source(id,extra=false){
   const uri='spotify:playlist:'+id;
   const usable=rows=>{
     const list=parseRows(rows);
     if(rows.length&&!list.length&&rows.some(r=>r&&(r.item??r.track??r)?.type!=='episode'))throw Error('曲目格式异常');
     if(!extra&&!list.some(t=>t.artists[0]?.name))throw Error('未找到有效歌曲');
     return list;
   };
   try{
     const v=await dispatch(()=>P.PlaylistAPI.getContents(uri));
     if(Array.isArray(v?.items)&&!v.next&&!(Number(v.totalLength??v.total)>v.items.length)&&v.items.length)return usable(v.items);
   }catch(e){guard(e)}
   for(const suffix of ['/items','/tracks']){
     try{return usable(await pages('/playlists/'+id+suffix))}catch(e){guard(e)}
   }
   throw Error('无法读取歌单 '+id+'，请检查权限。');
 }

 function readJson(k,fallback){
   try{return JSON.parse(read(k,JSON.stringify(fallback)))}
   catch{throw Error('本地记录无法解析，已停止，未重置历史。')}
 }
 function storeJson(k,obj){
   try{write(k,JSON.stringify(obj))}
   catch{throw Error('本机存储空间不足，无法保存去重记录。')}
 }
 const historyKey=uid=>'v2.history.'+uid;
 function history(uid){return index(readJson(historyKey(uid),[]))}
 function record(uid,ts){
   const h=history(uid);let touched=false;for(const t of ts)if(!h.has(t)){h.add(t);touched=true}if(touched)storeJson(historyKey(uid),h.export());
 }
 const feedbackKey=uid=>'v2.votes.'+uid;
 const votesFor=uid=>readJson(feedbackKey(uid),{});
 const voteId=t=>key(base(t.name)+'|'+artistKey(t.artists[0]));
 function vote(uid,t,value){
   const votes=votesFor(uid),k=voteId(t);
   if(votes[k]?.value===value)delete votes[k];
   else votes[k]={value,tag:t.tag,anchor:t.anchor,artist:artistKey(t.artists[0]),name:t.name,by:t.by,keys:signatures(t).map(key)};
   storeJson(feedbackKey(uid),votes);return votes[k]?.value;
 }
 function onlineTrack(){
   const d=S.Player?.data?.item;
   if(!d)return null;
   const t=track(d);if(!t)return null;
   if(!t.artists.length&&d.metadata?.artist_name)t.artists=[{name:d.metadata.artist_name,uri:d.metadata.artist_uri}];
   return t;
 }
 let sessionUser='',lastSong='';
 function observe(){
   const t=onlineTrack();
   if(!sessionUser||!t||lastSong===t.uri)return;
   const local=platformName();
   if(local&&local!==sessionUser)return;
   try{record(sessionUser,[t]);lastSong=t.uri}catch(e){note(e.message)}
 }
 // A/B are the only seed lists. Playback, library and imported data are exclusion-only.
 const poolCache=new Map();
 async function memo3(id,load,age=1800000){
  const hit=poolCache.get(id);
  if(hit&&Date.now()-hit.at<age)return hit.value;
  const value=await load();
  if(poolCache.size>=100)poolCache.delete(poolCache.keys().next().value);
  poolCache.set(id,{value,at:Date.now()});return value;
 }
 function optional(e){
  guard(e);
  if(e?.status===401||e?.status===403||e?.orbitRate)throw e;
 }
 async function localUID(){
  const fast=platformName();
  if(fast)return fast;
  const api=window.Spicetify?.Platform?.UserAPI;
  if(typeof api?.getUser==='function'){
   let r;
   try{r=await dispatch(()=>api.getUser())}catch(e){optional(e)}
   if(r?.isLoggedIn===false||r?.loggedIn===false)failure(401,'/me');
   const id=identity(r)||identity(r?.user)||identity(r?.data);
   if(id)return id;
  }
  return (await identify()).uid;
 }
 async function user(forWrite=false){
  if(!forWrite)return localUID();
  const live=platformName();
  const native=window.Spicetify?.Platform?.UserAPI;
  if(live&&typeof native?.getUser==='function'){
   let data;
   try{data=await dispatch(()=>native.getUser())}catch(e){optional(e)}
   if(data?.isLoggedIn===false||data?.loggedIn===false||data?.error||data?.ok===false||Number(data?.status)>=400)throw changedUser();
   const current=identity(data)||identity(data?.user)||identity(data?.data);
   if(current){if(current!==live||live!==platformName())throw changedUser();return current}
  }
  const profile=await get('/me');
  const uid=identity(profile)||identity(profile?.user);
  if(!uid)throw Error('未确认 Spotify 写入身份，结果已保留在本机。');
  if([live,platformName()].some(x=>x&&x!==uid))throw changedUser();
  return uid;
 }
 async function requireUser(uid,writing=false){
  if(await user(writing)!==uid)throw changedUser();
 }
 function accept(uid){
  if(!uid||platformName()&&platformName()!==uid)throw changedUser();
  if(sessionUser!==uid){sessionUser=uid;lastSong='';poolCache.clear()}
  observe();
 }
 async function bindSession(){
  try{accept(await user())}catch(e){if(!sessionUser)note(e?.orbitRate?e.message:'等待 Spotify 账号就绪，稍后可手动生成。')}
 }
 async function library(uid,progress){
  return memo3('likes/'+uid,async()=>{
   if(typeof P.LibraryAPI?.getTracks==='function'){
    try{
     const all=[];let marker='';
     for(let i=0;i<40;i++){
      const v=await dispatch(()=>P.LibraryAPI.getTracks({offset:all.length,limit:200}));
      const items=v?.items,total=Number(v?.totalLength??v?.total);
      if(!Array.isArray(items))break;
      const ts=parseRows(items),first=ts[0]?.uri;
      if((items.length&&!ts.length)||(i&&marker===first))break;
      if(!i)marker=first;
      all.push(...items);
      if(Number.isFinite(total)?all.length>=total:!v.next&&items.length<200)return parseRows(all);
      if(!items.length)break;
      progress('正在排除收藏 · '+all.length+' 首');
     }
    }catch(e){optional(e)}
   }
   if(!route('GET'))throw Error('无法核对已赞歌曲，请稍后再试。');
   const raw=await pages('/me/tracks'),ts=parseRows(raw);
   if(raw.length&&!ts.length)throw Error('已赞歌曲格式异常，未生成推荐。');
   return ts;
  },120000);
 }
 async function exclude(uid,lists,ids,progress){
  const hidden=index(),stats=[],knownItems=lists.flat();
  knownItems.forEach(hidden.add);
  const old=readJson('daily.'+uid,{}).current;
  for(const uri of old?.uris||[])hidden.add({uri});
  progress('核对收藏和播放记录…');
  const likes=await library(uid,progress);
  likes.forEach(hidden.add);
  stats.push('已赞 '+likes.length);
  let recentTracks=[];
  if(route('GET')){
   try{
    recentTracks=await memo3('recent/'+uid,async()=>{
     const data=await get('/me/player/recently-played?limit=50');
     if(!Array.isArray(data.items))throw Error();
     return parseRows(data.items);
    },90000);
    stats.push('近期 '+recentTracks.length);
   }catch(e){guard(e);stats.push('近期记录不可用')}
  }else stats.push('仅本机播放记录');
  const current=onlineTrack();if(current)recentTracks=[...recentTracks,current];
  await requireUser(uid);
  if(recentTracks.length)record(uid,recentTracks);
  const extra=await savedPlaylists(uid,ids,progress);
  extra.songs.forEach(hidden.add);
  if(extra.count)stats.push('其他歌单 '+extra.count+(extra.partial?'（部分）':''));
  await requireUser(uid);
  const votes=votesFor(uid),banned=new Set(Object.values(votes).filter(v=>v.value==='never').flatMap(v=>v.keys||[]));
  const refresh=()=>{
   const h=history(uid),now=onlineTrack();if(now)h.add(now);
   return {has:t=>hidden.has(t)||h.has(t)||signatures(t).some(k=>banned.has(key(k)))||votes[voteId(t)]?.value==='never'};
  };
  return {refresh,stats};
 }
 const noiseVersion=/\b(karaoke|nightcore|sped[ -]?up|speed up|slowed|reverb|8d audio|tribute to|made famous by|cover version|originally performed|instrumental|acapella|a cappella|remaster(?:ed)?|re-recorded|taylor.s version|radio edit|bootleg|mashup|extended mix|live at|live from|live version|demo version)\b|伴奏|翻唱|加速版|降速版|纯音乐|现场版|串烧/i;
 const lead=t=>artistKey(t.artists?.[0]);
 function seeds(lists,salt,weight){
  const m=new Map();
  lists.forEach((songs,g)=>songs.forEach(t=>t.artists.forEach((a,i)=>{
   if(!a.name)return;
   const k=artistKey(a),e=m.get(k)||{...a,k,groups:new Set(),songs:[],n:0};
   e.groups.add(g);e.songs.push(t);e.n+=i===0?1:.45;
   if(!e.uri&&a.uri)e.uri=a.uri;m.set(k,e);
  })));
  const score=a=>.55*Math.log1p(a.n)+(a.groups.size>1?.43:0)+weight(a.k)*.42+noise(salt+a.k)*1.8;
  const sorted=[...m.values()].sort((a,b)=>score(b)-score(a));
  const order=[];
  for(let j=0;j<16;j++){
   const a=sorted.find(x=>!order.includes(x)&&x.groups.has(j%lists.length))||sorted.find(x=>!order.includes(x));
   if(!a)break;order.push(a);
  }
  return {order,m};
 }
 function rankPool(bag,excluded,weight,salt,mode){
  const unique=new Map();
  for(const {t,a,via,pos,kind} of bag){
   if(!t?.playable||!t.name||!t.artists[0]?.name||noiseVersion.test(t.name+' '+t.by)||excluded.has(t))continue;
   if(t.ms&&(t.ms<70000||t.ms>480000))continue;
   const group=[...a.groups],k=lead(t);
   const matches=a.songs.filter(s=>s.albumId&&s.albumId===t.albumId);
   const album=matches.length>0,related=kind==='related',collab=k!==a.k&&t.artists.some(b=>artistKey(b)===a.k);
   const times=a.songs.map(x=>x.ms).filter(Boolean);
   const delta=t.ms&&times.length?Math.min(...times.map(x=>Math.abs(x-t.ms))):38000;
   const sameMix=a.songs.some(x=>/remix|混音/i.test(x.name));
   const tag=album?'同张专辑':collab?'合作曲目':related?'关联艺人':'同一艺人';
   const score=1.5+(album?.8:0)+(collab?.42:0)+(group.length>1?.55:0)+.32*weight(a.k)+.15*weight(tag)+
    .45*Math.max(0,1-delta/70000)+.2/(pos+1)+noise(salt+t.uri)*.43+
    (related?(mode==='explore'?1.2:mode==='close'?-.55:.24):0)-
    (!sameMix&&/remix|混音/i.test(t.name)?.85:0);
   const old=unique.get(t.uri),groups=[...new Set([...(old?.groups||[]),...group])];
   const best=old&&old.score>=score?old:{...t,score,anchor:a.k,tag,why:album?matches[0].name:a.name,lead:k};
   unique.set(t.uri,{...best,groups,reason:groups.map(i=>i?'B':'A').join('+')+' · '+best.tag+' · '+best.why});
  }
  const pool=[...unique.values()],chosen=[],seen=index(),counts=new Map(),roots=new Map(),balance=[0,0];
  while(pool.length&&chosen.length<40){
   let pick=-1,high=-Infinity;
   for(let i=0;i<pool.length;i++){
    const x=pool[i],n=counts.get(x.lead)||0;
    const v=x.score-n*.83-(roots.get(x.anchor)||0)*.32-(x.lead===chosen.at(-1)?.lead?1.8:0)
     +(x.groups.length>1?.3:Math.min(1,(balance[1-x.groups[0]]-balance[x.groups[0]])*.24));
    if(v>high){pick=i;high=v}
   }
   if(pick<0)break;
   const x=pool.splice(pick,1)[0];if(seen.has(x))continue;
   seen.add(x);chosen.push(x);counts.set(x.lead,(counts.get(x.lead)||0)+1);
   roots.set(x.anchor,(roots.get(x.anchor)||0)+1);x.groups.forEach(i=>balance[i]+=1/x.groups.length);
  }
  return chosen;
 }
 async function artistData(a){
  const g=S.GraphQL;
  if(a.uri?.startsWith('spotify:artist:')&&g?.Definitions?.queryArtistOverview&&typeof g.Request==='function'){
   try{
    const v=await dispatch(()=>g.Request(g.Definitions.queryArtistOverview,{uri:a.uri,locale:'',includePrerelease:false}));
    const x=v?.data?.artistUnion;
    const songs=parseRows(x?.discography?.topTracks?.items||[]);
    const related=(x?.relatedContent?.relatedArtists?.items||x?.relatedArtists?.items||[]).map(z=>z.data||z)
     .map(z=>({uri:z.uri,name:z.profile?.name||z.name})).filter(z=>z.name&&z.uri?.startsWith('spotify:artist:'));
    if(songs.length||related.length)return {songs,related};
   }catch(e){optional(e)}
  }
  if(!route('GET'))return {songs:[],related:[]};
  const q='artist:"'+a.name.replace(/"/g,' ')+'"';
  const v=await get('/search?type=track&limit=10&q='+encodeURIComponent(q));
  const songs=parseRows(v.tracks?.items||[]).filter(t=>t.artists.some(b=>artistKey(b)===artistKey(a)));
  return {songs,related:[]};
 }
 async function recommend(uid,lists,ids,salt,progress){
  accept(uid);
  const {refresh,stats}=await exclude(uid,lists,ids,progress);
  const weight=voteWeight(votesFor(uid)),mode=read('v3.mode','mix');
  const {order,m}=seeds(lists,salt,weight);
  const bag=[],neighbors=new Map(),fetched=new Set();
  const initial=refresh();
  let calls=0;
  async function scan(a,origins){
   const k=artistKey(a);if(!k||fetched.has(k))return;
   fetched.add(k);calls++;
   progress('寻找新曲 · '+a.name+' · 第 '+calls+' 组');
   let d;
   try{d=await memo3('artist/'+uid+'/'+(a.uri||k),()=>artistData(a))}
   catch(e){optional(e);if(!bag.length||e?.orbitNetwork)throw e;return}
   for(const origin of origins){
    d.songs.forEach((t,pos)=>bag.push({t,pos,a:origin,kind:origin===a?'direct':'related'}));
    if(a!==origin)continue;
    for(const [i,b] of d.related.slice(0,10).entries()){
     const bk=artistKey(b);if(m.has(bk))continue;
     const entry=neighbors.get(bk)||{b,from:[],value:noise(salt+bk)*.9};
     if(!entry.from.includes(a)){entry.from.push(a);entry.value+=1+1/(i+1)}
     neighbors.set(bk,entry);
    }
   }
  }
  const enough=()=>rankPool(bag,initial,weight,salt,mode).length>=32;
  const maxDirect=mode==='explore'?3:mode==='close'?7:5;
  for(const a of order.slice(0,maxDirect))await scan(a,[a]);
  const linked=[...neighbors.values()].sort((a,b)=>b.value-a.value);
  const desired=mode==='explore'?5:mode==='close'?1:3;
  for(let i=0;i<linked.length&&calls<13;i++){
   if(i>=desired&&enough())break;
   const {b,from}=linked[i];await scan(b,from);
  }
  for(const a of order.slice(maxDirect)){
   if(calls>=15||enough())break;
   await scan(a,[a]);
  }
  const albums=new Set();
  for(const a of order){
   if(albums.size>=(mode==='close'?4:2)||!S.GraphQL?.Definitions?.queryAlbumTracks)break;
   const seed=a.songs.find(t=>t.albumId&&!albums.has(t.albumId)&&lead(t)===a.k);
   if(!seed)continue;
   albums.add(seed.albumId);progress('对照专辑 · '+seed.name);
   try{
    const other=await siblings(uid,seed);
    other.filter(t=>t.artists.some(x=>artistKey(x)===a.k)).forEach((t,pos)=>bag.push({t,a,pos,kind:'album'}));
   }catch(e){optional(e)}
  }
  await requireUser(uid);
  const result=rankPool(bag,refresh(),weight,salt,mode);
  if(!result.length)throw Error('没有找到符合条件的新歌。请检查来源或更换探索模式，原有歌单已保留。');
  const list=result.slice(0,20),reserve=result.slice(20);
  const info='参考 '+lists.map((l,i)=>(i?'B ':'A ')+l.length).join(' / ')+' · '+stats.join(' · ')+' · 从 '+new Set(bag.map(x=>x.t.uri)).size+' 首中选出 '+list.length+' 首';
  return {list,reserve,info,ids,mode};
 }

 async function savedPlaylists(uid,ids,progress){
  return memo3('catalog/'+uid+'/'+ids.join(','),async()=>{
   const found=new Set(),songs=[];let count=0,partial=false;
   if(!P.RootlistAPI?.getContents||!P.PlaylistAPI?.getContents)return {songs,count};
   function walk(items,depth=0){
    if(!Array.isArray(items)||depth>8)return;
    for(const item of items){
     const uri=item?.uri||item?.link;
     if(typeof uri==='string'&&uri.startsWith('spotify:playlist:')&&valid(uri.slice(17))&&!ids.includes(uri.slice(17)))found.add(uri);
     if(item?.items)walk(item.items,depth+1);
    }
   }
   try{
    const v=await dispatch(()=>P.RootlistAPI.getContents());walk(v?.items||v);
    partial=found.size>6||!!v?.next;
    for(const uri of [...found].slice(0,6)){
     progress('排除其他歌单里的熟歌 · '+(count+1)+' / '+Math.min(6,found.size));
     const x=await dispatch(()=>P.PlaylistAPI.getContents(uri));
     if(Array.isArray(x?.items)){
      count++;songs.push(...parseRows(x.items));
      if(x.next||Number(x.totalLength??x.total)>x.items.length)partial=true;
     }else partial=true;
    }
   }catch(e){guard(e);partial=true}
   return {songs,count,partial};
  },900000);
 }
 async function siblings(uid,seed){
  return memo3('album/'+uid+'/'+seed.albumId,async()=>{
   const g=S.GraphQL;
   if(!g?.Definitions?.queryAlbumTracks||typeof g.Request!=='function')return [];
   const v=await dispatch(()=>g.Request(g.Definitions.queryAlbumTracks,{uri:'spotify:album:'+seed.albumId,offset:0,limit:50}));
   const a=v?.data?.albumUnion;
   return parseRows(a?.tracksV2?.items||a?.tracks?.items||[]).map(t=>({...t,albumId:seed.albumId,image:t.image||seed.image}));
  });
 }

 async function run(fn){
   if(busy)return;if(running){msg('自动更新中，请稍后再试。');return}busy=true;
   readAction={};
   const lock=v=>root.querySelectorAll('input,button:not(#close)').forEach(e=>e.disabled=v);
   lock(true);dlg.setAttribute('aria-busy','true');try{await fn()}catch(e){msg(e.message||String(e),true)}finally{readAction=null;busy=false;lock(false);dlg.setAttribute('aria-busy','false')}
 }
 function show(list,title,uid){
   const rows=$('#rows'),foot=$('footer');let count=0;
   const more=button(foot,'显示更多',()=>{
     for(const t of list.slice(count,count+60)){
       addRow(t,++count,uid);
     }
     more.hidden=count>=list.length;
   });more.onclick();rows.scrollTop=0;
   const urls=list.map(t=>'https://open.spotify.com/track/'+t.uri.split(':')[2]).join('\n');
   button(foot,'复制链接',async()=>{try{await navigator.clipboard.writeText(urls);msg('已复制 '+list.length+' 首曲目链接。')}catch{msg('无法访问剪贴板，请使用导出。')}});
   button(foot,'导出 TXT',()=>{
     const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([urls],{type:'text/plain'}));a.download=title+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);
   });
   const save=button(foot,'新建歌单',()=>{
     const box=document.createElement('div');box.className='line';foot.replaceChildren(box);
     const input=document.createElement('input');input.setAttribute('aria-label','新歌单名称');input.value=title;input.maxLength=90;box.append(input);
     msg('将新建 '+list.length+' 首的歌单，公开状态由客户端决定，可能公开。');
     button(box,'确认创建',()=>run(async()=>{
       if(uid)await requireUser(uid,true);
       if(!input.value.trim())throw Error('请先填写名称。');
       if(!P.RootlistAPI?.createPlaylist||!P.PlaylistAPI?.add)throw Error('当前版本不支持创建，请取消并复制链接。');
       let uri,done=0;
       try{
         const obj=await dispatch(()=>P.RootlistAPI.createPlaylist(input.value.trim(),{before:'start'}));
         uri=obj?.uri??obj;
         if(typeof uri!=='string'||!uri.startsWith('spotify:playlist:')||inputs.some(e=>e.value.includes(uri.split(':')[2])))throw Error();
         for(;done<list.length;){
           const batch=list.slice(done,done+100).map(t=>t.uri);
           msg('正在添加 '+done+' / '+list.length);
           await dispatch(()=>P.PlaylistAPI.add(uri,batch,{after:'end'}));done+=batch.length;
         }
         msg('已提交 '+done+' 首，请在音乐库查看新歌单。');
       }catch(e){msg((e?.orbitRate?e.message:'')+'创建或添加未完成，已提交 '+done+' 首。请先检查音乐库，避免重复创建。',true)}
       foot.replaceChildren();button(foot,'返回列表',()=>{clear();show(list,title,uid)});
     }));
     button(box,'取消',()=>{clear();show(list,title,uid)});
   });save.className='primary';
   if(view==='main')labelButton($('#go'),'redo','换一批');
 }
 const note=t=>$('#daily').textContent=t;
 const feedbackTitles={like:'喜欢',skip:'不喜欢',never:'永不推荐'};
 function feedbackBar(row,t,uid){
   const box=document.createElement('aside');row.append(box);
   const mark=v=>[...box.children].forEach(b=>{const on=b.dataset.vote===v;b.setAttribute('aria-pressed',String(on));b.classList.toggle('on',on)});
   for(const [v,label] of Object.entries(feedbackTitles)){
     const b=button(box,label,()=>run(async()=>{
       await requireUser(uid);const choice=vote(uid,t,v);mark(choice);
       msg(choice?('已标记「'+feedbackTitles[choice]+'」 · 仅在 Orbit 生效，再点一次可取消。'):'已取消标记，已推荐记录仍保留。');
     }));b.dataset.vote=v;labelButton(b,v==='skip'?'down':v,label,true);b.setAttribute('aria-label',label+' · '+t.name);
   }
   mark(votesFor(uid)[voteId(t)]?.value);
 }
 $('#history').onclick=()=>run(async()=>{
   tab=0;navigate('history','我的反馈','仅在本机调整以后推荐的排序');const uid=await user();
   const votes=votesFor(uid);
   msg('喜欢和不喜欢会影响排序。撤销标记后，仍会排除已经推荐过的曲目。');
   for(const [k,v] of Object.entries(votes).reverse()){
     const row=document.createElement('div'),desc=document.createElement('div');row.className='row';
     desc.textContent=feedbackTitles[v.value]+' · '+v.name+' — '+v.by;row.append(desc);
     button(row,'撤销',()=>run(async()=>{
       await requireUser(uid);const live=votesFor(uid);delete live[k];storeJson(feedbackKey(uid),live);row.remove();if(!Object.keys(live).length){msg('');welcome('还没有反馈','在推荐列表中标记一首歌，就能在这里管理偏好。','like')}
     })).className='undo';$('#rows').append(row);
   }
   if(!Object.keys(votes).length){msg('');welcome('还没有反馈','在推荐列表里点爱心、倒拇指或禁止符号，就能在这里管理偏好。','like')}
 });
 $('#last').onclick=()=>run(async()=>{
   tab=0;navigate('last','上次预览','最近一次手动生成的结果');const uid=await user(),last=readJson('v2.last.'+uid,null);
   if(last?.token&&last.list?.length){showBatch(uid,last,lastKey(uid));return}
   if(!last?.list?.length)return welcome('暂无预览','在每日发现中生成新推荐后，可以回来查看。','redo');
   clear();msg(last.info);show(last.list,last.title,uid);
 });
 $('#today').onclick=()=>run(async()=>{
   tab=0;navigate('today','自动歌单','最近一次自动更新');const uid=await user(),state=readJson('daily.'+uid,{}),rec=state.current;
   const draft=readJson(dayKey(uid),null);
   if(draft?.day===stamp(new Date())&&rec?.day!==draft.day){navigate('main','每日发现');showBatch(uid,draft,dayKey(uid));return}
   if(!rec?.id)return welcome('等待首次更新','每天 09:00，Spotify 开启并联网时会自动更新。可先在每日发现生成新推荐。','time');
   let list=rec.tracks;
   if(!list?.length)list=(await source(rec.id,true)).filter(t=>rec.uris.includes(t.uri)).map(t=>({...t,reason:'旧版推荐'}));
   clear();msg(state.status||rec.day);show(list,titleFor(rec.day),uid);
 });
 function generate(){return run(async()=>{
   checkPause(!tab);
   const ids=inputs.map(e=>e.value.trim()?parse(e.value):'');
   if(!ids[0])throw Error('请填写歌单 A。');
   let uid;
   if(!tab){
     msg('正在核对桌面账号…');
     uid=await user();
   }
   if(tab)clear();
   const lists=await readSources(ids.filter(Boolean),msg);
   if(tab){
     const unique=new Map();let total=0;
     lists.forEach((l,i)=>l.filter(t=>t.playable).forEach(t=>{total++;if(!unique.has(t.uri))unique.set(t.uri,{...t,reason:i?'歌单 B':'歌单 A'})}));
     msg(total+' 首有效曲目 · 去除 '+(total-unique.size)+' 条重复 · 保留 '+unique.size+' 首');
     if(unique.size)show([...unique.values()],'Orbit 合集 '+stamp(new Date()));
     return;
   }
   const day=stamp(new Date());
   const data=await recommend(uid,lists,ids.filter(Boolean),day+'-'+(++round)+'-'+Date.now(),msg);
   const batch={...data,title:'Orbit 每日发现 '+day,day,token:crypto.randomUUID()};
   record(uid,batch.list);storeJson(lastKey(uid),batch);ids.forEach((id,i)=>write(i,id));
   setPanel(false);showBatch(uid,batch,lastKey(uid));
 })}
 $('#go').onclick=generate;
 // Only show fixed labels, status codes and counts. No profile data, URLs or raw errors.
 $('#diagnose').onclick=()=>run(async()=>{
   checkPause(true);
   tab=0;navigate('diagnose','连接检查','只读检测 · 不显示账号、歌单名称或凭据');
   const put=(name,detail)=>{
    const row=document.createElement('div');row.className='orbit-check';
    const a=document.createElement('strong'),b=document.createElement('span');a.textContent=name;b.textContent=detail;row.append(a,b);$('#rows').append(row)
   };
   const uid=await user();put('桌面账号','已识别');
   const lists=await readSources(savedIds(),msg);
   lists.forEach((x,i)=>put('参考歌单 '+(i?'B':'A'),x.length+' 首'));
   put('获取候选',S.GraphQL?.Definitions?.queryArtistOverview?'艺人资料':route('GET')?'曲库搜索':'等待接口加载');
   put('已赞歌曲',(await library(uid,msg)).length+' 首');
   put('自动同步',route('POST')?'写入接口已加载，实际权限以同步结果为准':'当前仅支持本机试听');
   msg('只读检查完成，未创建歌单。');
 });

 const savedIds=()=>defaults.map((d,i)=>read(i,d)).filter(Boolean).map(parse);
 async function readSources(ids,progress){
   const lists=[];
   for(const id of ids){progress('读取歌单 '+(lists.length?'B':'A')+'…');lists.push(ids[0]===id&&lists.length?lists[0]:await source(id))}
   if(!lists.length)throw Error('请填写歌单 A。');
   return lists;
 }
 async function verify(rec,uid){
   if(!valid(rec?.id)||!Array.isArray(rec.uris)||!rec.uris.length||!rec.tag?.startsWith('Orbit daily '+rec.day+' / '))return false;
   const meta=await get('/playlists/'+rec.id);
   if(meta.id!==rec.id||meta.owner?.id!==uid||meta.name!==titleFor(rec.day)||
      meta.public!==false||meta.collaborative!==false||meta.description!==rec.tag||
      !meta.snapshot_id||meta.snapshot_id!==rec.snapshot)return false;
   const data=await get('/playlists/'+rec.id+'/items?limit=50');
   return data.total===rec.uris.length&&same(data.items.map(r=>(r.item??r.track)?.uri),rec.uris);
 }
 let running=false,checked='',retryAt=0,attempts=0,lastDay='';
 async function publish(uid,batch){
  const today=stamp(new Date()),ids=savedIds(),stateKey='daily.'+uid;
  const assertDay=()=>{
   if(batch.day!==stamp(new Date())||!same(batch.ids,savedIds())||!same(ids,batch.ids))throw Error('日期或参考歌单已变更，已保留本机试听。');
   if(read('autoOwner','')&&read('autoOwner','')!==uid)throw changedUser();
   if(platformName()&&platformName()!==uid)throw changedUser();
  };
  assertDay();
  if(batch.list.length!==20)throw Error('不足 20 首，保留本机试听和原歌单。');
  if(!route('GET')||!route('POST'))throw Error('本机推荐可试听，暂时无法写入私人歌单。');
  await requireUser(uid,true);
  assertDay();
  const state=readJson(stateKey,{}),old=state.current;
  if(old?.day===today||state.pending===today)throw Error('今日已有歌单或未确认的写入，请先检查音乐库。');
  const list=batch.list,uris=list.map(t=>t.uri);
  if(new Set(uris).size!==20||uris.some(x=>!/^spotify:track:[a-zA-Z0-9]{22}$/.test(x)))throw Error('曲目数据不完整。');
  const tag='Orbit daily '+today+' / '+crypto.randomUUID();
  write('autoOwner',uid);state.pending=today;storeJson(stateKey,state);
  const created=await send('POST','/me/playlists',{name:titleFor(today),public:false,description:tag});
  const id=created?.id;
  if(!valid(id)||ids.includes(id)||defaults.includes(id)||old?.id===id||created.owner?.id!==uid||created.public!==false)throw Error('私人歌单未能验证，后续写入已停止。');
  await requireUser(uid,true);assertDay();
  const added=await send('POST','/playlists/'+id+'/items',{uris});
  const rec={day:today,id,tag,uris,snapshot:added?.snapshot_id,tracks:list};
  if(!await verify(rec,uid))throw Error('未能核对写入结果，请先检查音乐库。');
  await requireUser(uid,true);assertDay();
  state.current=rec;delete state.pending;
  state.status=today+' · 已同步 20 首到私人歌单';
  storeJson(stateKey,state);note(state.status);
  const prev=new Date();prev.setDate(prev.getDate()-1);
  if(old?.day!==stamp(prev))return;
  let result=' · 已保留昨天的歌单';
  try{
   if(valid(old.id)&&old.id!==id&&!ids.includes(old.id)&&!defaults.includes(old.id)&&
      await verify(old,uid)&&(await user(true))===uid&&!inputs.some(e=>e.value.includes(old.id))){
    assertDay();
    await send('DELETE','/me/library?uris='+encodeURIComponent('spotify:playlist:'+old.id));
    result=' · 已请求移除昨天未修改的歌单';
   }
  }catch(e){if(e?.orbitRate)result=' · '+e.message}
  state.status+=result;storeJson(stateKey,state);note(state.status);
 }
 async function daily(now=new Date()){
  if(!savedIds().length)return;
  const day=stamp(now);
  if(running||busy||now.getHours()<9||backgroundPaused())return;
  const local=platformName();
  if(checked===day&&(!local||local===sessionUser))return;
  if(lastDay!==day){attempts=0;retryAt=0;lastDay=day;checked=''}
  if(+now<retryAt||attempts>=3)return;
  if(!local&&!P.UserAPI?.getUser&&!route('GET')){note('等待 Spotify 加载账号…');return}
  running=true;attempts++;dlg.dataset.working='true';
  let uid='',batch=null;
  try{
   uid=await user();
   if(read('autoOwner','')&&read('autoOwner','')!==uid){note('账号已切换，已暂停自动同步。');retryAt=+now+60000;attempts--;return}
   accept(uid);
   const state=readJson('daily.'+uid,{});
   if(state.current?.day===day||state.pending===day){
    checked=day;note(state.pending===day?'今日写入尚未确认，请核对音乐库。':state.status||'今日已同步');restoreCurrent(uid);return;
   }
   const saved=readJson(dayKey(uid),null);
   if(saved?.day===day){checked=day;note('今日推荐已在本机，可以试听。');restoreCurrent(uid);return}
   const ids=savedIds(),lists=await readSources(ids,note);
   const data=await recommend(uid,lists,ids,day+'-auto',note);
   if(stamp(new Date())!==day||!same(ids,savedIds()))throw Error('日期或参考歌单已变化。');
   batch={...data,day,title:titleFor(day),token:crypto.randomUUID()};
   record(uid,batch.list);storeJson(dayKey(uid),batch);checked=day;
   if(view==='main'&&$('#sources').hidden&&!$('footer input'))showBatch(uid,batch,dayKey(uid));
   note('今日结果已保存，正在核验私人歌单权限…');
   await publish(uid,batch);
  }catch(e){
   if(batch){
    checked=day;
    const pending=readJson('daily.'+uid,{}).pending===day;
    note(pending?'写入结果未确认，今天不会重复创建。请检查音乐库。 '+e.message:'可在本机试听 · '+e.message);
   }else{
    if(e?.orbitRate){attempts--;note(e.message);return}
    retryAt=+now+900000;
    note('未完成推荐 · '+e.message+(attempts<3?' 15 分钟后重试。':' 可手动重试。'));
   }
  }finally{
   running=false;dlg.dataset.working='false';
   if(batch&&view==='main'&&showing?.slot===dayKey(uid)&&!$('footer input'))restoreCurrent(uid);
  }
 }
 function tick(){
  const now=new Date(),next=new Date(now);next.setHours(9,0,0,0);
  daily(now).catch(()=>note('本地记录无法读取，未重置。'));
  setTimeout(tick,now<next?Math.min(60000,next-now):60000);
 }
 note('每天 09:00 更新 · Spotify 关闭时，下次当天打开后补做');
 select(0);
 function listen(){
  const uid=platformName();
  if(uid&&sessionUser!==uid){
   if(sessionUser&&view!=='skin')selectSafe();
   sessionUser=uid;lastSong='';poolCache.clear();
  }
  observe();syncPlay();
 }
 function selectSafe(){sessionUser='';checked='';showing=null;select(0)}
 S.Player?.addEventListener?.('songchange',listen);
 S.Player?.addEventListener?.('onplaypause',listen);
 listen();tick();
 if(!running&&!sessionUser&&!pause)bindSession();
})();
