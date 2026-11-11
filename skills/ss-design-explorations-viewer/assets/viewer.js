/* Explorations viewer 1.0.0: the engine. MIT licence. No dependencies. Reads window.EXPLORE (see SKILL.md).
   One screen at a time, fitted to the space, so the page never scrolls.
   Up / down = concept (the list runs top to bottom). Left / right = screen (the tabs run left to right).
   The bar and the panel are built once; a click only changes states, so no control ever moves. */
(()=>{
'use strict';
const X=window.EXPLORE;
if(!X||!X.concepts||!X.screens||!X.render){document.body.textContent='viewer.js: window.EXPLORE needs concepts, screens and render().';return}
const [BW,BH]=X.size||[1440,900],KEY=X.key||'explore',S=X.screens,BASE=X.baseline||null;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));

/* list order = group order, then the order written */
const GR=(X.groups||[]).map(g=>({...g,items:X.concepts.filter(c=>c.group===g.id)})).filter(g=>g.items.length);
const rest=X.concepts.filter(c=>!GR.some(g=>g.items.includes(c)));
if(rest.length)GR.push({name:GR.length?'More':'',items:rest});
const C=GR.flatMap(g=>g.items),byId=id=>C.find(c=>c.id===id);
const NW=Math.max(2,String(C.length).length),pad=n=>String(n).padStart(NW,'0'),no=c=>pad(C.indexOf(c)+1);

const I={up:'<path d="m18 15-6-6-6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',left:'<path d="m15 18-6-6 6-6"/>',right:'<path d="m9 18 6-6-6-6"/>',
 pick:'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
 moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
 star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
 all:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
 panel:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/>'};
const ic=(n,c)=>`<svg${c?` class="${c}"`:''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

const store={get(k,d){try{return JSON.parse(localStorage.getItem(KEY+'-'+k))??d}catch(_){return d}},set(k,x){try{localStorage.setItem(KEY+'-'+k,JSON.stringify(x))}catch(_){}}};
const q=new URLSearchParams(location.search),ui=store.get('ui',{}),GRID=q.has('grid'),rt=document.documentElement.dataset.theme;
const st={cur:byId(location.hash.slice(1))||C[0],
 dark:q.has('theme')?q.get('theme')==='dark':rt?rt==='dark':matchMedia('(prefers-color-scheme:dark)').matches,
 si:Math.max(0,S.findIndex(s=>s.id===(q.get('screen')||q.get('page')))),
 cmp:q.has('cmp'),old:q.get('old')||ui.old||'base',all:q.has('all'),zoom:false,
 panel:q.has('panel')?q.get('panel')!=='0':innerWidth>900&&ui.panel!==false,
 stars:new Set(store.get('stars',[])),notes:store.get('notes',{}),only:q.has('only')};
if(!(st.old==='base'&&BASE)&&!byId(st.old))st.old=BASE?'base':C[0].id;
if(st.all)st.cmp=false;

if(X.title)document.title=X.title;
if(!$('#x-bar'))document.body.insertAdjacentHTML('afterbegin','<nav id="x-bar" aria-label="Viewer controls"></nav><div id="x-work"><main id="x-stage"><div id="x-views"></div></main><aside id="x-panel" aria-label="About this concept"></aside></div>');
if(GRID)document.body.classList.add('x-grid');

const opts=GR.map(g=>{const o=g.items.map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');return g.name?`<optgroup label="${esc(g.name)}">${o}</optgroup>`:o}).join('');
const short=s=>s.short||s.name;

/* built once: most used first, left to right */
function buildBar(){
 $('#x-bar').innerHTML=`<div class="x-grp x-gc">
  <button class="x-b x-go" data-a="cprev" aria-label="Previous concept" title="Previous concept (↑)">${ic('up')}</button>
  <button class="x-b x-go" data-a="cnext" aria-label="Next concept" title="Next concept (↓)">${ic('down')}</button>
  <label class="x-sel"><span class="x-k" id="x-count"></span><select data-a="concept" aria-label="Concept">${opts}</select>${ic('pick')}</label></div>
 <div class="x-grp x-gs">
  <button class="x-b x-go" data-a="sprev" aria-label="Previous screen" title="Previous screen (←)">${ic('left')}</button>
  <div class="x-seg" role="tablist" aria-label="Screen">${S.map((s,k)=>`<button role="tab" data-s="${k}" title="${esc(s.name)}">${esc(short(s))}</button>`).join('')}</div>
  <label class="x-sel x-ssel"><select data-a="screen" aria-label="Screen">${S.map((s,k)=>`<option value="${k}">${esc(short(s))}</option>`).join('')}</select>${ic('pick')}</label>
  <button class="x-b x-go" data-a="snext" aria-label="Next screen" title="Next screen (→)">${ic('right')}</button></div>
 <span class="x-sp"></span>
 <div class="x-grp x-gt">
  <button class="x-swt" role="switch" data-a="cmp" title="Old and new side by side (C)"><span class="x-tr"></span>Compare</button>
  <button class="x-b" data-a="all" aria-label="All concepts" title="All concepts at once (G)">${ic('all')}</button>
  <button class="x-z" data-a="zoom" aria-label="Zoom" title="Fit or 100% (Z)"></button>
  <button class="x-b" data-a="theme" aria-label="Dark theme" title="Light or dark (T)">${ic('sun','x-sun')}${ic('moon','x-moon')}</button>
  <button class="x-b x-star" data-a="star" aria-label="Star this concept" title="Star (S)">${ic('star')}</button>
  <button class="x-b" data-a="panel" aria-label="Details" title="Details (I)">${ic('panel')}</button></div>`;
}
function buildPanel(){
 const row=c=>`<button class="x-it" data-v="${esc(c.id)}"><span class="x-no">${no(c)}</span><span class="x-nm">${esc(c.name)}</span><span class="x-st" data-star="${esc(c.id)}" role="img" aria-label="Star">${ic('star')}</span></button>`;
 const K=[['↑ ↓','Concept'],['← →','Screen'],['1 9','Jump to screen'],['C','Compare'],['G','All concepts'],['Z','Fit or 100%'],['T','Theme'],['S','Star'],['N','Note'],['I','Details']];
 $('#x-panel').innerHTML=`<div class="x-top"><div class="x-eye" id="x-eye"></div><h1 id="x-name"></h1><p class="x-lede" id="x-lede"></p><dl class="x-meta" id="x-meta"></dl>
  <textarea class="x-note" id="x-note" rows="2" placeholder="Note" aria-label="Note on this concept"></textarea></div>
 <div class="x-scroll">${GR.map((g,i)=>`<div class="x-l" data-g="${i}"><span>${esc(g.name||'All')} · ${g.items.length}</span>${i?'':'<button class="x-lnk" data-a="only"></button>'}</div><div class="x-list">${g.items.map(row).join('')}</div>`).join('')}
  <p class="x-nil" id="x-nil" hidden>Nothing starred yet.</p>
  ${X.older&&X.older.length?`<details class="x-d"><summary class="x-l">Older versions · ${X.older.length}</summary><div class="x-old">${X.older.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join('')}</div></details>`:''}
  <details class="x-d"><summary class="x-l">Keys</summary><div class="x-keys">${K.map(([k,l])=>`<span>${k.split(' ').map(x=>`<kbd>${x}</kbd>`).join('')}</span>${l}`).join('')}</div></details></div>
 <div class="x-foot"><button class="x-lnk x-copy" id="x-copy" data-a="copy" title="Copy stars and notes as text, to paste back to your agent"></button></div>
 <textarea class="x-out" id="x-out" readonly hidden aria-label="Picks as text"></textarea>`;
}

/* states only */
function syncBar(){
 const b=$('#x-bar'),set=(a,v,attr)=>{const e=$(`[data-a="${a}"]`,b);e.classList.toggle('x-on',v);e.setAttribute(attr||'aria-pressed',v)};
 $('#x-count').textContent=no(st.cur)+'/'+pad(C.length);
 const cs=$('[data-a="concept"]',b);$$('option',cs).forEach(o=>{o.textContent=(st.stars.has(o.value)?'★ ':'')+byId(o.value).name});cs.value=st.cur.id;
 $$('[data-s]',b).forEach((x,k)=>{x.classList.toggle('x-on',k===st.si);x.setAttribute('aria-selected',k===st.si)});
 $('[data-a="screen"]',b).value=st.si;
 set('cmp',st.cmp,'aria-checked');set('all',st.all);set('zoom',st.zoom);set('theme',st.dark);set('star',st.stars.has(st.cur.id));set('panel',st.panel);
}
function syncPanel(){
 const c=st.cur,g=GR.find(g=>g.items.includes(c)),n=$('#x-note');let any=false;
 $('#x-eye').textContent=no(c)+' / '+pad(C.length)+(g&&g.name?' · '+g.name:'');
 $('#x-name').textContent=c.name;$('#x-lede').textContent=c.lede||'';
 $('#x-meta').innerHTML=(c.meta||[]).map(([k,v])=>`<dt>${esc(k)}</dt><dd title="${esc(v)}">${esc(v)}</dd>`).join('');
 if(document.activeElement!==n||n.dataset.v!==c.id){n.value=st.notes[c.id]||'';n.dataset.v=c.id}
 $$('#x-panel .x-it').forEach(r=>{const id=r.dataset.v,s=st.stars.has(id),show=!st.only||s;any=any||show;r.hidden=!show;
  r.classList.toggle('x-on',id===c.id);r.classList.toggle('x-has',!!st.notes[id]);id===c.id?r.setAttribute('aria-current','true'):r.removeAttribute('aria-current');$('.x-st',r).classList.toggle('x-on',s)});
 GR.forEach((g,i)=>{if(i)$(`#x-panel .x-l[data-g="${i}"]`).hidden=!g.items.some(x=>!st.only||st.stars.has(x.id))});
 $('#x-nil').hidden=any;$('#x-panel [data-a="only"]').textContent=st.only?'Show all':'Starred only';
 $('#x-copy').textContent='Copy picks'+(st.stars.size?' · '+st.stars.size:'');
 const sc=$('#x-panel .x-scroll'),cur=$('#x-panel .x-it.x-on');
 if(cur&&st.panel&&!cur.hidden){const a=cur.offsetTop,h=sc.clientHeight;if(a<sc.scrollTop+8)sc.scrollTop=a-40;else if(a+cur.offsetHeight>sc.scrollTop+h-8)sc.scrollTop=a+cur.offsetHeight-h+40}
}

/* stage: visuals only */
const out=r=>typeof r==='string'?`<div class="x-board" style="width:${BW}px;height:${BH}px">${r}</div>`:`<img src="${esc(r.img)}" alt="${esc(r.alt||'')}">`;
let last='';
function stage(dir){
 const c=st.cur,s=S[st.si],an=dir?' x-a-'+dir:'',o=st.old==='base'?null:byId(st.old),vw=$('#x-views');
 const fig=(tag,r,a)=>`<figure class="x-view">${tag}<div class="x-shot${a}">${out(r)}</div></figure>`;
 const neu=()=>fig(st.cmp?`<figcaption class="x-tag">New <b>${esc(c.name)}</b></figcaption>`:'',X.render(c,s,st.dark),an);
 let key='one',fresh=true;
 if(GRID)vw.innerHTML=S.map(p=>fig('',X.render(c,p,st.dark),'')).join('');
 else if(st.all){   /* every concept for this screen; a step only moves the mark */
  const r=ring();key='all|'+[st.si,st.dark,r.map(x=>x.id)].join();
  if(key!==last)vw.innerHTML=r.map(x=>`<div class="x-view x-th" role="button" tabindex="0" data-v="${esc(x.id)}" aria-label="${esc(x.name)}"><div class="x-shot">${out(X.render(x,s,st.dark))}</div><div class="x-cap"><i>${no(x)}</i><span>${esc(x.name)}</span><b></b></div></div>`).join('');else fresh=false;
  $$('.x-th',vw).forEach(e=>{e.classList.toggle('x-cur',e.dataset.v===c.id);$('b',e).textContent=st.stars.has(e.dataset.v)?'★':''});
 }else if(st.cmp){
  key='cmp|'+[st.old,st.si,st.dark].join();
  if(key===last&&vw.children.length===2)vw.lastElementChild.outerHTML=neu();   /* only the concept changed: the old side stays put */
  else{const pick=`<label class="x-sel"><select data-a="old" aria-label="Old design">${BASE?`<option value="base">${esc(BASE.name||'Current build')}</option>`:''}${opts}</select>${ic('pick')}</label>`;
   vw.innerHTML=fig(`<figcaption class="x-tag">Old ${pick}</figcaption>`,o?X.render(o,s,st.dark):BASE.render(s,st.dark),an)+neu();
   $('[data-a="old"]',vw).value=st.old}
 }else vw.innerHTML=neu();
 last=key;
 if(fresh&&X.afterRender)X.afterRender(vw);
}
function fit(){
 const s=$('#x-stage'),vw=$('#x-views'),n=vw.children.length;if(!n)return;
 const all=st.all&&!GRID,z=st.zoom&&!all&&!GRID;s.classList.toggle('x-zoom',z);
 const p=GRID?6:innerWidth<=900?12:20,W=s.clientWidth-p*2,H=s.clientHeight-p*2-(GRID?0:8),gap=GRID?6:all?12:16,tag=all?20:st.cmp&&!GRID?28:0,max=X.maxScale||1.6;
 const sz=(c,r)=>Math.min((W-gap*(c-1))/c/BW,(H-gap*(r-1)-tag*r)/r/BH);
 let c=n,r=1;
 if(GRID||all){let b=0;for(let k=1;k<=n;k++){const v=sz(k,Math.ceil(n/k));if(v>b){b=v;c=k}}r=Math.ceil(n/c)}
 else if(n===2&&W<H){c=1;r=2}   /* side by side unless the stage is portrait */
 const w=Math.floor(BW*(z?1:Math.max(.04,Math.min(sz(c,r),max))));
 vw.style.gridTemplateColumns=`repeat(${c},auto)`;vw.style.gap=gap+'px';
 $$('.x-shot',vw).forEach(x=>{x.style.width=w+'px';x.style.height=Math.floor(BH*w/BW)+'px';x.style.setProperty('--s',w/BW)});
 $('#x-bar [data-a="zoom"]').textContent=Math.round(w/BW*100)+'%';
}
const tight=()=>{const b=$('#x-bar');b.classList.remove('x-tight');if(innerWidth>900&&b.scrollWidth>b.clientWidth+1)b.classList.add('x-tight')};
function url(){const p=new URLSearchParams();if(st.si)p.set('screen',S[st.si].id);p.set('theme',st.dark?'dark':'light');if(st.cmp)p.set('cmp','1');if(st.cmp&&st.old!=='base')p.set('old',st.old);if(st.all)p.set('all','1');if(GRID)p.set('grid','1');
 try{history.replaceState(null,'','?'+p+'#'+st.cur.id)}catch(_){}}

function chrome(){const b=document.body;b.classList.toggle('x-nop',!st.panel);b.classList.toggle('x-dark',st.dark);b.classList.toggle('x-light',!st.dark);syncBar();syncPanel()}
function draw(dir){chrome();stage(dir);fit();url()}
function light(){chrome();if(st.all)stage();fit()}

let warm=0;const preload=()=>{if(warm++||!BASE)return;S.forEach(s=>[false,true].forEach(d=>{const r=BASE.render(s,d);if(r&&r.img)new Image().src=r.img}))};
const ring=()=>{const r=st.only?C.filter(c=>st.stars.has(c.id)):C;return r.length?r:C};
const go=c=>{if(!c||c===st.cur)return;const d=C.indexOf(c)>C.indexOf(st.cur)?'d':'u';st.cur=c;draw(d)};
const step=d=>{const r=ring(),i=r.indexOf(st.cur),n=r[i<0?0:(i+d+r.length)%r.length];if(n===st.cur)return;st.cur=n;draw(d>0?'d':'u')};
const scr=(k,d)=>{k=(k+S.length)%S.length;if(k===st.si)return;d=d||(k>st.si?1:-1);st.si=k;draw(d>0?'r':'l')};
const save=()=>store.set('ui',{panel:st.panel,old:st.old});
const star=id=>{st.stars.has(id)?st.stars.delete(id):st.stars.add(id);store.set('stars',[...st.stars]);light()};

/* the way back to the agent: stars and notes as plain text */
function picks(){
 const sel=C.filter(c=>st.stars.has(c.id)),oth=C.filter(c=>!st.stars.has(c.id)&&st.notes[c.id]),line=c=>no(c)+' '+c.name+(st.notes[c.id]?': '+st.notes[c.id]:'');
 return [(X.title||'Explorations')+', my picks',...(sel.length?sel.map(c=>'★ '+line(c)):['No concept starred yet.']),...(oth.length?['','Notes on the rest',...oth.map(c=>'- '+line(c))]:[])].join('\n');
}
async function copy(){
 const t=picks(),o=$('#x-out');let ok=false;
 try{await navigator.clipboard.writeText(t);ok=true}catch(_){try{o.hidden=false;o.value=t;o.select();ok=document.execCommand('copy')}catch(_){}}
 o.hidden=ok;$('#x-copy').textContent=ok?'Copied':'Copy the text above';setTimeout(syncPanel,1400);
}
const act={cprev:()=>step(-1),cnext:()=>step(1),sprev:()=>scr(st.si-1,-1),snext:()=>scr(st.si+1,1),
 cmp(){st.cmp=!st.cmp;if(st.cmp){st.all=false;preload()}draw('f')},
 all(){st.all=!st.all;if(st.all)st.cmp=false;draw('f')},
 zoom(){st.zoom=!st.zoom;if(st.zoom&&st.all){st.all=false;draw('f')}else light()},
 theme(){st.dark=!st.dark;draw('f')},
 star:()=>star(st.cur.id),panel(){st.panel=!st.panel;save();light()},only(){st.only=!st.only;st.all?draw():light()},
 note(){if(!st.panel)act.panel();$('#x-note').focus()},copy,
 esc(){if(st.all)act.all();else if(st.zoom)act.zoom()}};

document.addEventListener('click',e=>{
 const s=e.target.closest('[data-star]');if(s){star(s.dataset.star);return}
 const it=e.target.closest('[data-v]');if(it){const c=byId(it.dataset.v);if(it.classList.contains('x-th')){st.cur=c;st.all=false;draw('f')}else go(c);return}
 const p=e.target.closest('[data-s]');if(p){scr(+p.dataset.s);return}
 const a=e.target.closest('button[data-a]');if(a&&act[a.dataset.a])act[a.dataset.a]()});
document.addEventListener('change',e=>{const t=e.target,a=t.dataset&&t.dataset.a;
 if(a==='concept')go(byId(t.value));else if(a==='screen')scr(+t.value);else if(a==='old'){st.old=t.value;save();draw('f')}else return;
 t.blur()});   /* hand the arrow keys back to the page */
document.addEventListener('input',e=>{const t=e.target;if(t.id!=='x-note')return;const v=t.value.trim();v?st.notes[st.cur.id]=v:delete st.notes[st.cur.id];store.set('notes',st.notes);
 $(`#x-panel .x-it[data-v="${CSS.escape(st.cur.id)}"]`).classList.toggle('x-has',!!v)});
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const t=e.target,tn=t.tagName;
 if(tn==='SELECT'||tn==='INPUT'||tn==='TEXTAREA'){if(e.key==='Escape')t.blur();return}
 if(e.key==='Enter'&&t.classList&&t.classList.contains('x-th')){t.click();return}
 const k=e.key.length===1?e.key.toLowerCase():e.key;
 if(k>='1'&&k<='9'&&+k<=S.length){e.preventDefault();scr(+k-1);return}
 const m={ArrowDown:'cnext',ArrowUp:'cprev',ArrowRight:'snext',ArrowLeft:'sprev',j:'cnext',k:'cprev',l:'snext',h:'sprev',c:'cmp',g:'all',z:'zoom',t:'theme',s:'star',i:'panel',n:'note',Escape:'esc'}[k];
 if(m){e.preventDefault();act[m]()}});

buildBar();buildPanel();if(st.cmp)preload();
draw();tight();fit();
try{window.focus()}catch(_){}
addEventListener('resize',()=>{tight();fit()});
new ResizeObserver(fit).observe($('#x-stage'));
window.EXPLORE_VIEW={state:st,act,picks};
})();
