/* ===== Live PMB Delight screens (replicated as of 2 Dec 2026). Phase 2 hooks call into phase2.js. ===== */
const inMonth=s=>{const d=new Date(s.slice(0,10)+'T00:00:00');return d.getMonth()===TODAY.getMonth()&&d.getFullYear()===TODAY.getFullYear();};
const quiet=r=>!['Booked','Signed','Closed'].includes(r.stage)&&dd(r.lastContact)<=-14;
const metric=(v,l,goTo,cls,sub)=>`<a class="metric ${cls||''}" data-go="${goTo}"><div class="v ${+v===0?'zero':''}">${v}</div><div class="l">${l}</div><div class="s">${sub||'See them →'}</div></a>`;
const mine=b=>role()!=='member'||b.looked===SES.user||b.fmBy===SES.user;
const stageName=bk=>WH_STAGES[bk.stage];
const maskPh=p=>p.slice(0,6)+'•••••'+p.slice(-3);
const STAGE_RANK=s=>REF_STAGES.indexOf(s);

/* ---------- Overview ---------- */
PAGES['delight']=function(el){
  const B=S.buyers, ready=B.filter(b=>b.ask==='Ready to ask'), asked=S.asks.filter(a=>inMonth(a.at)), refM=S.refs.filter(r=>inMonth(r.captured));
  const visitAg=S.refs.filter(r=>STAGE_RANK(r.stage)>=3&&r.stage!=='Closed'&&inMonth(r.lastContact)).length, visitDone=S.visits.filter(v=>v.status==='Done'&&inMonth(v.date)).length, booked=S.refs.filter(r=>['Booked','Signed'].includes(r.stage)&&inMonth(r.lastContact)).length;
  const preBooked=S.launches.reduce((s,l)=>s+l.invites.filter(i=>i.status==='Booked').length,0);
  const fmPending=B.filter(b=>!b.fmBy&&b.bookings[0].stage>=1);
  const sp=S.ai.filter(a=>a.status==='New'&&a.kind==='referral').length;
  const dn=TODAY.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'});
  let h=header('Delight · Buyers, referrals, the pre-offer','Delight',dn);
  h+=`<div class="card"><div class="row"><input class="inp grow" id="ovAsk" placeholder="⌘  Ask about buyers, First Meets, referrals or visits..." style="border:0;background:#f6f6f2;height:42px"><button class="btn pri" id="ovAskB" style="height:44px;border-radius:12px;padding:0 20px">Ask</button></div>
    <div class="row" style="margin-top:10px">${ASK_SUGG.slice(0,3).map(q=>`<button class="pillbtn" data-q="${esc(q)}">${esc(q)}</button>`).join('')}${typeof p2AskSugg==='function'?p2AskSugg():''}</div></div>`;
  h+=`<div class="sec"><h2>This month</h2><span class="muted">${MON[TODAY.getMonth()]} ${TODAY.getFullYear()}</span></div><div class="grid g4">`+
    metric(ready.length,'Ready to ask, not asked','delight/buyers?ready=1')+metric(asked.length,'Buyers asked','delight/referrals?view=asks')+metric(refM.length,'Friends referred','delight/referrals')+metric(visitAg,'Visit agreed or signed','delight/referrals?reached=Visit agreed')+
    metric(visitDone,'Visits done','delight/referrals?view=visits')+metric(booked,'Booked or signed','delight/referrals?reached=Booked')+metric(S.refs.filter(quiet).length,'Gone quiet (14+ days)','delight/referrals?quiet=1')+metric(preBooked,'Pre-offer booked','delight/pre-offer')+`</div>`;
  const newRef=S.refs.filter(r=>r.stage==='Captured');
  h+=`<div class="tiny muted" style="margin-top:8px">First call to a new referral: ${newRef.length?`${newRef.length} waiting — ${esc(newRef[0].friend)} captured ${fd(newRef[0].captured)}`:'No new referral to call yet'} — the aim is within 2 hours.</div>`;
  if(typeof p2Overview==='function') h+=p2Overview();
  h+=`<div class="sec"><h2>Next up</h2></div>${sp?`<a class="pilltag" href="#/delight/referrals?view=spotted">${sp} · Referrals PMB spotted →</a>`:''}${typeof p2NextUp==='function'?p2NextUp():''}
   <div class="grid g2" style="margin-top:12px"><div class="card"><h3>First Meets pending · ${fmPending.length}</h3>${fmPending.slice(0,5).map(b=>`<div class="li" data-buyer="${b.id}"><div><div class="n">${esc(b.name)}</div><div class="m">${esc(staff(b.looked))}</div></div><div class="m">${esc(flat(b.bookings[0]))}</div></div>`).join('')||'<div class="muted small">None.</div>'}</div>
   <div class="card"><div class="row between"><h3>Ready to ask for a referral · ${ready.length}</h3><a class="link" href="#/delight/buyers?ready=1">See all →</a></div>${ready.slice(0,5).map(b=>`<div class="li" data-buyer="${b.id}"><div><div class="n">${esc(b.name)}</div><div class="m">${esc(staff(b.fmBy))}</div></div><div class="m">${esc(flat(b.bookings[0]))}</div></div>`).join('')}</div></div>`;
  const st=i=>B.filter(b=>b.bookings[0].stage>=i).length;
  h+=`<div class="sec"><h2>The Delight journey in Workhall</h2></div><div class="grid g6">${[['At booking','Active bookings',B.length,''],['Days after booking','First Meet',B.filter(b=>b.fmBy).length+' done',fmPending.length+' pending'],['Months in, or half paid','Referral ask',ready.length+' ready','not asked yet'],['Before handover','Joint inspection',st(7)+' done','0 pending'],['Keys','Handover',st(8)+' done','1 upcoming'],['After','NDC',Math.max(0,st(8)-3)+' done','0 in progress']].map(x=>`<div class="stage"><div class="k">${x[0]}</div><div class="t">${x[1]}</div><div class="v">${x[2]}</div><div class="s">${x[3]}</div></div>`).join('')}</div>`;
  const byM={}; fmPending.forEach(b=>byM[b.looked]=(byM[b.looked]||0)+1); const mx=Math.max(1,...Object.values(byM));
  h+=`<div class="card" style="margin-top:12px"><h3>First Meets pending, by Delight member</h3>${Object.entries(byM).sort((a,b)=>b[1]-a[1]).map(([m,c])=>`<div class="hbar"><span>${esc(staff(m))}</span><div class="t"><i style="width:${c/mx*100}%"></i></div><b>${c}</b></div>`).join('')||'<div class="muted small">None.</div>'}</div>`;
  const fun=['Captured','Contacted','Solid lead','Visit agreed','Booked'], mxR=Math.max(1,S.refs.length);
  h+=`<div class="grid g2" style="margin-top:12px"><div class="card"><h2>Referrals: from a friend to a booking</h2>${fun.map(s=>{const c=S.refs.filter(r=>STAGE_RANK(r.stage)>=STAGE_RANK(s)&&r.stage!=='Closed').length;return `<div class="hbar" style="grid-template-columns:150px 1fr 30px"><span>${s==='Captured'?'Referred':s==='Booked'?'Booked or signed':s==='Visit agreed'?'Visit agreed or signed':s}</span><div class="t"><i style="width:${c/mxR*100}%"></i></div><b>${c}</b></div>`;}).join('')}</div>
   <div class="card"><h2>Who refers: why they bought</h2><table class="tbl" style="border:0;margin-top:8px"><tr><th>Bought</th><th>Asked</th><th>Successes</th><th>Rate</th></tr>${['To live in','To invest','Both','Not recorded'].map(w=>{const ids=B.filter(b=>(b.why||'Not recorded')===w).map(b=>b.id);const a=S.asks.filter(k=>ids.includes(k.buyer)).length;const s=S.refs.filter(r=>ids.includes(r.referredBy)&&STAGE_RANK(r.stage)>=3&&r.stage!=='Closed').length;return `<tr><td>${w}</td><td>${a}</td><td>${s}</td><td>${a?Math.round(s/a*100)+'%':'—'}</td></tr>`;}).join('')}</table><div class="tiny muted" style="margin-top:6px">A success starts when a visit is agreed. “Why they bought” is recorded on the buyer, in Buyers.</div></div></div>`;
  el.innerHTML=`<div class="wrap">${h}</div>`;
  el.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>go('delight/ask',{q:b.dataset.q}));
  el.querySelector('#ovAskB').onclick=()=>go('delight/ask',{q:el.querySelector('#ovAsk').value});
  if(typeof p2WireOverview==='function') p2WireOverview(el);
};

/* ---------- Ask the book (live; answers from demo data) ---------- */
const ASK_SUGG=['How many buyers are ready to ask this month?','Which referrals have gone quiet?','How many friends were referred this month and how many agreed to visit?','Who has the most First Meets pending?','What is due today?'];
function answer(q){q=q.toLowerCase();const B=S.buyers;
  if(/ready to ask/.test(q)){const r=B.filter(b=>b.ask==='Ready to ask');return [`${r.length} buyers are ready to ask and have not been asked.`,[['Buyer','Flat','First Meet by']].concat(r.slice(0,10).map(b=>[b.name,flat(b.bookings[0]),staff(b.fmBy)]))];}
  if(/quiet/.test(q)){const r=S.refs.filter(quiet);return [`${r.length} referral(s) have had no contact for 14+ days.`,[['Friend','Referred by','Last contact']].concat(r.map(x=>[x.friend,buyer(x.referredBy).name,fd(x.lastContact)]))];}
  if(/referred this month|agreed to visit/.test(q)){const r=S.refs.filter(x=>inMonth(x.captured));return [`${r.length} friend(s) referred this month; ${r.filter(x=>STAGE_RANK(x.stage)>=3).length} agreed to visit.`,null];}
  if(/first meets? pending/.test(q)){const p=B.filter(b=>!b.fmBy&&b.bookings[0].stage>=1);return [`${p.length} First Meets pending.`,[['Delight member','Pending']].concat(MEMBERS.map(m=>[staff(m),p.filter(b=>b.looked===m).length]).filter(x=>x[1]))];}
  if(/due today/.test(q)){const r=S.refs.filter(x=>x.followOn&&dd(x.followOn)===0);const w=(S.wishes||[]).filter(x=>dd(x.date)===0);return [`${r.length} referral follow-up(s) and ${w.length} wish(es) are due today.`,[['Item','Who']].concat(r.map(x=>['Follow up '+x.friend,staff(x.member)])).concat(w.map(x=>[x.occ+' — '+buyer(x.buyer).name,'Rekha']))];}
  if(typeof p2Answer==='function'){const a=p2Answer(q);if(a) return a;}
  return ['I can answer questions about buyers, First Meets, referrals, visits, the pre-offer'+(typeof p2Answer==='function'?', wishes, profiles and launch matches':'')+'. Try one of the suggestions.',null];}
PAGES['delight/ask']=function(el){
  const q=R.q.q||''; let h=`<span class="eyebrow">Read-only · Delight</span><div class="ph1"><h1>Ask the book</h1></div><div class="sub">Ask in plain words. PMB looks it up in its own numbers and answers with the table behind it — every figure checked.</div><div class="tiny muted">50 questions left today</div>`;
  h+=`<div class="card" style="margin-top:12px"><div class="row"><input class="inp grow" id="aq" value="${esc(q)}" placeholder="Your question"><button class="btn pri" id="ab">Ask</button></div><div class="row" style="margin-top:10px">${ASK_SUGG.map(s=>`<button class="pillbtn" data-q="${esc(s)}">${esc(s)}</button>`).join('')}${typeof p2AskSugg==='function'?p2AskSugg():''}</div></div>`;
  if(q){const [t,tbl]=answer(q);h+=`<div class="card" style="margin-top:12px"><div class="dk">You asked</div><div style="margin:4px 0 10px">${esc(q)}</div><div class="dk">PMB</div><p style="margin:4px 0 10px">${esc(t)}</p>${tbl?`<table class="tbl">${tbl.map((r,i)=>`<tr>${r.map(c=>i?`<td>${esc(c)}</td>`:`<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table>`:''}</div>`;}
  h+=`<div class="tiny muted" style="margin-top:12px">Answers only from PMB data your role can see · phone numbers and emails stay masked · it reports, it never changes a record.</div>`;
  el.innerHTML=`<div class="wrap">${h}</div>`;
  el.querySelector('#ab').onclick=()=>go('delight/ask',{q:el.querySelector('#aq').value}); el.querySelector('#aq').onkeydown=e=>{if(e.key==='Enter')el.querySelector('#ab').click();};
  el.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>go('delight/ask',{q:b.dataset.q}));
};

/* ---------- Pre-offer ---------- */
PAGES['delight/pre-offer']=function(el){
  const L=S.launches.find(l=>l.id===R.q.launch);
  let h=header('Delight · Before the launch','Pre-offer','Each launch, its offer, and who has been invited — employees first, then buyers.','<button class="btn pri" id="addL">Add a launch</button>');
  if(!L){
    h+=S.launches.length?S.launches.map(l=>{const c=s=>l.invites.filter(i=>i.status===s).length;return `<div class="card" style="cursor:pointer" data-go="delight/pre-offer?launch=${l.id}"><div class="row between"><h2>${esc(l.project)} <span class="tag grey">fictional</span></h2><span class="muted small">launches ${fd(l.date)}</span></div><div class="small muted">${esc(l.loc)} · ${l.configs.join(' / ')}${l.offer?' · '+esc(l.offer):''}</div><div class="row small" style="margin-top:8px"><span>Employees' window ${fd(l.emp[0])} – ${fd(l.emp[1])}</span>·<span>Buyers' window ${fd(l.buy[0])} – ${fd(l.buy[1])}</span></div><div class="row" style="margin-top:8px"><span class="tag">${l.invites.length} invited</span><span class="tag blue">${c('Interested')} interested</span><span class="tag purple">${c('Visited')} visited</span><span class="tag solid">${c('Booked')} booked</span></div></div>`;}).join(''):`<div class="card empty"><h2>No launches yet</h2><p>Add a launch with its offer and its two windows, then invite employees and buyers — this screen shows who is interested, who visited and who booked.</p></div>`;
  } else {
    h+=`<div class="row" style="margin-bottom:10px"><a class="link" href="#/delight/pre-offer">← All launches</a></div><div class="card"><div class="row between"><h2>${esc(L.project)} <span class="tag grey">fictional</span></h2><span class="muted small">launches ${fd(L.date)}</span></div><div class="small muted">${esc(L.loc)} · ${L.configs.join(' / ')} · ${money(L.min).replace('Rs ','₹')}–${money(L.max).replace('Rs ','₹')} · ${L.amen.join(', ')}</div><div class="small" style="margin-top:6px">${esc(L.offer||'No offer yet')} · Employees ${fd(L.emp[0])}–${fd(L.emp[1])} · Buyers ${fd(L.buy[0])}–${fd(L.buy[1])}</div></div>`;
    h+=`<div class="sec"><h2>Buyers invited · ${L.invites.length}</h2></div>`+(L.invites.length?`<table class="tbl"><tr><th>Buyer</th><th>Flat</th><th>Invited by</th><th>Status</th><th></th></tr>${L.invites.map(i=>{const b=buyer(i.buyer);return `<tr><td><b class="link" data-buyer="${b.id}">${esc(b.name)}</b></td><td>${esc(flat(b.bookings[0]))}</td><td>${esc(staff(i.by))} · ${fd(i.at)}</td><td><select class="inp" style="width:auto" data-inv="${b.id}">${opts(['Invited','Interested','Visited','Booked','Not interested'],i.status)}</select></td><td class="tiny muted">${esc(i.why||'')}</td></tr>`;}).join('')}</table>`:'<div class="card muted small">Nobody invited yet.</div>');
    if(typeof p2Launch==='function') h+=p2Launch(L);
  }
  el.innerHTML=`<div class="wrap">${h}</div>`;
  el.querySelector('#addL').onclick=()=>{const m=modal(`<div class="dk">Pre-offer</div><h2>Add a launch</h2><div class="muted small">Its offer and the two windows — employees first, then buyers</div><label class="fl">Project</label><input class="inp" name="p"><label class="fl">Launch date</label><input class="inp" type="date" name="d"><label class="fl">The offer — optional</label><input class="inp" name="o"><label class="fl">Employees' window</label><div class="row"><input class="inp grow" type="date" name="e1"><input class="inp grow" type="date" name="e2"></div><label class="fl">Buyers' window</label><div class="row"><input class="inp grow" type="date" name="b1"><input class="inp grow" type="date" name="b2"></div><div class="acts"><button class="btn" data-x>Cancel</button><button class="btn pri" id="ok">Add launch</button></div>`);
    m.querySelector('#ok').onclick=()=>{if(!val(m,'p')){toast('Project is required');return;}S.launches.push({id:'L'+(S.launches.length+1),project:val(m,'p'),loc:'',keys:[val(m,'p').toLowerCase()],configs:[],min:0,max:9e9,amen:[],date:val(m,'d')||D(14),offer:val(m,'o'),emp:[val(m,'e1')||D(7),val(m,'e2')||D(10)],buy:[val(m,'b1')||D(11),val(m,'b2')||D(20)],invites:[]});save();closeOv();render();toast('Launch added');};};
  el.querySelectorAll('[data-inv]').forEach(s=>s.onchange=()=>{L.invites.find(i=>i.buyer===s.dataset.inv).status=s.value;save();toast('Updated');});
  if(L&&typeof p2WireLaunch==='function') p2WireLaunch(el,L);
};

/* ---------- Referrals ---------- */
PAGES['delight/referrals']=function(el){
  const v=R.q.view||'referrals', sp=S.ai.filter(a=>a.status==='New').length;
  let h=header('Delight · Friends of buyers','Referrals','Every friend a buyer refers, from the first call to the booking — in one place.','<button class="btn pri" id="addR">Add a referral</button><button class="btn" id="logA">Log an ask</button>');
  h+=`<div class="tabs">${[['referrals','Referrals'],['visits','Site visits'],['asks','Asks'],['spotted','Spotted by PMB']].map(([k,l])=>`<a class="${v===k?'on':''}" data-go="delight/referrals?view=${k}">${l}${k==='spotted'&&sp?`<span class="n">${sp}</span>`:''}</a>`).join('')}</div>`;
  if(v==='referrals'){
    const f=R.q.reached||'', pr=R.q.program||''; let L=S.refs.slice().sort((a,b)=>b.captured.localeCompare(a.captured));
    if(R.q.quiet) L=L.filter(quiet); else if(f) L=L.filter(r=>r.stage===f||(f==='Booked'&&r.stage==='Signed')); if(pr) L=L.filter(r=>r.program===pr);
    h+=`<div class="muted small">Every friend a buyer referred — the newest first. A row opens the friend: move them on, agree a visit, see the history.</div><div class="row" style="margin:10px 0">${['All'].concat(REF_STAGES,['Gone quiet']).map(s=>`<button class="pillbtn ${(s==='All'&&!f&&!R.q.quiet)||(s===f)||(s==='Gone quiet'&&R.q.quiet)?'on':''}" data-f="${s}">${s}</button>`).join('')}<select class="inp" style="width:auto" id="prog">${opts(PROGRAMS,pr,'Every program')}</select></div>`;
    h+=L.length?`<table class="tbl"><tr><th>Friend</th><th>Referred by</th><th>Program</th><th>Stage</th><th>Follow up on</th><th>With</th></tr>${L.map(r=>{const b=buyer(r.referredBy);return `<tr class="click" data-ref="${r.id}"><td><b>${esc(r.friend)}</b><div class="tiny muted">${esc(r.looking||'')}${r.source==='Wish call'?' · '+P2+' from a wish':''}${r.source==='Spotted by PMB'?' · spotted by PMB':''}</div></td><td>${esc(b.name)}<div class="tiny muted">${esc(r.relation||'')}</div></td><td>${esc(r.program)}</td><td><span class="tag ${r.stage==='Booked'||r.stage==='Signed'?'solid':r.stage==='Closed'?'grey':'blue'}">${r.stage}</span>${quiet(r)?' <span class="tag red">gone quiet</span>':''}</td><td>${r.followOn?fd(r.followOn):'—'}</td><td>${esc(staff(r.member))}</td></tr>`;}).join('')}</table>`:`<div class="card empty"><h2>No referrals yet</h2><p>When a buyer names a friend who is looking for a home, add them here — PMB keeps the follow-up, the visit and the booking in one line.</p></div>`;
  }
  if(v==='visits'){const f=R.q.status||'';const L=S.visits.filter(x=>!f||x.status===f);h+=`<div class="muted small">Visits the referred friends agreed to. Mark each one done or missed after its time.</div><div class="row" style="margin:10px 0">${['All','Agreed','Done','Missed'].map(s=>`<button class="pillbtn ${(s==='All'&&!f)||s===f?'on':''}" data-vs="${s}">${s}</button>`).join('')}</div>`+(L.length?`<table class="tbl"><tr><th>Friend</th><th>When</th><th>Status</th><th></th></tr>${L.map(x=>{const r=S.refs.find(y=>y.id===x.ref);return `<tr><td>${esc(r.friend)}<div class="tiny muted">referred by ${esc(buyer(r.referredBy).name)}</div></td><td>${fdt(x.date)}</td><td><span class="tag ${x.status==='Done'?'':'blue'}">${x.status}</span></td><td>${x.status==='Agreed'?`<button class="btn sm" data-vd="${x.id}">Done</button> <button class="btn sm" data-vm="${x.id}">Missed</button>`:''}</td></tr>`;}).join('')}</table>`:`<div class="card empty"><h2>No site visits yet</h2><p>When a referred friend agrees to see a site, agree the visit from their line in Referrals — it shows here with its day and time.</p></div>`);}
  if(v==='asks'){const f=R.q.said||'';const L=S.asks.filter(a=>!f||a.said===f).sort((a,b)=>b.at.localeCompare(a.at));h+=`<div class="muted small">Each time a buyer was asked for referrals, and what they said.</div><div class="row" style="margin:10px 0">${['All','Shared names','Ask later','Declined','Not eligible'].map(s=>`<button class="pillbtn ${(s==='All'&&!f)||s===f?'on':''}" data-said="${s}">${s}</button>`).join('')}</div>`+(L.length?`<table class="tbl"><tr><th>Buyer</th><th>When in their journey</th><th>How</th><th>What they said</th><th>By</th></tr>${L.map(a=>`<tr><td><b class="link" data-buyer="${a.buyer}">${esc(buyer(a.buyer).name)}</b></td><td>${esc(a.moment)}${a.moment==='Anniversary'||a.moment==='Birthday'?' '+P2:''}</td><td>${esc(a.how)}</td><td>${esc(a.said)}${a.again?`<div class="tiny muted">ask again ${fd(a.again)}</div>`:''}</td><td>${esc(staff(a.by))} · ${fd(a.at)}</td></tr>`).join('')}</table>`:`<div class="card empty"><h2>Nobody has been asked yet</h2></div>`);}
  if(v==='spotted') h+=spottedTab();
  el.innerHTML=`<div class="wrap">${h}</div>`;
  el.querySelector('#addR').onclick=()=>openAddReferral(); el.querySelector('#logA').onclick=()=>openLogAsk();
  el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>go('delight/referrals',b.dataset.f==='All'?{}:b.dataset.f==='Gone quiet'?{quiet:1}:{reached:b.dataset.f}));
  const pg=el.querySelector('#prog'); if(pg) pg.onchange=()=>setQ('program',pg.value);
  el.querySelectorAll('[data-vs]').forEach(b=>b.onclick=()=>go('delight/referrals',{view:'visits',status:b.dataset.vs==='All'?'':b.dataset.vs}));
  el.querySelectorAll('[data-said]').forEach(b=>b.onclick=()=>go('delight/referrals',{view:'asks',said:b.dataset.said==='All'?'':b.dataset.said}));
  el.querySelectorAll('[data-vd],[data-vm]').forEach(b=>b.onclick=()=>{const x=S.visits.find(y=>y.id===(b.dataset.vd||b.dataset.vm));x.status=b.dataset.vd?'Done':'Missed';const r=S.refs.find(y=>y.id===x.ref);if(x.status==='Done'){r.stage='Visit done';r.lastContact=iso(TODAY);}save();render();});
  el.querySelectorAll('[data-ref]').forEach(r=>r.onclick=()=>openReferral(S.refs.find(x=>x.id===r.dataset.ref)));
  wireSpotted(el);
};
const kindGroup=a=>({corporate:'referral',concern:'satisfaction',preference:'satisfaction'}[a.kind]||a.kind);
function spottedTab(){
  const kinds=typeof P2_KINDS!=='undefined'?P2_KINDS:{referral:'Referrals'}; const k=R.q.kind||'referral';
  const L=S.ai.filter(a=>a.status==='New'&&(k==='all'||kindGroup(a)===k));
  let h=`<div class="muted small">${k==='referral'?'A buyer mentioned a friend in a message to their RM. Add the friend as a referral, or say why it is not one.':'PMB read what the buyer said on calls, WhatsApp and email — including older conversations — and suggests what to record. Accept or dismiss each one.'}</div>`;
  if(typeof P2_KINDS!=='undefined') h+=`<div class="row p2box" style="margin:10px 0;padding:4px">${Object.entries(kinds).map(([kk,l])=>`<button class="pillbtn ${k===kk?'on':''}" data-kind="${kk}">${l} ${S.ai.filter(a=>a.status==='New'&&(kk==='all'||kindGroup(a)===kk)).length}</button>`).join('')} ${P2}</div>`;
  return h+(L.map(spotCard).join('')||'<div class="card empty"><h2>Nothing spotted</h2><p>New mentions appear here as PMB reads messages.</p></div>');
}
function spotCard(a){const b=buyer(a.buyer),chn={call:'CALL',callqc:'CALL · CALLQC',wa:'WHATSAPP',email:'EMAIL'}[a.ch];
  const p2=a.kind!=='referral';
  return `<div class="spot ${p2?'p2box':''}"><div class="row between"><span class="k">SPOTTED BY PMB · ${chn}${a.hist?' · from history':''} ${p2?P2:''}</span><span class="tiny muted">${fdt(a.at)} · ${esc(a.ref)}</span></div><div style="margin-top:6px"><b class="link" data-buyer="${b.id}">${esc(b.name)}</b> ${a.kind==='referral'?'mentioned someone':a.kind==='concern'?'raised a concern':a.kind==='future'?'talked about buying again':a.kind==='satisfaction'?'shared feedback':a.kind==='preference'?'set a preference':a.kind==='corporate'?'mentioned colleagues':'mentioned a requirement'}</div><div class="quote">${esc(a.quote)}</div><div class="small"><b>${esc(a.value)}</b>${a.field?` <span class="tiny muted">→ would update “${esc((typeof PF_LABEL!=='undefined'&&PF_LABEL[a.field])||a.field)}”</span>`:''} <span class="tiny muted">· confidence ${a.conf}%</span></div><div class="row" style="margin-top:8px;justify-content:flex-end"><button class="btn sm" data-dis="${a.id}">Dismiss</button><button class="btn sm pri" data-acc="${a.id}">Accept →</button></div></div>`;}
function wireSpotted(el){
  el.querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>go('delight/referrals',{view:'spotted',kind:b.dataset.kind}));
  el.querySelectorAll('[data-dis]').forEach(b=>b.onclick=e=>{e.stopPropagation();const a=S.ai.find(x=>x.id===b.dataset.dis);const why=prompt('Why is this not right? (not a referral / wrong buyer / outdated / other)','Not relevant');if(why===null)return;a.status='Dismissed';a.why=why;a.by2=SES.user;save();toast('Dismissed');render();});
  el.querySelectorAll('[data-acc]').forEach(b=>b.onclick=e=>{e.stopPropagation();const a=S.ai.find(x=>x.id===b.dataset.acc);if(a.kind==='referral'||a.kind==='corporate'){openAddReferral({buyer:a.buyer,note:a.value,source:'Spotted by PMB',spot:a.id});return;}if(typeof p2Accept==='function'){p2Accept(a);render();}});
}
function openAddReferral(pre){pre=pre||{};
  const d=panel(`<div class="dk">Referrals</div><h2>Add a referral</h2><div class="muted small">A friend or relative a buyer told you about</div>
   <label class="fl">The friend's name</label><input class="inp" name="n"><label class="fl">Their phone number</label><input class="inp" name="ph">
   <label class="fl">Program</label><select class="inp" name="pg">${opts(PROGRAMS,'','Pick a program…')}</select>
   <label class="fl">Referred by — the buyer who told you (optional)</label><select class="inp" name="by">${opts(S.buyers.map(b=>({v:b.id,l:b.name+' — '+flat(b.bookings[0])})),pre.buyer||'','—')}</select>
   <label class="fl">How they know the buyer — optional</label><input class="inp" name="rel" placeholder="Friend, relative, colleague…">
   <label class="fl">Follow up on — optional</label><input class="inp" type="date" name="fo">
   <label class="fl">What they are looking for — optional</label><input class="inp" name="lf" value="${esc(pre.note||'')}">
   <label class="fl">A note — optional</label><input class="inp" name="nt">
   <label class="row small" style="margin-top:10px"><input type="checkbox" name="ok"> They agreed to be contacted</label>
   <div class="acts"><button class="btn" data-x>Cancel</button><button class="btn pri" id="ok">Add referral</button></div>`);
  d.querySelector('#ok').onclick=()=>{if(!val(d,'n')||!val(d,'pg')){toast('Name and program are needed');return;}
    const r={id:'R'+String(S.refs.length+1).padStart(2,'0'),friend:val(d,'n'),phone:val(d,'ph'),program:val(d,'pg'),referredBy:val(d,'by')||pre.buyer,relation:val(d,'rel'),stage:'Captured',captured:iso(TODAY),member:SES.user==='head'||SES.user==='rekha'?(buyer(val(d,'by')||pre.buyer)||{}).looked||'afthab':SES.user,looking:val(d,'lf'),consent:val(d,'ok'),source:pre.source||'Referral ask',lastContact:iso(TODAY),followOn:val(d,'fo')||D(0),note:val(d,'nt'),history:[{at:nowStr(),by:SES.user,text:'Referral added'+(pre.source?' from '+pre.source:'')}]};
    S.refs.unshift(r); if(pre.spot){const a=S.ai.find(x=>x.id===pre.spot);a.status='Accepted';a.by2=SES.user;} save();closeOv();toast('Referral added — first call within 2 hours');render();};
}
function openLogAsk(pre){pre=pre||{};
  const d=panel(`<div class="dk">Referrals</div><h2>Log an ask</h2><div class="muted small">You asked a buyer whether they know someone looking for a home</div>
   <label class="fl">The buyer you asked</label><select class="inp" name="b">${opts(S.buyers.map(b=>({v:b.id,l:b.name})),pre.buyer||'','Pick a buyer…')}</select>
   <label class="fl">When in their journey</label><select class="inp" name="m">${opts(['Ready to ask','Handover','Anniversary','Birthday','Feedback','New launch'],pre.moment||'','Pick the moment…')}</select>${typeof P2_KINDS!=='undefined'?`<div class="tiny muted">${P2} “Birthday” added for Rekha's wish calls.</div>`:''}
   <label class="fl">How you asked</label><select class="inp" name="h">${opts(['Call','WhatsApp','Email','Meeting'],pre.how||'','Pick one…')}</select>
   <label class="fl">What they said</label><select class="inp" name="s">${opts(['Shared names','Ask later','Declined','Not eligible'],'','Pick one…')}</select>
   <label class="fl">Ask again on — optional</label><input class="inp" type="date" name="ag"><label class="fl">A note — optional</label><input class="inp" name="nt">
   <div class="acts"><button class="btn" data-x>Cancel</button><button class="btn pri" id="ok">Log ask</button></div>`);
  d.querySelector('#ok').onclick=()=>{if(!val(d,'b')||!val(d,'m')||!val(d,'h')||!val(d,'s')){toast('Pick the buyer, moment, how and what they said');return;}
    S.asks.push({id:'K'+(S.asks.length+1),buyer:val(d,'b'),moment:val(d,'m'),how:val(d,'h'),said:val(d,'s'),at:nowStr(),by:SES.user,note:val(d,'nt'),again:val(d,'ag')||null});const b=buyer(val(d,'b'));if(b.ask==='Ready to ask')b.ask='Asked';save();closeOv();toast('Ask logged');
    if(val(d,'s')==='Shared names') openAddReferral({buyer:b.id}); else render();};
}
function openReferral(r){const b=buyer(r.referredBy);
  const d=panel(`<div class="dk">Referral</div><h2>${esc(r.friend)}</h2><div class="muted small">${esc(r.phone)} · ${esc(r.program)} · referred by <a href="#/customers/${b.id}">${esc(b.name)}</a> (${esc(r.relation||'—')})</div>
   <div class="kv" style="margin-top:12px"><div><div class="k">Stage</div><div class="v">${r.stage}</div></div><div><div class="k">With</div><div class="v">${esc(staff(r.member))}</div></div><div><div class="k">Looking for</div><div class="v">${esc(r.looking||'—')}</div></div><div><div class="k">Consent</div><div class="v">${r.consent?'Agreed to be contacted':'Not yet'}</div></div><div><div class="k">Last contact</div><div class="v">${fd(r.lastContact)}${quiet(r)?' · gone quiet':''}</div></div><div><div class="k">Source</div><div class="v">${esc(r.source||'—')}</div></div></div>
   <label class="fl">Move them on</label><select class="inp" name="st">${opts(REF_STAGES,r.stage)}</select>
   <label class="fl">Follow up on</label><input class="inp" type="date" name="fo" value="${r.followOn||''}"><label class="fl">What happened</label><input class="inp" name="nt" placeholder="Called, agreed a visit, …">
   <label class="fl">Agree a site visit — optional</label><input class="inp" type="datetime-local" name="vd">
   <div class="acts"><button class="btn pri" id="ok">Save</button></div>
   <h3 style="margin-top:16px">History</h3>${r.history.map(x=>`<div class="small"><span class="muted">${fdt(x.at)} · ${esc(staff(x.by))}</span> — ${esc(x.text)}</div>`).join('')}`);
  d.querySelector('#ok').onclick=()=>{const st=val(d,'st');const t=[];if(st!==r.stage)t.push(r.stage+' → '+st);r.stage=st;r.followOn=val(d,'fo')||null;if(val(d,'nt')){t.push(val(d,'nt'));}r.lastContact=iso(TODAY);
    if(val(d,'vd')){S.visits.push({id:'V'+(S.visits.length+1),ref:r.id,date:val(d,'vd').slice(0,16),status:'Agreed'});if(STAGE_RANK(r.stage)<3)r.stage='Visit agreed';t.push('Visit agreed '+fdt(val(d,'vd')));}
    r.history.push({at:nowStr(),by:SES.user,text:t.join(' · ')||'Updated'});save();closeOv();toast('Saved');render();};
}

/* ---------- Buyers ---------- */
PAGES['delight/buyers']=function(el){
  const q=R.q; let L=S.buyers.slice();
  if(q.ready) L=L.filter(b=>b.ask==='Ready to ask'); if(q.paying) L=L.filter(b=>b.ask==='Still paying'); if(q.nri) L=L.filter(b=>b.livesIn!=='INDIA'); if(q.fm) L=L.filter(b=>b.fmBy===q.fm);
  if(q.gaps&&typeof p2Completeness==='function') L=L.filter(b=>p2Completeness(b)<50);
  if(q.t){const t=q.t.toLowerCase();L=L.filter(b=>(b.name+' '+b.bookings.map(flat).join(' ')).toLowerCase().includes(t));}
  L.sort((a,b)=>b.bookings[0].paid-a.bookings[0].paid);
  let h=header('Delight · From booking onward','Buyers','Every buyer — where they are in Workhall, their First Meet, and where they stand on the referral ask.');
  h+=`<div class="row" style="margin-bottom:8px"><input class="inp" style="width:220px" id="bq" placeholder="Search name, project or flat…" value="${esc(q.t||'')}">${[['ready','Ready to ask'],['paying','Still paying'],['nri','NRI']].map(([k,l])=>`<button class="pillbtn ${q[k]?'on':''}" data-tg="${k}">${l}</button>`).join('')}<select class="inp" style="width:auto" id="fm">${opts(MEMBERS.map(m=>({v:m,l:'First Meet by '+STAFF[m]})),q.fm||'','First Meet by anyone')}</select>${typeof p2Completeness==='function'?`<button class="pillbtn p2box ${q.gaps?'on':''}" data-tg="gaps">Profile gaps ${P2}</button>`:''}</div>
   <div class="tiny muted">Ready to ask = First Meet done in Workhall, enough time or payment since (Admin's rule), and never asked.</div><div class="small" style="margin:10px 0">${L.length} buyers</div>`;
  h+=`<table class="tbl"><tr><th>Buyer</th><th>Project · flat</th><th>Workhall stage</th><th>Paid</th><th>First Meet by</th><th>With Delight</th><th>Referral ask</th><th>Referred</th>${typeof p2Completeness==='function'?'<th>Profile '+P2+'</th>':''}</tr>${L.map(b=>{const k=b.bookings[0],refd=S.refs.filter(r=>r.referredBy===b.id).length;return `<tr class="click" data-open="${b.id}"><td><b>${esc(b.name)}</b>${b.bookings.length>1?` <span class="tag">${b.bookings.length} bookings</span>`:''}</td><td>${esc(k.project)} · ${esc(k.flat)}</td><td>${stageName(k)}</td><td><b>${k.paid}%</b><div class="tiny muted">${k.fund}</div></td><td>${esc(staff(b.fmBy))}</td><td>${b.fmBy?'<span class="tag">✓ First Meet</span>':'<span class="tag amber">First Meet pending</span>'}</td><td>${b.ask==='Ready to ask'?'<span class="tag amber">Ready to ask</span>':esc(b.ask)}</td><td>${refd||'—'}</td>${typeof p2Completeness==='function'?`<td><span class="bar2"><i style="width:${p2Completeness(b)}%"></i></span> <span class="tiny">${p2Completeness(b)}%</span></td>`:''}</tr>`;}).join('')}</table>`;
  el.innerHTML=`<div class="wrap">${h}</div>`;
  el.querySelector('#bq').onkeydown=e=>{if(e.key==='Enter')setQ('t',e.target.value);};
  el.querySelectorAll('[data-tg]').forEach(b=>b.onclick=()=>setQ(b.dataset.tg,q[b.dataset.tg]?'':'1'));
  el.querySelector('#fm').onchange=e=>setQ('fm',e.target.value);
  el.querySelectorAll('[data-open]').forEach(r=>r.onclick=()=>openBuyer(buyer(r.dataset.open)));
  if(q.open) openBuyer(buyer(q.open));
};
function openBuyer(b){const k=b.bookings[0];
  const d=panel(`<div class="dk">Buyer</div><h2>${esc(b.name)}</h2><div class="muted small">${esc(k.project)} · ${esc(k.flat)} · ${stageName(k)}</div>
   <div class="kv" style="margin-top:12px"><div><div class="k">Paid</div><div class="v">${k.paid}% <span class="muted tiny">${k.fund}</span></div></div><div><div class="k">First Meet by</div><div class="v">${esc(staff(b.fmBy))}</div></div><div><div class="k">With Delight</div><div class="v">${b.fmBy?'✓ First Meet':'First Meet pending'}</div></div><div><div class="k">Referral ask</div><div class="v">${b.ask==='Ready to ask'?'<span class="tag amber">Ready to ask</span>':esc(b.ask)} <a class="link" id="la">Log an ask →</a></div></div></div>
   <div style="margin:12px 0"><a class="link" href="#/customers/${b.id}">Open ${esc(b.name)}'s page →</a> <span class="tiny muted">· calls, WhatsApp and email with this buyer</span></div>
   <h2 style="font-size:18px">From the First Meet</h2><div class="muted small">${b.why?'':'Nothing recorded yet. '}Fill in what the buyer told you — it helps decide how and when to ask for a referral.</div>
   <label class="fl">Why they bought</label>${seg('why',['To live in','To invest','Both'],b.why)}
   <label class="fl">Household</label><input class="inp" name="hh" value="${esc(b.household)}" placeholder="e.g. couple, two school-going children">
   <label class="fl">Occupation</label><input class="inp" name="oc" value="${esc(b.occupation)}" placeholder="e.g. IT, family business">
   <label class="row small" style="margin-top:10px"><input type="checkbox" name="hp" ${b.happy?'checked':''}> Happy to be asked for referrals</label><div class="tiny muted">Tick only if the buyer said so.</div>
   <label class="fl">Note</label><textarea class="inp" name="nt" placeholder="Anything worth remembering from the meet">${esc(b.fmNote)}</textarea>
   <div class="acts"><button class="btn pri" id="sv">Save</button></div>${typeof p2BuyerPanel==='function'?p2BuyerPanel(b):''}`);
  wireSeg(d);
  d.querySelector('#la').onclick=()=>openLogAsk({buyer:b.id});
  d.querySelector('#sv').onclick=()=>{b.why=segVal(d,'why');b.household=val(d,'hh');b.occupation=val(d,'oc');b.happy=val(d,'hp');b.fmNote=val(d,'nt');
    if(typeof p2SyncFirstMeet==='function') p2SyncFirstMeet(b); save();toast('Saved');closeOv();render();};
  if(typeof p2WireBuyerPanel==='function') p2WireBuyerPanel(d,b);
}

/* ---------- Customers + customer page ---------- */
ASIDE['customers']=()=>{const q=R.q,id=R.path.split('/')[1];let L=S.buyers.slice().sort((a,b)=>a.name.localeCompare(b.name));if(q.t){const t=q.t.toLowerCase();L=L.filter(b=>b.name.toLowerCase().includes(t)||b.bookings.some(k=>(k.project+' '+k.flat).toLowerCase().includes(t)));}
  return `<div class="row between" style="margin:6px 0 10px"><h2 style="font-size:24px">Customers</h2><div class="seg"><button class="on">Cards</button><button>Table</button></div></div><input class="inp" id="cq" placeholder="Search within customers..." value="${esc(q.t||'')}"><div class="row" style="margin:8px 0">${['Needs attention','Missing contact','Include cancelled'].map(x=>`<button class="pillbtn">${x}</button>`).join('')}<button class="pillbtn">All projects ▾</button><button class="pillbtn">All stages ▾</button></div><div class="tiny muted" style="margin-bottom:8px">Showing 1-${L.length} of ${L.length} customers</div>`+
   L.map(b=>`<div class="cl ${b.id===id?'on':''}" data-cl="${b.id}"><div class="av">${ini(b.name)}</div><div style="min-width:0;flex:1"><b>${esc(b.name)}</b>${b.bookings.length>1?` <span class="tag">${b.bookings.length} bookings</span>`:''}<div class="m">${esc(b.bookings[0].project)} · ${esc(b.bookings[0].flat)} · ${stageName(b.bookings[0])}</div></div><span class="tiny muted">📞 💬</span></div>`).join('');};
ASIDE_WIRE['customers']=s=>{s.querySelectorAll('[data-cl]').forEach(c=>c.onclick=()=>go('customers/'+c.dataset.cl,R.q));const cq=s.querySelector('#cq');cq.onkeydown=e=>{if(e.key==='Enter')go(R.path,{t:cq.value});};};
PAGES['customers']=function(el){
  const b=buyer(R.path.split('/')[1]);
  if(!b){el.innerHTML=`<div class="empty" style="margin-top:120px"><h2>Open a customer</h2><p>Click any name on the left to see the whole relationship — bookings, money, and every conversation.</p></div>`;return;}
  const k=b.bookings[0], C=S.comms.filter(m=>m.buyer===b.id).sort((x,y)=>y.at.localeCompare(x.at)), cnt=(ch,dir)=>C.filter(m=>m.ch===ch&&(!dir||m.dir===dir)).length;
  const asks=S.asks.filter(a=>a.buyer===b.id), refs=S.refs.filter(r=>r.referredBy===b.id), tf=R.q.h||'all';
  let h=`<div class="row between" style="align-items:flex-start"><div class="row" style="align-items:flex-start;gap:14px"><div class="av" style="width:46px;height:46px;font-size:15px">${ini(b.name)}</div><div><h1 style="font-size:26px">${esc(b.name)}</h1><div class="small muted">Lives in ${esc(b.livesIn)} · ${esc(maskPh(b.phones[0]))} <a class="link">Show</a></div><div class="small muted">${esc(b.email.slice(0,2))}•••••@example.com <a class="link">Show</a> · ${b.bookings.length} booking${b.bookings.length>1?'s':''}</div><div class="tiny muted">${esc(b.addr.toUpperCase())}</div></div></div>
    <div class="row"><button class="btn sm" data-h="call">📞 Calls ${cnt('call')}</button><button class="btn sm" data-h="wa">💬 WhatsApp ${cnt('wa')}</button><button class="btn sm" data-h="email">✉ Email ${cnt('email')}</button></div></div>
    <div class="row tiny muted" style="margin:6px 0 12px 60px"><span class="pillbtn">📞 ${cnt('call','in')} in · ${cnt('call','out')} out</span><span class="pillbtn">💬 ${cnt('wa','in')} in · ${cnt('wa','out')} out</span><span class="pillbtn">✉ ${cnt('email','in')} in · ${cnt('email','out')} out</span></div>`;
  const open=S.ai.filter(a=>a.buyer===b.id&&a.kind==='concern'&&a.status!=='Dismissed');
  h+=`<div class="cheat"><div class="row between"><span class="k">✦ CHEAT SHEET · written 2d</span><span>↻</span></div><div class="small" style="margin-top:6px;font-weight:600">${esc(k.project)} · ${esc(k.flat)} · ${stageName(k)} · ${k.paid}% received</div><p>${esc(b.name.split(' ')[0])} is ${k.paid>=100?'fully paid up':k.paid+'% paid'} on ${esc(k.project)} ${esc(k.flat)}. ${C[0]?'The latest contact was '+esc(C[0].title.toLowerCase())+' ('+fd(C[0].at)+').':''}${open.length?' Open concern: '+esc(open[0].value.toLowerCase())+'.':''}${typeof p2CheatExtra==='function'?p2CheatExtra(b):''}</p></div>`;
  h+=`<div class="card wd" style="margin-top:12px"><span class="k">WITH DELIGHT</span><div class="grid g2" style="margin-top:10px"><div><div class="row between"><b>Why they bought</b><button class="btn sm" id="rfm">Record the First Meet</button></div><div class="small ${b.why?'':'muted'}" style="margin-top:4px">${b.why?`${esc(b.why)} · ${esc(b.household||'')}${b.occupation?' · '+esc(b.occupation):''}${b.happy?' · happy to be asked for referrals':''}`:'Nothing recorded yet — to live in or to invest, the household, and whether they are happy to be asked for referrals.'}</div></div>
    <div><div class="row between"><b>Referral asks</b><button class="btn sm" id="la">Log an ask</button></div><div class="small muted" style="margin-top:4px">${asks.length?asks.map(a=>`${esc(a.moment)} · ${esc(a.said)} · ${fd(a.at)}`).join('<br>'):'Not asked yet.'}</div>
    <div class="row between" style="margin-top:10px"><b>Friends they referred</b><button class="btn sm pri" id="ar">Add a referral</button></div><div class="small muted" style="margin-top:4px">${refs.length?refs.map(r=>`${esc(r.friend)} · ${r.stage}`).join('<br>'):'Nobody yet.'}</div></div></div>${typeof p2WithDelight==='function'?p2WithDelight(b):''}</div>`;
  if(typeof p2CustomerProfile==='function') h+=p2CustomerProfile(b);
  b.bookings.forEach(bk=>{h+=`<div class="card" style="margin-top:12px"><div class="row between"><h2 style="font-size:18px">${esc(bk.project)} · ${esc(bk.project)} <span class="small muted" style="font-family:var(--sans)">Unit ${esc(bk.flat)} · ${esc(bk.cfg)}</span></h2><span class="mono muted">${bk.bof}</span></div><div class="row small" style="margin:6px 0"><span class="tag">Workhall · synced 11h ago</span><span class="muted">Parties: ${esc(b.name)} · Booked ${fd(bk.booked)} · Cohort: ${bk.cohort} · RM: ${esc(bk.rm)}</span></div><div class="row small"><span class="tag amber">${stageName(bk)}</span><span class="muted">${Math.round((bk.stage+1)/WH_STAGES.length*100)}% complete</span></div><div class="steps">${WH_STAGES.map((s,i)=>`<div class="st ${i<bk.stage?'done':i===bk.stage?'cur':''}"><i></i>${s}</div>`).join('')}</div><div class="dk" style="margin-top:8px">Tasks</div><div class="small muted">${bk.stage<2?'First Meet · Execute First meet — '+esc(staff(b.looked)):'No open tasks.'}</div></div>`;});
  h+=`<div class="card" style="margin-top:12px"><div class="dk">Internal note — only your team sees this</div><textarea class="inp" style="margin-top:6px" placeholder="Note"></textarea><div class="row" style="margin-top:6px"><button class="btn sm">Save note</button><label class="tiny muted"><input type="checkbox"> Pin this note to the cheat sheet</label></div></div>`;
  const items=C.filter(m=>tf==='all'||m.ch===tf).concat(tf==='all'?b.notes.map(n=>({ch:'note',at:n.at,by:n.by,title:n.text,dir:''})):[]).sort((x,y)=>y.at.localeCompare(x.at));
  h+=`<div class="card" style="margin-top:12px"><div class="row between"><h2 style="font-size:18px">History</h2><span class="tiny muted">calls · WhatsApp · email · notes · tickets, one timeline</span></div><div class="row" style="margin:8px 0">${[['all','All'],['call','Calls'],['wa','WhatsApp'],['email','Email']].map(([x,l])=>`<button class="pillbtn ${tf===x?'on':''}" data-h="${x}">${l}</button>`).join('')}<button class="pillbtn">Linked by hand</button></div><div class="tl">${items.map(m=>`<div class="tli"><div class="ico">${{call:'📞',wa:'💬',email:'✉',note:'✎'}[m.ch]}</div><div><div class="h">${fd(m.at)} · ${{call:'CALL',wa:'WHATSAPP',email:'EMAIL',note:'NOTE'}[m.ch]} ${m.dir==='in'?'· INBOUND':m.dir==='out'?'· OUTBOUND':''} · ${esc(m.by==='DRA'?'DRA':staff(m.by))}${m.p2?' '+P2:''}</div><div class="b">${esc(m.title)}</div>${m.body?`<div class="tiny muted">${esc(m.body.slice(0,160))}</div>`:''}</div></div>`).join('')||'<div class="muted small" style="padding:10px 0">No communications recorded for this customer yet.</div>'}</div></div>`;
  el.innerHTML=`<div class="wrap">${h}</div>`;
  el.querySelectorAll('[data-h]').forEach(x=>x.onclick=()=>setQ('h',x.dataset.h));
  el.querySelector('#rfm').onclick=()=>openBuyer(b); el.querySelector('#la').onclick=()=>openLogAsk({buyer:b.id}); el.querySelector('#ar').onclick=()=>openAddReferral({buyer:b.id});
  if(typeof p2WireCustomer==='function') p2WireCustomer(el,b);
};

/* ---------- Contacts ---------- */
PAGES['delight/contacts']=function(el){
  const f=R.q.m||''; const L=S.buyers.filter(b=>!f||b.looked===f);
  let h=header('Delight · Who looks after whom','Contacts','When a buyer calls the Delight line, their own Delight person rings first, then the team. This list decides who that is.','<button class="btn">Add a number</button><button class="btn">Upload a sheet</button><button class="btn" id="dl">Download</button>');
  h+=`<div class="row" style="margin-bottom:10px"><button class="pillbtn ${!f?'on':''}" data-m="">Everyone ${S.buyers.length}</button>${MEMBERS.map(m=>`<button class="pillbtn ${f===m?'on':''}" data-m="${m}">${STAFF[m].split(' ')[0]} ${S.buyers.filter(b=>b.looked===m).length}</button>`).join('')}</div><div class="small" style="margin-bottom:8px">${L.length} contacts</div>`;
  h+=`<table class="tbl"><tr><th>Buyer or number</th><th>Flat</th><th>Looked after by</th><th>Note</th><th>From</th><th>Change</th></tr>${L.map(b=>`<tr><td><b class="link" data-buyer="${b.id}">${esc(b.name)}</b></td><td>${esc(flat(b.bookings[0]))}</td><td>${esc(staff(b.looked))}</td><td>—</td><td class="tiny muted">DRA's sheet<br>25 Nov, 11:05 pm</td><td><select class="inp" style="width:auto" data-ch="${b.id}">${memOpts(b.looked)}</select></td></tr>`).join('')}</table>`;
  el.innerHTML=`<div class="wrap">${h}</div>`;
  el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>go('delight/contacts',{m:b.dataset.m}));
  el.querySelectorAll('[data-ch]').forEach(s=>s.onchange=()=>{buyer(s.dataset.ch).looked=s.value;save();toast('Now looked after by '+esc(staff(s.value)));});
  el.querySelector('#dl').onclick=()=>csvDl('delight_contacts.csv',[['Buyer','Flat','Looked after by']].concat(L.map(b=>[b.name,flat(b.bookings[0]),staff(b.looked)])));
};

/* ---------- Delight calls / WhatsApp / email ---------- */
PAGES['delight/calls']=function(el){
  const L=S.comms.filter(m=>m.ch==='call'&&m.line==='delight').sort((a,b)=>b.at.localeCompare(a.at));
  let h=header('Delight · Its own line','Delight calls','Every call on Delight\'s line — who the caller picked, and who answered.');
  h+=`<div class="row" style="margin-bottom:10px">${['All '+L.length,'Not sorted 0','Any ending ▾','Caller hung up '+L.filter(m=>m.status==='Caller hung up').length,'Answered '+L.filter(m=>m.status!=='Caller hung up').length].map((x,i)=>`<button class="pillbtn ${i===0?'on':''}">${x}</button>`).join('')}</div>`;
  h+=L.map(m=>{const b=buyer(m.buyer);return `<div class="card" style="padding:12px 16px;margin-bottom:8px" data-buyer="${b.id}"><div class="row between"><div><b>${m.dir==='in'?'↙':'↗'} ${esc(b.name)}</b><div class="small muted">${m.dir==='in'?`picked ${esc(staff(b.looked).split(' ')[0])} in the IVR${m.by?' · answered by '+esc(staff(m.by).split(' ')[0]):''}`:'outbound · '+esc(staff(m.by))} · ${esc(m.title)}</div></div><span class="tiny muted">${ago(m.at)}</span></div></div>`;}).join('');
  el.innerHTML=`<div class="wrap">${h}</div>`;
};
PAGES['delight/whatsapp']=function(el){
  const L=S.comms.filter(m=>m.ch==='wa'&&m.line==='delight').sort((a,b)=>b.at.localeCompare(a.at));
  let h=header('Delight · Its own number','Delight WhatsApp','Conversations on Delight\'s WhatsApp number — one line per person, the newest first.');
  h+=`<div class="row" style="margin-bottom:10px"><button class="pillbtn on">All ${L.length}</button><button class="pillbtn">Waiting on us ${L.filter(m=>m.dir==='in').length}</button></div>`;
  h+=L.map(m=>{const b=buyer(m.buyer);return `<div class="card" style="padding:12px 16px;margin-bottom:8px" data-buyer="${b.id}"><div class="row between"><div><b>${m.dir==='in'?'↙':'↗'} ${esc(b.name)}</b> ${m.dir==='in'?'<span class="tag amber">Waiting on us</span>':''}<div class="small muted">${esc(m.title)}</div></div><span class="tiny muted">${ago(m.at)}</span></div></div>`;}).join('');
  el.innerHTML=`<div class="wrap">${h}</div>`;
};
ASIDE['delight/email']=()=>{const L=S.comms.filter(m=>m.ch==='email').sort((a,b)=>b.at.localeCompare(a.at)).slice(0,25);
  return `<h2 style="font-size:22px;margin:4px 0 8px">Delight email</h2><div class="tabs" style="margin-top:0"><a class="on">Customer mail ${L.filter(m=>m.dir==='in').length}</a><a>Sent by DRA ${L.filter(m=>m.dir==='out').length}</a><a>Internal</a></div><input class="inp" placeholder="Find a name, an address or a subject..."><div style="margin-top:10px">`+L.map(m=>{const b=buyer(m.buyer);return `<div class="cl ${R.q.c===m.id?'on':''}" data-em="${m.id}" style="align-items:flex-start"><div class="av">${ini(b.name)}</div><div style="min-width:0;flex:1"><div class="row between"><b>${esc(b.name)}</b><span class="tiny muted">${fd(m.at)}</span></div><div class="m">${esc(m.title)}</div><div class="m">${esc(m.body.slice(0,60))}</div></div></div>`;}).join('')+'</div>';};
ASIDE_WIRE['delight/email']=s=>s.querySelectorAll('[data-em]').forEach(x=>x.onclick=()=>go('delight/email',{c:x.dataset.em}));
PAGES['delight/email']=function(el){const m=S.comms.find(x=>x.id===R.q.c);
  if(!m){el.innerHTML=`<div class="empty" style="margin-top:160px"><h2>Pick a conversation</h2><p>Open one on the left and it reads here.</p></div>`;return;}
  const b=buyer(m.buyer); el.innerHTML=`<div class="wrap"><div class="tiny muted">← All emails</div><h2 style="margin:6px 0">${esc(m.title)}</h2><div class="card"><div class="row between"><b data-buyer="${b.id}" class="link">${esc(b.name)}</b><span class="tiny muted">${fdt(m.at)}</span></div><pre style="white-space:pre-wrap;font:inherit;margin-top:10px">${esc(m.body)}</pre><div class="row"><button class="btn sm">Reply</button><button class="btn sm pri">Reply all</button></div></div></div>`;};
