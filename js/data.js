// Objectif 18 — contenu (barèmes, épreuves, questions, checklists)
'use strict';

const DATA = {};

// ---------- Barème Luc Léger hommes (arrêté du 30/11/2020) ----------
// Lignes vérifiées : 20,19,18,17,16,14,10,9,8. Les autres sont interpolées (estimation).
// temps en secondes depuis le début du test (palier p commence à (p-1)*60 s)
DATA.LEGER_BAREME = [
  { note: 20, palier: 14, sec: 0, officiel: true },
  { note: 19, palier: 13, sec: 45, officiel: true },
  { note: 18, palier: 13, sec: 30, officiel: true },
  { note: 17, palier: 13, sec: 15, officiel: true },
  { note: 16, palier: 13, sec: 0, officiel: true },
  { note: 15, palier: 12, sec: 45, officiel: false },
  { note: 14, palier: 12, sec: 30, officiel: true },
  { note: 13, palier: 12, sec: 0, officiel: false },
  { note: 12, palier: 11, sec: 40, officiel: false },
  { note: 11, palier: 11, sec: 20, officiel: false },
  { note: 10, palier: 11, sec: 0, officiel: true },
  { note: 9, palier: 10, sec: 30, officiel: true },
  { note: 8, palier: 10, sec: 0, officiel: true },
  { note: 7, palier: 9, sec: 30, officiel: false },
  { note: 6, palier: 9, sec: 0, officiel: false },
  { note: 5, palier: 8, sec: 30, officiel: false },
  { note: 4, palier: 8, sec: 0, officiel: false },
  { note: 3, palier: 7, sec: 30, officiel: false },
  { note: 2, palier: 7, sec: 0, officiel: false },
  { note: 1, palier: 6, sec: 30, officiel: false },
];

// Vitesse du palier (km/h) : palier 1 = 8,5 km/h, +0,5 km/h par palier, navettes de 20 m
DATA.legerSpeed = (p) => 8.5 + 0.5 * (p - 1);

// ---------- Parcours professionnel adapté ----------
DATA.PPA_STEPS = [
  { n: 1, titre: 'Aller-retour 18 m + barre fixe', detail: "Aller-retour de 18 m, puis suspension à la barre fixe (1,90 m) avec translations de mains jusqu'au repère central et de l'autre côté. Validée quand tu redescends debout sur tes deux pieds." },
  { n: 2, titre: 'Banc suédois avec 20 kg', detail: "Traversée aller-retour du banc (3 m, 25 cm de large, 30 cm de haut) avec 20 kg dans une main. Charge déposée derrière la ligne à 18 m, reprise de l'autre main pour le retour." },
  { n: 3, titre: '10 montées-descentes à 40 kg', detail: '10 montées et descentes sur deux marches avec 20 kg dans chaque main. Compte à voix haute. Puis dépose une charge et rejoins la ligne à 18 m.' },
  { n: 4, titre: 'Touchers haut / sol avec 10 kg', detail: 'Avec 10 kg, touche alternativement un repère à 1,60 m et le sol, 10 fois, sans lâcher la charge.' },
  { n: 5, titre: 'Tunnel + traction de 40 kg', detail: "Passage sous le tunnel (65-70 cm de haut), traction d'une charge de 40 kg avec une corde sur 18 m (un pied dans la zone de 1 m), retour de la charge sous le tunnel, puis retour sous l'obstacle." },
  { n: 6, titre: 'Allers-retours 18 m avec 2 × 20 kg', detail: 'Distances de 18 m avec 20 kg par main. Charges posées seulement dans les zones de 1 m. 1 point par distance validée, 15 maximum.' },
];
DATA.PPA_TIME_LIMIT = 240; // 4 min hommes
DATA.PPA_CHARGE = 22;

DATA.NATATION_MAX = 50; // secondes, hommes

// ---------- Questions d'entretien ----------
DATA.ENTRETIEN_QUESTIONS = [
  'Présentez-vous en quelques minutes.',
  'Pourquoi voulez-vous devenir sapeur-pompier professionnel ?',
  'Vous avez été volontaire à Trévoux : pourquoi avoir arrêté, et pourquoi revenir aujourd\'hui ?',
  'Quelles sont les missions des sapeurs-pompiers ?',
  'Quelle différence faites-vous entre un SPP et un SPV ?',
  'Qu\'est-ce qu\'un SDIS ? Comment est-il organisé ?',
  'Que savez-vous du SDIS de l\'Ain ?',
  'Quel est le rôle d\'un caporal ?',
  'Comment réagiriez-vous si un chef d\'agrès vous donnait un ordre que vous jugez mauvais ?',
  'Comment gérez-vous le stress ?',
  'Racontez une situation difficile que vous avez vécue et comment vous l\'avez gérée.',
  'Quelles sont vos trois principales qualités ? Et un défaut ?',
  'Comment vous préparez-vous physiquement pour ce concours ?',
  'Que feriez-vous si un collègue arrivait en garde sous l\'emprise de l\'alcool ?',
  'Comment vivez-vous la vie en caserne et en équipe ?',
  'Êtes-vous prêt à être affecté loin de chez vous ?',
  'Que représente pour vous le service public ?',
  'Quelles sont les valeurs du sapeur-pompier ?',
  'Comment réagiriez-vous face à une victime agressive ?',
  'Comment gérez-vous un échec ?',
  'Que pensez-vous de l\'augmentation des interventions de secours à personne ?',
  'Qu\'est-ce que le devoir de réserve ?',
  'Quels risques particuliers connaît le département de l\'Ain ?',
  'Où vous voyez-vous dans 10 ans ?',
  'Pourquoi devrions-nous vous recruter vous plutôt qu\'un autre candidat ?',
  'Que faites-vous en dehors du sport et du travail ?',
  'Comment concilier vie de famille et gardes de 24 heures ?',
  'Avez-vous des questions pour le jury ?',
];

DATA.ENTRETIEN_CONSEILS = [
  'Tenue correcte, poignée de main ferme, regard vers tout le jury.',
  "Présentation de 5 min maximum : parcours, expérience SPV à Trévoux, motivation, projet. Entraîne-toi au chrono jusqu'à tenir 4 min 30.",
  "Le jury part de ta fiche individuelle : tout ce que tu y écris peut être creusé. N'écris rien que tu ne saurais pas développer.",
  'Réponds franchement, même si tu ne sais pas : « Je ne sais pas, mais je me renseignerai » vaut mieux qu\'une invention.',
  "Connais l'environnement : SDIS de l'Ain, organisation, grades, missions, risques du département.",
  'Mets en avant ton expérience de volontaire avec des exemples concrets (interventions, travail en équipe).',
];

// Fiche individuelle — champs à remplir
DATA.FICHE_CHAMPS = [
  { id: 'parcours', label: 'Parcours scolaire et professionnel', ph: 'Bac, emplois, expériences...' },
  { id: 'spv', label: 'Expérience de sapeur-pompier volontaire', ph: 'CIS de Trévoux, années, formations, interventions marquantes...' },
  { id: 'motivation', label: 'Motivation', ph: 'Pourquoi pompier pro, pourquoi maintenant...' },
  { id: 'qualites', label: 'Qualités et exemples concrets', ph: 'Calme, posé, réfléchi... avec une situation qui le prouve' },
  { id: 'sport', label: 'Sport et loisirs', ph: 'Foot, salle, natation...' },
  { id: 'projet', label: 'Projet professionnel', ph: 'Où tu te vois, spécialités qui t\'attirent...' },
];

// ---------- Culture sapeur-pompier ----------
DATA.CULTURE = [
  { q: 'Quel est le numéro d\'appel des sapeurs-pompiers ?', r: ['18', '15', '17', '112'], a: 0, e: 'Le 18 pour les pompiers, le 15 pour le SAMU, le 17 pour la police, le 112 pour les urgences dans toute l\'Europe.' },
  { q: 'Quel numéro permet aux personnes sourdes ou malentendantes de joindre les secours par SMS ?', r: ['114', '115', '119', '196'], a: 0, e: 'Le 114. Le 115 est le Samu social, le 119 l\'enfance en danger, le 196 le sauvetage en mer.' },
  { q: 'Le 112 est :', r: ['Le numéro d\'urgence européen', 'Le numéro du SAMU', 'Le numéro de la gendarmerie', 'Le numéro des centres antipoison'], a: 0, e: 'Le 112 fonctionne dans tous les pays de l\'Union européenne.' },
  { q: 'Que signifie SDIS ?', r: ['Service départemental d\'incendie et de secours', 'Service de défense incendie et sauvetage', 'Syndicat départemental des intervenants de secours', 'Service des interventions et de la sécurité'], a: 0, e: 'Chaque département a son SDIS. Dans l\'Ain, c\'est le SDIS 01.' },
  { q: 'Que signifie CIS ?', r: ['Centre d\'incendie et de secours', 'Centre d\'intervention sanitaire', 'Cellule d\'information et de sécurité', 'Corps d\'intervention spécialisé'], a: 0, e: 'Le CIS est la caserne où partent les engins, comme celui de Trévoux.' },
  { q: 'Que signifie VSAV ?', r: ['Véhicule de secours et d\'assistance aux victimes', 'Véhicule de sauvetage et d\'appui aux victimes', 'Véhicule spécialisé d\'aide aux voyageurs', 'Véhicule de secours à victimes'], a: 0, e: 'C\'est l\'ambulance des pompiers, très utilisée pour le secours d\'urgence aux personnes.' },
  { q: 'Que signifie FPT ?', r: ['Fourgon pompe-tonne', 'Fourgon de premier transport', 'Fourgon polyvalent tout-terrain', 'Fourgon pompe de traction'], a: 0, e: 'Le FPT est l\'engin de base de la lutte contre l\'incendie.' },
  { q: 'Que signifie ARI ?', r: ['Appareil respiratoire isolant', 'Appareil de réanimation intégré', 'Assistance respiratoire immédiate', 'Appareil de reconnaissance incendie'], a: 0, e: 'L\'ARI permet de respirer dans les fumées. Au PPA, la charge de 22 kg est fixée sur un dossard d\'ARI.' },
  { q: 'Que signifie SUAP ?', r: ['Secours d\'urgence aux personnes', 'Service d\'urgence et d\'aide publique', 'Sauvetage urgent avec appui', 'Secours unifié d\'assistance aux populations'], a: 0, e: 'Le SUAP représente la grande majorité des interventions des pompiers.' },
  { q: 'Quels sont les trois éléments du triangle du feu ?', r: ['Combustible, comburant, énergie d\'activation', 'Bois, air, chaleur', 'Oxygène, azote, flamme', 'Combustible, eau, chaleur'], a: 0, e: 'Supprimer un seul des trois éléments éteint le feu.' },
  { q: 'Un feu de classe A concerne :', r: ['Les solides (bois, papier, tissu)', 'Les liquides inflammables', 'Les gaz', 'Les métaux'], a: 0, e: 'A : solides, B : liquides, C : gaz, D : métaux, F : huiles et graisses de cuisson.' },
  { q: 'Un feu de classe B concerne :', r: ['Les liquides et solides liquéfiables', 'Les solides', 'Les métaux', 'Les gaz'], a: 0, e: 'Exemples : essence, fioul, plastiques qui fondent.' },
  { q: 'Un feu d\'huile de friteuse est un feu de classe :', r: ['F', 'A', 'C', 'D'], a: 0, e: 'Classe F. Ne jamais jeter d\'eau dessus : on étouffe avec un couvercle ou une couverture anti-feu.' },
  { q: 'Quel est le comburant le plus courant ?', r: ['L\'oxygène de l\'air', 'L\'azote', 'Le CO2', 'La vapeur d\'eau'], a: 0, e: 'L\'air contient environ 21 % d\'oxygène.' },
  { q: 'Quel gaz invisible et inodore provoque des intoxications avec des appareils de chauffage mal réglés ?', r: ['Le monoxyde de carbone', 'Le dioxyde de carbone', 'Le méthane', 'L\'azote'], a: 0, e: 'Le monoxyde de carbone (CO) : la ventilation et l\'entretien des appareils sont la meilleure prévention.' },
  { q: 'Quelle est la sainte patronne des sapeurs-pompiers ?', r: ['Sainte Barbe', 'Sainte Geneviève', 'Sainte Jeanne', 'Sainte Catherine'], a: 0, e: 'La Sainte-Barbe est fêtée le 4 décembre.' },
  { q: 'Quelle est la devise des sapeurs-pompiers ?', r: ['Courage et dévouement', 'Honneur et patrie', 'Sauver ou périr', 'Toujours prêts'], a: 0, e: '« Courage et dévouement ». « Sauver ou périr » est la devise de la Brigade de Paris.' },
  { q: 'De quel ministère dépend la sécurité civile ?', r: ['Ministère de l\'Intérieur', 'Ministère des Armées', 'Ministère de la Santé', 'Ministère de la Justice'], a: 0, e: 'Via la Direction générale de la sécurité civile et de la gestion des crises (DGSCGC).' },
  { q: 'Quel est le statut des pompiers de la Brigade de Paris (BSPP) ?', r: ['Militaires de l\'Armée de terre', 'Fonctionnaires territoriaux', 'Volontaires', 'Militaires de la Marine'], a: 0, e: 'Les marins-pompiers de Marseille (BMPM) sont, eux, des militaires de la Marine nationale.' },
  { q: 'Dans quel ordre croissant sont ces grades ?', r: ['Sapeur, caporal, caporal-chef, sergent', 'Caporal, sapeur, sergent, caporal-chef', 'Sapeur, sergent, caporal, adjudant', 'Caporal, caporal-chef, sapeur, sergent'], a: 0, e: 'Sapeur, caporal, caporal-chef, sergent, sergent-chef, adjudant, adjudant-chef, puis les officiers à partir de lieutenant.' },
  { q: 'Le concours externe de caporal donne accès à :', r: ['Une liste d\'aptitude, puis un recrutement par un SDIS', 'Une affectation automatique dans son département', 'Un poste d\'officier', 'Un contrat de volontaire'], a: 0, e: 'Le lauréat doit ensuite postuler auprès d\'un SDIS, par exemple celui de l\'Ain.' },
  { q: 'Quelle proportion des sapeurs-pompiers français sont des volontaires ?', r: ['Environ 4 sur 5', 'Environ 1 sur 2', 'Environ 1 sur 5', 'Presque aucun'], a: 0, e: 'Les volontaires sont largement majoritaires, d\'où l\'importance de leur engagement.' },
  { q: 'Quelle est la préfecture du département de l\'Ain ?', r: ['Bourg-en-Bresse', 'Oyonnax', 'Belley', 'Trévoux'], a: 0, e: 'Bourg-en-Bresse.' },
  { q: 'Qui dirige les opérations de secours sur une commune, en règle générale ?', r: ['Le maire', 'Le chef de centre', 'Le préfet de région', 'Le médecin du SAMU'], a: 0, e: 'Le maire est directeur des opérations de secours sur sa commune. Le préfet prend le relais pour les événements plus importants.' },
  { q: 'Que veut dire PSE1 ?', r: ['Premiers secours en équipe de niveau 1', 'Protection et sécurité de l\'environnement', 'Premier sauveteur équipier', 'Prompt secours d\'urgence'], a: 0, e: 'Formation de secouriste en équipe, socle du secours à personne.' },
  { q: 'Qu\'est-ce qu\'un CTA-CODIS ?', r: ['Le centre qui reçoit les appels et coordonne les moyens', 'Une caserne de montagne', 'Un engin de commandement', 'Un grade d\'officier'], a: 0, e: 'Le centre de traitement de l\'alerte reçoit les 18 et 112, le CODIS coordonne les opérations.' },
];

// ---------- Analyse de texte (textes originaux) ----------
DATA.TEXTE_METHODE = [
  'Lis d\'abord les questions, puis le texte : tu sauras quoi chercher.',
  'Repère le thème, l\'idée principale et l\'avis de l\'auteur (s\'il y en a un).',
  'Souligne mentalement les chiffres, dates et connecteurs (mais, donc, cependant).',
  'Pour chaque réponse, retrouve la phrase du texte qui la justifie. Si tu ne la trouves pas, méfie-toi.',
  'Les réponses trop générales ou trop extrêmes (« toujours », « jamais ») sont souvent fausses.',
  'Gère ton temps : 1 heure pour le QCM, ne bloque pas plus de 2 minutes sur une question.',
];

DATA.TEXTES = [
  {
    titre: 'L\'été, saison des noyades',
    texte: "Chaque été, les noyades accidentelles rappellent que l'eau reste un milieu dangereux, même pour les bons nageurs. Contrairement à une idée reçue, la noyade est souvent silencieuse : la personne en difficulté n'a ni la force de crier ni celle d'agiter les bras. Les enfants sont particulièrement exposés dans les piscines privées, où quelques minutes d'inattention suffisent. Chez les adultes, la fatigue, l'alcool et la surestimation de ses capacités sont les causes les plus fréquentes. Les secours insistent donc sur trois règles simples : se baigner dans les zones surveillées, ne jamais quitter des yeux un enfant près de l'eau, et entrer progressivement dans l'eau après une exposition au soleil.",
    questions: [
      { q: 'Selon le texte, une noyade est souvent :', r: ['Silencieuse', 'Spectaculaire', 'Annoncée par des cris', 'Rare chez les bons nageurs'], a: 0 },
      { q: 'Quel lieu est cité comme dangereux pour les enfants ?', r: ['Les piscines privées', 'Les lacs de montagne', 'Les rivières', 'Les plages surveillées'], a: 0 },
      { q: 'Quelle cause de noyade chez l\'adulte n\'est PAS citée ?', r: ['Le froid de l\'eau', 'La fatigue', 'L\'alcool', 'La surestimation de soi'], a: 0 },
      { q: 'Combien de règles de prévention le texte donne-t-il ?', r: ['Trois', 'Deux', 'Quatre', 'Cinq'], a: 0 },
    ],
  },
  {
    titre: 'Le monoxyde de carbone, un danger invisible',
    texte: "Le monoxyde de carbone est un gaz que l'on ne voit pas et que l'on ne sent pas. Il se forme lorsqu'un combustible brûle mal, par exemple dans une chaudière mal entretenue, un poêle obstrué ou un groupe électrogène utilisé dans un garage fermé. Ses premiers symptômes, maux de tête, nausées, fatigue, sont souvent confondus avec ceux d'une grippe, ce qui retarde l'alerte. Lorsque plusieurs personnes d'un même logement présentent ces signes en même temps, il faut immédiatement aérer, sortir et appeler les secours. La meilleure protection reste pourtant la prévention : faire vérifier chaque année ses appareils et ne jamais boucher les aérations.",
    questions: [
      { q: 'Pourquoi l\'alerte est-elle souvent retardée ?', r: ['Les symptômes ressemblent à ceux d\'une grippe', 'Le gaz a une odeur agréable', 'Les secours arrivent tard', 'Les détecteurs sont rares'], a: 0 },
      { q: 'Quel signe doit alerter particulièrement ?', r: ['Plusieurs personnes du logement ont les mêmes symptômes', 'Une odeur de brûlé', 'Une fumée noire', 'Une fuite d\'eau'], a: 0 },
      { q: 'Selon l\'auteur, la meilleure protection est :', r: ['La prévention', 'Le détecteur de fumée', 'L\'intervention rapide des secours', 'Le chauffage électrique'], a: 0 },
      { q: 'Le mot « obstrué » signifie ici :', r: ['Bouché', 'Neuf', 'Allumé', 'Fissuré'], a: 0 },
    ],
  },
  {
    titre: 'Feux de forêt : un risque qui remonte vers le nord',
    texte: "Longtemps associés au pourtour méditerranéen, les feux de forêt touchent désormais des régions qui en étaient épargnées. Des étés plus chauds et plus secs fragilisent la végétation et allongent la saison à risque. Or, la grande majorité des départs de feu ont une origine humaine, souvent involontaire : un mégot jeté, un barbecue mal surveillé, des travaux produisant des étincelles. Face à cette évolution, les services de secours renforcent la surveillance, forment davantage de personnels et misent sur l'attaque rapide des feux naissants. Mais ils rappellent qu'aucun dispositif ne remplacera la vigilance de chacun, notamment le respect des interdictions d'emploi du feu en période sèche.",
    questions: [
      { q: 'Quelle est l\'idée principale du texte ?', r: ['Le risque de feux de forêt s\'étend à de nouvelles régions', 'Les feux de forêt diminuent', 'Les barbecues sont interdits partout', 'Seul le sud de la France est concerné'], a: 0 },
      { q: 'Selon le texte, la plupart des départs de feu sont :', r: ['D\'origine humaine', 'Dus à la foudre', 'Volontaires', 'Inexpliqués'], a: 0 },
      { q: 'Quelle stratégie des secours est citée ?', r: ['L\'attaque rapide des feux naissants', 'La construction de barrages', 'L\'interdiction des forêts au public', 'Le recours à l\'armée'], a: 0 },
      { q: 'La conclusion de l\'auteur insiste sur :', r: ['La vigilance de chacun', 'Le manque de moyens', 'Le rôle des médias', 'Le coût des incendies'], a: 0 },
    ],
  },
];

// ---------- Checklist admin ----------
DATA.CHECKLIST = [
  { id: 'spv-appel', groupe: 'Voie SPV (à creuser vite)', txt: 'Appeler le CIS de Trévoux ou le SDIS 01 : ancienneté reconnue, formation initiale restante, délais de réengagement' },
  { id: 'spv-reengage', groupe: 'Voie SPV (à creuser vite)', txt: 'Déposer le dossier de réengagement comme volontaire' },
  { id: 'spv-fi', groupe: 'Voie SPV (à creuser vite)', txt: 'Terminer la formation initiale avant la date de la 1re épreuve' },
  { id: 'spv-3ans', groupe: 'Voie SPV (à creuser vite)', txt: 'Vérifier les 3 ans d\'activité requis à la date de la 1re épreuve' },
  { id: 'insc-orga', groupe: 'Inscription', txt: 'Trouver l\'organisateur 2027 pour la zone Sud-Est (en 2025 : SDMIS Lyon avec le CDG69)' },
  { id: 'insc-dates', groupe: 'Inscription', txt: 'Noter les dates de préinscription et de validation (en 2025 : janvier à février)' },
  { id: 'insc-valid', groupe: 'Inscription', txt: 'Valider l\'inscription dans les délais (la préinscription seule ne suffit pas)' },
  { id: 'doc-bac', groupe: 'Documents', txt: 'Copie du bac (le niveau 3 minimum, CAP ou BEP, est requis : le bac suffit)' },
  { id: 'doc-id', groupe: 'Documents', txt: 'Pièce d\'identité en cours de validité' },
  { id: 'doc-fiche', groupe: 'Documents', txt: 'Fiche individuelle pour l\'entretien remplie (onglet Tête > Entretien)' },
  { id: 'med', groupe: 'Santé', txt: 'Certificat médical / aptitude physique selon les exigences de la brochure' },
  { id: 'jj-conv', groupe: 'Jour J', txt: 'Convocation imprimée, maillot slip de bain + bonnet, tenue de sport, chaussures sans pointes' },
  { id: 'jj-trajet', groupe: 'Jour J', txt: 'Trajet repéré, arrivée en avance, de quoi manger pendant les pauses' },
];

// ---------- Prépa mentale ----------
DATA.VISUALISATION = [
  "Installe-toi confortablement, ferme les yeux, respire lentement trois fois.",
  "Tu arrives sur le site du concours. Tu es en avance, calme. Tu sens ton sac sur l'épaule.",
  "La piscine : tu sens l'odeur du chlore. Tu te places au bord. Au signal, tu plonges, ta nage est fluide, ample. Tu touches le mur largement sous les 50 secondes.",
  "Pause. Tu manges un peu, tu bois, tu restes au chaud. Tu es concentré, pas pressé.",
  "Le parcours : on t'équipe du dossard de 22 kg, tu le connais par cœur. Tu enchaînes les étapes sans précipitation, propre. À l'étape 6, tu sens tes bras chauffer et tu continues : chaque aller-retour, c'est un point.",
  "Le Luc Léger : tu cales ta foulée sur la bande, tu tournes court à chaque ligne. Au palier 10, tu respires bien. Tu dépasses ton objectif.",
  "L'entretien : tu entres, tu salues le jury, tu es posé. Tu parles de Trévoux, de ton envie, avec des exemples. Tu sors avec le sentiment d'avoir été toi-même.",
  "Garde cette sensation. Respire profondément. Ouvre les yeux.",
];

DATA.ROUTINE_PRE_EPREUVE = [
  'La veille : sac préparé, repas habituel, coucher à heure normale.',
  'Le matin : petit-déjeuner testé à l\'entraînement, rien de nouveau.',
  '20 min avant : échauffement progressif (articulations, gammes, accélérations).',
  '2 min avant : respiration carrée (4 s inspiration, 4 s blocage, 4 s expiration, 4 s blocage) × 4.',
  'Juste avant : un mot-clé que tu te répètes (ex. « propre », « régulier »).',
  'Entre les épreuves : ne refais pas l\'épreuve passée dans ta tête, concentre-toi sur la suivante.',
];

// ---------- Récup / prévention ----------
DATA.ECHAUFFEMENT = [
  '3 min de cardio léger (rameur, vélo ou footing)',
  'Rotations : chevilles, genoux, hanches, épaules (10 de chaque)',
  '10 squats au poids du corps + 10 fentes alternées',
  '10 pompes faciles + 10 rotations du buste',
  '2 séries légères du premier exercice de la séance',
];
DATA.MOBILITE = [
  'Mobilité chevilles genou au mur : 2 × 10 par côté',
  'Fente basse étirement fléchisseurs de hanche : 2 × 45 s par côté',
  'Pigeon (fessiers) : 2 × 45 s par côté',
  'Rotations thoraciques au sol : 2 × 8 par côté',
  'Étirement ischios jambes tendues : 2 × 45 s',
  'Dos rond / dos creux (chat-vache) : 2 × 10',
  'Suspension passive à la barre : 3 × 20 s',
  'Respiration lente allongé : 3 min',
];
DATA.CONSEILS_RECUP = [
  'Dors 7 à 9 h : c\'est là que le corps progresse.',
  'Toutes les 4 semaines, l\'appli allège le volume : respecte-le, c\'est voulu.',
  'Une douleur articulaire qui dure plus de quelques jours n\'est pas une courbature : lève le pied et consulte.',
  'Hydrate-toi bien les jours de séance, surtout au gilet lesté.',
  'Monte la charge du gilet progressivement, jamais plus de 2 à 3 kg d\'un coup.',
];

if (typeof module !== 'undefined') module.exports = DATA; else window.DATA = DATA;
