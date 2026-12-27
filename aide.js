/* aide.js — mode d'emploi de l'outil prof demi-fond (lu par eps-aide.js) */
window.EPS_AIDE={appli:'Demi-fond · Outil prof',bouton:false,pied:'Toutes les données restent sur cet appareil : pensez à la sauvegarde après chaque import.',publics:[
{id:'prof',titre:'Professeur',chapitres:[
{t:'Séances revues (novembre 2026)',html:`<ul>
<li><b>Seconde</b> : pas de 36"/36". S2 = test VMA 36"/24" ; la vitesse sur 3’ (distance ÷ 50) règle les cibles d’épreuve : estimée en S3 (VMA × 1,07), puis mesurée sur le 3’ de S3 et de S6. Les récupérations et les séries notées « % de ta VMA » utilisent la VMA estimée (vitesse sur 3’ × 0,86). Séries : 3 × 400 m à 85 % (S2), 12 × 125 m à l’allure du 1’30 (S3), 2 × (400 + 200 m) (S4), 6 × 300 m (S5), répétition générale 3’ / 10’ / 1’30 (S7).</li>
<li><b>Allures de Terminale</b> : une seule « allure du 500 m » à 112 % de la VMA (T3, T5, T8, objectif d’épreuve) ; projet du 1’30 proposé à 110 % de la VMA. Le 1’30 avec projet est couru en T6, après les deux 500 m, comme à l’épreuve.</li>
<li><b>Terminale</b> : T1 avec 1’30 estimé, T3 avec 4 × 250 m à l’allure du 500 m et 5 + 5 × 36"/36", T4 en version complète (6 × 1’12 à 95 %, pyramide 125 → 500 → 125 m), re-test en T5 avec 3 × (300 + 200 m), T6 avec 2 × 500 m et 10’ de récupération, T8 encadrée (≤ 112 % VMA, ≤ 1500 m rapides).</li>
<li><b>Échauffement</b> illustré à chaque séance et <b>distance de la séance</b> dans le détail et l’export « Séances ».</li>
</ul>`},
{t:'🚶 Parcours marche (asthme, avis médical)',html:`<ul>
<li>Pour un élève dont l’asthme ou un certificat d’inaptitude partielle justifie de marcher : dans son carnet, onglet Groupe → <b>Parcours marche</b>, sur son nom. Son camarade continue à courir et le coache.</li>
<li>Mêmes numéros de séance que la classe (QR du jour, appel, envoi communs), mais des séances de marche : technique et mesure de la vitesse de marche (3’ à fond ÷ 50), allures, 1000 m, fractionné, projets.</li>
<li><b>Terminale</b> : épreuve 2 × 1000 m + 3’ (barème « marche fractionnée adaptée »). <b>Seconde</b> : épreuve allégée 1000 m + 3’, mêmes tables.</li>
<li>AFL1 /12 = performance /8 (moyenne : temps des 1000 m, distance en 3’) + projet de distance sur 3’ /4 (à 5 m près = 4).</li>
<li>Dans les tableaux, l’élève porte 🚶 ; le détail d’une séance signale s’il a été gêné pour respirer.</li>
</ul><p class="astuce">Ce n’est pas automatique pour tout asthmatique : un asthme suivi et traité permet souvent de courir. Le parcours se décide avec l’avis médical.</p>`},
{t:'🏁 Épreuve (Seconde)',html:`<ol>
<li>Onglet <b>Épreuve</b> : choisis <b>S6 · épreuve blanche</b> ou <b>S8 · épreuve finale</b>, puis les courses notées : <b>3’ puis 1’30</b>, <b>3’ seul</b> ou <b>1’30 seul</b>. Tous les élèves de la classe sont listés.</li>
<li><b>3’</b> : tours + mètres au coup de sifflet → distance et note /4. La mi-course (facultative) donne le point de régularité.</li>
<li><b>1’30</b> : distance prévue (le projet de l’élève), puis touche la <b>zone d’arrivée</b> → note /4 et zone /3, comme dans l’outil CCF.</li>
<li><b>Absent</b> / <b>Dispensé</b> sur chaque carte ; <b>Fille</b> / <b>Garçon</b> si le sexe manque (le barème en dépend).</li>
<li><b>Ordre de passage et 2 groupes</b> : les élèves sont rangés du moins rapide au plus rapide (vitesse sur 3’) ; Groupe 1 = la moitié la moins rapide, Groupe 2 = la plus rapide. ▲ ▼ pour changer l’ordre, touchez le <b>numéro</b> pour choisir sa place, « → Groupe » pour changer de groupe, « Refaire les 2 groupes » pour revenir au rangement par vitesse. Les boutons en haut n’affichent qu’un groupe.</li>
<li><b>🏁 Mode course</b> (3’) : grand écran, touchez la ligne d’un élève <b>à chaque passage</b> ; tours et mi-course sont comptés, la régularité est calculée d’après les passages.</li>
<li><b>Résultats</b> : tableau, export CSV, impression. Tes mesures remplacent celles du carnet pour la séance choisie dans l’onglet <b>Note</b> (« mesure prof »).</li></ol>`},
{t:'📋 Appel',html:`<ol>
<li>Onglet <b>Appel</b> : tout le monde est présent par défaut. <b>Touche un nom</b> : Absent → Inapte → Inapte partiel → Présent (rouge, orange, jaune). <b>Appui long</b> sur un nom : précisions (retard, oubli de tenue, absence justifiée, oubli d’envoi) et fiche de l’élève. « ✓ Appel terminé » enregistre les présents. Pointillés = statut proposé d’après ce qui est reçu. Absent et inapte sont toujours distincts.</li>
<li>Toucher le statut actif l’enlève. On peut changer à tout moment pendant le cours ; « Les non renseignés : présents » complète d’un coup.</li>
<li>Précisions cumulables : en retard, oubli de tenue, absence justifiée, oubli d’envoi (carnet non reçu). Elles comptent dans la note de participation comme avant (−0,5 chacune, absence non justifiée −1).</li>
<li>Statut proposé (pointillés) d’après le carnet reçu : séance reçue = présent, « absent » = absent, « blessé » = inapte. ⚠ carnet non reçu : rien n’est arrivé du groupe.</li>
<li>Chaque appel est daté (le jour du premier appel de la séance) et gardé : changer de séance ou corriger plus tard n’efface rien. Séance refaite un autre jour : « Séance refaite aujourd’hui » crée un nouvel appel daté, le précédent reste. Tout reste sur l’appareil, hors connexion, et part dans la sauvegarde. « Exporter l’appel » : CSV de tout l’historique de la classe.</li>
<li><b>🙂 Bilan de fin de cours</b> (bouton en haut de l’écran Appel) : appréciation générale facultative de chaque élève — ☹ Pas bon, 🙁 Moyen, 🙂 Bien, 😃 Très bien. Un toucher, re-toucher pour l’enlever ou en choisir une autre. Gardée avec l’appel de la séance et dans le récapitulatif ; ce n’est ni une note ni une évaluation de compétence.</li>
</ol>`},
{t:'📷 QR du jour (chaque cours)',html:`<ol>
<li>Les élèves utilisent leur téléphone : sans verrou, ils pourraient remplir chez eux des séances à l’avance. Le <b>QR du jour</b> l’empêche, sans aucun code à taper.</li>
<li>Début de cours : Classes → <span class="bouton">QR de démarrage</span>. La séance proposée est la suivante de la dernière reçue (celle du jour si des carnets sont déjà arrivés) : vérifiez-la, touchez-en une autre si besoin.</li>
<li>Chaque groupe scanne le QR : la séance s’ouvre sur son téléphone pendant 2 heures. Sans ce QR, l’appli se consulte mais on ne peut rien saisir.</li>
<li><b>Votre code de secours</b> (« Le QR ne passe pas ? Code du professeur ») part, chiffré, dans <b>tous</b> les QR de classe : QR de démarrage, d’inscription et du jour. Un téléphone qui en a scanné un refuse tout autre code.</li>
<li>Le QR ne vaut que ce jour-là. Pas d’écran en cours ? <b>▦ QR du jour en grand · 🖨 imprimer</b> : choisissez la date et la séance, imprimez-le d’avance. Aucune connexion nécessaire.</li>
</ol>`},

{t:'Démarrer en 5 minutes',html:`<ol>
<li><b>Classes</b> : importez la liste Pronote (fichier xlsx/csv, ou liste collée « NOM Prénom »). Une colonne « Sexe » remplit fille/garçon.</li><li><b>Toutes les classes d’un coup</b> : le fichier fait par la page « Mes classes » du portail mon-EPS. <b>Élève arrivé en cours d’année</b> : collez « NOM Prénom » avec le nom de la classe → « Ajouter ces élèves ». Classe déjà présente : l’appli demande toujours « Ajouter » ou « Remplacer la liste ». Ensuite, faites rescanner le QR de démarrage.</li>
<li>Choisissez le <b>niveau</b> (Seconde S1-S8 ou Terminale T1-T9).</li>
<li>Collez le <b>lien de dépôt du Nuage</b> de la classe (« Demande de fichier – téléversement seulement »). Il n’est jamais montré aux élèves.</li>
<li>Au premier cours, touchez <span class="bouton">QR de démarrage</span>, puis « 📋 Nouveau téléphone ? QR d’inscription », et affichez-le : chaque binôme le scanne dans l’appli élève.</li>
<li>Installez l’outil sur l’écran d’accueil de l’iPad (Safari → Partager → « Sur l’écran d’accueil ») et faites une <b>sauvegarde</b> après chaque import.</li></ol>`},
{t:'Les onglets : avant, pendant, après la séance',html:`<ul>
<li><b>Avant</b> — Classes : listes, niveau, lien du Nuage, QR de démarrage, archivage de fin d’année.</li>
<li><b>Pendant</b> — Appel (4 statuts : présent, absent, inapte, inapte partiel ; daté, historique gardé), Recevoir (scanner les QR, importer les fichiers), Chrono (bips et voix sur enceinte : 3-2-1 et bip à chaque départ et arrêt, annonce des 45 s au 1’30, pause, reprise, remise à zéro ; chaque signal une seule fois, même après une pause ou une mise en veille).</li>
<li><b>Après</b> — Séance (la classe sur une séance, ★ et contrôle prof), Élèves (tableau du cycle, fiches), Note, Pilotage, Exporter.</li></ul>`},
{t:'Recevoir les séances',html:`<ul>
<li><b>QR</b> : <span class="bouton">Scanner les QR codes</span>, puis montrez les QR un par un (un par binôme). Un bip = séance rangée. Les anciens QR du carnet numérique sont acceptés.</li>
<li><b>Fichiers</b> : téléchargez le dossier du Nuage en .zip et choisissez-le (ou glissez-le sur ordinateur). Réimporter ne crée pas de doublon.</li>
<li><b>Copies de secours</b> : elles arrivent avec l’envoi en ligne ; « Télécharger le carnet » permet à un binôme de reprendre son carnet sur une autre tablette.</li>
<li><b>Code oublié</b> : le QR « code oublié » d’une tablette se scanne ici ; l’outil affiche le QR de déverrouillage.</li></ul>`},
{t:'Suivre les élèves',html:`<ul>
<li><b>Élèves</b> : chaque case = projets tenus / tentés. Couleur <i>et</i> signe : ✓✓ ¾ et plus, ✓ ½, ! ¼, ✗ moins. Touchez une case pour le détail, un nom pour la fiche (courbes, QR de reprise, fusion d’un doublon).</li>
<li><b>Points d’attention</b> : rien reçu, aucun projet tenu sur 3 séances, VMA modifiée, absences, effort 9-10 répété, progression invraisemblable, contrôle très différent du coach.</li>
<li><b>Contrôle prof</b> (onglet Séance) : mesurez vous-même une course pour un ou deux élèves ; l’écart avec la mesure du coach sert à l’AFL3 et repère les données fausses.</li>
<li><b>Pilotage</b> : séances reçues, projets tenus et effort moyens, groupes de vitesse G1 à G4.</li></ul>`},
{t:'La note',html:`<ul>
<li><b>AFL1 /12</b> : calculé depuis l’épreuve (S8 ou T9) et les barèmes du lycée. En Terminale, même calcul que l’outil CCF (protocole v6) : performance sur 6 + indice technique sur 6. L’élève doit avoir validé son temps visé avant chaque 500 m, sinon pas de total : l’onglet Note dit à qui il manque. En T7 et T9, il ne peut plus changer son projet une fois l’arrivée notée ; vous pouvez le corriger ou le compléter avec ✏️ dans sa fiche.</li>
<li><b>Fille ou garçon pas indiqué</b> : pas de note, car les barèmes sont différents. Deux boutons en haut de l’onglet Note ; la note arrive aussitôt.</li>
<li><b>AFL2</b> (suggestion) : 2 points sur les projets tenus (un temps est tenu à 2 s du temps prévu affiché, 4 s en pratique adaptée), le reste sur la préparation (échauffement complet aux épreuves, projets ambitieux, régulation écrite).</li>
<li><b>AFL3</b> (suggestion) : fiabilité du coach d’après vos contrôles, justesse de ses pronostics, avis du coureur. ★ : +0,5 à partir de deux.</li>
<li><b>Coaching</b> (colonne Coach) : niveau atteint (1 je constate · 2 je le prouve par un chiffre · 3 je fixe un objectif mesurable), objectifs tenus sur ceux vérifiés à la séance suivante, objectifs repris comme projet par le coureur.</li>
<li>Touchez « ← » pour reprendre une suggestion, ou écrivez votre note. Export CSV dans Exporter.</li></ul>
<p class="astuce">Épreuve officielle chronométrée par vous (départ commun, temps glissés sur les élèves, barèmes BO 2021) : bouton <b>Ouvrir CCF demi-fond — prof</b> dans Chrono et dans Note (Terminale).</p>`},
{t:'Sauvegarder, changer d’appareil, fin d’année',html:`<ul><li>Recevoir → <span class="bouton">Exporter une sauvegarde</span> : rangez le fichier dans votre espace personnel. « Restaurer » sur l’autre appareil.</li>
<li>La clé des copies de secours voyage avec la sauvegarde : sans elle, les copies et le déverrouillage ne marchent plus.</li>
<li>Classes → <span class="bouton">Archiver l’année et repartir à zéro</span> à la fin de l’année.</li></ul>`},
{t:'Démo pour un collègue',html:`<p>Classes → <span class="bouton">Ouvrir la démo</span>, ou le lien <b>…/demi-fond-prof/?demo</b> : deux classes fictives, rien n’est enregistré, vos vraies données ne sont pas touchées.</p>`},
{t:'🔗 Classes en trop (Rattacher)',html:`<ul><li>Des élèves ont envoyé leurs séances sous une classe tapée à la main (« TG06 »…) alors qu’ils figurent dans une classe importée de Pronote : la carte <b>Rattacher</b> (onglet Classes) les repère.</li><li>Touchez ${'<span class="bouton">Rattacher</span>'} : leurs séances passent dans la bonne classe, et les envois suivants y vont tout seuls.</li><li>Depuis le 11/12/2026, les élèves ne tapent plus de classe : cela ne concerne que les anciens envois.</li></ul>`}]}
]};
