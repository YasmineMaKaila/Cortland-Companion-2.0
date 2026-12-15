/* ---------- Checklists: this week, this month, this quarter ---------- */
const PERIODS=[['week','This week','Week of Nov 16'],['month','This month','November'],['quarter','This quarter','Q4, October to December']];
const CL={
 community:{week:['Follow up on every Funnel prospect without a task','Get Birdeye reviews and resident questions to zero by Friday','First 90 Days workbook: week [#] reflection','Review the Talk Track for [topic]'],
  month:['Close your share of the month leasing goal (12 still needed)','Cortland Core session [#] guided notes','Give two Love how you… shout-outs','Review the Dress to Impress guide'],
  quarter:['Update My Development Goals with your manager','Finish EDGE module [#]','Q4 check-in: wins and what you want to grow next']},
 cm:{week:['Daily Report in by 6 PM every open day','Approve schedule changes and send the final schedule','Clear every flag on the weekly hours check','Review the leasing leaderboard with your team'],
  month:['Month-end occupancy vs budget review with your Associate Director of Operations','Build next month’s schedule','Recognize each teammate at least once','Leaders Boot Camp session [#]'],
  quarter:['Development goal check-in with each associate','Plan next quarter’s resident events with your CRM','Review team training progress with your TDM']},
 crm:{week:['Answer every open Birdeye review','Reply to resident and prospect questions the same day','Send this week’s resident communication'],
  month:['Host this month’s resident event','Review the rating trend with your Community Manager','Share a resident win in Love how you…'],
  quarter:['Plan next quarter’s event calendar','Reputation review with your Associate Director of Operations','Update My Goals with your manager']},
 service:{week:['Clear overdue work orders','Turn every make-ready due this week','Hand off on-call notes before the weekend'],
  month:['Finish preventive maintenance for [area]','Complete the monthly safety walk','Review the [guide title] Service Guide'],
  quarter:['Inventory and equipment check','Safety training refresher','Update My Development Goals with your manager']},
 csc:{week:['[Weekly task]','[Weekly task]','[Weekly task]'],month:['[Monthly task]','[Monthly task]'],quarter:['[Quarterly task]','Update My Development Goals with your manager']},
 sas:{week:['Keep your queue within SLA every day','Review play: [Play name]','Check SAS Pod Playbook updates for your markets'],
  month:['Quality review with your COE Leader','Refresh one market you don’t work every day'],
  quarter:['Update your COE Goals for Q4','Cross-train on [market]']},
 rs:{week:['Keep your tasks within SLA every day','Review play: [Play name]','Work through Resident Services Checklists for [task]'],
  month:['Quality review with your COE Leader','Subsidy renewals due next month started'],
  quarter:['Update your COE Goals for Q4','Cross-train on [pod]']},
 art:{week:['Work every promise due','Send late fee and notice letters on schedule','Look up the state rule for [step] in the Delinquency Playbook'],
  month:['Month-end collections vs goal review','Clear open items to confirm in the playbook'],
  quarter:['Update your COE Goals for Q4','State rule refresher for [state]']},
 hub:{week:['Check your KPIs and bonus tier','Listen back to one call for AIQC','Review the Talk Track for [topic]'],
  month:['Bonus tier review with your COE Leader','Look up three Hub Dictionary terms you’re unsure about'],
  quarter:['Update My COE Goals for Q4','Refresh PK files for [market]']},
 leader:{week:['Review the pod race and lowest pod','Check playbook review flags for [team]','Recognize a pod win'],
  month:['One-on-one with each associate','Quality calibration across pods'],
  quarter:['Team Goals review and reset','Leaders Boot Camp session [#]','Talent plan review with your TDM']},
 dm:{week:['Every community’s Daily Report in each open day','Review the portfolio race with your Community Managers','Follow up with communities behind pace'],
  month:['Month-end occupancy vs budget review with each Community Manager','Visit [#] communities','Review the leasing goal refresh with your DO'],
  quarter:['Goal check-in with each Community Manager','Talent and training review with your TDM','Leaders Boot Camp session [#]']},
 do:{week:['Review the group race before Friday’s leasing goals refresh','Follow up with communities under their occupancy goal','Check Daily Report on-time rate by portfolio'],
  month:['Month-end review with each Associate Director of Operations','Budget vs actual occupancy across the region'],
  quarter:['Goal check-in with each Associate Director of Operations','Regional talent review with your TDM','Plan next quarter’s focus communities']}
};
let clDone={};
function clBody(r){
 const p=state.cl||'week',items=CL[r][p],n=items.filter((_,i)=>clDone[`${r}-${p}-${i}`]).length;
 return `${p==='week'?reportCard(r):''}<div class="clprog"><span id="clTxt">${n} of ${items.length} done</span><div class="bar"><i id="clBar" style="width:${n/items.length*100}%"></i></div></div>
  ${items.map((t,i)=>{const id=`${r}-${p}-${i}`;return `<div class="check"><input type="checkbox" id="cl-${id}" data-cl="${id}"${clDone[id]?' checked':''}><label for="cl-${id}">${esc(t)}</label></div>`;}).join('')}`;}
function checklistCard(r){
 const p=state.cl||'week';
 return `<section class="card" id="clCard"><div class="dhead"><h2>Your checklist</h2><span class="small" id="clSub">${PERIODS.find(x=>x[0]===p)[2]}</span></div>
  <div class="seg" role="tablist" aria-label="Checklist period">${PERIODS.map(x=>`<button role="tab" aria-selected="${x[0]===p}" data-cl-period="${x[0]}">${x[1]}</button>`).join('')}</div>
  <div id="clBody" role="tabpanel">${clBody(r)}</div></section>`;}

