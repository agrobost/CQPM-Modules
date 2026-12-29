/* diagrammes.js — les trois diagrammes du cours (DIA) : l'organigramme des tâches, le réseau PERT, le Gantt.
   Ils ne contiennent aucun calcul : ils dessinent ce que CALCUL et ETUDE leur donnent. Toutes les fonctions renvoient { h, k } pour DES.toile. */
{
const { n, larg, mot, bloc, rect, trait, losange, lien, image, pastille } = DES, E = ETUDE, T = E.T;
const num = (x, d = 0) => K.num(x, d);

/* ==================== le réseau PERT ====================
   Une case : début tôt | durée | fin tôt, puis le code et le nom, puis début tard | marge | fin tard.
   o : { r: réseau calculé, tot: nombre de cases où montrer les dates tôt (dans l'ordre de calcul), tard: idem au retour, crit: montrer le chemin critique, sel: tâche mise en avant, vu: tâches regardées } */
const GRAND = { A: [0, 0], B: [1, 0], C: [2, 0], D: [2, 1], E: [3, 0], F: [4, 0], G: [5, 0], H: [5, 1], K: [6, 0], M: [7, 0], L: [5.5, 2], N: [4.5, 3], P: [6, 3], Q: [5.5, 4], R: [8, 0], S: [9, 0], T: [10, 0] };
const PETIT = { A: [0, 0], B: [0, 1], C: [0, 2], D: [1, 2], E: [0, 3], F: [0, 4], G: [0, 5], H: [1, 5], K: [0, 6], M: [0, 7], L: [2, 5.5], N: [3, 4], P: [3, 5], Q: [3, 7], R: [0, 8.35], S: [0, 9.35], T: [0, 10.35] };
/* une case du réseau */
const cas = (x, y, w, h, t, r, o, tel) => {
  const cr = o.crit && r.crit, a = 23, f = tel ? 14 : 15, vt = o.tot === undefined || o.tot > o.ordre.indexOf(t.c), va = o.tard === undefined || o.tard > o.envers.indexOf(t.c), u = w / 3, sel = o.sel === t.c;
  const v = (i, bas, s, on, c = '') => (on ? mot(x + u * (i + .5), bas ? y + h - a / 2 + f * .36 : y + a / 2 + f * .36, num(s), f, 'md f6 ' + c) : '');
  return `<g data-t="${t.c}" class="cas${sel ? ' sel' : ''}${o.vu && !o.vu.includes(t.c) ? ' pale' : ''}">${rect(x, y, w, h, 'bt' + (cr ? ' cr' : ''), 7)}${trait(`M${n(x)} ${n(y + a)}H${n(x + w)}M${n(x)} ${n(y + h - a)}H${n(x + w)}M${n(x + u)} ${n(y)}V${n(y + a)}M${n(x + 2 * u)} ${n(y)}V${n(y + a)}M${n(x + u)} ${n(y + h - a)}V${n(y + h)}M${n(x + 2 * u)} ${n(y + h - a)}V${n(y + h)}`, 'gr' + (cr ? ' cr' : ''))}
  ${v(0, 0, r.es, vt)}${mot(x + w / 2, y + a / 2 + f * .36, num(t.d), f, 'md mu')}${v(2, 0, r.ef, vt)}${v(0, 1, r.ls, va)}${v(1, 1, r.mt, va, r.mt === 0 ? 'cl' : 'tl')}${v(2, 1, r.lf, va)}
  ${mot(x + w / 2, y + a + 19, t.c, 19, 'md ti ' + (cr ? 'cl' : 'tl'))}${mot(x + w / 2, y + h - a - 8, t.kp || t.k, 12.5, 'md')}${sel ? rect(x - 4, y - 4, w + 8, h + 8, 'cx', 10) : ''}</g>`;
};
const reseau = (w, o) => {
  const tel = w < 900, X = o.r, TT = o.t || E.taches, P = tel ? PETIT : GRAND, marge = tel ? 0 : 5;
  o = { ordre: X.ordre, envers: [...X.ordre].reverse(), ...o };
  const nc = tel ? 4 : 11, gx = tel ? 11 : 17, bw = (w - 2 * marge - (tel ? 7 : 0) - (nc - 1) * gx) / nc, bh = tel ? 90 : 94, gy = tel ? 25 : 26, haut = 6;
  const px = c => marge + P[c][0] * (bw + gx), py = c => haut + P[c][1] * (bh + gy), H = haut + (Math.max(...Object.values(P).map(p => p[1])) + 1) * (bh + gy) - gy + 8;
  const g = c => px(c), d = c => px(c) + bw, hh = c => py(c), b = c => py(c) + bh, mx = c => px(c) + bw / 2, my = c => py(c) + bh / 2;
  const crit = (a, z) => o.crit && X.R[a].crit && X.R[z].crit && Math.abs(X.R[a].ef - X.R[z].es) < 1e-9, k = [], sur = [];
  const L = (a, z, pts) => { const cr = crit(a, z), pale = o.vu && !(o.vu.includes(a) && o.vu.includes(z)); (cr ? sur : k).push(lien(pts, (cr ? 'cr' : '') + (pale ? ' pale' : '') + (o.sel && o.sel === z ? ' vif' : ''), 7, cr ? 10 : 8)); };
  if (tel) {
    const bus = c => b(c) + gy / 2 - 3, gd = w - 1.5;
    L('A', 'B', [[mx('A'), b('A')], [mx('B'), hh('B')]]);
    L('B', 'C', [[mx('B'), b('B')], [mx('C'), hh('C')]]); L('B', 'D', [[mx('B'), b('B')], [mx('B'), bus('B')], [mx('D'), bus('B')], [mx('D'), hh('D')]]);
    L('C', 'E', [[mx('C'), b('C')], [mx('E'), hh('E')]]); L('D', 'E', [[mx('D'), b('D')], [mx('D'), my('E')], [d('E'), my('E')]]);
    L('E', 'F', [[mx('E'), b('E')], [mx('F'), hh('F')]]);
    L('E', 'L', [[mx('E'), b('E')], [mx('E'), bus('E')], [mx('L'), bus('E')], [mx('L'), hh('L')]]); L('E', 'N', [[mx('E'), b('E')], [mx('E'), bus('E')], [mx('N'), bus('E')], [mx('N'), hh('N')]]);
    L('E', 'Q', [[mx('E'), b('E')], [mx('E'), bus('E')], [gd, bus('E')], [gd, my('Q')], [d('Q'), my('Q')]]);
    L('F', 'G', [[mx('F'), b('F')], [mx('G'), hh('G')]]); L('F', 'H', [[mx('F'), b('F')], [mx('F'), bus('F')], [mx('H'), bus('F')], [mx('H'), hh('H')]]);
    L('G', 'K', [[mx('G'), b('G')], [mx('K'), hh('K')]]); L('H', 'K', [[mx('H'), b('H')], [mx('H'), my('K')], [d('K'), my('K')]]);
    L('K', 'M', [[mx('K'), b('K')], [mx('M'), hh('M')]]); L('M', 'R', [[mx('M'), b('M')], [mx('R'), hh('R')]]);
    L('L', 'R', [[mx('L'), b('L')], [mx('L'), my('R') - 12], [d('R'), my('R') - 12]]); const gp = g('P') - gx / 2 - .5; L('P', 'R', [[mx('P'), b('P')], [mx('P'), b('P') + gy / 2], [gp, b('P') + gy / 2], [gp, my('R') + 12], [d('R'), my('R') + 12]]);
    L('R', 'S', [[mx('R'), b('R')], [mx('S'), hh('S')]]); L('Q', 'S', [[mx('Q'), b('Q')], [mx('Q'), my('S')], [d('S'), my('S')]]); L('S', 'T', [[mx('S'), b('S')], [mx('T'), hh('T')]]);
  } else {
    const D = (a, z) => L(a, z, [[d(a), my(a)], [g(z), my(z)]]), v1 = c => d(c) + 4.5;
    ['AB', 'BC', 'CE', 'EF', 'FG', 'GK', 'KM', 'MR', 'RS', 'ST', 'NP'].forEach(q => D(q[0], q[1]));
    const desc = (a, z) => L(a, z, [[d(a), my(a)], [v1(a), my(a)], [v1(a), my(z)], [g(z), my(z)]]);
    desc('B', 'D'); desc('F', 'H'); desc('E', 'L'); desc('E', 'N'); desc('E', 'Q');
    const mon = (a, z, dx) => L(a, z, [[d(a), my(a)], [dx, my(a)], [dx, b(z)]]);
    mon('D', 'E', mx('E')); mon('H', 'K', mx('K')); mon('L', 'R', mx('R') - 14); mon('P', 'R', mx('R') + 14); mon('Q', 'S', mx('S'));
  }
  /* la case expliquée, dans le coin resté libre */
  if (o.leg && !tel) { const q = legende(410); k.push(`<g transform="translate(${n(marge)} ${n(py('N') - 50)})">${q.k}</g>`); }
  return { h: H, k: k.join('') + sur.join('') + TT.map(t => cas(px(t.c), py(t.c), bw, bh, t, X.R[t.c], o, tel)).join('') };
};
/* la case expliquée, en grand */
const legende = w => {
  const W = Math.min(w, 460), x0 = (w - W) / 2, tel = W < 420, bw = W * .44, bh = 116, x = x0 + (W - bw) / 2, y = 34, a = 31, u = bw / 3, c = (tx, ty, t, s, cl) => mot(tx, ty, t, 14.5, cl) + (s ? mot(tx, ty + 17, s, 14.5, cl) : '');
  const cot = (W - bw) / 2;
  return { h: 186, k: rect(x, y, bw, bh, 'bt', 9) + trait(`M${x} ${y + a}H${x + bw}M${x} ${y + bh - a}H${x + bw}M${x + u} ${y}V${y + a}M${x + 2 * u} ${y}V${y + a}M${x + u} ${y + bh - a}V${y + bh}M${x + 2 * u} ${y + bh - a}V${y + bh}`, 'gr')
    + [[0, 0, '20'], [1, 0, '30'], [2, 0, '50'], [0, 1, '22'], [1, 1, '2'], [2, 1, '52']].map(([i, j, t]) => mot(x + u * (i + .5), j ? y + bh - 9 : y + 22, t, 19, 'md f6' + (i === 1 ? (j ? ' tl' : ' mu') : ''))).join('')
    + mot(x + bw / 2, y + bh / 2 + 2, 'L', 24, 'md ti tl') + mot(x + bw / 2, y + bh / 2 + 20, 'Moteur', 15, 'md')
    + c(x - 10, y + 13, 'Début', 'au plus tôt', 'fi') + c(x + bw + 10, y + 13, 'Fin', 'au plus tôt', '') + c(x - 10, y + bh - 20, 'Début', 'au plus tard', 'fi') + c(x + bw + 10, y + bh - 20, 'Fin', 'au plus tard', '')
    + mot(x + bw / 2, y - 12, 'Durée', 14.5, 'md') + mot(x + bw / 2, y + bh + 22, 'Marge totale', 14.5, 'md tl f6') };
};

/* ==================== le Gantt ====================
   L'axe est un vrai calendrier : les samedis, dimanches et jours fériés prennent de la place, les barres les traversent.
   o : { r: réseau à dessiner, t: tâches, base: réseau de référence à montrer dessous, jour: ligne de situation (jours ouvrés écoulés), marge, liens, tard: caler au plus tard, jalons, sel, fin: dernier jour montré, promis, codes: seulement ces tâches, compact } */
const gantt = (w, o) => {
  const X = o.r, cal = o.cal || E.cal, TT = (o.t || E.taches).filter(t => !o.codes || o.codes.includes(t.c)), tel = w < 700, GL = tel ? (o.gl || 30) : (o.gl || 236), DR = tel ? 4 : 12, fin = o.fin || 79, lh = o.lh || (tel ? 38 : 32), bh = o.base ? 13 : tel ? 15 : 19, tete = tel ? 46 : 52;
  const j0 = cal.ecart(cal.date(1)), jN = cal.ecart(cal.date(Math.ceil(fin))) + 1, u = (w - GL - DR) / (jN - j0);
  const jx = q => GL + (q - j0) * u, deb = v => { const e = Math.floor(v + 1e-9); return jx(cal.ecart(cal.date(e + 1)) + (v - e)); }, bout = v => { const e = Math.ceil(v - 1e-9) || 1; return jx(cal.ecart(cal.date(e)) + 1 - (e - v)); };
  const h1 = tete + TT.length * lh, k = [], y = i => tete + i * lh, H = h1 + (o.promis ? (tel ? 40 : 30) : 8) + (o.jour !== undefined && o.jour > 0 ? 0 : 0);
  /* week-ends, jours fériés, semaines, mois */
  const d0 = cal.date(1); let m = -1, nom = '';
  for (let q = j0; q < jN; q++) {
    const d = CALCUL.plus(d0, q), s = d.getUTCDay();
    if (s === 6) nom += `M${n(jx(q))} ${tete}H${n(jx(Math.min(jN, q + 2)))}V${h1}H${n(jx(q))}Z`; else if (s && !cal.ouvre(d)) k.push(rect(jx(q), tete, u, h1 - tete, 'fe', 0));
    if (d.getUTCMonth() !== m) { m = d.getUTCMonth(); let e = q; while (e < jN && CALCUL.plus(d0, e).getUTCMonth() === m) e++; const la = (e - q) * u, nm = CALCUL.MS[m]; if (la > larg(nm, tel ? 13.5 : 15, 600) + 6) k.push(mot(jx(q) + 5, 15, nm[0].toUpperCase() + nm.slice(1), tel ? 13.5 : 15, 'f6')); if (q > j0) k.push(trait(`M${n(jx(q))} 2V${tete}`, 'fin')); }
    if (s === 1) { const pas = 7 * u < 25 ? (7 * u < 13 ? 4 : 2) : 1, sem = Math.round((q - j0) / 7); if (sem % pas === 0 && jx(q) + 14 < w) k.push(mot(jx(q) + 1.5, tete - 9, String(d.getUTCDate()), tel ? 12 : 13, 'mu')); }
  }
  k.unshift(trait(nom, 'we')); k.push(trait(`M0 ${tete}H${w}`, 'fin'));
  /* lignes et noms */
  let lot = -1;
  TT.forEach((t, i) => { if (i) k.push(trait(`M${tel ? 0 : t.lot !== TT[i - 1].lot ? 0 : GL} ${y(i)}H${w}`, 'fin')); });
  const barres = [], noms = [], li = [], ix = Object.fromEntries(TT.map((t, i) => [t.c, i]));
  TT.forEach((t, i) => {
    const r = X.R[t.c], cr = o.crit !== false && r.crit, s = o.tard ? r.ls : r.es, f = o.tard ? r.lf : r.ef, x1 = deb(s), x2 = bout(f), yb = y(i) + (o.base ? (tel ? 6 : 5) : tel ? 19 : (lh - bh) / 2), sel = o.sel === t.c, pale = o.vu && !o.vu.includes(t.c);
    let g = '';
    if (o.marge && r.mt > 0) g += o.tard ? rect(deb(r.es), yb + 2.5, x1 - deb(r.es), bh - 5, 'mg', 2) : rect(x2, yb + 2.5, bout(r.lf) - x2, bh - 5, 'mg', 2);
    if (o.base) { const b = o.base.R[t.c]; g += rect(deb(b.es), yb + bh + 2, bout(b.ef) - deb(b.es), 6, 'pr', 2); }
    g += rect(x1, yb, x2 - x1, bh, cr ? 'bp cr' : 'bb', 3.5);
    if (o.jour !== undefined) { const p = Math.max(0, Math.min(1, (o.jour - s) / t.d)); if (p > 0) g += rect(x1, yb + bh / 2 - 2.5, p === 1 ? x2 - x1 : bout(s + t.d * p) - x1, 5, 'fa', 2.5); }
    if (sel) g += rect(x1 - 4, yb - 4, x2 - x1 + 8, bh + 8, 'cx', 7);
    barres.push(`<g data-t="${t.c}" class="ba${pale ? ' pale' : ''}">${rect(0, y(i), w, lh, 'hit', 0)}${g}</g>`);
    if (tel) { /* le nom au-dessus de sa barre, ou à droite quand il y a la place */
      const nm = o.court ? t.k : t.n, la = larg(nm, 13, 400), dd = o.marge && !o.tard && r.mt > 0 ? bout(r.lf) : x2, xp = o.promis ? bout(o.promis) - 5 : w - 2, x = Math.min(x1, xp - la);
      noms.push(`<g class="${pale ? 'pale' : ''}">` + pastille(13, y(i) + lh / 2, t.c, cr, 11) + (o.base ? mot(dd + 6 + la < w ? dd + 6 : Math.max(GL, Math.min(deb(o.base.R[t.c].es), x1) - la - 6), yb + bh / 2 + 5, nm, 13, 'halo') : mot(x, y(i) + 14, nm, 13, 'halo')) + '</g>');
    } else noms.push(`<g class="${pale ? 'pale' : ''}">` + pastille(14, y(i) + lh / 2, t.c, cr, 11.5) + mot(34, y(i) + lh / 2 + 5.5, GL < 200 ? t.k : t.n, 15.5, '') + '</g>');
    /* un lien sort de la fin du premier, descend juste devant le second, et entre par sa gauche */
    if (o.liens) t.p.forEach(p => { const q = CALCUL.lien(p); if (ix[q.t] === undefined) return; const a = X.R[q.t], v = ix[q.t], cc = cr && a.crit && Math.abs(a.ef - r.es) < 1e-9 && !q.j, ya = y(v) + (o.base ? 5 : tel ? 19 : (lh - bh) / 2) + bh / 2, xa = bout(o.tard ? a.lf : a.ef), xs = x1 - 7, yz = yb + bh / 2; li.push(lien([...(xa < xs - 2 ? [[xa, ya]] : [[xs, ya + bh / 2]]), [xs, xa < xs - 2 ? ya : ya + bh / 2 + 1], [xs, yz], [x1, yz]], cc ? 'crf' : 'fi2', 3, 6)); });
  });
  /* jalons, ligne de situation, date promise */
  const J = o.jalons ? E.jalons.filter(q => ix[q.a] !== undefined).map(q => { const x = bout(o.tard ? X.R[q.a].lf : X.R[q.a].ef), yy = y(ix[q.a]) + (o.base ? 5 : tel ? 19 : (lh - bh) / 2) + bh / 2; return losange(x + (tel ? 4 : 1), yy, tel ? 7 : 9, 'jn bo') + (tel ? '' : mot(x + 10, yy - 5, q.c, 13, 'f7 halo')); }).join('') : '';
  let pr = '';
  if (o.promis) { const x = bout(o.promis), xf = bout(X.duree); if (x - xf > 2) pr += rect(xf, tete, x - xf, h1 - tete, 'rs', 0); pr += trait(`M${n(x)} ${tete - 5}V${h1 + 6}`, 'dp') + mot(x, h1 + 21, tel ? 'promis : ' + CALCUL.court(cal.date(o.promis)) : 'Date promise : ' + CALCUL.dit(cal.date(o.promis)), tel ? 13 : 14.5, 'f7 fi'); }
  let sit = ''; if (o.jour) { const x = bout(o.jour); sit = trait(`M${n(x)} ${tete - 5}V${h1 + 6}`, 'si') + (o.jourNom ? mot(x, h1 + 21, o.jourNom, tel ? 13 : 14.5, 'f7 md tl') : ''); }
  return { h: H, k: k.join('') + pr + li.join('') + barres.join('') + sit + J + noms.join(''), bout, deb };
};
window.DIA = { reseau, legende, gantt, cas };
}
