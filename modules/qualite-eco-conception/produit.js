/* produit.js — le produit suivi dans tout le cours : un moteur de portail, c'est-à-dire un vérin électrique et son coffret de commande.
   INVENTÉ POUR LE COURS : le fabricant, les masses, les coûts, les notes de l'AMDEC, les retours du premier hiver, les mesures au froid, les durées de vie.
   PRIS DANS UNE SOURCE (voir SOURCES dans entrainement.js) : les émissions par kilo de matière, par kilowattheure et par kilomètre (ADEME, Ember),
   la quantité de roche par kilo de métal (USGS), la veille des moteurs du commerce, la limite légale de veille.
   Tout le reste est calculé ici : le texte et les dessins lisent ces calculs, aucun résultat n'est recopié à la main. */
{
const rad = Math.PI / 180, somme = (L, f) => L.reduce((a, x) => a + f(x), 0);

/* ---------- le vérin : la même implantation que dans le module « Du besoin à la solution » ---------- */
const D = {
  A: 220, B: 100, D: 900, c: 60, larg: 2000, haut: 1500, temps: 20, vitesse: 18,   /* mm, s, mm/s */
  Fm: 1500, Ff: 3300, Pm: 71, U: 24,             /* effort de manœuvre, portail fermé (N) ; moteur (W, V) */
  cyclesJour: 10, ans: 10, cout: 85, coutMax: 90 /* cycles par jour, durée visée, coût de fabrication (€) */
};
D.geo = a => { const t = a * rad, q = [D.D * Math.cos(t) - D.c * Math.sin(t), D.D * Math.sin(t) + D.c * Math.cos(t)], p = [-D.B, D.A], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return { p, q, l, bras: Math.abs(p[0] * q[1] - p[1] * q[0]) / l }; };
D.course = D.geo(0).l - D.geo(90).l;
D.duree = 2 * D.course / D.vitesse;              /* ouvrir et fermer, en secondes */
D.cycles = D.cyclesJour * 365 * D.ans;
D.kF = D.Fm / (D.Pm / D.U);                      /* effort du vérin par ampère, moteur chaud */
/* effort au bout du vantail (N), pour un courant I (A), au contact à la distance x (m) du gond */
D.bout = (I, x = D.larg / 1000) => I * D.kF * D.geo(0).bras / 1000 / x;

/* ---------- l'essai d'endurance : combien de vérins sans une seule panne ? R fiabilité, C confiance, m longueur de l'essai, b pente de Weibull ---------- */
const essai = (R, C, m = 1, b = 2) => { const n = Math.ceil(Math.log(1 - C) / Math.log(R) / m ** b - 1e-9), jours = D.cycles * m * D.duree * 2 / 86400; return { n, jours }; };

/* ---------- l'AMDEC. Notes de 1 à 4. pc = pièce du dessin en coupe. ap = notes après l'action. froid : la ligne ajoutée après le premier hiver ---------- */
const AMDEC = [
  { id: 'courant', p: 'Limite de courant', im: 'courant', pc: 'codeur', f: 'Arrêter l’effort sur un obstacle', c: 'Réglage changé à la pose', m: 'Le vérin pousse trop fort', e: 'Une personne est blessée', n: [4, 2, 4], a: 'Bloquer le réglage en usine et mesurer l’effort à la pose, avec un appareil.', ap: [4, 1, 2] },
  { id: 'racleur', p: 'Joint racleur', im: 'racleur', pc: 'racleur', f: 'Empêcher l’eau d’entrer', c: 'Lèvre coupée par le gel ou le gravier', m: 'L’eau entre dans le corps', e: 'Les roulements et le capteur s’abîment', n: [3, 3, 3], a: 'Percer un trou de purge en bas et rendre le joint remplaçable par l’avant.', ap: [2, 3, 2] },
  { id: 'ecrou', p: 'Écrou en bronze', im: 'visTr', pc: 'ecrou', f: 'Transformer la rotation en avance', c: 'Plus de graisse', m: 'Les filets s’usent', e: 'La tige se bloque, ou ne tient plus', n: [4, 2, 3], a: 'Graisser en usine et contrôler le jeu de la tige à chaque entretien.', ap: [4, 1, 2] },
  { id: 'axe', p: 'Axe à clé', im: 'axeCle', pc: 'axe', f: 'Ouvrir à la main sans secteur', c: 'Serrure grippée, car elle sert rarement', m: 'L’axe ne sort plus', e: 'Une personne reste enfermée pendant une coupure', n: [4, 2, 3], a: 'Axe en acier inoxydable, et essai de la clé écrit dans la notice d’entretien.', ap: [4, 1, 2] },
  { id: 'balais', p: 'Balais du moteur', im: 'moteurCC', pc: 'moteur', f: 'Amener le courant au rotor', c: 'Usure normale du charbon', m: 'Le moteur ne tourne plus', e: 'Le portail ne s’ouvre plus', n: [3, 2, 3], a: 'Choisir des balais prévus pour 36 500 cycles, et le prouver par l’essai d’endurance.', ap: [3, 1, 2] },
  { id: 'attache', p: 'Attache du pilier', im: 'souder', pc: 'attache', f: 'Tenir l’effort du vérin', c: 'Fatigue de la soudure', m: 'La soudure se fissure', e: 'Le vantail se libère et peut frapper quelqu’un', n: [4, 1, 3], a: 'Calculer la soudure en fatigue, et faire contrôler l’absence de fissure à l’entretien.', ap: [4, 1, 1] },
  { id: 'cable', p: 'Câble et presse-étoupe', im: 'presse', pc: 'presse', f: 'Amener le courant au vérin', c: 'Le câble frotte sur le pilier', m: 'L’isolant s’use', e: 'Court-circuit, le portail s’arrête', n: [3, 2, 2], a: 'Montrer la boucle à faire au câble sur la notice de pose.', ap: [3, 1, 2] },
  { id: 'capteur', p: 'Capteur de tours', im: 'codeur', pc: 'codeur', f: 'Savoir où est la tige', c: 'Humidité sur la petite carte', m: 'Le signal se perd', e: 'Le vantail tape dans le butoir', n: [3, 2, 2], a: 'Vernir la carte du capteur.', ap: [3, 1, 2] },
  { id: 'torique', p: 'Joint torique', im: 'torique', pc: 'torique', f: 'Garder la graisse dedans', c: 'Caoutchouc durci par l’âge', m: 'La graisse fuit', e: 'De la graisse tombe sur le sol', n: [2, 2, 3], a: 'Choisir un caoutchouc prévu pour dix ans dehors.', ap: [2, 1, 3] },
  { id: 'butee', p: 'Butée à billes', im: 'butee', pc: 'palier', f: 'Porter la poussée du vent', c: 'Chocs répétés du vantail', m: 'Les billes marquent leurs pistes', e: 'Du bruit et du jeu', n: [2, 2, 2], a: 'Rien à faire : on le note, et on surveille les retours.', ap: [2, 2, 2] }
];
const FROID = { id: 'graisse', p: 'Graisse de la vis', im: 'visTr', pc: 'vis', f: 'Laisser la vis tourner sans effort', c: 'Graisse trop épaisse par grand froid', m: 'La vis devient dure à tourner', e: 'Le portail s’arrête en route', n: [3, 4, 3], a: 'Changer de graisse, et essayer chaque vérin de série neuve à −20 °C.', ap: [3, 1, 1] };
const crit = n => n[0] * n[1] * n[2];

/* ---------- le premier hiver : 1 200 vérins vendus, 78 retours ---------- */
const HIVER = {
  vendus: 1200, matins: 22,
  retours: [['Arrêt en route', 46, 60], ['Eau dans le corps', 12, 180], ['Radio muette', 9, 15], ['Bruit', 6, 40], ['Câble abîmé', 5, 70]],  /* famille, nombre, coût moyen d'un cas en € */
  suivant: { vendus: 2600, matins: 9, arrets: 1 }
};
/* le courant demandé à vide selon la température : ancienne graisse, nouvelle graisse */
const COURANT = { seuil: 4.5, T: [20, 10, 0, -5, -10, -15, -20], avant: [1.2, 1.4, 1.9, 2.5, 3.5, 5.2, 7.6], apres: [1.2, 1.2, 1.3, 1.4, 1.5, 1.7, 1.9] };
const courant = (T, k = 'avant') => { const X = COURANT.T, Y = COURANT[k]; for (let i = 0; i < X.length - 1; i++) if (T <= X[i] && T >= X[i + 1]) return Y[i] + (Y[i + 1] - Y[i]) * (X[i] - T) / (X[i] - X[i + 1]); return T > X[0] ? Y[0] : Y[Y.length - 1]; };
/* température où le courant atteint le seuil s */
const arret = (s, k = 'avant') => { for (let T = 20; T >= -20; T -= .1) if (courant(T, k) >= s) return T; return null; };

/* ---------- les matières : émissions (kg de CO2e par kilo), incertitude, roche déplacée (kg par kilo de métal). Base Carbone de l'ADEME ; USGS ---------- */
const FE = {
  alu: { n: 'Aluminium', f: 7.803, r: .562, u: 30, roche: 7 }, acier: { n: 'Acier', f: 2.211, r: .938, u: 10, roche: 9 }, cuivre: { n: 'Cuivre et bronze', f: 1.445, r: 1.304, u: 50, roche: 513 },
  plast: { n: 'Plastique', f: 2.383, r: .202, u: 20 }, carte: { n: 'Carte électronique', f: 432, u: 50 }, carton: { n: 'Carton', f: .39, u: 30 }
};
const kwh = .0519, km = .256, camion = .0875 / 1000, bateau = .00554 / 1000, avion = .556 / 1000, pv = .0439, finvie = .802, evite = 1.669;
/* la nomenclature : pièce, partie (v vérin, c coffret, e emballage), matière, masse en kg (la carte en m²), dessin */
const PIECES = [
  { p: 'Tube, carter et nez', o: 'v', m: 'alu', kg: 2.0, d: ['tube', 'carter'] }, { p: 'Vis, tige, engrenages, axes', o: 'v', m: 'acier', kg: 2.9, d: ['vis', 'tige'] }, { p: 'Moteur : tôles et arbre', o: 'v', m: 'acier', kg: .8, d: ['moteur'] },
  { p: 'Moteur : fils', o: 'v', m: 'cuivre', kg: .2, d: ['moteur'] }, { p: 'Écrou et bague', o: 'v', m: 'cuivre', kg: .15, d: ['ecrou', 'bague'] }, { p: 'Joints et petits capots', o: 'v', m: 'plast', kg: .2, d: ['racleur'] },
  { p: 'Boîtier du coffret', o: 'c', m: 'plast', kg: .6, d: [] }, { p: 'Transformateur : tôles', o: 'c', m: 'acier', kg: .7, d: [] }, { p: 'Transformateur : fils', o: 'c', m: 'cuivre', kg: .3, d: [] },
  { p: 'Carte électronique', o: 'c', m: 'carte', kg: .1, m2: .02, d: [] }, { p: 'Emballage', o: 'e', m: 'carton', kg: .6, d: [] }
];
const co2 = (x, recycle = 0) => { const F = FE[x.m], q = x.m2 || x.kg; return q * (recycle && F.r ? F.f * (1 - recycle) + F.r * recycle : F.f); };
const masse = (o, m) => somme(PIECES.filter(x => (!o || x.o === o) && (!m || x.m === m)), x => x.kg);

/* ---------- les pays : grammes de CO2e par kWh. France : ADEME, mix moyen 2024. Les autres : Ember, 2025 ---------- */
const PAYS = [['Suède', 35], ['France', 51.9], ['Europe (27 pays)', 210], ['Allemagne', 330], ['Chine', 525], ['Pologne', 589]];

/* ---------- le bilan sur la vie du produit, en kg de CO2e. o = options ; sans option : la version 1, en France, dix ans ---------- */
const V1 = { veille: 4.5, ans: 10, g: 51.9, alu: 0, m2: .02, transfo: 1, carton: .6, visites: 1, trajet: 40, km: 800 };
const bilan = (o = {}) => {
  const q = { ...V1, ...o }, L = PIECES.map(x => x.m === 'carte' ? { ...x, m2: q.m2 } : x.p === 'Emballage' ? { ...x, kg: q.carton } : x).filter(x => q.transfo || !x.p.startsWith('Transfo')), kg = somme(L, x => x.kg);
  const matiere = somme(L, x => co2(x, x.m === 'alu' ? q.alu : 0)), mouvement = D.Pm * D.duree * D.cyclesJour * 365 * q.ans / 3.6e6, veille = q.veille * (8760 - D.duree * D.cyclesJour * 365 / 3600) * q.ans / 1000;
  const route = kg * q.km * camion, visite = q.visites * q.trajet * km, gr = q.solaire ? pv * 1000 : q.g, usage = (mouvement + veille) * gr / 1000, fin = kg * finvie;
  return { kg, matiere, route, visite, livrer: route + visite, mouvement, veille, elec: mouvement + veille, usage, uVeille: veille * gr / 1000, uMouv: mouvement * gr / 1000, fin, evite: kg * evite, total: matiere + route + visite + usage + fin, parAn: (matiere + route + visite + usage + fin) / q.ans };
};

/* ---------- le tube : trois façons d'avoir la même rigidité. E en MPa, rho en kg/dm³, d diamètre extérieur, e épaisseur, L longueur (mm) ---------- */
const tube = (d, e, L, E, rho, f) => { const i = d - 2 * e, I = Math.PI / 64 * (d ** 4 - i ** 4), kg = Math.PI / 4 * (d ** 2 - i ** 2) * L * rho / 1e6; return { d, e, I, EI: E * I, kg, co2: kg * f }; };
const TUBE = { alu: tube(62, 5, 500, 70000, 2.7, FE.alu.f), recycle: tube(62, 5, 500, 70000, 2.7, FE.alu.f * .25 + FE.alu.r * .75), acier: tube(62, 1.5, 500, 210000, 7.85, FE.acier.f) };

/* ---------- les pistes pour la version 2 : changement du bilan, surcoût (€), semaines d'essais ---------- */
const PISTES = [
  { id: 'veille', t: 'Remplacer le transformateur par une alimentation à découpage', b: { veille: .5, transfo: 0 }, dm2: .005, eur: 3, sem: 4, oblige: 'La loi : 0,50 W de veille au plus depuis le 9 mai 2025.', im: 'energie' },
  { id: 'graisse', t: 'Garder la graisse « grand froid »', b: {}, eur: .6, sem: 1, oblige: 'La correction du premier hiver, déjà appliquée à l’indice B.', im: 'graisse' },
  { id: 'alu', t: 'Prendre un aluminium recyclé à 75 %', b: { alu: .75 }, eur: 1, sem: 2, im: 'lingot' },
  { id: 'carte', t: 'Redessiner la carte, plus petite', b: {}, dm2: -.005, eur: -1, sem: 2, im: 'calcul' },
  { id: 'usure', t: 'Rendre l’écrou et les balais remplaçables, comme le racleur', b: { ans: 15, visites: 2 }, eur: 1, sem: 3, note: 'L’écrou est redessiné : il passe au bronze sans plomb, avant la date de 2027.', im: 'tournevis' },
  { id: 'carton', t: 'Alléger l’emballage de 200 g', b: { carton: .4 }, eur: -.1, sem: 1, im: 'carton' },
  { id: 'solaire', t: 'Ajouter un panneau solaire et une batterie', b: { solaire: 1 }, eur: 60, sem: 6, im: 'p:solaire' }
];
const version = ids => { const o = {}; let m2 = V1.m2, eur = D.cout, sem = 0; PISTES.filter(p => ids.includes(p.id)).forEach(p => { Object.assign(o, p.b); m2 += p.dm2 || 0; eur += p.eur; sem += p.sem; }); o.m2 = m2; return { o, eur, sem, ...bilan(o) }; };

/* ce que contient la version 2 du cours */
const CHOIX = ['veille', 'graisse', 'alu', 'carte', 'usure'];

window.PRODUIT = { CHOIX, D, essai, AMDEC, FROID, crit, HIVER, COURANT, courant, arret, FE, PIECES, co2, masse, PAYS, V1, bilan, TUBE, PISTES, version, f: { kwh, km, camion, bateau, avion, pv, finvie, evite } };
}
