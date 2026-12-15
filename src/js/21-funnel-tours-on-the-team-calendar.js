/* ---------- Funnel tours on the team calendar (sample) ----------
   Live version: Funnel's appointments API and appointment webhooks feed tours into this calendar. */
const FUNNEL='#E91EFF';
function toursFor(T,d){if(!T.site)return [];const wd=(d.getDay()+6)%7;if(wd===6)return [];
 const n=((d.getDate()*7+d.getMonth()*3)%4)+(wd===5?1:2);const times=['10:00 AM','11:30 AM','1:00 PM','2:30 PM','4:00 PM','5:15 PM'];
 const agents=T.people.filter(m=>/^Leasing|Community Manager/.test(m.t)&&dayInfo(T,m,d).k==='in');
 return Array.from({length:Math.min(n,times.length)},(_,i)=>({time:times[i],type:i%3===2?'Self-guided':i%4===3?'Virtual':'In person',agent:agents.length?(a=>a.s==='CM'?'Community Mgr':a.s)(agents[i%agents.length]):'Self-guided'}));}

