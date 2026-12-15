/* ---------- Six tabs, same for everyone ---------- */
const TABS=[
 /* Order: Home, My Work, Portfolio, My Community, Facilities, Learning, My Goals, My Tool Box, Our Culture.
    Tabs a role doesn't have are skipped. */
 {id:'home',label:'Home',color:'#C9D3F7'},
 {id:'work',label:'My Work',color:'#A8DDF2'},
 {id:'portfolio',label:'Portfolio',color:'#BCD3F2',roles:PORTFOLIO_ROLES},
 {id:'comm',label:'My Community',color:'#CDEBD5',roles:COMM_ROLES},   // label is plural for COMM_MULTI
 {id:'fac',label:'Facilities',color:'#F6CDB4',roles:FAC_ROLES},
 {id:'team',label:'Team development',color:'#E3D3F2',show:()=>teamDevOK()},   // CM, Senior CM, ADO, DO, MD, Service Manager, RFM, TDM
 {id:'daily',label:'Daily Report',color:'#B5E3E8',roles:[]},   // now a page under My Work
 {id:'map',label:'Community Map',color:'#CDEBD5',roles:[]},   // now on My Community
 {id:'wo',label:'Work Orders',color:'#F8CFCF',roles:[]},   // now on My Community
 {id:'learn',label:'Learning',color:'#CFE8A9'},
 {id:'goals',label:'My Goals',color:'#F6DD8E'},
 {id:'tools',label:'My Tool Box',color:'#F3C6A5'},
 {id:'culture',label:'Our Culture',color:'#DCCBF4'}
];
const colorOf=Object.fromEntries(TABS.map(t=>[t.id,t.color]));

