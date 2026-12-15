/* ---------- Pages per tab, per role (max 5) ---------- */
function pagesFor(tab,r){
 const pb=PLAYBOOK[r];
 switch(tab){
  case 'home': return [['My Dashboard','dash']];
  case 'daily': return [['Daily Report','dar']];
  case 'portfolio': return [['Portfolio Dashboard','mdd']];
  case 'fac': return fxPages(r);
  case 'map': return cmPages(r);
  case 'wo': return woPages(r);
  case 'work':
   if(r==='sas') return [['Overview','pb-over:sas'],['SAS Pod Playbook','pb-embed:sas'],['Plays','pb-plays:sas'],['SAS Checklists','checklists:sas'],['Resources','pb-res:sas']];
   if(r==='rs'||r==='art') return [['Overview','pb-over:'+r],[pb.embed,'pb-embed:'+r],['Plays','pb-plays:'+r],['RS Checklists','checklists:rs'],['Resources','pb-res:'+r]];
   if(r==='hub') return [['Overview','hub-over'],['Resource Center','lib:all'],['Talk Tracks','lib:talk'],['Qualifying Criteria','lib:crit'],['Hub Dictionary','lib:dict'],['Guides','guides']];
   if(r==='leader') return [['Team Playbooks','team-pb'],['SAS Pod Playbook','pb-embed:sas'],['RS Pod Playbook','pb-embed:rs'],['Delinquency Playbook','pb-embed:art'],['Team Checklists','checklists:coe']];
   if(r==='csc') return [['Funnel Guides','funnel'],['CSC Guides','csc-guides'],['Guides','guides']];
   if(r==='service') return [['Down to the Details','dtd'],['Service Checklists','dtd-pdfs:svc'],['Down to the Details Guide','dtd-guide'],['Service Guides','svc-guides']];
   if(r==='community'||r==='crm') return [['Down to the Details','dtd'],['CR Checklists','dtd-pdfs:cr'],['Down to the Details Guide','dtd-guide'],['Funnel Guides','funnel']];
   if(r==='cm'||r==='scm') return [['Down to the Details','dtd-review'],['Core Walk Results','cw-cm'],['CR Checklists','dtd-pdfs:cr'],['Down to the Details Guide','dtd-guide'],['Funnel Guides','funnel']];
   if(r==='do'||r==='md') return [['Core Walks','corewalk'],['CR Checklists','dtd-pdfs:cr'],['Down to the Details Guide','dtd-guide'],['Funnel Guides','funnel']];
   return [['CR Checklists','dtd-pdfs:cr'],['Down to the Details Guide','dtd-guide'],['Funnel Guides','funnel']];
  case 'learn': {
   const p=[['My Journey','journey']];
   if(guideKey(r)) p.push(['Onboarding Checklist','onb']);
   if(r==='hub') p.push(['New Specialist Central','lib:newspec']);
   p.push(['First 90 Days','f90'],['Cortland Core','core'],['EDGE','edge']);
   if(r==='leader'||LEAD.includes(r)||guideKey(r)==='svcmgr') p.push(['Leaders Boot Camp','boot']);
   return p;}
  case 'goals':
   if(r==='leader'||LEAD.includes(r)) return [['My Goals','goals-mine'],['Team Goals','goals-team'],['One-on-ones','oneonone']];
   if(r==='hub') return [['My KPIs','lib:kpi'],['My COE Goals','goals-mine'],['One-on-ones','oneonone']];
   if(COE.includes(r)) return [['My COE Goals','goals-mine'],['One-on-ones','oneonone']];
   return [['My Development Goals','goals-mine'],['One-on-ones','oneonone']];
  case 'tools': {
   if(r==='hub') return [['My Tool Box','tools:hub'],['PK Files & Links','lib:links']];
   const d=COE.includes(r)?'coe':LEAD.includes(r)?'community':r;
   return [['My Tool Box','tools:'+d]];}
  case 'culture': return r==='hub'?[['The CODE','code'],['Our Values','values'],['Dress Code & Standards','lib:dress'],['Mission & Credo','lib:mission'],['Recognition','lib:recog'],['Associate Resource Groups','arg']]:[['The CODE','code'],['Our Values','values'],['Dress to Impress','dress'],['Associate Resource Groups','arg']];
 }
}

