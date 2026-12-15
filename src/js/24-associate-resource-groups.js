/* ---------- Associate Resource Groups (Our Culture) ----------
   EmpowHER and The Coalition are Cortland ARGs; the rest are placeholders for the ARG team to fill in. */
const ARGS=[['EmpowHER','[Purpose from the EmpowHER leadership team]','#E0207A'],['The Coalition','[Purpose from The Coalition leadership team]','#0B3A7A'],['[ARG name]','[Purpose]','#00A6A6'],['[ARG name]','[Purpose]','#5E9E12']];
function argPage(){return `<div class="stack">
 <div class="band" style="background:${colorOf.culture}"><p class="kicker" style="color:#0B3A7A">Our Culture</p><h1 class="title">Associate Resource Groups</h1>
  <p class="lead">ARGs are associate-led groups where Cortlandians connect, learn from each other, and grow together. Every associate is welcome to join any group.</p></div>
 <div class="argrid">${ARGS.map(a=>`<article class="argc" style="--ac:${a[2]}"><span class="argbar"></span><h2>${esc(a[0])}</h2><p>${esc(a[1])}</p>
   <dl><dt>Executive sponsor</dt><dd>[Name]</dd><dt>Chair</dt><dd>[Name]</dd><dt>Next meeting</dt><dd>[Date and time]</dd></dl>
   <div class="btns"><a class="btn" href="#">Join on Viva Engage</a><a class="btn o" href="#" style="background:#fff">Learn more</a></div></article>`).join('')}</div>
 <div class="grid"><section class="card"><h2>Upcoming ARG events</h2><ul class="evl">${[['[Date]','[Event name]','[ARG name] · Teams'],['[Date]','[Event name]','[ARG name] · [Location]'],['[Date]','[Event name]','[ARG name] · Teams']].map(e=>`<li><span class="evd">${e[0]}</span><span><b>${e[1]}</b><small>${e[2]}</small></span></li>`).join('')}</ul></section>
 <section class="card"><h2>Get involved</h2><p>Join a group on Viva Engage, come to a meeting, or raise your hand to help lead one. Interested in starting a new ARG? Reach out to [contact].</p><div class="btns"><a class="btn o" href="#" style="background:#fff">Contact the ARG team</a></div></section></div></div>`;}

