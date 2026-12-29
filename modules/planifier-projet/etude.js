/* etude.js — l'exemple suivi dans tout le cours : l'étude d'un moteur de portail, le produit du module « Du besoin à la solution ».
   INVENTÉ POUR LE COURS : le client, l'équipe, les durées, les charges, les tarifs, les achats, les aléas et leurs suites. La page le dit.
   CALCULÉ ICI ou dans calcul.js : les dates, les marges, le chemin critique, les budgets, les courbes, les effets de chaque décision.
   Les textes de cours.js lisent ces résultats. Si tu changes une durée ou un coût, lance la page et relis les chapitres : voir README.md. */
{
const C = CALCUL;
/* l'équipe : nom, tarif par jour de travail (€), part du temps donnée à ce projet, image */
const gens = {
  cp: { n: 'Chef de projet', t: 400, a: .2, i: 'chef' },
  con: { n: 'Concepteur', t: 320, a: .8, i: 'concepteur' },
  cal: { n: 'Calculateur', t: 360, a: .8, i: 'calculateur' },
  ele: { n: 'Électronicien', t: 360, a: .6, i: 'electronicien' },
  ach: { n: 'Acheteur', t: 320, a: .4, i: 'acheteur' },
  tec: { n: 'Technicien d’essais', t: 280, a: .8, i: 'technicien' }
};
/* les lots, premier niveau du découpage */
const lots = [['Besoin', 'analyse'], ['Avant-projet', 'dossier'], ['Conception détaillée', 'mecanisme'], ['Prototype', 'montage'], ['Validation', 'essai']];
/* les 17 tâches. On saute I, J et O : on les confond avec 1, avec les jalons (J1, J2…) et avec 0.
   n nom, k nom court, kp nom dans une case du réseau si k est trop long, lot, r responsable, d durée, p antécédents, q charge en jours par personne, m achats [€, quoi], e trois estimations, f résultat, x la tâche est finie quand…, i image */
const taches = [
  { c: 'A', n: 'Analyser le besoin', k: 'Besoin', lot: 0, r: 'con', d: 5, p: [], q: { con: 4, cp: 1 }, e: [4, 5, 6], f: 'Analyse fonctionnelle', x: 'le client a relu les sept fonctions', i: 'analyse' },
  { c: 'B', n: 'Écrire le cahier des charges', k: 'Cahier des charges', kp: 'Cahier', lot: 0, r: 'con', d: 4, p: ['A'], q: { con: 3, cp: 1 }, e: [3, 3, 9], f: 'Cahier des charges', x: 'le client l’a signé', i: 'cahier' },
  { c: 'C', n: 'Comparer les solutions', k: 'Solutions', lot: 1, r: 'con', d: 8, p: ['B'], q: { con: 6, cal: 1 }, e: [6, 7, 14], f: 'FAST et calcul de la vis', x: 'chaque choix a sa raison ou son calcul', i: 'solutions' },
  { c: 'D', n: 'Consulter les fournisseurs', k: 'Devis', lot: 1, r: 'ach', d: 6, p: ['B'], q: { ach: 2 }, e: [4, 5, 12], f: 'Trois devis de motoréducteur', x: 'chaque devis donne un prix et un délai', i: 'devis' },
  { c: 'E', n: 'Rédiger l’avant-projet', k: 'Avant-projet', lot: 1, r: 'con', d: 3, p: ['C', 'D'], q: { con: 2, cp: 1 }, e: [2, 3, 4], f: 'Dossier d’avant-projet', x: 'le chef de projet l’a validé', i: 'dossier' },
  { c: 'F', n: 'Modéliser le mécanisme', k: 'Mécanisme', lot: 2, r: 'con', d: 10, p: ['E'], q: { con: 8 }, e: [8, 9, 16], f: 'Maquette : vis, écrou, paliers, tige', x: 'la tige fait toute sa course sans collision', i: 'mecanisme' },
  { c: 'G', n: 'Modéliser le corps', k: 'Corps', lot: 2, r: 'con', d: 6, p: ['F'], q: { con: 4.5 }, e: [4, 6, 8], f: 'Maquette : tube, bouchons, joints', x: 'l’ensemble se monte et se démonte à l’écran', i: 'corps' },
  { c: 'H', n: 'Vérifier par le calcul', k: 'Calcul', lot: 2, r: 'cal', d: 4, p: ['F'], q: { cal: 3 }, e: [3, 4, 5], f: 'Note de calcul', x: 'chaque pièce chargée a son coefficient de sécurité', i: 'maillage' },
  { c: 'K', n: 'Faire les plans', k: 'Plans', lot: 2, r: 'con', d: 6, p: ['G', 'H'], q: { con: 4.5 }, e: [5, 6, 7], f: 'Plans cotés et nomenclature', x: 'l’atelier peut usiner sans poser de question', i: 'plan' },
  { c: 'L', n: 'Recevoir le motoréducteur', k: 'Motoréducteur', kp: 'Moteur', lot: 3, r: 'ach', d: 30, p: ['E'], q: { ach: 1 }, m: [600, 'deux motoréducteurs'], e: [25, 29, 39], f: 'Deux motoréducteurs', x: 'ils sont livrés et contrôlés', i: 'livraison' },
  { c: 'M', n: 'Usiner les pièces', k: 'Usinage', lot: 3, r: 'con', d: 10, p: ['K'], q: { con: 1 }, m: [4600, 'usinage chez un sous-traitant'], e: [8, 9, 16], f: 'Pièces du prototype', x: 'les cotes importantes sont mesurées', i: 'usinage' },
  { c: 'N', n: 'Concevoir la carte', k: 'Carte', lot: 2, r: 'ele', d: 10, p: ['E'], q: { ele: 6 }, m: [620, 'circuit et composants'], e: [7, 10, 13], f: 'Carte de commande', x: 'elle alimente un moteur sur la table', i: 'carte' },
  { c: 'P', n: 'Programmer la commande', k: 'Programme', lot: 2, r: 'ele', d: 5, p: ['N'], q: { ele: 3 }, e: [3, 4, 11], f: 'Programme de commande', x: 'le moteur s’arrête quand le courant dépasse le seuil', i: 'programme' },
  { c: 'Q', n: 'Préparer le banc d’essai', k: 'Banc d’essai', lot: 3, r: 'tec', d: 8, p: ['E'], q: { tec: 6 }, m: [1400, 'profilés et capteur d’effort'], e: [6, 7, 14], f: 'Banc d’essai', x: 'il mesure un effort connu à 2 % près', i: 'banc' },
  { c: 'R', n: 'Monter le prototype', k: 'Montage', lot: 3, r: 'tec', d: 3, p: ['L', 'M', 'P'], q: { tec: 3, con: 1.5, ele: 1 }, m: [300, 'roulements, joints et visserie'], e: [2, 3, 4], f: 'Prototype', x: 'la tige sort et rentre dix fois', i: 'montage' },
  { c: 'S', n: 'Essayer le prototype', k: 'Essais', lot: 4, r: 'tec', d: 10, p: ['R', 'Q'], q: { tec: 8, con: 2, ele: 1 }, m: [1500, 'laboratoire : étanchéité et choc'], e: [7, 9, 17], f: 'Rapport d’essais', x: 'chaque fonction a sa mesure', i: 'essai' },
  { c: 'T', n: 'Livrer le dossier final', k: 'Dossier final', lot: 4, r: 'con', d: 5, p: ['S'], q: { con: 4, cp: 1 }, e: [4, 5, 6], f: 'Dossier de définition', x: 'le client l’a accepté', i: 'livre' }
];
const T = Object.fromEntries(taches.map(t => [t.c, t]));
const paie = t => Object.entries(t.q).reduce((s, [g, j]) => s + gens[g].t * j, 0), achat = t => (t.m ? t.m[0] : 0);
taches.forEach(t => { t.paie = paie(t); t.achat = achat(t); t.b = t.paie + t.achat; });
/* le pilotage dure autant que le projet : une demi-journée du chef de projet par semaine, pendant 14 semaines */
const pilotage = { n: 'Piloter l’étude', j: 7, b: 7 * gens.cp.t };
const promis = 75, enveloppe = 40000, debut = '2027-01-04', cal = C.calendrier(debut);

/* le planning de référence, puis la même étude telle qu'elle s'est vraiment passée */
const avec = (ch = {}, liens = {}) => taches.map(t => ({ ...t, d: ch[t.c] === undefined ? t.d : ch[t.c], p: liens[t.c] || t.p }));
const ref = C.reseau(taches);
/* jour 40 : D a pris 1 jour de plus et Q 2 jours (leurs marges ont absorbé), F 3 jours de plus, et le fournisseur annonce 6 jours de retard sur L */
const reel40 = { D: 7, Q: 10, F: 13, L: 36 };
/* les décisions possibles : ce que chacune change, son coût, son risque */
const actions = [
  { c: 'usinage', n: 'Usinage en urgence', e: 'M passe de 10 à 6 jours', d: { M: 6 }, eu: 1200, i: 'usinage', r: 'Le sous-traitant fait passer nos pièces devant les autres, et il le facture.' },
  { c: 'transport', n: 'Transport express', e: 'L gagne 4 jours de route', d: { L: 32 }, eu: 180, i: 'livraison', r: 'Le colis voyage en un jour au lieu de cinq. Rien ne change dans l’étude.' },
  { c: 'chevauche', n: 'Usiner en deux lots', e: 'M commence 4 jours avant la fin de K', l: { M: [{ t: 'K', l: 'FD', j: -4 }] }, eu: 0, i: 'plan', r: 'Les plans de la vis, de l’écrou et de la tige sont figés : on les lance sans attendre ceux du corps. S’ils changent, on refait les pièces.' },
  { c: 'renfort', n: 'Un deuxième dessinateur', e: 'K passe de 6 à 4 jours', d: { K: 4 }, eu: 960, i: 'dossier', r: 'Il doit d’abord apprendre le projet, et le concepteur s’arrête pour lui expliquer.' },
  { c: 'essais', n: 'Raccourcir les essais', e: 'S passe de 10 à 6 jours', d: { S: 6 }, eu: 0, i: 'essai', r: 'On livre sans le rapport du laboratoire : la pluie et le choc ne sont pas essayés. La qualité paie le retard.', non: 1 }
];
/* effet d'un ensemble d'actions au jour 40 */
const decide = L => { const A = actions.filter(a => L.includes(a.c)), X = C.reseau(avec(Object.assign({}, reel40, ...A.map(a => a.d || {})), Object.assign({}, ...A.map(a => a.l || {})))); return { ...X, eu: A.reduce((s, a) => s + a.eu, 0) }; };
const choix = ['transport', 'chevauche'];
const j40 = C.reseau(avec(reel40)), apres = decide(choix);
/* la fin : une fuite au premier essai d'étanchéité, 2 jours de plus */
const fin = C.reseau(avec({ ...reel40, L: 32, S: 12 }, { M: [{ t: 'K', l: 'FD', j: -4 }] }));

/* ---------- l'argent ---------- */
const total = taches.reduce((s, t) => s + t.b, 0) + pilotage.b;
const part = (r, j) => Math.max(0, Math.min(1, (j - r.es) / r.d));
/* valeur planifiée au jour j : le budget de chaque tâche, étalé sur sa durée */
const VP = j => taches.reduce((s, t) => s + t.b * part(ref.R[t.c], j), 0) + pilotage.b * Math.min(1, j / ref.duree);
/* valeur acquise au jour j ≤ 40 : le même budget, mais avec l'avancement réel */
const VA = j => taches.reduce((s, t) => s + t.b * part(j40.R[t.c], j), 0) + pilotage.b * Math.min(1, j / ref.duree);
/* dépensé : F a coûté 2,5 jours de concepteur de plus, Q 250 € de profilés, et la facture de L (600 €) n'est pas encore arrivée */
const depense = { F: 2.5 * gens.con.t, Q: 250 };
const CR = j => taches.reduce((s, t) => { const p = part(j40.R[t.c], j); return s + (t.c === 'L' ? (p > 0 ? t.paie : 0) : (t.b + (depense[t.c] || 0)) * p); }, 0) + pilotage.b * Math.min(1, j / ref.duree);
/* le coût final : le budget, les dépassements de F et Q, le transport express, puis la fuite (2 jours de technicien, un second passage au laboratoire) */
const coutFinal = total + depense.F + depense.Q + 180 + 2 * gens.tec.t + 450;

window.ETUDE = {
  gens, lots, taches, T, pilotage, promis, enveloppe, debut, cal, avec, ref, reel40, j40, apres, fin, actions, choix, decide, total, provision: enveloppe - total, VP, VA, CR, part, coutFinal,
  jalons: [
    { c: 'J1', n: 'Cahier des charges validé', k: 'Cahier des charges', a: 'B', v: 'Client', q: 'Est-ce bien ce que le client demande ?' },
    { c: 'J2', n: 'Avant-projet validé', k: 'Avant-projet', a: 'E', v: 'Chef de projet et client', q: 'Garde-t-on cette solution ? Peut-on commander ?' },
    { c: 'J3', n: 'Plans validés', k: 'Plans', a: 'K', v: 'Chef de projet', q: 'Peut-on dépenser 4 600 € d’usinage ?' },
    { c: 'J4', n: 'Prototype monté', k: 'Prototype', a: 'R', v: 'Chef de projet', q: 'Le prototype est-il prêt pour les essais ?' },
    { c: 'J5', n: 'Étude livrée', k: 'Livraison', a: 'T', v: 'Client', q: 'Toutes les fonctions sont-elles prouvées ?' }
  ],
  /* les risques : ce qui peut arriver, tâche touchée, probabilité, jours perdus, coût, ce qu'on fait avant */
  risques: [
    ['La vis ou le moteur est à redimensionner', 'F', .2, 4, 4000, 'Faire relire le calcul par le calculateur avant de modéliser.'],
    ['Le motoréducteur arrive en retard', 'L', .3, 5, 1000, 'Commander le lendemain de J2, et appeler le fournisseur chaque semaine.'],
    ['Une pièce est à refaire au montage', 'R', .3, 4, 2000, 'Mesurer les cotes importantes chez l’usineur, avant la livraison.'],
    ['Le prototype prend l’eau au premier essai', 'S', .4, 3, 1500, 'Commander deux jeux de joints, et réserver un second passage au laboratoire.'],
    ['Le concepteur est absent une semaine', 'G', .1, 3, 2000, 'Ranger les maquettes sur le serveur, jamais sur son poste.']
  ]
};
}
