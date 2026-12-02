/* ===== core ===== */
const LS='pmb_delight_v3', LS_SES='pmb_delight_v3_ses', LS_HL='pmb_delight_v3_hl';
let S=null, SES={user:'afthab'};
const lsGet=k=>{try{return localStorage.getItem(k);}catch(e){return null;}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
function shiftAll(o,days){const re=/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/;const sh=s=>{const d=new Date(s.slice(0,10)+'T00:00:00');d.setDate(d.getDate()+days);return iso(d)+s.slice(10);};
  const walk=x=>{if(Array.isArray(x)){x.forEach((v,i)=>{if(typeof v==='string'&&re.test(v))x[i]=sh(v);else if(v&&typeof v==='object')walk(v);});return;}
    for(const k in x){if(['anchor','feedback'].includes(k))continue;const v=x[k];if((k==='dob'||k==='ann')&&typeof v==='string'&&/^\d\d-\d\d$/.test(v)){x[k]=sh(TODAY.getFullYear()+'-'+v).slice(5);continue;}if(typeof v==='string'&&re.test(v))x[k]=sh(v);else if(v&&typeof v==='object')walk(v);}};walk(o);}
function load(){let st=null;try{st=JSON.parse(lsGet(LS));}catch(e){}
  if(!st||st.version!==DATA_VERSION){const fb=st&&st.feedback;st=seedData();if(fb)st.feedback=fb;
    try{const v2=JSON.parse(lsGet('pmb_delight_proto'));if(v2&&v2.feedback&&v2.feedback.length&&!st.feedback.length)st.feedback=v2.feedback.map(f=>Object.assign({fromV2:true},f));}catch(e){}}
  else if(st.anchor!==iso(TODAY)){const diff=Math.round((TODAY-new Date(st.anchor+'T00:00:00'))/864e5);if(diff)shiftAll(st,diff);st.anchor=iso(TODAY);}
  S=st;save();try{SES=JSON.parse(lsGet(LS_SES))||SES;}catch(e){}
  document.body.classList.toggle('hl',lsGet(LS_HL)!=='0');}
const save=()=>lsSet(LS,JSON.stringify(S));
const me=()=>PERSONAS.find(p=>p.id===SES.user)||PERSONAS[0];
const role=()=>me().role;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const staff=id=>STAFF[id]||id||'—';
const ini=n=>String(n).split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const buyer=id=>S.buyers.find(b=>b.id===id);
const flat=bk=>`${bk.project}${bk.block?' · '+bk.block:''} · ${bk.flat}`;
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const dd=s=>Math.round((new Date(s.slice(0,10)+'T00:00:00')-TODAY)/864e5);
function fd(s){if(!s)return '—';const d=new Date(s.slice(0,10)+'T00:00:00'),x=dd(s);if(x===0)return 'Today';if(x===1)return 'Tomorrow';if(x===-1)return 'Yesterday';return d.getDate()+' '+MON[d.getMonth()]+(d.getFullYear()!==TODAY.getFullYear()?' '+d.getFullYear():'');}
const fdt=s=>fd(s)+(s&&s.length>10?', '+s.slice(11,16):'');
function ago(s){const x=-dd(s);if(x<=0)return 'today';if(x<30)return x+'d';if(x<365)return Math.round(x/30)+'mo';return Math.round(x/365)+'y';}
const money=n=>'Rs '+Number(n||0).toLocaleString('en-IN');
const nowStr=()=>{const d=new Date();return iso(d)+'T'+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');};
const mdFmt=m=>{if(!m)return '—';const [a,b]=m.split('-');return Number(b)+' '+MON[Number(a)-1];};
const opts=(list,sel,blank)=>(blank!==undefined?`<option value="">${esc(blank)}</option>`:'')+list.map(o=>{const v=typeof o==='object'?o.v:o,l=typeof o==='object'?o.l:o;return `<option value="${esc(v)}" ${String(v)===String(sel)?'selected':''}>${esc(l)}</option>`;}).join('');
const memOpts=(sel,blank)=>opts(MEMBERS.map(m=>({v:m,l:STAFF[m]})),sel,blank);
const P2='<span class="p2">Phase 2</span>';
function toast(m){const t=document.createElement('div');t.className='toast';t.innerHTML=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2800);}
function closeOv(){document.querySelectorAll('.ov,.drawer,.modal').forEach(e=>e.remove());}
function panel(html,cls){closeOv();const ov=document.createElement('div');ov.className='ov';ov.onclick=closeOv;const d=document.createElement('div');d.className=cls||'drawer';d.innerHTML=`<button class="x" data-x>×</button>`+html;d.addEventListener('click',e=>{if(e.target.closest('[data-x]'))closeOv();});document.body.append(ov,d);return d;}
const modal=html=>panel(html,'modal');
const val=(r,n)=>{const e=r.querySelector(`[name="${n}"]`);return e?(e.type==='checkbox'?e.checked:e.value.trim()):'';};
const segVal=(r,n)=>{const b=r.querySelector(`[data-seg="${n}"] button.on`);return b?b.dataset.v:'';};
function wireSeg(r){r.querySelectorAll('[data-seg]').forEach(g=>g.querySelectorAll('button').forEach(b=>b.onclick=()=>{const was=b.classList.contains('on');g.querySelectorAll('button').forEach(x=>x.classList.remove('on'));if(!was)b.classList.add('on');}));}
const seg=(name,list,sel)=>`<div class="seg" data-seg="${name}">${list.map(x=>`<button type="button" data-v="${esc(x)}" class="${x===sel?'on':''}">${esc(x)}</button>`).join('')}</div>`;
function csvDl(name,rows){const t=rows.map(r=>r.map(v=>{v=String(v==null?'':v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;}).join(',')).join('\r\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['﻿'+t],{type:'text/csv'}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),300);}
const audit=t=>{S.audit.unshift({at:nowStr(),by:SES.user,t});S.audit=S.audit.slice(0,200);};

/* routing — hash mirrors PMB paths */
let R={path:'delight',q:{}};
function parse(){const h=location.hash.replace(/^#\/?/,'');const [p,qs]=h.split('?');const q={};(qs||'').split('&').filter(Boolean).forEach(x=>{const [k,v]=x.split('=');q[decodeURIComponent(k)]=decodeURIComponent(v||'');});R={path:p||(role()==='wishes'?'delight/wishes':'delight'),q};}
function go(path,q){const qs=q?Object.entries(q).filter(([k,v])=>v!==''&&v!=null).map(([k,v])=>encodeURIComponent(k)+'='+encodeURIComponent(v)).join('&'):'';location.hash='#/'+path+(qs?'?'+qs:'');}
const setQ=(k,v)=>{const q=Object.assign({},R.q);q[k]=v;go(R.path,q);};

/* tab bar & menu (as live) */
const PAGES={}, PAGE_TITLE={'delight':'Overview','delight/ask':'Ask the book','delight/pre-offer':'Pre-offer','delight/referrals':'Referrals','delight/buyers':'Buyers','customers':'Customers','delight/contacts':'Contacts','delight/calls':'Delight calls','delight/whatsapp':'Delight WhatsApp','delight/email':'Delight email','delight/wishes':'Wishes'};
function barItems(){const base=['delight','delight/calls','delight/whatsapp','delight/email','delight/contacts','delight/buyers'];if(role()==='wishes')return ['delight/wishes','delight','delight/calls','delight/whatsapp','customers'];if(role()==='head')return ['delight','delight/wishes'].concat(base.slice(1));return base;}
function renderAside(){
  const cur=R.path.startsWith('customers')?'customers':R.path, items=barItems();
  let h=`<div class="tabbar"><button class="tb menu" id="menuBtn">☰ Menu <kbd>M</kbd></button>`+items.map(p=>`<a class="tb ${cur===p?'on':''} ${p==='delight/wishes'?'newp':''}" href="#/${p}">${PAGE_TITLE[p]}${p==='delight/wishes'?' '+P2:''}</a>`).join('');
  if(!items.includes(cur)&&PAGE_TITLE[cur]) h+=`<a class="tb tmp" href="#/${cur}">• ${PAGE_TITLE[cur]}</a>`;
  h+=`<button class="tb plus" title="Pin a page">+</button></div>`;
  const side=document.getElementById('aside'); side.innerHTML=h+(ASIDE[cur]?ASIDE[cur]():'');
  side.querySelector('#menuBtn').onclick=openMenu; side.querySelector('.plus').onclick=openMenu;
  if(ASIDE_WIRE[cur]) ASIDE_WIRE[cur](side);
}
const ASIDE={}, ASIDE_WIRE={};
function openMenu(){
  const its=[['delight','Overview',1],['delight/ask','Ask the book',0],['delight/pre-offer','Pre-offer',0],['delight/referrals','Referrals',0],['delight/buyers','Buyers',1],['customers','Customers',0],['delight/contacts','Contacts',1],['delight/calls','Delight calls',1],['delight/whatsapp','Delight WhatsApp',1],['delight/email','Delight email',1],['delight/wishes','Wishes',0,1]];
  const o=document.createElement('div');o.className='menu-ov';
  o.innerHTML=`<button class="close">Close <kbd>Esc</kbd></button><div class="tiny" style="letter-spacing:.14em;font-weight:700">⌘ MENU</div><h1>Where to, ${esc(staff(SES.user).split(' ')[0])}?</h1><div class="small" style="color:#9dc4b6">Everything you have in PMB, on one screen. Click once and you are there.</div>
  <div class="grp"><div class="n">01</div><h2>Delight</h2><div class="d">Buyers, referrals and the pre-offer</div>${its.map(([p,l,star,p2])=>`<div class="it" data-p="${p}"><span>${l}${p2?' '+P2:''}</span><span class="star">${star?'★':'☆'}</span></div>`).join('')}</div>`;
  document.body.appendChild(o); const close=()=>{o.remove();document.removeEventListener('keydown',k);};
  const k=e=>{if(e.key==='Escape')close();}; document.addEventListener('keydown',k);
  o.querySelector('.close').onclick=close; o.querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>{close();go(x.dataset.p);});
}
function header(eyebrow,title,sub,actions){return `<span class="eyebrow">${eyebrow}</span><div class="ph1"><h1>${title}</h1><div class="row">${actions||''}</div></div>${sub?`<div class="sub">${sub}</div>`:''}`;}
function render(){
  parse(); renderAside();
  const p=document.getElementById('avatar'); p.textContent=me().ini; document.getElementById('extTxt').textContent=me().ext;
  document.getElementById('fbN').textContent=S.feedback.length;
  const main=document.getElementById('main'); const key=R.path.startsWith('customers')?'customers':R.path;
  main.innerHTML=''; (PAGES[key]||PAGES.delight)(main); main.scrollTop=0;
  main.querySelectorAll('[data-go]').forEach(e=>e.addEventListener('click',()=>{const [p,qs]=e.dataset.go.split('?');const q={};(qs||'').split('&').filter(Boolean).forEach(x=>{const [a,b]=x.split('=');q[a]=decodeURIComponent(b||'');});go(p,q);}));
  main.querySelectorAll('[data-buyer]').forEach(e=>e.addEventListener('click',ev=>{if(ev.target.closest('button,a,input,select'))return;go('customers/'+e.dataset.buyer);}));
}

/* feedback (prototype review) */
function openFeedback(){
  const page=PAGE_TITLE[R.path.startsWith('customers')?'customers':R.path]||'General';
  const d=panel(`<div class="dk">Prototype review</div><h2>Feedback</h2><p class="small muted">Comments are saved in this browser. Export them to share with the team.</p>
  <label class="fl">Your name</label><input class="inp" name="who" value="${esc(lsGet('pmb_fb_who')||'')}">
  <label class="fl">Page</label><input class="inp" name="page" value="${esc(page)}">
  <label class="fl">Type</label>${seg('type',['Missing','Change','Comment','Question'],'Comment')}
  <label class="fl">Status</label>${seg('st',['Accepted','Needs Changes','Pending Confirmation'],'Pending Confirmation')}
  <label class="fl">Comment</label><textarea class="inp" name="c"></textarea>
  <div class="acts"><button class="btn pri" id="fbSave">Save</button></div>
  <h2 style="margin-top:20px">All feedback (${S.feedback.length})</h2><div class="row" style="margin:8px 0"><button class="btn sm" id="fbJ">Export JSON</button><button class="btn sm" id="fbC">Export CSV</button><label class="btn sm">Import JSON<input type="file" id="fbI" accept=".json" hidden></label></div>
  ${S.feedback.slice().reverse().map(f=>`<div class="spot"><div class="row between"><b class="small">${esc(f.who)} · ${esc(f.page)}</b><span class="tag ${f.status==='Accepted'?'':f.status==='Needs Changes'?'red':'amber'}">${esc(f.status)}</span></div><div class="small">${esc(f.comment)}</div><div class="tiny muted">${esc(f.type)} · ${fdt(f.at)}${f.fromV2?' · from v2':''}</div></div>`).join('')||'<div class="muted small">None yet.</div>'}`,'drawer wide');
  wireSeg(d);
  d.querySelector('#fbSave').onclick=()=>{const c=val(d,'c');if(!c){toast('Add a comment');return;}lsSet('pmb_fb_who',val(d,'who'));S.feedback.push({id:'FB'+Date.now().toString(36),at:nowStr(),who:val(d,'who')||'Anonymous',page:val(d,'page'),type:segVal(d,'type')||'Comment',status:segVal(d,'st')||'Pending Confirmation',comment:c,viewAs:me().label});save();toast('Feedback saved');openFeedback();document.getElementById('fbN').textContent=S.feedback.length;};
  d.querySelector('#fbJ').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({exported:nowStr(),feedback:S.feedback},null,2)],{type:'application/json'}));a.download='delight_feedback_'+iso(TODAY)+'.json';a.click();};
  d.querySelector('#fbC').onclick=()=>csvDl('delight_feedback_'+iso(TODAY)+'.csv',[['When','Who','Page','Type','Status','Comment','Viewed as']].concat(S.feedback.map(f=>[f.at,f.who,f.page,f.type,f.status,f.comment,f.viewAs||''])));
  d.querySelector('#fbI').onchange=e=>{const r=new FileReader();r.onload=()=>{try{const x=JSON.parse(r.result);let n=0;(x.feedback||x).forEach(f=>{if(!S.feedback.some(y=>y.id===f.id)){S.feedback.push(f);n++;}});save();toast(n+' imported');openFeedback();}catch(err){toast('Not a feedback export');}};r.readAsText(e.target.files[0]);};
}

function boot(){
  load();
  const sel=document.getElementById('asUser'); sel.innerHTML=PERSONAS.map(p=>`<option value="${p.id}" ${p.id===SES.user?'selected':''}>${esc(p.label)}</option>`).join('');
  sel.onchange=()=>{SES.user=sel.value;lsSet(LS_SES,JSON.stringify(SES));go(role()==='wishes'?'delight/wishes':'delight');render();toast('Viewing as '+esc(me().label));};
  const hl=document.getElementById('hlToggle'); hl.checked=document.body.classList.contains('hl'); hl.onchange=()=>{document.body.classList.toggle('hl',hl.checked);lsSet(LS_HL,hl.checked?'1':'0');};
  document.getElementById('resetBtn').onclick=()=>{if(confirm('Reset demo records to the sample data? Feedback is kept.')){const fb=S.feedback;S=seedData();S.feedback=fb;save();render();toast('Demo data reset');}};
  document.getElementById('fbBtn').onclick=openFeedback;
  document.getElementById('askAi').onclick=()=>go('delight/ask');
  document.getElementById('bell').onclick=()=>toast('No new notifications (demo).');
  const gs=document.getElementById('gsearch'); gs.onkeydown=e=>{if(e.key!=='Enter')return;const t=gs.value.trim().toLowerCase();const b=S.buyers.find(b=>(b.name+' '+b.bookings.map(k=>k.project+' '+k.flat).join(' ')+' '+b.phones.join(' ')).toLowerCase().includes(t));if(b){go('customers/'+b.id);gs.value='';}else toast('No match in the demo data');};
  document.addEventListener('keydown',e=>{if(e.key==='m'&&!e.target.closest('input,textarea,select')&&!document.querySelector('.menu-ov'))openMenu();});
  window.addEventListener('hashchange',render); render();
  if(lsGet('pmb_v3_notice')!=='1'){const m=modal(`<div class="dk">Internal prototype</div><h2>PMB Delight — Phase 2</h2><p>This copy of the live PMB Delight portal (as of 2 Dec 2026) shows how we would like it enhanced. Items marked <span class="p2">Phase 2</span> are proposed; everything else matches the live portal today.</p><ul class="small"><li>All buyers, flats, phone numbers and launches are <b>fictional</b>. Staff names match PMB.</li><li>Nothing is connected to PMB, MCube, Gallabox, Workhall or ERP, and nothing is sent.</li><li>Use <b>View as</b> to switch between a Delight member, Rekha (wishes) and the Delight Head.</li></ul><div class="acts"><button class="btn pri" id="ack">Open the prototype</button></div>`);m.querySelector('#ack').onclick=()=>{lsSet('pmb_v3_notice','1');closeOv();};}
}
