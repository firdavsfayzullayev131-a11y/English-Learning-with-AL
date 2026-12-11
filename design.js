/* Yangi dizayn qatlami: binafsha "glass" uslubi (Library, Movie Clips, Dictation, Profil, Essay, ...) + British videolar */
(()=>{
const IDS=['pn','lb','dx','eb','pf','mx','mv','st','ad','wd','sp'];
const Q=':is('+IDS.map(i=>'#'+i).join(',')+')';
const r=(sel,body)=>sel.split(',').map(x=>'html '+Q+' '+x.trim()).join(',')+'{'+body+'}';
const INK='#1e1b4b',PRI='#5b3fe0',SUB='#6b6896';
const css=[
`html ${Q}{position:fixed;inset:0;overflow:auto;background:radial-gradient(circle at 85% -5%,rgba(139,92,255,.4),transparent 45%),linear-gradient(180deg,#eeebff,#d9d3ff)!important;color:${INK}!important;padding:calc(env(safe-area-inset-top,0px) + 16px) 16px 120px;font:16px/1.45 -apple-system,BlinkMacSystemFont,"SF Pro Display","Segoe UI",Inter,Roboto,sans-serif}`,
`html :is(#wd,#pf){display:none;z-index:10000}`,
`html ${Q}>div{max-width:520px;margin:auto}`,
r('h2,h3,b,p,span,summary,label,div',`color:${INK}`),
r('h2','font-size:26px;font-weight:800;margin:12px 0 4px'),
r('h3',`font-size:17px;font-weight:800;margin:18px 0 6px;color:${INK}`),
r('small,.mut,.muted,i',`color:${SUB}!important`),
r('header','display:flex;align-items:center;gap:12px'),
/* glass kartalar */
r('.c,.pc,.cd,.it,.tc,.mc,details,.id,.sl',`background:rgba(255,255,255,.78)!important;color:${INK}!important;border:1.5px solid #fff!important;border-radius:24px!important;box-shadow:0 8px 22px rgba(40,25,140,.14)!important;backdrop-filter:blur(12px);padding:14px;margin:10px 0`),
r('.id,.sl','border-radius:18px!important;padding:11px 14px'),
r('.n',`display:grid;place-items:center;background:linear-gradient(145deg,#8b5cff,#4b35d4)!important;color:#fff!important;border-radius:15px!important;box-shadow:0 6px 14px rgba(91,63,224,.35)`),
r('.cd .n','font-size:22px'),
/* tugmalar: asosiy = gradient, .g = oq pill, .d = qizil */
r('button',`min-height:44px;border:0;border-radius:16px!important;background:linear-gradient(120deg,#4b35d4,#7b3fe4)!important;color:#fff!important;font:700 15px -apple-system,system-ui,sans-serif;padding:10px 16px;margin:4px 2px;cursor:pointer;box-shadow:0 8px 18px rgba(91,63,224,.3)`),
r('button.g',`background:#fff!important;color:${PRI}!important;box-shadow:0 4px 12px rgba(40,25,140,.12)`),
r('button.d','background:#ffe3e6!important;color:#d4143a!important;box-shadow:none'),
r('button.ok','background:linear-gradient(120deg,#0e9f85,#34d6b0)!important'),
r('button.bad,button.rec','background:linear-gradient(120deg,#d4143a,#ff4d5e)!important'),
r('button:active','transform:scale(.97)'),
r('button:disabled','opacity:.45'),
r('.ch button:not(.on)',`background:#fff!important;color:${PRI}!important;box-shadow:0 4px 10px rgba(40,25,140,.1)`),
r('.ch button,.ch','border-radius:20px!important'),
r('.c.row,.pc,.cd,.it,.tc',`display:flex;align-items:center;gap:12px;width:100%;text-align:left`),
r('button.c,button.pc,button.cd,button.tc,button.it',`background:rgba(255,255,255,.78)!important;color:${INK}!important;font-weight:600;padding:14px;margin:10px 0;box-shadow:0 8px 22px rgba(40,25,140,.14)!important`),
r('button.bk',`background:none!important;box-shadow:none!important;padding:0;margin:0;min-height:0;color:${INK}!important`),
r('.cv','color:#fff!important;border-radius:8px 18px 18px 8px!important'),
r('.gr button,.tg button',`background:#fff!important;color:${PRI}!important;box-shadow:0 6px 14px rgba(40,25,140,.12)!important;border-radius:16px!important;margin:0`),
r('.gr button.done,.tg .dn','background:linear-gradient(145deg,#34d6b0,#0e9f85)!important;color:#fff!important'),
/* inputlar */
r('input,textarea,select',`box-sizing:border-box;width:100%;margin:6px 0 12px;padding:13px 14px;border:2px solid #d4cdff;border-radius:18px;background:#fff!important;color:${INK}!important;font:16px -apple-system,system-ui,sans-serif`),
r('input[type=range],input[type=checkbox]','width:auto'),
/* progress */
r('.bar',`height:10px;background:#d4cdff!important;border-radius:6px;overflow:hidden`),
r('.bar i','background:linear-gradient(90deg,#34d6b0,#5b3fe0)!important'),
/* so'z belgilari */
r('.w.ok,.tg.on','background:#d8f6e6!important;color:#0e7a55!important'),
r('.w.no,.w.m,.tg.off','background:#ffe3e6!important;color:#d4143a!important'),
r('.w.no small','color:#d4143a!important'),
r('.tag','background:#dcd6ff!important;color:'+PRI+'!important;border-radius:12px;padding:2px 9px'),
r('.tg','display:inline-block;border-radius:20px'),
r('.sg',`background:rgba(255,255,255,.6)!important;border-radius:16px!important;color:${INK}!important`),
r('.sg.cur','border-color:#8b5cf6!important;background:#eeebff!important'),
r('.sg.you','border-color:#f5b400!important;background:#fff4d6!important'),
r('.sg span.on',`background:#ffe27a!important;color:${INK}!important`),
r('.sg span.dn','color:#8c89b5!important'),
r('.sl.cur','background:#dcd6ff!important'),
r('.ipa','color:#b45309!important'),
r('.tip,.tip li','color:'+SUB+'!important'),
r('#mv .wd,.wd','cursor:pointer'),
/* profil */
r('.hero',`text-align:center;border-radius:30px;padding:22px 16px;background:linear-gradient(135deg,#2a1fa6,#6a3be8)!important;box-shadow:0 14px 30px rgba(70,40,200,.35)`),
r('.hero h2,.hero small,.hero span','color:#fff!important'),
r('.av',`display:grid;place-items:center;width:96px;height:96px;margin:auto;border-radius:50%;background:#fff center/cover!important;border:3px solid rgba(255,255,255,.8);color:${PRI}!important;font-size:40px;font-weight:800`),
r('.stats','display:grid;grid-template-columns:repeat(3,1fr);gap:10px;text-align:center;margin:12px 0'),
r('.stats .c',`border-radius:22px!important;padding:12px 6px;margin:0`),
r('.stats b',`display:block;font-size:22px;color:${PRI}`),
r('.row','display:flex;align-items:center;gap:14px'),
r('.row span:nth-child(2)','flex:1'),
r('.row small','display:block'),
/* floating nav */
`#vmn.nav{position:fixed;left:50%;right:auto;transform:translateX(-50%);width:min(504px,calc(100% - 16px));display:none;z-index:10002}#vmn.nav.show{display:flex}`,
`#wdf{position:fixed;left:12px;bottom:96px;z-index:9000;border:0;border-radius:99px;padding:14px 18px;background:linear-gradient(120deg,#4b35d4,#7b3fe4);color:#fff;font:700 15px system-ui;box-shadow:0 10px 24px -8px #5b3fe0}`,
`#bv{display:grid;gap:12px}#bv a{display:block;border-radius:22px;overflow:hidden;background:#fff;color:${INK};text-decoration:none;box-shadow:0 8px 22px rgba(40,25,140,.14)}#bv img,#bv iframe{display:block;width:100%;aspect-ratio:16/9;border:0;object-fit:cover}#bv b{display:block;padding:10px 14px}`
].join('\n');
const st=document.createElement('style');st.textContent=css;document.head.append(st);

/* ---- pastki menyu (ichki ekranlarda ham ko'rinadi) ---- */
const VM=window.VM;
if(VM){
const nv=document.createElement('nav');nv.id='vmn';nv.className='nav';
const it=[['home','Home','home'],['lib','Library','library'],['mid','Learn','tools'],['wr','Writing','course'],['me','Profile','profile']];
nv.innerHTML=it.map(([ic,l,go])=>ic==='mid'?`<button class="mid" data-n="${go}"><span class="orb">${VM.I.cap}</span>${l}</button>`:`<button data-n="${go}">${VM.I[ic]}<span>${l}</span></button>`).join('');
document.body.append(nv);
const el=id=>document.getElementById(id);
const open=()=>IDS.find(id=>{const e=el(id);return e&&getComputedStyle(e).display!=='none'});
let raf=0;const sync=()=>{raf=0;const o=open();nv.classList.toggle('show',!!o);
  nv.querySelectorAll('button').forEach(b=>b.classList.toggle('on',(o==='lb'&&b.dataset.n==='library')||(o==='pf'&&b.dataset.n==='profile')))};
const later=()=>{if(!raf)raf=requestAnimationFrame(sync)};
nv.addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(!b)return;const t=b.dataset.n;
  IDS.forEach(id=>{const e=el(id);if(e)e.style.display='none'});
  if(t==='library'&&window.openLibrary)openLibrary();else if(t==='profile'&&window.openProfile)openProfile();else if(t!=='library'&&t!=='profile')VM.go(t);
  later()});
new MutationObserver(later).observe(document.body,{attributes:true,attributeFilter:['style'],subtree:true});
later();
}

/* ---- British videolar (BBC Learning English) ---- */
const V=[['aZJ51TVW7SA','Space'],['-p1gn1lMVqw','Sport'],['VxQNOXpoLC8','Conflict'],['CYcYeTaBRvE','The Future'],['72Jatay2T6g','Language 3'],['gP2HftJJwSE','Language 2'],['WMokf0EgTcA','Wellbeing'],['bKfFvme1b8I','Food'],['Xz0zvScgW48','Women'],['0EPYNMJv-oQ','Artificial intelligence']];
function add(){const w=document.querySelector('#mv>div');if(!w||!w.querySelector('#x')||w.querySelector('#bv'))return;
w.insertAdjacentHTML('beforeend','<h3>🇬🇧 BBC Learning English · 30 daqiqalik darslar</h3><div id="bv">'+V.map(v=>'<a href="https://youtu.be/'+v[0]+'" data-v="'+v[0]+'"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/'+v[0]+'/hqdefault.jpg"><b>▶ '+v[1]+'</b></a>').join('')+'</div>')}
document.addEventListener('click',e=>{const a=e.target.closest('#bv a');if(!a||!navigator.onLine)return;e.preventDefault();a.querySelector('img')?.replaceWith(Object.assign(document.createElement('iframe'),{src:'https://www.youtube.com/embed/'+a.dataset.v+'?autoplay=1&cc_load_policy=1',allow:'autoplay; fullscreen; encrypted-media',allowFullscreen:true}))});
new MutationObserver(add).observe(document.body,{childList:true,subtree:true});
})();
