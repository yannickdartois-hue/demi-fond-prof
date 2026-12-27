/* prof-main.js — 19/12/2026 : saisie à la main pour un élève sans téléphone.
   L'appli élève s'ouvre DANS l'outil prof (cadre plein écran, même adresse : rien ne sort de la tablette),
   déjà réglée pour cet élève et cette séance. Le prof remplit comme l'élève ; « Terminer » renvoie la séance
   directement ici, comme un QR lu (marquée « ✏️ à la main »). Rien n'est enregistré dans l'appli élève. */
(function(){
let CADRE=null;
function fermer(){if(CADRE){CADRE.remove();CADRE=null}document.documentElement.style.overflow='';window.EPS_MAIN=null}
function ouvrirMain(k,sid){const e=P.eleves[k];if(!e)return;if(!e.sexe)return demanderSexe(k,()=>ouvrirMain(k,sid));
  if(e.recu&&e.recu[sid]&&e.recu[sid].src!=='prof'&&!confirm('Cette séance a déjà été reçue du téléphone. La remplacer par une saisie à la main ?'))return;
  window.EPS_MAIN={app:'demi-fond',classe:e.classe,cy:e.cy,nom:e.full,sexe:e.sexe||'',vma:e.vmaManuelle||'',pc:e.pc||'',sid,
    eleves:(P.classesL[e.classe]||{}).eleves||[],seances:JSON.parse(JSON.stringify(e.seances||{})),
    recevoir(q){try{const r=importerQR(q);const x=P.eleves[k];if(x&&x.recu&&x.recu[sid])x.recu[sid].src='prof';journal('✏️ '+e.full+' · '+SBY[sid].n+' : saisie à la main');sauver();fermer();toast('✏️ '+r);rendre()}catch(err){alert('Saisie non enregistrée : '+(err.message||err))}},
    annuler(){fermer()}};
  CADRE=document.createElement('div');CADRE.className='main-cadre';
  CADRE.innerHTML=`<iframe src="../demi-fond-eleves/index.html?main=1" title="Saisie à la main"></iframe>`;
  document.body.appendChild(CADRE);document.documentElement.style.overflow='hidden'}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-main]');if(!b)return;ev.preventDefault();ev.stopPropagation();ouvrirMain(b.dataset.k,b.dataset.main)},true);
/* bouton « ✏️ » sur chaque séance de la fiche, et repère des séances saisies à la main */
const _vF=vFiche;
vFiche=function(){let h=_vF();const k=P.eleve,e=P.eleves[k];if(!e||DEMO_P())return h;
  h=h.replace('<th>Reçu</th></tr>','<th>Reçu</th><th>À la main</th></tr>');
  return h.replace(/(<tr class="[^"]*"(?: data-act="det" data-k="[^"]*" data-v="(\w+)")?><th><span class="spill[^"]*">([^<]*)<\/span><\/th>[\s\S]*?)<\/tr>/g,(m,corps,sid,n)=>{
    const s=sessOf(e.cy).find(x=>x.n===n);if(!s)return m;const r=e.recu[s.id];
    return corps.replace(/(<td class="small">)(QR|en ligne)(<br>)/,(z,a,t,c)=>a+(r&&r.src==='prof'?'✏️ à la main':t)+c)+`<td><button class="btn sm" data-main="${s.id}" data-k="${esc(k)}" title="Saisir cette séance à la main">✏️</button></td></tr>`})};
const DEMO_P=()=>false;
const st=document.createElement('style');st.textContent=`.main-cadre{position:fixed;inset:0;z-index:9000;background:#fff}.main-cadre iframe{width:100%;height:100%;border:0;display:block}`;document.head.appendChild(st);
})();
