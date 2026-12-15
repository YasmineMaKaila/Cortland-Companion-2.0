/* ---------- Senior Community Manager (more than one community) ---------- */
DASH.scm={src:'Daily Report', scope:'4 communities',
 glance:[['Occupancy, 4 communities','90.8%','Goal 91.9%','warn'],['Communities at goal','1 of 4','','warn'],['Leases vs week goal','3 of 12','On pace for Monday','ok'],['Still needed this month','34','As of Friday’s pull',''],['Reports in today','2 of 4','Due by 6 PM','warn'],['Unanswered','5','Reviews and questions, all 4','bad']],
 race:{sub:'Week of Nov 16, 12 leases across your communities',pill:['9 leases to the week goal','warn'],lanes:[
  {l:'Week leases, all communities',v:3/12,pace:1/6,t:'3 of 12, on pace',img:'atl',win:'Week goal met across your communities.'},
  {l:'Communities at occupancy goal',v:1/4,t:'1 of 4',img:'teal',win:'Every community at goal.'},
  {l:'Reports on time',v:1,t:'Every open day so far',img:'dheart',win:'Every report in on time this week.'}]},
 board:{title:'Your community race',rows:[['Cortland Park 83',50,100],['Cortland on Ponce',25,100],['Cortland Holcomb Bridge',25,100],['Cortland Peachtree Corners',0,100]],pct:true,sample:true},
 badges:[['heart','Goal getter',0],['teal','Inbox zero',0],['dheart','On time',1]]};
CL.scm={week:['Every community’s Daily Report in by 6 PM','Approve schedule changes for each community','Clear weekly hours check flags across your communities','Review the community race with each team'],
 month:['Month-end occupancy vs budget for each community with your Associate Director of Operations','Build next month’s schedule for each community','Spend time on site at each community'],
 quarter:['Development goal check-ins with each associate','Plan resident events with each Community Relations Manager','Leaders Boot Camp session [#]']};
PINS.scm=[['Daily Report','daily','Daily Report'],['Team Goals','goals','Team Goals'],['Operations Tool Box','tools','Operations Tool Box'],['Leaders Boot Camp','learn','Leaders Boot Camp']];
PINS.crm=[['Daily Report','daily','Daily Report']].concat(PINS.crm);
DASH.crm.src='Daily Report';

