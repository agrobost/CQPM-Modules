/* moteur.js — les données de l'étude qui sert d'exemple : le moteur de portail des modules « Du besoin à la solution », « Planifier et piloter » et « Qualité et éco-conception ».
   INVENTÉ POUR LE COURS : le client, les niveaux demandés, l'équipe, les durées, les coûts, les notes de l'AMDEC, les mesures. La page le dit.
   CALCULÉ ICI : l'effort du vent, la vis, les dates. Les formules et les sources sont dans la fiche du module « Du besoin à la solution ».
   REPRIS SANS RECALCUL (voir README.md) : le bilan carbone vient de qualite-eco-conception/produit.js, le coût final et les jours de planifier-projet/etude.js. */
{
const rad = Math.PI / 180;
const D = { A: 220, B: 100, D: 900, c: 60, larg: 2000, haut: 1500, vitesse: 18, rho: 1.225, cf: 1.28, Fm: 1500, Ff: 3300, pas: 4, mu: .10, E: 210000, L: 400, marge: 6, etaR: .94 };
D.geo = a => { const t = a * rad, q = [D.D * Math.cos(t) - D.c * Math.sin(t), D.D * Math.sin(t) + D.c * Math.cos(t)], p = [-D.B, D.A], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return { p, q, l, bras: Math.abs(p[0] * q[1] - p[1] * q[0]) / l }; };
D.course = D.geo(0).l - D.geo(90).l;
D.duree = D.course / D.vitesse;
/* v en km/h → pression (Pa), effort au milieu du vantail (N), moment au gond (N·m), bras de levier (m), effort dans le vérin (N) */
D.vent = v => { const p = .5 * D.rho * (v / 3.6) ** 2, F = p * D.cf * D.larg * D.haut / 1e6, M = F * D.larg / 2000, b = D.geo(0).bras / 1000; return { p, F, M, b, V: M / b }; };
D.vis = d => { const d2 = d - D.pas / 2, d3 = d - D.pas - .5, al = Math.atan(D.pas / (Math.PI * d2)), ph = Math.atan(D.mu / Math.cos(15 * rad)), I = Math.PI * d3 ** 4 / 64, Fc = Math.PI ** 2 * D.E * I / D.L ** 2, eta = Math.tan(al) / Math.tan(al + ph), Pu = D.Fm * D.vitesse / 1000; return { d, d3, Fc, s: Fc / D.Ff, eta, C: D.Fm * d2 / 2 * Math.tan(al + ph) / 1000, Pm: Pu / eta / D.etaR, n: D.vitesse / D.pas * 60 }; };

/* ---------- le calendrier : jour(n) = le n-ième jour ouvré de l'étude, à partir de 1 (lundi 4 janvier 2027 ; lundi de Pâques le 29 mars) ---------- */
const FERIES = ['2027-03-29'], MOIS = ['janvier', 'février', 'mars', 'avril'], JS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const date = n => { const d = new Date(Date.UTC(2027, 0, 4)); for (let k = 1; k < n;) { d.setUTCDate(d.getUTCDate() + 1); if (d.getUTCDay() % 6 && !FERIES.includes(d.toISOString().slice(0, 10))) k++; } return d; };
const dit = n => { const d = date(n); return `${JS[d.getUTCDay()]} ${d.getUTCDate()} ${MOIS[d.getUTCMonth()]}`; };

window.MOTEUR = { D, date, dit,
  /* les sept fonctions : code, texte, ce qu'on mesure, niveau, limite, flexibilité */
  fonctions: [
    ['FP1', 'Déplacer le vantail', 'Temps d’ouverture, avec un vent de 40 km/h', '20 s', '25 s', 'F2'],
    ['FP2', 'Ouvrir à la main sans secteur', 'Temps pour libérer le vantail, avec une clé', '60 s', '120 s', 'F2'],
    ['FC1', 'Garder le vantail fermé', 'Vent, moteur à l’arrêt', '60 km/h', '50 km/h', 'F1'],
    ['FC2', 'Résister à la pluie', 'Indice de protection', 'IP44', 'IP43', 'F1'],
    ['FC3', 'Ne blesser personne', 'Effort de choc, pendant 0,75 s au plus', '400 N', 'aucune', 'F0'],
    ['FC4', 'Se fixer au pilier', 'Écart rattrapé', '10 mm', '5 mm', 'F2'],
    ['FC5', 'Respecter le budget', 'Coût de fabrication', '90 €', '100 €', 'F1']
  ],
  /* les tâches montrées sur le planning du rapport : nom, début et fin prévus, début et fin réels, en jours ouvrés écoulés (voir etude.js) */
  taches: [['Besoin', 0, 5, 0, 5], ['Cahier des charges', 5, 9, 5, 9], ['Solutions', 9, 17, 9, 17], ['Avant-projet', 17, 20, 17, 20], ['Mécanisme', 20, 30, 20, 33], ['Corps', 30, 36, 33, 39], ['Plans', 36, 42, 39, 45], ['Motoréducteur', 20, 50, 20, 52], ['Usinage', 42, 52, 41, 51], ['Montage', 52, 55, 52, 55], ['Essais', 55, 65, 55, 67], ['Dossier final', 65, 70, 67, 72]],
  fin: { prevu: 70, reel: 72, promis: 75, budget: 40000, cout: 39740 },
  /* coût de fabrication (€) : avant-projet, avec les vrais devis, après la platine pliée ; prix de vente et quantité par an */
  cout: { avant: 85, devis: 93, fin: 88, max: 90, billes: 98, bras: 95, vente: 130, serie: 2000 },
  /* le bilan sur dix ans, en kg de CO2e */
  co2: { total: 76.5, parts: [['Matière', 37.1], ['Utilisation', 21.7], ['Livraison et visite', 10.8], ['Fin de vie', 6.9]] },
  /* l'AMDEC : pièce, ce qui peut arriver, criticité avant, après */
  amdec: [['Limite de courant', 'Pousse trop fort sur une personne', 32, 8], ['Joint racleur', 'Laisse entrer l’eau', 27, 12], ['Écrou en bronze', 'S’use sans graisse', 24, 8], ['Axe à clé', 'Se grippe', 24, 8], ['Balais du moteur', 'S’usent', 18, 6]]
};
}
