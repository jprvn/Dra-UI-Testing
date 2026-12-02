/* ===== v2 enhancements: profiling · customer wishes · AI insights · launch intelligence · referral tracking =====
   Live-vs-proposed status reflects a read-only look at PMB on 2 Dec 2026. */
const PAGE_STATUS={
  dashboard:['ext','Delight Overview'], customers:['ext','Customer page + With Delight'], comms:['live','Delight calls / WhatsApp / email'],
  referrals:['ext','Referrals, asks, visits'], requests:['ext','Tickets'], wishes:['new','no wishes workflow in PMB today'],
  intel:['ext','“Spotted by PMB” covers referrals only'], launch:['ext','builds on Pre-offer'], activities:['new',''], approvals:['ext','Approvals (deferments, waivers)'],
  team:['new',''], reports:['new','']
};
const AUDIT_FACTS=[['567','referral bookings','14.6% of historical bookings'],['435','customers with multiple bookings',''],['161','customers bought across projects',''],['42','employers with 5+ DRA customers','']];
const auditStrip=()=>`<div class="card" style="margin-bottom:14px;background:#fbfaf4"><div class="row between"><b class="small">Why this matters: ERP audit (aggregate figures, not demo data)</b><span class="tag grey">real totals · customer rows below are fictional</span></div><div class="stat" style="margin-top:6px">${AUDIT_FACTS.map(f=>`<div><span>${f[1]}${f[2]?' · '+f[2]:''}</span><b>${f[0]}</b></div>`).join('')}</div></div>`;

/* profile model */
const PF_ERP=[['occupation','Occupation'],['company','Company'],['designation','Designation'],['residence','Current residence'],['grade','Customer grade'],['leadSource','Lead source'],['history','Historical bookings']];
const PF_CAP=[['locality','Residential locality'],['workLocation','Work location'],['industry','Industry / business domain'],['income','Income band (optional)'],['purpose','Purchase purpose'],['budget','Preferred budget'],['prefLocation','Preferred location'],['prefConfig','Preferred configuration'],['amenities','Amenities wanted'],['specs','Specifications'],['futureInterest','Future purchase interest'],['timeline','Timeline'],['referralWilling','Referral willingness'],['network','Referral network'],['prospects','Known prospects']];
const PF_ALL=PF_ERP.concat(PF_CAP);
const SRC={workhall:['Workhall','grey'],erp:['ERP','blue'],confirmed:['Confirmed','solid'],ai:['AI suggested','purple']};
const srcTag=s=>`<span class="tag ${SRC[s][1]}" style="font-size:9.5px">${SRC[s][0]}</span>`;
const CH_LABEL={call:'MCube call',callqc:'MCube call · CallQC transcript',wa:'Gallabox WhatsApp',email:'Outlook email'};

const LAUNCHES=[
  {id:'L1',name:'DRA Aurelia',loc:'OMR · Thoraipakkam',keys:['omr','thoraipakkam','sholinganallur','it corridor','perungudi'],configs:['2BHK','3BHK'],min:7200000,max:13500000,amen:['Pool','Gym','Clubhouse','EV charging','Senior-friendly lifts'],launch:6,blurb:'2 & 3 BHK apartments, IT corridor'},
  {id:'L2',name:'DRA Verdant Villas',loc:'Medavakkam',keys:['medavakkam','pallikaranai','velachery','villa'],configs:['4BHK'],min:16000000,max:22000000,amen:['Private garden','Clubhouse','Solar','Pool'],launch:12,blurb:'4 BHK gated villas'},
  {id:'L3',name:'DRA Metro One',loc:'Porur',keys:['porur','metro','guindy','rental'],configs:['1BHK','2BHK'],min:4500000,max:7000000,amen:['Metro access','Gym','Co-working lounge'],launch:20,blurb:'Compact homes near Metro, rental-friendly'}
];

/* ---- seed enhancement (wraps v1 seed so v1 data stays intact) ---- */
seedData=(orig=>function(){
  const s=orig(); const C=id=>s.customers.find(c=>c.id===id);
  const REF_MAP={'New':'Referred','Shared with Sales':'Contacted','Contacted':'Solid lead','Site visit scheduled':'Visit agreed','Site visit done':'Visit done','Booked':'Booked','Dropped':'Dropped'};
  s.refs.forEach((r,i)=>{r.status=REF_MAP[r.status]||r.status; r.program=['Friends & family','Investor circle','Friends & family','Pre-offer'][i%4]; r.relation=['Colleague','Friend','Relative','Neighbour'][i%4]; r.consent=i%5!==3; r.lastContact=D(Math.min(-1,dayDiff(r.date)+ (i%3)*4)); r.nextFollow=['Booked','Dropped'].includes(r.status)?null:D(i%4-1);});
  s.refs[7].lastContact=D(-16); s.refs[5].lastContact=D(-15); // gone quiet
  // wishes come from the wishes desk, not engagement activities
  s.acts=s.acts.filter(a=>a.type!=='birthday'&&a.type!=='anniversary');
  const cos=['Kaveri Infotech','Bluefin Analytics','Coromandel Auto Parts','Sri Ranga Hospitals','Apex Cooperative Bank','Marina Logistics','Self-employed','Tamil Nadu Govt'];
  const ind={'Kaveri Infotech':'IT services','Bluefin Analytics':'IT / analytics','Coromandel Auto Parts':'Automotive manufacturing','Sri Ranga Hospitals':'Healthcare','Apex Cooperative Bank':'Banking','Marina Logistics':'Logistics','Self-employed':'Textile trading','Tamil Nadu Govt':'Public sector'};
  const coIdx=[0,1,3,6,2,0,0,4,5,6,0,0,1,4,2,1,7,6,5,0,3,2,2,1];
  const occ=['Software engineer','Data scientist','Doctor','Business owner','Plant manager','Engineering manager','Tech lead','Bank manager','Operations head','Business owner','Senior architect','Consultant','Analyst','Branch head','Quality lead','Product manager','Section officer','Textile exporter','Logistics manager','QA manager','Surgeon','Production head','Purchase manager','Analyst'];
  const res=['Velachery','Adyar','Anna Nagar','T. Nagar','Porur','Pallikaranai','Sholinganallur','Mylapore','Tambaram','Medavakkam','Perungudi','Besant Nagar','Guindy','Kodambakkam','Ambattur','Dubai (NRI)','Singapore (NRI)','Nungambakkam','Royapettah','Thoraipakkam','Vadapalani','Chromepet','Ashok Nagar','KK Nagar'];
  const dobOff=[3,-2,0,25,-7,40,2,1,-4,0,9,-1,14,-9,5,60,-3,11,30,7,-12,0,-5,4], annOff=[1,null,0,null,-3,null,6,null,-1,13,null,-6,null,8,null,-2,null,0,null,null,10,null,2,null];
  const md=o=>{const d=MD(o);return String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
  s.customers.forEach((c,i)=>{
    c.dob=md(dobOff[i]); c.anniversary=annOff[i]===null?null:md(annOff[i]);
    const co=cos[coIdx[i]];
    c.pf={};
    const set=(k,v,src,extra)=>{c.pf[k]=Object.assign({v,src,at:D(-200+i)},extra||{});};
    set('occupation',occ[i],'erp'); set('company',co,'erp'); set('designation',['Manager','Senior','Lead','Director','Officer'][i%5],'erp');
    set('residence',res[i],'erp'); set('grade',['A','B','A','C','B'][i%5],'erp'); set('leadSource',['Referral','Walk-in','Digital','Channel partner','Employee referral','Referral'][i%6],'erp');
    if([2,6,11,17,22].includes(i)) set('history',['DRA BLISS · 2016 · 2BHK','DRA GOKULAM · 2018 · 3BHK','DRA JAYAM · 2014 · 2BHK','DRA PARADISE · 2019 · 2BHK','DRA SUBRAMANYA · 2017 · 3BHK'][[2,6,11,17,22].indexOf(i)],'erp');
    if(i%3===0) set('purpose',['To live in','To invest','Both'][i%3===0?(i%2):2],'confirmed',{by:c.owner,stage:'First Meet (PMB “Why they bought”)'});
    if(i%4===1) set('referralWilling','Yes','confirmed',{by:c.owner,stage:'First Meet (PMB “Happy to be asked”)'});
    if(i%5===2) set('locality',res[i],'confirmed',{by:c.owner,stage:'Registration'});
    c.dnd = i===13 ? 'No promotional calls — WhatsApp only (customer request)' : null;
    c.wishLog=[];
  });
  // ---- AI insights from communications (incl. historical, pre go-live) ----
  let n=1; const A=(cid,kind,field,value,ch,off,by,quote,conf,status)=>{const c=C(cid);s.ai.push({id:'AI-'+String(n++).padStart(3,'0'),cust:cid,kind,field,value,status:status||'Suggested',conf,src:{ch,ref:{call:'MCube CALL-',callqc:'CallQC #',wa:'Gallabox conv ',email:'Outlook msg '}[ch]+(48100+n*37),at:D(off,'11:20'),by,quote},hist:off<-60});};
  s.ai=[];
  A('C001','future','futureInterest','Yes — second home for parents','callqc',-420,'afthab','“…in a year or two we may want a 3 BHK near OMR for my parents, something with a pool and lifts that suit senior citizens.”',86);
  A('C001','config','prefConfig','3BHK','callqc',-420,'afthab','“…a 3 BHK near OMR for my parents…”',84);
  A('C001','location','prefLocation','OMR','callqc',-420,'afthab','“…near OMR…”',82);
  A('C001','amenity','amenities','Pool, senior-friendly lifts','callqc',-420,'afthab','“…something with a pool and lifts that suit senior citizens.”',78);
  A('C004','referral','network','NRI colleagues in Dubai asking about Chennai investment','email',-95,'afthab','“A few colleagues here in Dubai keep asking me about investing in Chennai. Can you share details I can forward?”',81);
  A('C004','budget','budget','₹60–80 L (investment)','email',-95,'afthab','“…something around 60 to 80 lakhs that rents well.”',74);
  A('C007','referral','prospects','Brother-in-law looking for a villa in Medavakkam','wa',-12,'madhu','“My brother-in-law is searching for a villa around Medavakkam, do you have anything coming up?”',88);
  A('C009','concern','','Repeat seepage complaint, unhappy with resolution','callqc',-6,'mani','“This is the second time, the seepage is still not fixed. I am very disappointed.” (CallQC sentiment: negative)',93);
  A('C011','corporate','network','Kaveri Infotech office moving to Sholinganallur; colleagues want flats nearby','email',-40,'vignesh','“Our office is shifting to Sholinganallur next year and several colleagues are asking where to buy nearby.”',85);
  A('C012','future','futureInterest','Yes — investment, 3BHK on OMR','call',-210,'afthab','“If you launch something on OMR with a gym and clubhouse, around one to 1.2 crore, call me first.”',87);
  A('C012','budget','budget','₹1–1.2 Cr','call',-210,'afthab','“…around one to 1.2 crore…”',80);
  A('C012','amenity','amenities','Gym, clubhouse','call',-210,'afthab','“…with a gym and clubhouse…”',77);
  A('C012','location','prefLocation','OMR','call',-210,'afthab','“…something on OMR…”',83);
  A('C018','future','futureInterest','Yes — 2BHK for daughter near Thoraipakkam','wa',-30,'madhu','“My daughter is joining a company in Thoraipakkam, we may look for a 2 BHK there.”',84);
  A('C018','location','prefLocation','Thoraipakkam','wa',-30,'madhu','“…a 2 BHK there (Thoraipakkam).”',80);
  A('C021','satisfaction','','Very satisfied with handover; offered to refer','email',-18,'varadh','“Thank you for the smooth handover. I will definitely recommend DRA to my friends.”',90);
  A('C021','referral','referralWilling','Yes','email',-18,'varadh','“I will definitely recommend DRA to my friends.”',86);
  A('C003','future','futureInterest','Maybe — 4BHK villa upgrade in 2027','callqc',-150,'varadh','“We are thinking of moving to a villa, maybe 4 bedrooms, around 2027.”',72);
  A('C003','config','prefConfig','4BHK villa','callqc',-150,'varadh','“…a villa, maybe 4 bedrooms…”',75);
  A('C014','preference','','Prefers no promotional calls, WhatsApp only','wa',-70,'mani','“Please don’t call me for offers, WhatsApp is fine.”',95,'Confirmed');
  A('C016','future','futureInterest','Yes — rental investment in IT corridor','email',-55,'vignesh','“I’d like another apartment for rental income near the IT corridor.”',82);
  A('C016','location','prefLocation','IT corridor (OMR)','email',-55,'vignesh','“…near the IT corridor.”',76);
  A('C023','corporate','prospects','Colleague at Coromandel Auto Parts looking for 2BHK','call',-9,'mani','“My colleague at Coromandel is looking for a 2 BHK, can I give him your number?”',83);
  A('C010','location','prefLocation','Medavakkam','call',-300,'afthab','“If you do villas near Medavakkam, my parents would be interested.”',70);
  A('C006','concern','','Unhappy about registration delay','wa',-3,'vignesh','“It has been weeks and the registration date is still not fixed.”',88);
  A('C020','satisfaction','','Neutral; asked about maintenance charges','callqc',-20,'vignesh','“Things are fine, I just want clarity on maintenance charges.” (CallQC sentiment: neutral)',70,'Dismissed');
  // ---- wishes ----
  s.wishes=[]; let w=1;
  s.customers.forEach((c,i)=>{[['Birthday',c.dob],['Wedding anniversary',c.anniversary]].forEach(([occ,mdv])=>{ if(!mdv) return;
    const d=new Date(TODAY.getFullYear()+'-'+mdv+'T00:00:00'); let off=Math.round((d-TODAY)/864e5); if(off<-200) off+=365; if(off<-15||off>21) return;
    const x={id:'W-'+String(w++).padStart(3,'0'),cust:c.id,occ,date:D(off),attempts:[],done:null,notes:'',updates:[],opps:[],followup:null};
    if(off<0){ const k=i%4; if(k===0||k===1){x.done={at:D(off,'10:15'),by:'rekha',ch:k?'WhatsApp':'Call',outcome:k?'WhatsApp wish sent':'Wished on call'}; x.notes=k?'Thanked, sent family photo.':'Happy call. Daughter finished 12th, planning engineering in Chennai.'; if(!k){x.updates.push({field:'futureInterest',to:'Maybe — after daughter\'s college'}); x.opps.push({type:'Future purchase',text:'May look for a second home after daughter starts college'});}}
      else if(k===2){x.attempts.push({at:D(off,'10:30'),ch:'Call',outcome:'No answer'});} }
    s.wishes.push(x);});});
  return s;
})(seedData);

/* ---- helpers ---- */
function wishStatus(x){ if(x.done) return 'Completed'; const d=dayDiff(x.date); if(d>0) return 'Upcoming'; if(d===0) return x.attempts.length?'Pending':'Today'; return x.attempts.length?'Pending':'Missed'; }
function wishCounts(){const W=S.wishes||[];const c={today:0,upcoming:0,pending:0,missed:0,completed:0};W.forEach(x=>{const s=wishStatus(x);c[{Today:'today',Upcoming:'upcoming',Pending:'pending',Missed:'missed',Completed:'completed'}[s]]++;});return c;}
function wishQueueHtml(){const L=S.wishes.filter(x=>['Today','Pending'].includes(wishStatus(x))).sort((a,b)=>b.date.localeCompare(a.date));
  return `<h3>Wishes queue <a href="#/wishes">Open →</a></h3><div class="muted small" style="margin:-4px 0 8px">${L.length} to wish today or retry</div>`+L.map(x=>{const c=cust(x.cust),st=wishStatus(x);return `<div class="qitem" data-wish="${x.id}"><div class="row between"><span class="row"><span class="tag ${st==='Today'?'blue':'amber'}">${st==='Today'?'Today':'Retry'}</span><span class="tag grey">${x.occ==='Birthday'?'🎂 Birthday':'💐 Anniversary'}</span></span><span class="tiny muted">${fd(x.date)}</span></div><b>${esc(c.name)}</b><div class="meta">${esc(unitLabel(c.bookings[0]))}</div></div>`;}).join('')||'<div class="muted small">All wishes done. 🎉</div>';}
const pfVal=(c,k)=>c.pf&&c.pf[k]?c.pf[k].v:'';
function aiFor(c,field){return S.ai.filter(a=>a.cust===c.id&&a.field===field&&a.status==='Suggested');}
function completeness(c){const keys=PF_CAP.map(f=>f[0]).filter(k=>k!=='income');return Math.round(keys.filter(k=>c.pf[k]&&c.pf[k].src==='confirmed').length/keys.length*100);}
const SERVICE_CATS=['Snag / Quality','Handover','Name transfer / EB-Patta','Registration'];
function openConcerns(c){return S.reqs.filter(r=>r.cust===c.id&&!['Resolved','Closed'].includes(r.status)&&(r.status==='Escalated'||r.level>=2||SERVICE_CATS.includes(r.cat)||r.aiRef||r.source==='Wish call')).concat(S.ai.filter(a=>a.cust===c.id&&a.kind==='concern'&&a.status!=='Dismissed').map(a=>({id:a.id,title:a.value,ai:true})));}
function confirmAI(a,comment){
  const c=cust(a.cust); a.status='Confirmed'; a.decidedBy=SES.user; a.decidedAt=nowStr();
  if(a.field){c.pf[a.field]={v:a.value,src:'confirmed',by:SES.user,at:nowStr(),stage:'AI suggestion confirmed',ref:`${CH_LABEL[a.src.ch]} · ${a.src.ref} · ${fd(a.src.at)}`};}
  if(a.kind==='concern'&&!S.reqs.some(r=>r.aiRef===a.id)){S.reqs.unshift({id:'DLR-'+(201+S.reqs.length),cust:c.id,booking:c.bookings[0].id,cat:'Other',source:CH_LABEL[a.src.ch],team:'Delight Team',assignee:c.owner,status:'Open',raised:iso(TODAY),due:iso(MD(2)),level:1,title:a.value,extRef:a.src.ref,aiRef:a.id,history:[{at:nowStr(),by:SES.user,text:'Raised from AI insight '+a.id+(comment?': '+comment:'')}]});}
  if(a.kind==='preference') c.dnd=a.value;
  c.notes.unshift({at:nowStr(),by:SES.user,text:`Confirmed AI insight ${a.id}: ${a.value} (source ${a.src.ref}, ${fd(a.src.at)})`});
  audit('Confirmed '+a.id); save();
}

/* ---- Customer 360: profile + AI cards (inserted into c360) ---- */
function profileCards(c){
  const b=c.bookings[0], pc=completeness(c), sug=S.ai.filter(a=>a.cust===c.id&&a.status==='Suggested');
  const row=(k,l)=>{const v=c.pf[k],ai=aiFor(c,k)[0];
    if(v) return `<div class="pf-r"><span class="muted">${l}</span><span>${esc(v.v)} ${srcTag(v.src)}${v.stage?`<span class="tiny muted"> · ${esc(v.stage)}${v.by?' · '+esc(pname(v.by)):''}</span>`:''}${v.ref?`<div class="tiny muted">↳ ${esc(v.ref)}</div>`:''}</span></div>`;
    if(ai) return `<div class="pf-r"><span class="muted">${l}</span><span><i>${esc(ai.value)}</i> ${srcTag('ai')} <button class="btn sm" data-aiok="${ai.id}">Confirm</button> <button class="btn sm" data-aino="${ai.id}">Dismiss</button><div class="tiny muted">↳ ${esc(CH_LABEL[ai.src.ch])} · ${esc(ai.src.ref)} · ${fd(ai.src.at)}</div></span></div>`;
    return `<div class="pf-r"><span class="muted">${l}</span><span class="muted tiny">— not yet known</span></div>`;};
  let h=`<div class="card" style="margin-top:14px"><div class="row between"><h3 style="margin:0">Customer profile <span class="tag purple" style="vertical-align:middle">◆ Proposed</span></h3><div class="row"><span class="small muted">Captured ${pc}%</span><div class="bar" style="width:120px"><i style="width:${pc}%"></i></div>${can('profile')?'<button class="btn sm pri" data-pfedit>Update profile</button>':''}</div></div>
   <div class="row small" style="margin:8px 0 4px">${Object.keys(SRC).map(s=>srcTag(s)+' ').join('')}<span class="muted tiny">Nothing is asked twice: Workhall and ERP data are reused; captured fields grow at any touchpoint.</span></div>
   <div class="grid g2" style="margin-top:8px"><div><div class="sec-t" style="margin-top:6px">From Workhall ${srcTag('workhall')}</div>
     <div class="pf-r"><span class="muted">Bookings</span><span>${c.bookings.map(x=>esc(unitLabel(x))+' · '+esc(x.cfg)).join('<br>')}</span></div><div class="pf-r"><span class="muted">Property value</span><span>${c.bookings.map(x=>money(x.value)).join(', ')}</span></div><div class="pf-r"><span class="muted">Address</span><span>${esc(c.city)}</span></div><div class="pf-r"><span class="muted">Journey stage</span><span>${esc(b.whStage)}</span></div>
     <div class="sec-t">From ERP ${srcTag('erp')} ${be('ERP feed')}</div>${PF_ERP.map(f=>row(f[0],f[1])).join('')}</div>
   <div><div class="sec-t" style="margin-top:6px">Lifestyle &amp; work</div>${['locality','workLocation','industry','income','purpose'].map(k=>row(k,PF_CAP.find(f=>f[0]===k)[1])).join('')}<div class="sec-t">Next purchase</div>${['futureInterest','timeline','budget'].map(k=>row(k,PF_CAP.find(f=>f[0]===k)[1])).join('')}</div>
   <div><div class="sec-t" style="margin-top:6px">Preferences</div>${['prefLocation','prefConfig','amenities','specs'].map(k=>row(k,PF_CAP.find(f=>f[0]===k)[1])).join('')}<div class="sec-t">Referrals</div>${['referralWilling','network','prospects'].map(k=>row(k,PF_CAP.find(f=>f[0]===k)[1])).join('')}${c.dnd?`<div class="note" style="margin-top:8px">📵 ${esc(c.dnd)}</div>`:''}</div></div></div>`;
  const others=S.ai.filter(a=>a.cust===c.id&&!a.field);
  if(sug.length||others.length) h+=`<div class="card" style="margin-top:14px"><h3>AI insights from conversations <span class="tag blue">◐ extends live “Spotted by PMB”</span> ${be('LLM extraction over MCube/CallQC, Gallabox, Outlook')}</h3>${S.ai.filter(a=>a.cust===c.id).map(aiRowHtml).join('')}</div>`;
  const W=S.wishes.filter(x=>x.cust===c.id);
  if(W.length) h+=`<div class="card" style="margin-top:14px"><h3>Wishes</h3>${W.map(x=>`<div class="row between small" style="padding:4px 0"><span>${x.occ==='Birthday'?'🎂':'💐'} ${esc(x.occ)} · ${fd(x.date)}</span>${tagStatus(wishStatus(x))}</div>`).join('')}</div>`;
  return h;
}
function aiRowHtml(a){const c=cust(a.cust);return `<div class="ai-r"><div class="row between"><span class="row"><span class="tag ${a.kind==='concern'?'red':a.kind==='referral'||a.kind==='corporate'?'amber':a.kind==='satisfaction'?'':'purple'}">${esc(a.kind)}</span><b>${esc(a.value)}</b>${a.hist?'<span class="tag grey" title="From communications before go-live">historical</span>':''}</span><span class="row">${a.status==='Suggested'&&can('profile')?`<button class="btn sm pri" data-aiok="${a.id}">Confirm</button><button class="btn sm" data-aino="${a.id}">Dismiss</button>`:tagStatus(a.status==='Confirmed'?'Approved':a.status==='Dismissed'?'Closed':'Pending').replace(/>[^<]*</,'>'+esc(a.status)+'<')}</span></div><div class="small" style="margin:4px 0">${esc(a.src.quote)}</div><div class="tiny muted">${esc(CH_LABEL[a.src.ch])} · ${esc(a.src.ref)} · ${fdt(a.src.at)} · handled by ${esc(pname(a.src.by))} · confidence ${a.conf}%${a.field?' · would update “'+esc((PF_ALL.find(f=>f[0]===a.field)||['',''])[1])+'”':''}</div></div>`;}
function wireAI(root){
  root.querySelectorAll('[data-aiok]').forEach(b=>b.onclick=e=>{e.stopPropagation();const a=S.ai.find(x=>x.id===b.dataset.aiok);
    if(a.kind==='referral'||a.kind==='corporate'){confirmAI(a);openNewRef({referrer:a.cust});toast('Confirmed. Capture the prospect to start tracking.');return;}
    confirmAI(a);toast('Confirmed — profile updated with the source reference');render();});
  root.querySelectorAll('[data-aino]').forEach(b=>b.onclick=e=>{e.stopPropagation();const a=S.ai.find(x=>x.id===b.dataset.aino);const why=prompt('Why dismiss? (wrong customer / not a real requirement / outdated / other)','Not a real requirement');if(why===null)return;a.status='Dismissed';a.dismissReason=why;a.decidedBy=SES.user;save();toast('Dismissed — PMB learns from this');render();});
}
function openProfile(c){
  const fields=PF_CAP;
  const o=modal(`<h2>Update profile — ${esc(c.name)}</h2><p class="muted small">Fill only what the customer shared. Every value is stored as <b>Confirmed</b> with who, when and at which touchpoint.</p>
   <div class="form" style="margin-top:10px"><label class="full">Captured during<select class="inp" name="_stage">${opts(['First Meet','Wish call','Registration','Joint Inspection','Handover','Inbound call','Community event','Other'],'Other')}</select></label>
   ${fields.map(([k,l])=>`<label>${l}${k==='income'?' <span class="tiny muted">optional · sensitive</span>':''}${k==='purpose'?`<select class="inp" name="${k}">${opts(['To live in','To invest','Both'],pfVal(c,k),'—')}</select>`:k==='futureInterest'?`<select class="inp" name="${k}">${opts(['Yes','Maybe','No'].concat(pfVal(c,k)&&!['Yes','Maybe','No'].includes(pfVal(c,k))?[pfVal(c,k)]:[]),pfVal(c,k),'—')}</select>`:k==='referralWilling'?`<select class="inp" name="${k}">${opts(['Yes','Maybe','No','Not asked'],pfVal(c,k),'—')}</select>`:k==='income'?`<select class="inp" name="${k}">${opts(['Prefer not to say','< ₹15 L','₹15–30 L','₹30–60 L','> ₹60 L'],pfVal(c,k),'—')}</select>`:`<input class="inp" name="${k}" value="${esc(pfVal(c,k))}">`}</label>`).join('')}</div>
   <div class="acts"><button class="btn" data-x>Cancel</button><button class="btn pri" id="ok">Save</button></div>`,'wide');
  o.querySelector('#ok').onclick=()=>{const st=val(o,'_stage');let n=0;fields.forEach(([k])=>{const v=val(o,k);if(v&&v!==pfVal(c,k)){c.pf[k]={v,src:'confirmed',by:SES.user,at:nowStr(),stage:st};n++;}});
    if(n) c.notes.unshift({at:nowStr(),by:SES.user,text:`Profile updated (${n} field${n>1?'s':''}) during ${st}`}); save();o.remove();toast(n+' profile field(s) saved');render();};
}

/* ---- Customer wishes ---- */
PAGES.wishes=function(el){
  const mon=can('wishmon'), tab=ROUTE.q.tab||(mon?'monitor':'today');
  const W=S.wishes, c=wishCounts();
  const tabs=[['today',`Today (${c.today})`],['upcoming',`Upcoming (${c.upcoming})`],['pending',`Pending (${c.pending})`],['missed',`Missed (${c.missed})`],['completed',`Completed (${c.completed})`]];
  if(mon) tabs.unshift(['monitor','Head monitor']);
  let h=pageHeader(role()==='wishes'?(new Date().getHours()<12?'Good morning':new Date().getHours()<17?'Good afternoon':'Good evening')+', Rekha — today’s wishes':'Customer wishes','Birthdays and wedding anniversaries, owned by Rekha (Customer Wishes). A warm conversation first; profile details and opportunities only if they come up naturally.');
  const todayB=W.filter(x=>x.date===iso(TODAY)&&x.occ==='Birthday').length, todayA=W.filter(x=>x.date===iso(TODAY)&&x.occ!=='Birthday').length;
  h+=`<div class="grid g5">`+kpi(todayB,'Birthdays today','',`wishes?tab=today`)+kpi(todayA,'Anniversaries today','',`wishes?tab=today`)+kpi(c.upcoming,'Upcoming','next 21 days','wishes?tab=upcoming')+kpi(c.pending,'Pending','tried, not reached','wishes?tab=pending',c.pending?'amber':'')+kpi(c.missed,'Missed','not attempted','wishes?tab=missed',c.missed?'red':'grey')+`</div>`;
  h+=`<div class="tabs" style="margin-top:16px">${tabs.map(([k,l])=>`<button data-tab="${k}" class="${tab===k?'on':''}">${l}</button>`).join('')}</div>`;
  if(tab==='monitor') h+=wishMonitor();
  else{ const key={today:'Today',upcoming:'Upcoming',pending:'Pending',missed:'Missed',completed:'Completed'}[tab];
    const L=W.filter(x=>wishStatus(x)===key||(tab==='today'&&x.date===iso(TODAY)&&wishStatus(x)==='Pending')).sort((a,b)=>tab==='upcoming'?a.date.localeCompare(b.date):b.date.localeCompare(a.date));
    h+=L.map(x=>wishCard(x)).join('')||'<div class="card empty">Nothing here.</div>'; }
  el.innerHTML=h;
  el.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>go('wishes',{tab:b.dataset.tab}));
  el.querySelectorAll('[data-openwish]').forEach(b=>b.onclick=()=>openWish(b.dataset.openwish));
};
function wishCard(x){
  const c=cust(x.cust),st=wishStatus(x),b=c.bookings[0],last=S.comms.filter(m=>m.cust===c.id).sort((a,b)=>b.at.localeCompare(a.at))[0],con=openConcerns(c);
  const yrs=x.occ!=='Birthday'?'':'';
  return `<div class="card" style="cursor:pointer" data-openwish="${x.id}"><div class="row between"><div class="row"><span style="font-size:22px">${x.occ==='Birthday'?'🎂':'💐'}</span><div><b>${esc(c.name)}</b> <span class="muted small">· ${esc(x.occ)} · ${fd(x.date)}${yrs}</span><div class="small muted">${esc(unitLabel(b))} · Delight: ${esc(pname(c.owner))} · ${esc(c.language)} · ${esc(c.prefs)}</div></div></div><div class="row">${tagStatus(st==='Today'?'Planned':st==='Missed'?'Escalated':st==='Upcoming'?'Waiting':st==='Pending'?'Pending':'Completed').replace(/>[^<]*</,'>'+st+'<')}${x.done?`<span class="tiny muted">${esc(x.done.outcome)} · ${esc(pname(x.done.by))}</span>`:x.attempts.length?`<span class="tiny muted">${x.attempts.length} attempt(s)</span>`:''}</div></div>
  <div class="row small" style="margin-top:8px;gap:14px">${last?`<span class="muted">Last contact: ${fd(last.at)} · ${esc(last.summary.slice(0,60))}</span>`:''}${con.length?`<span class="tag red">open concern — keep it a wish</span>`:''}${c.dnd?'<span class="tag amber">📵 WhatsApp only</span>':''}${x.opps.length?`<span class="tag">${x.opps.length} opportunity</span>`:''}${x.updates.length?`<span class="tag purple">${x.updates.length} profile update</span>`:''}</div></div>`;
}
function wishMonitor(){
  const W=S.wishes, due=W.filter(x=>dayDiff(x.date)<=0), done=due.filter(x=>x.done), onTime=done.filter(x=>x.done.at.slice(0,10)===x.date);
  const upd=W.reduce((s,x)=>s+x.updates.length,0), opps=W.flatMap(x=>x.opps.map(o=>Object.assign({w:x},o)));
  let h=`<div class="grid g4">`+kpi(due.length?Math.round(done.length/due.length*100)+'%':'—','Completion','wishes due so far','wishes?tab=completed')+kpi(due.length?Math.round(onTime.length/due.length*100)+'%':'—','On the day','wished on the date','wishes?tab=completed')+kpi(W.reduce((s,x)=>s+x.attempts.length+(x.done?1:0),0),'Customer interactions','calls + WhatsApp','wishes?tab=completed')+kpi(upd,'Profile fields enriched','from wish conversations','wishes?tab=completed')+`</div>`;
  h+=`<div class="grid g2" style="margin-top:14px"><div class="card"><h3>Last 14 days</h3><table><tr><th>Date</th><th>Due</th><th>Completed</th><th>Pending</th><th>Missed</th></tr>${[...Array(15).keys()].map(i=>iso(MD(-i))).map(d=>{const x=W.filter(w=>w.date===d);if(!x.length)return '';return `<tr><td>${fd(d)}</td><td>${x.length}</td><td>${x.filter(w=>w.done).length}</td><td>${x.filter(w=>wishStatus(w)==='Pending').length}</td><td>${x.filter(w=>wishStatus(w)==='Missed').length?`<span class="tag red">${x.filter(w=>wishStatus(w)==='Missed').length}</span>`:0}</td></tr>`;}).join('')}</table></div>
   <div class="card"><h3>Opportunities identified (${opps.length})</h3>${opps.map(o=>{const c=cust(o.w.cust);const f=o.actId?S.acts.find(a=>a.id===o.actId):null;return `<div style="padding:6px 0;border-bottom:1px solid #f0efe7" data-cust="${c.id}"><div class="row between"><b class="small">${esc(c.name)}</b><span class="tag ${o.type==='Concern'?'red':o.type==='Referral'?'amber':'purple'}">${esc(o.type)}</span></div><div class="small">${esc(o.text)}</div><div class="tiny muted">${o.w.occ} ${fd(o.w.date)} · ${f?'follow-up → '+esc(pname(f.assignee))+' · '+esc(f.status):o.refId?'referral '+o.refId:'no follow-up yet'}</div></div>`;}).join('')||'<div class="empty">None yet.</div>'}</div></div>`;
  h+=`<div class="sec-t">Recent wish interactions</div><div class="tbl-wrap"><table><tr><th>Date</th><th>Customer</th><th>Occasion</th><th>Outcome</th><th>By</th><th>Notes</th></tr>${W.filter(x=>x.done||x.attempts.length).sort((a,b)=>b.date.localeCompare(a.date)).map(x=>{const c=cust(x.cust);return `<tr class="click" data-cust="${c.id}"><td>${fd(x.date)}</td><td><b>${esc(c.name)}</b></td><td>${esc(x.occ)}</td><td>${x.done?esc(x.done.outcome):esc(x.attempts[x.attempts.length-1].outcome)}</td><td>${esc(pname(x.done?x.done.by:'rekha'))}</td><td class="small">${esc(x.notes||'—')}</td></tr>`;}).join('')}</table></div>`;
  return h;
}
function openWish(id){
  const x=S.wishes.find(w=>w.id===id), c=cust(x.cust), b=c.bookings[0], st=wishStatus(x), ed=can('edit');
  const recent=S.comms.filter(m=>m.cust===c.id).sort((a,b)=>b.at.localeCompare(a.at)).slice(0,3), con=openConcerns(c);
  const prompts=[];
  if(!pfVal(c,'workLocation')) prompts.push(['workLocation',`“How is work going — still with ${pfVal(c,'company')||'the same company'}?”`,'Work location']);
  if(!pfVal(c,'locality')) prompts.push(['locality',`“Are you all settled in ${pfVal(c,'residence')||'your area'}?”`,'Residential locality']);
  if(!pfVal(c,'futureInterest')) prompts.push(['futureInterest','“Any big plans in the family this year?”','Future purchase interest']);
  if(!con.length&&!['Yes','No'].includes(pfVal(c,'referralWilling'))) prompts.push(['referralWilling','Close warmly: “If anyone close to you is looking for a home, we’d be happy to help.”','Referral willingness']);
  const d=drawer(`<span class="eyebrow work">${x.occ==='Birthday'?'🎂 Birthday':'💐 Wedding anniversary'} · ${fd(x.date)}${st!=='Today'?' · '+st:''}</span><h2>${esc(c.name)}</h2><p class="muted">${esc(unitLabel(b))} · Delight owner ${esc(pname(c.owner))} · RM ${esc(b.rm)} · <a href="#/customer/${c.id}">open 360 →</a></p>
  ${con.length?`<div class="note">⚠ Open concern: ${con.map(r=>esc(r.title)).join('; ')}. Keep this a wish — acknowledge, don’t pitch, and pass anything new to ${esc(pname(c.owner))}.</div>`:''}${c.dnd?`<div class="note">📵 ${esc(c.dnd)}</div>`:''}
  <div class="card"><h3>Context</h3><dl class="kv"><dt>Language · preference</dt><dd>${esc(c.language)} · ${esc(c.prefs)}</dd><dt>Household / work</dt><dd>${esc(pfVal(c,'occupation')||'—')}${pfVal(c,'company')?' at '+esc(pfVal(c,'company')):''}${c.coApplicant?' · spouse '+esc(c.coApplicant.split(' ')[0]):''}</dd><dt>Why they bought</dt><dd>${esc(pfVal(c,'purpose')||'—')}</dd><dt>Last wishes</dt><dd>${S.wishes.filter(w=>w.cust===c.id&&w.id!==x.id&&w.done).map(w=>esc(w.occ)+' '+fd(w.date)).join(', ')||'—'}</dd></dl>
   <div class="sec-t">Last interactions</div>${recent.map(m=>`<div class="small"><span class="muted">${fdt(m.at)} · ${esc(chIcon(m)[2])} · ${esc(pname(m.by))}</span> — ${esc(m.subject||m.summary)}</div>`).join('')||'<div class="small muted">None.</div>'}</div>
  ${ed?`<div class="row" style="margin:12px 0"><button class="btn" id="wCall">📞 Call (MCube)</button><button class="btn" id="wWa">💬 WhatsApp ${x.occ==='Birthday'?'birthday_wish':'anniversary_wish'}</button>${be('MCube click-to-call · Gallabox template')}</div>
  <div class="card"><h3>Log the wish</h3><div class="form"><label>Outcome<select class="inp" name="out">${opts(['Wished on call','WhatsApp wish sent','Wished in person','No answer — retry later','Not reachable / wrong number'],x.done?x.done.outcome:'Wished on call')}</select></label><label>Channel<select class="inp" name="ch">${opts(['Call','WhatsApp','In person'])}</select></label><label class="full">Conversation notes<textarea class="inp" name="notes" placeholder="What did they share? (family news, plans, feedback)">${esc(x.notes)}</textarea></label></div></div>
  ${prompts.length?`<details class="card" style="margin-top:12px" ${x.done?'':'open'}><summary style="cursor:pointer"><b>Only if it comes up naturally</b> <span class="muted small">· optional, never a questionnaire</span></summary>${prompts.slice(0,3).map(([k,q,l])=>`<div style="margin-top:10px"><div class="small">${esc(q)}</div><div class="row" style="margin-top:4px"><span class="tiny muted" style="width:150px">${l}</span>${k==='futureInterest'||k==='referralWilling'?`<select class="inp" name="p_${k}">${opts(k==='futureInterest'?['Yes','Maybe','No']:['Yes','Maybe','No'],'','— skip —')}</select>`:`<input class="inp grow" name="p_${k}" placeholder="skip if not mentioned">`}</div></div>`).join('')}</details>`:''}
  <div class="card" style="margin-top:12px"><h3>Anything to pass on?</h3>
   <label class="ck"><input type="checkbox" name="o_ref"> Mentioned someone looking for a home</label><div class="form o-ref hidden"><label>Name<input class="inp" name="rn"></label><label>Phone<input class="inp" name="rp"></label><label>Relation<select class="inp" name="rr">${opts(['Friend','Relative','Colleague','Neighbour'])}</select></label><label>Looking for<input class="inp" name="rl" placeholder="e.g. 2BHK near Porur"></label></div>
   <label class="ck"><input type="checkbox" name="o_fut"> Future purchase / investment interest</label><div class="o-fut hidden"><input class="inp" style="width:100%" name="ft" placeholder="e.g. 3BHK on OMR for parents, next year"></div>
   <label class="ck"><input type="checkbox" name="o_con"> Raised a concern</label><div class="o-con hidden"><input class="inp" style="width:100%" name="ct" placeholder="What is unresolved?"></div>
   <div class="form" style="margin-top:10px"><label>Follow-up by<select class="inp" name="fm">${memberOpts(c.owner,'— none needed —')}</select></label><label>Follow-up date<input class="inp" type="date" name="fd" value="${iso(MD(2))}"></label></div><div class="tiny muted">A follow-up is created for the Delight member automatically when you tick an opportunity.</div></div>
  <div class="acts"><button class="btn" data-x>Close</button><button class="btn pri" id="wSave">Save</button></div>`:'<div class="note" style="margin-top:12px">Read-only for your role.</div>'}`);
  if(!ed) return;
  const tog=(n,cls)=>{const cb=d.querySelector(`[name=${n}]`);cb.onchange=()=>d.querySelector(cls).classList.toggle('hidden',!cb.checked);};
  tog('o_ref','.o-ref');tog('o_fut','.o-fut');tog('o_con','.o-con');
  d.querySelector('#wCall').onclick=()=>toast(`Demo: dialling ${esc(c.phones[0].num)} via MCube from ext ${esc(me().ext)}. Log the outcome below.`);
  d.querySelector('#wWa').onclick=()=>{d.querySelector('[name=out]').value='WhatsApp wish sent';d.querySelector('[name=ch]').value='WhatsApp';toast('Demo: template selected — nothing is sent. Save to log it.');};
  d.querySelector('#wSave').onclick=()=>{
    const out=val(d,'out'),ch=val(d,'ch'),retry=/retry|reachable/.test(out);
    x.notes=val(d,'notes');
    if(retry) x.attempts.push({at:nowStr(),ch,outcome:out}); else x.done={at:nowStr(),by:SES.user,ch,outcome:out};
    S.comms.push({id:uid('MSG'),cust:c.id,booking:b.id,ch:ch==='WhatsApp'?'wa':'call',at:nowStr(),by:SES.user,dir:'out',dur:ch==='Call'&&!retry?'03:40':undefined,status:retry?'No answer':'Answered',summary:`${x.occ} wish — ${out}${x.notes?': '+x.notes:''}`,thread:ch==='WhatsApp'?[{me:true,t:x.occ==='Birthday'?`Dear ${c.name.split(' ')[0]}, warm birthday wishes from all of us at DRA Homes!`:`Dear ${c.name.split(' ')[0]}, happy anniversary from the DRA family!`}]:undefined});
    let upd=0; prompts.forEach(([k])=>{const v=val(d,'p_'+k); if(v){c.pf[k]={v,src:'confirmed',by:SES.user,at:nowStr(),stage:'Wish call'}; x.updates.push({field:k,to:v}); upd++;}});
    const fm=val(d,'fm'), fdv=val(d,'fd'); const mkF=(txt)=>{if(!fm) return null; const a={id:nextActId(),cust:c.id,booking:b.id,type:'followup',date:fdv,time:'11:00',mode:'Phone',assignee:fm,status:'Planned',remarks:txt,next:null,source:'Wish call',created:iso(TODAY),log:[{at:nowStr(),by:SES.user,text:'Created from '+x.occ.toLowerCase()+' wish '+x.id}]}; S.acts.push(a); return a.id;};
    if(val(d,'o_ref')&&val(d,'rn')){const r={id:'REF-'+(301+S.refs.length),referrer:c.id,refBooking:b.id,prospect:val(d,'rn'),prospectPhone:val(d,'rp')||'—',interest:'',date:iso(TODAY),source:'Wish call',member:fm||c.owner,sales:'',status:'Referred',program:'Friends & family',relation:val(d,'rr'),consent:false,lastContact:iso(TODAY),nextFollow:fdv,siteVisit:{status:'Not yet'},booking:null,payout:{status:'Not due',amount:0},history:[{at:nowStr(),by:SES.user,text:'Mentioned during '+x.occ.toLowerCase()+' wish. Looking for: '+(val(d,'rl')||'—')+'. Consent to contact not yet taken.'}]};S.refs.unshift(r);x.opps.push({type:'Referral',text:`${r.prospect} (${r.relation}) — ${val(d,'rl')||'looking for a home'}`,refId:r.id,actId:mkF(`Call ${r.prospect}'s referrer to take consent, then contact (${r.id})`)});}
    if(val(d,'o_fut')&&val(d,'ft')){c.pf.futureInterest={v:'Yes — '+val(d,'ft'),src:'confirmed',by:SES.user,at:nowStr(),stage:'Wish call'};x.updates.push({field:'futureInterest',to:val(d,'ft')});x.opps.push({type:'Future purchase',text:val(d,'ft'),actId:mkF('Future purchase interest from wish: '+val(d,'ft'))});}
    if(val(d,'o_con')&&val(d,'ct')){const r={id:'DLR-'+(201+S.reqs.length),cust:c.id,booking:b.id,cat:'Other',source:'Wish call',team:'Delight Team',assignee:fm||c.owner,status:'Open',raised:iso(TODAY),due:iso(MD(2)),level:1,title:val(d,'ct'),extRef:'',history:[{at:nowStr(),by:SES.user,text:'Raised during '+x.occ.toLowerCase()+' wish'}]};S.reqs.unshift(r);x.opps.push({type:'Concern',text:val(d,'ct'),actId:null});}
    audit(`Wish ${x.id} ${out}`); save(); closeOv(); toast(`${retry?'Attempt logged — stays in Pending':'Wish completed'}${upd?' · '+upd+' profile field(s) enriched':''}${x.opps.length?' · opportunities passed on':''}`); render();
  };
}

/* ---- AI insights ---- */
PAGES.intel=function(el){
  const q=ROUTE.q; let L=S.ai.slice();
  if(q.kind) L=L.filter(a=>a.kind===q.kind); if(q.st) L=L.filter(a=>a.status===q.st); else L=L.filter(a=>a.status==='Suggested'); if(q.ch) L=L.filter(a=>a.src.ch===q.ch); if(q.hist==='1') L=L.filter(a=>a.hist);
  if(role()==='member') L=L.filter(a=>cust(a.cust).owner===SES.user||q.scope==='all');
  L.sort((a,b)=>b.conf-a.conf);
  const n=f=>S.ai.filter(f).length;
  let h=pageHeader('AI insights from conversations','PMB reads MCube calls (with CallQC transcripts), Gallabox WhatsApp and Outlook email — including history from before go-live — and suggests what the customer has told us. A person confirms or dismisses every suggestion.');
  h+=`<div class="note info">Live today: “Spotted by PMB” suggests <b>referrals</b> from messages (Accept / Dismiss). Proposed: the same pattern for requirements, preferences, budgets, amenities, future purchase, corporate networks, satisfaction and concerns. ${be('LLM extraction job + backfill of historical communications')}</div>`;
  h+=`<div class="grid g5">`+kpi(n(a=>a.status==='Suggested'),'To review','suggestions','intel')+kpi(n(a=>a.kind==='future'),'Future purchase','signals','intel?kind=future')+kpi(n(a=>a.kind==='referral'||a.kind==='corporate'),'Referral / corporate','signals','intel?kind=referral')+kpi(n(a=>a.kind==='concern'&&a.status!=='Dismissed'),'Concerns','unresolved signals','intel?kind=concern','red')+kpi(n(a=>a.hist),'From historical comms','before go-live','intel?hist=1&st=')+`</div>`;
  h+=`<div class="filters" style="margin-top:14px"><select class="inp" id="ik">${opts(['future','config','location','budget','amenity','referral','corporate','satisfaction','concern','preference'],q.kind||'','All kinds')}</select><select class="inp" id="is">${opts(['Suggested','Confirmed','Dismissed'],q.st||'','Suggested')}</select><select class="inp" id="ic">${opts(Object.keys(CH_LABEL).map(k=>({v:k,l:CH_LABEL[k]})),q.ch||'','All sources')}</select><label class="ck"><input type="checkbox" id="ih" ${q.hist==='1'?'checked':''}> Historical only</label><button class="btn sm" id="rescan">↻ Re-scan communications</button></div>`;
  h+=L.map(a=>{const c=cust(a.cust);return `<div class="card" data-cust="${c.id}" style="cursor:pointer"><div class="small muted" style="margin-bottom:4px"><b style="color:var(--ink)">${esc(c.name)}</b> · ${esc(unitLabel(c.bookings[0]))} · owner ${esc(pname(c.owner))}</div>${aiRowHtml(a)}</div>`;}).join('')||'<div class="card empty">No suggestions for these filters.</div>';
  el.innerHTML=h; const g=s=>el.querySelector(s);
  g('#ik').onchange=e=>setQ('kind',e.target.value); g('#is').onchange=e=>setQ('st',e.target.value); g('#ic').onchange=e=>setQ('ch',e.target.value); g('#ih').onchange=e=>setQ('hist',e.target.checked?'1':'');
  g('#rescan').onclick=()=>toast('Demo: in PMB this runs nightly over new and historical calls, CallQC transcripts, WhatsApp and email.');
  wireAI(el);
};

/* ---- Launch intelligence ---- */
function scoreFor(c,L){
  const ev=[], txt=k=>String(pfVal(c,k)||'').toLowerCase(), ais=S.ai.filter(a=>a.cust===c.id&&a.status!=='Dismissed');
  const allText=(k)=>[txt(k)].concat(ais.filter(a=>a.field===k).map(a=>a.value.toLowerCase()));
  const evid=(k,label)=>{const v=c.pf[k];if(v&&v.src==='confirmed') ev.push({t:`${label}: ${v.v}`,src:'confirmed',ref:v.ref||v.stage});ais.filter(a=>a.field===k).forEach(a=>ev.push({t:`${label}: ${a.value}`,src:'ai',ref:`${CH_LABEL[a.src.ch]} · ${a.src.ref} · ${fd(a.src.at)}`,quote:a.src.quote,id:a.id,status:a.status}));};
  let compat=0;
  const locHit=allText('prefLocation').concat(allText('locality'),allText('workLocation'),[txt('residence')],ais.filter(a=>a.kind==='corporate'||a.kind==='future').map(a=>a.value.toLowerCase())).some(t=>L.keys.some(k=>t.includes(k)));
  if(locHit){compat+=35; evid('prefLocation','Preferred location');}
  const cfgHit=allText('prefConfig').concat(ais.filter(a=>a.kind==='future').map(a=>a.value.toLowerCase())).some(t=>L.configs.some(k=>t.includes(k.toLowerCase().replace('bhk',' bhk'))||t.includes(k.toLowerCase())))||(L.configs.includes('4BHK')&&allText('prefConfig').some(t=>t.includes('villa')));
  if(cfgHit){compat+=25; evid('prefConfig','Configuration');}
  const bud=allText('budget').join(' '); const nums=(bud.match(/[\d.]+/g)||[]).map(Number); let budHit=false;
  if(nums.length){const cr=/cr/.test(bud), lo=nums[0]*(cr?1e7:1e5), hi=(nums[1]||nums[0])*(cr?1e7:1e5); budHit=hi>=L.min&&lo<=L.max;} else { budHit=c.bookings.some(b=>b.value*1.2>=L.min&&b.value*0.8<=L.max); if(budHit) ev.push({t:`Current home value ${money(c.bookings[0].value)} fits ${L.name} price band`,src:'workhall'}); }
  if(budHit){compat+=25; evid('budget','Budget');}
  const am=allText('amenities').join(' '); const amHits=L.amen.filter(a=>am.includes(a.toLowerCase().split(' ')[0]));
  if(amHits.length){compat+=Math.min(15,amHits.length*8); evid('amenities','Amenities');}
  let repeat=0; const fut=allText('futureInterest').join(' ');
  if(/yes/.test(fut)){repeat+=40; evid('futureInterest','Future purchase');} else if(/maybe/.test(fut)){repeat+=20; evid('futureInterest','Future purchase');}
  if(/invest|both/i.test(pfVal(c,'purpose'))){repeat+=15; ev.push({t:'Bought to '+pfVal(c,'purpose').toLowerCase(),src:'confirmed',ref:c.pf.purpose.stage});}
  if(c.bookings.length>1||pfVal(c,'history')){repeat+=20; ev.push({t:`Repeat buyer: ${c.bookings.length>1?c.bookings.length+' current bookings':''}${pfVal(c,'history')?' · earlier '+pfVal(c,'history'):''}`,src:pfVal(c,'history')?'erp':'workhall'});}
  if(pfVal(c,'grade')==='A') repeat+=10;
  let refp=0; const will=allText('referralWilling').join(' ');
  if(/yes/.test(will)){refp+=35; evid('referralWilling','Referral willingness');} else if(/maybe/.test(will)) refp+=15;
  const past=S.refs.filter(r=>r.referrer===c.id); if(past.length){refp+=Math.min(30,past.length*15); ev.push({t:`Has referred ${past.length} before (${past.filter(r=>r.status==='Booked').length} booked)`,src:'confirmed',ref:'Referrals'});}
  if(allText('network').some(Boolean)||allText('prospects').some(Boolean)){refp+=20; evid('network','Network'); evid('prospects','Known prospects');}
  if(ais.some(a=>a.kind==='satisfaction'&&a.status!=='Dismissed')) refp+=10;
  const co=pfVal(c,'company'), coN=S.customers.filter(x=>pfVal(x,'company')===co).length;
  const corp=co&&co!=='Self-employed'&&coN>=3?{co,n:coN}:null; if(corp){refp+=10; ev.push({t:`${co}: ${coN} DRA customers in this demo set (ERP audit: 42 employers have 5+)`,src:'erp'});}
  compat=Math.min(100,compat); repeat=Math.min(100,repeat); refp=Math.min(100,refp);
  const con=openConcerns(c), hold=con.length>0;
  let score=Math.round(compat*0.45+repeat*0.3+refp*0.25); if(hold) score=Math.round(score*0.5);
  const reasons=[]; if(compat>=60) reasons.push(`strong fit with ${L.name}`); if(repeat>=40) reasons.push('expressed interest in another purchase'); if(refp>=40) reasons.push('likely to refer'); if(corp) reasons.push(`corporate cluster at ${co}`);
  let action;
  if(hold) action=`Hold outreach — resolve “${con[0].title}” first (${pname(c.owner)})`;
  else if(compat>=60&&repeat>=40) action=`${pname(c.owner)} to invite to ${L.name} pre-offer${c.dnd?' on WhatsApp (no calls)':' by call, then brochure on WhatsApp'}`;
  else if(refp>=40||corp) action=`Ask for referrals${corp?' among '+co+' colleagues':''} with ${L.name} details${c.dnd?' (WhatsApp only)':''}`;
  else if(compat>=40) action=`Share ${L.name} launch update on WhatsApp`;
  else action='No outreach for this launch';
  return {c,score,compat,repeat,refp,corp,hold,con,reasons,action,ev};
}
PAGES.launch=function(el){
  const q=ROUTE.q, L=LAUNCHES.find(x=>x.id===q.l), gen=q.gen==='1'&&L;
  let h=pageHeader('Launch intelligence','Pick a launch and PMB ranks every existing buyer for repeat purchase, referral and corporate potential — using profile data, ERP history and what customers said in past conversations.');
  h+=auditStrip();
  h+=`<div class="grid g3">${LAUNCHES.map(x=>`<div class="kpi ${L&&L.id===x.id?'':''}" style="${L&&L.id===x.id?'border-color:var(--brand2);box-shadow:0 0 0 1px var(--brand2)':''}" data-pick="${x.id}"><div class="row between"><b style="font-family:var(--serif);font-size:20px">${x.name}</b><span class="tag grey">fictional</span></div><div class="small">${x.loc} · ${x.configs.join(' / ')} · ${money(x.min/1e5).replace('Rs ','₹')}–${money(x.max/1e5).replace('Rs ','')} L</div><div class="tiny muted">${x.amen.join(' · ')} · launches ${fd(iso(MD(x.launch)))}</div></div>`).join('')}</div>`;
  if(L) h+=`<div class="row" style="margin:14px 0"><button class="btn pri" id="gen">✦ Generate ranked opportunity list for ${L.name}</button><span class="muted small">Uses confirmed + AI-suggested data. Respects 📵 preferences and open concerns.</span></div>`;
  if(gen){
    const R=S.customers.map(c=>scoreFor(c,L)).filter(r=>r.score>0||r.hold).sort((a,b)=>b.score-a.score);
    h+=`<div class="row between" style="margin-bottom:8px"><b>${R.length} customers ranked for ${L.name}</b><div class="row"><button class="btn sm" id="lexp">Export CSV</button><button class="btn sm warn" id="inv">Add top 5 to Pre-offer invite list</button>${be('writes to live Pre-offer invites')}</div></div>`;
    h+=`<div class="tbl-wrap"><table id="lTbl"><tr><th>#</th><th>Customer · booking</th><th>Score</th><th>Project fit</th><th>Repeat</th><th>Referral</th><th>Corporate</th><th style="min-width:300px">Why prioritised · evidence</th><th>Recommended next action</th><th class="noexp"></th></tr>${R.map((r,i)=>{const c=r.c;return `<tr><td>${i+1}</td><td><b class="click" data-cust="${c.id}" style="cursor:pointer">${esc(c.name)}</b><div class="sub">${c.bookings.map(b=>esc(unitLabel(b))+' · '+b.cfg).join('<br>')}</div><div class="sub">${esc(pfVal(c,'occupation'))}${c.dnd?' · 📵':''}</div></td><td><b style="font-family:var(--serif);font-size:20px;color:${r.hold?'var(--red)':'var(--brand2)'}">${r.score}</b>${r.hold?'<div><span class="tag red">hold</span></div>':''}</td><td>${bar(r.compat)}</td><td>${bar(r.repeat)}</td><td>${bar(r.refp)}</td><td class="small">${r.corp?`<span class="tag amber">${esc(r.corp.co)} · ${r.corp.n}</span>`:'—'}</td><td class="small">${r.reasons.length?'<b>'+esc(r.reasons.join(' · '))+'</b>':''}${r.ev.slice(0,4).map(e=>`<div style="margin-top:3px">${srcTag(e.src)} ${esc(e.t)}${e.ref?`<div class="tiny muted">↳ ${esc(e.ref)}</div>`:''}${e.quote?`<div class="tiny muted"><i>${esc(e.quote)}</i></div>`:''}</div>`).join('')}${r.hold?`<div class="tag red" style="margin-top:4px;white-space:normal">Open concern: ${esc(r.con[0].title)}</div>`:''}</td><td class="small">${esc(r.action)}</td><td class="noexp">${r.hold||!can('edit')?'':`<button class="btn sm" data-assign="${c.id}">Assign outreach</button>`}</td></tr>`;}).join('')}</table></div>`;
    h+=`<div class="muted small" style="margin-top:8px">Score = 45% project fit (location, configuration, budget, amenities) + 30% repeat purchase + 25% referral potential; halved when a service concern is open. Weights are a proposal for the Delight Head to tune.</div>`;
  } else if(!L) h+=`<div class="card empty" style="margin-top:14px">Select a launch above.</div>`;
  el.innerHTML=h; const g=s=>el.querySelector(s);
  el.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>go('launch',{l:b.dataset.pick}));
  if(g('#gen')) g('#gen').onclick=()=>{g('#gen').textContent='✦ Scanning profiles, ERP history and conversations…';setTimeout(()=>go('launch',{l:L.id,gen:'1'}),650);};
  if(g('#lexp')) g('#lexp').onclick=()=>tableCSV(g('#lTbl'),'launch_opportunities_'+L.name.replace(/\s+/g,'_')+'.csv');
  if(g('#inv')) g('#inv').onclick=()=>{const R=S.customers.map(c=>scoreFor(c,L)).filter(r=>!r.hold).sort((a,b)=>b.score-a.score).slice(0,5);toast('Demo: '+R.map(r=>esc(r.c.name.split(' ')[0])).join(', ')+' added to the '+L.name+' pre-offer invite list.');};
  el.querySelectorAll('[data-assign]').forEach(b=>b.onclick=()=>{const c=cust(b.dataset.assign),r=scoreFor(c,L);const a={id:nextActId(),cust:c.id,booking:c.bookings[0].id,type:'referralcall',date:iso(MD(1)),time:'11:00',mode:c.dnd?'WhatsApp':'Phone',assignee:c.owner,status:'Planned',remarks:`${L.name} launch: ${r.action}`,next:null,source:'Launch intelligence',created:iso(TODAY),log:[{at:nowStr(),by:SES.user,text:'Assigned from launch intelligence ('+L.name+', score '+r.score+')'}]};S.acts.push(a);save();toast('Outreach assigned to '+esc(pname(c.owner))+' for tomorrow');b.disabled=true;b.textContent='Assigned ✓';});
};
const bar=v=>`<div class="row" style="gap:6px;flex-wrap:nowrap"><div class="bar" style="width:60px"><i style="width:${v}%"></i></div><span class="tiny">${v}</span></div>`;

/* ---- requirement map additions (2 Dec 2026) ---- */
(function(){
  const upd={'DLT-60':['AV','Live: Delight → Referrals → Add a referral (name, phone, program, referred by, relation, follow-up, looking for, consent).'],'DLT-61':['EN','Live stages Referred → Contacted → Solid lead → Visit agreed → Booked; site visits tab; “gone quiet 14+ days”. Booking conversion link to ERP still to confirm.'],'DLT-63':['EN','Live: Delight Overview funnel + “Who refers: why they bought”.'],'DLT-23':['NEW','Still missing on 2 Dec 2026: no DOB / anniversary in PMB; festival wishes go out as bulk marketing email.'],'DLT-10':['EN','Live Delight Overview (ready to ask, asks, referrals, visits, pre-offer, Workhall journey).']};
  REQS.forEach(r=>{if(upd[r.id]){r.pmb=upd[r.id][0];r.ev=upd[r.id][1];}});
  REQS.push(
   {id:'DLT-100',page:'Customer 360',f:'Customer profile reusing Workhall + ERP data (occupation, company, designation, residence, grade, lead source, historical bookings)',p:'Profile without re-asking the customer.',pmb:'EN',ev:'Live First Meet panel holds why they bought, household, occupation, happy to be asked. ERP fields from the completed DB audit are not in PMB.',be:'ERP → PMB field feed.'},
   {id:'DLT-101',page:'Customer 360',f:'Progressive profile capture at any touchpoint (locality, work location, industry, income band, purpose, budget, preferences, future interest, referral network)',p:'Profile grows over the journey, not only at First Meet.',pmb:'NEW',ev:'',be:'Profile fields + history (who, when, touchpoint).'},
   {id:'DLT-102',page:'Customer 360',f:'Source badges: Workhall · ERP · Confirmed · AI suggested',p:'Users know what to trust.',pmb:'NEW',ev:'',be:'Field-level provenance.'},
   {id:'DLT-103',page:'Customer wishes',f:'Customer Wishes role and desk for Rekha (today, upcoming, pending, missed, completed)',p:'Wishes get a dedicated owner and are never missed.',pmb:'NEW',ev:'No wishes workflow, DOB or anniversary in PMB on 2 Dec 2026. Rekha answers Delight-line calls today.',be:'Role + DOB/anniversary source + daily list.'},
   {id:'DLT-104',page:'Customer wishes',f:'Wish panel: context, call / WhatsApp, notes, light-touch profile prompts, opportunity hand-off with follow-up to Delight member',p:'Warm conversation that enriches the profile without a sales pitch.',pmb:'NEW',ev:'',be:'MCube click-to-call, Gallabox templates, follow-up creation.'},
   {id:'DLT-105',page:'Customer wishes',f:'Delight Head wishes monitor (completion, on-time, interactions, profile enrichment, opportunities)',p:'Head visibility.',pmb:'NEW',ev:'',be:'Aggregations.'},
   {id:'DLT-106',page:'AI insights',f:'AI extraction of requirements, preferences, budget, amenities, future interest, referrals, satisfaction and concerns from calls/CallQC, WhatsApp and email — with source, date and quote; confirm / dismiss',p:'Use what customers already told us.',pmb:'EN',ev:'Live “Spotted by PMB” does this for referral mentions only (quote, channel, date, Accept/Dismiss).',be:'Extraction job + backfill of historical communications.'},
   {id:'DLT-107',page:'Launch intelligence',f:'One-click ranked customer list per launch (fit, repeat, referral, corporate, evidence, next action; respects DND and open concerns)',p:'Target the right buyers at launch.',pmb:'EN',ev:'Live Pre-offer holds launches and manual invites (none yet).',be:'Scoring service + write to Pre-offer invites.'},
   {id:'DLT-108',page:'Referrals',f:'Referral follow-up tracking: program, relation, consent, last contact, next follow-up, gone-quiet, source incl. wish call / AI spotted',p:'No referral goes cold.',pmb:'EN',ev:'Most fields live in Add a referral; next-follow-up queue and wish-call source are new.',be:'Small extension.'},
   {id:'DLT-109',page:'Customer 360',f:'Communication preference (e.g. no promotional calls) honoured in all outreach',p:'Respect customers.',pmb:'PC',ev:'Where to store DND preference to be confirmed.',be:'Preference field enforced in queues.'}
  );
})();
