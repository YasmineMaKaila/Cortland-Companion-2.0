/* ---------- My Goals: shaped like a scheduled TalentQuest report ----------
   Live version: TalentQuest sends a nightly report (goals, course assignments, completions,
   due dates) to SharePoint or Databricks, and the Companion reads it for the signed-in associate.
   Everything below is sample data in that shape. */
const TQ_REFRESH='Nov 16, 2026 at 6:00 AM';
function goalGroup(r,g){if(['community','crm'].includes(r))return 'cr';if(['cm','scm'].includes(r))return 'cm';if(['dm','do','md','leader'].includes(r))return 'lead';
 if(r==='service')return g==='svcassoc'?'svc':'tech';if(r==='hub')return 'hub';if(['sas','rs','art','csc'].includes(r))return 'coe';return 'cr';}
function sampleGoals(r,g){const G=goalGroup(r,g),onb=g&&jMode()==='new'?onbCounts(g):null;
 const onbGoal=onb?[{t:'Finish my Onboarding Checklist',cat:'Development',p:onb.c/onb.t,due:dueDate(90).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}),note:`${onb.c} of ${onb.t} items signed off`,mgr:true}]:[];
 const S={
  cr:[{t:'Reach my share of the monthly leasing goal',cat:'Performance',p:.64,due:'Dec 31, 2026',note:'9 of 14 leases in November'},{t:'Average 4.8 or higher on Kingsley move-in surveys',cat:'Performance',p:.8,due:'Mar 31, 2027',note:'4.7 average this quarter'},{t:'Shadow my CM through a month-end close',cat:'Development',p:.25,due:'Jan 31, 2027',note:'1 of 4 sessions done'}],
  cm:[{t:'Hold occupancy at or above budget',cat:'Performance',p:.86,due:'Dec 31, 2026',note:'90.3% vs 91.5% budget'},{t:'Renewal conversion of 55% or higher',cat:'Performance',p:.7,due:'Mar 31, 2027',note:'52% this quarter'},{t:'Develop a successor on my team',cat:'Development',p:.4,due:'Jun 30, 2027',note:'[Associate] in EDGE'}],
  lead:[{t:'Every community at or above occupancy budget',cat:'Performance',p:.33,due:'Dec 31, 2026',note:'2 of 6 at budget'},{t:'Complete development check-ins with each direct report',cat:'Leadership',p:.5,due:'Dec 15, 2026',note:'3 of 6 done'},{t:'Finish Leaders Boot Camp',cat:'Development',p:.6,due:'Feb 28, 2027',note:'Session 3 of 5'}],
  svc:[{t:'Close work orders within target time',cat:'Performance',p:.86,due:'Dec 31, 2026',note:'86% on time, goal 90%'},{t:'Learn advanced plumbing with my Peer Coach',cat:'Development',p:.3,due:'Mar 31, 2027',note:'Toward Maintenance Technician'}],
  tech:[{t:'Turn make-readies in 5 days or less',cat:'Performance',p:.75,due:'Dec 31, 2026',note:'6.2-day average'},(jMode()==='tenured'?{t:'Earn HVAC 608 EPA Certification',cat:'Certification',p:1,due:dueDate(180).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}),note:'Certified and uploaded to TalentQuest'}:{t:'Earn HVAC 608 EPA Certification',cat:'Certification',p:.5,due:dueDate(180).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}),note:'Study guide in progress'})],
  hub:[{t:'Book 16 tours a week',cat:'Performance',p:.75,due:'Dec 31, 2026',note:'12 average this month'},{t:'AIQC call quality of 90% or higher',cat:'Performance',p:1,due:'Dec 31, 2026',note:'92% this month'}],
  coe:[{t:'Keep my queue within SLA',cat:'Performance',p:.97,due:'Dec 31, 2026',note:'92% vs 95% goal'},{t:'Cross-train on a second market',cat:'Development',p:.2,due:'Mar 31, 2027',note:'[Market]'}]};
 return onbGoal.concat(S[G]);}
const GEN_COURSES=[{n:'Fair Housing Basics – eLearn',days:7,min:30},{n:'Introduction to Sexual Harassment – eLearn',days:7,min:15},{n:'Vigilance: An Introduction to Information Security – eLearn',days:14,min:30},{n:'Cortland Core: A Resident-Centric Experience',days:45,min:120},{n:'Workplace Diversity – eLearn',days:90,min:10}];
function goalCourses(r){const g=guideKey(r);if(g)return courses(g);
 return GEN_COURSES.map((c,i)=>({k:'gen'+i,n:c.n,days:c.days,due:dueDate(c.days),min:c.min,done:true,sec:'Required for everyone'}));}
const REFRESH=[ // cadence is a draft to confirm with Talent Development
 {n:'Fair Housing',every:12,all:true},{n:'Harassment Prevention',every:12,all:true},{n:'Vigilance: Information Security',every:12,all:true},
 {n:'Fire Risk Awareness',every:12,svc:true},{n:'Blood Borne Pathogens',every:12,svc:true},{n:'Lockout/Tagout',every:12,svc:true},
 {n:'Certified Pool Operator (CPO)',every:60,svc:true,cert:true}];
function refreshers(r){const T=jMode()==='tenured',base=T?new Date(2025,7,20):new Date(2026,10,9),svc=r==='service';
 return REFRESH.filter(x=>x.all||(x.svc&&svc)).map((x,i)=>{const last=new Date(base);last.setDate(last.getDate()+i*9);if(T&&i%2)last.setMonth(last.getMonth()+3);
  const next=new Date(last);next.setMonth(next.getMonth()+x.every);return {...x,last,next,soon:(next-TODAY_J)/864e5<=60,over:next<TODAY_J};});}
function goalsPage(r){
 const g=guideKey(r),T=jMode()==='tenured',goals=sampleGoals(r,g),cs=goalCourses(r),todo=cs.filter(c=>!c.done),done=cs.filter(c=>c.done),rf=refreshers(r);
 const title=r==='leader'||LEAD.includes(r)?'My Goals':COE.includes(r)?'My COE Goals':'My Development Goals';
 const tab=state.gtab||'todo',d30=todo.filter(c=>(c.due-TODAY_J)/864e5<=30).length,over=todo.filter(c=>c.due<TODAY_J).length,rsoon=rf.filter(x=>x.soon).length;
 const tile=(l,v,n,t)=>`<div class="tile ${t}"><small>${l}</small><b>${v}</b><span>${n}</span></div>`;
 const doneDate=c=>{const d=new Date(c.due);d.setDate(d.getDate()-Math.min(c.days,3));return d<START[jMode()]?START[jMode()]:d;};
 const table=tab==='todo'?(todo.length?`<table class="calt jtab"><thead><tr><th>Course</th><th>Due</th><th>Time left</th>${todo.some(c=>c.min)?'<th>Length</th>':''}</tr></thead><tbody>${todo.map(c=>{const left=Math.round((c.due-TODAY_J)/864e5);return `<tr><td><b>${esc(c.n)}</b><br><small>${esc(c.sec)}</small></td><td>${fmtD(c.due)}</td><td>${left<0?`<span class="cpill out">${-left} days overdue</span>`:left===0?'<span class="cpill out">Due today</span>':`${left} days`}</td>${todo.some(c=>c.min)?`<td>${c.min?c.min+' min':'—'}</td>`:''}</tr>`;}).join('')}</tbody></table>`:'<p style="padding:16px">Nothing assigned right now. New assignments from TalentQuest show up here.</p>')
  :tab==='done'?`<table class="calt jtab"><thead><tr><th>Course</th><th>Completed</th><th>Source</th></tr></thead><tbody>${done.map(c=>`<tr><td><b>${esc(c.n)}</b><br><small>${esc(c.sec)}</small></td><td>${fmtD(doneDate(c))}</td><td><span class="cpill visit">TalentQuest</span></td></tr>`).join('')}</tbody></table>`
  :`<table class="calt jtab"><thead><tr><th>Refresher</th><th>Last completed</th><th>Due again</th><th>Every</th></tr></thead><tbody>${rf.map(x=>`<tr><td><b>${esc(x.n)}</b>${x.cert?'<br><small>Third-party certification</small>':''}</td><td>${x.last.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</td><td>${x.over?`<span class="cpill out">Overdue · ${fmtD(x.next)}</span>`:x.soon?`<span class="cpill warn">${x.next.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</span>`:x.next.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</td><td>${x.every>=24?x.every/12+' years':x.every+' months'}</td></tr>`).join('')}</tbody></table><p class="small" style="padding:12px 16px 0">Refresher schedule is a draft to confirm with Talent Development.</p>`;
 return `<div class="stack">
  <div class="band" style="background:${colorOf.goals}"><p class="kicker" style="color:#0B3A7A">Synced from TalentQuest</p><h1 class="title">${title}</h1>
   <p class="lead">Your goals and training from TalentQuest, refreshed every night. Last refreshed ${TQ_REFRESH}. Your manager sees the same view.</p>
   <div class="seg" role="tablist" aria-label="Preview" style="max-width:520px"><button role="tab" aria-selected="${jMode()==='day1'}" data-jmode="day1">First day</button><button role="tab" aria-selected="${jMode()==='new'}" data-jmode="new">Day 15</button><button role="tab" aria-selected="${T}" data-jmode="tenured">A year and a half in</button></div></div>
  <div class="gwrap"><div class="glance n4">${tile('Goals in progress',goals.filter(x=>x.p<1).length,`${goals.length} total in TalentQuest`,'')}${tile('Courses due in 30 days',d30,todo.length?`${todo.length} assigned in all`:'All caught up',d30?'warn':'ok')}${tile('Overdue courses',over,over?'Finish these first':'Nothing overdue',over?'bad':'ok')}${tile('Refreshers due in 60 days',rsoon,rsoon?'Plan time for these':'None coming up',rsoon?'warn':'ok')}</div></div>
  <section class="card"><div class="dhead"><h2>My goals</h2><a class="btn o" href="#" style="background:#fff">Update in TalentQuest</a></div>
   <div class="ggrid">${goals.map(x=>`<div class="goal"><div class="dhead"><span class="pill ${x.cat==='Performance'?'':'go'}">${x.cat}</span><span class="small">Due ${esc(x.due)}</span></div><h3>${esc(x.t)}</h3><div class="clprog"><span>${Math.round(x.p*100)}%</span><div class="bar"><i style="width:${Math.min(100,x.p*100)}%"></i></div></div><p class="small">${esc(x.note)}</p></div>`).join('')}</div></section>
  ${kingsleyCard(r)}
  <section class="card"><div class="dhead"><h2>My training</h2><span class="small">Assignments, completions, and refreshers from TalentQuest</span></div>
   <div class="seg" role="tablist" aria-label="Training" style="max-width:560px">${[['todo',`To take (${todo.length})`],['done',`Completed (${done.length})`],['ref',`Refreshers (${rf.length})`]].map(x=>`<button role="tab" aria-selected="${tab===x[0]}" data-gtab="${x[0]}">${x[1]}</button>`).join('')}</div>
   <div class="calwrap">${table}</div><div class="btns"><a class="btn o" href="#" style="background:#fff">Open TalentQuest</a></div></section>
  <section class="card"><h2><label for="devnotes">Development notes</label></h2><textarea id="devnotes" rows="3" placeholder="Wins, questions for your next one-on-one…"></textarea></section></div>`;}
document.addEventListener('click',e=>{const t=e.target.closest('[data-gtab]');if(t){state.gtab=t.dataset.gtab;dtRefresh();}},true);


