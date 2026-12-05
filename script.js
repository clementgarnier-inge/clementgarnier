/* Portfolio de Clément Garnier — données et rendu.
   Pour ajouter un projet : une entrée dans le tableau P ; une école ou une entreprise : une entrée dans ORG. */
{
/* ---------- langue ---------- */
let LANG='fr';try{const s=localStorage.getItem('lang');if(s=='en'||s=='fr')LANG=s}catch(e){}
const tx=v=>Array.isArray(v)?(LANG=='en'?(v[1]??v[0]):v[0]):v;
const L=(fr,en)=>LANG=='en'?en:fr;

/* ---------- données ----------
   Pour ajouter un projet : une entrée dans P (org = l'école ou l'entreprise).
   Pour ajouter une école ou une entreprise : une entrée dans ORG (type "ecole" ou "entreprise").
   Les textes s'écrivent ["français","english"] ; une chaîne seule vaut pour les deux langues. */
const ORG={
 ensam:{type:"ecole",ordre:1,nom:"Arts et Métiers",court:"ENSAM",logo:"img/logo-ensam.png",lieu:["Campus de Paris (75)","Paris campus, France"],per:"2026 → 2029",a:2026.67,b:2029.6,
   dip:["Programme Grande École en apprentissage, ingénieur généraliste","Grande École programme (apprenticeship), general engineering degree"],x3:{k:["Alternance","Work-study"],v:["LORRY, Marly (57)","LORRY, Marly"]},
   desc:["Cycle ingénieur généraliste en alternance : trois ans entre le campus de Paris et l'entreprise, avec un projet d'école par semestre.","General engineering degree on a work-study basis: three years split between the Paris campus and the company, with one school project per semester."],
   appris:[["Conception mécanique et CAO (CATIA V6)","Mechanical design and CAD (CATIA V6)"],["Résistance des matériaux, éléments finis","Strength of materials, finite elements"],["Choix des matériaux et des procédés","Material and process selection"],["Essais, métrologie, analyse de données","Testing, metrology, data analysis"]],
   c:"var(--ensam)",t:"var(--ensam-t)",c2:"var(--gold)",disp:'"Zilla Slab",Georgia,serif',anim:"gears",charte:1},
 ats:{type:"ecole",ordre:2,nom:"CPGE ATS",court:"Prépa ATS",logo:"img/logo-fld.png",lieu:["Lannion (22)","Lannion, France"],per:"2025 → 2026",a:2025.67,b:2026.5,
   dip:["Classe préparatoire Adaptation Technicien Supérieur","Preparatory class for engineering schools (ATS track)"],x3:{k:["Spécialisation","Specialisation"],v:["Génie industriel","Industrial engineering"]},
   desc:["Une année intensive pour passer d'un parcours technique (BUT) aux concours des écoles d'ingénieurs.","One intensive year to move from a technical degree (BUT) to the engineering school entrance exams."],
   appris:[["Mathématiques","Mathematics"],["Génie mécanique","Mechanical engineering"],["Génie électrique","Electrical engineering"],["Physique","Physics"],["Anglais","English"]],
   c:"var(--ats)",t:"var(--ats-t)",c2:"#f2c14e",disp:'"Space Grotesk",sans-serif',anim:"waves"},
 iut:{type:"ecole",ordre:3,nom:"BUT Chimie",court:"IUT de Rennes",logo:"img/logo-iut.png",lieu:["IUT de Rennes (35)","IUT de Rennes, France"],per:"2022 → 2025",a:2022.67,b:2025.5,
   dip:["Bachelor universitaire de technologie Chimie, mention assez bien","Bachelor of Technology in Chemistry, with honours"],x3:{k:["Spécialisation","Specialisation"],v:["Parcours industriel","Industrial track"]},
   desc:["Trois ans de chimie appliquée, orientés vers les procédés industriels, avec des expériences en entreprise chez Lactalis.","Three years of applied chemistry focused on industrial processes, with work experience at Lactalis."],
   appris:[["Procédés d'extraction, séchage, concentration","Extraction, drying and concentration processes"],["Distillation, centrifugation, filtration","Distillation, centrifugation, filtration"],["Fonctionnement d'installations industrielles (tour de séchage)","Operating industrial plants (spray dryer)"],["Analyses physico-chimiques et microbiologiques","Physico-chemical and microbiological analysis"]],
   c:"var(--iut)",t:"var(--iut-t)",c2:"#FFCB00",disp:'"Space Grotesk",sans-serif',anim:"flask",charte:1},
 lorry:{type:"entreprise",ordre:1,nom:"LORRY",court:"LORRY",on:"#041A3E",hacc:"#ED6608",hbg:"#041A3E",hon:"#fff",htt:"#ED6608",logo:"img/logo-db.png",lieu:["Marly (57)","Marly, France"],per:"2026 → 2029",a:2026.67,b:2029.6,
   dip:["Apprenti ingénieur, génie climatique (CVC)","Engineering apprentice, HVAC"],x3:{k:["Groupe","Group"],v:["Demathieu Bard","Demathieu Bard"]},
   desc:["Entreprise de génie climatique, aujourd'hui dans le groupe Demathieu Bard, où j'effectue mon apprentissage pendant mes trois années aux Arts et Métiers.","HVAC company, now part of the Demathieu Bard group, where I do my apprenticeship during my three years at Arts et Métiers."],
   appris:[],c:"var(--lorry)",t:"var(--lorry-t)",c2:"light-dark(#041A3E,#FFB27A)",disp:'"Space Grotesk",sans-serif',anim:"duct",charte:1},
 lactalis:{type:"entreprise",ordre:2,nom:"Lactalis",court:"Lactalis",logo:"img/logo-lactalis.png",lieu:["Retiers (35) et Laval (53)","Retiers and Laval, France"],per:"2024 → 2026",a:2024,b:2026.67,
   dip:["Stage, intérims et alternance en production et en laboratoire","Internship, temporary contracts and work-study in production and lab"],x3:{k:["Secteur","Sector"],v:["Industrie laitière","Dairy industry"]},
   desc:["Groupe laitier où j'ai fait mes premières armes : laboratoire et métrologie à Laval, puis production et amélioration continue à Retiers.","Dairy group where I started out: lab work and metrology in Laval, then production and continuous improvement in Retiers."],
   appris:[["Qualification d'installation et analyse fonctionnelle","Plant qualification and functional analysis"],["Amélioration continue, analyse des pertes","Continuous improvement, loss analysis"],["Hygiène, sécurité et traçabilité","Hygiene, safety and traceability"],["Contrôles qualité et métrologie","Quality control and metrology"]],
   c:"var(--lact)",t:"var(--lact-t)",c2:"#47C8F1",disp:'"Space Grotesk",sans-serif',anim:"drop",charte:1}
};
const PIN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
const P=[
 {id:"ensam-1",org:"ensam",titre:["Pied prothétique pour enfant","Prosthetic foot for a child"],per:["1re année, S5 · oct. à déc. 2026","Year 1, semester 5 · Oct. to Dec. 2026"],d:2026.85,st:"encours",av:85,
  res:["Pied monobloc imprimé en 3D en PLA pour un enfant de 27 kg : une V1 testée jusqu'à rupture, puis une V2 à raideur progressive.","A one-piece PLA 3D-printed foot for a 27 kg child: a V1 tested to failure, then a V2 with progressive stiffness."],
  tags:[["Conception","Design"],["RdM","Strength of materials"],"CATIA","Abaqus",["Essais","Testing"],["Impression 3D","3D printing"]],img:"img/rendu-profil.jpg",video:"vid/Du_croquis_au_pas.mp4",videoNote:["Vidéo d'illustration de la V1 générée par IA","AI-generated illustration video of the V1"],
  stl:[["V2 retenue","cad/pied-v2.json"],["V1 testée","cad/pied-v1.json"]],body:"pied",equipe:["Binôme avec Lucas Beaudouin","Pair work with Lucas Beaudouin"],enc:"[à compléter]",outils:"CATIA, Abaqus, EduPack, MATLAB"},
 {id:"ensam-2",org:"ensam",titre:["Projet ENSAM n°2","ENSAM project 2"],per:["1re année, S6","Year 1, semester 6"],d:2027.25,st:"avenir",av:0,res:["Projet du second semestre de 1re année.","Second-semester project, year 1."],tags:[["À définir","To be defined"]]},
 {id:"ensam-3",org:"ensam",titre:["Projet ENSAM n°3","ENSAM project 3"],per:["2e année, S7","Year 2, semester 7"],d:2027.75,st:"avenir",av:0,res:["Projet du premier semestre de 2e année.","First-semester project, year 2."],tags:[["À définir","To be defined"]]},
 {id:"ensam-4",org:"ensam",titre:["Projet ENSAM n°4","ENSAM project 4"],per:["2e année, S8","Year 2, semester 8"],d:2028.25,st:"avenir",av:0,res:["Projet du second semestre de 2e année.","Second-semester project, year 2."],tags:[["À définir","To be defined"]]},
 {id:"ensam-5",org:"ensam",titre:["Projet ENSAM n°5","ENSAM project 5"],per:["3e année, S9","Year 3, semester 9"],d:2028.75,st:"avenir",av:0,res:["Projet du premier semestre de 3e année.","First-semester project, year 3."],tags:[["À définir","To be defined"]]},
 {id:"ensam-6",org:"ensam",titre:["Projet ENSAM n°6","ENSAM project 6"],per:["3e année, S10","Year 3, semester 10"],d:2029.25,st:"avenir",av:0,res:["Projet de fin d'études.","Final-year project."],tags:[["À définir","To be defined"]]},
 {id:"lorry-1",org:"lorry",titre:["Missions d'apprenti ingénieur","Apprentice engineer assignments"],per:["2026 → 2029","2026 → 2029"],site:["LORRY, Marly (57)","LORRY, Marly, France"],d:2026.9,st:"encours",av:8,res:["Apprenti ingénieur en génie climatique : missions, chantiers et études à détailler au fil de l'apprentissage.","HVAC engineering apprentice: assignments, sites and studies to be detailed as the apprenticeship goes on."],tags:["CVC / HVAC",["Entreprise","Company"]]},
 {id:"lact-qualif",img:"img/lact-qualif.svg?v=2",illu:"qualif",org:"lactalis",une:1,titre:["Qualification d'une nouvelle installation industrielle","Qualifying a new industrial line"],per:["Alternance · technicien de production · 2025 → 2026","Work-study · production technician · 2025 → 2026"],site:["Lactalis Retiers (35), service production","Lactalis Retiers, France, production department"],d:2026.4,st:"fini",av:100,
  res:["Mise en service d'une nouvelle installation : vérification de sa conformité à l'analyse fonctionnelle établie et contrôle du respect des normes d'hygiène et de sécurité.","Commissioning a new line: checking it against the functional analysis and verifying hygiene and safety compliance."],tags:[["Qualification","Qualification"],["Analyse fonctionnelle","Functional analysis"],["Hygiène et sécurité","Hygiene & safety"]]},
 {id:"lact-pertes",img:"img/lact-pertes.svg?v=2",illu:"pertes",org:"lactalis",titre:["Réduction des pertes de production","Reducing production losses"],per:["Alternance · 2025 → 2026","Work-study · 2025 → 2026"],site:["Lactalis Retiers (35), service production","Lactalis Retiers, France, production department"],d:2026.3,st:"fini",av:100,
  res:["Analyse des pertes de production dans une démarche d'amélioration continue : 5 % de déchets en moins sur le service.","Production loss analysis as part of continuous improvement: 5 % less waste in the department."],tags:[["Amélioration continue","Continuous improvement"],"Excel"]},
 {id:"lact-metro",img:"img/lact-metro.svg?v=2",illu:"metro",org:"lactalis",titre:["Contrôles métrologiques","Metrology checks"],per:["Stage · assistant technicien · janv.–mars 2024","Internship · lab assistant · Jan.–Mar. 2024"],site:["Lactalis Laval (53), laboratoire","Lactalis Laval, France, laboratory"],d:2024.1,st:"fini",av:100,
  res:["Contrôles métrologiques des équipements et appui aux contrôles physico-chimiques sur la production.","Metrology checks on equipment and support for physico-chemical testing of production."],tags:[["Métrologie","Metrology"],["Physico-chimie","Physical chemistry"]]}
];
const STL={fini:["Terminé","Completed"],encours:["En cours","In progress"],avenir:["À venir","Upcoming"]};
const ME={
 nom:"Clément",nom2:"GARNIER",
 titre:["Élève-ingénieur généraliste aux Arts et Métiers","General engineering student at Arts et Métiers"],
 bio:["Élève-ingénieur généraliste aux <b>Arts et Métiers</b> à Paris, en apprentissage chez <b>LORRY</b>, en génie climatique. Chimiste de formation (BUT Chimie à Rennes), passé par une prépa ATS et par la production industrielle chez Lactalis. J'aime comprendre comment les choses sont faites, puis les rendre meilleures.",
      "General engineering student at <b>Arts et Métiers</b> in Paris, doing my apprenticeship at <b>LORRY</b>, an HVAC company. Trained as a chemist (BUT in Chemistry in Rennes), then a preparatory class and industrial production work at Lactalis. I like understanding how things are made, then making them better."],
 accroche:["Élève-ingénieur généraliste, apprenti en génie climatique, intéressé par l'industrialisation, les méthodes et la gestion de projets industriels (automobile, aéronautique, énergie).","General engineering student and HVAC apprentice, interested in industrialisation, manufacturing methods and industrial project management (automotive, aerospace, energy)."],
 photo:"img/clement.jpg",cv:"doc/CV_Clement_GARNIER.pdf"
};
const CONTACT={mail:"clement.garnier@ensam.eu",tel:"06 46 46 26 31",telI:"+33646462631",li:"https://www.linkedin.com/in/cl%C3%A9ment-garnier-1a6a7b270",liT:"linkedin.com/in/clément-garnier",lieu:["Paris (75) et Laval (53)","Paris and Laval, France"],permis:["Permis B, véhiculé","Driving licence, own car"]};
const SKI=[["Excel (VBA)",["confirmé","advanced"],85],["CATIA V6",["intermédiaire","intermediate"],60],["Python",["intermédiaire","intermediate"],55],["MATLAB",["intermédiaire","intermediate"],55],["Ellistat",["intermédiaire","intermediate"],50]];
const LANGS=[[["Anglais","English"],4,["B2 · TOEIC 785 (2022)","B2 · TOEIC 785 (2022)"]],[["Espagnol","Spanish"],4,["B2, niveau intermédiaire","B2, intermediate"]],[["Italien","Italian"],1,["A1, notions","A1, basics"]]];
const SOFT=[["Esprit d'analyse","Analytical mind"],["Adaptabilité","Adaptability"],["Esprit de synthèse","Ability to synthesise"],["Travail d'équipe","Teamwork"],["Gestion des priorités","Prioritisation"]];
const HOB=[[["Natation","Swimming"],["10 ans · persévérance et rigueur","10 years · perseverance and rigour"]],[["Tennis","Tennis"],["5 ans · précision et adaptation","5 years · precision and adaptability"]],[["Séjours linguistiques","Language stays"],["Angleterre, Espagne","England, Spain"]]];
const UI={
 ecole:["École","School"],entreprise:["Entreprise","Company"],parcours:["Parcours","Background"],contact:["Contact","Contact"],
 reglages:["Réglages","Settings"],theme:["Thème","Theme"],clair:["Clair","Light"],sombre:["Sombre","Dark"],langue:["Langue","Language"],
 menu:["Ouvrir le menu","Open menu"],accueil:["Accueil","Home"],
 lastEcole:["Dernier projet à l'école","Latest school project"],lastPro:["Dernier projet en entreprise","Latest work project"],
 lire:["Lire le rapport","Read the report"],voir:["Voir le projet","View project"],tousEcole:["Tous les projets de cette école","All projects from this school"],tousEnt:["Tous les projets dans cette entreprise","All projects at this company"],
 projets:["Projets","Projects"],aVenir:["À venir","Coming up"],appris:["Ce que j'y ai appris","What I learnt there"],
 vide:["Les projets de cette période seront ajoutés ici.","Projects from this period will be added here."],videT:["Bientôt en ligne","Coming soon"],
 prov:["Couleurs provisoires : la charte graphique de cet établissement reste à confirmer.","Provisional colours: this organisation's brand guidelines are still to be confirmed."],
 cadre:["Cadre","Setting"],periode:["Période","Period"],lieu:["Lieu","Location"],diplome:["Formation","Programme"],role:["Poste","Role"],equipe:["Équipe","Team"],outils:["Outils","Tools"],encadrant:["Encadrant","Supervisor"],avancement:["Avancement","Progress"],aRens:["À renseigner","To be completed"],
 decouvrir:["Découvrir mes projets","See my projects"],moncv:["Mon parcours","My background"],descendre:["Derniers projets","Latest projects"],
 frise:["Frise","Timeline"],formation:["Formation","Education"],experience:["Expérience","Experience"],experiences:["Expériences","Experience"],formations:["Formations","Education"],
 competences:["Compétences","Skills"],informatique:["Informatique","Software"],langues:["Langues","Languages"],soft:["Savoir-être","Soft skills"],interets:["Centres d'intérêt","Interests"],
 aujourdhui:["Aujourd'hui","Today"],dlcv:["Télécharger le CV (PDF)","Download my CV (PDF)"],ecrire:["M'écrire","Email me"],
 mail:["E-mail","Email"],tel:["Téléphone","Phone"],loc:["Localisation","Location"],
 cIntro:["Pour une alternance, un projet, une question sur mon parcours ou mon apprentissage.","For a work-study position, a project, or a question about my background or apprenticeship."],
 cvT:["Mon CV","My CV"],cvP:["Mon CV en PDF. Le site détaille chaque projet et chaque expérience.","My CV as a PDF. This site details each project and each experience."],
 sommaire:["Sommaire","Contents"],enOnly:["Ce rapport détaillé est pour l'instant rédigé en français.","This detailed report is currently written in French only; an English version is on its way."],
 modele:["Page modèle : la structure du rapport est en place, le contenu réel du projet viendra remplacer les textes en gris.","Template page: the report structure is ready; the real project content will replace the grey text."]
};

const $=s=>document.querySelector(s);
const st=(p)=>`<span class="st ${p.st}">${tx(STL[p.st])}${p.st=="encours"?` · ${p.av} %`:""}</span>`;

/* ---------- visuels générés ---------- */
function motif(p,anim){
  if(p.img)return `<img src="${p.img}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">`;
  const o=ORG[p.org],n=P.indexOf(p)+1;let s=n*48271;const r=()=>(s=s*16807%2147483647)/2147483647;
  const a=anim?'':'style="animation:none"';
  if(o.anim=="gears"){
    const gear=(cx,cy,R,teeth,dir,col)=>`<g ${a} class="spin${dir}" style="transform-origin:${cx}px ${cy}px"><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${col}" stroke-width="${R*.28}" stroke-dasharray="${(2*Math.PI*R/teeth/2).toFixed(2)}"/><circle cx="${cx}" cy="${cy}" r="${R*.78}" fill="none" stroke="${col}" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="${R*.2}" fill="${col}"/></g>`;
    const x=200+r()*80;return `<svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice"><defs><style>.spin1{animation:sp 6s linear infinite}.spin-1{animation:sp 4s linear infinite reverse}@keyframes sp{to{transform:rotate(360deg)}}</style></defs>${gear(x,80,58,18,1,"#FFA300")}${gear(x+92,140,40,12,-1,"rgba(255,255,255,.55)")}</svg>`;}
  if(o.anim=="duct"){
    return `<svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice"><defs><style>.fl{animation:fl 1.4s linear infinite}@keyframes fl{to{stroke-dashoffset:-40}}.fan{animation:sp 1.2s linear infinite;transform-origin:300px 90px}@keyframes sp{to{transform:rotate(360deg)}}</style></defs>
     <rect x="0" y="62" width="400" height="56" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.5)"/>
     ${[76,90,104].map((y,i)=>`<line ${a} class="fl" x1="0" y1="${y}" x2="400" y2="${y}" stroke="#041A3E" stroke-width="2.5" stroke-dasharray="18 22" style="animation-delay:-${i*.4}s"/>`).join('')}
     <circle cx="300" cy="90" r="34" fill="var(--lorry)" stroke="#fff" stroke-width="2"/><g ${a} class="fan">${[0,1,2,3].map(i=>`<path d="M300 90q20 -6 22 -26q-14 4 -22 26" fill="#fff" transform="rotate(${i*90} 300 90)"/>`).join('')}</g></svg>`;}
  if(o.anim=="waves")return `<svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice"><defs><style>.wv{animation:wv 3s linear infinite}@keyframes wv{to{transform:translateX(-100px)}}</style></defs>${[70,110,150].map((y,i)=>`<path ${a} class="wv" style="animation-duration:${3+i}s" d="M0 ${y}${'q25 -22 50 0t50 0'.repeat(6)}" fill="none" stroke="${i==1?'#f2c14e':'rgba(255,255,255,.6)'}" stroke-width="3"/>`).join('')}</svg>`;
  if(o.anim=="drop")return `<svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice"><defs><style>.dp{animation:dp 2.2s ease-in infinite}@keyframes dp{0%{transform:translateY(-40px);opacity:0}20%{opacity:1}80%{transform:translateY(70px);opacity:1}100%{transform:translateY(80px);opacity:0}}</style></defs><path d="M200 70c0 0-40 45-40 70a40 40 0 0 0 80 0c0-25-40-70-40-70z" fill="#47C8F1" opacity=".85"/>${[0,1,2].map(i=>`<circle ${a} class="dp" cx="${120+i*80}" cy="60" r="5" fill="#fff" style="animation-delay:-${i*.7}s"/>`).join('')}</svg>`;
  return `<svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice"><defs><style>.bb{animation:bb 2.4s ease-in infinite}@keyframes bb{from{transform:translateY(0);opacity:1}to{transform:translateY(-70px);opacity:0}}</style></defs>
   <path d="M282 30h36M288 30v44l-36 64q-6 14 10 14h76q16 0 10 -14l-36 -64v-44" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
   <path d="M262 112h76l14 26q3 10 -8 10h-88q-11 0 -8 -10z" fill="#b8f0e3"/>
   ${[0,1,2,3].map(i=>`<circle ${a} class="bb" cx="${284+i*12}" cy="128" r="${3+i%2*2}" fill="#fff" style="animation-delay:-${i*.6}s"/>`).join('')}</svg>`;
}

/* ---------- vues ---------- */
const span=[2022.5,2029.8],X=v=>((v-span[0])/(span[1]-span[0])*100).toFixed(2)+'%';
function frise(){
  const now=new Date(),t=now.getFullYear()+now.getMonth()/12+now.getDate()/365;
  const yrs=[];for(let y=2023;y<=2029;y++)yrs.push(`<span class="fr-yr" style="left:${X(y)}">${y}</span>`);
  const ph=[["BUT Chimie","2022 → 2025 · alternance en 3e année","var(--but)",2022.67,2025.5],["Prépa ATS","2025 → 2026","#6b7280",2025.67,2026.5],["ENSAM Paris","2026 → 2029 · apprenti chez LORRY","var(--ensam)",2026.67,2029.6]];
  const list=P.filter(p=>p.rub=="ensam"||p.id=="but-alt"),lanes=[12,128];
  return `<div class="fr-scroll"><div class="fr" role="img" aria-label="Frise du cursus de 2022 à 2029 avec l'état de chaque projet">
   <div class="fr-axis"></div>
   ${ph.map(([n,s,c,a,b])=>`<div class="fr-ph" style="--c:${c};left:${X(a)};width:calc(${X(b)} - ${X(a)})"><b>${n}<small>${s}</small></b></div>`).join('')}
   <div class="fr-now" style="left:${X(t)}"></div><span class="fr-nowl" style="left:${X(t)}">Aujourd'hui</span>
   ${list.map((p,i)=>{const top=lanes[i%2],o=ORG[p.org];return `<span class="fr-stem" style="left:${X(p.d)};top:${top+104}px;height:${Math.max(0,138-top)}px"></span><span class="fr-dot" style="left:${X(p.d)};--c:${o.t}"></span>
     <a class="fr-chip ${p.st}" href="#projet-${p.id}" data-pop data-id="${p.id}" style="left:${X(p.d)};top:${top}px"><div class="th" style="--c:${o.c}">${motif(p,false)}${p.st=="encours"?`<i style="width:${p.av}%"></i>`:""}</div><b>${p.titre.replace("Projet ","")}</b><em>${STL[p.st]}${p.st=="encours"?` · ${p.av} %`:""}</em></a>`}).join('')}
   ${yrs.join('')}</div></div>
   <div class="legend"><span class="st fini">Terminé</span><span class="st encours">En cours, avec avancement</span><span class="st avenir">À venir</span></div>`;
}
function poster(p){
  const o=ORG[p.org];
  return `<a class="poster" href="#projet-${p.id}" data-pop data-id="${p.id}"><div class="art" style="--c:${o.c}">${motif(p,false)}<span class="org">${o.nom}</span></div><div class="cap"><h4>${p.titre}</h4><div class="meta"><span>${p.per}</span>${st(p)}</div>${p.st=="encours"?`<div class="bar"><i style="width:${p.av}%"></i></div>`:""}</div></a>`;
}
/* ---------- vues ---------- */
const orgVars=o=>`--acc:${o.c};--acc-t:${o.t};--acc2:${o.c2};--accb:${o.btn||o.c};--on:${o.on||'#fff'};--hacc:${o.hacc||o.c2};--hbg:${o.hbg||o.c};--hon:${o.hon||o.on||'#fff'};--htt:${o.htt||'inherit'};--disp:${o.disp.replace(/"/g,"'")}`;
const orgHref=k=>`#${ORG[k].type}-${k}`;
const orgsOf=t=>Object.keys(ORG).filter(k=>ORG[k].type==t).sort((a,b)=>ORG[a].ordre-ORG[b].ordre);
const projOf=k=>P.filter(p=>p.org==k);
const ARROW='<span class="ar" aria-hidden="true">→</span>';
/* dernier projet d'une catégorie : celui marqué une:1, sinon le plus récent terminé ou en cours */
function latest(type){
  const l=P.filter(p=>ORG[p.org].type==type&&p.st!="avenir");
  return l.find(p=>p.une)||l.sort((a,b)=>b.d-a.d)[0];
}
function media(p,cls=''){
  const o=ORG[p.org];
  const inner=p.video?`${p.img?`<img src="${p.img}" alt="">`:''}<video data-src="${p.video}" muted loop playsinline preload="none"></video>${p.videoNote?`<span class="vnote">${tx(p.videoNote)}</span>`:''}`:p.img?`<img src="${p.img}" alt="">`:motif(p,true);
  return `<a class="f-media ${cls}" href="#projet-${p.id}" style="${orgVars(o)}" aria-label="${tx(UI.voir)} : ${tx(p.titre)}"><span class="tag">${o.court}</span>${inner}<span class="ov"><span>${tx(UI.voir)}</span>${ARROW}</span></a>`;
}
function feature(p,kind,alt){
  if(!p)return '';const o=ORG[p.org];
  return `<section class="feat ${alt?'alt':''}" style="${orgVars(o)}"><div class="wrap">
    ${media(p,'rv-m')}
    <div class="rv"><div class="f-kick">${tx(kind)}</div>
      <a class="f-org" href="${orgHref(p.org)}">${PIN}<span>${o.nom} <small>· ${tx(p.site||o.lieu)}</small></span></a>
      <h2>${tx(p.titre)}</h2><p class="d">${tx(p.res)}</p>
      <div class="f-meta">${st(p)}<span>${tx(p.per)}</span>${p.st=="encours"?`<div class="bar"><i style="width:${p.av}%"></i></div>`:""}</div>
      <a class="btn acc" href="#projet-${p.id}">${tx(p.body?UI.lire:UI.voir)} ${ARROW}</a></div>
  </div></section>`;
}
function home(){
  const w1=[...ME.nom].map((c,i)=>`<span class="l" style="--i:${i}">${c}</span>`).join('');
  return `<section class="band nm-hero" id="top"><div class="nm-grid" aria-hidden="true"></div><div class="nm-x" aria-hidden="true"><i class="h"></i><i class="v"></i><span></span></div><div class="wrap">
    <p class="kick">Portfolio</p>
    <h1 class="nm" aria-label="${ME.nom} ${ME.nom2}"><span class="w w1" aria-hidden="true">${w1}</span><span class="w w2" aria-hidden="true">${ME.nom2}</span></h1>
    <svg class="dim" viewBox="0 0 820 34" aria-hidden="true"><path class="dl" pathLength="1" d="M1 6V30M819 6V30M1 18H819"/><path class="dt" d="M1 18l12-5v10zM819 18l-12-5v10z"/><rect x="200" y="7" width="420" height="22" fill="var(--bg)"/><text x="410" y="23" text-anchor="middle">${tx(ME.titre).toUpperCase()}</text></svg>
    <p class="h-bio">${tx(ME.bio)}</p>
    <div class="h-cta"><a class="btn" href="#derniers">${tx(UI.decouvrir)} ${ARROW}</a><a class="btn ghost" href="#parcours">${tx(UI.moncv)}</a></div>
  </div><a class="cue" href="#derniers"><i></i>${tx(UI.descendre)}</a></section>
  <div id="derniers">${feature(latest("ecole"),UI.lastEcole,0)}${feature(latest("entreprise"),UI.lastPro,1)}</div>`;
}
function orgPage(k){
  const o=ORG[k],l=projOf(k).sort((a,b)=>b.d-a.d),done=l.filter(p=>p.st!="avenir"),todo=l.filter(p=>p.st=="avenir").sort((a,b)=>a.d-b.d);
  return `<div style="${orgVars(o)}">
  <section class="band o-hero"><svg class="bg" viewBox="0 0 400 225" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${motifBg(o)}</svg><div class="wrap"><div>
    <div class="crumb"><a href="#accueil">${tx(UI.accueil)}</a> › ${tx(UI[o.type])}</div>
    <div class="typ">${tx(UI[o.type])} · ${o.per}</div><h1>${o.nom}</h1><p class="lead">${tx(o.desc)}</p></div>
    <dl class="cart o-cart${o.x3?' o-cart3':''}"><div class="c-logo">${o.logo?`<img src="${o.logo}" alt="${o.court}">`:`<span>${o.court}</span>`}</div><div><dt>${tx(UI.lieu)}</dt><dd>${tx(o.lieu)}</dd></div><div><dt>${tx(UI.periode)}</dt><dd>${o.per}</dd></div>${o.x3?`<div class="x3"><dt>${tx(o.x3.k)}</dt><dd>${tx(o.x3.v)}</dd></div>`:''}<div style="grid-column:1/-1"><dt>${tx(o.type=="ecole"?UI.diplome:UI.role)}</dt><dd>${tx(o.dip)}</dd></div></dl>
  </div></section>
  <section class="band"><div class="wrap">
    ${o.appris.length?`<div class="o-learn rv"><h2>${tx(UI.appris)}</h2><ul>${o.appris.map(a=>`<li>${tx(a)}</li>`).join('')}</ul></div>`:''}
    <div class="pj-h"><h2>${tx(UI.projets)}</h2><span>${done.length} · ${tx(o.lieu)}</span></div>
    ${done.length?`<div class="pjs">${done.map((p,i)=>`<article class="pj">${media(p,'rv-m')}<div class="rv">
      <div class="no">${String(i+1).padStart(2,'0')} · ${tx(STL[p.st])}${p.st=="encours"?` · ${p.av} %`:''}</div>
      <h3><a href="#projet-${p.id}">${tx(p.titre)}</a></h3>
      <div class="site">${PIN}${tx(p.site||o.lieu)}</div>
      <p>${tx(p.res)}</p><div class="tags">${p.tags.map(t=>`<span>${tx(t)}</span>`).join('')}</div>
      <div class="f-meta"><span>${tx(p.per)}</span>${p.st=="encours"?`<div class="bar"><i style="width:${p.av}%"></i></div>`:''}</div>
      <a class="btn acc" href="#projet-${p.id}">${tx(p.body?UI.lire:UI.voir)} ${ARROW}</a></div></article>`).join('')}</div>`
      :`<div class="empty"><b>${tx(UI.videT)}</b>${tx(UI.vide)}</div>`}
    ${todo.length?`<div class="pj-h"><h2 style="font-size:22px">${tx(UI.aVenir)}</h2></div><div class="pj-next">${todo.map(p=>`<a href="#projet-${p.id}"><b>${tx(p.titre)}</b>${tx(p.per)}</a>`).join('')}</div>`:''}
    ${o.charte?'':`<p class="prov">${tx(UI.prov)}</p>`}
  </div></section></div>`;
}
function motifBg(o){
  if(o.anim=="gears")return `<g fill="none" stroke="currentColor" stroke-width="10"><circle cx="230" cy="100" r="80" stroke-dasharray="22 18"/><circle cx="230" cy="100" r="54" stroke-width="5"/><circle cx="340" cy="180" r="50" stroke-dasharray="16 13"/></g>`;
  if(o.anim=="duct")return `<g fill="none" stroke="currentColor" stroke-width="6"><rect x="20" y="70" width="360" height="80"/><circle cx="290" cy="110" r="34"/></g>`;
  if(o.anim=="flask")return `<path d="M170 20h60M180 20v60l-60 110q-8 18 14 18h132q22 0 14-18l-60-110v-60" fill="none" stroke="currentColor" stroke-width="8"/>`;
  if(o.anim=="drop")return `<path d="M200 20C200 20 120 110 120 150a80 80 0 0 0 160 0C280 110 200 20 200 20z" fill="none" stroke="currentColor" stroke-width="8"/>`;
  return `<g fill="none" stroke="currentColor" stroke-width="6">${[60,100,140,180].map(y=>`<path d="M0 ${y}q50 -30 100 0t100 0t100 0t100 0"/>`).join('')}</g>`;
}
function frise2(){
  const s0=2022.5,s1=2029.8,X=v=>((v-s0)/(s1-s0)*100).toFixed(2)+'%',W=(a,b)=>`calc(${X(b)} - ${X(a)})`;
  const now=new Date(),t=now.getFullYear()+now.getMonth()/12+now.getDate()/365;
  const ed=orgsOf("ecole").map(k=>[k,ORG[k]]);
  const ex=[["lactalis",2024.0,2024.25,"sm"],["lactalis",2024.5,2024.67,"sm"],["lactalis",2025.67,2026.5,""],["lactalis",2026.5,2026.67,"sm"],["lorry",2026.67,2029.6,""]];
  let yrs='';for(let y=2023;y<=2029;y++)yrs+=`<span class="tick" style="left:${X(y)}"></span><span class="yr" style="left:${X(y)}">${y}</span>`;
  return `<div class="fr-scroll"><div class="fr2" id="fr2" role="img" aria-label="${tx(UI.frise)}">${yrs}
   <span class="lane" style="top:10px">${tx(UI.formation)}</span>
   ${ed.map(([k,o],i)=>`<a class="seg2" href="${orgHref(k)}" style="--c:${o.c};color:${o.on||'#fff'};top:34px;left:${X(o.a)};width:${W(o.a,o.b)};transition-delay:${i*.25}s">${o.court}</a>`).join('')}
   <span class="lane" style="top:96px">${tx(UI.experience)}</span>
   ${ex.map(([k,a,b,c],i)=>`<a class="seg2 ${c}" href="${orgHref(k)}" title="${ORG[k].nom}" style="--c:${ORG[k].c};color:${ORG[k].on||'#fff'};top:120px;left:${X(a)};width:${W(a,b)};transition-delay:${.6+i*.18}s">${c?'':ORG[k].nom}</a>`).join('')}
   <span class="now" style="left:${X(t)}"><span>${tx(UI.aujourdhui)}</span></span></div></div>`;
}
function parcours(){
  const exp=[
   ["lorry",["Sept. 2026 → 2029","Sept. 2026 → 2029"],["Apprenti ingénieur en génie climatique","HVAC engineering apprentice"],["LORRY, Marly (57) · apprentissage","LORRY, Marly, France · apprenticeship"],[]],
   ["lactalis",["Juil. → août 2026","Jul. → Aug. 2026"],["Conducteur d'installation","Line operator"],["Lactalis Retiers (35) · intérim","Lactalis Retiers, France · temporary contract"],[["Participation à la maintenance préventive de l'installation","Preventive maintenance of the line"]]],
   ["lactalis",["2025 → 2026","2025 → 2026"],["Technicien de production agroalimentaire","Food production technician"],["Lactalis Retiers (35) · alternance","Lactalis Retiers, France · work-study"],[["Qualification d'une nouvelle installation industrielle : conformité à l'analyse fonctionnelle, normes d'hygiène et de sécurité","Qualifying a new industrial line: compliance with the functional analysis, hygiene and safety standards"],["Amélioration continue : analyse des pertes de production, 5 % de déchets en moins sur le service","Continuous improvement: production loss analysis, 5 % less waste in the department"],["Digitalisation des documents de traçabilité de production","Digitising production traceability records"]]],
   ["lactalis",["Juil. → août 2024","Jul. → Aug. 2024"],["Laborantin","Lab technician"],["Lactalis Laval (53) · intérim","Lactalis Laval, France · temporary contract"],[["Contrôles qualité sur la production en cours","Quality checks on running production"],["Analyses microbiologiques","Microbiological analysis"]]],
   ["lactalis",["Janv. → mars 2024","Jan. → Mar. 2024"],["Assistant technicien de laboratoire en métrologie","Metrology lab assistant"],["Lactalis Laval (53) · stage","Lactalis Laval, France · internship"],[["Contrôles métrologiques","Metrology checks"],["Appui aux contrôles physico-chimiques sur la production","Support for physico-chemical testing of production"]]]];
  const tl=l=>`<ul class="tl">${l.map(([k,w,h,wh,b])=>{const o=ORG[k];return `<li class="rv" style="--c:${o.c};--c2:${o.t}"><div class="when">${tx(w)}</div><h3><a href="${orgHref(k)}">${tx(h)}</a></h3><div class="where">${tx(wh)}</div>${b.length?`<ul>${b.map(x=>`<li>${tx(x)}</li>`).join('')}</ul>`:''}</li>`}).join('')}</ul>`;
  const form=orgsOf("ecole").map(k=>{const o=ORG[k];return [k,[o.per,o.per],[o.nom+' · '+tx(o.dip),o.nom+' · '+tx(o.dip)],o.lieu,o.appris.slice(0,3)]});
  return `<section class="band"><div class="wrap">
   <div class="cv-h"><div class="ph"><img src="${ME.photo}" alt="${ME.nom} ${ME.nom2}"></div><div>
     <h1>${ME.nom} ${ME.nom2}</h1><p>${tx(ME.accroche)}</p>
     <div class="chips"><span>${tx(CONTACT.lieu)}</span><span>${tx(CONTACT.permis)}</span><span>${L("Anglais B2 · TOEIC 785","English B2 · TOEIC 785")}</span></div></div></div>
   <div style="margin-top:36px">${frise2()}</div>
   <div class="cv-sec"><h2>${tx(UI.experiences)}</h2>${tl(exp)}</div>
   <div class="cv-sec"><h2>${tx(UI.formations)}</h2>${tl(form)}</div>
   <div class="cv-sec"><h2>${tx(UI.competences)}</h2><div class="two">
     <div><h3>${tx(UI.informatique)}</h3><div class="lv" id="lv">${SKI.map(([n,l,v])=>`<div><b>${n}</b><span class="tr"><i style="--w:${v}%"></i></span><small>${tx(l)}</small></div>`).join('')}</div></div>
     <div><h3>${tx(UI.langues)}</h3><div class="cefr" id="cefr">${LANGS.map(([n,v,s])=>`<div><b>${tx(n)}</b><span class="sc">${["A1","A2","B1","B2","C1","C2"].map((c,i)=>`<span class="${i<v?'on':''}" style="transition-delay:${i*.12}s">${c}</span>`).join('')}</span><small>${tx(s)}</small></div>`).join('')}</div>
       <h3 style="margin-top:26px">${tx(UI.soft)}</h3><div class="chips">${SOFT.map(s=>`<span>${tx(s)}</span>`).join('')}</div></div></div></div>
   <div class="cv-sec"><h2>${tx(UI.interets)}</h2><div class="hob">${HOB.map(([a,b])=>`<div class="rv"><b>${tx(a)}</b><span>${tx(b)}</span></div>`).join('')}</div></div>
   <div class="cv-sec" style="border-bottom:0"><h2>CV</h2><div class="cv-cta"><a class="btn" href="${ME.cv}" download data-dl>${tx(UI.dlcv)}</a><a class="btn ghost" href="#contact">${tx(UI.contact)}</a></div></div>
  </div></section>`;
}
function contact(){
  return `<section class="band"><div class="wrap">
    <div class="sec-h"><h2 style="font-size:clamp(34px,4.4vw,52px)">${tx(UI.contact)}</h2><p style="color:var(--mute)">${tx(UI.cIntro)}</p></div>
    <div class="c-grid"><dl class="c-list">
      <div><dt>${tx(UI.mail)}</dt><dd><a href="mailto:${CONTACT.mail}">${CONTACT.mail}</a></dd></div>
      <div><dt>${tx(UI.tel)}</dt><dd><a href="tel:${CONTACT.telI}">${CONTACT.tel}</a></dd></div>
      <div><dt>LinkedIn</dt><dd><a href="${CONTACT.li}" target="_blank" rel="noopener">${CONTACT.liT}</a></dd></div>
      <div><dt>${tx(UI.loc)}</dt><dd>${tx(CONTACT.lieu)} · ${tx(CONTACT.permis)}</dd></div>
      <div><dt>${tx(UI.ecole)}</dt><dd><a href="#ecole-ensam">${ORG.ensam.nom}, ${tx(ORG.ensam.lieu)}</a></dd></div>
      <div><dt>${tx(UI.entreprise)}</dt><dd><a href="#entreprise-lorry">LORRY, ${tx(ORG.lorry.lieu)}</a></dd></div>
    </dl>
    <div class="cv"><div class="c-ph"><img src="${ME.photo}" alt=""></div><h3>${tx(UI.cvT)}</h3><p>${tx(UI.cvP)}</p>
      <a class="btn" href="${ME.cv}" download data-dl>${tx(UI.dlcv)}</a></div></div>
  </div></section>`;
}
/* animations communes aux pages */
function pageFx(v){
  /* une cible masquée par clip-path n'intersecte jamais : on observe son parent */
  const io='IntersectionObserver' in window&&!RM.matches?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target,l=t.classList.contains('rv-host')?t.querySelectorAll(':scope>.rv-m'):[t];l.forEach(x=>{x.classList.add('in');const vd=x.querySelector?.('video[data-src]');if(vd)playV(vd)});io.unobserve(t)}}),{threshold:.15}):null;
  v.querySelectorAll('.rv,.rv-m,.lv,.cefr').forEach(el=>{if(!io)return el.classList.add('in');if(el.classList.contains('rv-m')){el.parentElement.classList.add('rv-host');io.observe(el.parentElement)}else io.observe(el)});
  if(!io)v.querySelectorAll('video[data-src]').forEach(playV);
  const fr=v.querySelector('#fr2');if(fr)onView(fr,()=>fr.classList.add('go'),.3);
  const hero=v.querySelector('.nm-hero');
  if(hero&&fine.matches){const x=hero.querySelector('.nm-x'),h=x.querySelector('.h'),vv=x.querySelector('.v'),lb=x.querySelector('span');
    hero.addEventListener('mousemove',e=>{const r=hero.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;h.style.top=py+'px';vv.style.left=px+'px';lb.style.left=(px+10)+'px';lb.style.top=(py+10)+'px';lb.textContent=`x ${Math.round(px)}  y ${Math.round(py)}`})}
}
function playV(vd){if(!vd.src){vd.src=vd.dataset.src}vd.play().catch(()=>{})}
/* ---------- rapport : pied prothétique ---------- */
const ESSAI={"e1": [[0.0, 0.1], [0.17, 1.4], [0.35, 3.4], [0.52, 5.4], [0.7, 7.8], [0.87, 10.0], [1.05, 12.3], [1.22, 14.3], [1.4, 16.4], [1.57, 18.4], [1.75, 20.5], [1.92, 22.5], [2.1, 24.7], [2.27, 26.5], [2.45, 28.5], [2.62, 30.4], [2.8, 34.2], [2.97, 35.4], [3.15, 37.6], [3.32, 39.7], [3.5, 41.8], [3.67, 43.8], [3.85, 45.9], [4.02, 48.0], [4.2, 50.2], [4.37, 52.1], [4.55, 54.2], [4.72, 56.0], [4.9, 58.2], [5.07, 60.1], [5.25, 62.2], [5.42, 64.1], [5.6, 66.1], [5.78, 68.2], [5.95, 69.9], [6.13, 71.9], [6.3, 73.8], [6.48, 75.8], [6.65, 77.6], [6.83, 79.6], [7.0, 81.4], [7.18, 83.3], [7.35, 85.2], [7.53, 87.1], [7.7, 88.9], [7.88, 90.7], [8.05, 92.5], [8.23, 94.4], [8.4, 96.2], [8.58, 98.0], [8.75, 99.7], [8.93, 101.6], [9.1, 103.3], [9.28, 105.3], [9.45, 107.1], [9.63, 109.2], [9.8, 110.8], [9.98, 112.8], [10.15, 114.5], [10.33, 116.4], [10.5, 118.2], [10.68, 120.1], [10.85, 121.8], [11.03, 123.7], [11.22, 125.6], [11.38, 127.2], [11.57, 129.1], [11.73, 130.8], [11.92, 132.7], [12.08, 134.4], [12.27, 136.3], [12.43, 138.0], [12.62, 139.7], [12.78, 141.3], [12.97, 143.0], [13.13, 144.5], [13.32, 146.5], [13.48, 148.2], [13.67, 150.1], [13.83, 151.7], [14.02, 153.5], [14.18, 155.1], [14.37, 156.9], [14.53, 158.4], [14.72, 160.1], [14.88, 161.8], [15.07, 163.6], [15.23, 165.3], [15.42, 167.0], [15.58, 168.6], [15.77, 170.4], [15.93, 172.1], [16.12, 173.9], [16.28, 175.6], [16.47, 177.5], [16.63, 179.2], [16.82, 180.9], [17.0, 182.5], [17.17, 184.1], [17.35, 185.7], [17.52, 187.2], [17.7, 189.0], [17.87, 190.5], [18.05, 192.2], [18.22, 193.8], [18.4, 195.3], [18.57, 196.8], [18.75, 198.4], [18.92, 199.8], [19.1, 201.4], [19.27, 202.9], [19.45, 204.5], [19.62, 205.9], [19.8, 207.5], [19.97, 208.8], [20.15, 210.3], [20.32, 211.8], [20.5, 213.2], [20.67, 214.6], [20.85, 216.1], [21.02, 217.5], [21.2, 218.9], [21.37, 220.2], [21.55, 221.6], [21.72, 223.0], [21.9, 224.5], [22.07, 225.8], [22.25, 227.2], [22.43, 228.6], [22.6, 229.9], [22.78, 231.3], [22.95, 232.7], [23.13, 234.2], [23.3, 235.5], [23.48, 237.0], [23.65, 238.4], [23.83, 240.0], [24.0, 241.4], [24.18, 242.9], [24.35, 244.2], [24.53, 245.7], [24.7, 247.1], [24.88, 248.5], [25.05, 249.6], [25.23, 250.8], [25.4, 251.9], [25.58, 253.2], [25.75, 254.5], [25.93, 256.0], [26.1, 257.3], [26.28, 258.7], [26.45, 260.0], [26.63, 261.5], [26.8, 262.8], [26.98, 264.2], [27.15, 265.4], [27.33, 266.6], [27.5, 267.7], [27.68, 269.1], [27.84, 270.1]], "e2": [[1.22, 5.1], [1.35, 7.3], [1.48, 9.1], [1.63, 11.0], [1.77, 12.8], [1.9, 14.5], [2.05, 16.4], [2.18, 18.0], [2.32, 19.6], [2.47, 21.3], [2.6, 22.8], [2.73, 24.4], [2.88, 26.1], [3.02, 27.7], [3.17, 29.5], [3.3, 30.9], [3.43, 32.4], [3.58, 34.2], [3.72, 35.7], [3.85, 37.2], [4.0, 38.8], [4.13, 40.3], [4.27, 41.8], [4.42, 43.4], [4.55, 45.0], [4.7, 46.5], [4.83, 48.1], [4.97, 49.5], [5.12, 51.1], [5.25, 52.5], [5.38, 53.9], [5.53, 55.5], [5.67, 57.0], [5.8, 58.4], [5.95, 59.9], [6.08, 61.2], [6.23, 62.9], [6.37, 64.3], [6.5, 65.6], [6.65, 67.2], [6.78, 68.7], [6.92, 70.1], [7.07, 71.6], [7.2, 72.9], [7.33, 74.2], [7.48, 75.8], [7.62, 77.2], [7.77, 78.8], [7.9, 80.1], [8.03, 81.4], [8.18, 82.9], [8.32, 84.2], [8.45, 85.5], [8.6, 87.0], [8.73, 88.3], [8.87, 89.6], [9.02, 91.2], [9.15, 92.5], [9.3, 94.0], [9.43, 95.4], [9.57, 96.7], [9.72, 98.2], [9.85, 99.6], [9.98, 100.8], [10.13, 102.3], [10.27, 103.6], [10.4, 104.9], [10.55, 106.4], [10.68, 107.6], [10.83, 109.2], [10.97, 110.4], [11.1, 111.7], [11.25, 113.1], [11.38, 114.4], [11.52, 115.7], [11.67, 117.2], [11.8, 118.4], [11.93, 119.8], [12.08, 121.2], [12.22, 122.5], [12.37, 123.9], [12.5, 125.2], [12.63, 126.4], [12.78, 127.9], [12.92, 129.2], [13.05, 130.5], [13.2, 131.8], [13.33, 133.1], [13.47, 134.4], [13.62, 135.7], [13.75, 136.9], [13.9, 138.4], [14.03, 139.7], [14.17, 141.0], [14.32, 142.3], [14.45, 143.5], [14.58, 144.8], [14.73, 146.1], [14.87, 147.4], [15.0, 148.6], [15.15, 150.0], [15.28, 151.2], [15.43, 152.6], [15.57, 153.8], [15.7, 154.9], [15.85, 156.3], [15.98, 157.5], [16.12, 158.9], [16.27, 160.2], [16.4, 161.4], [16.53, 162.6], [16.68, 164.0], [16.82, 165.2], [16.97, 166.5], [17.1, 167.7], [17.23, 168.9], [17.38, 170.2], [17.52, 171.5], [17.65, 172.6], [17.8, 173.9], [17.93, 175.2], [18.07, 176.4], [18.22, 177.7], [18.35, 178.9], [18.5, 180.3], [18.63, 181.4], [18.77, 182.5], [18.92, 183.9], [19.05, 185.1], [19.18, 186.3], [19.33, 187.6], [19.47, 188.9], [19.6, 190.0], [19.75, 191.4], [19.88, 192.5], [20.02, 193.7], [20.17, 195.0], [20.3, 196.2], [20.45, 197.6], [20.58, 198.7], [20.72, 199.8], [20.87, 201.0], [21.0, 202.2], [21.13, 203.3], [21.28, 204.5], [21.42, 205.7], [21.55, 206.8], [21.7, 208.1], [21.83, 209.2], [21.98, 210.5], [22.12, 211.6], [22.25, 212.8], [22.4, 214.1], [22.53, 215.2], [22.67, 216.4], [22.82, 217.7], [22.95, 218.9], [23.08, 220.0], [23.23, 221.3], [23.37, 222.4], [23.52, 223.6], [23.65, 224.7], [23.78, 225.8], [23.93, 227.0], [24.07, 228.1], [24.2, 229.3], [24.35, 230.6], [24.48, 231.7], [24.62, 232.8], [24.77, 234.0], [24.9, 235.1], [25.05, 236.4], [25.18, 237.4], [25.32, 238.5], [25.47, 239.8], [25.6, 240.8], [25.73, 241.9], [25.88, 243.1], [26.02, 244.3], [26.15, 245.4], [26.3, 246.5], [26.43, 247.5], [26.58, 249.8], [26.72, 252.8], [26.85, 255.8], [27.0, 259.0], [27.13, 261.9], [27.27, 264.8], [27.42, 268.0], [27.55, 270.9], [27.68, 273.7], [27.83, 270.0], [27.97, 268.5], [28.12, 269.9], [28.25, 271.0], [28.38, 272.2], [28.53, 273.5], [28.67, 274.5], [28.8, 275.7], [28.95, 277.0], [29.08, 278.1], [29.22, 279.1], [29.37, 280.2], [29.5, 281.2], [29.65, 281.9], [29.78, 281.8], [29.92, 282.7], [30.07, 283.6], [30.2, 284.4], [30.33, 285.3], [30.48, 286.3], [30.62, 287.2], [30.75, 287.9], [30.9, 289.0], [31.03, 289.8], [31.18, 290.7], [31.32, 291.4], [31.45, 292.3], [31.6, 293.1], [31.73, 294.0], [31.87, 294.8], [32.02, 295.7], [32.15, 296.5], [32.28, 297.3], [32.43, 298.2], [32.57, 299.0], [32.72, 299.8], [32.85, 300.6], [32.98, 301.4], [33.13, 302.2], [33.27, 302.9], [33.4, 303.7], [33.55, 304.6], [33.68, 305.3], [33.82, 305.9], [33.97, 306.7], [34.1, 307.4], [34.25, 308.0], [34.38, 308.7], [34.52, 309.4], [34.67, 310.0], [34.8, 310.6], [34.93, 311.1], [35.08, 311.7], [35.22, 312.3], [35.35, 312.9], [35.5, 313.5], [35.63, 314.0], [35.78, 314.5], [35.92, 315.0], [36.05, 315.4], [36.2, 315.9], [36.33, 316.2], [36.47, 316.4], [36.62, 315.7], [36.75, 314.7], [36.88, 314.5], [37.03, 314.2], [37.17, 313.9], [37.32, 313.0]]};
const fig=(src,cap,cls='')=>`<figure class="fg ${cls}"><img src="${src}" alt="${cap.replace(/<[^>]+>/g,'')}" data-zoom><figcaption>${cap}</figcaption></figure>`;
const SEC_PIED=[["bref","En bref"],["contexte","Contexte et problématique"],["cdc","Cahier des charges"],["demarche","Démarche"],["v1","Bloc 1 : conception de la V1"],["fab","Fabrication et contrôle"],["essais","Essais de la V1"],["v2","Conception de la V2"],["simu","Simulations de la V2"],["bilan","Bilan par critère"],["limites","Limites et perspectives"],["retenir","Ce que j'en retiens"]];
function rapportPied(){
  const kpi=[["23 mm","flèche visée en bout de pied sous 270 N (8° de dorsiflexion)"],["316 N","rupture de la V1 sur banc, au lieu des 1080 N visés"],["27 MPa","contrainte max calculée dans les parois de la V2 sous 1080 N (limite 40)"],["≈ 332 g","masse estimée de la V2, monobloc en PLA"]];
  const n=k=>SEC_PIED.findIndex(s=>s[0]==k)+1;
  const H=(k)=>`<h2><span>${n(k)}</span>${SEC_PIED[n(k)-1][1]}</h2>`;
  return `
  <section id="s-bref">${H('bref')}
    <p>Avec mon binôme Lucas Beaudouin, j'ai conçu un <b>pied prothétique pour enfant, monobloc, imprimé en 3D en PLA</b>. Une première version (V1) a été dimensionnée, simulée, imprimée puis testée : elle a reproduit le comportement d'un pied pendant la marche, mais elle était trop souple et a cassé à 316 N. Ces essais nous ont permis de construire un modèle de calcul fidèle à la pièce imprimée, puis de concevoir une deuxième version (V2) à raideur progressive, grâce à une butée interne. La V2 est imprimée ; son essai sur banc et la soutenance du Bloc 2 ont lieu la semaine du 7 décembre 2026.</p><p class="role"><b>Mon rôle :</b> veille brevets, analyse fonctionnelle et cahier des charges, CAO et simulation de la V1 sous 3DEXPERIENCE, simulation Abaqus de la V2. <span class="todo">[Répartition des essais et des soutenances du Bloc 2 à préciser]</span></p>
    <div class="kpi">${kpi.map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>
  </section>
  <section id="s-contexte">${H('contexte')}
    <figure class="fg flt"><div class="ill" id="ctxill"></div><figcaption>Le principe visé : une même conception, ré-imprimée en quelques heures à chaque étape de la croissance (illustration).</figcaption></figure>
    <p>Un enfant amputé change de prothèse tous les 6 à 12 mois à cause de sa croissance. Les pieds du commerce, en carbone ou en composite, sont coûteux et mal adaptés à ce rythme de renouvellement. L'impression 3D par dépôt de fil (FDM) est bon marché et rapide : elle permettrait de refaire un pied à chaque pointure.</p>
    <p class="q">Comment concevoir un pied monobloc imprimable en PLA qui supporte la marche d'un enfant de 27 kg, avec une raideur proche de celle d'un pied naturel ?</p>
    <p>Le projet est mené en binôme à l'ENSAM Paris, d'octobre à décembre 2026, en deux blocs : le Bloc 1 va du besoin à la simulation de la V1 (soutenu le 16 octobre), le Bloc 2 couvre l'impression et les essais de la V1, puis la conception, la simulation et l'essai de la V2.</p>
  </section>
  <section id="s-cdc">${H('cdc')}
    <p>Le cahier des charges fixe l'encombrement d'un pied de pointure 35 et deux critères mécaniques principaux : une <b>raideur</b> proche d'un pied d'enfant valide, et une <b>résistance</b> à quatre fois le poids de l'enfant.</p>
    <div class="cdc-v" id="cdcv"><figure class="fg"><video src="vid/Sous_contrainte.mp4" muted playsinline loop preload="metadata" poster="img/sc-poster.jpg" controls></video><figcaption>Vidéo de présentation de la V1, générée par IA à partir de nos simulations 3DEXPERIENCE : les exigences apparaissent au fil du chargement.</figcaption></figure>
    <div class="cdc-k">${[[0,"220 × 110 × 45 mm","Encombrement d'un pied de pointure 35"],[4.2,"270 N","Poids de l'enfant (27 kg)"],[7.4,"23 mm","Flèche visée sous 270 N, soit 8° de dorsiflexion"],[9.6,"1080 N","4 × le poids, sans rupture"]].map(([t,a,b])=>`<button data-t="${t}"><b>${a}</b><span>${b}</span></button>`).join('')}</div></div>
    <div class="req-scroll"><table class="stack"><thead><tr><th>Critère</th><th>Exigence</th></tr></thead><tbody>
      ${[["Encombrement","Longueur 220 mm, hauteur 110 mm, largeur 45 mm (pointure 35)"],["Cheville","À 55 mm de l'arrière (1/4 de la longueur)"],["Masse de l'enfant","27 kg, soit 270 N"],["Résistance","Jusqu'à 4 × le poids, soit 1080 N, sans rupture"],["Raideur","Dorsiflexion de 8° : 23 mm de flèche en bout de pied sous 270 N (tan 8° × 165 mm)"],["Interface","4 trous M5 sur un carré de 30 mm, centré sur la cheville"],["Fabrication","Monobloc, plastique, impression FDM"],["Durabilité et environnement","6 mois ; résister à l'eau et au sable"],["Aspect","Esthétique adaptée à un enfant"]].map(([a,b])=>`<tr><td data-l="Critère"><b>${a}</b></td><td data-l="Exigence">${b}</td></tr>`).join('')}
    </tbody></table></div>
    <p>L'analyse fonctionnelle externe (diagramme pieuvre, tri croisé) a dégagé une fonction principale, <i>permettre une marche naturelle</i> (24,3 %), et huit fonctions contraintes, dont les plus importantes sont la résistance aux charges et chocs (20 %) et l'adaptation au dispositif prothétique existant (17,1 %).</p>
  </section>
  <section id="s-demarche">${H('demarche')}
    <p>Le fil rouge va du besoin à la validation sur banc, avec une boucle de retour : les essais de la V1 ont servi à recaler les calculs avant de concevoir la V2.</p>
    <ol class="phases">${[["Veille et analyse fonctionnelle","18 brevets analysés, mapping concurrentiel, pieuvre et tri croisé","sept. → oct.",1],["Pré-dimensionnement RdM","Poutre courbe, Navier-Bresse et Castigliano","oct.",1],["Choix du matériau","Granta EduPack : PLA confirmé","oct.",1],["CAO et simulation de la V1","3DEXPERIENCE CATIA, soutenance Bloc 1 le 16 octobre","oct.",1],["Impression et essais de la V1","Marche roll-over le 9 nov., flexion jusqu'à rupture","nov.",1],["Contrôle MMT de la V1","Conforme à ± 0,3 mm","30 nov.",1],["Conception de la V2","Modèle recalé, butée interne, itérations V2-A à V2-I","24 nov. → 2 déc.",1],["CAO, simulations et impression de la V2","CATIA, éléments finis 2D, 3D et Abaqus","2 → 5 déc.",1],["Essai sur banc de la V2","Raideur sous 270 N, tenue à 1080 N","semaine du 7 déc.",0],["Soutenance Bloc 2 et rapports","Soutenance le 10 décembre, rapport Abaqus, rapport final","10 déc.",0]].map(([a,b,c,d])=>`<li class="${d?"done":""}"><div><b>${a}</b><span>${b}</span></div><span class="when">${c}${d?"":" · à venir"}</span></li>`).join('')}</ol>
  </section>
  <section id="s-v1">${H('v1')}
    <h3>Veille et matériau</h3>
    <p>La veille sur 18 brevets (OMPI / Patentscope) montre que les solutions dominantes sont des lames ressort en carbone, des systèmes multi-ressorts et des dispositifs à stockage d'énergie. Nous avons visé la zone <b>peu encombrante et peu complexe</b> du mapping : un monobloc imprimable. Le PLA imposé au départ a été revalidé avec Granta EduPack : après filtrage (module 2 à 8 GPa, résistance ≥ 60 MPa, tenue à l'eau et aux UV), il reste le PLA, le PMMA et les phénoliques ; le PLA l'emporte sur les indices de performance, le prix et la facilité d'impression.</p><p>Un TP de flexion 3 points (norme ISO 178 simplifiée, 5 octobre) sur des éprouvettes de PLA imprimées a donné un module de flexion de 2559 à 2963 MPa et une contrainte maximale de 69 à 97 MPa selon l'orientation d'impression, cohérents avec les 2894 MPa utilisés dans les calculs.</p>
    <h3>Pré-dimensionnement par la RdM</h3>
    <p>Le pied est modélisé comme une <b>poutre courbe encastrée</b> : un demi-cercle de rayon 55 mm prolongé par une partie droite de 165 mm, chargée à la pointe par 270 N inclinés à 20°. L'intégration de la courbure (Navier-Bresse), recoupée par le théorème de Castigliano, donne une <b>épaisseur de 20,7 mm</b> pour obtenir 23 mm de flèche. Sous 1080 N, la contrainte maximale vaut 72,3 MPa (83,9 MPa avec la correction de Winkler), sous les 101,3 MPa admissibles. L'arc fournit 81 % de la flèche.</p>
    <div class="fig2"><figure class="fg"><div class="ill" id="rdm"></div><figcaption>Le modèle RdM : poutre courbe encastrée à la cheville, 270 N inclinés à 20° à la pointe. Déformée animée, à l'échelle 1 (cliquer pour rejouer).</figcaption></figure>${fig('img/esquisse.jpg','Esquisse cotée de la V1 dans CATIA, tirée de ce modèle')}</div>
    <h3>CAO et simulation</h3>
    <p>La V1 reprend la poutre courbe en profil en C : arc R62 / R44 (épaisseur 18 mm, ajustée pour retrouver flèche et contrainte), semelle de 16 mm, plaque de 17 mm, talon relevé à 15° et avant-pied à 20°. La simulation statique de 3DEXPERIENCE, en PLA plein, donne <b>23 mm de flèche sous 270 N</b> et <b>85,6 MPa de Von Mises sous 1080 N</b>, dans l'arc (réserve ≈ 1,18).</p>
    ${fig('img/v1-depl.jpg','Simulation V1 : déplacement sous 270 N à 20° (3DEXPERIENCE)','wide')}
    ${fig('img/v1-mises.jpg','Simulation V1 : contrainte de Von Mises sous 1080 N, maximum dans l\'arc','wide')}
    <p>Nous avions identifié dès le Bloc 1 les limites de ce calcul : hypothèse de petits déplacements dépassée sous 1080 N, matériau isotrope alors que la FDM ne l'est pas, fatigue ignorée, et aucun essai pour le valider.</p>
  </section>
  <section id="s-fab">${H('fab')}
    <figure class="fg flt"><div class="ill" id="sect"></div><figcaption>Schéma de la section imprimée de la lame : une peau rigide autour d'un cœur peu rigide.</figcaption></figure>
    <p>La V1 a été imprimée sur le flanc, couches de 0,3 mm, buse de 0,4 mm, <b>parois de 4 mm</b> (10 périmètres) et <b>remplissage de 20 % en grille</b>. Ce dernier point s'est révélé décisif : une section épaisse imprimée n'est pas pleine, c'est une peau de 4 mm autour d'un cœur environ dix fois moins rigide.</p>
    <p>Nous avons contrôlé la pièce sur machine à mesurer tridimensionnelle (MMT Wenzel, logiciel Quartis, mesure du 30 novembre) le long des deux arcs du C. Elle est <b>conforme à ± 0,3 mm</b> (écart quadratique ≈ 0,12 mm par arc), et l'épaisseur mesurée de la lame (17,97 mm en moyenne) n'a qu'un effet d'environ 0,5 % sur la raideur. Les ondulations mesurées s'expliquent par la facettisation du fichier STL : l'imprimante a reproduit fidèlement le fichier.</p>
    <div class="fig2">${fig('img/mmt.jpg','Palpage de l\'arc extérieur sur la MMT')}${fig('img/mmt-crv.jpg','Écarts mesurés le long de l\'arc extérieur (CRV_1)')}</div>
  </section>
  <section id="s-essais">${H('essais')}
    <div class="qband"><img src="img/hero.jpg" alt=""><blockquote>« Le lieu de rupture était prévu par le calcul, pas le niveau de charge. »<small>Essai de flexion de la V1 : rupture à 316 N, au lieu des 1080 N visés</small></blockquote></div>
    <h3>Essai de marche « roll-over »</h3>
    <p>Le pied, chargé sous 30 kg, a été déroulé du talon à la pointe sur une plateforme de force, avec capture de mouvement. L'analyse (scripts MATLAB adaptés aux vraies données) montre trois cycles très répétables, un angle allant de <b>−6° en plantiflexion à +9° en dorsiflexion</b>, une courbe moment-angle presque linéaire (≈ 2,8 N·m/° côté pointe, ≈ 2,2 N·m/° côté talon), environ <b>83 % de l'énergie restituée</b> et un rayon de roulement de 307 mm.</p>
    <div class="media2"><figure class="fg"><video src="vid/rollover-v1.mp4" controls muted playsinline preload="metadata" poster="img/rollover-poster.jpg" autoplay loop></video><figcaption>Essai roll-over de la V1 : déroulé talon → pointe sous 30 kg</figcaption></figure>${fig('img/marche-ref.jpg','Marche de référence avec un pied prothétique adulte du commerce')}</div>
    <p>Comparé à une marche pieds nus et à un pied carbone adulte du commerce, le pied V1, ramené au kilo, se place sur la même branche de chargement et son roulement se situe entre les deux. En valeur absolue il est environ deux fois plus souple que le pied adulte, ce qui est cohérent avec un dimensionnement pour 27 kg.</p>
    <h3>Essai de flexion jusqu'à rupture</h3>
    <p>Sur une machine Instron, le pied est fixé par ses 4 vis sur un support incliné à 20°, et un plateau appuie sur la pointe. Un premier essai monte à 270 N, un second va jusqu'à la rupture.</p>
    <div class="chart" id="chart" role="img" aria-label="Courbe force-déplacement de l'essai de la V1"></div>
    <figcaption>Essai de la V1 : force en fonction du déplacement de la traverse (données brutes de la machine). Le second essai suit la même pente que le premier, puis casse à 316 N.</figcaption>
    <div class="req-scroll"><table><thead><tr><th>Grandeur</th><th>Prévu</th><th>Mesuré</th></tr></thead><tbody>
      <tr><td>Déplacement machine sous 270 N</td><td class="n">≈ 19,6 mm</td><td class="n"><b>27,8 mm</b></td></tr>
      <tr><td>Raideur</td><td class="n">11,7 N/mm</td><td class="n">≈ 9,7 N/mm</td></tr>
      <tr><td>Rupture</td><td class="n">&gt; 1080 N</td><td class="n"><b>316 N</b></td></tr></tbody></table></div>
    <div class="gal3">${fig('img/montage.jpg','Montage sur la machine, support à 20°')}${fig('img/fissure.jpg','Fissure repérée au bas de l\'arc')}${fig('img/separee.jpg','Pièce séparée après l\'essai')}</div>
    <p><b>Lecture des résultats.</b> Le pied a cassé exactement là où la RdM et la simulation plaçaient la zone critique : au bas de l'arc, à la jonction avec la semelle, au fond d'un angle rentrant. <b>Le lieu était prévisible, pas le niveau de charge.</b> En pièce pleine, 316 N ne donnent que 21 à 25 MPa : la rupture vient de la pièce imprimée elle-même. Le cœur à 20 % transmet mal le cisaillement entre les deux peaux, la paroi se décolle du cœur, et l'angle vif de l'ergot amorce une fissure. La V1 était aussi environ 42 % trop souple : le déplacement lu sur la machine ne correspond pas directement à la flèche verticale, car la machine pousse à 20° de l'axe du pied (23 mm de flèche verticale ≈ 19 mm lus sur la machine).</p>
  </section>
  <section id="s-v2">${H('v2')}
    <div class="qband v"><svg class="bg" viewBox="-30 -14 270 146" aria-hidden="true"><path class="bl" pathLength="1" d="${pth(PROF.v2)}"/><circle class="bp" cx="91" cy="${118-56}" r="3.5"/></svg><blockquote>« Souple jusqu'au poids de l'enfant, rigide au-delà. »<small>L'idée directrice de la V2 : une butée interne qui se ferme vers 282 N</small></blockquote></div>
    <h3>Recaler le calcul sur l'essai</h3>
    <p>Nous avons d'abord construit un <b>modèle éléments finis 2D « parois + cœur »</b> qui représente la pièce imprimée : parois de 4 mm à E = 2894 MPa, cœur à E = 292 MPa, valeur calée sur l'essai de la V1 et cohérente avec la théorie (≈ 10 % du PLA plein). Ce modèle, développé en Python avec l'aide de l'assistant IA Claude, a servi d'outil principal de conception. Recalculée avec lui, la V1 dépassait 50 MPa au fond de l'entaille à 316 N : nous avons fixé deux nouveaux critères, <b>σ1 ≤ 40 MPa dans les parois</b> et <b>cisaillement ≤ 4 MPa dans le cœur</b> sous 1080 N.</p>
    <h3>Le constat qui a guidé la V2 : une raideur progressive</h3>
    <p>À raideur constante, 23 mm sous 270 N imposent ≈ 11,7 N/mm, soit ≈ 92 mm de flèche et 43 à 50 J à stocker sous 1080 N. Une paroi limitée à 40 MPa ne stocke que σ²/2E ≈ 0,28 mJ/mm³ : il faudrait bien plus de matière que l'encombrement n'en permet. Il faut donc un pied <b>souple jusqu'au poids de l'enfant, puis beaucoup plus raide</b>. La solution retenue est un <b>poteau de butée interne</b> sous la plaque de cheville, qui se ferme vers 300 N : au-delà, l'effort passe en compression directement vers l'adaptateur.</p>
    <div class="sim" id="sim"></div>
    <figcaption>Déformée schématique : l'avant-pied tourne autour de l'arc jusqu'à fermer la butée. Les valeurs affichées sont celles du modèle 2D calé sur l'essai (points calculés à 270 N et 1080 N, butée à 282 N) ; la courbe orange est l'essai réel de la V1.</figcaption>
    <h3>Itérations : de la V1 à la V2</h3>
    <p>Le lecteur ci-dessous retrace les étapes clés. Les profils V1 et V2 sont les coupes réelles des fichiers CAO ; les variantes intermédiaires étant des étapes de calcul, chaque étape montre la modification apportée et ses résultats.</p>
    <div class="evo" id="evo" tabindex="0"></div>
    <p>Toutes les variantes calculées :</p>
    <div class="req-scroll"><table class="stack"><thead><tr><th>Version</th><th>Idée</th><th>Flèche 270 N</th><th>σ1 à 1080 N</th><th>Décision</th></tr></thead><tbody>
      ${[["V2-A","V1 corrigée : congés partout, sans butée","22,9 mm","87 MPa","Prouve qu'une butée est nécessaire"],["V2-B","Butée sous la cheville","22,6 mm","35 MPa","Rejetée : impossible de passer les écrous M5"],["V2-D","Lame plantaire, dessous en bascule, talon souple","23,0 mm","≈ 40 MPa","Retenue à ce stade"],["V2-F","Arc à résistance uniforme (congé R23)","23,0 mm","31,1 MPa","Nouvelle référence"],["V2-G4","Bras plongeant, talon détaché","25,4 mm","37,8 MPa","Trop souple"],["V2-H","Épaisseur d'arc variable, contrainte uniforme","23,2 mm","27,7 MPa","Retenue"],["V2-I","Dos courbe, poteau avancé","23,0 mm","26,3 MPa","Gain trop faible"]].map(r=>`<tr${r[0]=="V2-H"?' class="hl"':''}><td data-l="Version"><b>${r[0]}</b></td><td data-l="Idée">${r[1]}</td><td data-l="Flèche 270 N" class="n">${r[2]}</td><td data-l="σ1 à 1080 N" class="n">${r[3]}</td><td data-l="Décision">${r[4]}</td></tr>`).join('')}
    </tbody></table></div>
    <p>Ces variantes sont des étapes de calcul, pas des pièces imprimées. En cours de route, nous avons ajouté trois exigences de conception : pouvoir passer les écrous M5 par dessous, obtenir un déroulé fluide (dessous en bascule : talon R40, voûte de 5 mm, avant-pied R111) et un talon qui amortit.</p>
    <h3>La V2 retenue</h3>
    <p>La V2 est la version V2-H redessinée dans 3DEXPERIENCE avec deux retouches (congé R10 au coin avant, congé R ≈ 20 au raccord dos / dessus). Elle garde l'arc arrière en C, dont l'épaisseur varie le long du dos (≈ 24 mm en bas, ≈ 14 mm sous la plaque) pour que la contrainte y soit uniforme ; une <b>lame plantaire</b> séparée de la semelle par une fente porte l'appui de voûte, et le <b>poteau de butée</b> laisse un jeu d'environ 9 mm. Faites tourner les deux versions ci-dessous pour les comparer.</p>
    <div class="cad" id="cad"><div class="load">Chargement de la visionneuse 3D…</div></div>
    <figcaption>Modèles CAO réels exportés de CATIA en STL. Glisser pour tourner, molette ou pincer pour zoomer.</figcaption>
    ${fig('img/v2-profil.jpg','Profil de la V2 : arc à épaisseur variable, lame plantaire, fente et poteau de butée','wide')}
  </section>
  <section id="s-simu">${H('simu')}
    <p>La V2 a été calculée avec trois approches, toutes chargées comme sur la machine (plaque rigide inclinée à 20°, contact sans frottement).</p>
    <div class="req-scroll"><table><thead><tr><th>Grandeur à 270 N / 1080 N</th><th>Objectif</th><th>2D calé sur la V1</th><th>3D coque creuse</th><th>3D coque + cœur</th></tr></thead><tbody>
      <tr><td>Lecture machine à 270 N</td><td class="n">≈ 19 mm</td><td class="n"><b>19,3 mm</b></td><td class="n">18,9 mm</td><td class="n">14,0 mm</td></tr>
      <tr><td>Flèche verticale à 270 N</td><td class="n">23 mm</td><td class="n"><b>23,4 mm</b></td><td class="n">22,3 mm</td><td class="n">16,7 mm</td></tr>
      <tr><td>Mise en butée</td><td class="n">≈ 300 N</td><td class="n">282 N</td><td class="n">≈ 212 N</td><td class="n">≈ 380 N</td></tr>
      <tr><td>σ1 max parois à 1080 N</td><td class="n">≤ 40 MPa</td><td class="n"><b>27,0 MPa</b></td><td class="n">32,5 MPa</td><td class="n">33,0 MPa</td></tr>
      <tr><td>Cisaillement du cœur</td><td class="n">≤ 4 MPa</td><td class="n">2,9 MPa</td><td class="n">–</td><td class="n">2,7 MPa</td></tr></tbody></table></div>
    <div class="fig2">${fig('img/v2-courbe.jpg','Courbes force / lecture machine prévues pour la V2 : coude net à la mise en butée')}<div class="aside"><p>Les deux modèles 3D encadrent le comportement réel : la coque creuse ignore le remplissage (borne souple), le modèle avec cœur compte deux fois les flancs (borne raide). Le modèle 2D, calé sur l'essai, reste la meilleure prédiction : <b>≈ 19 mm lus sous 270 N, butée vers 280 à 300 N, σ1 inférieure à 33 MPa dans tous les cas</b>.</p><p>J'ai réalisé la simulation de la V2 dans <b>Abaqus</b> ; ses résultats sont cohérents avec ces calculs. <span class="todo">[Chiffres, mise en données et captures Abaqus à compléter]</span></p></div></div>
  </section>
  <section id="s-bilan">${H('bilan')}
    <p>La V2 est imprimée ; il reste à la confronter au banc. Le graphique ci-dessous pose le rendez-vous : la courbe mesurée de la V1, la prédiction de la V2 par le modèle recalé, et la place où viendra s'inscrire la mesure.</p>
    <div class="rdv" id="rdv"></div>
    <div class="req-scroll"><table class="stack"><thead><tr><th>Critère</th><th>V1 (essai)</th><th>V2 (calcul)</th><th>V2 (essai)</th></tr></thead><tbody>
      <tr><td data-l="Critère"><b>Flèche 23 mm sous 270 N</b></td><td data-l="V1 (essai)"><span class="ko">≈ 32 mm, trop souple</span></td><td data-l="V2 (calcul)"><span class="ok">23,4 mm</span></td><td data-l="V2 (essai)" class="wait">semaine du 7 déc.</td></tr>
      <tr><td data-l="Critère"><b>Tenue à 1080 N</b></td><td data-l="V1 (essai)"><span class="ko">rupture à 316 N</span></td><td data-l="V2 (calcul)"><span class="ok">σ1 27 MPa ≤ 40</span></td><td data-l="V2 (essai)" class="wait">semaine du 7 déc.</td></tr>
      <tr><td data-l="Critère"><b>Cinématique de marche</b></td><td data-l="V1 (essai)"><span class="ok">−6° à +9°, 83 % restitués</span></td><td data-l="V2 (calcul)">déroulé continu par conception</td><td data-l="V2 (essai)" class="wait">à confirmer</td></tr>
      <tr><td data-l="Critère"><b>Interface 4 × M5, monobloc FDM</b></td><td data-l="V1 (essai)"><span class="ok">respecté</span></td><td data-l="V2 (calcul)"><span class="ok">respecté</span></td><td data-l="V2 (essai)"><span class="ok">pièce imprimée</span></td></tr>
      <tr><td data-l="Critère"><b>Durabilité 6 mois</b></td><td data-l="V1 (essai)">non traité</td><td data-l="V2 (calcul)">non traité (fatigue)</td><td data-l="V2 (essai)">–</td></tr>
    </tbody></table></div>
  </section>
  <section id="s-limites">${H('limites')}
    <ul class="lst"><li><b>Fatigue non traitée</b> : la contrainte revient à chaque pas (≈ 35 MPa en simulation de marche), alors que la durée de vie visée est de 6 mois.</li><li><b>Modules non mesurés</b> : le couple parois / cœur est calé sur un seul essai ; des éprouvettes de flexion 3 points imprimées comme le pied permettraient de le confirmer.</li><li><b>Un seul essai</b> par version, sans coefficient de sécurité, et un matériau imprimé anisotrope.</li><li><b>Environnement</b> : le sable peut remplir la fente et le jeu de la butée ; l'insertion dans une chaussure n'a pas été vérifiée.</li><li><b>Pistes d'amélioration</b> : empreintes hexagonales pour bloquer les écrous M5, congé arrière réduit à R ≤ 13 pour que la plaque porte entièrement sur l'adaptateur.</li></ul>
  </section>
  <section id="s-retenir" style="border:0">${H('retenir')}
    <p>Ce projet m'a appris qu'une pièce imprimée ne se calcule pas comme une pièce pleine, et que l'essai est ce qui rend un modèle crédible : la V1 a cassé au bon endroit, mais à un tiers de la charge prévue, et c'est en recalant le calcul sur cet essai que la V2 a pu être conçue.</p>
    <div class="chips">${["Analyse fonctionnelle","RdM des poutres courbes","Choix matériau (Granta EduPack)","CAO 3DEXPERIENCE CATIA","Éléments finis (CATIA, Abaqus)","Métrologie MMT (Quartis)","Analyse de marche (MATLAB)","Essais mécaniques (Instron)","Impression 3D FDM","Travail en binôme"].map(t=>`<span>${t}</span>`).join('')}</div>
  </section>`;
}
/* ---------- animations du rapport pied ---------- */
const PROF={"v1":[[24.6,37.2],[26.7,33.7],[32.2,27.6],[38.7,22.7],[46.0,19.0],[53.9,16.8],[62.0,16.0],[193.2,16.0],[195.0,16.1],[196.7,16.6],[214.9,23.2],[220.0,9.1],[196.7,0.6],[195.0,0.1],[193.2,-0.0],[26.3,-0.0],[25.0,0.1],[23.7,0.3],[0.0,6.7],[2.5,16.0],[18.3,16.0],[12.0,23.4],[6.9,31.6],[3.1,40.6],[0.8,50.1],[0.0,59.8],[0.7,69.5],[3.0,78.9],[6.6,87.9],[11.7,96.2],[18.0,103.7],[21.6,106.8],[25.3,110.0],[80.0,110.0],[80.0,93.0],[32.9,93.0],[27.3,87.0],[22.9,80.2],[21.4,76.4],[19.8,72.6],[18.2,64.6],[18.1,56.4],[19.6,48.3],[22.5,40.7]],"v2":[[0.0,60.0],[0.1,64.3],[0.6,68.6],[1.1,71.8],[1.8,75.0],[3.0,79.1],[3.7,81.2],[5.3,85.2],[6.2,87.1],[7.8,90.0],[9.4,92.8],[11.8,96.4],[14.4,99.8],[17.3,103.0],[19.3,104.9],[21.6,106.8],[23.1,107.7],[25.8,108.9],[28.1,109.6],[30.4,110.0],[32.2,110.2],[88.0,110.2],[88.9,110.1],[90.6,109.8],[92.2,109.2],[93.0,108.8],[94.4,107.8],[95.4,106.9],[96.2,105.9],[97.1,104.4],[97.4,103.6],[97.8,101.9],[98.0,100.2],[98.0,64.1],[98.0,63.6],[97.7,62.6],[97.3,61.9],[96.8,61.3],[96.0,60.6],[95.0,60.2],[94.5,60.1],[87.7,60.1],[87.0,60.2],[86.0,60.6],[85.2,61.3],[84.5,62.1],[84.1,63.1],[84.0,64.1],[84.0,87.7],[83.7,89.0],[83.1,90.2],[82.0,91.5],[81.1,92.1],[80.5,92.4],[79.2,92.9],[77.9,93.0],[32.6,93.0],[31.2,92.9],[29.5,92.3],[28.0,91.5],[26.8,90.4],[25.4,88.4],[21.3,81.4],[19.5,77.7],[18.0,73.7],[17.4,71.3],[17.0,69.4],[16.9,66.7],[17.0,64.6],[17.6,62.0],[18.4,59.2],[20.1,54.8],[21.8,51.4],[23.2,49.3],[24.4,47.9],[25.4,47.2],[26.4,46.7],[28.3,46.1],[29.6,46.0],[38.3,46.0],[42.5,46.3],[44.6,46.6],[57.8,48.6],[64.2,49.4],[70.4,50.0],[76.9,50.5],[85.8,50.9],[96.2,51.0],[105.0,50.8],[114.0,50.2],[123.2,49.1],[134.3,47.2],[141.6,45.8],[148.6,44.0],[154.1,42.2],[159.6,40.1],[164.2,38.1],[176.3,32.5],[180.7,30.7],[185.7,29.0],[190.1,27.9],[193.8,27.3],[197.1,27.0],[200.3,26.9],[203.6,27.1],[207.9,27.4],[211.7,28.0],[215.8,28.8],[220.0,29.8],[220.0,11.9],[214.5,9.3],[208.0,6.7],[203.8,5.3],[200.0,4.1],[196.2,3.1],[191.0,2.0],[188.1,1.5],[182.4,0.7],[176.6,0.2],[173.5,0.0],[168.4,-0.0],[162.8,0.2],[158.2,0.7],[140.7,2.7],[132.7,3.5],[126.9,3.9],[112.8,4.7],[101.8,5.0],[92.5,5.0],[83.3,4.8],[75.8,4.5],[67.2,4.0],[59.4,3.4],[47.6,2.2],[34.2,0.4],[30.7,0.1],[27.8,0.0],[24.2,0.2],[21.0,0.6],[17.7,1.3],[16.0,1.8],[13.0,2.9],[11.6,3.5],[8.9,4.8],[6.2,6.5],[4.7,7.5],[2.3,9.3],[0.9,10.6],[0.6,11.0],[0.2,11.8],[0.0,12.6],[0.0,13.2],[0.0,21.1],[0.3,21.7],[0.6,21.9],[0.9,22.1],[1.5,21.9],[5.1,19.3],[7.6,17.7],[9.9,16.5],[12.9,15.2],[15.8,14.2],[18.9,13.4],[21.5,13.0],[25.1,12.7],[29.4,12.8],[33.1,13.2],[36.8,13.8],[46.7,15.6],[51.0,16.3],[60.5,17.6],[72.4,19.1],[81.8,21.0],[84.4,21.5],[86.7,21.7],[89.5,21.9],[99.7,21.9],[101.9,21.8],[104.9,21.6],[107.4,21.2],[113.5,19.9],[117.0,19.2],[129.7,18.2],[134.3,17.7],[145.4,16.3],[160.3,13.9],[165.8,13.3],[171.4,13.0],[178.8,13.1],[184.0,13.4],[188.5,13.9],[192.5,14.5],[192.9,14.5],[193.6,14.3],[195.0,13.5],[195.9,13.3],[196.4,13.4],[196.8,13.4],[197.7,13.8],[198.4,14.5],[198.8,15.3],[198.9,15.8],[199.0,16.5],[198.9,17.2],[198.5,18.1],[197.8,18.7],[197.0,19.2],[196.0,19.3],[195.6,19.3],[194.7,19.0],[194.1,18.6],[193.0,17.5],[192.6,17.3],[191.8,17.1],[186.3,16.7],[182.2,16.4],[175.9,16.4],[171.3,16.6],[166.2,17.0],[162.1,17.5],[142.0,20.7],[136.4,21.5],[130.5,22.2],[124.5,22.7],[119.9,23.0],[106.8,23.3],[97.2,23.4],[87.2,23.3],[77.8,23.1],[62.8,22.4],[50.1,21.5],[33.3,19.5],[29.6,19.2],[27.1,19.2],[24.9,19.3],[22.1,19.6],[19.8,20.0],[17.1,20.6],[14.0,21.6],[10.9,22.9],[8.9,24.0],[5.9,25.8],[2.7,28.1],[1.4,29.4],[0.7,30.6],[0.1,32.2],[-0.0,33.6]],"v1a":[[24.6,37.2],[26.7,33.7],[32.2,27.6],[38.7,22.7],[46.0,19.0],[53.9,16.8],[62.0,16.0],[120,16],[190,12.6],[193.8,12.9],[194.6,13.0],[195.5,13.1],[196.3,13.3],[197.1,13.5],[198.0,13.8],[198.9,14.1],[199.8,14.4],[200.7,14.8],[212.2,19.6],[212.8,19.8],[213.3,19.9],[213.8,19.9],[214.2,19.8],[214.6,19.6],[215.0,19.3],[215.3,18.9],[215.6,18.3],[218.9,11.4],[219.1,10.8],[219.2,10.3],[219.2,9.9],[219.1,9.4],[218.9,9.1],[218.6,8.8],[218.2,8.5],[217.7,8.2],[196.7,0.6],[195.0,0.1],[193.2,-0.0],[26.3,-0.0],[25.0,0.1],[23.7,0.3],[2.9,5.9],[2.2,6.1],[1.7,6.4],[1.2,6.8],[0.9,7.2],[0.7,7.7],[0.6,8.3],[0.6,8.9],[0.8,9.6],[1.7,13.1],[1.9,13.8],[2.1,14.4],[2.4,14.9],[2.7,15.3],[2.9,15.6],[3.2,15.8],[3.6,16.0],[3.9,16.0],[5.6,16.0],[7.3,16.1],[8.8,16.2],[10.1,16.5],[11.1,16.9],[11.9,17.5],[12.6,18.1],[13.0,18.9],[13.1,19.7],[13.1,20.7],[12.8,21.8],[12.3,23.0],[11.6,24.4],[10.7,25.8],[9.6,27.4],[6.9,31.6],[3.1,40.6],[0.8,50.1],[0.0,59.8],[0.7,69.5],[3.0,78.9],[6.6,87.9],[11.7,96.2],[18.0,103.7],[21.6,106.8],[25.3,110.0],[77.0,110.0],[77.7,110.0],[78.3,109.8],[78.8,109.6],[79.2,109.2],[79.6,108.8],[79.8,108.3],[80.0,107.7],[80.0,107.0],[80.0,96.0],[80.0,95.3],[79.8,94.7],[79.6,94.2],[79.2,93.8],[78.8,93.4],[78.3,93.2],[77.7,93.0],[77.0,93.0],[35.9,93.0],[35.2,93.0],[34.5,92.9],[33.8,92.7],[33.1,92.5],[32.5,92.1],[31.9,91.8],[31.4,91.3],[30.9,90.8],[29.8,89.7],[29.2,89.0],[28.6,88.3],[28.0,87.6],[27.4,86.9],[26.9,86.2],[26.3,85.4],[25.8,84.7],[25.3,83.9],[22.9,80.2],[21.4,76.4],[19.8,72.6],[18.2,64.6],[18.1,56.4],[19.6,48.3],[22.5,40.7]]};
const pth=(pts,f=p=>p)=>pts.map((p,i)=>{const q=f(p);return `${i?'L':'M'}${q[0].toFixed(1)},${(118-q[1]).toFixed(1)}`}).join('')+'Z';
const RM=matchMedia('(prefers-reduced-motion: reduce)');
function heroDraw(){
  const el=$('#herodraw');if(!el)return;
  el.innerHTML=`<svg viewBox="-6 -4 234 128" aria-hidden="true"><defs><pattern id="hg" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="rgba(255,255,255,.12)" stroke-width=".4"/></pattern></defs>
   <rect x="-6" y="-4" width="234" height="128" fill="url(#hg)"/>
   <path class="hd-fill" d="${pth(PROF.v2)}" fill="rgba(255,163,0,.16)"/>
   <path class="hd-line" d="${pth(PROF.v2)}" pathLength="1" fill="none" stroke="#FFA300" stroke-width="1.1" stroke-linejoin="round"/>
   <g class="hd-dim" fill="#fff" font-size="5.5" text-anchor="middle"><path d="M0 124H220" stroke="#fff" stroke-width=".4"/><path d="M0 121v6M220 121v6" stroke="#fff" stroke-width=".4"/><text x="110" y="122">220 mm</text></g></svg>`;
}
function countUp(){
  document.querySelectorAll('.kpi b').forEach((b,i)=>{const t=b.textContent,m=t.match(/[\d,]+/);if(!m||RM.matches)return;
    const end=parseFloat(m[0].replace(',','.')),dec=m[0].includes(',')?1:0,t0=performance.now()+i*120;
    const step=now=>{const k=Math.min(1,Math.max(0,(now-t0)/1100)),e=1-(1-k)**3;b.textContent=t.replace(m[0],(end*e).toFixed(dec).replace('.',','));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)});
}
/* animations immersives : contexte, cahier des charges, RdM, section imprimée, bandeaux */
function onView(el,cb,th=.35){if(!el)return;if(RM.matches||!('IntersectionObserver' in window)){cb();return}const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();cb()}},{threshold:th});io.observe(el)}
function ctxIllu(){
  const el=$('#ctxill');if(!el)return;
  const S=[[.6,"aujourd'hui"],[.78,"6 à 12 mois plus tard"],[.96,"puis encore 6 à 12 mois"]];
  let y=4,g='';
  S.forEach(([k,t],i)=>{const top=y+10,bot=top+110*k,off=bot-118;
    g+=`<g class="ci ci${i}"><text class="evo-t ${i==2?'acc':'mute'}" x="0" y="${top-3}">${t}</text><g transform="translate(0 ${off.toFixed(1)})">
      <defs><clipPath id="cpr${i}"><rect class="ci-r" x="-2" y="${118-110*k-2}" width="${220*k+4}" height="${110*k+4}" style="--h:${110*k+4}px"/></clipPath></defs>
      <path d="${pth(PROF.v2,p=>[p[0]*k,p[1]*k])}" class="ci-f" clip-path="url(#cpr${i})"/><path d="${pth(PROF.v2,p=>[p[0]*k,p[1]*k])}" pathLength="1" class="ci-l"/></g></g>`;
    y=bot+12});
  el.innerHTML=`<svg viewBox="-4 -4 222 ${y+2}" aria-label="Trois pieds de tailles croissantes : un nouveau pied imprimé à chaque étape de la croissance">
   <defs><pattern id="lay" width="6" height="1.4" patternUnits="userSpaceOnUse"><rect width="6" height="1.4" fill="color-mix(in srgb,var(--acc) 12%,transparent)"/><path d="M0 1.2H6" stroke="var(--acc-t)" stroke-width=".3" opacity=".55"/></pattern></defs>${g}</svg>`;
  onView(el,()=>el.classList.add('go'));
}
function cdcVid(){
  const el=$('#cdcv');if(!el)return;const v=el.querySelector('video'),ks=[...el.querySelectorAll('[data-t]')];
  const upd=()=>{const t=v.currentTime;ks.forEach(k=>k.classList.toggle('on',t>=+k.dataset.t-.05))};
  v.addEventListener('timeupdate',upd);v.addEventListener('seeked',upd);
  ks.forEach(k=>k.onclick=()=>{v.currentTime=+k.dataset.t+.4;v.play().catch(()=>{})});
  if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>{es[0].isIntersecting&&!RM.matches?v.play().catch(()=>{}):v.pause()},{threshold:.4});io.observe(v)}
  upd();
}
function rdm(){
  const el=$('#rdm');if(!el)return;
  const C=[55,110],E=20.7,th=23/165;
  const pts=[];for(let k=0;k<=40;k++){const f=k/40*Math.PI;pts.push([55-55*Math.sin(f),55+55*Math.cos(f),.81*k/40])}
  for(let k=1;k<=22;k++){const x=55+165*k/22;pts.push([x,0,.81+.19*k/22])}
  const def=(t)=>pts.map(([y,z,w])=>{const a=th*w*t,dy=y-C[0],dz=z-C[1];return [C[0]+dy*Math.cos(a)-dz*Math.sin(a),C[1]+dy*Math.sin(a)+dz*Math.cos(a)]});
  const pl=a=>a.map((p,i)=>`${i?'L':'M'}${p[0].toFixed(1)},${(118-p[1]).toFixed(1)}`).join('');
  const s20=Math.sin(20*Math.PI/180),c20=Math.cos(20*Math.PI/180);
  el.innerHTML=`<svg viewBox="-16 -16 274 166" aria-label="Poutre courbe encastrée chargée à la pointe : déformée animée">
   <defs><pattern id="hat" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V4" stroke="var(--mute)" stroke-width=".8"/></pattern>
   <marker id="ar2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ko)"/></marker></defs>
   <rect x="38" y="-6" width="40" height="8" fill="url(#hat)" stroke="var(--mute)" stroke-width=".6"/><text class="evo-t mute" x="82" y="0">encastrement (cheville)</text>
   <path d="${pl(pts)}" class="rb-0" stroke-width="${E}"/><path d="${pl(pts)}" class="rb-c"/>
   <path id="rb-d" class="rb-d" stroke-width="${E}"/>
   <line id="rb-f" stroke="var(--ko)" stroke-width="1.8" marker-end="url(#ar2)"/>
   <text class="evo-t" x="62" y="${118-58}">R 55</text><path d="M55 ${118-55}L16 ${118-80}" class="evo-dim"/>
   <path d="M55 132H220" class="evo-dim"/><path d="M55 129v6M220 129v6" class="evo-dim"/><text class="evo-t mute" x="137" y="139" text-anchor="middle">partie droite 165 mm</text>
   <text class="evo-t" x="62" y="${118-46}">e = 20,7 mm</text>
   <g class="rb-ro"><text class="evo-t" x="236" y="${118-96}" text-anchor="end">effort à la pointe</text><text class="evo-t acc rb-big" id="rb-n" x="236" y="${118-84}" text-anchor="end">0 N</text>
   <text class="evo-t" x="236" y="${118-70}" text-anchor="end">flèche en bout de pied</text><text class="evo-t acc rb-big" id="rb-m" x="236" y="${118-58}" text-anchor="end">0,0 mm</text>
   <text class="evo-t mute" x="236" y="${118-46}" text-anchor="end">dont 81 % dans l'arc</text></g></svg>`;
  const d=el.querySelector('#rb-d'),fl=el.querySelector('#rb-f'),n=el.querySelector('#rb-n'),m=el.querySelector('#rb-m');
  const set=t=>{const P=def(t);d.setAttribute('d',pl(P));const tip=P[P.length-1],len=10+28*t;
    fl.setAttribute('x1',tip[0]+s20*len);fl.setAttribute('y1',118-(tip[1]-c20*len));fl.setAttribute('x2',tip[0]);fl.setAttribute('y2',118-tip[1]);
    n.textContent=Math.round(270*t)+' N';m.textContent=(23*t).toFixed(1).replace('.',',')+' mm'};
  set(RM.matches?1:0);
  let raf;const run=()=>{cancelAnimationFrame(raf);const t0=performance.now();const st=now=>{const k=Math.min(1,(now-t0)/2200),e=k<.5?2*k*k:1-(-2*k+2)**2/2;set(e);if(k<1)raf=requestAnimationFrame(st)};raf=requestAnimationFrame(st)};
  onView(el,run,.5);el.onclick=run;
}
function section(){
  const el=$('#sect');if(!el)return;
  const W=45,H=18,w=4,k=5;let per='';for(let i=0;i<10;i++){const o=.2+i*.4;per+=`<rect x="${o*k}" y="${o*k}" width="${(W-2*o)*k}" height="${(H-2*o)*k}" rx="${(1.2-i*.1)*k*.4}" pathLength="1" class="sp" style="--d:${i*.12}s"/>`}
  let inf='';for(let x=-H;x<W;x+=4){inf+=`<path d="M${(x)*k} ${(H-w)*k}L${(x+H-2*w)*k} ${w*k}" class="si"/><path d="M${(x)*k} ${w*k}L${(x+H-2*w)*k} ${(H-w)*k}" class="si"/>`}
  el.innerHTML=`<svg viewBox="-6 -26 238 140" aria-label="Section imprimée : parois de 4 mm et cœur en grille à 20 %">
   <defs><clipPath id="core"><rect x="${w*k}" y="${w*k}" width="${(W-2*w)*k}" height="${(H-2*w)*k}"/></clipPath></defs>
   <rect x="0" y="0" width="${W*k}" height="${H*k}" class="sb"/>
   ${per}<g clip-path="url(#core)" class="sgi">${inf}</g>
   <path d="M0 -8H${w*k}M0 -11v6M${w*k} -11v6" class="evo-dim"/><text class="evo-t" x="0" y="-14">paroi 4 mm = 10 périmètres</text>
   <text class="evo-t acc" x="${W*k/2}" y="${H*k/2+2}" text-anchor="middle">cœur : grille 20 %</text>
   <path d="M0 ${H*k+8}H${W*k}" class="evo-dim"/><text class="evo-t mute" x="${W*k/2}" y="${H*k+17}" text-anchor="middle">largeur 45 mm · épaisseur 18 mm</text></svg>`;
  onView(el,()=>el.classList.add('go'),.5);
}
function bands(){document.querySelectorAll('.qband').forEach(b=>onView(b,()=>b.classList.add('go'),.4))}

/* rendez-vous sur banc : prédiction V2 face à l'essai V1, en attendant la mesure */
function rdv(){
  const el=$('#rdv');if(!el)return;
  const v1=ESSAI.e2,meas=ESSAI.v2||null;
  const lect=F=>F<=282?19.26*F/270:20.11+(F-282)/(1080-282)*(25.84-20.11);
  const X=v=>46+v/40*400,Y=v=>230-v/1100*210;
  const pl=a=>a.map((p,i)=>`${i?'L':'M'}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join('');
  const pred=[0,270,282,540,810,1080].map(F=>[lect(F),F]);
  const rup=v1[v1.length-1];
  const steps=[["Essai sur banc de la V2","semaine du 7 déc."],["Soutenance du Bloc 2","10 déc."],["Rapport Abaqus et rapport final","décembre"]];
  el.innerHTML=`<div class="rdv-ch"><svg viewBox="0 0 470 262" aria-label="Courbe force / lecture machine : essai de la V1, prédiction de la V2, mesure de la V2 à venir">
    ${[0,270,540,810,1080].map(v=>`<line x1="46" x2="446" y1="${Y(v)}" y2="${Y(v)}" class="g"/><text x="40" y="${Y(v)+3.5}" text-anchor="end">${v}</text>`).join('')}
    ${[0,10,20,30,40].map(v=>`<text x="${X(v)}" y="248" text-anchor="middle">${v}</text>`).join('')}<text x="446" y="261" text-anchor="end">lecture machine (mm)</text><text x="6" y="12">N</text>
    <rect x="46" y="${Y(380)}" width="400" height="${Y(212)-Y(380)}" class="r-band s1"/><text x="442" y="${Y(212)+14}" text-anchor="end" class="r-bl s1">butée prévue : 212 à 380 N</text>
    <path d="${pl(v1)}" pathLength="1" class="r-v1 s0"/><g class="s0b"><path d="M${X(rup[0])-6} ${Y(rup[1])-6}l12 12m0 -12l-12 12" class="r-x"/><text x="${X(rup[0])}" y="${Y(rup[1])-12}" text-anchor="end" class="r-l1">V1 mesurée : rupture à 316 N</text></g>
    <path d="${pl(pred)}" pathLength="1" class="r-v2 s2"/><text x="${X(27.2)}" y="${Y(1000)}" class="r-l2 s2t">V2 prédite (modèle 2D recalé)</text>
    ${meas?`<path d="${pl(meas)}" pathLength="1" class="r-m s3"/><text x="${X(meas[meas.length-1][0])-6}" y="${Y(meas[meas.length-1][1])-8}" text-anchor="end" class="r-lm s3t">V2 mesurée</text>`
      :`<g class="s3t"><circle cx="${X(lect(270))}" cy="${Y(270)}" r="5" class="r-p"/><circle cx="${X(lect(270))}" cy="${Y(270)}" r="5" class="r-p ring"/><path d="M${X(9)} ${Y(760)}C${X(9)} ${Y(500)} ${X(12)} ${Y(330)} ${X(lect(270))-9} ${Y(282)}" class="r-arw"/>
        <text x="${X(1)}" y="${Y(900)}" class="r-lw">Mesure de la V2</text><text x="${X(1)}" y="${Y(900)+16}" class="r-lw2">ajoutée après l'essai sur banc ;</text><text x="${X(1)}" y="${Y(900)+30}" class="r-lw2">premier point attendu sous 270 N</text></g>`}
   </svg></div>
   <ol class="rdv-st">${steps.map(([a,b],i)=>`<li style="--i:${i}"><b>${a}</b><span>${b}</span></li>`).join('')}</ol>`;
  onView(el,()=>el.classList.add('go'),.35);
}

/* lecteur d'évolution des esquisses */
const EVO=[
 {v:"v1",tag:"Bloc 1",t:"V1 : le profil en C",txt:"La V1 traduit directement la poutre courbe du calcul RdM : un arc R62 / R44 de 18 mm d'épaisseur, une semelle de 16 mm et une plaque de cheville de 17 mm percée de 4 trous M5.",st:[["23 mm","flèche sous 270 N (CATIA, PLA plein)"],["85,6 MPa","Von Mises sous 1080 N"]],hl:[["r",-2,20,34,92,"Arc en C : 81 % de la flèche"]],lb:[[120,-7,"semelle 16 mm"],[30,114,"plaque 17 mm · 4 × M5"]]},
 {v:"v1",tag:"Essai",t:"V1 testée : rupture à 316 N",txt:"Sur banc, la pièce imprimée casse au bas de l'arc, au fond de l'angle rentrant de l'ergot du talon. Le lieu était prévu par le calcul, pas le niveau de charge : le cœur rempli à 20 % transmet mal le cisaillement et la paroi se décolle.",st:[["27,8 mm","lus sous 270 N (≈ 42 % trop souple)"],["316 N","rupture, au lieu de 1080 N"]],crack:1},
 {v:"v1a",tag:"V2-A",t:"Supprimer l'entaille",txt:"Première variante de calcul : même topologie, angle vif de l'ergot supprimé, congés partout et semelle effilée (en pointillés : la V1). La flèche est bonne, mais la contrainte reste à 87 MPa : à raideur constante, aucun profil de cet encombrement ne tient 1080 N.",st:[["22,9 mm","flèche verticale à 270 N"],["87 MPa","σ1 parois à 1080 N, limite 40"]],fix:1},
 {v:"v2",tag:"V2-B → C",t:"Ajouter une butée interne",txt:"Un poteau sous la plaque vient en contact vers 300 N : le pied reste souple jusqu'au poids de l'enfant, puis l'effort passe en compression vers l'adaptateur. Placé sous la cheville (V2-B), il bloquait le passage des écrous M5 ; il a été avancé devant eux.",st:[["≈ 9 mm","jeu de butée à vide"],["35 MPa","σ1 de la V2-B avec butée"]],hl:[["p",82,56,18,40,"Poteau de butée"]],gap:1},
 {v:"v2",tag:"V2-D",t:"Lame plantaire et dessous en bascule",txt:"Nouvelles exigences : écrous accessibles, déroulé fluide, talon qui amortit. Une lame plantaire, séparée de la semelle par une fente et ancrée à l'avant, porte l'appui de voûte. Le dessous enchaîne talon R40, voûte de 5 mm et avant-pied R111.",st:[["23,0 mm","flèche verticale à 270 N"],["≈ 40 MPa","σ1, pile à la limite"]],hl:[["l",-2,-2,226,24,"Lame plantaire"]],lb:[[28,-7,"talon R40"],[96,-7,"voûte 5 mm"],[170,-7,"avant-pied R111"]],fente:1},
 {v:"v2",tag:"V2-F → H",t:"Un arc à contrainte uniforme",txt:"Le haut de l'arc concentrait la contrainte. Un grand congé (R23 au lieu de R8, V2-F), puis une épaisseur d'arc variable le long du dos (V2-H) répartissent l'effort comme une poutre d'égale résistance.",st:[["31,1 → 27,7 MPa","σ1 de la V2-F à la V2-H"],["23,2 mm","flèche verticale de la V2-H"]],hl:[["r",-2,28,30,82,"Arc à épaisseur variable"]],lb:[[38,40,"≈ 24 mm en bas"],[40,84,"≈ 16 mm au milieu"],[44,100,"≈ 14 mm sous la plaque"]]},
 {v:"v2",tag:"V2 finale",t:"La V2 imprimée",txt:"La V2-H redessinée dans 3DEXPERIENCE, avec deux retouches : congé R10 au coin avant du crochet et congé R ≈ 20 au raccord dos / dessus. C'est la pièce imprimée qui passe sur banc la semaine du 7 décembre.",st:[["23,4 mm","flèche verticale prévue à 270 N"],["27 MPa","σ1 prévu à 1080 N"],["282 N","mise en butée prévue"]],ov:1}
];
function evo(){
  const el=$('#evo');if(!el)return;let i=0,timer=null,lastV=null;
  el.innerHTML=`<div class="evo-top"><div class="evo-steps" role="tablist">${EVO.map((s,k)=>`<button role="tab" data-k="${k}"><b>${s.tag}</b></button>`).join('')}</div>
   <div class="evo-ctl"><button class="evo-b" data-d="-1" aria-label="Étape précédente">‹</button><button class="evo-b play" aria-label="Lecture automatique">▶</button><button class="evo-b" data-d="1" aria-label="Étape suivante">›</button></div></div>
   <div class="evo-main"><div class="evo-fig"><svg viewBox="-12 -16 250 150" id="evo-svg"></svg><label class="evo-ov"><input type="checkbox" id="evo-ov"> Superposer la V1</label></div>
   <div class="evo-txt" aria-live="polite"></div></div><div class="evo-prog"><i></i></div>`;
  const svg=el.querySelector('#evo-svg'),tx=el.querySelector('.evo-txt'),ov=el.querySelector('#evo-ov');
  const draw=()=>{const s=EVO[i],P=PROF[s.v],morph=lastV&&lastV!==s.v;lastV=s.v;
    const hl=(s.hl||[]).map(([id,x,y,w,h,t])=>`<rect class="evo-hl" x="${x}" y="${118-y-h}" width="${w}" height="${h}" clip-path="url(#cp-${s.v})"/>`).join('');
    const hlt=(s.hl||[]).map(([id,x,y,w,h,t])=>`<text class="evo-t acc" x="${id=='l'?150:id=='p'?118:x+w+6}" y="${id=='l'?118-12:id=='p'?118-74:118-y-h/2}">${t}</text>${id=='p'?`<path d="M116 ${118-75}H101" class="evo-ld"/>`:''}${id=='r'?`<path d="M${x+w+5} ${118-y-h/2-1.5}H${x+w-2}" class="evo-ld"/>`:''}`).join('');
    const lb=(s.lb||[]).map(([x,y,t])=>`<text class="evo-t" x="${x}" y="${118-y}" text-anchor="${y<0?'middle':'start'}">${t}</text>`).join('');
    const crack=s.crack?`<g class="evo-crack"><circle cx="17" cy="${118-17}" r="9"/><circle cx="17" cy="${118-17}" r="9" class="ring"/><path d="M17 ${118-17} L22 ${118-24} L20 ${118-30} L26 ${118-36}"/><text class="evo-t red" x="34" y="${118-28}">Rupture : fond de l'angle rentrant</text></g>`:'';
    const fix=s.fix?`<g class="evo-fix">
       <circle class="mk" cx="14" cy="${118-19}" r="7"/><circle class="mk" cx="84" cy="${118-101}" r="6"/><circle class="mk" cx="35" cy="${118-91}" r="5"/><circle class="mk" cx="216" cy="${118-16}" r="6"/>
       <path class="mkz" d="M120 ${118-17.5}L197 ${118-14.5}"/><text class="evo-t grn" x="150" y="${118-23}" text-anchor="middle">semelle effilée</text>
       <text class="evo-t grn" x="88" y="${118-112}">congés</text>
       <path class="evo-ld" d="M20 ${118-23}L104 ${118-52}"/>
       <g clip-path="url(#loupe)"><rect x="98" y="${118-90}" width="64" height="64" fill="var(--bg)"/><g transform="translate(130 ${118-58}) scale(2.4) translate(-12 ${-(118-17)})"><path d="${pth(PROF.v1)}" class="lp-old"/><path d="${pth(PROF.v1a)}" class="lp-new"/></g></g>
       <circle cx="130" cy="${118-58}" r="31" class="lp-ring"/><text class="evo-t mute" x="130" y="${118-93}" text-anchor="middle">talon, × 2,4</text>
       <text class="evo-t red" x="166" y="${118-50}">V1 : angle vif</text><text class="evo-t grn" x="166" y="${118-60}">V2-A : congé</text></g>`:'';
    const gap=s.gap?`<g class="evo-gap"><path d="M90 ${118-60} V${118-51.5}"/><path d="M86 ${118-60}h8M86 ${118-51.5}h8"/><text class="evo-t" x="104" y="${118-54}">jeu ≈ 9 mm, fermé vers 280 N</text></g>`:'';
    const fente=s.fente?`<text class="evo-t" x="150" y="${118-24}">fente</text>`:'';
    tx.innerHTML=`<span class="evo-tag">${s.tag}</span><h4>${s.t}</h4><p>${s.txt}</p><div class="evo-st">${s.st.map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>`;
    svg.innerHTML=`<defs><clipPath id="cp-${s.v}"><path d="${pth(P)}"/></clipPath><pattern id="eg" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="var(--line)" stroke-width=".35"/></pattern></defs>
     <rect x="-12" y="-16" width="250" height="150" fill="url(#eg)"/>
     ${(ov.checked&&s.v=='v2')||s.v=='v1a'?`<path d="${pth(PROF.v1)}" class="evo-ghost"/>`:''}<clipPath id="loupe"><circle cx="130" cy="${118-58}" r="31"/></clipPath>
     <path d="${pth(P)}" class="evo-fill ${morph?'in':''}"/>${hl}
     <path d="${pth(P)}" pathLength="1" class="evo-line ${morph?'draw':''}"/>
     ${crack}${fix}${gap}${fente}${hlt}${lb}
     <path d="M0 126H220" class="evo-dim"/><text class="evo-t mute" x="110" y="132" text-anchor="middle">220 mm</text>`;
    el.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-selected',b.dataset.k==i));
    el.querySelector('.evo-prog i').style.width=((i+1)/EVO.length*100)+'%';ov.parentElement.hidden=s.v!='v2';
  };
  const go=k=>{i=(k+EVO.length)%EVO.length;draw()};
  const stop=()=>{clearInterval(timer);timer=null;el.querySelector('.play').textContent='▶'};
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{stop();go(+b.dataset.k)});
  el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{stop();go(i+ +b.dataset.d)});
  el.querySelector('.play').onclick=e=>{if(timer)return stop();e.target.textContent='❚❚';if(i==EVO.length-1)go(0);timer=setInterval(()=>{if(i==EVO.length-1)return stop();go(i+1)},5200)};
  ov.onchange=()=>{lastV=null;draw();lastV=EVO[i].v};
  el.addEventListener('keydown',e=>{if(e.key=='ArrowRight'){stop();go(i+1)}if(e.key=='ArrowLeft'){stop();go(i-1)}});
  draw();
}
/* simulateur raideur progressive */
function sim(){
  const el=$('#sim');if(!el)return;
  const P=PROF.v2,piv=[35,66],thC=9.3*Math.PI/180;
  const w=([y,z])=>{if(z>=90)return 0;if(y>78&&y<102&&z>55)return 0;if(y<36)return Math.min(1,Math.max(0,(90-z)/55))**1.4;return 1};
  const lect=F=>F<=282?19.26*F/270:20.11+(F-282)/(1080-282)*(25.84-20.11);
  const th=F=>F<=282?thC*F/282:thC*(1+.12*(F-282)/798);
  const v1=ESSAI.e2;const v1at=F=>{if(F>316)return null;for(const p of v1)if(p[1]>=F)return p[0];return null};
  el.innerHTML=`<div class="sim-fig"><svg viewBox="-12 -40 250 175" id="sim-svg" aria-label="Déformée schématique de la V2 sous charge"></svg></div>
   <div class="sim-side"><div class="sim-ro"><div><span>Force à la pointe</span><b id="s-f">0 N</b></div><div><span>Lecture machine (modèle 2D)</span><b id="s-l">0,0 mm</b></div><div><span>Jeu de butée</span><b id="s-g">9,1 mm</b></div></div>
   <svg viewBox="0 0 300 170" id="sim-ch"></svg>
   <div class="sim-ctl"><button class="evo-b play" id="s-play" aria-label="Lancer le chargement">▶</button><input type="range" id="s-r" min="0" max="1080" step="5" value="0" aria-label="Force appliquée"><output id="s-msg"></output></div></div>`;
  const sv=el.querySelector('#sim-svg'),ch=el.querySelector('#sim-ch'),r=el.querySelector('#s-r');
  const X=v=>34+v/40*256,Y=v=>150-v/1100*140;
  const curve=[0,270,282,540,810,1080].map(F=>[lect(F),F]);
  const base=`${[0,270,540,810,1080].map(v=>`<line x1="34" x2="290" y1="${Y(v)}" y2="${Y(v)}" class="g"/><text x="30" y="${Y(v)+3}" text-anchor="end">${v}</text>`).join('')}${[0,10,20,30,40].map(v=>`<text x="${X(v)}" y="164" text-anchor="middle">${v}</text>`).join('')}
    <path d="${v1.map((p,i)=>`${i?'L':'M'}${X(p[0])},${Y(p[1])}`).join('')}" class="c1"/><path d="${curve.map((p,i)=>`${i?'L':'M'}${X(p[0])},${Y(p[1])}`).join('')}" class="c2"/>
    <text x="${X(27)}" y="${Y(1000)}" class="lb2">V2 (modèle)</text><text x="${X(24)}" y="${Y(120)}" class="lb1">V1 (essai)</text><text x="290" y="152" text-anchor="end">mm</text><text x="4" y="12">N</text>`;
  const upd=F=>{const t=th(F),c=Math.cos,s=Math.sin;
    const def=p=>{const a=w(p)*t,dy=p[0]-piv[0],dz=p[1]-piv[1];return [piv[0]+dy*c(a)-dz*s(a),piv[1]+dy*s(a)+dz*c(a)]};
    const tip=def([208,6.7]),g=Math.max(0,9.1*(1-F/282)),L=lect(F),v=v1at(F);
    const ax=-Math.sin(20*Math.PI/180),az=Math.cos(20*Math.PI/180),len=10+F/1080*34;
    sv.innerHTML=`<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--acc-t)"/></marker></defs>
     <rect x="20" y="${118-118}" width="70" height="6" class="clamp"/><text x="55" y="-4" text-anchor="middle" class="evo-t mute">encastrement (adaptateur)</text>
     <path d="${pth(P)}" class="evo-ghost"/><path d="${pth(P,def)}" class="sim-body ${F>=282?'hard':''}"/>
     <line x1="${tip[0]-ax*len*1.2}" y1="${118-(tip[1]-az*len)}" x2="${tip[0]}" y2="${118-tip[1]}" stroke="var(--acc-t)" stroke-width="2" marker-end="url(#ar)"/>
     ${F>=282?`<circle cx="91" cy="${118-56}" r="6" class="ping"/>`:''}`;
    ch.innerHTML=base+`<circle cx="${X(L)}" cy="${Y(F)}" r="5" class="d2"/>${v!=null?`<circle cx="${X(v)}" cy="${Y(F)}" r="4.5" class="d1"/>`:`<text x="${X(39.5)}" y="${Y(400)}" text-anchor="end" class="lb1">✕ V1 rompue (316 N)</text>`}`;
    $('#s-f').textContent=F+' N';$('#s-l').textContent=L.toFixed(1).replace('.',',')+' mm';$('#s-g').textContent=g?g.toFixed(1).replace('.',',')+' mm':'fermé';
    $('#s-msg').textContent=F<270?'Le pied fléchit librement.':F<282?'Poids de l\'enfant : 23 mm de flèche visés.':F<=316?'Butée fermée : la raideur augmente fortement.':'La V1 aurait cassé ; la V2 continue jusqu\'à 1080 N (σ1 calculée 27 MPa).';
  };
  r.oninput=()=>upd(+r.value);
  let raf=null;$('#s-play').onclick=e=>{if(raf){cancelAnimationFrame(raf);raf=null;e.target.textContent='▶';return}e.target.textContent='❚❚';let F=+r.value>=1080?0:+r.value,last=performance.now();
    const st=now=>{F=Math.min(1080,F+(now-last)*.35);last=now;r.value=Math.round(F);upd(Math.round(F));if(F<1080)raf=requestAnimationFrame(st);else{raf=null;e.target.textContent='▶'}};raf=requestAnimationFrame(st)};
  upd(0);
  if(!RM.matches){const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();if(+r.value==0)$('#s-play').click()}},{threshold:.5});io.observe(el)}
}
function chartEssai(){
  const s=$('#chart');if(!s)return;let played=false;
  const draw=()=>{const W=s.clientWidth,H=s.clientHeight,m={l:52,r:18,t:16,b:44},iw=W-m.l-m.r,ih=H-m.t-m.b;
    const X=v=>m.l+v/40*iw,Y=v=>m.t+ih-v/350*ih;
    const path=d=>d.map((p,i)=>`${i?'L':'M'}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join('');
    const gx=[0,10,20,30,40],gy=[0,100,200,300];const pk=ESSAI.e2.reduce((a,b)=>b[1]>a[1]?b:a);
    s.innerHTML=`<svg width="${W}" height="${H}">
     ${gy.map(v=>`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${m.l-8}" y="${Y(v)+4}" text-anchor="end" class="ax">${v}</text>`).join('')}
     ${gx.map(v=>`<text x="${X(v)}" y="${H-m.b+18}" text-anchor="middle" class="ax">${v}</text>`).join('')}
     <text x="${m.l+iw/2}" y="${H-6}" text-anchor="middle" class="ax">Déplacement de la traverse (mm)</text>
     <text x="12" y="${m.t+ih/2}" transform="rotate(-90 12 ${m.t+ih/2})" text-anchor="middle" class="ax">Force (N)</text>
     <line x1="${m.l}" x2="${W-m.r}" y1="${Y(270)}" y2="${Y(270)}" stroke="var(--mute)" stroke-dasharray="4 4"/><text x="${W-m.r}" y="${Y(270)-6}" text-anchor="end" class="ax">270 N, poids de l'enfant</text>
     <path d="${path(ESSAI.e2)}" pathLength="1" class="cv ${played?'':'go'}" fill="none" stroke="var(--acc-t)" stroke-width="2.5"/>
     <path d="${path(ESSAI.e1)}" pathLength="1" class="cv ${played?'':'go'}" fill="none" stroke="var(--or)" stroke-width="2.5"/>
     <g class="late ${played?'':'go'}"><circle cx="${X(pk[0])}" cy="${Y(pk[1])}" r="5" fill="var(--acc-t)"/><text x="${X(pk[0])-8}" y="${Y(pk[1])-10}" text-anchor="end" class="lb">Rupture : ${Math.round(pk[1])} N</text>
     <text x="${X(ESSAI.e1.at(-1)[0])-10}" y="${Y(ESSAI.e1.at(-1)[1])+22}" text-anchor="end" class="lb" style="fill:var(--or-t)">Essai 1 : 27,8 mm à 270 N</text>
     <text x="${X(30)}" y="${Y(150)}" class="lb" style="fill:var(--acc-t)">Essai 2 jusqu'à rupture</text></g>
     <g class="cur" visibility="hidden"><line class="cl" y1="${m.t}" y2="${m.t+ih}" stroke="var(--ink)" stroke-dasharray="2 3"/><circle r="5" fill="var(--bg)" stroke="var(--acc-t)" stroke-width="2.5"/><text class="lb" text-anchor="start"></text></g></svg>`;
    const g=s.querySelector('.cur'),[ln,cc,tt]=[g.children[0],g.children[1],g.children[2]];
    s.onpointermove=e=>{const b=s.getBoundingClientRect(),x=(e.clientX-b.left-m.l)/iw*40;if(x<0||x>40){g.setAttribute('visibility','hidden');return}
      const p=ESSAI.e2.reduce((a,q)=>Math.abs(q[0]-x)<Math.abs(a[0]-x)?q:a);g.setAttribute('visibility','visible');
      ln.setAttribute('x1',X(p[0]));ln.setAttribute('x2',X(p[0]));cc.setAttribute('cx',X(p[0]));cc.setAttribute('cy',Y(p[1]));
      tt.setAttribute('x',X(p[0])+(p[0]>28?-10:10));tt.setAttribute('text-anchor',p[0]>28?'end':'start');tt.setAttribute('y',Y(p[1])+22);tt.textContent=`${p[0].toFixed(1).replace('.',',')} mm · ${Math.round(p[1])} N`};
    s.onpointerleave=()=>g.setAttribute('visibility','hidden');
  };
  const ro=new ResizeObserver(draw);ro.observe(s);
  const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();s.classList.add('play');setTimeout(()=>played=true,2600)}},{threshold:.4});io.observe(s);
}

/* ---------- modèle de rapport pour les projets sans contenu détaillé ---------- */
const TPL_SECS=[["resume",["Résumé","Summary"]],["contexte",["Contexte et cahier des charges","Context and requirements"]],["fil",["Fil rouge du projet","Project timeline"]],["conception",["Démarche et solutions","Approach and solutions"]],["resultats",["Résultats","Results"]],["bilan",["Bilan et perspectives","Review and next steps"]],["documents",["Documents","Documents"]]];
function tplReport(p){
  const H=(k,i)=>`<h2><span>${i}</span>${tx(TPL_SECS[i-1][1])}</h2>`,ph=(fr,en)=>`<p class="ph">${L(fr,en)}</p>`;
  const steps=[[["Analyse du besoin","Needs analysis"],["Recherches, état de l'art, cahier des charges","Research, state of the art, requirements"],1],[["Recherche de solutions","Finding solutions"],["Pistes envisagées et critères de choix","Options considered and selection criteria"],p.av>=40],[["Mise en œuvre","Implementation"],["Dimensionnement, réalisation, mise en service","Sizing, build, commissioning"],p.av>=60],[["Mesures et essais","Measurements and tests"],["Ce qui a été mesuré et comment","What was measured and how"],p.av>=80],[["Validation et restitution","Validation and handover"],["Comparaison aux objectifs, présentation","Comparison with targets, presentation"],p.av>=100]];
  return `<section id="s-resume">${H('resume',1)}${ph("Le projet en cinq lignes : le besoin, ce qui a été fait, le résultat principal chiffré, ce que j'en retiens. C'est le paragraphe qu'un lecteur pressé lit en premier.","The project in five lines: the need, what was done, the main quantified result, what I took from it. It is the paragraph a busy reader reads first.")}</section>
  <section id="s-contexte">${H('contexte',2)}${ph("Qui pose le problème, pourquoi, dans quel cadre (module, client, service). Contraintes de temps, de budget, de matériel.","Who raised the problem, why, and in what setting (course, client, department). Time, budget and equipment constraints.")}
    <div class="req-scroll"><table><thead><tr><th>${L("Exigence","Requirement")}</th><th>${L("Critère","Criterion")}</th><th>${L("Niveau visé","Target")}</th><th>${L("Atteint","Met")}</th></tr></thead><tbody><tr><td class="ph">${L("Fonction principale","Main function")}</td><td class="ph">${L("Grandeur mesurée","Measured quantity")}</td><td class="ph">${L("Valeur cible","Target value")}</td><td class="ph">${L("Oui / non","Yes / no")}</td></tr><tr><td class="ph">${L("Contrainte 1","Constraint 1")}</td><td class="ph">…</td><td class="ph">…</td><td class="ph">…</td></tr></tbody></table></div></section>
  <section id="s-fil">${H('fil',3)}${ph("Les grandes étapes, dans l'ordre, avec ce qui a été décidé à chacune.","The main steps, in order, with what was decided at each one.")}
    <ol class="phases">${steps.map(([a,b,d])=>{const ok=d&&p.st!="avenir";return `<li class="${ok?"done":""}"><div><b>${tx(a)}</b><span>${tx(b)}</span></div><span class="when">${ok?L("fait","done"):""}</span></li>`}).join('')}</ol></section>
  <section id="s-conception">${H('conception',4)}${ph("Choix techniques justifiés, calculs clés, schémas, outils utilisés.","Justified technical choices, key calculations, diagrams, tools used.")}
    ${p.stl?`<div class="cad" id="cad"><div class="load">${L("Chargement de la visionneuse 3D…","Loading the 3D viewer…")}</div></div>`:`<div class="slot">${L("Schéma, plan ou photo de la solution","Diagram, drawing or photo of the solution")}</div>`}</section>
  <section id="s-resultats">${H('resultats',5)}${ph("Mesures, essais, indicateurs : les chiffres obtenus face aux objectifs, avec photos et graphiques.","Measurements, tests, indicators: the figures obtained against the targets, with photos and charts.")}
    <div class="fig2"><div><div class="slot">${L("Photo de la réalisation","Photo of the result")}</div><figcaption>Figure 1</figcaption></div><div><div class="slot">${L("Graphique de résultats","Results chart")}</div><figcaption>Figure 2</figcaption></div></div></section>
  <section id="s-bilan">${H('bilan',6)}${ph("Ce qui a marché, ce qui n'a pas marché et pourquoi, ce que je ferais autrement, les compétences acquises.","What worked, what did not and why, what I would do differently, the skills gained.")}</section>
  <section id="s-documents" style="border:0">${H('documents',7)}<div class="docs"><span class="btn ghost">${L("Rapport (PDF)","Report (PDF)")}</span><span class="btn ghost">${L("Support de présentation","Slides")}</span><span class="btn ghost">${L("Annexes","Appendices")}</span></div></section>`;
}
function body3(p){return `${p.body?`${LANG=='en'?`<p class="note" lang="en">${tx(UI.enOnly)}</p>`:''}<p class="note">Première version du rapport, rédigée à partir des documents du projet au 5 décembre 2026. Les passages entre crochets restent à compléter ; l'essai de la V2 sera ajouté après le 7 décembre.</p>${rapportPied()}`:p.illu?ILLU[p.illu][0](p):`<p class="note">${tx(UI.modele)}</p>${tplReport(p)}`}`}
function projet(p){
  const o=ORG[p.org],sib=P.filter(x=>x.org==p.org),i=sib.indexOf(p),prev=sib[i-1],next=sib[i+1];
  const secs=p.body?SEC_PIED:TPL_SECS.map(([k,n])=>[k,tx(n)]);
  return `<div style="${orgVars(o)}">
  <section class="band p-hero"><div class="wrap ${p.body||p.illu&&p.img?'ph-grid':''}"><div>
    <div class="crumb"><a href="#accueil">${tx(UI.accueil)}</a> › <a href="${orgHref(p.org)}">${o.nom}</a></div>
    <h1>${tx(p.titre)}</h1><p class="lead">${tx(p.res)}</p>
    <dl class="cart"><div><dt>${tx(UI.cadre)}</dt><dd>${o.nom}</dd></div><div><dt>${tx(UI.lieu)}</dt><dd>${tx(p.site||o.lieu)}</dd></div><div><dt>${tx(UI.periode)}</dt><dd>${tx(p.per)}</dd></div><div><dt>${tx(UI.equipe)}</dt><dd>${p.equipe?tx(p.equipe):tx(UI.aRens)}</dd></div><div><dt>${tx(p.outils?UI.outils:UI.encadrant)}</dt><dd>${p.outils||tx(UI.aRens)}</dd></div><div><dt>${tx(UI.avancement)}</dt><dd>${tx(STL[p.st])}${p.st=="encours"?` · ${p.av} %`:""}</dd><div class="bar"><i style="width:${p.av}%"></i></div></div></dl>
  </div>${p.body?'<div class="hero-draw" id="herodraw"></div>':p.illu&&p.img?`<div class="hero-img"><img src="${p.img}" alt=""></div>`:''}</div></section>
  <section class="band">${modeBar(p)}<div class="wrap p-grid" id="pgrid">${pGrid(p)}</div></section></div>`;
}
/* ---------- menu, réglages ---------- */
function paintChrome(){
  document.documentElement.lang=LANG;
  document.querySelectorAll('[data-ui]').forEach(e=>e.textContent=tx(UI[e.dataset.ui]));
  ['ecole','entreprise'].forEach(t=>{$('#ddp-'+t).innerHTML=orgsOf(t).map(k=>{const o=ORG[k];return `<a href="${orgHref(k)}" style="--c:${o.c}" data-org="${k}"><i></i><span><b>${o.nom}</b><small>${tx(o.lieu)}</small></span><em>${o.per}</em></a>`}).join('');
    $('#dd-'+t).innerHTML=tx(UI[t])+' ▾'});
  $('#gear-btn').setAttribute('aria-label',tx(UI.reglages));$('#gear-btn').title=tx(UI.reglages);$('#set').setAttribute('aria-label',tx(UI.reglages));
  $('#burger').setAttribute('aria-label',tx(UI.menu));
  document.querySelectorAll('[data-lg]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lg==LANG));
  document.title=L('Clément Garnier · Portfolio','Clément Garnier · Portfolio');
}
const closeAll=()=>{document.querySelectorAll('.dd-panel').forEach(p=>p.hidden=true);document.querySelectorAll('.dd>button').forEach(b=>b.setAttribute('aria-expanded',false));$('#set').hidden=true;$('#gear-btn').setAttribute('aria-expanded',false)};
document.querySelectorAll('.dd>button').forEach(b=>b.onclick=e=>{e.stopPropagation();const p=b.nextElementSibling,open=p.hidden;closeAll();p.hidden=!open;b.setAttribute('aria-expanded',open)});
$('#gear-btn').onclick=e=>{e.stopPropagation();const open=$('#set').hidden;closeAll();$('#set').hidden=!open;$('#gear-btn').setAttribute('aria-expanded',open)};
document.addEventListener('click',e=>{if(!e.target.closest('.dd,.gear'))closeAll()});
/* thème */
const R=document.documentElement,mqD=matchMedia('(prefers-color-scheme: dark)');
const setTheme=(t,store)=>{R.setAttribute('data-theme',t);document.querySelectorAll('[data-th]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.th==t));if(store)try{localStorage.setItem('theme',t)}catch(e){}};
{let s=null;try{s=localStorage.getItem('theme')}catch(e){}setTheme(s||(mqD.matches?'dark':'light'))}
mqD.addEventListener?.('change',e=>{let s=null;try{s=localStorage.getItem('theme')}catch(_){};if(!s)setTheme(e.matches?'dark':'light')});
document.querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>setTheme(b.dataset.th,true));
/* langue */
document.querySelectorAll('[data-lg]').forEach(b=>b.onclick=()=>{if(b.dataset.lg==LANG)return;LANG=b.dataset.lg;try{localStorage.setItem('lang',LANG)}catch(e){};const y=scrollY;paintChrome();page='';route();scrollTo(0,y)});
$('#burger').onclick=()=>{const m=$('#menu');m.classList.toggle('open');$('#burger').setAttribute('aria-expanded',m.classList.contains('open'))};
paintChrome();

/* ---------- aperçu au survol (1 s) ---------- */
let timer=null,pop=null,lastWheel=0,settle=null,mx=-1,my=-1;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY},{passive:true});
const afterScroll=()=>{clearTimeout(settle);settle=setTimeout(()=>{if(pop||mx<0||!fine.matches)return;const c=document.elementFromPoint(mx,my)?.closest?.('[data-pop]');if(c)openPop(c)},200)};
const closePop=(now)=>{clearTimeout(timer);if(!pop)return;const el=pop;pop=null;if(now===true){el.remove();return}el.classList.remove('on');el.style.transform=el.dataset.t0;el.style.pointerEvents='none';setTimeout(()=>el.remove(),300)};
function openPop(card){
  const p=P.find(x=>x.id==card.dataset.id),o=ORG[p.org],a=(card.querySelector('.th,.art')||card).getBoundingClientRect();
  closePop();const el=document.createElement('div');el.className='pop';pop=el;
  const w=Math.min(Math.max(a.width*1.5,330),innerWidth-16),ah=w*9/16;
  const left=Math.min(Math.max(8,a.left+a.width/2-w/2),innerWidth-w-8),top=Math.max(a.top+a.height/2-ah/2,70);
  el.dataset.t0=`translate(${a.left+a.width/2-(left+w/2)}px,${a.top-top}px) scale(${a.width/w})`;
  el.style.cssText=`width:${w}px;left:${left+scrollX}px;top:${top+scrollY}px;transform:${el.dataset.t0}`;
  el.innerHTML=`<div class="anim" style="--c:${o.c}">${p.video?`<video src="${p.video}" autoplay muted loop playsinline></video>${p.videoNote?`<span class="vnote">${tx(p.videoNote)}</span>`:''}`:motif(p,true)}</div>
   <div class="in">
   <h4>${tx(p.titre)}</h4><div class="line">${st(p)}<span>${tx(p.per)}</span><span>${o.nom}</span></div>
   ${p.st=="encours"?`<div class="bar"><i style="width:${p.av}%"></i></div>`:""}
   <p>${tx(p.res)}</p><div class="tags">${p.tags.map(t=>`<span>${tx(t)}</span>`).join('')}</div><a class="go" href="#projet-${p.id}">${tx(UI.voir)} →</a></div>`;
  el.addEventListener('mouseleave',closePop);
  el.addEventListener('wheel',e=>{const t=card.closest('.track,.fr-scroll');if(t&&Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();t.scrollLeft+=e.deltaX;lastWheel=Date.now();closePop(true)}},{passive:false});el.addEventListener('click',()=>{location.hash='projet-'+p.id});
  document.body.appendChild(el);el.getBoundingClientRect();
  requestAnimationFrame(()=>{el.classList.add('on');el.style.transform='none'});
}
const fine=matchMedia('(hover:hover) and (pointer:fine)');
document.addEventListener('mouseover',e=>{
  if(!fine.matches)return;const c=e.target.closest('[data-pop]');
  if(c&&!(e.relatedTarget&&c.contains(e.relatedTarget))){clearTimeout(timer);timer=setTimeout(()=>{if(Date.now()-lastWheel>350)openPop(c)},100)}
});
document.addEventListener('mouseout',e=>{
  const c=e.target.closest('[data-pop]');if(!c)return;const to=e.relatedTarget;
  if(to&&(c.contains(to)||to.closest?.('.pop')))return;clearTimeout(timer);if(pop)closePop();
});
document.addEventListener('scroll',()=>{lastWheel=Date.now();clearTimeout(timer);if(pop)closePop(true);afterScroll()},{passive:true,capture:true});
document.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&e.target.closest?.('.track,.fr-scroll')){lastWheel=Date.now();clearTimeout(timer);afterScroll()}},{passive:true});

/* ---------- visionneuse 3D ---------- */
const loadScript=src=>new Promise((ok,ko)=>{if(document.querySelector(`script[src="${src}"]`))return ok();const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=ko;document.head.appendChild(s)});
let cadStop=null;
async function cad(acc,files){
  const box=$('#cad');if(!box)return;
  try{await loadScript('lib/three.min.js');await loadScript('lib/OrbitControls.js')}
  catch(e){box.querySelector('.load').textContent='La visionneuse 3D n\'a pas pu se charger.';return}
  if(!document.body.contains(box))return;
  box.innerHTML=`<div class="tools">${files?files.map(([n],i)=>`<button data-v="${i}" class="${i?'':'on'}">${n}</button>`).join(''):''}<button id="c-rot">Pause rotation</button><button id="c-wire">Filaire</button><button id="c-reset">Recentrer</button></div><div class="hint">Glisser pour tourner, molette ou pincer pour zoomer</div>`;
  const T=THREE,ren=new T.WebGLRenderer({antialias:true,alpha:true});ren.setPixelRatio(Math.min(devicePixelRatio,2));box.prepend(ren.domElement);
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,1,.1,100);cam.position.set(4,3,5);
  sc.add(new T.HemisphereLight(0xffffff,0x667788,.9));const dl=new T.DirectionalLight(0xffffff,.8);dl.position.set(5,8,4);sc.add(dl);
  const col=new T.Color(acc),mat=new T.MeshStandardMaterial({color:col,metalness:.15,roughness:.55});const g=new T.Group();
  if(files){
    const parse=b=>{const dv=new DataView(b),n=dv.getUint32(80,true),pos=new Float32Array(n*9);for(let i=0;i<n;i++){const o=84+i*50+12;for(let k=0;k<9;k++)pos[i*9+k]=dv.getFloat32(o+k*4,true)}const ge=new T.BufferGeometry();ge.setAttribute('position',new T.BufferAttribute(pos,3));ge.computeVertexNormals();ge.translate(0,-110,-55);ge.scale(1/45,1/45,1/45);return ge};
    const geos=[];const mesh=new T.Mesh(new T.BufferGeometry(),mat);mesh.rotation.x=-Math.PI/2;g.add(mesh);
    const show=async i=>{if(!geos[i]){const r=await fetch(files[i][1]);const j=await r.json();const bs=atob(j.data),u=new Uint8Array(bs.length);for(let k=0;k<bs.length;k++)u[k]=bs.charCodeAt(k);geos[i]=parse(u.buffer)}mesh.geometry=geos[i];box.querySelectorAll('[data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v==i))};
    box.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>show(+b.dataset.v));
    try{await show(0)}catch(e){box.querySelector('.hint').textContent='Le modèle 3D n\'a pas pu se charger.'}
    sc.add(g);
  }else{
  /* pièce de démonstration : bride percée */
  const sh=new T.Shape();sh.absarc(0,0,2,0,Math.PI*2);
  const hole=(x,y,r)=>{const h=new T.Path();h.absarc(x,y,r,0,Math.PI*2,true);sh.holes.push(h)};
  hole(0,0,.8);for(let k=0;k<6;k++){const a=k*Math.PI/3;hole(Math.cos(a)*1.45,Math.sin(a)*1.45,.18)}
  const flange=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.35,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,curveSegments:48}),mat);
  const hubS=new T.Shape();hubS.absarc(0,0,1.1,0,Math.PI*2);const hp=new T.Path();hp.absarc(0,0,.8,0,Math.PI*2,true);hubS.holes.push(hp);
  const hub=new T.Mesh(new T.ExtrudeGeometry(hubS,{depth:1.4,bevelEnabled:false,curveSegments:48}),mat);hub.position.z=.35;
  g.add(flange,hub);g.rotation.x=-Math.PI/2;g.position.y=-.6;sc.add(g);}
  const ctl=new T.OrbitControls(cam,ren.domElement);ctl.enableDamping=true;ctl.autoRotate=true;ctl.autoRotateSpeed=1.5;
  const size=()=>{const W=box.clientWidth,H=box.clientHeight;ren.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()};
  const cro=new ResizeObserver(size);cro.observe(box);size();
  let run=true;(function loop(){if(!run)return;ctl.update();ren.render(sc,cam);requestAnimationFrame(loop)})();
  $('#c-rot').onclick=e=>{ctl.autoRotate=!ctl.autoRotate;e.target.textContent=ctl.autoRotate?'Pause rotation':'Rotation auto'};
  $('#c-wire').onclick=e=>{mat.wireframe=!mat.wireframe;e.target.textContent=mat.wireframe?'Plein':'Filaire'};
  $('#c-reset').onclick=()=>{cam.position.set(4,3,5);ctl.target.set(0,0,0)};
  cadStop=()=>{run=false;cro.disconnect();ren.dispose()};
}

/* ---------- cas illustratifs (situations et données fictives) ---------- */
const ILLU_NOTE=w=>`${LANG=='en'?`<p class="note" lang="en">${tx(UI.enOnly)}</p>`:''}`;
const IH=(i,t)=>`<h2><span>${i}</span>${t}</h2>`;
const fr1=v=>String(v).replace('.',',');
const IDOC=`<section id="s-documents" style="border:0">${IH(7,"Documents")}<p class="ph">Les documents réels sont confidentiels et ne sont pas publiés. Je peux présenter ce travail de vive voix lors d'un entretien.</p></section>`;
const IPH=l=>`<ol class="phases">${l.map(([a,b])=>`<li class="done"><div><b>${a}</b><span>${b}</span></div></li>`).join('')}</ol>`;
function tipAt(box,tip,html,px,py){tip.hidden=false;tip.innerHTML=html;const r=box.getBoundingClientRect();tip.style.left=Math.min(r.width-170,Math.max(0,px+12))+'px';tip.style.top=Math.max(0,py-54)+'px'}
function goOnView(el){new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){el.classList.add('go');o.disconnect()}},{threshold:.35}).observe(el)}

/* --- 1. qualification d'un stockage de matière liquide --- */
const QP=[
 {n:1,x:90,y:62,t:"Instrumentation des cuves",c:"Sondes de niveau et de température de chaque cuve comparées à une mesure de référence.",ok:0,a:"Une sonde de niveau recalée, puis contrôlée à nouveau."},
 {n:2,x:170,y:30,t:"Accès au sommet des cuves",c:"Garde-corps, échelles et plateformes vérifiés selon l'analyse de risques.",ok:0,a:"Protection complétée, puis vérifiée à nouveau."},
 {n:3,x:330,y:200,t:"Transfert",c:"Débit de la pompe vers chaque atelier, sécurités de la pompe et arrêts d'urgence.",ok:1,a:"Conforme à l'analyse fonctionnelle."},
 {n:4,x:450,y:200,t:"Distribution vers les ateliers",c:"Ouverture des vannes selon les séquences de l'automate et blocage des envois interdits.",ok:1,a:"Conforme : aucun envoi possible vers un atelier non autorisé."},
 {n:5,x:560,y:240,t:"Conception hygiénique",c:"Tuyauteries vidangeables, pas de zone où le produit stagne, nettoyage en place efficace.",ok:0,a:"Une dérivation raccourcie pour supprimer une zone de stagnation."}];
function illuQualif(p){
  const pipe='M90 150 V200 H600 M170 150 V200 M250 150 V200 M450 200 V70 H600 M450 200 V135 H600 M560 200 V240';
  return `${ILLU_NOTE("L'installation, les situations")}
  <section id="s-resume">${IH(1,"Résumé")}
    <p>Un site industriel vient d'installer un nouveau <b>stockage de matière liquide</b> : plusieurs cuves, une pompe de transfert et un jeu de vannes qui alimentent différents ateliers. J'ai rejoint le projet à la <b>mise en route</b>, aux côtés des automaticiens, pour vérifier que chaque fonction de l'installation était conforme avant de la confier définitivement à la production.</p>
    <p>Je m'appuyais sur les documents internes de l'entreprise (analyse fonctionnelle, règles d'hygiène et de sécurité) pour justifier la conformité de chaque fonction, et je suivais les écarts jusqu'à leur correction.</p></section>
  <section id="s-contexte">${IH(2,"Contexte et rôle")}
    <p>L'installation était conçue et montée quand je suis arrivé : mon travail commençait à sa mise en route. Il fallait prouver, fonction par fonction, qu'elle faisait ce qui était prévu.</p>
    <ul class="lst"><li><b>Fonction :</b> stocker le produit dans de bonnes conditions et le livrer aux bons ateliers, au bon moment.</li><li><b>Hygiène :</b> aucune zone où le produit stagne, nettoyage efficace de tout le circuit.</li><li><b>Sécurité :</b> protection des personnes autour des cuves, des pompes et des vannes.</li></ul></section>
  <section id="s-fil">${IH(3,"Démarche")}
    ${IPH([["Prise en main","Lecture des documents internes : analyse fonctionnelle, plans, règles d'hygiène et de sécurité"],["Mise en route","Démarrage de l'installation avec les automaticiens"],["Suivi des fonctions","Observation de chaque fonction au moment où la production l'utilise réellement"],["Justification","Comparaison avec les documents internes pour établir la conformité de chaque fonction"],["Écarts","Signalement, correction avec les automaticiens, puis nouvelle vérification"]])}</section>
  <section id="s-conception">${IH(4,"Les points de contrôle")}
    <p>Chaque repère du schéma correspond à une famille de fonctions suivies. Cliquez dessus pour voir ce qui a été vérifié.</p>
    <div class="qz"><div class="qz-fig"><svg viewBox="0 0 680 270" role="img" aria-label="Schéma simplifié du stockage et de la distribution">
      <path class="qz-p" d="${pipe}"/><path class="qz-flow" d="${pipe}"/>
      ${[90,170,250].map((x,i)=>`<path class="qz-t" d="M${x-28} 52 q28 -18 56 0 v80 q-28 22 -56 0z"/><text class="qz-l" x="${x}" y="100" text-anchor="middle">cuve ${i+1}</text>`).join('')}
      <circle class="qz-m" cx="330" cy="200" r="15"/><path class="qz-l2" d="M323 193 L338 200 L323 207Z"/>
      ${[70,135,200].map((y,i)=>`<rect class="qz-t" x="600" y="${y-18}" width="70" height="36" rx="5"/><text class="qz-l" x="635" y="${y+5}" text-anchor="middle">atelier ${i+1}</text>`).join('')}
      <text class="qz-l" x="330" y="235" text-anchor="middle">pompe</text><text class="qz-l" x="470" y="58" text-anchor="start">vannes</text>
      ${QP.map((q,i)=>`<g class="qz-pt${q.ok?'':' ko'}" data-q="${i}" tabindex="0" role="button" aria-label="Point ${q.n} : ${q.t}"><circle class="hit" cx="${q.x}" cy="${q.y}" r="20"/><circle class="ring" cx="${q.x}" cy="${q.y}" r="13"/><circle class="dot" cx="${q.x}" cy="${q.y}" r="11"/><text x="${q.x}" y="${q.y+4}" text-anchor="middle">${q.n}</text></g>`).join('')}
    </svg><div class="qz-leg"><span><i class="ok"></i>conforme du premier coup</span><span><i class="ko"></i>écart trouvé puis levé</span></div></div>
    <div class="qz-card" id="qz-card" aria-live="polite"></div></div></section>
  <section id="s-resultats">${IH(5,"Résultats")}
    <p>Chaque fonction suivie a été justifiée conforme à partir des documents internes, ou corrigée puis vérifiée à nouveau. L'installation a ainsi pu être utilisée par la production en toute confiance.</p></section>
  <section id="s-bilan">${IH(6,"Bilan")}
    <ul class="lst"><li><b>S'organiser :</b> les fonctions à suivre étaient nombreuses et souvent longues. J'ai appris à planifier mon suivi et à m'adapter au rythme de la production, pour être présent au moment où chaque fonction était réellement utilisée.</li>
    <li><b>Travailler avec les automaticiens :</b> décrire précisément un écart pour qu'il soit corrigé vite.</li>
    <li><b>Compétences :</b> lecture d'une analyse fonctionnelle et de plans, hygiène et sécurité des installations, rigueur dans la justification.</li></ul></section>${IDOC}`;
}
function qualifFx(){
  const card=$('#qz-card');if(!card)return;
  const show=i=>{const q=QP[i];document.querySelectorAll('.qz-pt').forEach(g=>g.classList.toggle('on',g.dataset.q==i));
    card.innerHTML=`<div class="qz-n">Point ${q.n}</div><h4>${q.t}</h4><p>${q.c}</p><p class="qz-st ${q.ok?'ok':'ko'}">${q.ok?'✓ Conforme':'⚠ Écart trouvé, puis levé'}</p><p class="qz-a">${q.a}</p>`};
  document.querySelectorAll('.qz-pt').forEach(g=>{g.onclick=()=>show(+g.dataset.q);g.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();show(+g.dataset.q)}}});show(0);
}

/* --- 2. pertes liquides sur un stockage avant expédition --- */
const PCAT=[["Matière partie au rinçage",41],["Erreurs d'automatisme",27],["Erreurs de réglage",18],["Fonds de cuve",7],["Fuites",4],["Autres",3]];
const PSH=["Rinçages","Automatisme","Réglages","Fonds de cuve","Fuites","Autres"];
function illuPertes(p){
  return `${ILLU_NOTE("L'installation, les situations")}
  <section id="s-resume">${IH(1,"Résumé")}
    <p>Avant d'être envoyée vers le process, une matière liquide passe par un ensemble de cuves de stockage. Une partie se perd en route : surtout de la matière qui reste dans les cuves à la vidange et part au rinçage, mais aussi à cause d'erreurs d'automatisme ou d'erreurs de réglage. J'ai mesuré ces pertes, trouvé celles qui pesaient le plus, puis mis en place avec l'équipe des actions ciblées.</p>
    <div class="kpi"><div><b>−5 %</b><span>de pertes sur le service</span></div><div><b>3 causes</b><span>sur 6 concentraient l'essentiel des pertes</span></div><div><b>0 €</b><span>d'investissement : méthodes et réglages</span></div></div></section>
  <section id="s-contexte">${IH(2,"Contexte et objectifs")}
    <p>Les pertes étaient connues globalement, par un bilan entre ce qui entre dans le stockage et ce qui en sort, mais pas leur origine. L'objectif : comprendre où part la matière et la réduire sans investissement.</p></section>
  <section id="s-fil">${IH(3,"Démarche")}
    ${IPH([["Mesurer","Relevé des pertes par cause pendant plusieurs semaines, avec les opérateurs"],["Analyser","Classement des causes, recherche des origines avec l'équipe"],["Agir","Actions sur les trois premières causes, avec la production et les automaticiens"],["Suivre","Indicateur suivi chaque semaine, actions intégrées aux standards"]])}</section>
  <section id="s-conception">${IH(4,"Où part la matière")}
    <p>Le diagramme de Pareto classe les causes de la plus importante à la moins importante : les barres donnent la part de chaque cause, la ligne le cumul. Survolez les barres pour lire les valeurs.</p>
    <div class="qc" id="pp"><svg viewBox="0 0 640 300" aria-label="Diagramme de Pareto des pertes par cause, données fictives"></svg><div class="qc-tip" hidden></div></div>
    <figcaption>Répartition des pertes par cause (données fictives).</figcaption></section>
  <section id="s-resultats">${IH(5,"Actions et résultats")}
    <ul class="lst"><li><b>Rinçages :</b> la matière n'était pas entièrement enlevée lors de la vidange et partait avec l'eau de rinçage. Vidange améliorée et vérifiée avant chaque rinçage.</li>
    <li><b>Erreurs d'automatisme :</b> chaque incident relevé et analysé, puis les séquences de l'automate corrigées avec les automaticiens.</li>
    <li><b>Erreurs de réglage :</b> réglages de référence écrits et affichés au poste, pour que chaque équipe parte des mêmes valeurs.</li></ul>
    <p>Résultat : <b>5 % de pertes en moins</b> sur le service, avec un gain qui tient dans le temps.</p></section>
  <section id="s-bilan">${IH(6,"Bilan")}
    <ul class="lst"><li><b>Ce que j'en retiens :</b> mesurer avant d'agir, et impliquer les opérateurs dès les relevés : une partie des solutions venait d'eux.</li>
    <li><b>Compétences :</b> amélioration continue, bilan matière, analyse de Pareto, Excel, animation d'un groupe de travail.</li></ul></section>${IDOC}`;
}
function pertesFx(){
  const box=$('#pp');if(!box)return;const svg=box.querySelector('svg'),tip=box.querySelector('.qc-tip');
  const X0=50,X1=630,Y0=200,Y1=20,bw=(X1-X0)/PCAT.length,y=v=>Y0-(Y0-Y1)*v/100;let cum=0;const cp=[],cums=[];
  svg.innerHTML=[0,25,50,75,100].map(v=>`<line class="qc-g" x1="${X0}" x2="${X1}" y1="${y(v)}" y2="${y(v)}"/><text class="qc-ax" x="${X0-8}" y="${y(v)+4}" text-anchor="end">${v} %</text>`).join('')+
    PCAT.map(([n,v],i)=>{cum+=v;cums.push(cum);cp.push([X0+bw*(i+.5),y(cum)]);return `<g class="pp-b" data-i="${i}"><rect class="hit" x="${X0+bw*i}" y="${Y1}" width="${bw}" height="${Y0-Y1}"/><rect class="pp-r${i<3?' top':''}" x="${X0+bw*i+6}" y="${y(v)}" width="${bw-12}" height="${Y0-y(v)}" rx="4" style="--d:${i*.08}s"/><text class="qc-ax" x="${X0+bw*(i+.5)}" y="${y(v)-6}" text-anchor="middle">${v} %</text><foreignObject x="${X0+bw*i}" y="${Y0+6}" width="${bw}" height="80"><div class="pp-lb" xmlns="http://www.w3.org/1999/xhtml"><span class="lg">${n}</span><span class="sh">${PSH[i]}</span></div></foreignObject></g>`}).join('')+
    `<path class="qc-l cum" pathLength="1" d="M${cp.map(p=>p.join(' ')).join(' L')}"/>${cp.map(([a,b])=>`<circle class="pp-c" cx="${a}" cy="${b}" r="4"/>`).join('')}<text class="qc-bl" x="${cp[2][0]-10}" y="${cp[2][1]-12}" text-anchor="end">cumul ${cums[2]} %</text><text class="qc-fict" x="${X1}" y="10" text-anchor="end">données fictives</text>`;
  goOnView(box);
  svg.querySelectorAll('.pp-b').forEach(g=>{g.onpointerenter=()=>{const i=+g.dataset.i,r=svg.getBoundingClientRect();svg.querySelectorAll('.pp-b').forEach(h=>h.classList.toggle('dim',h!==g));
    tipAt(box,tip,`<b>${PCAT[i][1]} % des pertes</b><span>${PCAT[i][0]} · cumul ${cums[i]} %</span>`,(X0+bw*(i+.5))*r.width/640,y(PCAT[i][1])*r.height/300)};});
  svg.onpointerleave=()=>{tip.hidden=true;svg.querySelectorAll('.pp-b').forEach(h=>h.classList.remove('dim'))};
}

/* --- 3. stage : contrôle des mesures de température, analyses de laboratoire --- */
const MINS=[
 {n:"Chambre froide de stockage",u:"°C",emt:0.5,pts:[["2 °C",0.2],["4 °C",0.1],["6 °C",0.3]],ko:0,res:"Conforme sur toute la plage de conservation des yaourts."},
 {n:"Réfrigérateur d'échantillons",u:"°C",emt:0.5,pts:[["2 °C",0.3],["4 °C",0.6],["6 °C",0.9]],ko:1,res:"Le thermomètre affiche une température trop haute : il est remplacé, puis le nouveau est vérifié conforme."},
 {n:"Enregistreur de quai d'expédition",u:"°C",emt:1,pts:[["2 °C",-0.3],["4 °C",-0.2],["6 °C",0.1]],ko:0,res:"Conforme : les enregistrements de température des expéditions sont fiables."}];
function illuMetro(p){
  return `${ILLU_NOTE("Les équipements, les situations")}
  <section id="s-resume">${IH(1,"Résumé")}
    <p>Pendant ce stage au laboratoire d'une usine de <b>yaourts</b>, j'ai d'abord contrôlé les thermomètres qui surveillent la température des frigos et des chambres froides, en les comparant à un <b>thermomètre de référence</b>. J'ai ensuite participé aux contrôles bactériologiques et chimiques réalisés sur la production.</p></section>
  <section id="s-contexte">${IH(2,"Contexte et objectifs")}
    <p>Un yaourt doit rester au froid, de la sortie de la ligne jusqu'à l'expédition. Si un thermomètre de frigo affiche une température fausse, un produit peut être stocké trop chaud sans que personne ne le voie. Les contrôles du laboratoire servent ensuite à vérifier que chaque lot est conforme avant d'être libéré.</p></section>
  <section id="s-fil">${IH(3,"Démarche")}
    ${IPH([["Recenser","Liste des thermomètres des frigos, chambres froides et quais, avec leur emplacement"],["Comparer","Mesure côte à côte avec le thermomètre de référence, à plusieurs températures"],["Décider","Conforme, réglé puis revérifié, ou retiré du service"],["Analyser","Participation aux contrôles bactériologiques et chimiques"]])}</section>
  <section id="s-conception">${IH(4,"Contrôler une mesure de température")}
    <p>Pour chaque thermomètre : on place le thermomètre de référence à côté, on compare les deux lectures aux températures de conservation, et on vérifie que l'écart reste dans la tolérance. Choisissez un équipement.</p>
    <div class="mt"><div class="mt-tabs" role="tablist">${MINS.map((m,i)=>`<button role="tab" data-m="${i}" aria-selected="${i==0}">${m.n}</button>`).join('')}</div>
    <div class="mt-main"><div class="qc" id="mc"><svg viewBox="0 0 560 260"></svg><div class="qc-tip" hidden></div></div><div class="mt-side" id="ms" aria-live="polite"></div></div></div>
    <figcaption>Écart avec le thermomètre de référence à chaque point de contrôle (données fictives).</figcaption></section>
  <section id="s-resultats">${IH(5,"Contrôles de laboratoire")}
    <p>En parallèle, j'ai participé aux analyses quotidiennes sur les yaourts prélevés en production :</p>
    <div class="m5"><div class="rv"><b>Bactériologie</b><span>Ferments lactiques, levures et moisissures, germes indésirables : ensemencement, incubation et lecture</span></div><div class="rv" style="transition-delay:.08s"><b>Chimie</b><span>pH et acidité, qui suivent la fermentation, matière grasse, extrait sec</span></div><div class="rv" style="transition-delay:.16s"><b>Traçabilité</b><span>Enregistrement des résultats et alerte en cas de valeur hors norme</span></div></div></section>
  <section id="s-bilan">${IH(6,"Bilan")}
    <ul class="lst"><li><b>Ce que j'en retiens :</b> un résultat d'analyse n'a de valeur que si l'instrument qui l'a produit a été vérifié.</li>
    <li><b>Compétences :</b> métrologie, microbiologie, chimie analytique, rigueur et traçabilité de laboratoire.</li></ul></section>${IDOC}`;
}
function metroFx(){
  const box=$('#mc');if(!box)return;const svg=box.querySelector('svg'),tip=box.querySelector('.qc-tip'),side=$('#ms');
  const draw=k=>{const m=MINS[k],n=m.pts.length,X0=110,X1=500,Y0=210,Y1=24,lim=m.emt*1.6,y=v=>(Y0+Y1)/2-(Y0-Y1)/2*v/lim,x=i=>X0+(X1-X0)*(n==1?.5:i/(n-1));
    const f=v=>fr1(v.toFixed(1));
    svg.innerHTML=`<rect class="qc-band" x="${X0-20}" y="${y(m.emt)}" width="${X1-X0+40}" height="${y(-m.emt)-y(m.emt)}" rx="3"/><line class="qc-g" x1="${X0-20}" x2="${X1+20}" y1="${y(0)}" y2="${y(0)}"/>
      <text class="qc-bl" x="${X0-20}" y="${y(m.emt)-8}">tolérance ± ${f(m.emt)} ${m.u}</text><text class="qc-ax" x="${X0-26}" y="${y(0)+4}" text-anchor="end">0</text>
      <text class="qc-ax" x="${X0-26}" y="${y(m.emt)+4}" text-anchor="end">+${f(m.emt)}</text><text class="qc-ax" x="${X0-26}" y="${y(-m.emt)+4}" text-anchor="end">−${f(m.emt)}</text>
      ${m.pts.map(([r,e],i)=>{const ko=Math.abs(e)>m.emt;return `<g class="mt-p${ko?' ko':''}" data-i="${i}"><rect class="hit" x="${x(i)-30}" y="${Y1}" width="60" height="${Y0-Y1+30}"/><line class="mt-s" x1="${x(i)}" x2="${x(i)}" y1="${y(0)}" y2="${y(e)}"/><circle cx="${x(i)}" cy="${y(e)}" r="7" style="--d:${i*.12}s"/><text class="qc-ax" x="${x(i)}" y="${Y0+26}" text-anchor="middle">${r}</text>${ko?`<text class="mt-k" x="${i==n-1?x(i)+12:x(i)}" y="${y(e)-14}" text-anchor="${i==n-1?'end':'middle'}">⚠ hors tolérance</text>`:''}</g>`}).join('')}
      <text class="qc-fict" x="${X0-20}" y="254">données fictives</text>`;
    svg.setAttribute('aria-label',`Contrôle ${m.n}, écarts par point, données fictives`);box.classList.remove('go');void box.offsetWidth;box.classList.add('go');
    side.innerHTML=`<h4>${m.n}</h4><dl><div><dt>Référence</dt><dd>Thermomètre de référence</dd></div><div><dt>Tolérance</dt><dd>± ${f(m.emt)} ${m.u}</dd></div></dl><p class="qz-st ${m.ko?'ko':'ok'}">${m.ko?'⚠ Hors tolérance':'✓ Conforme'}</p><p class="qz-a">${m.res}</p>`;
    svg.querySelectorAll('.mt-p').forEach(g=>g.onpointerenter=()=>{const i=+g.dataset.i,[r,e]=m.pts[i],R=svg.getBoundingClientRect();tipAt(box,tip,`<b>Écart ${e>0?'+':''}${f(e)} ${m.u}</b><span>${r} · tolérance ± ${f(m.emt)}</span>`,x(i)*R.width/560,y(e)*R.height/260)});
    svg.onpointerleave=()=>tip.hidden=true;
    document.querySelectorAll('.mt-tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.m==k))};
  document.querySelectorAll('.mt-tabs button').forEach(b=>b.onclick=()=>draw(+b.dataset.m));draw(0);
}
const ILLU={qualif:[illuQualif,qualifFx],pertes:[illuPertes,pertesFx],metro:[illuMetro,metroFx]};

/* fusionné dans illu.js */

/* ---------- modes de lecture : aperçu, essentiel, rapport complet ---------- */
let MODE=3;try{const s=+localStorage.getItem('mode');if([1,2,3].includes(s))MODE=s;else MODE=1}catch(e){MODE=1}
const MODES=[[1,["Aperçu","Overview"],["vue d'ensemble","the big picture"]],[2,["L'essentiel","Key points"],["les étapes clés","the main steps"]],[3,["Rapport complet","Full report"],["tous les détails","every detail"]]];
const hasModes=p=>!!p.body;
function readMin(html){
  const t=html.replace(/<(script|style)[\s\S]*?<\/\1>/g,'').replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<[^>]+>/g,' ');
  const w=t.split(/\s+/).filter(x=>/[a-zà-ÿ0-9]/i.test(x)).length;
  const f=(html.match(/class="(fg|chart|sim|rdv|rdm|evo|cad|qz|qc|mt|kpi|cdc-v|ill)[" ]/g)||[]).length;
  return Math.max(1,Math.round(w/210+f*.2));
}
function modeBar(p){
  if(p.illu)return `<div class="wrap"><div class="conf" role="note"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg><div><b>${L('Projet confidentiel · une seule version','Confidential project · single version')}</b><span>${L("Les documents réels appartiennent à l'entreprise et ne sont pas publiés. Cette page illustre ma démarche avec une installation, des situations et des résultats fictifs : elle existe donc en une seule version, la version complète.","The real documents belong to the company and are not published. This page illustrates my approach with a fictitious installation, situations and results, so it comes in a single version: the full one.")}</span></div></div></div>`;
  if(!hasModes(p))return '';
  const mins=MODES.map(([m])=>readMin(repHtml(p,m)));
  return `<div class="wrap"><div class="modes" role="tablist" aria-label="${L('Mode de lecture','Reading mode')}"><span class="md-l">${L('Mode de lecture','Reading mode')}</span>
  ${MODES.map(([m,n,s],i)=>`<button role="tab" data-mode="${m}" aria-selected="${m==MODE}"><b>${tx(n)}</b><span>≈ ${mins[i]} min<i class="md-s"> · ${tx(s)}</i></span></button>`).join('')}</div></div>`;
}
function repHtml(p,m){
  if(!hasModes(p)||m==3)return body3(p);
  if(p.body)return m==1?piedA():piedE();
  return illuMode(p,m);
}
function pGrid(p){
  const m=hasModes(p)?MODE:3,o=ORG[p.org],sib=P.filter(x=>x.org==p.org),i=sib.indexOf(p),prev=sib[i-1],next=sib[i+1];
  const html=repHtml(p,m),secs=[...html.matchAll(/<section id="s-([\w-]+)"[^>]*>\s*<h2><span>[^<]*<\/span>([^<]+)<\/h2>/g)].map(x=>[x[1],x[2]]);
  return `<nav class="toc" aria-label="${tx(UI.sommaire)}"><h4>${tx(UI.sommaire)} <span class="toc-pc">0 %</span></h4><div class="toc-l"><i class="toc-bar"></i>${secs.map(([k,n])=>`<a href="#projet-${p.id}" data-sec="${k}">${n}</a>`).join('')}</div></nav>
    <div class="rep m${m}">${html}
      <div class="pn">${prev?`<a href="#projet-${prev.id}">‹ ${tx(prev.titre)}</a>`:"<span></span>"}${next?`<a href="#projet-${next.id}">${tx(next.titre)} ›</a>`:""}</div></div>`;
}
function projInit(p){
  const o=ORG[p.org];
  if(cadStop){cadStop();cadStop=null}
  cad(getComputedStyle(document.documentElement).getPropertyValue(o.c.slice(4,-1)).trim()||"#80276C",p.stl);
  if(p.illu&&ILLU[p.illu])ILLU[p.illu][1]();
  chartEssai();countUp();ctxIllu();cdcVid();rdm();section();bands();rdv();evo();sim();
  document.querySelectorAll('.toc a').forEach(a=>a.onclick=e=>{e.preventDefault();document.getElementById('s-'+a.dataset.sec).scrollIntoView({behavior:'smooth'})});
  document.querySelectorAll('.modes [data-mode]').forEach(b=>b.onclick=()=>setMode(p,+b.dataset.mode));
  tocSpy();
}
function setMode(p,m){
  if(m==MODE)return;MODE=m;try{localStorage.setItem('mode',m)}catch(e){}
  const bar=document.querySelector('.modes'),g=$('#pgrid');
  bar.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-selected',+b.dataset.mode==m));
  const top=bar.getBoundingClientRect().top;
  g.innerHTML=pGrid(p);g.classList.remove('sw');void g.offsetWidth;g.classList.add('sw');
  pageFx(g);projInit(p);
  if(top<70)scrollTo({top:bar.getBoundingClientRect().top+scrollY-84,behavior:'instant'});
}

/* --- pied prothétique : aperçu --- */
const PIED_KPI=[["23 mm","flèche visée en bout de pied sous 270 N (8° de dorsiflexion)"],["316 N","rupture de la V1 sur banc, au lieu des 1080 N visés"],["27 MPa","contrainte max calculée dans les parois de la V2 sous 1080 N (limite 40)"],["≈ 332 g","masse estimée de la V2, monobloc en PLA"]];
const kpiH=k=>`<div class="kpi">${k.map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>`;
const chipsH=l=>`<div class="chips">${l.map(t=>`<span>${t}</span>`).join('')}</div>`;
function piedA(){
  return `${LANG=='en'?`<p class="note" lang="en">${tx(UI.enOnly)}</p>`:''}
  <section id="s-a-bref"><h2><span>1</span>En bref</h2>
    <p class="big">Avec mon binôme Lucas Beaudouin, j'ai conçu un <b>pied prothétique pour un enfant de 27 kg</b>, monobloc et imprimé en 3D en PLA. Une première version a été testée jusqu'à la rupture ; ses résultats ont servi à concevoir une deuxième version, plus solide.</p>
    ${kpiH(PIED_KPI)}</section>
  <section id="s-a-besoin"><h2><span>2</span>Le besoin</h2>
    <p>Un enfant amputé change de prothèse tous les 6 à 12 mois. Un pied imprimé en 3D, bon marché et rapide à refaire, pourrait suivre sa croissance. Il doit <b>fléchir comme un pied naturel</b> (23 mm sous le poids de l'enfant, 270 N) et <b>résister à quatre fois ce poids</b> (1080 N).</p>
    ${growStrip()}</section>
  <section id="s-a-v1"><h2><span>3</span>La V1 : l'essai qui a tout appris</h2>
    <p>Dimensionnée par la RdM puis simulée sous CATIA, la V1 a été imprimée et testée. Elle se déroule bien comme un pied pendant la marche, mais elle est trop souple et <b>casse à 316 N</b>, exactement à l'endroit prévu par le calcul.</p>
    <div class="chart" id="chart" role="img" aria-label="Courbe force-déplacement de l'essai de la V1"></div>
    <figcaption>Essai de la V1 : la force monte jusqu'à la rupture à 316 N (données réelles de la machine).</figcaption>
    <p>La cause : une pièce imprimée n'est pas pleine. C'est une <b>peau rigide autour d'un cœur dix fois plus souple</b>, que le calcul initial ne voyait pas.</p></section>
  <section id="s-a-v2"><h2><span>4</span>La V2 : souple, puis rigide</h2>
    <p>Nous avons recalé le calcul sur cet essai, puis conçu une V2 avec une <b>butée interne</b> : le pied fléchit normalement jusqu'au poids de l'enfant, puis la butée se ferme et l'effort passe en compression. Le calcul donne 23,4 mm sous 270 N et 27 MPa sous 1080 N, pour une limite de 40 MPa.</p>
    <div class="sim" id="sim"></div>
    <figcaption>Faites varier la charge : l'avant-pied fléchit, puis la butée se ferme vers 282 N (modèle calé sur l'essai de la V1).</figcaption>
    <p class="todo-l">La V2 est imprimée. Son essai sur banc a lieu la semaine du 7 décembre, la soutenance le 10 décembre.</p></section>
  <section id="s-a-retenir" style="border:0"><h2><span>5</span>Ce que j'en retiens</h2>
    <p>Une pièce imprimée ne se calcule pas comme une pièce pleine, et c'est l'essai qui rend un modèle crédible.</p>
    ${chipsH(["RdM des poutres courbes","CAO CATIA","Éléments finis (CATIA, Abaqus)","Essais mécaniques","Impression 3D FDM","Travail en binôme"])}</section>`;
}
/* --- pied prothétique : l'essentiel --- */
const PIED_PH=[["Veille et analyse fonctionnelle","18 brevets, pieuvre et tri croisé","sept. → oct.",1],["Pré-dimensionnement et matériau","Poutre courbe, PLA confirmé avec EduPack","oct.",1],["CAO et simulation de la V1","3DEXPERIENCE CATIA, soutenance Bloc 1","16 oct.",1],["Impression et essais de la V1","Marche, flexion jusqu'à rupture, contrôle MMT","nov.",1],["Conception de la V2","Modèle recalé, butée interne, 7 variantes","24 nov. → 2 déc.",1],["Simulations et impression de la V2","Éléments finis 2D, 3D et Abaqus","2 → 5 déc.",1],["Essai de la V2 et soutenance Bloc 2","Banc de flexion, soutenance le 10 décembre","7 → 10 déc.",0]];
function piedE(){
  return `${LANG=='en'?`<p class="note" lang="en">${tx(UI.enOnly)}</p>`:''}
  <section id="s-bref"><h2><span>1</span>En bref</h2>
    <p>Avec mon binôme Lucas Beaudouin, j'ai conçu un pied prothétique pour enfant, <b>monobloc, imprimé en 3D en PLA</b>. La V1 a été dimensionnée, simulée, imprimée puis testée : elle reproduisait bien la marche, mais elle était trop souple et a cassé à 316 N. Ces essais nous ont permis de recaler le calcul, puis de concevoir une V2 à <b>raideur progressive</b> grâce à une butée interne.</p>
    <p><b>Mon rôle :</b> veille brevets, analyse fonctionnelle et cahier des charges, CAO et simulation de la V1, simulation Abaqus de la V2.</p>
    ${kpiH(PIED_KPI)}</section>
  <section id="s-contexte"><h2><span>2</span>Besoin et cahier des charges</h2>
    <p>Un enfant amputé change de prothèse tous les 6 à 12 mois. Les pieds du commerce, en carbone, sont coûteux pour un tel rythme ; l'impression 3D permettrait de refaire un pied à chaque pointure. Le cahier des charges fixe l'encombrement d'une pointure 35 et deux critères mécaniques : une <b>raideur</b> proche d'un pied d'enfant, et une <b>résistance</b> à quatre fois son poids.</p>
    <div class="cdc-v" id="cdcv"><figure class="fg"><video src="vid/Sous_contrainte.mp4" muted playsinline loop preload="metadata" poster="img/sc-poster.jpg" controls></video><figcaption>Vidéo de présentation de la V1, générée par IA : les exigences apparaissent au fil du chargement.</figcaption></figure>
    <div class="cdc-k">${[[0,"220 × 110 × 45 mm","Encombrement d'un pied de pointure 35"],[4.2,"270 N","Poids de l'enfant (27 kg)"],[7.4,"23 mm","Flèche visée sous 270 N, soit 8° de dorsiflexion"],[9.6,"1080 N","4 × le poids, sans rupture"]].map(([t,a,b])=>`<button data-t="${t}"><b>${a}</b><span>${b}</span></button>`).join('')}</div></div></section>
  <section id="s-demarche"><h2><span>3</span>Démarche</h2>
    <ol class="phases">${PIED_PH.map(([a,b,c,d])=>`<li class="${d?"done":""}"><div><b>${a}</b><span>${b}</span></div><span class="when">${c}${d?"":" · à venir"}</span></li>`).join('')}</ol></section>
  <section id="s-v1"><h2><span>4</span>Conception de la V1</h2>
    <p>Le pied est d'abord modélisé comme une <b>poutre courbe encastrée</b> à la cheville, chargée à la pointe. Le calcul donne une épaisseur de 20,7 mm pour obtenir 23 mm de flèche, et 72,3 MPa sous 1080 N, sous la limite admissible.</p>
    <p>La CAO reprend ce modèle en profil en C. La simulation sous 3DEXPERIENCE donne 23 mm de flèche sous 270 N et 85,6 MPa de Von Mises sous 1080 N, dans l'arc.</p>
    <div class="fig2"><figure class="fg"><div class="ill" id="rdm"></div><figcaption>Le modèle RdM : poutre courbe chargée à la pointe (cliquer pour rejouer).</figcaption></figure>${fig('img/v1-mises.jpg','Simulation V1 : Von Mises sous 1080 N, maximum dans l\'arc')}</div></section>
  <section id="s-essais"><h2><span>5</span>Essais de la V1</h2>
    <div class="duo"><figure class="fg"><video src="vid/rollover-v1.mp4" controls muted playsinline preload="metadata" poster="img/rollover-poster.jpg" autoplay loop></video><figcaption>Essai roll-over : déroulé talon → pointe sous 30 kg</figcaption></figure>
    <div><p><b>Marche :</b> chargé sous 30 kg et déroulé sur une plateforme de force, le pied se comporte comme un pied prothétique.</p><div class="kpi k2"><div><b>−6° → +9°</b><span>de la plantiflexion à la dorsiflexion</span></div><div><b>83 %</b><span>de l'énergie restituée</span></div></div></div></div>
    <p><b>Flexion :</b> sur une machine Instron, la V1 se révèle environ 40 % trop souple et casse à 316 N au lieu de 1080 N.</p>
    <div class="chart" id="chart" role="img" aria-label="Courbe force-déplacement de l'essai de la V1"></div>
    <figcaption>Essai de la V1 : force en fonction du déplacement (données brutes). Rupture à 316 N.</figcaption>
    <p>Elle a cassé là où le calcul plaçait la zone critique, au bas de l'arc, mais à un tiers de la charge. La raison : imprimée avec 20 % de remplissage, la pièce est une <b>peau de 4 mm autour d'un cœur peu rigide</b>, qui transmet mal les efforts.</p></section>
  <section id="s-v2"><h2><span>6</span>Conception de la V2</h2>
    <p>Un modèle éléments finis 2D « parois + cœur », calé sur l'essai, est devenu notre outil de conception. Il montre qu'à raideur constante, aucune forme ne tient dans l'encombrement : il faut un pied <b>souple jusqu'au poids de l'enfant, puis beaucoup plus raide</b>. D'où un poteau de butée interne qui se ferme vers 282 N.</p>
    <div class="sim" id="sim"></div>
    <figcaption>Déformée schématique selon la charge : l'avant-pied tourne autour de l'arc jusqu'à fermer la butée.</figcaption>
    <p>Après sept variantes calculées, la V2 retenue a un arc d'épaisseur variable, une lame plantaire et la butée. Calcul : <b>23,4 mm sous 270 N et 27 MPa sous 1080 N</b> (limite 40 MPa), confirmé par la simulation Abaqus.</p>
    <div class="cad" id="cad"><div class="load">Chargement de la visionneuse 3D…</div></div>
    <figcaption>Modèles CAO réels de la V1 et de la V2. Glisser pour tourner, molette ou pincer pour zoomer.</figcaption></section>
  <section id="s-bilan"><h2><span>7</span>Bilan</h2>
    <p>La V2 est imprimée ; son essai sur banc a lieu la semaine du 7 décembre. Le graphique pose le rendez-vous : la courbe mesurée de la V1, la prédiction de la V2 et la place où viendra s'inscrire sa mesure.</p>
    <div class="rdv" id="rdv"></div>
    <p>Limites connues : fatigue non traitée, modules matériau calés sur un seul essai, sensibilité au sable dans la fente.</p></section>
  <section id="s-retenir" style="border:0"><h2><span>8</span>Ce que j'en retiens</h2>
    <p>Une pièce imprimée ne se calcule pas comme une pièce pleine, et c'est l'essai qui rend un modèle crédible : la V1 a cassé au bon endroit mais à un tiers de la charge prévue, et c'est en recalant le calcul sur cet essai que la V2 a pu être conçue.</p>
    ${chipsH(["Analyse fonctionnelle","RdM des poutres courbes","CAO 3DEXPERIENCE CATIA","Éléments finis (CATIA, Abaqus)","Essais mécaniques (Instron)","Analyse de marche (MATLAB)","Impression 3D FDM","Travail en binôme"])}</section>`;
}

/* --- cas illustratifs Lactalis : aperçu et essentiel --- */
const ILLU_A={
 qualif:{t:"Ce qui a été vérifié",i:"À la mise en route d'un nouveau stockage de matière liquide qui alimente plusieurs ateliers, j'ai vérifié avec les automaticiens que chaque fonction de l'installation était conforme, en m'appuyant sur les documents internes de l'entreprise.",
  pts:["<b>Mon rôle :</b> suivre chaque fonction au moment où la production l'utilise, et justifier sa conformité.","<b>Résultat :</b> chaque fonction suivie justifiée conforme, ou corrigée puis vérifiée à nouveau.","<b>Ce que j'ai appris :</b> m'organiser face à des fonctions nombreuses et longues, et m'adapter au rythme de la production."]},
 pertes:{t:"Où part la matière",i:"Sur un stockage de matière liquide avant expédition vers le process, j'ai mesuré les pertes par cause, ciblé les trois principales et mis en place des actions avec l'équipe.",kpi:1,
  pts:["<b>Actions :</b> vidange vérifiée avant chaque rinçage, séquences d'automate corrigées, réglages de référence affichés au poste.","<b>Résultat :</b> 5 % de pertes en moins sur le service, sans investissement.","<b>Ce que j'ai appris :</b> mesurer avant d'agir, et associer les opérateurs dès les relevés."]},
 metro:{t:"Contrôler une mesure de température",i:"Pendant mon stage au laboratoire d'une usine de yaourts, j'ai contrôlé les thermomètres des frigos et des chambres froides avec un thermomètre de référence, puis participé aux analyses bactériologiques et chimiques.",
  pts:["<b>Contrôles :</b> chaque thermomètre comparé à la référence aux températures de conservation ; un appareil hors tolérance remplacé.","<b>Laboratoire :</b> ferments, levures et moisissures, pH, acidité, matière grasse, extrait sec.","<b>Ce que j'ai appris :</b> un résultat n'a de valeur que si l'instrument qui l'a produit a été vérifié."]}};
function illuMode(p,m){
  const tp=document.createElement('template');tp.innerHTML=ILLU[p.illu][0](p);
  const note=[...tp.content.querySelectorAll(':scope>p.note')].map(n=>n.outerHTML).join('');
  const sec=id=>tp.content.querySelector('#'+id);
  const num=(el,n,t)=>{const h=el.querySelector('h2');h.innerHTML=`<span>${n}</span>${t||h.lastChild.textContent}`;return el.outerHTML};
  if(m==2){let n=0;return note+['s-resume','s-contexte','s-conception','s-resultats','s-bilan'].map(id=>sec(id)).filter(Boolean).map((el,i,a)=>{if(i==a.length-1)el.style.border='0';return num(el,++n)}).join('')}
  const A=ILLU_A[p.illu],k=sec('s-resume')?.querySelector('.kpi'),v=sec('s-conception');
  return `${note}<section id="s-a-bref"><h2><span>1</span>En bref</h2><p class="big">${A.i}</p>${A.kpi&&k?k.outerHTML:''}</section>
    ${num(v,2,A.t)}
    <section id="s-a-retenir" style="border:0"><h2><span>3</span>À retenir</h2><div class="m5">${A.pts.map((x,i)=>{const [k,v]=x.split(' :</b> ');return `<div class="rv" style="transition-delay:${i*.08}s"><b>${k.replace('<b>','')}</b><span>${v}</span></div>`}).join('')}</div></section>`;
}

/* bande de croissance horizontale (aperçu du pied) */
function growStrip(){
  const S=[[.62,"aujourd'hui"],[.8,"6 à 12 mois plus tard"],[1,"puis encore 6 à 12 mois"]];let x=0,g='';
  S.forEach(([k,t],i)=>{const w=220*k;g+=`<g class="gs rv" style="transition-delay:${i*.25}s"><g transform="translate(${x} ${118-118*k}) scale(${k})"><path class="gs-p" d="${pth(PROF.v1)}"/></g><text class="gs-t" x="${x+w/2}" y="140" text-anchor="middle">${t}</text></g>`;x+=w+26;if(i<2)g+=`<path class="gs-a rv" style="transition-delay:${i*.25+.12}s" d="M${x-20} 70h12m-4-4l4 4-4 4"/>`});
  return `<figure class="fg gstrip"><svg viewBox="-4 -4 ${x-18} 152" role="img" aria-label="Le même pied ré-imprimé à chaque étape de la croissance">${g}</svg><figcaption>Une même conception, ré-imprimée en quelques heures à chaque étape de la croissance (illustration).</figcaption></figure>`;
}

/* ---------- routage ---------- */
let page='';
function route(){
  closePop();$('#menu').classList.remove('open');closeAll();
  let h=location.hash.slice(1)||'accueil';
  if(h=='projets'||h=='competences')h='accueil';
  const v=$('#view');
  const m=h.match(/^projet-([a-z0-9-]+)$/),p=m&&P.find(x=>x.id==m[1]);
  const om=h.match(/^(ecole|entreprise)-([a-z0-9]+)$/),ok=om&&ORG[om[2]]?om[2]:null;
  const anchor=!p&&!ok&&!['accueil','parcours','contact'].includes(h)?h:null;
  let want=p?'p:'+p.id:ok?'o:'+ok:h=='contact'?'contact':h=='parcours'?'parcours':'home';
  if(want!=page){if(cadStop){cadStop();cadStop=null}
    v.innerHTML=p?projet(p):ok?orgPage(ok):want=='contact'?contact():want=='parcours'?parcours():home();page=want;if(!anchor)scrollTo(0,0);
    pageFx(v);
    if(p){heroDraw();projInit(p)}
    const fs=v.querySelector('.fr-scroll'),td=v.querySelector('.now');if(fs&&td&&fs.scrollWidth>fs.clientWidth)fs.scrollLeft=td.offsetLeft-fs.clientWidth/2;
    v.querySelectorAll('.toc a').forEach(a=>a.onclick=e=>{e.preventDefault();document.getElementById('s-'+a.dataset.sec).scrollIntoView({behavior:'smooth'})});
    tocSpy();
  }
  if(anchor){const t=document.getElementById(anchor);t&&t.scrollIntoView({behavior:'smooth'})}
  const cur=p?ORG[p.org].type+'-'+p.org:h;
  document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('on',a.dataset.nav==h));
  document.querySelectorAll('[data-org]').forEach(a=>a.toggleAttribute('aria-current',cur.endsWith('-'+a.dataset.org)));
  document.querySelectorAll('.dd>button').forEach(b=>b.classList.toggle('on',cur.startsWith(b.id.slice(3)+'-')));
}
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#derniers"]');if(a){e.preventDefault();document.getElementById('derniers')?.scrollIntoView({behavior:'smooth'})}});
/* téléchargement du CV : dans le lecteur claude.ai, passer par la capacité downloads ; ailleurs, lien normal */
let DL=null;try{window.claude?.use?.('downloads').then(d=>{DL=d}).catch(()=>{})}catch(e){}
document.addEventListener('click',async e=>{const a=e.target.closest('a[data-dl]');if(!a||!DL)return;e.preventDefault();
  try{const blob=await (await fetch(a.getAttribute('href'))).blob();await DL.save({filename:'CV_Clement_GARNIER.pdf',data:blob})}catch(err){if(err&&err.code&&err.code!='declined')window.open(a.href,'_blank')}});
document.addEventListener('click',e=>{const i=e.target.closest('[data-zoom]');if(i){const d=document.createElement('div');d.className='lbx';d.innerHTML=`<img src="${i.src}" alt="">`;d.onclick=()=>d.remove();document.body.appendChild(d)}});
function tocSpy(){
  const toc=document.querySelector('.toc');if(!toc)return;
  const as=[...toc.querySelectorAll('a')],ss=as.map(a=>document.getElementById('s-'+a.dataset.sec)),bar=toc.querySelector('.toc-bar'),pc=toc.querySelector('.toc-pc');
  const y=scrollY+innerHeight*.35,top=ss[0].getBoundingClientRect().top+scrollY,last=ss[ss.length-1],end=last.getBoundingClientRect().bottom+scrollY;
  let i=-1;ss.forEach((s,k)=>{if(s.getBoundingClientRect().top+scrollY<=y)i=k});
  const atEnd=innerHeight+scrollY>=document.documentElement.scrollHeight-4;
  if(atEnd)i=ss.length-1;
  let hgt=0;
  if(i>=0){const s=ss[i],st=s.getBoundingClientRect().top+scrollY,sh=s.offsetHeight||1,fr=atEnd?1:Math.min(1,Math.max(0,(y-st)/sh)),a=as[i];hgt=a.offsetTop+a.offsetHeight*fr}
  bar.style.height=hgt+'px';
  as.forEach((a,k)=>{a.classList.toggle('seen',k<i);a.classList.toggle('on',k==i);k==i?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current')});
  const g=atEnd?1:Math.min(1,Math.max(0,(y-top)/(end-top)));pc.textContent=Math.round(g*100)+' %';
}
let tocRaf=0;addEventListener('scroll',()=>{if(tocRaf)return;tocRaf=requestAnimationFrame(()=>{tocRaf=0;tocSpy()})},{passive:true});addEventListener('resize',tocSpy);
addEventListener('hashchange',route);route();
addEventListener('keydown',e=>{if(e.key=='Escape'){closePop();closeAll();document.querySelector('.lbx')?.remove()}
  const t=document.activeElement?.closest?.('.track');if(t&&(e.key=='ArrowRight'||e.key=='ArrowLeft')){t.scrollBy({left:(e.key=='ArrowRight'?1:-1)*t.clientWidth*.85,behavior:'smooth'})}});
}
