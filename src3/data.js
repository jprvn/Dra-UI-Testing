/* ===== Fictional demo data. Staff names mirror live PMB Delight; buyers, numbers and launches are invented. ===== */
const TODAY=(()=>{const d=new Date();d.setHours(0,0,0,0);return d;})();
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const MD=o=>{const d=new Date(TODAY);d.setDate(d.getDate()+o);return d;};
const D=(o,t)=>iso(MD(o))+(t?'T'+t:'');
const DATA_VERSION=5;

const STAFF={mani:'Manikandan Devaraj',vignesh:'Vigneshwaran P',david:'David M',varadh:'Varadharaj K',afthab:'Mohamed Afthab M',madhu:'Madhubalan',rekha:'Rekha',head:'Delight Head'};
const MEMBERS=['mani','vignesh','david','varadh','afthab','madhu'];
const PERSONAS=[
  {id:'afthab',role:'member',label:'Mohamed Afthab M — Delight member (as live today)',ini:'MA',ext:'No extension'},
  {id:'rekha',role:'wishes',label:'Rekha — Customer wishes (Phase 2 role)',ini:'RE',ext:'ext 458'},
  {id:'head',role:'head',label:'Delight Head — team view (Phase 2)',ini:'DH',ext:'No extension'}
];
const WH_STAGES=['Booking Form','Approved','Allotment Sent','Agreement','Deferment','Customization','TPA / NOC','Registered','Handed Over'];
const RMS=['Sowmiya D','Hariprabhu','Angel Monesha Rani','Rajalakshmi S','Keerthana G D'];
const PROGRAMS=['Friends & family','Investor circle','Pre-offer'];
const REF_STAGES=['Captured','Contacted','Solid lead','Visit agreed','Visit done','Booked','Signed','Closed'];

function seedData(){
  let ph=0; const phone=()=>'+91 90000 '+String(20101+(ph++)*41).padStart(5,'0');
  // name, project, block, flat, cfg, stageIdx, paid, fund, fmBy, why, occupation, livesIn
  const R=[
   ['Karthik Ramanathan','DRA POLARIS','TOWER A','1104','3BHK',8,100,'Loan','afthab','To live in','Software engineer','INDIA'],
   ['Meenakshi Sundaram','DRA ASTRA','','605','2BHK',3,42,'Loan','mani','','',  'INDIA'],
   ['Arvind Prasad','DRA iHEART','BLOCK B','908','3BHK',7,96,'Own Fund','varadh','Both','Doctor','INDIA'],
   ['Priya Venkatesh','DRA MARINA 100','CORAL','702','3BHK',8,100,'Own Fund','afthab','To invest','Finance manager','UAE'],
   ['Suresh Babu K','DRA VENKAT RICHBURG','EBONY','312','2BHK',6,88,'Loan','mani','To live in','','INDIA'],
   ['Fathima Begum','DRA SKYLANTIS','BLOCK-2','1003','2BHK',3,35,'Loan','vignesh','','','INDIA'],
   ['Rahul Krishnan','DRA TRINITY','','702','3BHK',8,100,'Loan','madhu','To live in','Plant manager','INDIA'],
   ['Anitha Raghavan','DRA BEENA CLOVER','BLOCK 3','205','2BHK',7,97,'Own Fund','david','','','INDIA'],
   ['Mohammed Irfan','DRA SECURA PHASE 2','','18','PLOT',8,100,'Own Fund','mani','To live in','Business owner','INDIA'],
   ['Deepa Natarajan','DRA HARMONY','','1304','3BHK',8,100,'Loan','varadh','Both','Bank manager','INDIA'],
   ['Gokul Srinivasan','DRA ASTRA','','1102','3BHK',6,72,'Loan','vignesh','To live in','Engineering manager','INDIA'],
   ['Revathi Chandrasekar','DRA COVE','','504','3BHK',8,100,'Own Fund','afthab','To invest','Consultant','INDIA'],
   ['Vignesh Kumar S','DRA MARINA 100','CORAL','1201','2BHK',2,18,'Loan','madhu','','','INDIA'],
   ['Sangeetha Murali','DRA URBANIA','','105','2BHK',8,100,'Loan','afthab','To live in','Teacher','INDIA'],
   ['Balaji Thirumalai','DRA SKYLANTIS','BLOCK-1','802','3BHK',6,81,'Loan','varadh','','','INDIA'],
   ['Nithya Ganesan','DRA TRINITY','','1005','2BHK',8,100,'Own Fund','vignesh','To invest','Product manager','Singapore'],
   ['Prakash Rao','DRA VENKAT RICHBURG','EBONY','108','2BHK',1,10,'Loan','david','','','INDIA'],
   ['Kavitha Selvaraj','DRA COVE','','302','2BHK',8,100,'Own Fund','madhu','Both','Textile exporter','INDIA'],
   ['Senthil Kumar P','DRA SECURA PHASE 1','','15','PLOT',8,100,'Loan','mani','To live in','Logistics manager','INDIA'],
   ['Janani Iyer','DRA POLARIS','TOWER A','1502','3BHK',7,95,'Loan','vignesh','','','INDIA'],
   ['Harish Chandran','DRA ASTRA','','905','3BHK',8,100,'Own Fund','varadh','To live in','Surgeon','INDIA'],
   ['Lakshmi Narasimhan','DRA BEENA CLOVER','BLOCK 1','402','2BHK',3,30,'Loan','david','','','INDIA'],
   ['Ashok Kumar R','DRA COVE','','707','3BHK',8,100,'Loan','mani','To live in','Production head','INDIA'],
   ['Sowmya Raghunathan','DRA HARMONY','','509','2BHK',8,100,'Own Fund','david','To invest','Data scientist','INDIA'],
   ['Dinesh Babu V','DRA URBANIA','','107','2BHK',8,100,'Loan','afthab','','','INDIA'],
   ['Meera Krishnan','DRA SECURA PHASE 2','','33','PLOT',8,99,'Loan','afthab','Both','Architect','INDIA']
  ];
  const cos=['Kaveri Infotech','Bluefin Analytics','Sri Ranga Hospitals','Apex Cooperative Bank','Coromandel Auto Parts','Marina Logistics','Self-employed','Tamil Nadu Govt'];
  const coIdx=[0,1,2,3,0,0,4,6,6,3,0,0,1,7,4,1,7,6,5,0,2,4,4,1,0,6];
  const res=['Velachery','Adyar','Anna Nagar','Dubai','Porur','Pallikaranai','Sholinganallur','Mylapore','Tambaram','Medavakkam','Perungudi','Besant Nagar','Guindy','Kodambakkam','Ambattur','Singapore','Nungambakkam','Royapettah','Chromepet','Thoraipakkam','Vadapalani','KK Nagar','Ashok Nagar','Madipakkam','Pammal','Mogappair'];
  const dobOff=[3,-2,0,25,-7,40,2,1,-4,0,9,-1,14,-9,5,60,-3,11,30,7,-12,0,-5,4,18,-6], annOff=[1,null,0,null,-3,null,6,null,-1,13,null,-6,null,8,null,-2,null,0,null,null,10,null,2,null,-10,5];
  const md=o=>{const d=MD(o);return String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
  let bof=1600;
  const buyers=R.map((r,i)=>{
    const [name,proj,block,flat,cfg,st,paid,fund,fm,why,occ,lives]=r; const id='B'+String(i+1).padStart(2,'0');
    const b={id,name,livesIn:lives,phones:[phone()].concat(i%4===2?[phone()]:[]),email:name.split(' ')[0].toLowerCase()+'.demo'+(i+1)+'@example.com',addr:(10+i)+', '+res[i]+' Main Road, Chennai',
      bookings:[{bof:'BOF_D'+(bof++),project:proj,block,flat,cfg,stage:st,paid,fund,booked:D(-(120+i*31)),rm:RMS[i%5],cohort:i%5===0?'Investor':'Regular',value:5200000+((i*7919)%70)*100000}],
      looked:fm, fmBy:st>=2||paid>=30?fm:null, fmDate:st>=2?D(-(90+i*20)):null,
      why, household:why?['Couple, two school-going children','Couple','Joint family, parents','Single, parents in Madurai'][i%4]:'', occupation:occ, happy:why&&i%3!==2, fmNote:why?['Loved the clubhouse; wants regular construction updates.','Investing for rental; prefers email.','Parents will move in; senior-friendly needs.','Looking at a second home later.'][i%4]:'',
      dob:md(dobOff[i]),ann:annOff[i]===null?null:md(annOff[i]),dnd:i===13?'No promotional calls — WhatsApp only (customer request)':null,notes:[],pf:{}};
    const set=(k,v,src,ex)=>{b.pf[k]=Object.assign({v,src,at:D(-200+i)},ex||{});};
    set('company',cos[coIdx[i]],'erp'); set('designation',['Manager','Senior','Lead','Director','Officer'][i%5],'erp'); set('residence',res[i],'erp');
    set('grade',['A','B','A','C','B'][i%5],'erp'); set('leadSource',['Referral','Walk-in','Digital','Channel partner','Employee referral','Referral'][i%6],'erp');
    if(occ) set('occupation',occ,'confirmed',{by:fm,stage:'First Meet'}); else set('occupation',['Software engineer','Analyst','Manager'][i%3],'erp');
    if([2,6,11,17,22].includes(i)) set('history',['DRA BLISS · 2016 · 2BHK','DRA GOKULAM · 2018 · 3BHK','DRA JAYAM · 2014 · 2BHK','DRA PARADISE · 2019 · 2BHK','DRA SUBRAMANYA · 2017 · 3BHK'][[2,6,11,17,22].indexOf(i)],'erp');
    if(why) set('purpose',why,'confirmed',{by:fm,stage:'First Meet'});
    if(b.happy) set('referralWilling','Yes','confirmed',{by:fm,stage:'First Meet'});
    if(i===2) b.bookings.push({bof:'BOF_D'+(bof++),project:'DRA iHEART',block:'BLOCK B',flat:'909',cfg:'2BHK',stage:6,paid:70,fund:'Loan',booked:D(-200),rm:RMS[2],cohort:'Investor',value:6100000});
    return b;
  });
  const B=id=>buyers.find(x=>x.id===id);
  // ask status (live rule: First Meet done + time/payment since + never asked)
  buyers.forEach((b,i)=>{b.ask=!b.fmBy?'—':(b.bookings[0].paid<50?'Still paying':(i%5===4?'Asked':'Ready to ask'));});

  /* communications (timeline + Delight line) */
  let mid=1; const comms=[];
  const M=(bid,ch,dir,off,time,by,title,body,extra)=>comms.push(Object.assign({id:'M'+(mid++),buyer:bid,ch,dir,at:D(off,time),by,title,body:body||''},extra||{}));
  buyers.forEach((b,i)=>{
    const o=b.looked;
    M(b.id,'email','out',-23,'15:45','DRA','Your Diwali Referral Rewards Are Here!','Dear '+b.name+',\n\nThis Diwali, share happiness: refer your friends and family to DRA Homes.\n\nRegards, DRA Homes');
    if(b.fmBy) M(b.id,'call','out',-(60+i*7),'11:20',o,'First Meet appointment fixed','',{dur:'04:12',line:'delight'});
    if(i%3===0) M(b.id,'wa','in',-(i%9+1),'18:30',o,['Is my registration date fixed?','Thank you for the quick help!','Can you share the maintenance details?','When is the community meet?'][i%4],'',{line:'delight'});
    if(i%4===1) M(b.id,'call','in',-(i%6+1),'12:10',i%8===1?null:o,'Inbound · '+['asked about EB name transfer','asked for JI date','wanted parking allotment','called about loan disbursement'][i%4],'',{dur:i%8===1?'00:00':'02:31',status:i%8===1?'Caller hung up':'Answered',line:'delight'});
  });
  /* AI: "Spotted by PMB" — live for referral mentions; Phase 2 adds the other kinds */
  let n=1; const ai=[];
  const A=(bid,kind,field,value,ch,off,by,quote,conf,status)=>ai.push({id:'SP'+String(n++).padStart(3,'0'),buyer:bid,kind,field,value,ch,ref:{call:'MCube call #',callqc:'CallQC #',wa:'Gallabox conv #',email:'Outlook msg #'}[ch]+(48100+n*37),at:D(off,'11:20'),by,quote,conf,status:status||'New',hist:off<-60});
  A('B07','referral','prospects','Brother-in-law looking for a villa in Medavakkam','wa',-12,'madhu','“My brother-in-law is searching for a villa around Medavakkam, do you have anything coming up?”',88);
  A('B23','referral','prospects','Colleague at Coromandel Auto Parts wants a 2BHK','call',-9,'mani','“My colleague at Coromandel is looking for a 2 BHK, can I give him your number?”',83);
  A('B04','referral','network','NRI colleagues in Dubai asking about Chennai investment','email',-95,'afthab','“A few colleagues here in Dubai keep asking me about investing in Chennai. Can you share details I can forward?”',81);
  A('B11','corporate','network','Office moving to Sholinganallur; colleagues want flats nearby','email',-40,'vignesh','“Our office is shifting to Sholinganallur next year and several colleagues are asking where to buy nearby.”',85);
  A('B01','future','futureInterest','Yes — 3BHK near OMR for parents, in 1–2 years','callqc',-420,'afthab','“…in a year or two we may want a 3 BHK near OMR for my parents, something with a pool and lifts that suit senior citizens.”',86);
  A('B01','requirement','prefConfig','3BHK','callqc',-420,'afthab','“…a 3 BHK near OMR…”',84);
  A('B01','requirement','prefLocation','OMR','callqc',-420,'afthab','“…near OMR…”',82);
  A('B01','requirement','amenities','Pool, senior-friendly lifts','callqc',-420,'afthab','“…a pool and lifts that suit senior citizens.”',78);
  A('B12','future','futureInterest','Yes — investment, 3BHK on OMR','call',-210,'afthab','“If you launch something on OMR with a gym and clubhouse, around one to 1.2 crore, call me first.”',87);
  A('B12','requirement','budget','₹1–1.2 Cr','call',-210,'afthab','“…around one to 1.2 crore…”',80);
  A('B12','requirement','amenities','Gym, clubhouse','call',-210,'afthab','“…with a gym and clubhouse…”',77);
  A('B12','requirement','prefLocation','OMR','call',-210,'afthab','“…something on OMR…”',83);
  A('B18','future','futureInterest','Yes — 2BHK for daughter near Thoraipakkam','wa',-30,'madhu','“My daughter is joining a company in Thoraipakkam, we may look for a 2 BHK there.”',84);
  A('B18','requirement','prefLocation','Thoraipakkam','wa',-30,'madhu','“…a 2 BHK there (Thoraipakkam).”',80);
  A('B21','satisfaction','','Very satisfied with handover; offered to refer','email',-18,'varadh','“Thank you for the smooth handover. I will definitely recommend DRA to my friends.”',90);
  A('B03','future','futureInterest','Maybe — 4BHK villa upgrade in 2027','callqc',-150,'varadh','“We are thinking of moving to a villa, maybe 4 bedrooms, around 2027.”',72);
  A('B03','requirement','prefConfig','4BHK villa','callqc',-150,'varadh','“…a villa, maybe 4 bedrooms…”',75);
  A('B10','requirement','prefLocation','Medavakkam','call',-300,'varadh','“If you do villas near Medavakkam, my parents would be interested.”',70);
  A('B16','future','futureInterest','Yes — rental investment in IT corridor','email',-55,'vignesh','“I’d like another apartment for rental income near the IT corridor.”',82);
  A('B16','requirement','prefLocation','IT corridor (OMR)','email',-55,'vignesh','“…near the IT corridor.”',76);
  A('B09','concern','','Repeat seepage complaint, unhappy with resolution','callqc',-6,'mani','“This is the second time, the seepage is still not fixed. I am very disappointed.” (CallQC sentiment: negative)',93);
  A('B06','concern','','Unhappy about registration delay','wa',-3,'vignesh','“It has been weeks and the registration date is still not fixed.”',88);
  A('B14','preference','','No promotional calls — WhatsApp only','wa',-70,'afthab','“Please don’t call me for offers, WhatsApp is fine.”',95,'Accepted');
  A('B24','future','futureInterest','Maybe — plot near Pammal for parents','call',-25,'david','“We might look at a small plot near Pammal for my parents next year.”',68);

  /* referrals, asks, visits (live structure) */
  const refs=[], asks=[], visits=[]; let rid=1;
  const F=(bid,friend,program,relation,stage,off,member,looking,consent,source,lastOff)=>{const r={id:'R'+String(rid++).padStart(2,'0'),friend,phone:'+91 90000 '+String(70000+rid*13),program,referredBy:bid,relation,stage,captured:D(off),member,looking,consent,source,lastContact:D(lastOff),followOn:['Booked','Signed','Closed'].includes(stage)?null:D(rid%4),note:'',history:[{at:D(off,'11:00'),by:member,text:'Referral added'}]};refs.push(r);return r;};
  F('B12','Vijay Anand','Friends & family','Friend','Booked',-48,'afthab','3BHK, OMR',true,'Referral ask',-6);
  F('B18','Shalini Mohan','Friends & family','Relative','Visit done',-35,'madhu','2BHK near Porur',true,'Referral ask',-4);
  F('B23','Karthikeyan R','Investor circle','Colleague','Solid lead',-20,'mani','2BHK rental',true,'Spotted by PMB',-16);
  F('B07','Ramesh Iyer','Friends & family','Relative','Contacted',-10,'madhu','Villa, Medavakkam',true,'Spotted by PMB',-2);
  F('B01','Nirmala Devi','Pre-offer','Friend','Visit agreed',-8,'afthab','3BHK, any',true,'Referral ask',-1);
  F('B21','Ganesh Babu','Friends & family','Colleague','Captured',-2,'varadh','2BHK',false,'Referral ask',-2);
  F('B10','Sanjay Menon','Investor circle','Friend','Closed',-60,'varadh','Commercial',true,'Inbound call',-30);
  visits.push({id:'V1',ref:'R02',date:D(-6,'11:00'),status:'Done'},{id:'V2',ref:'R05',date:D(2,'16:00'),status:'Agreed'});
  const K=(bid,moment,how,said,off,by,note)=>asks.push({id:'K'+(asks.length+1),buyer:bid,moment,how,said,at:D(off,'12:00'),by,note,again:said==='Ask later'?D(20):null});
  K('B12','Ready to ask','Call','Shared names',-49,'afthab','Gave Vijay\'s number.'); K('B18','Handover','Meeting','Shared names',-36,'madhu',''); K('B05','Ready to ask','Call','Ask later',-12,'mani','Busy with loan; call after Pongal.'); K('B25','Ready to ask','WhatsApp','Declined',-8,'afthab','');

  /* Pre-offer launches (live screen is empty today; fictional launches for the demo) */
  const launches=[
    {id:'L1',project:'DRA Aurelia',loc:'OMR · Thoraipakkam',keys:['omr','thoraipakkam','sholinganallur','it corridor','perungudi'],configs:['2BHK','3BHK'],min:7200000,max:13500000,amen:['Pool','Gym','Clubhouse','EV charging','Senior-friendly lifts'],date:D(6),offer:'Early-bird ₹150/sq ft off for DRA family',emp:[D(-2),D(3)],buy:[D(4),D(12)],invites:[]},
    {id:'L2',project:'DRA Verdant Villas',loc:'Medavakkam',keys:['medavakkam','pallikaranai','velachery','villa'],configs:['4BHK'],min:16000000,max:22000000,amen:['Private garden','Clubhouse','Solar','Pool'],date:D(14),offer:'Free car park for buyers\' window',emp:[D(8),D(12)],buy:[D(13),D(25)],invites:[]},
    {id:'L3',project:'DRA Metro One',loc:'Porur',keys:['porur','metro','guindy','rental'],configs:['1BHK','2BHK'],min:4500000,max:7000000,amen:['Metro access','Gym','Co-working lounge'],date:D(24),offer:'',emp:[D(18),D(22)],buy:[D(23),D(35)],invites:[]}
  ];
  /* wishes (Phase 2) */
  const wishes=[]; let w=1;
  buyers.forEach((b,i)=>{[['Birthday',b.dob],['Wedding anniversary',b.ann]].forEach(([occ,mdv])=>{if(!mdv) return;
    const d=new Date(TODAY.getFullYear()+'-'+mdv+'T00:00:00'); let off=Math.round((d-TODAY)/864e5); if(off<-200) off+=365; if(off>200) off-=365; if(off<-15||off>21) return;
    const x={id:'W'+String(w++).padStart(3,'0'),buyer:b.id,occ,date:D(off),attempts:[],done:null,notes:'',updates:[],opps:[]};
    if(off<0){const k=i%4; if(k<2){x.done={at:D(off,'10:15'),by:'rekha',ch:k?'WhatsApp':'Call',outcome:k?'WhatsApp wish sent':'Wished on call'}; x.notes=k?'Thanked, sent a family photo.':'Happy call. Daughter finished 12th, planning engineering in Chennai.'; if(!k){x.updates.push({field:'futureInterest',to:'Maybe — after daughter\'s college'});x.opps.push({type:'Future purchase',text:'May look for a second home after daughter starts college'});}} else if(k===2) x.attempts.push({at:D(off,'10:30'),ch:'Call',outcome:'No answer'});}
    wishes.push(x);});});
  return {version:DATA_VERSION,anchor:iso(TODAY),buyers,comms,ai,refs,asks,visits,launches,wishes,acts:[],feedback:[],audit:[]};
}
