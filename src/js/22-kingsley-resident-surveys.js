/* ---------- Kingsley resident surveys (sample, shaped like a scheduled Kingsley report) ---------- */
const KS_ROLES=['community','crm','cm','scm','dm','do','service'];
function kingsleyCard(r){if(!KS_ROLES.includes(r))return '';
 const scope=r==='dm'?'[Portfolio], 6 communities':r==='do'?'[Region], 20 communities':r==='md'?'[Region], 58 communities':r==='scm'?'4 communities':'Cortland on Ponce';
 const S=r==='service'
  ?[['Work order',4.62,4.51,38,[4.4,4.5,4.48,4.55,4.6,4.62]],['Move-in: home readiness',4.38,4.42,14,[4.5,4.46,4.41,4.4,4.36,4.38]],['Annual: maintenance',4.21,4.15,61,[4.1,4.12,4.18,4.2,4.19,4.21]]]
  :[['Move-in',4.71,4.55,14,[4.5,4.58,4.62,4.66,4.69,4.71]],['Renewal',4.33,4.38,22,[4.41,4.4,4.36,4.35,4.31,4.33]],['Work order',4.62,4.51,38,[4.4,4.5,4.48,4.55,4.6,4.62]],['Annual',4.18,4.15,61,[4.05,4.1,4.12,4.15,4.17,4.18]]];
 const spark=v=>{const mn=Math.min(...v)-.05,mx=Math.max(...v)+.05;return `<span class="ksp" aria-hidden="true">${v.map(x=>`<i style="height:${Math.round((x-mn)/(mx-mn)*100)}%"></i>`).join('')}</span>`;};
 const watch=r==='service'?['Service request was completed right the first time','Technician communicated when the work would be done']:['Follow-up after move-in','Ease of the renewal process'];
 const mine=['community','crm','service'].includes(r);
 return `<section class="card"><div class="dhead"><div><h2>Kingsley resident surveys</h2><p class="small" style="margin-top:4px">${scope}. Last 90 days. Synced from Kingsley through a scheduled report.</p></div><a class="btn o" href="#" style="background:#fff">Open Kingsley</a></div>
  <div class="ksgrid">${S.map(s=>{const d=s[1]-s[2],up=d>=0;return `<div class="ks"><span class="small">${s[0]}</span><div class="ksrow"><b>${s[1].toFixed(2)}</b><span class="small">of 5</span>${spark(s[4])}</div>
   <span class="ksd ${up?'up':'dn'}">${up?'▲':'▼'} ${Math.abs(d).toFixed(2)} ${up?'above':'below'} Kingsley Index (${s[2].toFixed(2)})</span><span class="small">${s[3]} responses</span></div>`;}).join('')}</div>
  <div class="grid" style="gap:20px">
   <div class="ksbox good"><h3>${mine?'Residents mentioned you':'Associates residents mentioned'}</h3><p class="ksbig">${mine?'3 times':'7 mentions'}<span class="small"> this quarter</span></p><p class="small">${mine?'Comments that name you show up here so you can share the win.':'[Associate] (3), [Associate] (2), [Associate] (2)'}</p><button class="btn o" style="background:#fff;cursor:pointer" data-tab="home">Share a Love how you…</button></div>
   <div class="ksbox"><h3>Questions to watch</h3><ul class="art-ul">${watch.map(w=>`<li>${w}</li>`).join('')}</ul><p class="small">Lowest scores against the Kingsley Index this quarter.</p></div></div>
  <p class="small">Sample numbers until the Kingsley report is connected.</p></section>`;}

