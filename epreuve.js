/* =====================================================================
   epreuve.js — Demi-fond · outil prof : onglet « Épreuve » (Seconde)
   Le prof note lui-même le 3’ et / ou le 1’30 de chaque élève de la classe, sur le modèle de l'outil
   « CCF demi-fond — prof » : 1’30 = distance prévue (projet) + zone d'arrivée touchée.
   Barème de Seconde de l'appli élève (BAR2, zoneS, c3reg dans logique.js) : 3’ /4 · 1’30 /4 · zone /3 · régularité /1.
   S6 = épreuve blanche (1’30 par défaut), S8 = épreuve finale (3’ puis 1’30).
   Mesures gardées dans P.eleves[k].epr[sid] ; elles remplacent celles du carnet dans l'onglet Note (dEp).
   ===================================================================== */
'use strict';
/* zone d'arrivée du 1’30 : écart retenu par rapport au projet (même logique que l'outil CCF) */
const EP_Z=[
  ['4','Zone 4','± 5 m',0,3,'#15803d'],
  ['3','Zone 3','+5 à +15 m',10,2,'#c2410c'],
  ['2','Zone 2','−5 à −15 m',-10,1,'#a16207'],
  ['1p','Zone 1','plus de +15 m',16,0,'#b91c1c'],
  ['1m','Zone 1','plus de −15 m',-16,0,'#b91c1c']];
const EP_ZD=Object.fromEntries(EP_Z.map(z=>[z[0],z[3]]));
const EP_EPR={s6:{n:'S6 · épreuve blanche',def:'p'},s8:{n:'S8 · épreuve finale',def:'both'}};
const EP_CH={both:'3’ puis 1’30',c3:'3’ seul',p:'1’30 seul'};
function epUI(){P.epUI=P.epUI||{};const u=P.epUI;if(!EP_EPR[u.sid])u.sid='s8';u.ch=u.ch||{};if(!EP_CH[u.ch[u.sid]])u.ch[u.sid]=EP_EPR[u.sid].def;
  const ok=u.ch[u.sid]==='both'?['c3','p','res']:[u.ch[u.sid],'res'];if(!ok.includes(u.c))u.c=ok[0];return u}
const epX=(e,sid)=>(e.epr&&e.epr[sid])||null;
function epDe(e,sid,cree){if(!cree)return epX(e,sid);e.epr=e.epr||{};return e.epr[sid]=e.epr[sid]||{c3:{},p:{}}}
const epA3=x=>!!(x&&x.c3&&(num(x.c3.ft)!=null||num(x.c3.fp)!=null));
const epAP=x=>!!(x&&x.p&&num(x.p.proj)!=null&&x.p.z);
/* séance utilisée pour la note : celle du carnet, et la mesure du prof par-dessus, course par course */
function dEp(e,sid){const d=e.seances[sid],x=epX(e,sid);if(!x||x.st)return d;const a3=epA3(x),ap=epAP(x);if(!a3&&!ap)return d;
  const m=Object.assign({},d||{});delete m.st;if(a3)m.c3=Object.assign({},x.c3);if(ap)m.p=Object.assign({},(d&&d.p)||{},{proj:x.p.proj,ec:EP_ZD[x.p.z]});return m}
const epProf=(e,sid)=>{const x=epX(e,sid);return !!(x&&!x.st&&(epA3(x)||epAP(x)))};
/* calcul d'une ligne (mesure du prof seule, pour l'onglet Épreuve) */
function epCalc(e,sid){const x=epX(e,sid)||{c3:{},p:{}},F=e.sexe==='F',o={};
  const d3=epA3(x)?c3dist(x.c3):null,h=epA3(x)?c3half(x.c3):null;
  o.d3=d3;o.n3=d3!=null&&e.sexe?noteS(F?'F3':'G3',d3):null;o.rg=d3!=null&&h!=null?(c3reg(x.c3)>=-5?1:0):null;
  if(epAP(x)){const z=EP_Z.find(z=>z[0]===x.p.z);o.proj=num(x.p.proj);o.r130=o.proj+z[3];o.zl=z[1]+' '+z[2];o.z=z[4];o.n1=e.sexe?noteS(F?'F130':'G130',o.r130):null}
  else{o.proj=x.p?num(x.p.proj):null}
  return o}
function epTot(o,ch){const p=a=>a.every(v=>v!=null)?a.reduce((s,v)=>s+v,0):null;
  return ch==='p'?[p([o.n1,o.z]),7]:ch==='c3'?[p([o.n3,o.rg==null?0:o.rg]),5]:[p([o.n3,o.n1,o.z,o.rg==null?0:o.rg]),12]}

function vEpreuve(){if(!P.classe)return pasDeClasse('Épreuve');
  if(clsCy(P.classe)==='T')return `<section class="card"><h2>Épreuve</h2><p>Cet onglet note l’épreuve de <b>Seconde</b> (3’ et 1’30). Pour la Terminale, utilise l’outil CCF.</p></section>`+carteCCF('Épreuve de Terminale.');
  const u=epUI(),ch=u.ch[u.sid],K=eleves();
  const fait=k=>{const e=P.eleves[k],x=e&&epX(e,u.sid);if(!x)return false;if(x.st)return true;return u.c==='c3'?epA3(x):u.c==='p'?epAP(x):(ch!=='p'?epA3(x):true)&&(ch!=='c3'?epAP(x):true)};
  const nF=K.filter(fait).length;
  const tabs=(ch==='both'?[['c3','⏱ 3’'],['p','📏 1’30']]:[[ch,ch==='c3'?'⏱ 3’':'📏 1’30']]).concat([['res','🏆 Résultats']]);
  let h=`<section class="card ep-tete"><h2>Épreuve · ${esc(P.classe)}</h2>
  <div class="ep-l"><span class="ep-et">Épreuve</span><div class="seg">${Object.entries(EP_EPR).map(([s,o])=>`<button class="chip ${u.sid===s?'on':''}" data-act="epsid" data-v="${s}">${o.n}</button>`).join('')}</div></div>
  <div class="ep-l"><span class="ep-et">Courses notées</span><div class="seg">${Object.entries(EP_CH).map(([c,t])=>`<button class="chip ${ch===c?'on':''}" data-act="epch" data-v="${c}">${t}</button>`).join('')}</div></div>
  <p class="small muted">Barème de Seconde de l’appli élève. Ces mesures remplacent celles du carnet pour ${u.sid.toUpperCase()} dans l’onglet Note.</p></section>
  <div class="ep-tabs" role="tablist">${tabs.map(([c,t])=>`<button role="tab" aria-selected="${u.c===c}" class="${u.c===c?'on':''}" data-act="epc" data-v="${c}">${t}</button>`).join('')}</div>`;
  if(u.c==='res')return h+epResultats(K,u.sid,ch);
  h+=`<div class="ep-prog"><div style="width:${K.length?Math.round(nF/K.length*100):0}%"></div><span>${nF} / ${K.length} élèves saisis</span></div>`;
  h+=K.map((k,i)=>epCarte(k,i,u.sid,u.c)).join('');
  const nx=u.c==='c3'&&ch==='both'?['p','Suite : le 1’30 →']:['res','🏆 Voir les résultats →'];
  return h+`<p><button class="btn pri" data-act="epc" data-v="${nx[0]}">${nx[1]}</button></p>`}

function epCarte(k,i,sid,c){const e=P.eleves[k];if(!e)return '';const x=epX(e,sid)||{c3:{},p:{}},st=x.st||'',o=epCalc(e,sid),dc=e.seances[sid]||{};
  const ki=esc(k),inp=(f,v,ph,lab,w)=>`<label class="ep-f"${w?` style="max-width:${w}px"`:''}><span>${lab}</span><input class="in" type="text" inputmode="numeric" data-ep="${f}" data-k="${ki}" data-sid="${sid}" value="${esc(v==null?'':v)}" placeholder="${esc(ph||'')}" autocomplete="off"></label>`;
  let corps='';
  if(!st&&c==='c3'){const c3=x.c3||{},cc=dc.c3||{},cd=c3dist(cc);
    corps=`<div class="ep-r">${inp('c3.ft',c3.ft,'','Tours',110)}<span class="ep-plus">+</span>${inp('c3.fp',c3.fp,'','Mètres',120)}
      <div class="ep-res" id="ep-r-${i}">${epRes3(e,o)}</div></div>
      <details class="ep-mi"${c3.mt||c3.mp?' open':''}><summary>Mi-course à 1’30 (régularité, 1 point)</summary><div class="ep-r">${inp('c3.mt',c3.mt,'','Tours',110)}<span class="ep-plus">+</span>${inp('c3.mp',c3.mp,'','Mètres',120)}</div></details>
      ${cd!=null?`<p class="small muted">Carnet de l’élève : ${cd} m</p>`:''}`}
  if(!st&&c==='p'){const p=x.p||{},pc=dc.p||{};
    corps=`<div class="ep-r">${inp('p.proj',p.proj,num(pc.proj)!=null?pc.proj:'','Distance prévue (m)',190)}<div class="ep-res" id="ep-r-${i}">${epRes1(e,o)}</div></div>
      <div class="ep-zl">Zone d’arrivée</div><div class="ep-z">${EP_Z.map(z=>`<button type="button" class="${p.z===z[0]?'on':''}" style="--zc:${z[5]}" data-act="epzone" data-k="${ki}" data-v="${z[0]}" aria-pressed="${p.z===z[0]}"><b>${z[1]}</b><span>${z[2]}</span><i>${z[4]} pt${z[4]>1?'s':''}</i></button>`).join('')}</div>
      ${num(pc.proj)!=null?`<p class="small muted">Projet écrit dans le carnet : ${esc(pc.proj)} m</p>`:''}`}
  const sx=`<div class="ep-sx">${['F','G'].map(s=>`<button type="button" class="${e.sexe===s?'on':''}" data-act="epsexe" data-k="${ki}" data-v="${s}" aria-pressed="${e.sexe===s}">${s==='F'?'Fille':'Garçon'}</button>`).join('')}</div>`;
  const ad=`<div class="ep-ad">${[['abs','Absent'],['disp','Dispensé']].map(([s,t])=>`<button type="button" class="${st===s?'on':''}" data-act="epst" data-k="${ki}" data-v="${s}" aria-pressed="${st===s}">${t}</button>`).join('')}</div>`;
  const ok=st?true:c==='c3'?epA3(x):epAP(x);
  return `<section class="card ep-c${ok?' fait':''}${st?' st':''}" id="ep-c-${i}"><div class="ep-h"><span class="ep-n">${i+1}</span><span class="ep-nom">${nm(e)}</span>${sx}${ad}</div>
    ${e.sexe?'':'<p class="warn small">Choisis Fille ou Garçon : le barème en dépend.</p>'}${st?`<p class="muted">${st==='abs'?'Absent':'Dispensé'} : pas de note sur cette épreuve.</p>`:corps}</section>`}
const epB=(v,m,t)=>`<span class="ep-nb${v==null?'':' ok'}"><b>${fc(v)}</b><small>${t} /${m}</small></span>`;
function epRes3(e,o){return `<span class="ep-d">${o.d3!=null?'= '+o.d3+' m':''}</span>${epB(o.n3,4,'3’')}${epB(o.rg,1,'régul.')}`}
function epRes1(e,o){return `<span class="ep-d">${o.r130!=null?'réel ≈ '+o.r130+' m':''}</span>${epB(o.n1,4,'1’30')}${epB(o.z,3,'zone')}`}

function epResultats(K,sid,ch){const L=K.map(k=>{const e=P.eleves[k];if(!e)return null;const x=epX(e,sid)||{},o=epCalc(e,sid);return {k,e,st:x.st,o,t:epTot(o,ch)}}).filter(Boolean);
  const v3=ch!=='p',v1=ch!=='c3',mx=epTot({},ch)[1];
  return `<section class="card"><h2>Résultats · ${EP_EPR[sid].n} · ${EP_CH[ch]}</h2>
  <div class="tw"><table class="tt"><tr><th class="l">Élève</th>${v3?'<th>3’ (m)</th><th>3’ /4</th><th>Régul. /1</th>':''}${v1?'<th>Projet (m)</th><th>Zone</th><th>1’30 /4</th><th>Zone /3</th>':''}<th>Total /${mx}</th></tr>
  ${L.map(r=>{const o=r.o;if(r.st)return `<tr><th class="l">${nm(r.e)}</th><td colspan="${(v3?3:0)+(v1?4:0)+1}">${r.st==='abs'?'Absent':'Dispensé'}</td></tr>`;
    return `<tr><th class="l">${nm(r.e)}${r.e.sexe?'':' <small class="warn">sexe ?</small>'}</th>${v3?`<td>${fc(o.d3)}</td><td>${fc(o.n3)}</td><td>${o.d3!=null&&o.rg==null?'<small class="muted">mi-course ?</small>':fc(o.rg)}</td>`:''}${v1?`<td>${fc(o.proj)}</td><td>${o.zl?esc(o.zl):'–'}</td><td>${fc(o.n1)}</td><td>${fc(o.z)}</td>`:''}<td><b>${fc(r.t[0])}</b></td></tr>`}).join('')}</table></div>
  <p class="small muted">${v1?'1’30 : distance réelle = projet + écart de la zone (Zone 4 : +0 m, Zone 3 : +10 m, Zone 2 : −10 m, Zone 1 : ±16 m), comme dans l’outil CCF. ':''}${v3?'Régularité : 1 point si la 2<sup>e</sup> moitié du 3’ n’est pas plus courte de plus de 5 m que la 1<sup>re</sup> (mi-course à saisir). ':''}Le total complet (/12 avec la zone et la régularité) apparaît dans l’onglet Note.</p>
  <div class="row wrap noprint"><button class="btn" data-act="epcsv">⬇ Exporter (CSV)</button><button class="btn" data-act="imprimer">🖨 Imprimer</button><button class="btn pri" data-act="vue" data-v="note">Voir l’onglet Note →</button></div></section>`}
function epCsv(){const u=epUI(),ch=u.ch[u.sid];const rows=[['Classe','Élève','Sexe','Épreuve','Statut','3’ tours','3’ mètres','3’ distance','3’ /4','Mi-course','Régularité /1','1’30 projet','Zone','1’30 réel','1’30 /4','Zone /3','Total','Sur']];
  eleves().forEach(k=>{const e=P.eleves[k];if(!e)return;const x=epX(e,u.sid)||{c3:{},p:{}},o=epCalc(e,u.sid),t=epTot(o,ch);const c3=x.c3||{};
    rows.push([e.classe,e.full,e.sexe||'',EP_EPR[u.sid].n,x.st==='abs'?'absent':x.st==='disp'?'dispensé':'',c3.ft||'',c3.fp||'',o.d3==null?'':o.d3,o.n3==null?'':o.n3,(x.c3&&c3half(x.c3))||'',o.rg==null?'':o.rg,o.proj==null?'':o.proj,o.zl||'',o.r130==null?'':o.r130,o.n1==null?'':o.n1,o.z==null?'':o.z,t[0]==null?'':t[0],t[1]])});
  telecharger('DF_'+slug(P.classe)+'_epreuve_'+u.sid+'.csv',csv(rows))}

/* évènements de l'onglet (les autres sont dans prof.js) */
const epGarde=f=>{const y=window.scrollY;f();sauver();rendre();window.scrollTo(0,y)};
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act^="ep"]');if(!b)return;const a=b.dataset.act,v=b.dataset.v,k=b.dataset.k,u=epUI();
  if(a==='epsid')return epGarde(()=>{u.sid=v;u.c=''});
  if(a==='epch')return epGarde(()=>{u.ch[u.sid]=v;u.c=''});
  if(a==='epc')return epGarde(()=>{u.c=v;window.scrollTo(0,0)});
  if(a==='epcsv')return epCsv();
  const e=k&&P.eleves[k];if(!e)return;
  if(a==='epsexe')return epGarde(()=>{e.sexe=v});
  if(a==='epst')return epGarde(()=>{const x=epDe(e,u.sid,true);x.st=x.st===v?'':v});
  if(a==='epzone')return epGarde(()=>{const x=epDe(e,u.sid,true);x.p=x.p||{};const inp=[...document.querySelectorAll('[data-ep="p.proj"]')].find(x=>x.dataset.k===k&&x.dataset.sid===u.sid);if(inp&&inp.value.trim())x.p.proj=inp.value.trim();x.p.z=x.p.z===v?'':v});
});
/* saisie : enregistrée à chaque chiffre, résultat mis à jour sans redessiner la page (le clavier reste ouvert) */
document.addEventListener('input',ev=>{const t=ev.target;if(!t.dataset||!t.dataset.ep)return;const k=t.dataset.k,sid=t.dataset.sid,f=t.dataset.ep,e=P.eleves[k];if(!e)return;
  const [g,c]=f.split('.'),x=epDe(e,sid,true);x[g]=x[g]||{};const v=t.value.replace(/[^\d.,]/g,'');if(v!==t.value)t.value=v;if(v)x[g][c]=v;else delete x[g][c];
  const card=t.closest('.ep-c'),r=card&&card.querySelector('.ep-res');const o=epCalc(e,sid);if(r)r.innerHTML=g==='c3'?epRes3(e,o):epRes1(e,o);
  if(card)card.classList.toggle('fait',g==='c3'?epA3(x):epAP(x))});
document.addEventListener('change',ev=>{const t=ev.target;if(t.dataset&&t.dataset.ep)sauver()});
