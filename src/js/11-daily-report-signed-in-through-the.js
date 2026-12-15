/* ---------- Daily Report: signed in through the Companion ----------
   The Companion passes the associate's role and communities into the Daily Report.
   Managers skip the password; everyone else never sees Manager view.
   The Team calendar tab is removed because it now lives on Home. */
const DAR_CTX={
 community:{manager:false,title:'Leasing and Sales Consultant',communities:['coronponce30030']},
 crm:{manager:false,title:'Community Relations Manager',communities:['coronponce30030']},
 cm:{manager:true,title:'Community Manager',communities:['coronponce30030']},
 scm:{manager:true,title:'Senior Community Manager',communities:['coronponce30030','attbre30022','parbre2830076','echl30092']}};
const DAR_BRIDGE=[
 '(function(){var C=window.COMPANION;if(!C)return;',
 'var who=document.querySelector(\'.tab[data-t="who"]\');if(who)who.remove();',
 'var ldb=document.getElementById("leaderBtn");if(ldb)ldb.style.display="none";',
 'var sched=document.querySelector(\'.tab[data-t="sched"]\');',
 'if(!C.manager){if(sched)sched.remove();}',
 'else{signedIn={n:C.name,r:C.title,c:C.communities};unlocked=true;var lb=document.getElementById("lockBtn");if(lb)lb.style.display="none";}',
 'var mine=PROPS.filter(function(p){return C.communities.indexOf(p.code)>=0;});',
 'var sel=document.getElementById("community");',
 'sel.innerHTML=mine.map(function(p){return \'<option value="\'+p.code+\'">\'+esc(p.name)+\'</option>\';}).join("");',
 'sel.onchange=function(){selectCommunity(sel.value);};',
 'if(mine.length===1){sel.disabled=true;}',
 'selectCommunity(mine[0].code);',
 'document.querySelectorAll(".tab[data-t]").forEach(function(t){t.classList.toggle("on",t.dataset.t==="entry");});',
 '["entry","week","sched","who"].forEach(function(v){document.getElementById("v-"+v).classList.toggle("hidden",v!=="entry");});',
 '})();'].join('\n');
/* Built into the page: the Daily Report takes the Companion's type and colors, drops its own header,
   and its frame grows to the report's full height, so the page scrolls as one with no box or inner scrollbar. */
const FIT_CSS='html,body{min-height:0!important;height:auto!important;overflow:hidden!important}';
const DAR_STYLE='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap"><style>'+
 'header,.bar,.mbar{display:none!important}'+
 ':root{--font:"Outfit","Segoe UI",system-ui,sans-serif;--navy:#0B3A7A;--ink:#0E2547}'+
FIT_CSS+
 'body{background:transparent!important}'+
 '.wrap{max-width:none!important;padding:0 0 4px!important}'+
 '.card{border-radius:14px!important;border-color:#DCE3F0!important}'+
 '.card h2{color:#0B3A7A!important}'+
 '.tab.on{background:#0B3A7A!important;border-color:#0B3A7A!important}'+
 '.day.sel{border-color:#A6CE39!important}'+
 '.cele{align-items:flex-start!important;padding-top:calc(var(--cvTop,0px) + 90px)!important}'+
 '</style>';
/* frameFit: an embedded page (Daily Report, Facilities, playbooks) grows to its full height so the Companion page
   scrolls as one. --cvTop and --cvBot tell the embedded page which part of it is on screen, so its dialogs and
   toasts open where the viewer is looking. The frame's page gets FIT_CSS. */
function frameView(f){try{const r=f.getBoundingClientRect(),de=f.contentDocument.documentElement;de.style.setProperty('--cvTop',Math.max(0,-r.top)+'px');de.style.setProperty('--cvBot',Math.max(0,Math.min(r.height,innerHeight-r.top))+'px');}catch(e){}}
function frameFit(f){
 const sync=()=>{try{const d=f.contentDocument;if(!d||!d.body)return;
   const h=Math.ceil(d.body.getBoundingClientRect().height);if(h>200&&Math.abs(f.offsetHeight-h)>1)f.style.height=h+'px';frameView(f);}catch(e){}};
 f._sync=sync;
 if(!f._fitBound){f._fitBound=1;f.addEventListener('load',()=>{const l=f.dataset.loading&&document.getElementById(f.dataset.loading);if(l)l.remove();
   try{if(f._ro)f._ro.disconnect();const ro=new ResizeObserver(()=>f._sync());ro.observe(f.contentDocument.body);f._ro=ro;}catch(e){}
   f._sync();setTimeout(()=>f._sync(),300);setTimeout(()=>f._sync(),1200);});}
 if(!window._fitScroll){window._fitScroll=1;const all=()=>document.querySelectorAll('iframe[data-fit]').forEach(frameView);
  window.addEventListener('scroll',all,{passive:true});window.addEventListener('resize',all);}}
const darFit=frameFit;
function darWithRole(html,r){
 const c=DAR_CTX[r]; if(!c) return html;
 const ctx=Object.assign({role:r,name:'[Associate Name]'},c);
 const S='script';
 const LP=JSON.stringify(window.LIVE_PILOT||null).replace(/</g,'\\u003c');
 html=html.replace('<head>','<head>'+DAR_STYLE+'<'+S+'>window.COMPANION='+JSON.stringify(ctx).replace(/</g,'\\u003c')+';window.LIVE_PILOT='+LP+';</'+S+'>');
 html=html.replace('const SEED_TEAMS = ','if(window.LIVE_PILOT)Object.assign(PILOT,window.LIVE_PILOT);else if(PILOT.cordpp30096&&!PILOT.coronponce30030)PILOT.coronponce30030=Object.assign({},PILOT.cordpp30096,{pull:Object.assign({},PILOT.cordpp30096.pull,{asOf:"sample"}),ruleText:"Sample numbers until Cortex loads."});\nconst SEED_TEAMS = ');
 const k=html.lastIndexOf('</body>');
 return html.slice(0,k)+'<'+S+'>'+DAR_BRIDGE+'</'+S+'><'+S+'>'+DAR_ENH+'</'+S+'>'+html.slice(k);}

