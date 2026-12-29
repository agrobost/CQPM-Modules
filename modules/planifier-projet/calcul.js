/* calcul.js — tous les calculs du module, sans aucun dessin : réseau, chemin critique, calendrier, coûts, valeur acquise, tirages au hasard.
   Les jours se comptent en jours ouvrés écoulés depuis le départ : 0 = le premier matin, 5 = le soir du cinquième jour.
   Une tâche : { c: code, d: durée, p: [antécédents] }. Un antécédent : 'E' (fin-début), ou { t: 'E', l: 'FD' | 'DD' | 'FF', j: décalage en jours }. */
{
const lien = x => (typeof x === 'string' ? { t: x, l: 'FD', j: 0 } : { l: 'FD', j: 0, ...x });

/* l'ordre de calcul : une tâche vient après tous ses antécédents. Renvoie null si le réseau tourne en rond. */
const ordre = T => {
  const reste = new Map(T.map(t => [t.c, t])), O = [];
  while (reste.size) {
    const pret = [...reste.values()].find(t => t.p.every(x => !reste.has(lien(x).t)));
    if (!pret) return null;
    O.push(pret); reste.delete(pret.c);
  }
  return O;
};

/* le réseau : l'aller donne les dates au plus tôt, le retour les dates au plus tard, la différence donne les marges */
const reseau = (T, fin) => {
  const O = ordre(T); if (!O) return null;
  const R = {};
  O.forEach(t => {
    let es = 0;
    t.p.map(lien).forEach(x => { const a = R[x.t], v = { FD: a.ef + x.j, DD: a.es + x.j, FF: a.ef + x.j - t.d }[x.l]; if (v > es) es = v; });
    R[t.c] = { c: t.c, d: t.d, es, ef: es + t.d, ls: 0, lf: Infinity, ml: Infinity, suiv: [] };
  });
  const duree = Math.max(0, ...O.map(t => R[t.c].ef)), butee = fin === undefined ? duree : fin;
  [...O].reverse().forEach(t => {
    const r = R[t.c]; if (r.lf === Infinity) r.lf = butee; if (r.ml === Infinity) r.ml = duree - r.ef;
    r.ls = r.lf - t.d; r.mt = r.ls - r.es; r.crit = Math.abs(r.mt - (butee - duree)) < 1e-9;
    t.p.map(lien).forEach(x => {
      const a = R[x.t]; a.suiv.push(t.c);
      a.lf = Math.min(a.lf, { FD: r.ls - x.j, DD: r.ls - x.j + a.d, FF: r.lf - x.j }[x.l]);
      a.ml = Math.min(a.ml, { FD: r.es - x.j - a.ef, DD: r.es - x.j - a.es, FF: r.ef - x.j - a.ef }[x.l]);
    });
  });
  return { R, duree, ordre: O.map(t => t.c), crit: O.filter(t => R[t.c].crit).map(t => t.c) };
};

/* tous les chemins du début à la fin, du plus long au plus court (liens fin-début) */
const chemins = T => {
  const P = Object.fromEntries(T.map(t => [t.c, t])), aSuite = new Set(T.flatMap(t => t.p.map(x => lien(x).t)));
  const monte = c => (P[c].p.length ? P[c].p.flatMap(x => monte(lien(x).t).map(k => [...k, c])) : [[c]]);
  return T.filter(t => !aSuite.has(t.c)).flatMap(t => monte(t.c)).map(k => ({ k, d: k.reduce((a, c) => a + P[c].d, 0) })).sort((a, b) => b.d - a.d);
};
/* le rang d'une tâche : 1 sans antécédent, sinon un de plus que son antécédent le plus avancé */
const rangs = T => { const N = {}; ordre(T).forEach(t => { N[t.c] = 1 + Math.max(0, ...t.p.map(x => N[lien(x).t])); }); return N; };

/* ---------- calendrier ---------- */
const iso = d => d.toISOString().slice(0, 10), jour = s => new Date(s + 'T12:00:00Z'), plus = (d, n) => new Date(d.getTime() + n * 864e5);
const paques = a => { const b = a % 19, c = Math.floor(a / 100), d = a % 100, e = Math.floor(c / 4), f = c % 4, g = Math.floor((c + 8) / 25), h = (19 * b + c - e - Math.floor((c - g + 1) / 3) + 15) % 30, i = Math.floor(d / 4), k = d % 4, l = (32 + 2 * f + 2 * i - h - k) % 7, m = Math.floor((b + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114; return new Date(Date.UTC(a, Math.floor(n / 31) - 1, n % 31 + 1, 12)); };
/* les onze jours fériés de France métropolitaine, cas général */
const feries = a => { const p = paques(a); return { [`${a}-01-01`]: 'Jour de l’An', [iso(plus(p, 1))]: 'Lundi de Pâques', [`${a}-05-01`]: 'Fête du Travail', [`${a}-05-08`]: 'Victoire de 1945', [iso(plus(p, 39))]: 'Ascension', [iso(plus(p, 50))]: 'Lundi de Pentecôte', [`${a}-07-14`]: 'Fête nationale', [`${a}-08-15`]: 'Assomption', [`${a}-11-01`]: 'Toussaint', [`${a}-11-11`]: 'Armistice de 1918', [`${a}-12-25`]: 'Noël' }; };
/* le calendrier d'un projet : date(n) = le n-ième jour ouvré, à partir de 1 */
const calendrier = debut => {
  const L = [], F = {}; let d = jour(debut), a = 0;
  const ouvre = x => { const y = x.getUTCFullYear(); if (y !== a) { a = y; Object.assign(F, feries(y)); } return x.getUTCDay() % 6 !== 0 && !F[iso(x)]; };
  const date = n => { while (L.length < n) { if (ouvre(d)) L.push(d); d = plus(d, 1); } return L[n - 1]; };
  return { date, ferie: x => (ouvre(x), F[iso(x)]), ouvre, ecart: x => Math.round((x - jour(debut)) / 864e5), jour1: jour(debut) };
};
const JS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'], MS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const quant = n => (n === 1 ? '1er' : String(n)), dit = d => `${JS[d.getUTCDay()]} ${quant(d.getUTCDate())} ${MS[d.getUTCMonth()]}`, court = d => `${d.getUTCDate()}/${String(d.getUTCMonth() + 1).padStart(2, '0')}`;

/* ---------- trois estimations : optimiste, probable, pessimiste ---------- */
const trois = ([o, m, p]) => ({ te: (o + 4 * m + p) / 6, s: (p - o) / 6 });
/* la loi bêta du PERT, de moyenne (o + 4m + p) ÷ 6 : densité, et tirage au hasard par deux lois gamma */
const formes = ([o, m, p]) => [1 + 4 * (m - o) / (p - o), 1 + 4 * (p - m) / (p - o)];
const densite = (e, x) => { const [a, b] = formes(e), u = (x - e[0]) / (e[2] - e[0]); return u <= 0 || u >= 1 ? 0 : u ** (a - 1) * (1 - u) ** (b - 1); };
const hasard = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const gamma = (k, r) => { const d = k - 1 / 3, c = 1 / Math.sqrt(9 * d); for (;;) { const x = Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()), v = (1 + c * x) ** 3; if (v > 0 && Math.log(1 - r()) < x * x / 2 + d - d * v + d * Math.log(v)) return d * v; } };
const tire = (e, r) => { if (e[2] === e[0]) return e[0]; const [a, b] = formes(e), x = gamma(a, r), y = gamma(b, r); return e[0] + (e[2] - e[0]) * x / (x + y); };
/* N projets tirés au hasard : la durée de chacun, et la part des tirages où chaque tâche est critique */
const tirages = (T, N, graine = 7) => {
  const r = hasard(graine), D = [], C = Object.fromEntries(T.map(t => [t.c, 0]));
  for (let i = 0; i < N; i++) { const X = reseau(T.map(t => ({ ...t, d: tire(t.e, r) }))); D.push(X.duree); T.forEach(t => { if (X.R[t.c].mt < 1e-6) C[t.c]++; }); }
  T.forEach(t => { C[t.c] /= N; });
  return { D: D.sort((a, b) => a - b), C, moins: j => { let n = 0; while (n < N && D[n] <= j) n++; return n / N; } };
};

window.CALCUL = { lien, ordre, reseau, chemins, rangs, calendrier, feries, iso, jour, plus, dit, court, quant, JS, MS, trois, densite, tirages };
}
