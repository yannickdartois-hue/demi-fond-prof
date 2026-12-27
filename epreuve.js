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

/* v1.5 : ordre de passage et 2 groupes de course, comme l'outil CCF demi-fond.
   Au départ : classés du moins rapide au plus rapide (vitesse sur 3’ connue pour la séance) ;
   Groupe 1 = la moitié la moins rapide, Groupe 2 = la plus rapide. Flèches ▲ ▼, numéro à toucher pour changer de place,
   bouton pour changer de groupe. Gardé par classe et par épreuve (P.epUI.ord / gr / gf). */
function epVit(e,sid){try{const r=runOf(e);const v=isM(r)?vmmOf(r,sid):vmaOf(r,sid);return v&&v>0?v:null}catch(x){return null}}
/* absent ou dispensé : à l'épreuve, ou noté à l'appel de la séance */
function epAbs(k,sid){const e=P.eleves[k],x=e&&epX(e,sid);if(x&&x.st)return true;try{const t=statut(k,sid);return t.manuel&&['absent','abj','disp'].includes(t.c)}catch(z){return false}}
function epOrd(sid,K){const u=epUI(),key=P.classe+'|'+sid;u.ord=u.ord||{};u.gr=u.gr||{};u.gf=u.gf||{};
  let o=u.ord[key],g=u.gr[key];
  if(!o||!g){const v=k=>epVit(P.eleves[k],sid);const tri=K.slice().sort((a,b)=>{const x=v(a),y=v(b);if(x==null&&y==null)return 0;if(x==null)return 1;if(y==null)return -1;return x-y});
    /* v1.5 : les absents (appel ou épreuve) ne comptent pas dans les moitiés ; ils vont en fin de Groupe 1 */
    const ab=tri.filter(k=>epAbs(k,sid)),pr=tri.filter(k=>!epAbs(k,sid));
    const conn=pr.filter(k=>v(k)!=null),inc=pr.filter(k=>v(k)==null),n1=Math.max(0,Math.ceil(pr.length/2)-inc.length);g={};   /* moitiés égales sur les présents */
    conn.forEach((k,i)=>g[k]=i<n1?1:2);inc.forEach(k=>g[k]=1);ab.forEach(k=>g[k]=1);   /* vitesse inconnue : Groupe 1, en fin de groupe */
    o=conn.slice(0,n1).concat(inc,ab,conn.slice(n1));u.ord[key]=o;u.gr[key]=g}
  /* élèves ajoutés ou retirés de la liste depuis */
  const S=new Set(K);o=o.filter(k=>S.has(k));K.forEach(k=>{if(!o.includes(k)){o.push(k);g[k]=g[k]||1}});
  o=o.filter(k=>g[k]===1).concat(o.filter(k=>g[k]!==1));u.ord[key]=o;
  if(!['1','2','t'].includes(u.gf[key]))u.gf[key]='1';
  return {o,g,f:u.gf[key],key}}
/* v1.5 : place = rang dans son groupe (1 à n), le groupe ne change pas */
function epBouger(sid,k,place){const u=epUI(),key=P.classe+'|'+sid,o=u.ord[key],g=u.gr[key];if(!o||!g)return;
  const G=o.filter(x=>g[x]===g[k]),i=G.indexOf(k);if(i<0)return;const to=Math.max(0,Math.min(G.length-1,place));if(to===i)return;
  G.splice(i,1);G.splice(to,0,k);const a=G,b=o.filter(x=>g[x]!==g[k]);u.ord[key]=g[k]===1?a.concat(b):b.concat(a)}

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
  const R=epOrd(u.sid,K),n1=R.o.filter(k=>R.g[k]===1).length,n2=R.o.length-n1;
  const vis=R.o.filter(k=>R.f==='t'||String(R.g[k])===R.f),nFv=vis.filter(fait).length;
  const nAbG=R.o.filter(k=>epAbs(k,u.sid)).length,rang=k=>R.o.filter(x=>R.g[x]===R.g[k]).indexOf(k)+1;
  h+=`<div class="ep-grp">${[['1',`Groupe 1 · moins rapides (${n1})`],['2',`Groupe 2 · plus rapides (${n2})`],['t','Tous']].map(([g,t])=>`<button type="button" class="chip ${R.f===g?'on':''}" data-act="epgf" data-v="${g}">${t}</button>`).join('')}</div>
  <p class="small muted ep-aide">▲ ▼ pour changer l’ordre · touche le <b>numéro</b> pour choisir sa place dans le groupe · « → Groupe » pour changer de groupe. <button type="button" class="lnk small" data-act="epregr">Refaire les groupes d’après les vitesses${nAbG?` (sans les ${nAbG} absent${nAbG>1?'s':''})`:''}</button></p>`;
  h+=`<div class="ep-prog"><div style="width:${vis.length?Math.round(nFv/vis.length*100):0}%"></div><span>${nFv} / ${vis.length} élèves saisis${R.f==='t'?'':' dans ce groupe'} · ${nF} / ${K.length} dans la classe</span></div>`;
  if(u.c==='c3')h+=`<p><button type="button" class="btn pri big ep-go" data-epc="ouvrir">🏁 Mode course : je compte les tours${R.f==='t'?'':' du Groupe '+R.f}</button></p>`;
  h+=vis.map(k=>{const i=R.o.indexOf(k),j=vis.indexOf(k);return epCarte(k,i,u.sid,u.c,{g:R.g[k],n:rang(k),ab:epAbs(k,u.sid),haut:j===0||(R.f==='t'&&R.g[vis[j-1]]!==R.g[k]),bas:j===vis.length-1||(R.f==='t'&&R.g[vis[j+1]]!==R.g[k])})}).join('');
  const nx=u.c==='c3'&&ch==='both'?['p','Suite : le 1’30 →']:['res','🏆 Voir les résultats →'];
  return h+`<p><button class="btn pri" data-act="epc" data-v="${nx[0]}">${nx[1]}</button></p>`}

function epCarte(k,i,sid,c,pl){pl=pl||{};const e=P.eleves[k];if(!e)return '';const x=epX(e,sid)||{c3:{},p:{}},st=x.st||'',o=epCalc(e,sid),dc=e.seances[sid]||{};
  const ki=esc(k),inp=(f,v,ph,lab,w)=>`<label class="ep-f"${w?` style="max-width:${w}px"`:''}><span>${lab}</span><input class="in" type="text" inputmode="numeric" data-ep="${f}" data-k="${ki}" data-sid="${sid}" value="${esc(v==null?'':v)}" placeholder="${esc(ph||'')}" autocomplete="off"></label>`;
  let corps='';
  if(!st&&c==='c3'){const c3=x.c3||{},cc=dc.c3||{},cd=c3dist(cc);
    corps=`<div class="ep-r">${inp('c3.ft',c3.ft,'','Tours',110)}<span class="ep-plus">+</span>${inp('c3.fp',c3.fp,'','Mètres',120)}
      <div class="ep-res" id="ep-r-${i}">${epRes3(e,o)}</div></div>
      <details class="ep-mi"${c3.mt||c3.mp?' open':''}><summary>Mi-course à 1’30 (régularité, 1 point)${c3.mest?' · estimée d’après les passages':''}</summary><div class="ep-r">${inp('c3.mt',c3.mt,'','Tours',110)}<span class="ep-plus">+</span>${inp('c3.mp',c3.mp,'','Mètres',120)}</div></details>
      ${cd!=null?`<p class="small muted">Carnet de l’élève : ${cd} m</p>`:''}`}
  if(!st&&c==='p'){const p=x.p||{},pc=dc.p||{};
    /* v1.5 : le projet du carnet est écrit dans la case (plus seulement en gris) et compte si on touche la zone sans le retaper */
    corps=`<div class="ep-r">${inp('p.proj',p.proj!=null&&p.proj!==''?p.proj:(num(pc.proj)!=null?pc.proj:''),'','Distance prévue (m)',190)}<div class="ep-res" id="ep-r-${i}">${epRes1(e,o)}</div></div>
      <div class="ep-zl">Zone d’arrivée</div><div class="ep-z">${EP_Z.map(z=>`<button type="button" class="${p.z===z[0]?'on':''}" style="--zc:${z[5]}" data-act="epzone" data-k="${ki}" data-v="${z[0]}" aria-pressed="${p.z===z[0]}"><b>${z[1]}</b><span>${z[2]}</span><i>${z[4]} pt${z[4]>1?'s':''}</i></button>`).join('')}</div>
      ${num(pc.proj)!=null?`<p class="small muted">Projet écrit dans le carnet : ${esc(pc.proj)} m</p>`:''}`}
  const sx=`<div class="ep-sx">${['F','G'].map(s=>`<button type="button" class="${e.sexe===s?'on':''}" data-act="epsexe" data-k="${ki}" data-v="${s}" aria-pressed="${e.sexe===s}">${s==='F'?'Fille':'Garçon'}</button>`).join('')}</div>`;
  const ad=`<div class="ep-ad">${[['abs','Absent'],['disp','Dispensé']].map(([s,t])=>`<button type="button" class="${st===s?'on':''}" data-act="epst" data-k="${ki}" data-v="${s}" aria-pressed="${st===s}">${t}</button>`).join('')}</div>`;
  const ok=st?true:c==='c3'?epA3(x):epAP(x);
  const vit=epVit(e,sid),og=pl.g===1?2:1;
  const mv=`<span class="ep-mv"><button type="button" data-act="epmv" data-k="${ki}" data-v="-1" aria-label="Monter"${pl.haut?' disabled':''}>▲</button><button type="button" data-act="epmv" data-k="${ki}" data-v="1" aria-label="Descendre"${pl.bas?' disabled':''}>▼</button></span>`;
  return `<section class="card ep-c${ok?' fait':''}${st?' st':''}${pl.ab&&!st?' ab':''} g${pl.g||1}" id="ep-c-${i}"><div class="ep-h">${mv}<button type="button" class="ep-n" data-act="epnum" data-k="${ki}" title="Changer de place">${pl.n||i+1}</button><span class="ep-nom">${nm(e)}<small class="ep-vit">${vit?fV(vit)+' km/h':'vitesse ?'} · G${pl.g||1}${pl.ab&&!st?' · absent à l’appel':''}</small></span><button type="button" class="ep-gb" data-act="epgr" data-k="${ki}">→ Groupe ${og}</button>${sx}${ad}</div>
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
  if(a==='epgf')return epGarde(()=>{epOrd(u.sid,eleves());u.gf[P.classe+'|'+u.sid]=v});
  if(a==='epregr'){if(!confirm('Refaire les 2 groupes d’après les vitesses ? L’ordre et les groupes changés à la main seront perdus.'))return;
    return epGarde(()=>{const key=P.classe+'|'+u.sid;if(u.ord)delete u.ord[key];if(u.gr)delete u.gr[key]})}
  if(a==='epplace'){closeModal();return epGarde(()=>{epOrd(u.sid,eleves());epBouger(u.sid,k,Number(v))})}
  if(a==='epmv'||a==='epnum'||a==='epgr'){const R=epOrd(u.sid,eleves());const key=R.key;
    if(a==='epmv'){const vis=R.o.filter(x=>R.f==='t'||String(R.g[x])===R.f),j=vis.indexOf(k),w=vis[j+Number(v)];if(!w)return;
      return epGarde(()=>{const o=u.ord[key],a1=o.indexOf(k),b1=o.indexOf(w);o[a1]=w;o[b1]=k})}
    if(a==='epgr')return epGarde(()=>{R.g[k]=R.g[k]===1?2:1;const o=u.ord[key];u.ord[key]=o.filter(x=>R.g[x]===1).concat(o.filter(x=>R.g[x]!==1));toast&&toast('→ Groupe '+R.g[k])});
    const e0=P.eleves[k],G=R.o.filter(x=>R.g[x]===R.g[k]),i0=G.indexOf(k);
    return modal(`<h2>Place de ${esc(e0?e0.full:'')}</h2><p class="muted">Groupe ${R.g[k]} · actuellement n°${i0+1}. Touche sa nouvelle place :</p>
      <div class="ep-pl">${G.map((x,j)=>`<button type="button" class="${j===i0?'on':''}" data-act="epplace" data-k="${esc(k)}" data-v="${j}">${j+1}</button>`).join('')}</div>
      <p><button class="btn" data-act="closem">Annuler</button></p>`)}
  const e=k&&P.eleves[k];if(!e)return;
  if(a==='epsexe')return epGarde(()=>poserSexe(e,v));
  if(a==='epst')return epGarde(()=>{const x=epDe(e,u.sid,true);x.st=x.st===v?'':v});
  if(a==='epzone')return epGarde(()=>{const x=epDe(e,u.sid,true);x.p=x.p||{};const inp=[...document.querySelectorAll('[data-ep="p.proj"]')].find(x=>x.dataset.k===k&&x.dataset.sid===u.sid);const dp=e.seances[u.sid]&&e.seances[u.sid].p;const pv=(inp&&inp.value.trim())||(dp&&num(dp.proj)!=null?String(dp.proj):'');if(pv)x.p.proj=pv;x.p.z=x.p.z===v?'':v});
});
/* saisie : enregistrée à chaque chiffre, résultat mis à jour sans redessiner la page (le clavier reste ouvert) */
document.addEventListener('input',ev=>{const t=ev.target;if(!t.dataset||!t.dataset.ep)return;const k=t.dataset.k,sid=t.dataset.sid,f=t.dataset.ep,e=P.eleves[k];if(!e)return;
  const [g,c]=f.split('.'),x=epDe(e,sid,true);x[g]=x[g]||{};const v=t.value.replace(/[^\d.,]/g,'');if(v!==t.value)t.value=v;if(v)x[g][c]=v;else delete x[g][c];
  const card=t.closest('.ep-c'),r=card&&card.querySelector('.ep-res');const o=epCalc(e,sid);if(r)r.innerHTML=g==='c3'?epRes3(e,o):epRes1(e,o);
  if(card)card.classList.toggle('fait',g==='c3'?epA3(x):epAP(x))});
document.addEventListener('change',ev=>{const t=ev.target;if(t.dataset&&t.dataset.ep)sauver()});

/* =====================================================================
   v1.6 : MODE COURSE (3’) — le prof compte les tours au passage.
   Une ligne par coureur du groupe : on la touche à chaque passage sur la ligne (+1 tour, heure du passage gardée).
   1’30 : bip ; la mi-course (régularité) est calculée d'après les heures de passage (allure constante sur le tour).
   3’00 : bip, le chrono s'arrête ; on tape les mètres au plot de chacun. Tours et mètres vont dans la carte de l'élève.
   Sécurité : 2 touches à moins de 20 s d'écart sur le même élève = une seule (double touche).
   ===================================================================== */
const EPC={dur:180,mi:90,anti:20};
let EPR=null;   /* course en cours : {sid,ks,t0,fin,h} */
function epcMs(){return EPR&&EPR.t0?Math.min(EPC.dur*1000,(EPR.fin||Date.now())-EPR.t0):0}
const epcFmt=ms=>{const s=Math.floor(ms/1000);return Math.floor(s/60)+'’'+String(s%60).padStart(2,'0')};
function epcBip(n){try{for(let i=0;i<n;i++)setTimeout(()=>beep(i===n-1?1320:880,i===n-1?500:180),i*260);navigator.vibrate&&navigator.vibrate(n>1?[200,100,400]:200)}catch(e){}}
/* distance à un instant t (s), d'après les passages : tours finis + part du tour en cours (allure constante sur le tour) */
function epcDistA(pas,t,fin){let n=0;while(n<pas.length&&pas[n]<=t)n++;const a=n?pas[n-1]:0,b=n<pas.length?pas[n]:null;
  if(b!=null)return n*200+Math.round(200*(t-a)/(b-a));
  if(fin!=null&&pas.length){const tf=EPC.dur,dl=fin-pas.length*200;if(tf>a)return n*200+Math.round(dl*(t-a)/(tf-a))}
  return null}
function epcOuvrir(){const u=epUI(),R=epOrd(u.sid,eleves()),g=R.f==='t'?null:Number(R.f);
  const ks=R.o.filter(k=>(g==null||R.g[k]===g)&&!epAbs(k,u.sid));if(!ks.length)return toast('Personne à faire courir dans ce groupe.');
  EPR={sid:u.sid,g,ks,t0:0,fin:0,pas:{}};ks.forEach(k=>{const x=epX(P.eleves[k],u.sid),c=x&&x.c3;EPR.pas[k]=(c&&Array.isArray(c.pas))?c.pas.slice():[]});
  const d=document.createElement('div');d.className='epc';d.id='epc';document.body.appendChild(d);
  try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(l=>{if(EPR)EPR.lock=l;else l.release()}).catch(()=>{})}catch(e){}
  epcDessin()}
function epcDessin(){const d=$('#epc');if(!d||!EPR)return;const ms=epcMs(),fini=ms>=EPC.dur*1000,lance=!!EPR.t0;
  const lig=EPR.ks.map((k,i)=>{const e=P.eleves[k],p=EPR.pas[k]||[],x=epX(e,EPR.sid),c=(x&&x.c3)||{};
    return `<div class="epc-l${fini?' fini':''}" data-epck="${esc(k)}"><span class="epc-n">${i+1}</span><span class="epc-nom">${nm(e)}</span>
      <span class="epc-t"><b>${p.length}</b><small>tour${p.length>1?'s':''}</small></span>
      ${fini?`<label class="epc-m"><span>+ mètres</span><input class="in" type="text" inputmode="numeric" data-epcm="${esc(k)}" value="${esc(c.fp==null?'':c.fp)}" placeholder="0" autocomplete="off"></label>`
        :`<button type="button" class="epc-moins" data-epcmoins="${esc(k)}" aria-label="Enlever un tour"${p.length?'':' disabled'}>−1</button>`}</div>`}).join('');
  d.innerHTML=`<div class="epc-tete"><div class="epc-ch${fini?' fini':''}" id="epc-ch">${epcFmt(ms)}</div>
    <div class="epc-info">${fini?'<b>Terminé.</b> Tape les mètres au plot de chacun.':lance?(ms<EPC.mi*1000?'Touche la ligne d’un élève <b>à chaque passage</b>.':'Mi-course passée : la régularité est calculée d’après les passages.'):'<b>Groupe '+(EPR.g||'tous')+'</b> · '+EPR.ks.length+' coureurs. Lance le chrono au départ.'}</div>
    <div class="epc-bt">${lance?(fini?'':`<button type="button" class="btn" data-epc="stop">Arrêter</button>`):`<button type="button" class="btn pri big" data-epc="go">▶ Départ</button>`}<button type="button" class="btn" data-epc="fermer">${fini?'✓ Terminer':'Fermer'}</button></div></div>
    <div class="epc-liste">${lig}</div>`}
function epcTick(){if(!EPR||!EPR.t0||EPR.fin)return;const ms=epcMs(),c=$('#epc-ch');if(c)c.textContent=epcFmt(ms);
  if(!EPR.b1&&ms>=EPC.mi*1000){EPR.b1=1;epcBip(1);epcDessin()}
  if(ms>=EPC.dur*1000){EPR.fin=EPR.t0+EPC.dur*1000;epcBip(3);epcEnreg();epcDessin();return}
  EPR.h=setTimeout(epcTick,200)}
/* écrit tours, passages et mi-course estimée dans la mesure de l'élève */
function epcEnreg(){if(!EPR)return;EPR.ks.forEach(k=>{const e=P.eleves[k];if(!e)return;const p=EPR.pas[k]||[];const x=epDe(e,EPR.sid,true);x.c3=x.c3||{};
  if(!EPR.t0&&!p.length)return;x.c3.pas=p.slice();x.c3.ft=String(p.length);
  const fin=num(x.c3.fp)!=null?p.length*200+num(x.c3.fp):null,dm=epcDistA(p,EPC.mi,fin);
  if(dm!=null){x.c3.mt=String(Math.floor(dm/200));x.c3.mp=String(dm%200);x.c3.mest=1}});sauver()}
document.addEventListener('click',ev=>{const t=ev.target;
  const b=t.closest&&t.closest('[data-epc]');if(b){const a=b.dataset.epc;
    if(a==='ouvrir')return epcOuvrir();
    if(!EPR)return;
    if(a==='go'){try{sonPret&&sonPret()}catch(e){}EPR.t0=Date.now();EPR.fin=0;EPR.b1=0;epcBip(1);epcDessin();return epcTick()}
    if(a==='stop'){if(!confirm('Arrêter la course avant 3’ ?'))return;clearTimeout(EPR.h);EPR.fin=Date.now();epcEnreg();return epcDessin()}
    if(a==='fermer'){if(EPR.t0&&!EPR.fin&&!confirm('La course n’est pas finie. Fermer quand même ? Les tours comptés sont gardés.'))return;
      clearTimeout(EPR.h);epcEnreg();try{EPR.lock&&EPR.lock.release()}catch(e){}EPR=null;const d=$('#epc');if(d)d.remove();return rendre()}}
  const m=t.closest&&t.closest('[data-epcmoins]');if(m&&EPR){const p=EPR.pas[m.dataset.epcmoins];if(p&&p.length){p.pop();navigator.vibrate&&navigator.vibrate(40);epcDessin()}return}
  const l=t.closest&&t.closest('[data-epck]');if(l&&EPR&&EPR.t0&&!EPR.fin&&!t.closest('input')){const k=l.dataset.epck,p=EPR.pas[k];const s=Math.round(epcMs()/100)/10;
    if(p.length&&s-p[p.length-1]<EPC.anti){l.classList.add('refus');setTimeout(()=>l.classList.remove('refus'),400);return}
    p.push(s);navigator.vibrate&&navigator.vibrate(30);l.classList.add('flash');setTimeout(()=>l.classList.remove('flash'),250);const n=l.querySelector('.epc-t b');if(n)n.textContent=p.length;
    const mo=l.querySelector('.epc-moins');if(mo)mo.disabled=false}});
document.addEventListener('input',ev=>{const t=ev.target;if(!t.dataset||!t.dataset.epcm||!EPR)return;const v=t.value.replace(/[^\d]/g,'').slice(0,3);if(v!==t.value)t.value=v;
  const e=P.eleves[t.dataset.epcm];if(!e)return;const x=epDe(e,EPR.sid,true);x.c3=x.c3||{};if(v)x.c3.fp=v;else delete x.c3.fp;epcEnreg()});
