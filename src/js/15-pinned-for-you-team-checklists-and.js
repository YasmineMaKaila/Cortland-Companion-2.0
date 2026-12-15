/* ---------- Pinned for you: team checklists and My Tool Box ---------- */
const TB=['My Tool Box','tools','My Tool Box'];
Object.assign(PINS,{
 community:[['Daily Report','daily','Daily Report'],['CR Checklists','work','CR Checklists'],TB,['First 90 Days','learn','First 90 Days']],
 cm:[['Daily Report','daily','Daily Report'],['CR Checklists','work','CR Checklists'],TB,['Team Goals','goals','Team Goals']],
 scm:[['Daily Report','daily','Daily Report'],['CR Checklists','work','CR Checklists'],TB,['Team Goals','goals','Team Goals']],
 crm:[['Daily Report','daily','Daily Report'],['CR Checklists','work','CR Checklists'],TB,['Team Goals','goals','Team Goals']],
 dm:[['Team Goals','goals','Team Goals'],['CR Checklists','work','CR Checklists'],TB,['Leaders Boot Camp','learn','Leaders Boot Camp']],
 do:[['Team Goals','goals','Team Goals'],['CR Checklists','work','CR Checklists'],TB,['Leaders Boot Camp','learn','Leaders Boot Camp']],
 sas:[['SAS Pod Playbook','work','SAS Pod Playbook'],['SAS Checklists','work','SAS Checklists'],TB,['My COE Goals','goals','My COE Goals']],
 rs:[['RS Pod Playbook','work','RS Pod Playbook'],['RS Checklists','work','RS Checklists'],TB,['My COE Goals','goals','My COE Goals']],
 art:[['Delinquency Playbook','work','Delinquency Playbook'],['RS Checklists','work','RS Checklists'],TB,['My COE Goals','goals','My COE Goals']],
 hub:[['Resource Center','work','Resource Center'],TB,['My KPIs','goals','My KPIs'],['PK Files & Links','tools','PK Files & Links']],
 leader:[['Team Playbooks','work','Team Playbooks'],['Team Checklists','work','Team Checklists'],['Team Goals','goals','Team Goals'],['Leaders Boot Camp','learn','Leaders Boot Camp']],
 service:[['Service Guides','work','Service Guides'],TB,['The CODE','culture','The CODE']],
 csc:[['Funnel Guides','work','Funnel Guides'],TB,['The CODE','culture','The CODE']]});
CL.rs.week[2]='Work through RS Checklists for [task]';
const DD=['Down to the Details','work','Down to the Details'];
PINS.community=[['Daily Report','daily','Daily Report'],DD,TB,['My Journey','learn','My Journey']];
PINS.crm=[['Daily Report','daily','Daily Report'],DD,TB,['Team Goals','goals','Team Goals']];
PINS.cm=[['Daily Report','daily','Daily Report'],DD,TB,['Team Goals','goals','Team Goals']];
PINS.scm=[['Daily Report','daily','Daily Report'],DD,TB,['Team Goals','goals','Team Goals']];
PINS.service=[['Facilities: My tasks','fac','My tasks'],['Community map','work','Community map'],DD,['Service Guides','work','Service Guides'],TB];
CL.community.week.unshift('Walk Down to the Details every day and send it to your CM');
CL.crm.week.unshift('Walk Down to the Details every day and send it to your CM');
CL.service.week.unshift('Walk Down to the Details every day: Community Exterior and Maintenance Shop');
CL.cm.week.splice(1,0,'Review each day’s Down to the Details reports and follow up on Yellow and Red');
CL.scm.week.splice(1,0,'Review Down to the Details reports from each community');

