/* ===== IMMDeck 0.10 mod (injected by patch-android.js) ===== */
{
const css=document.createElement('style');
css.textContent=`
.view:not(.open),.view:not(.open) *{pointer-events:none!important}
.m10ov{position:absolute;inset:0;z-index:92;background:#0b0b0d;opacity:0;visibility:hidden;transition:opacity .28s,visibility 0s .28s;overflow:hidden}
.m10ov.open{opacity:1;visibility:visible;transition:opacity .28s}
.m10ov input{-webkit-user-select:text;user-select:text;width:100%;padding:14px 16px;border-radius:16px;background:rgba(255,255,255,.11);color:#f1f2f5;font:inherit;font-size:16px;border:0;outline:0}
.m10row{display:flex;gap:10px;margin-top:10px}
.m10row button,.m10b{flex:1;padding:14px;border-radius:18px;background:rgba(255,255,255,.12);font-weight:800;letter-spacing:.05em;text-transform:uppercase;font-size:13px}
.m10row .go{background:#f3f4f7;color:#111}
#vEdit{position:absolute;z-index:3;right:14px;bottom:calc(var(--sb) + 84px);background:rgba(20,20,22,.45)}
#edImg,#pgBg{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
#edImg{opacity:.5}
#pgBg{object-fit:cover;filter:blur(34px) brightness(.45);transform:scale(1.2)}
#edPlus{position:absolute;left:50%;top:50%;width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.35);font-size:44px;font-weight:300;display:grid;place-items:center}
#edCur{position:absolute;left:24px;right:24px;top:calc(50% + 58px);text-align:center;font-size:13px;color:var(--mut);word-break:break-all}
#edPanel{position:absolute;left:18px;right:18px;bottom:calc(var(--sb) + 24px + var(--kb,0px));display:none}
#edScene.ed #edPanel{display:block}
#edScene.ed #edPlus{display:none}
#immLock{grid-column:1/-1;justify-self:center;width:58%;transition:background .35s,color .35s}
#immCtl.lk #immLock{background:rgba(255,70,70,.38);color:#fff}
#lockPanel{grid-column:1/-1;display:none}
#immCtl.lk #lockPanel{display:block}
#immShow.ctl:has(#immCtl.lk) #immCtl{top:calc(var(--st) + 90px)}
.m10in{position:absolute;left:0;right:0;top:calc(var(--st) + 56px);bottom:0;padding:0 20px;overflow-y:auto;display:flex;flex-direction:column;gap:12px}
.m10h{font-size:24px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;text-align:center;margin:8px 0}
.m10t{display:flex;gap:8px}
.m10t button{flex:1;padding:12px 0;border-radius:16px;background:rgba(255,255,255,.1);font-weight:800;font-size:12.5px;letter-spacing:.06em;text-transform:uppercase}
.m10t button.on{background:#f3f4f7;color:#111}
.m10l{font-size:12px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--mut);margin-top:4px}
#pgPoster{width:46%;aspect-ratio:2/3;object-fit:cover;border-radius:14px;align-self:center;box-shadow:0 16px 36px rgba(0,0,0,.55)}
.pgS{border-radius:20px;background:rgba(255,255,255,.08);padding:12px}
.pgS.done{background:rgba(60,190,110,.22)}
.pgSh{display:flex;justify-content:space-between;width:100%;font-weight:800;letter-spacing:.05em;text-transform:uppercase;font-size:13px;padding:4px 4px 10px}
.pgE{display:flex;flex-wrap:wrap;gap:7px}
.pgE button{min-width:42px;padding:9px 0;border-radius:12px;background:rgba(255,255,255,.1);font-weight:800;font-size:13px;transition:background .2s}
.pgE button.on{background:#2fb86a;color:#04170c}
.pgR{width:100%;accent-color:#2fb86a;height:34px}
.pgV{text-align:center;font-weight:800;font-size:15px;letter-spacing:.04em}
.col{overflow:hidden}
.subl{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;justify-content:flex-end;gap:7px;padding:10px 6px 26px;background:rgba(10,10,12,.82);transform:translateY(100%);transition:transform .45s var(--ease)}
.subl.in{transform:none}
.subl .sr{padding:13px 4px;border-radius:16px;background:rgba(255,255,255,.12);text-align:center;font-size:12px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;line-height:1.2}
.subl .sr i{display:block;font-style:normal;font-weight:700;color:var(--mut);margin-top:3px;font-size:10.5px}
`;
document.head.append(css);
}
const m$=s=>document.querySelector(s);
const m10save=it=>{try{idbPut(strip(it)).catch(()=>{})}catch(e){}};

/* overlays share the back button */
let ovOpen=null;
function ovShow(el){ovOpen=el;el.classList.add('open');history.pushState({...(history.state||{}),ov:1},'')}
function ovHide(){if(ovOpen)history.back()}
addEventListener('popstate',()=>{if(ovOpen){ovOpen.classList.remove('open');ovOpen=null}m$('#sheetBg').classList.remove('open')});
m$('#mlSort').addEventListener('click',e=>{if(view!=='mylist')e.stopImmediatePropagation()},true);

/* ---- link: edit scene + double tap ---- */
const openLink=raw=>{
  let u=String(raw||'').trim();if(!u)return;
  if(!/^[a-z][a-z0-9+.-]*:/i.test(u))u='https://'+u;
  const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';document.body.append(a);a.click();a.remove();
};
let tapT=0,tapId=null;
function tapCard(id){
  const it=byId.get(id);
  if(!it||!it.link){openViewer(id);return}
  if(tapT&&tapId===id){clearTimeout(tapT);tapT=0;openLink(it.link);return}
  tapId=id;tapT=setTimeout(()=>{tapT=0;openViewer(id)},260);
}
const ed=document.createElement('div');ed.id='edScene';ed.className='m10ov';
ed.innerHTML='<img id="edImg" alt=""><button class="ib ibk" id="edBack" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button id="edPlus" aria-label="Add link">+</button><div id="edCur"></div><div id="edPanel"><input id="edIn" type="url" placeholder="Paste a link or app link" autocomplete="off" spellcheck="false"><div class="m10row"><button id="edClear">Remove</button><button class="go" id="edSave">Save</button></div></div>';
m$('#app').append(ed);
const vEdit=document.createElement('button');vEdit.className='ib';vEdit.id='vEdit';vEdit.setAttribute('aria-label','Edit');
vEdit.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4"/></svg>';
m$('#viewer').append(vEdit);
const edShow=()=>{const it=byId.get(viewId);m$('#edCur').textContent=it&&it.link?it.link:'';m$('#edIn').value=it&&it.link||''};
vEdit.addEventListener('click',()=>{const it=byId.get(viewId);if(!it)return;m$('#edImg').src=it.u;ed.classList.remove('ed');edShow();ovShow(ed)});
m$('#edPlus').onclick=()=>{ed.classList.add('ed');setTimeout(()=>m$('#edIn').focus(),60)};
m$('#edBack').onclick=()=>{m$('#edIn').blur();ovHide()};
m$('#edSave').onclick=()=>{const it=byId.get(viewId);if(it){it.link=m$('#edIn').value.trim();m10save(it)}toast(it&&it.link?'Link saved':'Link removed');m$('#edIn').blur();ovHide()};
m$('#edClear').onclick=()=>{m$('#edIn').value='';m$('#edSave').click()};

/* ---- immersive: All option ---- */
const _ris=renderImmSub;
renderImmSub=function(k){
  _ris(k);
  const n=items.filter(i=>i.section===k).length,un=items.filter(i=>i.section===k&&i.rating==null&&!i.lock).length;
  m$('#immSubList').prepend(tile('tile3 small','All',cnt(n),()=>{if(!un){toast('All rated in here');return}immStart(k,'*')}));
};

/* ---- library: swipe up for subgenres, remembers the last one ---- */
let libLast={};try{libLast=JSON.parse(localStorage.getItem('lib-last')||'{}')||{}}catch(e){}
const saveLast=()=>{try{localStorage.setItem('lib-last',JSON.stringify(libLast))}catch(e){}};
const lastOf=k=>{const s=libLast[k]||null;return s&&subsOf(k).some(x=>x.id===s)?s:null};
const _rl=renderLibrary;
renderLibrary=function(){
  _rl();
  document.querySelectorAll('.col').forEach(c=>{
    const k=c.dataset.k,s=lastOf(k),b=c.querySelector('b');
    if(!s){b.textContent=S[k];return}
    const list=secList(k,s),old=c.querySelector('.bg');if(old)old.remove();
    if(list.length){const im=new Image();im.className='bg';im.alt='';im.src=list[0].u;c.prepend(im)}
    b.textContent=subName(s)||S[k];c.querySelector('i').textContent=cnt(list.length);
  });
};
const _ap=apply;
apply=function(v,st){_ap(v,st);if(v==='section'&&curSection){libLast[curSection]=curSub||null;saveLast()}};
function closeSubl(c){const l=c.querySelector('.subl');if(!l)return;l.classList.remove('in');setTimeout(()=>l.remove(),460)}
function openSubl(c){
  const k=c.dataset.k;if(c.querySelector('.subl'))return;
  const rows=[{id:null,name:S[k]},...subsOf(k).map(x=>({id:x.id,name:x.name}))];
  if(rows.length<2){toast('No subgenres in '+S[k]+' yet');return}
  const l=document.createElement('div');l.className='subl';
  rows.forEach(r=>{
    const d=document.createElement('div');d.className='sr';d.textContent=r.name;
    const i=document.createElement('i');i.textContent=cnt(secList(k,r.id).length);d.append(i);
    d.onclick=e=>{e.stopPropagation();libLast[k]=r.id;saveLast();push('section',{sec:k,sub:r.id});setTimeout(()=>closeSubl(c),450)};
    l.append(d);
  });
  c.append(l);requestAnimationFrame(()=>requestAnimationFrame(()=>l.classList.add('in')));
}
{
  const host=m$('.col').parentElement;let sw=null,swAt=0;
  host.addEventListener('pointerdown',e=>{const c=e.target.closest('.col');sw=c?{c,x:e.clientX,y:e.clientY}:null},true);
  host.addEventListener('pointermove',e=>{
    if(!sw)return;const dy=e.clientY-sw.y,dx=e.clientX-sw.x;
    if(Math.abs(dy)>44&&Math.abs(dy)>Math.abs(dx)*1.4){swAt=performance.now();dy<0?openSubl(sw.c):closeSubl(sw.c);sw=null}
  },true);
  ['pointerup','pointercancel'].forEach(t=>host.addEventListener(t,()=>{sw=null},true));
  host.addEventListener('click',e=>{
    if(performance.now()-swAt<500){e.stopPropagation();e.preventDefault();return}
    const c=e.target.closest('.col');if(!c||e.target.closest('.subl'))return;
    const s=lastOf(c.dataset.k);if(s){e.stopPropagation();push('section',{sec:c.dataset.k,sub:s})}
  },true);
}
if(typeof setCurSub==='function'){const _s=setCurSub;setCurSub=function(id){_s(id);if(curSection){libLast[curSection]=id||null;saveLast()}}}

/* ---- Lock it: link + custom progress, lands in Watchlist ---- */
const lockB=document.createElement('button');lockB.className='gp';lockB.id='immLock';lockB.textContent='Lock it';
const lockP=document.createElement('div');lockP.id='lockPanel';
lockP.innerHTML='<input id="lkLink" type="url" placeholder="Add a default link (optional)" autocomplete="off" spellcheck="false"><div class="m10row"><button id="lkCancel">Cancel</button><button class="go" id="lkDone">Done</button></div>';
m$('#immCtl').append(lockB,lockP);
const lockReset=()=>{m$('#immCtl').classList.remove('lk');m$('#lkLink').value='';m$('#lkLink').blur()};
lockB.onclick=()=>{m$('#immCtl').classList.add('lk')};
m$('#lkCancel').onclick=lockReset;
const _sc=setCtl;
setCtl=function(on){if(!on)lockReset();_sc(on)};

const lk=document.createElement('div');lk.id='lkSetup';lk.className='m10ov';
lk.innerHTML='<button class="ib ibk" id="lkBack" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><div class="m10in"><div class="m10h">Set up progress</div><div class="m10t" id="lkT"><button data-t="movie">Movie</button><button data-t="show">Show</button><button data-t="manga">Manga</button></div><div id="lkF"></div><div class="m10row"><button class="go" id="lkSave">Lock it in</button></div></div>';
m$('#app').append(lk);
let lkType='show',lkLinkV='';
const num=s=>{const n=parseInt(s,10);return n>0?n:0};
function lkForm(){
  document.querySelectorAll('#lkT button').forEach(b=>b.classList.toggle('on',b.dataset.t===lkType));
  const f=m$('#lkF');
  const fld=(id,lab,ph)=>'<div class="m10l">'+lab+'</div><input id="'+id+'" inputmode="'+(id==='lkL'||id==='lkE'?'text':'numeric')+'" placeholder="'+ph+'" autocomplete="off">';
  f.innerHTML=lkType==='show'?fld('lkS','How many seasons?','e.g. 3')+fld('lkE','How many episodes? (one number, or per season like 12,10,8)','e.g. 12')
    :lkType==='movie'?fld('lkL','How long is it? (h:mm or minutes)','e.g. 2:15')
    :fld('lkC','How many chapters?','e.g. 120')+fld('lkP','How many pages in total?','e.g. 2400');
}
document.querySelectorAll('#lkT button').forEach(b=>b.onclick=()=>{lkType=b.dataset.t;lkForm()});
m$('#lkBack').onclick=()=>{document.activeElement&&document.activeElement.blur();ovHide()};
m$('#lkLink').addEventListener('keydown',e=>{if(e.key==='Enter')m$('#lkDone').click()});
m$('#lkDone').onclick=()=>{
  if(!immItem)return;
  lkLinkV=m$('#lkLink').value.trim();m$('#lkLink').blur();
  lkType=immItem.section==='movies'?'movie':'show';lkForm();ovShow(lk);
};
m$('#lkSave').onclick=()=>{
  const it=immItem;if(!it)return;
  const L={type:lkType,at:Date.now()};
  if(lkType==='show'){
    const S_=Math.max(1,num(m$('#lkS').value)||1);
    const l=String(m$('#lkE').value).split(/[ ,]+/).map(num).filter(Boolean);
    if(!l.length){toast('Add the episode count');return}
    L.eps=Array.from({length:S_},(_,i)=>l.length===S_?l[i]:l[0]);
    L.done=L.eps.map(n=>Array(n).fill(false));
  }else if(lkType==='movie'){
    const v=String(m$('#lkL').value).trim();let mins=0;
    if(v.includes(':')){const[h,m]=v.split(':');mins=num(h)*60+num(m)}else mins=num(v);
    if(!mins){toast('Add the length');return}
    L.len=mins;L.pos=0;
  }else{
    L.ch=num(m$('#lkC').value);L.pg=num(m$('#lkP').value);
    if(!L.ch&&!L.pg){toast('Add chapters or pages');return}
    L.chDone=0;L.pgDone=0;
  }
  it.lock=L;if(lkLinkV)it.link=lkLinkV;m10save(it);
  toast('Locked in Watchlist');ovHide();immNext(false);
};
const _nr=nextRandom;
nextRandom=function(k,sub){return drawFrom('imm|'+k+'|'+(sub||''),secList(k,sub).filter(i=>i.rating==null&&!i.lock),lastShown)};

/* ---- Watchlist screen + progress overlay ---- */
const wlItems=()=>items.filter(i=>i.lock&&!i.watched).sort((a,b)=>(b.lock.at||0)-(a.lock.at||0));
const _ml=mlItems;
mlItems=function(){return mlKind==='watchlist'?wlItems():_ml()};
m$('#mlGrid').addEventListener('click',e=>{
  if(mlKind!=='watchlist')return;
  const d=e.target.closest('.mi');if(!d)return;
  e.stopImmediatePropagation();openProg(d.dataset.id);
},true);
const pg=document.createElement('div');pg.id='prog';pg.className='m10ov';
pg.innerHTML='<img id="pgBg" alt=""><button class="ib ibk" id="pgBack" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><div class="m10in"><img id="pgPoster" alt=""><div id="pgBody"></div><div class="m10row"><button id="pgLink">Open link</button><button class="go" id="pgFin">Finished</button></div></div>';
m$('#app').append(pg);
let pgId=null,pgT=0;
const pgSave=()=>{clearTimeout(pgT);pgT=setTimeout(()=>{const it=byId.get(pgId);if(it)m10save(it)},300)};
const fmt=m=>Math.floor(m/60)+':'+String(m%60).padStart(2,'0');
function pgDraw(){
  const it=byId.get(pgId),L=it&&it.lock,b=m$('#pgBody');if(!L)return;b.innerHTML='';
  if(L.type==='movie'){
    const v=document.createElement('div');v.className='pgV';v.textContent=fmt(L.pos)+' / '+fmt(L.len);
    const r=document.createElement('input');r.type='range';r.className='pgR';r.min=0;r.max=L.len;r.value=L.pos;
    r.oninput=()=>{L.pos=+r.value;v.textContent=fmt(L.pos)+' / '+fmt(L.len);pgSave()};
    b.append(v,r);
  }else if(L.type==='show'){
    L.eps.forEach((n,si)=>{
      const box=document.createElement('div');box.className='pgS';
      const h=document.createElement('button');h.className='pgSh';
      const sync=()=>{const c=L.done[si].filter(Boolean).length;h.innerHTML='<span>Season '+(si+1)+'</span><span>'+c+' / '+n+'</span>';box.classList.toggle('done',c===n)};
      const E=document.createElement('div');E.className='pgE';
      const btns=[];
      for(let e=0;e<n;e++){
        const x=document.createElement('button');x.textContent=e+1;x.classList.toggle('on',L.done[si][e]);
        x.onclick=()=>{L.done[si][e]=!L.done[si][e];x.classList.toggle('on',L.done[si][e]);sync();pgSave()};
        btns.push(x);E.append(x);
      }
      h.onclick=()=>{const all=L.done[si].every(Boolean);L.done[si].fill(!all);btns.forEach(x=>x.classList.toggle('on',!all));sync();pgSave()};
      sync();box.append(h,E);b.append(box);
    });
  }else{
    const mk=(lab,max,key)=>{
      if(!max)return;
      const l=document.createElement('div');l.className='m10l';l.textContent=lab;
      const v=document.createElement('div');v.className='pgV';v.textContent=L[key]+' / '+max;
      const r=document.createElement('input');r.type='range';r.className='pgR';r.min=0;r.max=max;r.value=L[key];
      r.oninput=()=>{L[key]=+r.value;v.textContent=L[key]+' / '+max;pgSave()};
      b.append(l,v,r);
    };
    mk('Chapters read',L.ch,'chDone');mk('Pages read',L.pg,'pgDone');
  }
}
function openProg(id){
  const it=byId.get(id);if(!it||!it.lock)return;
  pgId=id;m$('#pgBg').src=it.u;m$('#pgPoster').src=it.u;
  m$('#pgLink').style.display=it.link?'':'none';
  pgDraw();ovShow(pg);
}
m$('#pgBack').onclick=()=>ovHide();
m$('#pgLink').onclick=()=>{const it=byId.get(pgId);if(it)openLink(it.link)};
m$('#pgFin').onclick=()=>{
  const it=byId.get(pgId);if(!it)return;
  it.watched=true;it.watchedAt=Date.now();m10save(it);toast('Moved to Watched');ovHide();
  setTimeout(()=>{try{renderMyList()}catch(e){}},50);
};
