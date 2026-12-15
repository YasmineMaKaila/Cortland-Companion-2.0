/* ---------- Content data ---------- */
const STEPS={
 sas:['Find your market in the SAS Pod Playbook','Review play: [Play name]','Update your COE Goals for [quarter]'],
 rs:['Find your pod in the RS Pod Playbook','Review play: [Play name]','Update your COE Goals for [quarter]'],
 art:['Look up a step in the Delinquency Playbook','Review play: [Play name]','Update your COE Goals for [quarter]'],
 hub:['Review the Talk Track for [topic]','Check your KPIs for this week','Look up a Hub Dictionary term you’re unsure about'],
 leader:['Review [team member]’s goals','Prepare for Leaders Boot Camp session [#]','Check playbook review flags for [team]'],
 community:['First 90 Days workbook — week [#] reflection','Cortland Core session [#] guided notes','Review the Dress to Impress guide'],
 service:['Check today’s service requests in SightPlan','Review the [guide title] Service Guide','Review The CODE with your manager'],
 csc:['Set up access to [tool name] in your Toolbox','Read the Funnel guide: [guide title]','Review The CODE with your manager'],
  cm:['Approve this week’s schedule changes','Give a teammate a Love how you… shout-out','Prepare for Leaders Boot Camp session [#]'],
  crm:['Answer the open Birdeye reviews','Plan this month’s resident event','Reply to resident and prospect questions waiting today'],
  dm:['Check which communities haven’t submitted today’s report','Review the portfolio race with your Community Managers','Review [Community Manager]’s goals'],
  do:['Review the group race before Friday’s leasing goals refresh','Follow up with communities under their occupancy goal','Review [Associate Director of Operations]’s goals']
};
const PINS={
 sas:[['SAS Pod Playbook','work','SAS Pod Playbook'],['My COE Goals','goals','My COE Goals'],['COE Tool Box','tools','COE Tool Box']],
 rs:[['RS Pod Playbook','work','RS Pod Playbook'],['Resident Services Checklists','work','Resident Services Checklists'],['My COE Goals','goals','My COE Goals']],
 art:[['Delinquency Playbook','work','Delinquency Playbook'],['Resident Services Checklists','work','Resident Services Checklists'],['My COE Goals','goals','My COE Goals']],
 hub:[['Resource Center','work','Resource Center'],['My KPIs','goals','My KPIs'],['PK Files & Links','tools','PK Files & Links']],
 leader:[['Team Playbooks','work','Team Playbooks'],['Team Goals','goals','Team Goals'],['Leaders Boot Camp','learn','Leaders Boot Camp']],
 service:[['Service Guides','work','Service Guides'],['Service Tool Box','tools','Service Tool Box'],['The CODE','culture','The CODE']],
 community:[['Daily Report','daily','Daily Report'],['Resident Services Checklists','work','Resident Services Checklists'],['Operations Tool Box','tools','Operations Tool Box'],['First 90 Days','learn','First 90 Days']],
 csc:[['Funnel Guides','work','Funnel Guides'],['CSC Tool Box','tools','CSC Tool Box'],['The CODE','culture','The CODE']],
  cm:[['Daily Report','daily','Daily Report'],['Team Goals','goals','Team Goals'],['Operations Tool Box','tools','Operations Tool Box'],['Leaders Boot Camp','learn','Leaders Boot Camp']],
  crm:[['Funnel Guides','work','Funnel Guides'],['Team Goals','goals','Team Goals'],['Operations Tool Box','tools','Operations Tool Box']],
  dm:[['Team Goals','goals','Team Goals'],['Operations Tool Box','tools','Operations Tool Box'],['Leaders Boot Camp','learn','Leaders Boot Camp']],
  do:[['Team Goals','goals','Team Goals'],['Operations Tool Box','tools','Operations Tool Box'],['Leaders Boot Camp','learn','Leaders Boot Camp']]
};
const NEWS=[['Resident Services','[Headline from the Resident Services SharePoint site]'],['Talent Development','[Upcoming training announcement]'],['[Your department]','[Department news item]']];
const SERVE=['We Make Everyone Feel Welcome','We Are Kind','We Are Positive and Optimistic','We Follow Up and Follow Through','We Go Beyond'];
const OWN=['We Recognize Safety Begins with Me','We Take Pride in Our Space','We See It, We Own It, We Solve It','We Pursue Everyday Excellence','We Are the Brand (Be the Brand)'];
const VALUES=[["v1", "Love what you do, and let it show", ["We celebrate the wins and are optimistic during the challenges.", "We inspire and encourage others through our pursuit of excellence.", "We care deeply about Cortland, the people we serve, and our success.", "We approach our tasks with intention and take pride in what we accomplish.", "We know what greatness looks like, and we value the diversity and skill behind our success."]], ["v2", "Do the right thing for the right reason", ["We place more importance on doing the right thing than doing things the right way.", "We all make coffee and pick up the trash.", "We treat everyone with courtesy and respect.", "We are genuine and honest in our communication, without being jerks.", "We are transparent because we believe in what we’re doing and can back up our actions with sound data and strategic thought."]], ["v3", "Listen, with your heart and your mind", ["We know how to balance emotion and reason, and we make strategic decisions without relying on just one or the other.", "We appreciate others’ perspectives – even if we don’t agree.", "We listen actively and are slow to judge.", "We pay attention to the details – and don’t hesitate to take a second, third, or tenth look at something.", "We consistently try to see what our residents, investors, and fellow associates see – and react accordingly."]], ["v4", "Grow together, and play as a team", ["We value what others bring to the table and enable those on our team to be the best versions of themselves.", "We don’t feed negativity, and we know the difference between good-natured banter, discreet venting, and gossip.", "We welcome feedback, and we know how to have helpful conversations – without disparagement.", "We do what we can to simplify, and we avoid wasting others’ time.", "We take care of each other – in the good times and the bad."]], ["v5", "Have the courage to be better", ["We learn continuously, and we aren’t afraid to ask questions.", "We look at challenges as opportunities to grow and grow others.", "We don’t subscribe to convention, and we don’t settle – instead, we take smart risks and work to outperform ourselves.", "We’re quick to own our mistakes and learn from them.", "We aren’t afraid to question something that doesn’t fit Cortland’s mission, culture, or core values."]]];
const DRESS=[['Jackets & blazers','Black, blue, or gray color palette. Patterns are welcome within those colors.',1],['Cardigans','Black, blue, or gray color palette. Patterns are welcome within those colors.',1],['Blouses','Choose colors and patterns that represent your personal brand and help you feel your best. Sleeveless blouses and dresses are worn with a professional cardigan or blazer.',0],['Name badge','Wear your name badge at all times.',0],['Skirts & dresses','Gray, blue, or black. [Remaining guideline from the original page]',1]];
const APPS={
 TEAM:['Microsoft Teams','Your hub for virtual meetings, team chats, and quick collaboration.'],
 OUTLOOK:['Outlook','Manage your email and calendar all in one place.'],
 ONENOTE:['OneNote','Digital notebooks for meeting notes, training, and ideas.'],
 ENGAGE:['Viva Engage','Company-wide communities, announcements, and conversations.'],
 CONN:['Cortland Connect','[What Cortland Connect is used for]'],
 HELPDESK:['Help Desk','Get IT help and submit a support ticket.'],
 UKG:['UKG','Time, pay, and HR self-service.'],
 TQ:['TalentQuest','Performance reviews, goals, and talent development.'],
 ONESITE:['RealPage / OneSite','Leasing, accounting, financials, and property management.'],
 FUNNEL:['Funnel','Manage leads and applications, and communicate with residents.'],
 SIGHTPLAN:['SightPlan','Service requests, make-readies, and maintenance operations.'],
 COUPA:['Coupa','Purchasing and procurement.'],
 CONCUR:['Concur','Travel and expense reports.'],
 POWERBI:['Power BI','Reports and dashboards.'],
 JETTY:['Jetty','Deposit alternative that can lower up-front move-in costs for eligible future residents.'],
 PEEK:['Peek','Immersive 3D and 360° virtual tours of apartment homes and communities.']};
const EVERYONE=['TEAM','OUTLOOK','ONENOTE','ENGAGE','CONN','HELPDESK','UKG','TQ'];
const DEPTS={
 community:['Operations Tool Box','OPS','On-site: our community teams and those that support them.',['ONESITE','FUNNEL','SIGHTPLAN','COUPA']],
 service:['Service Tool Box','SERVICE','Our service teams keeping communities running.',['SIGHTPLAN','ONESITE','COUPA']],
 csc:['CSC Tool Box','CSC','[Who the CSC tool box supports]',['ONESITE','FUNNEL','POWERBI','CONCUR']],
 hub:['Leasing Hub Tool Box','COE','The Leasing Hub: specialists connecting future residents with our communities.',['FUNNEL','ONESITE','JETTY','PEEK','POWERBI']],
 coe:['COE Tool Box','COE','Centers of Excellence: the teams supporting our communities behind the scenes.',['ONESITE','POWERBI','CONCUR','COUPA']]};
const CHECKLISTS=['Adding Rentable Items','Subsidy Renewal','Resident Release'];
const SIMPLE={
 funnel:['Funnel Guides','Step-by-step guides for managing leads and applications and communicating with residents in Funnel.',[1,2,3].map(()=>['[Guide title]','Guide · [length]'])],
 'svc-guides':['Service Guides','[What Service associates will find here]',[1,2,3].map(()=>['[Guide title]','Guide · [length]'])],
 'csc-guides':['CSC Guides','[What CSC associates will find here]',[1,2,3].map(()=>['[Guide title]','Guide · [length]'])],
 core:['Cortland Core','Guided notes for the Cortland Core course. Each page relates to a training session, and linked resources open the related SOE or document.',[1,2,3].map(n=>['Session '+n+': [Session title]','Guided notes'])],
 edge:['EDGE','[EDGE program description]',[1,2,3].map(()=>['[Resource title]','[Type]'])],
 boot:['Leaders Boot Camp','[Leaders Boot Camp program description]',[1,2,3].map(n=>['Session '+n+': [Session title]','[Date] · [Materials]'])]
};


