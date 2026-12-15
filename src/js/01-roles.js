/* ---------- Roles ---------- */
const ROLE_OF={'COE – SAS Associate':'sas','COE – RS Associate':'rs','COE – ART (RS)':'art','COE – Leasing Hub Specialist':'hub','COE Leader':'leader','Leasing and Sales Consultant':'community','Senior Community Manager':'scm','CSC Associate':'csc','Talent Development Manager':'csc','Service Associate':'service','Maintenance Technician':'service','Service Manager':'service','Community Manager':'cm','Community Relations Manager':'crm','Associate Director of Operations':'dm','Director of Operations':'do','Managing Director':'md','Regional Facilities Manager':'rfm'};
const LEAD=['cm','scm','crm','dm','do','md'];
const DAR_ROLES=['community','cm','scm','crm'];   // Daily Report is their second tab
const SITE=['community','cm','scm','crm','service','csc'];   // community leadership
const MULTI=['dm','do','md','rfm'];
const PORTFOLIO_ROLES=['dm','do','md','rfm'];
const WO_ROLES=['community','cm','scm','crm','rs','art','dm','do','md'];   // Work Orders tab
const FAC_ROLES=['service','rfm','cm','scm','dm','do','md'];   // Facilities tab (rebuilt Facilities Dashboard)   // Portfolio tab: the MD Team Dashboard's DO / MD view             // lead more than one community
const COE=['sas','rs','art','hub','leader'];
/* My Community tab: units, work orders, problem units and Down to the Details. Plural for anyone who covers more than one community. */
const COMM_ROLES=['community','cm','scm','crm','rs','art','sas','service','rfm','dm','do','md'];
const COMM_MULTI=['scm','dm','do','md','rfm','sas','rs','art'];
const commLabel=r=>COMM_MULTI.includes(r)?'My Communities':'My Community';
const PROB_ROLES=['community','cm','scm','crm','service','rfm','dm','do','md'];   // Problem units: community, service and leadership, no COE
const roleSel=document.getElementById('role');
const roleKey=()=>ROLE_OF[roleSel.value]||'community';

