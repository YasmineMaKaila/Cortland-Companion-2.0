/* ---------- Team calendar (Home, every role) ----------
   Reads the same schedule the Community Manager edits in Daily Report › Manager view.
   Sample schedules shown here. */
const DCOL={office:'#00A6A6',service:'#5E9E12',rs:'#E0207A',coe:'#0B3A7A',lead:'#F2B33D'};
const WK=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const LUNCH={'9–6':'1–2 PM','8–5':'12–1 PM','10–7':'2–3 PM','8:30–5:30':'12:30–1:30 PM'};
const F5=(s)=>[s,s,s,s,s,'Off','Off'];
function calTeam(r){
 if(SITE.includes(r)) return {title:'Cortland on Ponce',site:true,people:[
  {n:'[Community Manager]',t:'Community Manager',d:'office',p:F5('9–6'),me:['cm','scm']},
  {n:'[Leasing and Sales Consultant]',t:'Leasing and Sales Consultant',d:'office',p:['9–6','9–6','Off','10–7','10–7','10–7','Off'],me:['community']},
  {n:'[Leasing and Sales Consultant]',t:'Leasing and Sales Consultant, PT',d:'office',p:['10–7','Off','9–6','9–6','9–6','10–7','Off'],out:{3:'PTO'}},
  {n:'[Community Relations Manager]',t:'Community Relations Manager',d:'rs',p:F5('9–6'),me:['crm']},
  {n:'[Service Manager]',t:'Service Manager',d:'service',p:F5('8–5'),me:['service'],out:{4:'Training'}},
  {n:'[Service Technician]',t:'Service Technician',d:'service',p:['8–5','8–5','8–5','8–5','8–5','On-call','On-call']}]};
 if(r==='dm'||r==='do'||r==='md'){const rows=r==='md'?[1,2,3].map(i=>({n:'[Director of Operations]',t:'[Region '+i+']',d:'office',p:F5('8:30–5:30'),out:i===2?{3:'PTO'}:null})):r==='dm'
   ?['Cortland Park 83','Cortland Watermark','Cortland Woodlands','Cortland East Cobb','Cortland Peachtree Battle','Cortland Holcomb Bridge'].map((c,i)=>({n:'[Community Manager]',t:c,d:'office',p:F5('9–6'),out:i===2?{2:'PTO'}:null}))
   :[1,2,3,4].map(i=>({n:'[Associate Director of Operations]',t:'[Portfolio '+i+']',d:'office',p:F5('8:30–5:30'),out:i===3?{4:'PTO'}:null}));
  const me={n:'You',t:r==='dm'?'Associate Director of Operations':r==='md'?'Managing Director':'Director of Operations',d:'lead',p:r==='dm'?['Visit: Park 83','Visit: Watermark','Office','Visit: Woodlands','Office','Off','Off']:['Office','Visit: [Portfolio 2]','Office','Visit: [Portfolio 4]','Office','Off','Off'],me:[r]};
  return {title:r==='dm'?'Your Community Managers':r==='md'?'Your Directors of Operations':'Your Associate Director and Community Managers',people:[me,...rows]};}
 if(r==='leader') return {title:'[Department] leaders',people:[{n:'You',t:'COE Leader',d:'lead',p:F5('8–5'),me:['leader']},...[1,2,3].map(i=>({n:'[Pod supervisor]',t:'[Pod name]',d:'coe',p:F5(i===2?'9–6':'8–5'),out:i===3?{2:'PTO'}:null}))]};
 return {title:'[Pod name]',people:[{n:'You',t:'Associate',d:'coe',p:F5('8–5'),me:[r]},{n:'[Associate]',t:'Associate',d:'coe',p:F5('9–6'),out:{2:'PTO'}},{n:'[Associate]',t:'Associate',d:'coe',p:F5('10–7')},{n:'[Associate]',t:'Associate',d:'coe',p:['8–5','8–5','8–5','8–5','Off','8–5','Off']},{n:'[Pod supervisor]',t:'Pod supervisor',d:'lead',p:F5('8–5')}]};
}
const calDate=(w,i)=>new Date(2026,10,16+w*7+i);
const cellOf=(m,w,i)=>(w===0&&m.out&&m.out[i])?{k:'out',v:m.out[i]}:/^Visit/.test(m.p[i])?{k:'visit',v:m.p[i]}:m.p[i]==='On-call'?{k:'oncall',v:'On-call'}:m.p[i]==='Off'?{k:'off',v:'Off'}:{k:'in',v:m.p[i]};
/* Month view, Saturday to Friday like the Daily Report week. Click a day for who's in, lunch, who's out and the report. */
const TODAY=new Date(2026,10,16);
const ISO=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const HOLI={'2026-11-11':'Veterans Day','2026-11-26':'Thanksgiving Day','2026-12-25':'Christmas Day','2027-01-01':'New Year’s Day'};
const SHORTS={'Community Manager':'CM','Leasing and Sales Consultant':'Leasing 1','Leasing and Sales Consultant, PT':'Leasing 2','Community Relations Manager':'CRM','Service Manager':'Service mgr','Service Technician':'Tech','Pod supervisor':'Supervisor'};
const SH=v=>v.replace(':30','½');
const SHIFT={'9–6':'9a–6p','8–5':'8a–5p','10–7':'10a–7p','8:30–5:30':'8:30a–5:30p','Office':'Office'};
function calPeople(r){const T=calTeam(r);let a=0;
 T.people.forEach(m=>{m.s=m.n==='You'?'You':SHORTS[m.t]||(m.t.startsWith('Cortland ')?m.t.slice(9):/^\[Portfolio/.test(m.t)?m.t.replace(/[\[\]]/g,'')+' ADO':m.n==='[Associate]'?'Associate '+(++a):m.n.replace(/[\[\]]/g,''));
  m.outs={};if(m.out)Object.keys(m.out).forEach(k=>{m.outs[ISO(new Date(2026,10,16+ +k))]=m.out[k];});});
 return T;}
function dayInfo(T,m,d){const iso=ISO(d),wd=(d.getDay()+6)%7,v=m.p[wd];
 if(m.outs[iso]) return {k:'out',v:m.outs[iso]};
 if(/^Visit/.test(v)) return {k:'visit',v:v.replace('Visit: ','')};
 if(v==='On-call') return {k:'oncall',v:'On-call'};
 if(v==='Off') return {k:'off'};
 return {k:'in',v};}
function officeLine(T,d){if(!T.site) return '';const wd=(d.getDay()+6)%7;return wd===6?'Office closed':wd===5?'Office 10a–5p':'Office 9a–6p';}
function reportLine(T,d){const wd=(d.getDay()+6)%7;if(wd===6) return 'Office closed. No report.';
 if(d<TODAY) return 'Completed by [Leasing and Sales Consultant] at 5:48 PM';if(ISO(d)===ISO(TODAY)) return 'Not submitted yet. Due by 6 PM.';return 'Not due yet.';}
/* Color per role, so a glance at the dots tells you who's in. Hover or focus a day for names and hours. */
const RC={cm:['Community Manager','#1F5FBF'],lsc:['Leasing & Sales Consultant','#00A6A6'],crm:['Community Relations Manager','#E0207A'],smgr:['Service Manager','#5E9E12'],tech:['Service Technician','#F08A24'],
 you:['You','#F2B33D'],mgrs:['Community Managers','#00A6A6'],dms:['Associate Directors of Operations','#1F5FBF'],assoc:['Associates','#00A6A6'],sup:['Pod supervisors','#1F5FBF']};
function roleType(m){if(m.n==='You')return 'you';const t=m.t;if(/^Leasing/.test(t))return 'lsc';if(t==='Community Manager')return 'cm';if(t==='Community Relations Manager')return 'crm';
 if(t==='Service Manager')return 'smgr';if(t==='Service Technician')return 'tech';if(/^Cortland /.test(t))return 'mgrs';if(/^\[Portfolio/.test(t))return 'dms';if(m.n==='[Pod supervisor]'||t==='Pod supervisor')return 'sup';return 'assoc';}
const fullName=m=>m.n==='You'?'You':m.n.replace(/[\[\]]/g,'')+(/^(Leasing|Associate) \d+$/.test(m.s||'')?' '+m.s.replace(/\D+/g,''):'');
function dayList(T,d){return T.people.map(m=>({m,i:dayInfo(T,m,d),c:RC[roleType(m)]}));}
function tipHtml(T,d){const L=dayList(T,d),inn=L.filter(x=>['in','visit','oncall'].includes(x.i.k)),out=L.filter(x=>x.i.k==='out'),iso=ISO(d);
 const row=x=>{const nm=fullName(x.m),base=nm.replace(/ \d+$/,''),sub=nm==='You'?x.m.t:x.m.t.startsWith(base)?(/PT$/.test(x.m.t)?'Part time · [Name]':'[Name]'):x.m.t;return `<li><span class="cdot ${x.i.k}" style="--c:${x.c[1]}"></span><span class="tn"><b>${esc(nm)}</b><small>${esc(sub)}</small></span><span class="th">${x.i.k==='in'?esc(SHIFT[x.i.v]||x.i.v):x.i.k==='oncall'?'On call':x.i.k==='visit'?esc(x.i.v):esc(x.i.v)}</span></li>`;};
 return `<p class="tt">${d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}</p>${T.site?`<p class="ts">${officeLine(T,d)}</p>`:''}${HOLI[iso]?`<p class="ts hol" style="display:inline-block">${HOLI[iso]}</p>`:''}
  ${inn.length?`<ul>${inn.map(row).join('')}</ul>`:'<p class="ts">No one scheduled</p>'}${out.length?`<p class="tsub">Out</p><ul>${out.map(row).join('')}</ul>`:''}${(()=>{const t=toursFor(T,d);return t.length?`<p class="tsub tf">Tours from Funnel</p><ul>${t.map(x=>`<li><span class="tico" aria-hidden="true"></span><span class="tn"><b>${x.time}</b><small>${x.type}</small></span><span class="th">${esc(x.agent)}</span></li>`).join('')}</ul>`:'';})()}`;}
function calInner(r){
 const T=calPeople(r),mo=state.calMon||0,sel=state.calSel||ISO(TODAY),mgr=['cm','scm'].includes(r);
 const first=new Date(2026,10+mo,1),y=first.getFullYear(),mn=first.getMonth();
 const start=new Date(y,mn,1-((first.getDay()+1)%7));
 const wkStart=new Date(2026,10,14),wkEnd=new Date(2026,10,20);
 const cells=[];for(let d=new Date(start);cells.length<42;d.setDate(d.getDate()+1)){cells.push(new Date(d));if(cells.length%7===0&&d.getMonth()!==mn&&d>first)break;}
 const days=cells.map(d=>{const iso=ISO(d),other=d.getMonth()!==mn;
  if(other) return `<div class="mday other" aria-hidden="true"><span class="dn">${d.getDate()}</span></div>`;
  const L=dayList(T,d).filter(x=>x.i.k!=='off'),n=L.filter(x=>x.i.k!=='out').length,closed=T.site&&(d.getDay()===0);
  const cls=['mday',iso===sel?'sel':'',d>=wkStart&&d<=wkEnd?'wk':'',iso===ISO(TODAY)?'today':'',closed?'closed':''].join(' ');
  return `<button class="${cls}" data-cal-date="${iso}" aria-pressed="${iso===sel}" aria-label="${d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}, ${n} in. ${L.map(x=>`${x.m.n.replace(/[\[\]]/g,'')} ${x.i.k==='in'?SHIFT[x.i.v]||x.i.v:x.i.v||''}`).join(', ')}">
   <span class="mtop"><span class="dn">${d.getDate()}</span>${n?`<span class="cnt">${n} in</span>`:''}</span>
   ${T.site?`<span class="ofc">${officeLine(T,d).replace('Office ','')}</span>`:''}${HOLI[iso]?`<span class="hol">${HOLI[iso]}</span>`:''}${closeChip(r,iso)}${(()=>{const t=toursFor(T,d);return t.length?`<span class="tchip">${t.length} tour${t.length>1?'s':''}</span>`:'';})()}
   <span class="dots">${L.map(x=>`<span class="cdot ${x.i.k}" style="--c:${x.c[1]}"></span>`).join('')}</span></button>`;}).join('');
 const sd=new Date(sel+'T12:00:00');
 const used=[...new Set(T.people.map(roleType))];
 const third=T.site?`<div><h3>Daily Report</h3><ul><li>${reportLine(T,sd)}</li></ul></div>`
  :(r==='dm'||r==='do'||r==='md')?`<div><h3>Daily Reports</h3><ul><li>${ISO(sd)===ISO(TODAY)?(r==='dm'?'4 of 6':r==='md'?'44 of 58':'15 of 20')+' communities in so far':sd<TODAY?'All in':'Not due yet'}</li></ul></div>`:'';
 return `<div class="dhead"><div><h2>Team calendar</h2><p class="small" style="margin-top:6px">${esc(T.title)}. ${mgr?'You change the schedule in Daily Report › Manager view.':T.site?'View only. Your Community Manager updates the schedule.':'Sample schedule until your team’s schedule is connected.'} Hover over a day to see who’s in.</p></div>
   <div class="calnav"><button data-cal-mon="-1" aria-label="Previous month">‹</button><b class="mlabel">${first.toLocaleDateString('en-US',{month:'long',year:'numeric'})}</b><button data-cal-mon="1" aria-label="Next month">›</button>${mo?'<button data-cal-mon="0">Today</button>':''}</div></div>
  <div class="ckey" aria-label="Calendar key"><div class="kgrp">${used.map(k=>`<span><i class="cdot in" style="--c:${RC[k][1]}"></i>${RC[k][0]}</span>`).join('')}</div>
   <div class="kgrp">${'<span><i class="cdot in" style="--c:#8A97B0"></i>Working</span><span><i class="cdot out" style="--c:#8A97B0"></i>Out (PTO, training)</span>'}${T.site?'<span><i class="cdot oncall" style="--c:#8A97B0"></i>On call</span><span><i class="tchip" style="margin:0">Tours</i>From Funnel</span>':''}<span><i class="kb wk"></i>This Daily Report week</span><span><span class="hol" style="margin:0">Holiday</span></span></div></div>
  <div class="mwrap"><div class="mgrid" id="mgrid">${['Sat','Sun','Mon','Tue','Wed','Thu','Fri'].map(x=>`<div class="mhd">${x}</div>`).join('')}${days}</div></div>
  <div class="daydet" aria-live="polite"><div class="dtip">${tipHtml(T,sd)}</div>${third}</div>`;}
/* hover card */
(function(){let tip;const show=el=>{const T=calPeople(roleKey()),d=new Date(el.dataset.calDate+'T12:00:00');
  if(!tip){tip=document.createElement('div');tip.id='calTip';tip.setAttribute('role','tooltip');document.body.appendChild(tip);}
  tip.innerHTML=tipHtml(T,d);tip.classList.add('on');const b=el.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight;
  let x=b.right+10,yy=b.top;if(x+w>innerWidth-12)x=b.left-w-10;if(x<12)x=Math.min(innerWidth-w-12,Math.max(12,b.left));if(yy+h>innerHeight-12)yy=Math.max(12,innerHeight-h-12);
  tip.style.left=x+'px';tip.style.top=yy+'px';};
 const hide=()=>tip&&tip.classList.remove('on');
 document.addEventListener('mouseover',e=>{const c=e.target.closest('.mday[data-cal-date]');if(c)show(c);else if(!e.target.closest('#calTip'))hide();});
 document.addEventListener('focusin',e=>{const c=e.target.closest('.mday[data-cal-date]');if(c)show(c);else hide();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hide();});
 addEventListener('scroll',hide,{passive:true});})();
function calCard(r){return `<section class="card" id="calCard">${calInner(r)}</section>`;}


