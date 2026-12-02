// Objectif 18 — fiches techniques des exercices (explications + animation)
'use strict';

const FICHES = (() => {
  const G = 186; // sol du dessin
  const DB2 = [{ k: 'db', at: 'hand1' }, { k: 'db', at: 'hand0' }];
  const STAND = { t: 0, arms: [[3, 3], [-3, -3]], legs: [[2, 0], [-2, 0]] };

  const F = {};

  // ======================= JAMBES / FORCE =======================
  F.squat = {
    nom: 'Squat au multipower', ou: 'Zone poids libres : le multipower (barre guidée sur rails, avec des crochets et des butées de sécurité).', muscles: 'Cuisses, fessiers, gainage du dos',
    reglage: [
      'Règle la barre à hauteur du haut de ta poitrine.',
      'Règle les butées de sécurité juste en dessous de ta position la plus basse : si tu bloques, tu poses la barre dessus.',
      'Passe sous la barre : elle repose sur le haut du dos (les trapèzes), jamais sur la nuque.',
      'Pieds largeur d\'épaules, 10 à 15 cm devant la barre, pointes de pieds légèrement ouvertes.',
      'Mains un peu plus larges que les épaules, coudes vers le bas.',
    ],
    etapes: [
      'Tends les jambes et tourne les poignets pour décrocher la barre des crochets.',
      'Inspire fort et serre le ventre, comme si on allait te donner un coup de poing.',
      'Descends en poussant les fesses en arrière et en écartant les genoux, comme pour t\'asseoir sur une chaise basse.',
      'Descends jusqu\'à avoir les cuisses parallèles au sol, tant que ton dos reste droit.',
      'Pousse fort dans tout le pied pour remonter, en soufflant sur la fin.',
      'À la dernière répétition, raccroche la barre d\'un quart de tour de poignet.',
    ],
    cles: ['Dos droit et regard droit devant pendant tout le mouvement.', 'Les genoux vont dans la même direction que les orteils.', 'Les talons restent collés au sol.', 'Le poids est réparti sur tout le pied.'],
    erreurs: ['Genoux qui rentrent vers l\'intérieur en remontant.', 'Talons qui décollent : recule un peu les pieds.', 'Dos qui s\'arrondit en bas : descends moins bas pour l\'instant.', 'Descendre à peine (quart de squat) : ça ne travaille presque rien.'],
    souffle: 'Inspire et bloque en haut, descends, souffle en remontant.',
    charge: 'Première séance : barre à vide (l\'étiquette indique son poids, souvent 10 à 20 kg). Ajoute 2 × 2,5 kg ou 2 × 5 kg tant que tu fais toutes les répétitions avec un dos parfait et qu\'il t\'en reste 2 « en réserve ».',
    facile: 'Goblet squat : un haltère tenu debout contre la poitrine, même mouvement. Idéal pour apprendre la position.',
    dur: 'Squat à la barre libre dans un rack, une fois le geste bien maîtrisé.',
    scene: [{ k: 'line', p: [122, 22, 122, G], w: 3 }],
    props: [{ k: 'disc', at: 'hand0' }],
    poses: [
      { ...STAND, t: 8, ar: true, arms: [[-33, 157], [-38, 152]], ax: 112 },
      { t: 30, ar: true, arms: [[-33, 157], [-38, 152]], legs: [[85, -45], [85, -45]], ax: 112 },
    ],
  };

  F['squat-pdc'] = {
    nom: 'Squat au poids du corps', ou: 'N\'importe où : zone fonctionnelle ou zone stretch.', muscles: 'Cuisses, fessiers',
    reglage: ['Pieds largeur d\'épaules, pointes légèrement ouvertes.', 'Bras tendus devant toi pour l\'équilibre.'],
    etapes: ['Pousse les fesses en arrière et plie les genoux.', 'Descends jusqu\'aux cuisses parallèles au sol, dos droit.', 'Remonte en poussant dans tout le pied.'],
    cles: ['Talons au sol.', 'Genoux dans l\'axe des pieds.', 'Poitrine ouverte, regard devant.'],
    erreurs: ['Genoux qui rentrent.', 'Talons qui décollent.', 'Dos rond en bas.'],
    souffle: 'Inspire en descendant, souffle en remontant.',
    charge: 'Pas de charge : c\'est le mouvement de base du squat, à maîtriser avant d\'en mettre.',
    facile: 'Descends sur un banc et relève-toi (squat sur banc).', dur: 'Goblet squat avec un haltère contre la poitrine.',
    poses: [
      { ...STAND, ax: 112 },
      { t: 32, arms: [[88, 88], [84, 84]], legs: [[85, -45], [85, -45]], ax: 112 },
    ],
  };

  F.rdl = {
    nom: 'Soulevé de terre roumain aux haltères', ou: 'Zone poids libres : deux haltères.', muscles: 'Arrière des cuisses (ischios), fessiers, bas du dos',
    reglage: ['Debout, pieds largeur de hanches.', 'Un haltère dans chaque main, devant les cuisses, paumes vers toi.', 'Genoux très légèrement fléchis, et ils restent comme ça.'],
    etapes: [
      'Serre le ventre, épaules en arrière.',
      'Pousse les fesses loin en arrière, comme pour fermer une porte avec les fesses : le buste se penche tout seul.',
      'Les haltères glissent le long des cuisses puis des tibias.',
      'Arrête-toi quand tu sens un bon étirement derrière les cuisses (souvent haltères à mi-tibia), dos toujours plat.',
      'Remonte en ramenant les hanches vers l\'avant et en serrant les fessiers.',
    ],
    cles: ['C\'est un mouvement de hanches, pas un squat : les genoux bougent très peu.', 'Dos plat, comme une table, du début à la fin.', 'Les haltères restent collés aux jambes.'],
    erreurs: ['Dos qui s\'arrondit pour aller plus bas.', 'Plier les genoux comme un squat.', 'Haltères qui s\'éloignent des jambes.', 'Se cambrer en haut : on se redresse juste, sans basculer en arrière.'],
    souffle: 'Inspire en descendant, souffle en remontant.',
    charge: 'Commence avec 2 × 10 à 12 kg. Monte de 2 kg par haltère quand tu fais toutes les répétitions avec le dos parfaitement plat.',
    facile: 'Même mouvement avec un seul kettlebell tenu à deux mains.', dur: 'Version à la barre, ou sur une jambe avec un haltère.',
    props: DB2,
    poses: [
      { t: 3, arms: [[0, 0], [0, 0]], legs: [[2, 3], [2, 3]], ax: 125 },
      { t: 60, arms: [[-15, -15], [-15, -15]], legs: [[30, 5], [30, 5]], ax: 125 },
    ],
  };

  F.presse = {
    nom: 'Presse à cuisses', ou: 'Zone machines : la presse inclinée (siège incliné, grand plateau pour les pieds).', muscles: 'Cuisses, fessiers',
    reglage: [
      'Charge des disques des deux côtés de façon égale (ou règle la goupille sur les machines à plaques).',
      'Assieds-toi, dos et fesses bien collés au dossier.',
      'Pieds au milieu du plateau, largeur d\'épaules.',
      'Pousse le plateau, puis ouvre les sécurités (les poignées sur les côtés) : la charge est maintenant dans tes jambes.',
    ],
    etapes: [
      'Plie les genoux lentement pour ramener le plateau vers toi, jusqu\'à environ 90° aux genoux.',
      'Pousse en soufflant, sans tendre complètement les genoux en haut.',
      'Après la dernière répétition, referme les sécurités avant de lâcher.',
    ],
    cles: ['Le bas du dos ne décolle jamais du dossier.', 'Genoux dans l\'axe des pieds.', 'Toujours un léger pli aux genoux en haut.'],
    erreurs: ['Descendre si bas que les fesses décollent du siège.', 'Bloquer les genoux tendus en haut : c\'est dangereux.', 'Oublier de refermer les sécurités.'],
    souffle: 'Inspire en descendant, souffle en poussant.',
    charge: 'Commence léger (le chariot seul, ou 2 disques de 10 kg) pour sentir la machine. Monte de 10 kg à la fois : ce sont tes plus gros muscles, la charge grimpe vite.',
    facile: 'Moins d\'amplitude (descends moins bas).', dur: 'Une jambe à la fois.',
    scene: [
      { k: 'line', p: [45, 96, 90, 134], w: 7 },
      { k: 'line', p: [88, 137, 112, 141], w: 7 },
      { k: 'line', p: [110, 141, 110, G], w: 5 },
      { k: 'line', p: [128, 124, 186, 84], w: 4 },
      { k: 'line', p: [186, 84, 186, G], w: 4 },
    ],
    props: [{ k: 'pad', at: 'ankle0', ang: 215, len: 40, d: [125, 7], w: 7 }],
    poses: [
      { hip: [95, 128], t: -50, arms: [[-20, 10], [-25, 10]], legs: [[125, 125, 215], [125, 125, 215]] },
      { hip: [95, 128], t: -50, arms: [[-20, 10], [-25, 10]], legs: [[170, 78, 215], [170, 78, 215]] },
    ],
  };

  F.fentes = {
    nom: 'Fentes', ou: 'Zone fonctionnelle (de la place pour avancer), avec deux haltères ou sans charge.', muscles: 'Cuisses, fessiers, équilibre',
    reglage: ['Debout, pieds largeur de hanches, un haltère dans chaque main le long du corps (ou sans charge à l\'échauffement).'],
    etapes: [
      'Fais un grand pas en avant.',
      'Descends droit vers le bas : le genou arrière vient frôler le sol, sans le toucher.',
      'En bas, les deux genoux forment à peu près un angle droit.',
      'Pousse sur le pied avant pour te relever et ramène le pied arrière à côté (ou enchaîne directement le pas suivant pour les fentes marchées).',
      'Alterne les jambes.',
    ],
    cles: ['Buste droit.', 'Le genou avant reste au-dessus de la cheville, aligné avec le pied.', 'Pas assez grand pour descendre sans que le talon avant décolle.'],
    erreurs: ['Pas trop court : le genou avant part loin devant les orteils.', 'Genou avant qui rentre vers l\'intérieur.', 'Buste penché en avant.'],
    souffle: 'Inspire en descendant, souffle en te relevant.',
    charge: 'Commence sans charge, puis 2 × 8 à 10 kg. Garde la même charge tant que tu perds l\'équilibre.',
    facile: 'Fentes sur place (sans avancer), une main sur un support.', dur: 'Haltères plus lourds, ou gilet lesté en plus.',
    props: DB2,
    poses: [
      { t: 0, arms: [[0, 0], [0, 0]], legs: [[0, 0], [0, 0]], axf: 80 },
      { t: 2, arms: [[0, 0], [0, 0]], legs: [[85, 0], [-12, -100, 40]], axf: 80 },
    ],
  };

  F.farmer = {
    nom: 'Farmer walk (marche du fermier)', ou: 'Zone fonctionnelle : deux haltères (ou kettlebells) et une longueur de marche dégagée.', muscles: 'Avant-bras et grip, épaules, gainage, jambes',
    reglage: ['Pose les deux haltères au sol, de chaque côté de tes pieds.', 'Accroupis-toi dos droit (comme un squat), attrape-les par le milieu de la poignée.'],
    etapes: ['Relève-toi en poussant dans les jambes, pas avec le dos.', 'Marche à petits pas rapides, bras tendus le long du corps.', 'Au bout, repose les haltères en t\'accroupissant, dos droit.'],
    cles: ['Épaules basses et en arrière, poitrine ouverte.', 'Ventre serré : le buste ne penche ni d\'un côté ni de l\'autre.', 'Regard droit devant.', 'Serre fort les poignées : c\'est ce qui muscle le grip pour le PPA.'],
    erreurs: ['Soulever les haltères dos rond.', 'Épaules qui remontent vers les oreilles.', 'Haltères qui tapent dans les jambes : écarte un peu les bras.'],
    souffle: 'Respire normalement en gardant le ventre gainé.',
    charge: 'Le programme donne les charges (16 kg puis 20 kg par main). Si tu poses avant la fin de la distance, prends 2 kg de moins par main.',
    facile: 'Haltères plus légers ou distance plus courte.', dur: 'Haltères plus lourds ou gilet lesté en plus.',
    props: DB2,
    move: 450, hold: 60,
    poses: [
      { t: 2, arms: [[6, 0], [-6, 0]], legs: [[22, 0], [-18, -22]], x: 118 },
      { t: 2, arms: [[-6, 0], [6, 0]], legs: [[-18, -22], [22, 0]], x: 118 },
    ],
  };

  F.stepup = {
    nom: 'Step-up sur box (montées-descentes)', ou: 'Zone fonctionnelle : une box (plyo box) ou un step stable de 30 à 40 cm.', muscles: 'Cuisses, fessiers, cardio',
    reglage: ['Box bien stable, collée contre un mur ou un support si possible.', 'Un haltère dans chaque main, bras le long du corps.', 'Place-toi face à la box, à un petit pas de distance.'],
    etapes: [
      'Pose un pied entier sur la box.',
      'Pousse dans ce pied pour monter, et pose l\'autre pied à côté. Tu es debout sur la box.',
      'Redescends en arrière, un pied après l\'autre, en contrôlant.',
      'Compte à voix haute, comme le jour J : 1 montée + 1 descente = 1.',
      'Change de jambe d\'attaque régulièrement.',
    ],
    cles: ['Le pied entier sur la box, pas seulement la pointe.', 'C\'est la jambe du haut qui fait le travail : ne pousse pas avec le pied du sol.', 'Buste droit, regard devant.'],
    erreurs: ['Box qui bouge ou trop haute.', 'Genou qui rentre vers l\'intérieur en poussant.', 'Redescendre en se laissant tomber.'],
    souffle: 'Souffle en montant, inspire en descendant.',
    charge: 'Commence avec 2 × 8 à 10 kg. L\'objectif PPA, c\'est 2 × 20 kg : monte de 2 kg par main quand les 10 montées sont faciles.',
    facile: 'Sans haltères, ou box plus basse.', dur: 'Gilet lesté en plus des haltères.',
    scene: [{ k: 'box', x0: 124, x1: 192, top: G - 27 }],
    props: DB2,
    poses: [
      { t: 2, arms: [[0, 0], [0, 0]], legs: [[0, 0], [0, 0]], x: 92 },
      { t: 12, arms: [[0, 0], [0, 0]], legs: [[75, -5], [0, 0]], x: 105 },
      { t: 2, arms: [[0, 0], [0, 0]], legs: [[0, 0], [0, 0]], x: 150, lift: 27 },
      { t: 12, arms: [[0, 0], [0, 0]], legs: [[75, -5], [0, 0]], x: 105 },
    ],
  };

  F.banc = {
    nom: 'Marche sur banc avec une charge', ou: 'Zone poids libres : un banc de musculation plat et un haltère de 20 kg. Simule le banc suédois du PPA.', muscles: 'Équilibre, gainage, grip',
    reglage: ['Banc plat bien posé, rien autour.', 'Un haltère dans une seule main.'],
    etapes: ['Monte sur le bout du banc.', 'Marche jusqu\'à l\'autre bout en regardant 1 à 2 mètres devant toi.', 'Descends, change l\'haltère de main, et reviens.'],
    cles: ['Petits pas, pied bien à plat au centre du banc.', 'Gainage serré pour ne pas être tiré sur le côté par la charge.', 'Bras libre un peu écarté pour l\'équilibre.'],
    erreurs: ['Regarder ses pieds.', 'Courir : au PPA, une chute fait perdre plus de temps que de marcher.'],
    souffle: 'Respire calmement.',
    charge: 'Sans charge les premières fois, puis 10 kg, puis 20 kg comme au concours.',
    facile: 'Sans charge.', dur: 'Avec le gilet lesté en plus.',
    scene: [{ k: 'bench', x0: 30, x1: 210, top: G - 30 }],
    props: [{ k: 'db', at: 'hand0' }],
    move: 550, hold: 80,
    poses: [
      { t: 2, arms: [[4, 0], [-30, 20]], legs: [[20, 0], [-15, -20]], x: 118, lift: 30 },
      { t: 2, arms: [[-4, 0], [-25, 25]], legs: [[-15, -20], [20, 0]], x: 118, lift: 30 },
    ],
  };

  F.touchers = {
    nom: 'Touchers haut / sol avec un kettlebell', ou: 'Zone fonctionnelle : un kettlebell (ou un haltère) de 10 kg.', muscles: 'Jambes, épaules, gainage, cardio',
    reglage: ['Debout, pieds un peu plus larges que les hanches.', 'Le kettlebell tenu à deux mains par la poignée.'],
    etapes: ['Accroupis-toi, dos droit, et pose le kettlebell au sol entre tes pieds.', 'Relève-toi en poussant dans les jambes et monte le kettlebell bras tendus au-dessus de la tête (au concours : repère à 1,60 m).', 'Redescends le toucher au sol. 1 haut + 1 bas = 1 toucher.'],
    cles: ['Les jambes font le travail, pas le dos.', 'Ne lâche jamais la charge (éliminatoire au PPA).', 'Ventre serré quand les bras sont en haut, sans te cambrer.'],
    erreurs: ['Se pencher dos rond pour aller au sol.', 'Se cambrer en haut.', 'Aller si vite qu\'on ne contrôle plus la charge.'],
    souffle: 'Souffle en montant la charge, inspire en descendant.',
    charge: '10 kg comme au concours. Si c\'est trop au début, 6 ou 8 kg pendant 2 semaines.',
    facile: 'Charge plus légère.', dur: 'Avec le gilet lesté.',
    props: [{ k: 'kb', at: 'hand0' }],
    poses: [
      { t: 0, arms: [[178, 178], [176, 176]], legs: [[0, 0], [0, 0]], ax: 120 },
      { t: 65, arms: [[0, 0], [2, 0]], legs: [[70, -35], [70, -35]], ax: 120 },
    ],
  };

  F.bearcrawl = {
    nom: 'Bear crawl (marche de l\'ours)', ou: 'Zone fonctionnelle ou zone stretch, 6 m de sol dégagé.', muscles: 'Épaules, gainage, cuisses. Simule le passage du tunnel.',
    reglage: ['À quatre pattes : mains sous les épaules, genoux sous les hanches.', 'Décolle les genoux de quelques centimètres : tu es sur les mains et la pointe des pieds.'],
    etapes: ['Avance la main droite et le pied gauche en même temps, de petits pas.', 'Puis la main gauche et le pied droit.', 'Garde le dos plat et les hanches basses tout le long.'],
    cles: ['Dos plat comme une table : on pourrait poser un verre dessus.', 'Hanches au niveau des épaules, pas plus haut.', 'Petits pas, genoux toujours décollés.'],
    erreurs: ['Fesses qui montent en l\'air.', 'Grands pas qui font tanguer les hanches.', 'Genoux qui touchent le sol.'],
    souffle: 'Respire régulièrement, ne bloque pas.',
    charge: 'Sans charge au début. Ensuite avec le gilet lesté.',
    facile: 'Distance plus courte.', dur: 'Avec le gilet, ou en reculant.',
    move: 500, hold: 100,
    poses: [
      { t: 90, hd: -15, arms: [[15, 0], [-10, -5]], legs: [[5, -80, 10], [25, -75, 10]], hg: true, x: 92 },
      { t: 90, hd: -15, arms: [[-10, -5], [15, 0]], legs: [[25, -75, 10], [5, -80, 10]], hg: true, x: 92 },
    ],
  };

  F['tirage-corde'] = {
    nom: 'Tirage à la poulie basse « main sur main »', ou: 'Zone machines : une poulie réglée tout en bas, avec la poignée corde (ou la poignée simple).', muscles: 'Dos, bras, grip, jambes. Simule la traction de la charge de 40 kg à la corde.',
    reglage: ['Mets la poulie au plus bas et accroche la corde.', 'Choisis la charge avec la goupille.', 'Face à la poulie, jambes fléchies, buste légèrement en arrière.'],
    etapes: ['Attrape la corde bras tendus.', 'Tire avec une main jusqu\'à la hanche, pendant que l\'autre main va reprendre la corde plus loin devant.', 'Alterne, main sur main, en reculant d\'un petit pas si besoin.', 'Sans corde : fais des tirages debout à deux mains, lents, dos droit.'],
    cles: ['Les jambes restent fléchies et bien ancrées.', 'Dos droit, poitrine ouverte.', 'Tire avec le dos et les bras ensemble, pas en t\'arrachant avec les reins.'],
    erreurs: ['Dos rond en se penchant vers la poulie.', 'Lâcher la corde et laisser la charge claquer.'],
    souffle: 'Souffle à chaque tirage.',
    charge: 'Commence vers 20 à 25 kg sur la machine, puis monte tant que le dos reste droit. Le chiffre affiché n\'est pas le poids réel (poulies), ne compare pas.',
    facile: 'Charge plus légère.', dur: 'Plus lourd, ou avec le gilet.',
    scene: [{ k: 'line', p: [214, 50, 214, G], w: 9 }],
    props: [{ k: 'rope', to: [208, G - 14] }],
    poses: [
      { t: -12, arms: [[70, 70], [-25, 70]], legs: [[30, -20], [10, -25]], ax: 92 },
      { t: -12, arms: [[-25, 70], [70, 70]], legs: [[30, -20], [10, -25]], ax: 92 },
    ],
  };

  // ======================= HAUT DU CORPS =======================
  F.suspension = {
    nom: 'Suspension à la barre (et translations de mains)', ou: 'La barre de traction (station dips/tractions), ou la barre haute d\'une poulie vis-à-vis.', muscles: 'Grip, épaules, dos. Étape 1 du PPA.',
    reglage: ['Monte sur le marchepied ou une box pour attraper la barre sans sauter.', 'Mains largeur d\'épaules, paumes vers l\'avant, pouces autour de la barre.'],
    etapes: ['Laisse-toi pendre, bras tendus, pieds décollés.', 'Rentre légèrement les épaules vers le bas (ne te laisse pas « tomber » dans les épaules).', 'Translations : déplace une main d\'une prise sur le côté, puis l\'autre, et continue jusqu\'au repère. Puis reviens.', 'Suspension max : tiens le plus longtemps possible. Suspension passive : relâche-toi et laisse le dos s\'étirer.'],
    cles: ['Pouce autour de la barre, toujours.', 'Petits déplacements de main, sans élan.', 'Corps calme, jambes immobiles.'],
    erreurs: ['Se balancer pour avancer plus vite.', 'Mains moites : essuie-les, ou mets de la magnésie si tu en as.', 'Lâcher d\'un coup en fin de série : redescends sur la box.'],
    souffle: 'Respire calmement, ne bloque pas.',
    charge: 'Ton poids de corps. Plus tard, avec le gilet lesté.',
    facile: 'Pieds posés sur une box pour soulager une partie du poids.', dur: 'Avec le gilet lesté.',
    vb: '-20 -28 280 233', scene: [{ k: 'line', p: [4, -10, 236, -10], w: 5 }, { k: 'line', p: [4, -10, 4, G], w: 5 }, { k: 'line', p: [236, -10, 236, G], w: 5 }],
    move: 700, hold: 300,
    poses: [
      { front: true, t: 0, arms: [[168, 178], [-168, -178]], legs: [[3, 0], [-3, 0]], hang: [null, -10], x: 110 },
      { front: true, t: 0, arms: [[158, 176], [-176, -180]], legs: [[5, 2], [-1, 0]], hang: [null, -10], x: 128 },
      { front: true, t: 0, arms: [[168, 178], [-168, -178]], legs: [[3, 0], [-3, 0]], hang: [null, -10], x: 146 },
      { front: true, t: 0, arms: [[176, 180], [-158, -176]], legs: [[1, 0], [-5, -2]], hang: [null, -10], x: 128 },
    ],
  };

  F.traction = {
    nom: 'Tractions', ou: 'Station dips/tractions. Si tu n\'en fais pas encore 5 : machine de traction assistée ou tirage vertical à la poulie.', muscles: 'Dos, biceps, grip',
    reglage: ['Mains un peu plus larges que les épaules, paumes vers l\'avant.', 'Machine assistée : plus tu mets de poids sur la goupille, plus la machine t\'aide.'],
    etapes: ['Pars suspendu bras tendus.', 'Serre les omoplates vers le bas et tire les coudes vers tes poches.', 'Monte jusqu\'à ce que le menton passe au-dessus de la barre.', 'Redescends lentement (2 à 3 secondes) jusqu\'aux bras tendus.'],
    cles: ['Pas d\'élan avec les jambes.', 'Ventre serré, jambes calmes.', 'Amplitude complète : bras tendus en bas, menton au-dessus en haut.'],
    erreurs: ['Demi-répétitions.', 'Se balancer pour monter.', 'Se laisser tomber en descente.'],
    souffle: 'Souffle en montant, inspire en descendant.',
    charge: 'Machine assistée : choisis l\'aide qui te permet 8 répétitions propres, puis réduis-la de 5 kg quand tu les réussis toutes. Barre libre : quand tu fais 10 propres, ajoute le gilet.',
    facile: 'Machine assistée, ou tirage vertical à la poulie (barre vers le haut de la poitrine).', dur: 'Avec le gilet lesté.',
    vb: '-20 -28 280 233', scene: [{ k: 'line', p: [122, -30, 122, -12], w: 4 }, { k: 'line', p: [40, -30, 220, -30], w: 5 }],
    props: [{ k: 'hbar', at: 'hand0', back: true }],
    poses: [
      { t: 0, arms: [[178, 178], [176, 176]], legs: [[5, -25], [-5, -30]], hang: [122, -10] },
      { t: -12, arms: [[25, 175], [20, 172]], legs: [[12, -28], [2, -34]], hang: [122, -10] },
    ],
  };

  F.dc = {
    nom: 'Développé couché aux haltères', ou: 'Zone poids libres : un banc plat et deux haltères.', muscles: 'Pectoraux, épaules, triceps',
    reglage: ['Assieds-toi au bout du banc, haltères posés sur les cuisses.', 'Allonge-toi en ramenant les haltères contre la poitrine avec les genoux.', 'Pieds bien à plat au sol, fesses et épaules sur le banc.'],
    etapes: ['Pousse les haltères vers le plafond, bras presque tendus.', 'Descends lentement : les coudes partent sur les côtés, à environ 45° du corps.', 'Arrête quand les haltères sont au niveau de la poitrine.', 'Repousse en soufflant.', 'À la fin : ramène les haltères sur la poitrine et assieds-toi en t\'aidant des genoux. Ne les lâche pas au sol bras tendus.'],
    cles: ['Omoplates serrées et collées au banc.', 'Poignets droits, au-dessus des coudes.', 'Descente contrôlée (2 secondes).'],
    erreurs: ['Coudes à 90° du corps (mauvais pour les épaules).', 'Fesses qui décollent du banc.', 'Rebondir en bas.'],
    souffle: 'Inspire en descendant, souffle en poussant.',
    charge: 'Commence avec 2 × 10 à 14 kg. Monte de 2 kg par haltère quand tu fais toutes les répétitions avec 2 en réserve.',
    facile: 'Machine développé couché (zone machines).', dur: 'Développé couché à la barre, avec un partenaire pour assurer.',
    props: [{ k: 'bench', at: 'hip', x0: -78, x1: 14, dy: 7, back: true }, ...DB2],
    poses: [
      { hip: [140, 141], t: -90, arms: [[180, 180], [178, 178]], legs: [[80, 0], [75, 0]] },
      { hip: [140, 141], t: -90, arms: [[25, 180], [20, 180]], legs: [[80, 0], [75, 0]] },
    ],
  };

  F['dev-epaules'] = {
    nom: 'Développé épaules aux haltères, assis', ou: 'Zone poids libres : banc réglable (dossier relevé à la verticale) et deux haltères.', muscles: 'Épaules, triceps',
    reglage: ['Relève le dossier du banc presque à la verticale.', 'Assieds-toi, dos collé, pieds à plat.', 'Monte les haltères à hauteur des épaules, paumes vers l\'avant, coudes sous les poignets.'],
    etapes: ['Pousse les haltères vers le haut jusqu\'à ce qu\'ils se rapprochent au-dessus de la tête.', 'Redescends lentement jusqu\'à hauteur des oreilles.'],
    cles: ['Le dos reste collé au dossier, sans te cambrer.', 'Ventre serré.', 'Avant-bras verticaux.'],
    erreurs: ['Se cambrer pour pousser plus lourd.', 'Descendre à peine.', 'Coudes qui partent vers l\'arrière.'],
    souffle: 'Souffle en poussant, inspire en descendant.',
    charge: 'Commence avec 2 × 8 à 10 kg. Les épaules progressent moins vite que les jambes : monte de 2 kg seulement quand tout est facile.',
    facile: 'Machine développé épaules.', dur: 'Debout, sans dossier (gainage en plus).',
    scene: [{ k: 'line', p: [95, 150, 92, 84], w: 7 }],
    props: [{ k: 'bench', at: 'hip', x0: -22, x1: 26, dy: 6, back: true }, ...DB2],
    poses: [
      { hip: [108, 145], t: -3, arms: [[15, 180], [12, 180]], legs: [[90, 0], [88, 0]] },
      { hip: [108, 145], t: -3, arms: [[178, 180], [176, 178]], legs: [[90, 0], [88, 0]] },
    ],
  };

  F['tirage-horizontal'] = {
    nom: 'Tirage horizontal assis (poulie)', ou: 'Zone machines : poulie basse assise (« seated row »), avec la poignée en V.', muscles: 'Milieu du dos, biceps',
    reglage: ['Assieds-toi, pieds sur les cale-pieds, genoux légèrement fléchis.', 'Attrape la poignée et recule le buste jusqu\'à être droit, bras tendus.'],
    etapes: ['Tire la poignée vers ton nombril en serrant les omoplates l\'une contre l\'autre.', 'Coudes près du corps, ils passent derrière toi.', 'Marque une petite pause, puis laisse revenir lentement, bras tendus, en laissant les épaules s\'avancer un peu.'],
    cles: ['Buste presque immobile : ce sont les bras et le dos qui bougent.', 'Poitrine ouverte, épaules basses.', 'Retour lent, la charge ne claque pas.'],
    erreurs: ['Se balancer d\'avant en arrière pour tirer.', 'Épaules qui remontent vers les oreilles.', 'Dos rond en avant.'],
    souffle: 'Souffle en tirant, inspire au retour.',
    charge: 'Commence vers 30 kg sur la machine. Augmente d\'un cran quand toutes les répétitions sont propres avec une pause en fin de tirage.',
    facile: 'Charge plus légère.', dur: 'Rowing haltère un bras, plus lourd.',
    scene: [{ k: 'line', p: [218, 60, 218, G], w: 9 }, { k: 'line', p: [70, 152, 210, 152], w: 5 }],
    props: [{ k: 'seat', at: 'hip', w: 32, dy: 6 }, { k: 'pad', at: 'ankle0', ang: 0, len: 26, d: [90, 9], w: 6 }, { k: 'cable', at: 'hand0', to: [214, 118] }],
    poses: [
      { hip: [95, 140], t: 15, arms: [[92, 92], [90, 90]], legs: [[75, 70, 165], [75, 70, 165]] },
      { hip: [95, 140], t: -5, arms: [[-40, 80], [-35, 85]], legs: [[75, 70, 165], [75, 70, 165]] },
    ],
  };

  F.rowing = {
    nom: 'Rowing haltère un bras', ou: 'Zone poids libres : un banc plat et un haltère.', muscles: 'Dos, biceps',
    reglage: ['Pose un genou et la main du même côté sur le banc.', 'L\'autre pied au sol, un peu écarté.', 'Dos plat, presque parallèle au sol. L\'haltère dans la main libre, bras tendu.'],
    etapes: ['Tire l\'haltère vers ta hanche, coude près du corps.', 'Le coude monte au-dessus du dos.', 'Redescends lentement jusqu\'au bras tendu.', 'Fais toutes les répétitions, puis change de côté.'],
    cles: ['Dos plat et immobile, ne tourne pas le buste.', 'Tire vers la hanche, pas vers l\'épaule.', 'Regard vers le sol, nuque dans l\'alignement.'],
    erreurs: ['Tourner le buste pour monter la charge.', 'Dos rond.', 'Tirer avec le biceps seulement (coude qui reste bas).'],
    souffle: 'Souffle en tirant, inspire en descendant.',
    charge: 'Commence avec 14 à 16 kg. Le dos est fort : tu monteras vite. +2 kg quand tout est propre.',
    facile: 'Haltère plus léger.', dur: 'Haltère plus lourd, pause de 1 s en haut.',
    props: [{ k: 'bench', at: 'knee1', x0: -45, x1: 62, dy: 3, back: true }, { k: 'db', at: 'hand0' }],
    poses: [
      { t: 75, arms: [[-5, 0], [0, 0]], legs: [[10, 0], [0, -90, -90]], x: 92 },
      { t: 75, arms: [[-75, -5], [0, 0]], legs: [[10, 0], [0, -90, -90]], x: 92 },
    ],
  };

  F.pompes = {
    nom: 'Pompes', ou: 'Zone stretch ou fonctionnelle, sur un tapis.', muscles: 'Pectoraux, triceps, gainage',
    reglage: ['Mains au sol un peu plus larges que les épaules.', 'Corps gainé en ligne droite des talons à la tête, sur la pointe des pieds.'],
    etapes: ['Descends la poitrine vers le sol, coudes à 45° du corps.', 'Arrête quand la poitrine frôle le sol.', 'Repousse jusqu\'aux bras tendus.'],
    cles: ['Corps droit comme une planche.', 'Fessiers et ventre serrés.', 'Mains sous les épaules.'],
    erreurs: ['Bassin qui s\'affaisse.', 'Fesses en l\'air.', 'Coudes complètement écartés.'],
    souffle: 'Inspire en descendant, souffle en poussant.',
    charge: 'Ton poids de corps.', facile: 'Mains sur un banc (plus haut = plus facile).', dur: 'Pieds sur un banc, ou avec le gilet.',
    poses: [
      { t: 69, arms: [[0, 0], [0, 0]], legs: [[-69, -69, 10], [-69, -69, 10]], hg: true, hx: 150 },
      { t: 82, arms: [[-60, 56], [-60, 56]], legs: [[-82, -82, 10], [-82, -82, 10]], hg: true, hx: 150 },
    ],
  };

  // ======================= GAINAGE =======================
  F.planche = {
    nom: 'Planche (gainage)', ou: 'Zone stretch, sur un tapis.', muscles: 'Abdos, gainage complet',
    reglage: ['Avant-bras au sol, coudes sous les épaules.', 'Jambes tendues, sur la pointe des pieds.'],
    etapes: ['Monte le corps en ligne droite : talons, fesses, épaules, tête.', 'Serre les fessiers et rentre le nombril.', 'Tiens le temps demandé.'],
    cles: ['Corps droit comme une planche.', 'Regard vers le sol, entre les mains.', 'Respire, ne bloque pas.'],
    erreurs: ['Bassin qui tombe (le bas du dos se creuse).', 'Fesses trop hautes.', 'Bloquer sa respiration.'],
    souffle: 'Respiration lente et régulière.',
    charge: 'Poids du corps. Quand 60 s sont faciles : avec le gilet lesté.',
    facile: 'Genoux au sol.', dur: 'Avec le gilet, ou en levant un pied.',
    poses: [{ t: 82, arms: [[0, 90], [0, 90]], legs: [[-82, -82, 20], [-82, -82, 20]], eg: true, x: 105, vest: true }],
  };

  F['gainage-lateral'] = {
    nom: 'Gainage latéral', ou: 'Zone stretch, sur un tapis.', muscles: 'Abdos obliques, hanches',
    reglage: ['Allongé sur le côté, avant-bras au sol, coude sous l\'épaule.', 'Jambes tendues, pieds l\'un sur l\'autre.'],
    etapes: ['Monte les hanches : le corps forme une ligne droite.', 'Tiens le temps demandé, puis change de côté.'],
    cles: ['Hanches hautes, alignées avec les épaules et les pieds.', 'Coude bien sous l\'épaule.'],
    erreurs: ['Hanches qui tombent.', 'Buste qui bascule en avant.'],
    souffle: 'Respire calmement.',
    charge: 'Poids du corps.', facile: 'Genou du dessous au sol.', dur: 'Lever la jambe du dessus.',
    poses: [{ t: 80, arms: [[180, 180], [0, 90]], legs: [[-80, -80, -90], [-80, -80, -90]], eg: true, x: 105 }],
  };

  F.mountain = {
    nom: 'Mountain climbers', ou: 'Zone fonctionnelle, sur un tapis.', muscles: 'Gainage, cardio',
    reglage: ['Position de pompe bras tendus, mains sous les épaules.'],
    etapes: ['Ramène un genou vers la poitrine.', 'Renvoie-le en arrière et ramène l\'autre en même temps.', 'Enchaîne vite, comme si tu courais au sol.'],
    cles: ['Les épaules restent au-dessus des mains.', 'Dos plat, fesses basses.'],
    erreurs: ['Fesses qui montent.', 'Mains qui glissent devant les épaules.'],
    souffle: 'Respiration rapide mais régulière.',
    charge: 'Poids du corps.', facile: 'Plus lentement, un pied après l\'autre.', dur: 'Plus vite, plus longtemps.',
    move: 350, hold: 60,
    poses: [
      { t: 69, arms: [[0, 0], [0, 0]], legs: [[75, -60, 30], [-69, -69, 10]], hg: true, hx: 160 },
      { t: 69, arms: [[0, 0], [0, 0]], legs: [[-69, -69, 10], [75, -60, 30]], hg: true, hx: 160 },
    ],
  };

  // ======================= CIRCUIT =======================
  F.swing = {
    nom: 'Kettlebell swing', ou: 'Zone fonctionnelle : un kettlebell.', muscles: 'Fessiers, arrière des cuisses, dos, cardio',
    reglage: ['Pieds un peu plus larges que les hanches, kettlebell au sol 30 cm devant toi.', 'Penche-toi dos plat et attrape la poignée à deux mains.'],
    etapes: ['Fais passer le kettlebell entre tes jambes, comme une passe au rugby en arrière.', 'Donne un coup de hanches vers l\'avant en serrant les fessiers : le kettlebell monte tout seul jusqu\'à hauteur de poitrine.', 'Laisse-le redescendre et accompagne-le entre les jambes en repoussant les fesses en arrière.', 'Enchaîne de façon fluide.'],
    cles: ['C\'est un coup de hanches, pas un squat ni un lever avec les bras.', 'Les bras restent détendus, comme des cordes.', 'Dos plat tout le temps.'],
    erreurs: ['Soulever avec les épaules.', 'Dos rond quand le kettlebell passe entre les jambes.', 'Se pencher en arrière en haut.'],
    souffle: 'Souffle fort au coup de hanches.',
    charge: 'Commence avec 12 ou 16 kg. Si tu sens tes bras travailler plus que tes fesses, c\'est que la technique n\'est pas encore là : reste léger.',
    facile: 'Kettlebell plus léger.', dur: 'Kettlebell plus lourd.',
    props: [{ k: 'kb', at: 'hand0' }],
    move: 600, hold: 150,
    poses: [
      { t: 65, arms: [[-25, -25], [-25, -25]], legs: [[30, 5], [30, 5]], ax: 115 },
      { t: -3, arms: [[90, 90], [88, 88]], legs: [[0, 0], [0, 0]], ax: 115 },
    ],
  };

  F.burpee = {
    nom: 'Burpees', ou: 'Zone fonctionnelle, sur un tapis.', muscles: 'Tout le corps, cardio',
    reglage: ['Debout, pieds largeur de hanches.'],
    etapes: ['Accroupis-toi et pose les mains au sol devant tes pieds.', 'Saute les pieds en arrière : tu es en position de pompe.', 'Ramène les pieds près des mains d\'un saut.', 'Relève-toi et fais un petit saut, bras en l\'air.'],
    cles: ['Dos plat en position de pompe.', 'Atterris en douceur, genoux souples.', 'Rythme régulier plutôt que vite puis épuisé.'],
    erreurs: ['Bassin qui s\'écrase au sol en position de pompe.', 'Atterrir jambes tendues.'],
    souffle: 'Souffle en te relevant.',
    charge: 'Poids du corps.', facile: 'Sans le saut, et en reculant les pieds un par un.', dur: 'Avec une pompe en bas.',
    move: 500, hold: 120,
    poses: [
      { t: 0, arms: [[0, 0], [0, 0]], legs: [[0, 0], [0, 0]], x: 100 },
      { t: 60, arms: [[10, 0], [10, 0]], legs: [[95, -40], [95, -40]], hg: true, x: 87 },
      { t: 69, arms: [[0, 0], [0, 0]], legs: [[-69, -69, 10], [-69, -69, 10]], hg: true, x: 88 },
      { t: 60, arms: [[10, 0], [10, 0]], legs: [[95, -40], [95, -40]], hg: true, x: 87 },
      { t: 0, arms: [[175, 175], [170, 170]], legs: [[0, 10], [0, 10]], lift: 14, x: 100 },
    ],
  };

  F.boxjump = {
    nom: 'Box jumps', ou: 'Zone fonctionnelle : une box basse (40 cm pour commencer).', muscles: 'Explosivité des jambes',
    reglage: ['Box stable, à un petit pas devant toi.'],
    etapes: ['Fléchis les jambes en lançant les bras en arrière.', 'Saute en lançant les bras vers l\'avant.', 'Atterris sur la box avec les deux pieds entiers, genoux fléchis, en douceur.', 'Relève-toi, puis redescends en marchant (pas en sautant).'],
    cles: ['Atterrissage silencieux.', 'Genoux dans l\'axe des pieds à la réception.', 'Box basse : on cherche la vitesse, pas la hauteur.'],
    erreurs: ['Box trop haute (risque de chute sur le tibia).', 'Redescendre en sautant en arrière.', 'Réception jambes tendues.'],
    souffle: 'Souffle en sautant.',
    charge: 'Poids du corps.', facile: 'Step-up rapide à la place.', dur: 'Box un peu plus haute.',
    scene: [{ k: 'box', x0: 138, x1: 206, top: G - 30 }],
    cut: true, move: 500, hold: 250,
    poses: [
      { t: 35, arms: [[-50, -50], [-55, -55]], legs: [[60, -35], [60, -35]], x: 95 },
      { t: 15, arms: [[150, 150], [145, 145]], legs: [[95, -40], [95, -40]], x: 135, lift: 52 },
      { t: 30, arms: [[80, 80], [75, 75]], legs: [[70, -40], [70, -40]], x: 160, lift: 30 },
      { t: 0, arms: [[0, 0], [0, 0]], legs: [[0, 0], [0, 0]], x: 170, lift: 30 },
    ],
  };

  F.medball = {
    nom: 'Lancer de medecine ball (ou squat-presse)', ou: 'Zone fonctionnelle : un medecine ball (ou deux haltères légers pour le squat-presse).', muscles: 'Jambes, épaules, cardio',
    reglage: ['Face à un mur, à 50 cm, ballon tenu contre la poitrine.'],
    etapes: ['Descends en squat, ballon contre la poitrine.', 'Remonte vite et, dans l\'élan, lance le ballon vers le haut du mur (ou pousse les haltères au-dessus de la tête).', 'Rattrape le ballon et redescends directement dans le squat suivant.'],
    cles: ['Les jambes donnent l\'élan, les bras finissent.', 'Dos droit en bas du squat.'],
    erreurs: ['Lancer seulement avec les bras.', 'Squat trop court.'],
    souffle: 'Souffle au lancer.',
    charge: 'Ballon de 4 à 6 kg, ou 2 × 6 à 8 kg en haltères.', facile: 'Ballon plus léger.', dur: 'Ballon plus lourd, cible plus haute.',
    props: [{ k: 'ball', at: 'hands' }],
    poses: [
      { t: 30, arms: [[25, 165], [20, 165]], legs: [[85, -45], [85, -45]], ax: 115 },
      { t: -5, arms: [[172, 172], [170, 170]], legs: [[0, 0], [0, 0]], ax: 115 },
    ],
  };

  F.jumpingjack = {
    nom: 'Jumping jacks', ou: 'N\'importe où.', muscles: 'Cardio, échauffement',
    reglage: ['Debout, pieds joints, bras le long du corps.'],
    etapes: ['Saute en écartant les pieds et en montant les bras au-dessus de la tête.', 'Resaute pour revenir pieds joints, bras le long du corps.'],
    cles: ['Atterris sur l\'avant du pied, genoux souples.'], erreurs: ['Atterrir talons et jambes raides.'],
    souffle: 'Respiration régulière.', charge: 'Poids du corps.', facile: 'Sans sauter, un pied après l\'autre.', dur: 'Plus vite.',
    move: 300, hold: 80,
    poses: [
      { front: true, t: 0, arms: [[10, 5], [-10, -5]], legs: [[2, 0], [-2, 0]], x: 120 },
      { front: true, t: 0, arms: [[150, 165], [-150, -165]], legs: [[16, 12], [-16, -12]], x: 120, lift: 4 },
    ],
  };

  // ======================= CARDIO =======================
  F.tapis = {
    nom: 'Tapis de course', ou: 'Zone cardio.', muscles: 'Cardio, jambes',
    reglage: [
      'Monte sur les bords du tapis (pas sur la bande) avant de démarrer.',
      'Accroche la pince de sécurité à ton short : si tu tombes, le tapis s\'arrête.',
      'Démarre, et règle d\'abord une vitesse de marche (5 km/h), puis monte petit à petit.',
      'Mets 1 % d\'inclinaison : ça compense l\'absence de vent et ressemble plus à courir dehors.',
    ],
    etapes: ['Cours au milieu de la bande, près de la console sans la toucher.', 'Change la vitesse avec les boutons + et -, ou les raccourcis de vitesse.', 'Pour récupérer pendant un fractionné : pose les pieds sur les bords, mains sur les poignées, puis remonte sur la bande en marchant d\'abord.', 'À la fin, ralentis jusqu\'à la marche avant d\'arrêter.'],
    cles: ['Regard droit devant, pas sur tes pieds ni sur l\'écran.', 'Petites foulées rapides.', 'Ne te tiens pas aux poignées pendant que tu cours.'],
    erreurs: ['Sauter sur la bande déjà rapide sans tenir les poignées.', 'Courir trop au fond du tapis.', 'Oublier la pince de sécurité.'],
    souffle: 'Footing : tu dois pouvoir parler. Fractionné : tu ne peux dire que quelques mots.',
    charge: 'Les vitesses sont dans la séance. Repère : palier 10 du Luc Léger = 13 km/h.',
    facile: 'Vitesse plus basse.', dur: 'Plus vite ou plus d\'inclinaison.',
    scene: [{ k: 'tread', x0: 40, x1: 196 }],
    move: 380, hold: 40,
    poses: [
      { t: 10, arms: [[45, 125], [-40, 60]], legs: [[35, -30], [-25, -85]], x: 110, lift: 12 },
      { t: 10, arms: [[-40, 60], [45, 125]], legs: [[-25, -85], [35, -30]], x: 110, lift: 12 },
    ],
  };

  F.rameur = {
    nom: 'Rameur (ou vélo)', ou: 'Zone cardio. Si ton club n\'a pas de rameur : vélo ou elliptique.', muscles: 'Tout le corps, cardio',
    reglage: ['Pieds dans les cale-pieds, sangle serrée sur le haut du pied.', 'Résistance (la molette sur le côté de la roue) vers 4 à 6.', 'Vélo : selle à hauteur de hanche quand tu es debout à côté.'],
    etapes: ['Départ : jambes pliées, bras tendus, buste légèrement penché en avant.', 'Pousse d\'abord avec les jambes.', 'Puis bascule le buste un peu en arrière.', 'Puis tire la poignée vers le bas de la poitrine.', 'Retour dans l\'ordre inverse : bras, buste, puis jambes.'],
    cles: ['Ordre jambes → buste → bras, puis bras → buste → jambes.', 'Dos droit, pas arrondi.', 'Le retour est plus lent que la poussée.'],
    erreurs: ['Tirer avec les bras avant d\'avoir poussé avec les jambes.', 'Dos rond.', 'Résistance au maximum (ce n\'est pas plus efficace).'],
    souffle: 'Souffle en poussant, inspire au retour.',
    charge: 'Résistance 4 à 6. Intensité « soutenue » : tu ne peux plus faire de phrases.',
    facile: 'Moins de cadence.', dur: 'Plus de cadence, pas plus de résistance.',
    scene: [{ k: 'line', p: [30, 175, 186, 175], w: 6 }, { k: 'line', p: [36, 175, 36, G], w: 4 }, { k: 'line', p: [182, 175, 182, G], w: 4 }, { k: 'circle', x: 200, y: 152, r: 18 }],
    props: [{ k: 'seat', at: 'hip', w: 26, dy: 7, back: true }, { k: 'pad', at: 'ankle0', ang: 160, len: 24, d: [80, 7], w: 6, back: true }, { k: 'cable', at: 'hand0', to: [200, 152] }],
    move: 700, hold: 150,
    poses: [
      { hip: [116, 160], t: 25, arms: [[35, 35], [33, 33]], legs: [[160, 20, 170], [160, 20, 170]] },
      { hip: [69, 160], t: -25, arms: [[-35, 110], [-35, 110]], legs: [[92, 92, 170], [92, 92, 170]] },
    ],
  };

  // ======================= MOBILITÉ =======================
  F.cheville = {
    nom: 'Mobilité chevilles, genou au mur', ou: 'Contre un mur ou un poteau.', muscles: 'Chevilles (aide à descendre en squat et à courir)',
    reglage: ['Face au mur, un pied devant, orteils à environ 10 cm du mur.', 'L\'autre pied derrière, mains sur le mur.'],
    etapes: ['Avance le genou avant pour toucher le mur, talon avant collé au sol.', 'Reviens, et répète.', 'Si c\'est facile, recule un peu le pied.'],
    cles: ['Le talon ne décolle jamais.', 'Le genou va dans l\'axe du 2e orteil.'], erreurs: ['Talon qui décolle.', 'Genou qui part vers l\'intérieur.'],
    souffle: 'Respire normalement.', charge: 'Aucune.', facile: 'Pied plus près du mur.', dur: 'Pied plus loin du mur.',
    scene: [{ k: 'wall', x: 181 }],
    poses: [
      { t: 0, arms: [[60, 150], [55, 150]], legs: [[30, 0], [-20, -20]], ax: 160 },
      { t: 6, arms: [[60, 150], [55, 150]], legs: [[45, -25], [-25, -35]], ax: 160 },
    ],
  };

  F['fente-basse'] = {
    nom: 'Fente basse (étirement des hanches)', ou: 'Zone stretch, genou sur un tapis.', muscles: 'Avant de la hanche (fléchisseurs), utiles pour courir',
    reglage: ['Un genou au sol sur un tapis, l\'autre pied devant, genou plié à 90°.'],
    etapes: ['Serre le fessier de la jambe arrière.', 'Avance doucement le bassin : tu sens l\'étirement devant la hanche arrière.', 'Tiens, respire, puis change de côté.'],
    cles: ['Buste droit, ne te cambre pas.', 'Fessier arrière serré.'], erreurs: ['Se cambrer au lieu d\'avancer le bassin.'],
    souffle: 'Respiration lente, relâche à chaque expiration.', charge: 'Aucune.', facile: 'Moins avancer.', dur: 'Lever le bras du côté étiré.',
    poses: [
      { t: 0, arms: [[-30, 60], [-30, 60]], legs: [[85, 0], [-10, -90, -90]], kg: true, ax: 140 },
      { t: -5, arms: [[-30, 60], [-30, 60]], legs: [[90, -10], [-25, -90, -90]], kg: true, ax: 140 },
    ],
  };

  F.pigeon = {
    nom: 'Pigeon (étirement des fessiers)', ou: 'Zone stretch, sur un tapis.', muscles: 'Fessiers, hanches',
    reglage: ['À quatre pattes, ramène un genou vers ta main du même côté, tibia replié devant toi au sol.', 'Allonge l\'autre jambe loin derrière.'],
    etapes: ['Redresse le buste, mains au sol.', 'Puis penche-toi doucement en avant sur la jambe pliée, sur les avant-bras.', 'Tiens et respire, puis change de côté.'],
    cles: ['Bassin bien droit, pas basculé sur le côté.', 'Aucune douleur au genou : si ça tire au genou, rapproche le pied de tes fesses.'], erreurs: ['Forcer sur le genou.'],
    souffle: 'Respiration lente.', charge: 'Aucune.', facile: 'Allongé sur le dos, cheville posée sur le genou opposé.', dur: 'Descendre plus bas.',
    poses: [
      { t: 30, arms: [[0, 0], [0, 0]], legs: [[70, -92, -90], [-80, -85, -90]], kg: true, hg: true, x: 110 },
      { t: 75, arms: [[0, 90], [0, 90]], legs: [[70, -92, -90], [-80, -85, -90]], kg: true, eg: true, x: 110 },
    ],
  };

  F['rot-thoracique'] = {
    nom: 'Rotations thoraciques au sol', ou: 'Zone stretch, sur un tapis.', muscles: 'Haut du dos (mobilité), épaules',
    reglage: ['Allongé sur le côté, genoux pliés à 90° devant toi.', 'Bras tendus devant, paumes l\'une contre l\'autre.', 'Vue de dessus sur le dessin.'],
    etapes: ['Ouvre le bras du dessus en grand arc, comme un livre qui s\'ouvre, jusqu\'à le poser de l\'autre côté.', 'Suis ta main du regard.', 'Reviens lentement.'],
    cles: ['Les genoux restent collés l\'un à l\'autre et au sol.', 'Mouvement lent.'], erreurs: ['Genoux qui se soulèvent.', 'Forcer en bout de mouvement.'],
    souffle: 'Expire en ouvrant.', charge: 'Aucune.', facile: 'Moins d\'amplitude.', dur: 'Tiens 3 secondes ouvert.',
    noGround: true, scene: [{ k: 'rect', x: 30, y: 60, w: 180, h: 110, rx: 10 }],
    move: 1200, hold: 400,
    poses: [
      { hip: [150, 115], t: -90, arms: [[0, 0], [2, 2]], legs: [[0, -90, -90], [2, -88, -90]] },
      { hip: [150, 115], t: -90, arms: [[-90, -90], [2, 2]], legs: [[0, -90, -90], [2, -88, -90]] },
      { hip: [150, 115], t: -90, arms: [[-178, -178], [2, 2]], legs: [[0, -90, -90], [2, -88, -90]] },
      { hip: [150, 115], t: -90, arms: [[-90, -90], [2, 2]], legs: [[0, -90, -90], [2, -88, -90]] },
    ],
  };

  F.ischios = {
    nom: 'Étirement des ischios, jambes tendues', ou: 'Zone stretch, sur un tapis.', muscles: 'Arrière des cuisses',
    reglage: ['Assis au sol, jambes tendues devant toi, pointes de pieds vers le plafond.'],
    etapes: ['Grandis-toi, dos droit.', 'Penche-toi en avant depuis les hanches, mains vers les pieds.', 'Va jusqu\'à sentir un étirement, sans douleur, et tiens.'],
    cles: ['Dos le plus droit possible : on avance le ventre vers les cuisses.', 'Genoux tendus mais pas verrouillés.'], erreurs: ['Arrondir le dos pour aller plus loin.', 'Donner des à-coups.'],
    souffle: 'À chaque expiration, descends un tout petit peu plus.', charge: 'Aucune.', facile: 'Genoux légèrement fléchis.', dur: 'Attraper les pieds.',
    poses: [
      { t: 0, arms: [[45, 45], [40, 40]], legs: [[90, 90, 180], [90, 90, 180]], sg: true, x: 80 },
      { t: 55, arms: [[85, 85], [82, 82]], legs: [[90, 90, 180], [90, 90, 180]], sg: true, x: 80 },
    ],
  };

  F['chat-vache'] = {
    nom: 'Dos rond / dos creux (chat-vache)', ou: 'Zone stretch, sur un tapis.', muscles: 'Mobilité du dos',
    reglage: ['À quatre pattes : mains sous les épaules, genoux sous les hanches.'],
    etapes: ['Dos rond : pousse le sol avec les mains, arrondis le dos vers le plafond, rentre le menton.', 'Dos creux : laisse descendre le ventre, relève la tête et les fesses.', 'Alterne lentement.'],
    cles: ['Mouvement lent, sur toute la longueur du dos.'], erreurs: ['Aller vite.', 'Bouger seulement la tête.'],
    souffle: 'Expire en dos rond, inspire en dos creux.', charge: 'Aucune.', facile: '—', dur: '—',
    move: 1100, hold: 300,
    poses: [
      { t: 90, sp: 12, hd: 30, arms: [[0, 0], [0, 0]], legs: [[0, -90, -90], [2, -90, -90]], hg: true, kg: true, x: 85 },
      { t: 90, sp: -9, hd: -30, arms: [[0, 0], [0, 0]], legs: [[0, -90, -90], [2, -90, -90]], hg: true, kg: true, x: 85 },
    ],
  };

  // ======================= CORRESPONDANCES =======================
  const PPA_ALL = ['suspension', 'banc', 'stepup', 'touchers', 'bearcrawl', 'tirage-corde', 'farmer'];
  const RULES = [
    [/^rotations :/, []],
    [/simulation ppa/, PPA_ALL],
    [/circuit étapes/, ['suspension', 'banc', 'stepup', 'touchers']],
    [/circuit 5 tours/, ['swing', 'burpee', 'medball', 'boxjump', 'jumpingjack']],
    [/gainage dynamique/, ['mountain', 'planche']],
    [/suspension/, ['suspension']],
    [/traction/, ['traction']],
    [/step-up/, ['stepup']],
    [/touchers/, ['touchers']],
    [/main sur main|poulie basse/, ['tirage-corde']],
    [/tirage horizontal/, ['tirage-horizontal']],
    [/farmer/, ['farmer']],
    [/bear crawl/, ['bearcrawl']],
    [/planche/, ['planche']],
    [/gainage latéral/, ['gainage-lateral']],
    [/squat au multipower/, ['squat']],
    [/roumain/, ['rdl']],
    [/presse/, ['presse']],
    [/fentes marchées/, ['fentes']],
    [/rowing/, ['rowing']],
    [/développé couché/, ['dc']],
    [/développé épaules/, ['dev-epaules']],
    [/rameur|vélo/, ['rameur']],
    [/tapis|footing|accélérations|30\/30|blocs|seuil|intervalles|rappels de vitesse|retour au calme|^échauffement$/, ['tapis']],
    [/chevilles/, ['cheville']],
    [/fléchisseurs/, ['fente-basse']],
    [/pigeon/, ['pigeon']],
    [/rotations thoraciques/, ['rot-thoracique']],
    [/ischios/, ['ischios']],
    [/chat-vache/, ['chat-vache']],
    [/suspension passive/, ['suspension']],
    [/squats au poids du corps/, ['squat-pdc', 'fentes']],
    [/pompes/, ['pompes']],
  ];
  function match(nom, type) {
    if (type === 'NAGE') return [];
    const n = String(nom).toLowerCase();
    for (const [re, ids] of RULES) if (re.test(n)) return ids;
    return [];
  }

  const GROUPES = [
    ['Parcours pro (PPA)', ['suspension', 'banc', 'stepup', 'touchers', 'bearcrawl', 'tirage-corde', 'farmer']],
    ['Jambes', ['squat-pdc', 'squat', 'rdl', 'presse', 'fentes']],
    ['Haut du corps', ['traction', 'dc', 'dev-epaules', 'tirage-horizontal', 'rowing', 'pompes']],
    ['Gainage', ['planche', 'gainage-lateral', 'mountain']],
    ['Circuit', ['swing', 'burpee', 'boxjump', 'medball', 'jumpingjack']],
    ['Cardio', ['tapis', 'rameur']],
    ['Mobilité', ['cheville', 'fente-basse', 'pigeon', 'rot-thoracique', 'ischios', 'chat-vache']],
  ];

  const BASES = {
    lexique: [
      ['Répétition (rép.)', 'Un mouvement complet : descendre puis remonter = 1 répétition.'],
      ['Série', 'Un bloc de répétitions d\'affilée. « 3 séries de 10 » = 10 répétitions, pause, 10, pause, 10.'],
      ['Repos', 'La pause entre deux séries. Lance le chrono ⏱ de la séance : ne la raccourcis pas, c\'est elle qui permet de bien faire la série suivante.'],
      ['« 2 reps en réserve »', 'Tu t\'arrêtes alors que tu pourrais encore en faire 2 propres. C\'est la bonne charge : ni trop facile, ni à l\'échec.'],
      ['Charge', 'Le poids utilisé. Sur les machines, le chiffre affiché ne vaut pas le même poids d\'une machine à l\'autre.'],
      ['Gainage', 'Serrer le ventre comme si on allait te donner un coup : ça protège le dos dès que tu portes du lourd.'],
    ],
    regles: [
      'La technique d\'abord : une charge plus légère bien faite fait plus progresser qu\'une lourde mal faite.',
      'Avant chaque exercice lourd, fais une série légère pour te chauffer.',
      'Choisir sa charge : prends léger à la 1re série. Si les répétitions sont trop faciles, monte un peu à la suivante. Note ce qui allait bien pour la prochaine fois.',
      'Pour progresser : quand toutes les séries sont réussies avec 2 répétitions en réserve, monte la charge un peu à la séance suivante (2 kg par haltère, 5 kg sur les jambes).',
      'Les courbatures les 2 à 3 premiers jours sont normales, surtout au début. Une douleur dans une articulation ne l\'est pas : arrête cet exercice.',
      'Sur une machine : règle le siège pour que l\'articulation qui travaille soit en face de l\'axe de la machine (souvent repéré par un point de couleur). Les réglages sont écrits sur l\'autocollant de la machine.',
      'Remets les haltères et les disques à leur place, et essuie le matériel avec ta serviette.',
      'Si tu ne sais pas régler une machine, demande à un coach du club : ils sont là pour ça.',
    ],
  };

  return { F, match, GROUPES, BASES };
})();

if (typeof module !== 'undefined') module.exports = FICHES; else window.FICHES = FICHES;
