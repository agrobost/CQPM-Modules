/* portail.js — le produit étudié dans tout le cours : un moteur de portail, c'est-à-dire un vérin électrique qui pousse un vantail. Ici, ses calculs et ses FAST ; ce que l'étude décide est dans exemple.js.
   INVENTÉ POUR LE COURS : le client, les niveaux demandés, l'implantation, les notes de l'AMDEC.
   PRIS DANS UNE SOURCE (voir SOURCES dans entrainement.js) : le diamètre du fond de filet, le frottement huilé et la marge au flambage (Michaud-Chailly),
   le coefficient de forme d'une plaque face au vent (NASA), l'effort de choc admis (bpa), et la notice d'un vérin du commerce, pour comparer.
   Tout le reste est calculé ici : le texte et les dessins lisent ces calculs, aucun résultat n'est recopié à la main. */
{
const rad = Math.PI / 180;
const D = {
  /* implantation, en mm : gond en (0, 0) ; attache du pilier en (-B, A) ; attache du vantail en (D, c) quand il est fermé */
  A: 220, B: 100, D: 900, c: 60, larg: 2000, haut: 1500, temps: 20, vitesse: 18,
  rho: 1.225, cf: 1.28, ventM: 40, ventF: 60,        /* kg/m³, sans unité, km/h pendant la manœuvre, km/h portail fermé */
  Fm: 1500, Ff: 3300,                                /* efforts retenus, arrondis au-dessus : manœuvre, portail fermé (N) */
  pas: 4, mu: .10, E: 210000, L: 400, marge: 6,      /* mm, frottement huilé, MPa, longueur libre de la vis (mm), sécurité au flambage du fabricant */
  etaR: .94, nm: 3000                                /* rendement du réducteur à deux étages : 0,97 × 0,97 ; vitesse du moteur, tr/min */
};
/* l'implantation quand le vantail a tourné de a degrés ; A et B : place de l'attache du pilier, pour en essayer d'autres */
D.geo = (a, A = D.A, B = D.B) => { const t = a * rad, q = [D.D * Math.cos(t) - D.c * Math.sin(t), D.D * Math.sin(t) + D.c * Math.cos(t)], p = [-B, A], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return { p, q, l, bras: Math.abs(p[0] * q[1] - p[1] * q[0]) / l }; };
D.course = D.geo(0).l - D.geo(90).l;
/* le vent sur le vantail fermé : pression, effort, moment au gond, effort dans le vérin */
D.vent = v => { const p = .5 * D.rho * (v / 3.6) ** 2, F = p * D.cf * D.larg * D.haut / 1e6, M = F * D.larg / 2000, b = D.geo(0).bras / 1000; return { p, F, M, b, V: M / b }; };
/* une vis trapézoïdale à un filet, de diamètre d */
D.vis = d => { const d2 = d - D.pas / 2, d3 = d - D.pas - .5, al = Math.atan(D.pas / (Math.PI * d2)), ph = Math.atan(D.mu / Math.cos(15 * rad)), C = D.Fm * d2 / 2 * Math.tan(al + ph) / 1000, I = Math.PI * d3 ** 4 / 64, Fc = Math.PI ** 2 * D.E * I / D.L ** 2, eta = Math.tan(al) / Math.tan(al + ph), Pu = D.Fm * D.vitesse / 1000; return { d, d2, d3, al: al / rad, ph: ph / rad, tient: al < ph, C, I, Fc, s: Fc / D.Ff, eta, Pu, Pv: Pu / eta, Pm: Pu / eta / D.etaR, n: D.vitesse / D.pas * 60 }; };

window.PORTAIL = { D,
  milieux: {
    pluie: ['Pluie', [0, 0], 'pluie'], vent: ['Vent', [1, 0], 'vent'], personnes: ['Personnes autour', [2, 0], 'securite'],
    utilisateur: ['Utilisateur', [0, 1], 'conducteur'], vantail: ['Vantail', [2, 1], 'vantail'], budget: ['Budget', [0, 2], 'budget'], pilier: ['Pilier', [1, 2], 'pilier'], secteur: ['Secteur 230 V', [2, 2], 'prise']
  },
  /* fonctions : code, nom court pour le bord du FAST, texte, milieux, critère principal et niveau, ce que le FAST en fait */
  fonctions: [
    { c: 'FP1', n: 'Déplacer le vantail', t: 'Déplacer le vantail quand l’utilisateur le commande', m: ['utilisateur', 'vantail'], k: 'Ouverture à 90° en 20 s au plus, avec un vent de 40 km/h', f: 'Un FAST. C’est le plus gros : il donne le moteur, le réducteur, la vis et la tige.' },
    { c: 'FP2', n: 'Ouvrir à la main sans secteur', t: 'Laisser l’utilisateur ouvrir à la main quand le secteur est coupé', m: ['utilisateur', 'secteur'], k: 'Avec une clé, sans autre outil', f: 'Un FAST. Il ajoute un axe à clé que FP1 ne demandait pas.' },
    { c: 'FC1', n: 'Garder le vantail fermé', t: 'Garder le vantail fermé malgré le vent', m: ['vent'], k: 'Vent de 60 km/h, moteur à l’arrêt', f: 'Un FAST. Il oblige la vis à être irréversible et assez grosse.' },
    { c: 'FC2', n: 'Résister à la pluie', t: 'Résister à la pluie', m: ['pluie'], k: 'IP44 : protégé contre les projections d’eau de tous les côtés', f: 'Un FAST. Il donne les joints et le presse-étoupe.' },
    { c: 'FC3', n: 'Ne blesser personne', t: 'Ne blesser personne', m: ['personnes'], k: 'Effort de choc : 400 N au plus, pendant 0,75 s au plus', f: 'Un FAST. Il donne la détection d’obstacle.' },
    { c: 'FC4', n: 'Se fixer au pilier', t: 'Se fixer sur un pilier existant', m: ['pilier'], k: 'Rattraper 10 mm d’écart sur le pilier', f: 'Un petit FAST. Il donne une platine réglable.' },
    { c: 'FC5', n: 'Respecter le budget', t: 'Respecter le budget', m: ['budget'], k: 'Coût de fabrication : 90 € au plus', f: 'Pas de FAST. Aucune pièce ne « respecte un budget » : cette contrainte sert à choisir entre deux solutions.' }
  ],
  /* les solutions : nom, image de pieces.js, ce qui compte pour ce produit */
  sol: {
    moteurCC: ['Moteur 24 V à courant continu', 'Son courant augmente avec l’effort : on détecte un obstacle sans capteur de plus. Une batterie peut le nourrir.'],
    moteurAC: ['Moteur asynchrone 230 V', 'Robuste, mais du 230 V dehors, et l’effort se mesure mal.'],
    epicyclo: ['Train épicycloïdal', 'Dans l’axe du moteur : tout tient dans un tube. Rendement de 95 à 98 % par étage.'],
    roueVis: ['Roue et vis sans fin', 'Grand rapport en un étage, mais le moteur part sur le côté et le rendement tombe entre 40 et 90 %.'],
    paralleles: ['Engrenages droits', 'Bon rendement, mais trois étages décalés : le tube grossit.'],
    visTr: ['Vis trapézoïdale', 'Rendement faible, mais elle tient la charge moteur arrêté : FC1 est servie en même temps.'],
    visBilles: ['Vis à billes', 'Rendement de 85 à 95 %, mais le vent la fait tourner : il faut ajouter un frein.'],
    cremaillere: ['Pignon et crémaillère', 'Bon rendement, mais ses dents restent à l’air libre, et le vent la repousse aussi.'],
    roulement: ['Roulement à billes', 'Il centre la vis, et la retient quand elle tire le vantail.'],
    butee: ['Butée à billes', 'Elle encaisse la poussée du vent, 3 300 N dans l’axe.'],
    obliques: ['Deux roulements à contact oblique', 'Ils font les deux rôles, mais coûtent plus cher et se règlent au montage.'],
    bague: ['Bague lisse en bronze', 'Simple, étroite, elle supporte la poussière. La tige avance lentement : l’échauffement reste faible.'],
    douille: ['Douille à billes', 'Presque sans frottement, mais elle craint la poussière et demande une tige trempée.'],
    chape: ['Chape et axe', 'Un pivot vertical de chaque côté. Il laisse le vérin suivre le vantail et empêche la tige de tourner.'],
    rotule: ['Rotule', 'Elle accepte un vantail qui s’affaisse, mais la tige pourrait tourner avec la vis.'],
    codeur: ['Compter les tours du moteur', 'Un aimant et un capteur derrière le moteur : on sait où est la tige et on ralentit avant la fin.'],
    butoir: ['Butoir au sol', 'Il arrête le vantail même si l’électronique se trompe. Les deux vont ensemble.'],
    finCourse: ['Interrupteurs de fin de course', 'Deux capteurs et deux câbles de plus dans un tube étroit.'],
    axeCle: ['Axe de chape à clé', 'La clé libère l’axe, on le retire, et le vantail est libre. Le vérin reste accroché au pilier.'],
    crabots: ['Débrayage à crabots', 'Il sépare la vis du moteur. Mais une vis irréversible bloque encore, même seule : le vantail ne bouge pas.'],
    cle: ['Serrure à clé', 'Sans la clé, un passant ne peut pas retirer l’axe.'],
    cmdFrein: ['Sortie de commande du frein', 'Elle alimente le frein pendant tout le mouvement.'],
    batterie: ['Batterie de secours 24 V', 'Elle ouvre quelques fois sans secteur. En option : la clé suffit pour tenir FP2.'],
    frein: ['Frein à manque de courant', 'Il bloque dès que le courant s’arrête. Inutile avec une vis irréversible.'],
    serrure: ['Serrure électrique', 'Elle verrouille le vantail dans le sol. À ajouter au-delà de 60 km/h.'],
    visGrosse: ['Vis Tr 20 × 4', 'Assez grosse pour ne pas plier sous 3 300 N. Le calcul est plus haut.'],
    visFine: ['Vis Tr 16 × 4', 'Plus légère, mais trop fine : 3,4 fois l’effort, au lieu des 6 fois demandées.'],
    goupille: ['Goupille', 'On la tire en une seconde, mais un passant aussi.'],
    soufflet: ['Soufflet en caoutchouc', 'Il couvre toute la tige, mais il se perce et prend de la place une fois replié.'],
    pate: ['Pâte à joint', 'Étanche, mais à nettoyer et à refaire à chaque démontage.'],
    passeFil: ['Passe-fil en caoutchouc', 'Il protège le câble du bord du trou, mais l’eau passe et rien ne retient le câble.'],
    etanche: ['Corps totalement fermé', 'Quand l’air refroidit, il se contracte et aspire l’eau par le moindre défaut.'],
    feu: ['Feu clignotant', 'Il prévient, mais il ne voit personne. À ajouter, jamais seul.'],
    solaire: ['Panneau solaire', 'Utile là où il n’y a pas de secteur. Ici, il servirait trop peu pour son prix.'],
    racleur: ['Joint racleur', 'Sa lèvre essuie la tige à chaque retour.'],
    torique: ['Joints toriques', 'Écrasés entre le tube et ses deux bouchons.'],
    presse: ['Presse-étoupe', 'Il serre le câble et bouche le trou.'],
    purge: ['Trou de purge en bas', 'L’humidité de l’air se condense dedans : il faut la laisser sortir.'],
    courant: ['Limiter le courant du moteur', 'Un obstacle fait monter le courant : au seuil, le moteur s’arrête et repart en arrière.'],
    cellules: ['Cellules photoélectriques', 'Elles voient une personne avant le contact.'],
    bord: ['Bord sensible', 'Un profilé qui s’écrase et coupe le moteur. Demandé quand l’effort reste trop grand.'],
    limiteur: ['Limiteur de couple à friction', 'Il patine tout seul, mais il s’use et se dérègle.'],
    platine: ['Platine à trous oblongs', 'On règle, puis on serre : les trous rattrapent 10 mm d’écart.'],
    souder: ['Patte soudée', 'Solide, mais aucun réglage, et il faut un pilier en acier.']
  },
  /* un FAST par fonction : groupes [titre, [[fonction technique, lien, [[solution, 1 retenue | 0 écartée | 2 en option, raison si elle change]]]]] */
  fast: {
    FP1: [
      ['Produire l’énergie mécanique', [
        ['Changer le courant en rotation', 'OU', [['moteurCC', 1], ['moteurAC', 0]]],
        ['Réduire la vitesse, augmenter le couple', 'OU', [['epicyclo', 1], ['roueVis', 0], ['paralleles', 0]]]]],
      ['Pousser et tirer le vantail', [
        ['Transformer la rotation en translation', 'OU', [['visTr', 1], ['visBilles', 0], ['cremaillere', 0]]],
        ['Porter la vis et sa poussée', 'OU', [[['roulement', 'butee'], 1], ['obliques', 0]]],
        ['Guider la tige', 'OU', [['bague', 1], ['douille', 0]]],
        ['Transmettre l’effort au vantail', 'OU', [['chape', 1], ['rotule', 0]]]]],
      ['Savoir s’arrêter', [['Arrêter le mouvement au bon endroit', 'ET/OU', [['codeur', 1], ['butoir', 1], ['finCourse', 0]]]]]
    ],
    FP2: [['Rendre le vantail libre', [['Séparer le vantail de la vis', 'OU', [['axeCle', 1], ['crabots', 0], ['visBilles', 0, 'On pousserait le vantail sans clé, mais le vent aussi : FC1 l’interdit.']]], ['Réserver ce geste à l’utilisateur', 'OU', [['cle', 1], ['goupille', 0]]]]], ['Remplacer le secteur', [['Garder un peu d’énergie', 'ET/OU', [['batterie', 2], ['solaire', 0]]]]]],
    FC1: [['Bloquer la tige', [['Tenir quand le moteur est arrêté', 'ET/OU', [['visTr', 1], ['frein', 0], ['serrure', 2]]]]], ['Encaisser l’effort', [['Ne pas plier sous la poussée', 'OU', [['visGrosse', 1], ['visFine', 0]]]]]],
    FC2: [['Empêcher l’eau d’entrer', [['Étancher autour de la tige qui bouge', 'OU', [['racleur', 1], ['soufflet', 0]]], ['Étancher entre les pièces fixes', 'OU', [['torique', 1], ['pate', 0]]], ['Étancher autour du câble', 'OU', [['presse', 1], ['passeFil', 0]]]]], ['Laisser sortir l’humidité', [['Évacuer la condensation', 'OU', [['purge', 1], ['etanche', 0]]]]]],
    FC3: [['Éviter le contact', [['Voir une personne avant de la toucher', 'ET/OU', [['cellules', 1], ['feu', 2]]]]], ['Limiter le contact', [['Arrêter l’effort dès qu’il monte', 'ET/OU', [['courant', 1], ['bord', 2], ['limiteur', 0]]]]]],
    FC4: [['Tenir sur le pilier', [['Régler la position, puis la bloquer', 'OU', [['platine', 1], ['souder', 0]]]]]]
  },
  /* le FAST retenu de FP1 : [fonction technique, solution, repères du dessin, phrase de lecture, image] */
  retenu: [
    ['Changer le courant en rotation', 'Moteur 24 V', ['moteur'], 'un moteur 24 V', 'moteurCC'],
    ['Réduire la vitesse, augmenter le couple', 'Train épicycloïdal', ['reducteur'], 'un train épicycloïdal à deux étages', 'epicyclo'],
    ['Porter la vis et sa poussée', 'Roulement et butée', ['palier'], 'un roulement et une butée à billes', 'roulement'],
    ['Transformer la rotation en translation', 'Vis et écrou Tr 20 × 4', ['vis', 'ecrou'], 'une vis trapézoïdale et son écrou en bronze', 'visTr'],
    ['Guider la tige', 'Bague lisse', ['bague'], 'une bague lisse en bronze', 'bague'],
    ['Transmettre l’effort au vantail', 'Chape et axe', ['tige', 'chape', 'axe'], 'une tige, une chape et son axe', 'chape'],
    ['Arrêter le mouvement au bon endroit', 'Capteur de tours', ['codeur'], 'un capteur qui compte les tours du moteur', 'codeur']
  ]
};
}
