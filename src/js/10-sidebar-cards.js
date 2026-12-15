/* ---------- Sidebar cards ---------- */
const chev='<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#0E2547" stroke-width="2.2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>';
function pinCard(r){const L=tabLocks(r);return `<section class="card side"><h2>Pinned for you</h2><div class="pins">${PINS[r].map(p=>`<button class="pin${L[p[1]]?' locked':''}" style="background:${colorOf[p[1]]}" data-tab="${p[1]}" data-page="${esc(p[2])}"${L[p[1]]?' aria-disabled="true"':''}><span>${p[0]}</span>${chev}</button>`).join('')}</div></section>`;}
function newsCard(){return `<section class="card side"><h2>Latest from your SharePoint sites</h2>${NEWS.map(n=>`<a class="news" href="#"><span class="s">${n[0]}</span><span class="t">${n[1]}</span><span class="d">Updated [date]</span></a>`).join('')}</section>`;}

