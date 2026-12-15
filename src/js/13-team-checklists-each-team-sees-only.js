/* ---------- Team checklists: each team sees only its own ---------- */
const CL_SETS={
 rs:{team:'Resident Services',title:'RS Checklists',note:'Checklists for Resident Services work.',items:['Adding Rentable Items','Subsidy Renewal','Resident Release']},
 sas:{team:'Screening and Applications',title:'SAS Checklists',note:'Checklists for Screening and Applications work.',items:['[SAS checklist 1]','[SAS checklist 2]','[SAS checklist 3]']},
 cr:{team:'Community Relations',title:'CR Checklists',note:'Checklists for your community team.',items:['[CR checklist 1]','[CR checklist 2]','[CR checklist 3]']}};
CL_SETS.coe={team:'Centers of Excellence',title:'Team Checklists',note:'Every COE checklist, so you can support any pod. Associates only see their own team’s.',items:CL_SETS.rs.items.concat(CL_SETS.sas.items)};

