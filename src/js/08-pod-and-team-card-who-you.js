/* ---------- Pod and team card: who you work with ----------
   Filled from your Cortland account (SSO) and the org chart once connected. */
const ini=s=>s.replace(/[\[\]]/g,'').split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
const person=(title,name)=>`<div class="person"><span class="av" aria-hidden="true">${ini(title)}</span><div><b>${esc(name)}</b><small>${esc(title)}</small><div class="ct"><a href="#">Teams</a><a href="#">Email</a></div></div></div>`;
function podInfo(r){
 if(r==='scm') return {img:RUN.atl,title:'Your communities',sub:'4 communities in the Atlanta market',
  facts:[['Market','Atlanta'],['Portfolio','[Portfolio]'],['Region served','[Region]']],
  people:[['Associate Director of Operations','[Name]'],['Director of Operations','[Name]'],['Talent Development Manager','[Name]']],
  list:['Communities you lead',['Cortland on Ponce','Cortland Holcomb Bridge','Cortland Park 83','Cortland Peachtree Corners']]};
 if(SITE.includes(r)) return {img:RUN.atl,title:'Cortland on Ponce',sub:'Atlanta market, 234 homes',
  facts:[['Market','Atlanta'],['Portfolio','[Portfolio]'],['Region served','[Region]']],
  people:[...(r!=='cm'?[['Community Manager','[Name]']]:[]),['Associate Director of Operations','[Name]'],['Director of Operations','[Name]'],['Talent Development Manager','[Name]']]};
 if(r==='dm') return {img:RUN.atl,title:'[Portfolio]',sub:'6 communities in the Atlanta market',
  facts:[['Market','Atlanta'],['Region served','[Region]'],['Communities','6']],
  people:[['Director of Operations','[Name]'],['Talent Development Manager','[Name]']],
  list:['Your communities',['Cortland Park 83','Cortland Watermark','Cortland Woodlands','Cortland East Cobb','Cortland Peachtree Battle','Cortland Holcomb Bridge']]};
 if(r==='md') return {img:RUN.atl,title:'[Region]',sub:'3 Directors of Operations, 58 communities',
  facts:[['Markets','Atlanta, [Market]'],['Directors of Operations','3'],['Communities','58']],
  people:[['Director of Operations, [Region 1]','[Name]'],['Director of Operations, [Region 2]','[Name]'],['Director of Operations, [Region 3]','[Name]'],['Talent Development Manager','[Name]']]};
 if(r==='do') return {img:RUN.atl,title:'[Region]',sub:'1 Associate Director of Operations, 20 communities',
  facts:[['Markets','Atlanta'],['Managing Director','[Name]'],['Communities','20']],
  people:[['Managing Director','[Name]'],['Associate Director of Operations, [Portfolio 1]','[Name]'],['Talent Development Manager','[Name]']]};
 if(r==='leader') return {img:IMG.COE,title:'[Department]',sub:'Center of Excellence',
  facts:[['Pods you lead','[#]'],['Markets served','[Markets]'],['Region served','[Region]']],
  people:[['Talent Development Manager','[Name]']],list:['Your pods',['[Pod name]','[Pod name]','[Pod name]']]};
 const team={sas:'Screening and Applications',rs:'Resident Services',art:'Account Resolution Team',hub:'Leasing Hub'}[r];
 return {img:IMG.COE,title:'[Pod name]',sub:team,
  facts:[['Markets served','[Markets]'],['Region served','[Region]']],
  people:[['COE Leader','[Name]'],['Pod supervisor','[Name]'],['Talent Development Manager','[Name]']]};
}
function podCard(r){
 const p=podInfo(r);
 return `<section class="pod" aria-label="Your pod and team"><div class="ph2"><img src="${p.img}" alt=""><div><b>${esc(p.title)}</b><span>${esc(p.sub)}</span></div></div>
  <dl>${p.facts.map(f=>`<dt>${f[0]}</dt><dd>${esc(f[1])}</dd>`).join('')}</dl>
  ${p.list?`<div><h3>${p.list[0]}</h3><ul>${p.list[1].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
  <div><h3 style="margin-bottom:10px">Your leaders and support</h3><div class="ppl">${p.people.map(x=>person(x[0],x[1])).join('')}</div></div></section>`;}


