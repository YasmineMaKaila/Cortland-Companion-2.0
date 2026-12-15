/* ---------- Down to the Details: who does what ----------
   Leasing and Sales Consultants and CRMs complete 03–06 every day and email it to their CM.
   Service associates complete 01 and 02 (required) and email it to their Service Manager and CM.
   CMs and Senior CMs see who has submitted. Everyone on site can open every PDF and the guide. */
const DTD_GROUP={community:'cr',crm:'cr',service:'svc'};
const DTD_SETS={cr:{areas:['c03','c04','c05','c06'],cadence:'Daily',to:'[Community Manager email]',toName:'your Community Manager',reqWord:'every day'},
 svc:{areas:['c01','c02'],cadence:'Daily',to:'[Service Manager email]; [Community Manager email]',toName:'your Service Manager and Community Manager',reqWord:'required for the service team'}};
const DTS={};      // in-memory progress per group (the live version saves to the Companion)
const DTD_SUBS=[]; // reports submitted in this session, shown to the CM
const dtState=g=>DTS[g]||(DTS[g]={area:DTD_SETS[g].areas[0],done:{},rate:{},fix:{},snote:{},note:{},by:'[Associate Name]',team:'',sent:null});
const itemText=it=>Array.isArray(it)?it[0]:it;
function secCount(S,a,si){let t=0,c=0;DTD[a].sections[si].groups.forEach((g,gi)=>g.items.forEach((_,ii)=>{t++;if(S.done[`${a}|${si}|${gi}|${ii}`])c++;}));return {t,c};}
function areaCount(S,a){return DTD[a].sections.reduce((o,_,si)=>{const x=secCount(S,a,si);o.t+=x.t;o.c+=x.c;return o;},{t:0,c:0});}
const RATE={g:['Green','Meets Cortland standards. Every box is checked.'],y:['Yellow','Does not meet standards. The responsible team has been contacted.'],r:['Red','Needs immediate attention. It affects people, product, price, or promotion.']};
function areaRating(S,a){const r=DTD[a].sections.map((_,si)=>S.rate[`${a}|${si}`]);if(r.some(x=>!x)) return null;return r.includes('r')?'r':r.includes('y')?'y':'g';}
function dtMissing(g){const S=dtState(g),m=[];
 DTD_SETS[g].areas.forEach(a=>DTD[a].sections.forEach((s,si)=>{const k=`${a}|${si}`;
  if(!S.rate[k]) m.push(`Rate ${DTD[a].short}: ${s.name}`);
  else if(S.rate[k]!=='g'&&!S.fix[k]) m.push(`Confirm the fix for ${DTD[a].short}: ${s.name}`);}));
 if(!S.by.trim()) m.push('Add who completed it');
 return m;}
const dot=r=>`<span class="rdot ${r||'none'}" aria-hidden="true"></span>`;
function dtdItem(S,a,si,gi,ii,it){const k=`${a}|${si}|${gi}|${ii}`,id='dt-'+k.replace(/\|/g,'-');
 return `<div class="check dtitem"><input type="checkbox" id="${id}" data-dt-item="${k}"${S.done[k]?' checked':''}><label for="${id}">${esc(itemText(it))}${Array.isArray(it)?`<ul class="dtsub">${it[1].map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}</label></div>`;}
function dtdSection(S,a,si){const s=DTD[a].sections[si],k=`${a}|${si}`,{t,c}=secCount(S,a,si),r=S.rate[k];
 return `<section class="card dtsec" id="sec-${a}-${si}"><div class="dhead"><h2>${esc(s.name)}</h2><span class="pill ${c===t?'go':''}">${c} of ${t} checked</span></div>
  ${s.intro?`<p class="small">${esc(s.intro)}</p>`:''}
  ${s.groups.map((g,gi)=>`<div class="dtgrp">${s.groups.length>1||g.h!==s.name?`<h3>${esc(g.h)}</h3>`:''}${g.items.map((it,ii)=>dtdItem(S,a,si,gi,ii,it)).join('')}</div>`).join('')}
  <div class="dtrate"><span class="lbl" id="rl-${a}-${si}">Rate this section</span><div class="rbtns" role="radiogroup" aria-labelledby="rl-${a}-${si}">
   ${['g','y','r'].map(x=>{const off=x==='g'&&c<t;return `<button role="radio" class="rb ${x}" aria-checked="${r===x}" data-dt-rate="${k}" data-v="${x}"${off?' disabled title="Green means every box is checked"':''}>${RATE[x][0]}</button>`;}).join('')}</div>
   <span class="small">${c<t?`${t-c} unchecked. Leave a box blank if it isn’t true, and note the fix.`:'Every box checked. Green fits.'}</span></div>
  ${r&&r!=='g'?`<div class="dtfix"><div class="check"><input type="checkbox" id="fx-${a}-${si}" data-dt-fix="${k}"${S.fix[k]?' checked':''}><label for="fx-${a}-${si}"><b>Our team has taken action to fix this</b> by putting in a support ticket or service request, or reaching out to the DO.</label></div>
   <label class="small" for="sn-${a}-${si}">What needs fixing and who you contacted</label><textarea id="sn-${a}-${si}" rows="2" data-dt-snote="${k}" placeholder="Example: Two fitness center lights out. Service request #[number] put in at 9:15 AM.">${esc(S.snote[k]||'')}</textarea></div>`:''}</section>`;}
function dtdEmail(g,S){const set=DTD_SETS[g],day='Monday, November 16, 2026';
 const chip=r=>`<span style="display:inline-block;padding:2px 10px;border-radius:10px;font-weight:700;font-size:12px;${r==='g'?'background:#DFF1C4;color:#2F5A0B':r==='y'?'background:#FFF0B3;color:#6B5200':'background:#FAD4D4;color:#8A1F1F'}">${RATE[r][0]}</span>`;
 let html=`<div style="font-family:Segoe UI,Arial,sans-serif;color:#0E2547;font-size:14px"><p style="margin:0 0 4px;font-size:18px;font-weight:700;color:#0B3A7A">Down to the Details · Cortland on Ponce</p><p style="margin:0 0 12px;color:#4A5878">${day} · Completed by ${esc(S.by)}${S.team?` with ${esc(S.team)}`:''}</p>`;
 let text=`Down to the Details | Cortland on Ponce | ${day}\nCompleted by ${S.by}${S.team?` with ${S.team}`:''}\n`;
 set.areas.forEach(a=>{const A=DTD[a],{t,c}=areaCount(S,a);
  html+=`<table style="border-collapse:collapse;width:100%;margin:0 0 12px;border:1px solid #DCE3F0"><tr><td colspan="2" style="background:#F3F6FB;padding:8px 10px;font-weight:700">${A.n} · ${esc(A.title)} <span style="font-weight:400;color:#4A5878">(${c} of ${t} checked)</span></td></tr>`;
  text+=`\n${A.n} ${A.title}: ${c} of ${t} checked\n`;
  A.sections.forEach((s,si)=>{const k=`${a}|${si}`,miss=[];s.groups.forEach((gr,gi)=>gr.items.forEach((it,ii)=>{if(!S.done[`${a}|${si}|${gi}|${ii}`])miss.push(itemText(it).replace(/:$/,''));}));
   html+=`<tr><td style="padding:8px 10px;border-top:1px solid #EDF1F8;width:38%;vertical-align:top">${esc(s.name)}<br>${chip(S.rate[k])}</td><td style="padding:8px 10px;border-top:1px solid #EDF1F8;vertical-align:top">${miss.length?`<b>Needs attention:</b><ul style="margin:4px 0 0;padding-left:18px">${miss.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'All items meet standards.'}${S.snote[k]?`<p style="margin:6px 0 0"><b>Fix:</b> ${esc(S.snote[k])}</p>`:''}</td></tr>`;
   text+=`- ${s.name}: ${RATE[S.rate[k]][0]}${miss.length?` (needs attention: ${miss.join('; ')})`:''}${S.snote[k]?` Fix: ${S.snote[k]}`:''}\n`;});
  if(S.note[a]){html+=`<tr><td colspan="2" style="padding:8px 10px;border-top:1px solid #EDF1F8"><b>Notes:</b> ${esc(S.note[a])}</td></tr>`;text+=`Notes: ${S.note[a]}\n`;}
  html+='</table>';});
 html+='</div>';return {html,text,subject:`Down to the Details | Cortland on Ponce | 11/16/2026`};}
function dtdPage(r){
 const g=DTD_GROUP[r],set=DTD_SETS[g],S=dtState(g),a=S.area,A=DTD[a],miss=dtMissing(g);
 const all=set.areas.reduce((o,x)=>{const n=areaCount(S,x);o.t+=n.t;o.c+=n.c;return o;},{t:0,c:0});
 const rated=set.areas.reduce((n,x)=>n+DTD[x].sections.filter((_,si)=>S.rate[`${x}|${si}`]).length,0),secs=set.areas.reduce((n,x)=>n+DTD[x].sections.length,0);
 const sent=S.sent?(()=>{const e=dtdEmail(g,S);return `<section class="card dtsent"><div class="dhead"><h2>Sent at ${S.sent}</h2><span class="pill go">Emailed to ${set.toName}</span></div>
  <p class="small">Live version: sent from the site mailbox automatically. In this mockup, open it in Outlook or copy it.</p>
  <div class="btns"><a class="btn" href="mailto:${encodeURIComponent(set.to)}?subject=${encodeURIComponent(e.subject)}&body=${encodeURIComponent(e.text.slice(0,1800))}">Open in Outlook</a><button class="btn o" style="background:#fff;cursor:pointer" data-dt-copy="${g}">Copy email</button><button class="btn o" style="background:#fff;cursor:pointer" data-dt-edit="${g}">Edit and resend</button></div>
  <div class="dtmail">${e.html}</div></section>`;})():'';
 return `<div class="stack">
  <div class="band" style="background:${colorOf.work}"><p class="kicker" style="color:#0B3A7A">Down to the Details · ${set.cadence}</p><h1 class="title">Today’s walk-through</h1>
   <p class="lead">Every day, walk ${g==='cr'?'the leasing office, tour path and model, pool and fitness center, and common areas':'the community exterior and the maintenance shop'}. Check each statement that’s true, leave it blank if it isn’t, then rate each section. When you submit, it’s emailed to ${set.toName}.</p></div>
  ${sent}
  <section class="card"><div class="dtmeta">
   <div><span class="small">Community</span><b>Cortland on Ponce</b></div><div><span class="small">Date</span><b>Monday, November 16</b></div>
   <label>Completed by<input id="dtBy" data-dt-by="${g}" value="${esc(S.by)}"></label><label>Team members<input id="dtTeam" data-dt-team="${g}" value="${esc(S.team)}" placeholder="Who walked with you"></label></div></section>
  <div class="dtwrap"><div class="stack" style="gap:24px;min-width:0">
   <div class="dttabs" role="tablist" aria-label="Checklist areas">${set.areas.map(x=>{const n=areaCount(S,x);return `<button role="tab" aria-selected="${x===a}" data-dt-area="${x}">${dot(areaRating(S,x))}<span><b>${esc(DTD[x].short)}</b><small>${n.c} of ${n.t}</small></span></button>`;}).join('')}</div>
   <div class="dhead"><div><p class="kicker">Checklist ${A.n}</p><h2 style="font-size:24px;margin:0">${esc(A.title)}</h2></div><div class="btns"><button class="btn o" style="background:#fff;cursor:pointer" data-pdf="${A.n}" data-act="open">Open the PDF</button></div></div>
   ${A.sections.map((_,si)=>dtdSection(S,a,si)).join('')}
   <section class="card"><h2><label for="dtNote">Notes for ${esc(A.short)}</label></h2><textarea id="dtNote" rows="3" data-dt-note="${a}" placeholder="Anything your manager should know about this area">${esc(S.note[a]||'')}</textarea>
    ${set.areas.indexOf(a)<set.areas.length-1?`<div class="btns"><button class="btn" style="border:0;cursor:pointer" data-dt-area="${set.areas[set.areas.indexOf(a)+1]}">Next: ${esc(DTD[set.areas[set.areas.indexOf(a)+1]].short)}</button></div>`:''}</section>
  </div>
  <aside class="dtside"><section class="card"><h2>Ready to submit?</h2>
   <div class="clprog"><span>${all.c} of ${all.t} checked, ${rated} of ${secs} sections rated</span></div><div class="clprog"><div class="bar"><i style="width:${rated/secs*100}%"></i></div></div>
   <ul class="dtreq">${set.areas.map(x=>`<li>${dot(areaRating(S,x))}${esc(DTD[x].title)}<span class="small">${areaRating(S,x)?RATE[areaRating(S,x)][0]:'Not rated yet'}</span></li>`).join('')}</ul>
   ${miss.length?`<p class="small"><b>Still needed:</b> ${miss.slice(0,3).map(esc).join('; ')}${miss.length>3?`, and ${miss.length-3} more`:''}.</p>`:''}
   <button class="btn" style="border:0;cursor:pointer;justify-content:center" data-dt-submit="${g}"${miss.length?' disabled aria-disabled="true"':''}>${S.sent?'Resend to ':'Submit and email '}${g==='cr'?'my CM':'my managers'}</button>
   <p class="small">Your checklist isn’t complete until every Yellow or Red section has a fix in motion.</p></section>
   <section class="card"><h2>How to rate</h2>${['g','y','r'].map(x=>`<p class="small">${dot(x)} <b>${RATE[x][0]}:</b> ${RATE[x][1]}</p>`).join('')}<button class="btn o" style="background:#fff;cursor:pointer" data-tab="work" data-page="Down to the Details Guide">Open the Down to the Details Guide</button></section></aside></div></div>`;}

/* CM and Senior CM: who has submitted today */
function dtdReview(r){
 const live=DTD_SUBS.map(s=>({...s,live:true}));
 const sample=[{who:'[Service Technician]',t:'Service Technician',time:'9:05 AM',areas:{c01:'g',c02:'y'},att:2},{who:'[Community Relations Manager]',t:'Community Relations Manager',time:'Not yet',areas:{},att:null,due:true}];
 const rows=live.concat(sample);
 return `<div class="stack"><div class="band" style="background:${colorOf.work}"><p class="kicker" style="color:#0B3A7A">Down to the Details</p><h1 class="title">Today’s walk-throughs</h1><p class="lead">Leasing and Sales Consultants and CRMs walk checklists 03 to 06 every day. Service walks 01 and 02 every day. Each report lands in your inbox when it’s submitted, and shows here.</p></div>
  <section class="card"><div class="dhead"><h2>${r==='scm'?'Cortland on Ponce':'Monday, November 16'}</h2><span class="small">${live.length?'':'Submit one as a Leasing and Sales Consultant in Preview as to see it appear here.'}</span></div>
  <div class="calwrap"><table class="calt dtrev"><thead><tr><th>Associate</th><th>Submitted</th><th>Areas</th><th>Needs attention</th><th></th></tr></thead><tbody>
  ${rows.map((x,i)=>`<tr><td><b>${esc(x.who)}</b><br><small>${esc(x.t)}</small></td><td>${x.due?'<span class="cpill out">Not yet</span>':esc(x.time)}</td><td>${Object.keys(x.areas).length?Object.entries(x.areas).map(([a,v])=>`<span class="arate">${dot(v)}${esc(DTD[a].short)}</span>`).join(''):'—'}</td><td>${x.att==null?'—':x.att+' item'+(x.att===1?'':'s')}</td><td>${x.live?`<button class="btn o" style="background:#fff;cursor:pointer;min-height:36px" data-dt-view="${i}">View report</button>`:''}</td></tr>`).join('')}</tbody></table></div>
  <div id="dtView"></div></section></div>`;}

/* PDF library (all six checklists) */
const DTD_FILES=[['00','Down to the Details Guide','The full standards guide with photos, 172 pages','dtd-00'],['01','Community Exterior','Signs, gates, parking, lighting, entry, signage, landscaping','dtd-01'],['02','Maintenance Shop','Shop safety equipment, organization, and documents','dtd-02'],['03','Leasing Office & Clubhouse','Organization, cleanliness, kitchens, clubhouse','dtd-03'],['04','Tour Path & Model Home','The outside path, elevators, model home, available homes','dtd-04'],['05','Pool & Fitness Center','Pool appearance and safety, fitness center','dtd-05'],['06','Common Areas & Amenities','Amenities, courts, playgrounds, pet and trash areas, mail rooms','dtd-06']];
function dtdPdfs(arg,r){
 const mine=r==='service'?['01','02']:['community','crm'].includes(r)?['03','04','05','06']:[];
 const files=DTD_FILES.filter(f=>f[0]!=='00').sort((a,b)=>(mine.includes(b[0])-mine.includes(a[0])));
 return `<div class="stack"><div class="band" style="background:${colorOf.work}"><p class="kicker" style="color:#0B3A7A">Down to the Details</p><h1 class="title">${r==='service'?'Service Checklists':'CR Checklists'}</h1><p class="lead">Printable versions of every Down to the Details checklist. ${mine.length?'Yours are first and are also in your daily walk-through.':'Your team walks these every day.'}</p></div>
  <div class="grid">${files.map(f=>`<div class="card"><p class="kicker">Checklist ${f[0]}${mine.includes(f[0])?' · Daily for you':''}</p><h2>${esc(f[1])}</h2><p style="flex-grow:1">${esc(f[2])}</p><div class="btns"><button class="btn" style="border:0;cursor:pointer" data-pdf="${f[0]}" data-act="open">Open PDF</button><button class="btn o" style="background:#fff;cursor:pointer" data-pdf="${f[0]}" data-act="download">Download</button></div></div>`).join('')}</div></div>`;}

/* The guide: chapters, topics with page numbers, search, and a viewer */
let GUIDE=null;const guideData=()=>GUIDE||(GUIDE=JSON.parse(document.getElementById('dtd-guide-index').textContent));
function dtdGuide(){
 const G=guideData(),q=(state.gq||'').trim().toLowerCase();
 const res=q?G.pages.filter(p=>(p.t+' '+p.x).toLowerCase().includes(q)).slice(0,40):[];
 const snip=x=>{const i=x.toLowerCase().indexOf(q);return i<0?x.slice(0,140):(i>60?'…':'')+x.slice(Math.max(0,i-60),i+100)+'…';};
 return `<div class="stack"><div class="band" style="background:${colorOf.work}"><p class="kicker" style="color:#0B3A7A">Resource guide</p><h1 class="title">Down to the Details Guide</h1><p class="lead">The standards behind every checklist, with photos of what to do and what not to do. Pick a topic or search, and the guide opens to that page.</p></div>
  <div class="row" style="gap:28px;align-items:flex-start"><div class="stack" style="flex:1 1 340px;gap:20px;min-width:0">
   <div><label for="dgQ" class="sr-only">Search the guide</label><input id="dgQ" type="search" value="${esc(state.gq||'')}" placeholder="Search the guide, try “cords” or “welcome mat”" style="width:100%;height:48px;border:1px solid #C9D3E6;border-radius:12px;padding:0 16px;font-size:16px;color:var(--ink)"></div>
   <div id="dgList">${q?`<p class="small" aria-live="polite">${res.length} page${res.length===1?'':'s'}</p>`+res.map(p=>`<button class="res artlink" data-gp="${p.p}"><b>${esc(p.t||p.ch)}</b><span>Page ${p.p} · ${esc(p.ch)}</span><span style="color:#33415E">${esc(snip(p.x))}</span></button>`).join('')
    :G.chapters.map(c=>`<details class="card dgch"${c.open?' open':''}><summary><b>${esc(c.n)}</b><span class="small">Page ${c.p}</span></summary><div class="dgtop">${c.topics.map(t=>`<button class="dgt" data-gp="${t.p}"><span>${esc(t.t)}</span><span class="small">p. ${t.p}</span></button>`).join('')}</div></details>`).join('')}</div></div>
   <div class="card" style="flex:2 1 520px;padding:14px;min-width:0"><div class="dhead"><h2 style="font-size:16px">${state.gp?`Page ${state.gp}`:'Cover'}</h2><div class="btns"><button class="btn o" style="background:#fff;cursor:pointer;min-height:36px" data-pdf="00" data-act="open" data-page="${state.gp||1}">Open full screen</button><button class="btn o" style="background:#fff;cursor:pointer;min-height:36px" data-pdf="00" data-act="download">Download</button></div></div>
    <div id="dgViewer" style="position:relative;height:calc(100vh - 220px);min-height:640px;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:#F7F9FD"></div></div></div></div>`;}
const _blob={};
function pdfUrl(n){const el=document.getElementById('dtd-'+n);if(!el)return 'about:blank';if(!_blob[n]){const b=atob(el.textContent.trim()),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);_blob[n]=URL.createObjectURL(new Blob([u],{type:'application/pdf'}));}return _blob[n];}
function showGuidePage(){const v=document.getElementById('dgViewer');if(!v)return;v.innerHTML=`<p class="small" style="position:absolute;inset:auto 0 0 0;padding:16px;text-align:center">If the page doesn’t show here, use Open full screen.</p><iframe title="Down to the Details Guide, page ${state.gp||1}" src="${pdfUrl('00')}#page=${state.gp||1}&view=FitH" style="position:relative;width:100%;height:100%;border:0;background:transparent"></iframe>`;}

/* keep the page in place while it updates */
function curKey(){const r=roleKey(),p=pagesFor(state.tab,r);return (p.find(x=>x[0]===state.page)||p[0])[1];}
function dtRefresh(){const y=window.scrollY,id=document.activeElement&&document.activeElement.id;document.getElementById('content').innerHTML=render_key(curKey(),roleKey());if(id){const el=document.getElementById(id);if(el)el.focus({preventScroll:true});}window.scrollTo(0,y);}
document.addEventListener('click',e=>{
 const P=e.target.closest('[data-pdf]');if(P){e.preventDefault();const n=P.dataset.pdf,u=pdfUrl(n);
  if(P.dataset.act==='download'){const f=DTD_FILES.find(x=>x[0]===n),a=document.createElement('a');a.href=u;a.download=`${n} - Down to the Details${n==='00'?'':' - '+f[1]}.pdf`;document.body.appendChild(a);a.click();a.remove();}
  else window.open(u+(P.dataset.page?'#page='+P.dataset.page:''),'_blank');return;}
 const GP=e.target.closest('[data-gp]');if(GP){state.gp=+GP.dataset.gp;const h=document.querySelector('#dgViewer');if(h){h.closest('.card').querySelector('h2').textContent='Page '+state.gp;h.closest('.card').querySelector('[data-pdf][data-act="open"]').dataset.page=state.gp;showGuidePage();if(innerWidth<900)h.scrollIntoView({behavior:'smooth'});}return;}
 const g=roleKey(),G=DTD_GROUP[g];
 const ar=e.target.closest('[data-dt-area]');if(ar&&G){dtState(G).area=ar.dataset.dtArea;dtRefresh();document.querySelector('.dttabs')?.scrollIntoView({block:'start',behavior:'smooth'});return;}
 const rt=e.target.closest('[data-dt-rate]');if(rt&&G){const S=dtState(G),k=rt.dataset.dtRate;S.rate[k]=rt.dataset.v;if(S.rate[k]==='g'){delete S.fix[k];}dtRefresh();return;}
 const sb=e.target.closest('[data-dt-submit]');if(sb&&G&&!sb.disabled){const S=dtState(G);S.sent=new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
  const att=DTD_SETS[G].areas.reduce((n,a)=>{const c=areaCount(S,a);return n+c.t-c.c;},0),areas={};DTD_SETS[G].areas.forEach(a=>areas[a]=areaRating(S,a));
  const i=DTD_SUBS.findIndex(x=>x.g===G);const rec={g:G,who:S.by,t:G==='cr'?(g==='crm'?'Community Relations Manager':'Leasing and Sales Consultant'):'Service Associate',time:S.sent,areas,att,email:dtdEmail(G,S)};if(i>=0)DTD_SUBS[i]=rec;else DTD_SUBS.unshift(rec);
  dtRefresh();window.scrollTo({top:0,behavior:'smooth'});return;}
 const ed=e.target.closest('[data-dt-edit]');if(ed&&G){dtState(G).sent=null;dtRefresh();return;}
 const cp=e.target.closest('[data-dt-copy]');if(cp&&G){const m=dtdEmail(G,dtState(G));try{navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([m.html],{type:'text/html'}),'text/plain':new Blob([m.text],{type:'text/plain'})})]);cp.textContent='Copied';}catch(_){navigator.clipboard&&navigator.clipboard.writeText(m.text);cp.textContent='Copied as text';}return;}
 const vw=e.target.closest('[data-dt-view]');if(vw){const s=DTD_SUBS[+vw.dataset.dtView];document.getElementById('dtView').innerHTML=s?`<div class="dtmail" style="margin-top:8px"><p class="small"><b>Subject:</b> ${esc(s.email.subject)}</p>${s.email.html}</div>`:'';return;}
},true);
document.addEventListener('change',e=>{const G=DTD_GROUP[roleKey()];if(!G)return;const S=dtState(G);
 const it=e.target.closest('[data-dt-item]');if(it){S.done[it.dataset.dtItem]=it.checked;const k=it.dataset.dtItem.split('|').slice(0,2).join('|');const {t,c}=secCount(S,...k.split('|').map((v,i)=>i?+v:v));if(c<t&&S.rate[k]==='g')delete S.rate[k];dtRefresh();return;}
 const fx=e.target.closest('[data-dt-fix]');if(fx){S.fix[fx.dataset.dtFix]=fx.checked;dtRefresh();}});
document.addEventListener('input',e=>{const G=DTD_GROUP[roleKey()];
 if(e.target.id==='dgQ'){state.gq=e.target.value;const l=document.getElementById('dgList');const tmp=document.createElement('div');tmp.innerHTML=dtdGuide();l.innerHTML=tmp.querySelector('#dgList').innerHTML;return;}
 if(!G)return;const S=dtState(G);
 if(e.target.dataset.dtNote!=null)S.note[e.target.dataset.dtNote]=e.target.value;
 else if(e.target.dataset.dtSnote!=null)S.snote[e.target.dataset.dtSnote]=e.target.value;
 else if(e.target.dataset.dtBy!=null){S.by=e.target.value;}
 else if(e.target.dataset.dtTeam!=null)S.team=e.target.value;});
document.addEventListener('focusout',e=>{if(e.target.dataset&&e.target.dataset.dtBy!=null)dtRefresh();});

/* Home: status of today's walk-through */
function dtdCard(r){const G=DTD_GROUP[r];if(!G)return '';const S=dtState(G);
 return `<div class="report"><p><b>Down to the Details</b>${S.sent?`Sent at ${S.sent}.`:`${DTD_SETS[G].cadence}. Not submitted yet.`}</p><button class="btn${S.sent?' o':''}" style="${S.sent?'background:#fff;':'border:0;'}cursor:pointer" data-tab="work" data-page="Down to the Details">${S.sent?'View':'Start walk-through'}</button></div>`;}

