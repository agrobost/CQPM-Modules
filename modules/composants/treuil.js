/* treuil.js — la ligne d'arbre qui sert de fil conducteur : une seule table de cotes (mm), lue par la vue 3D et par toutes les coupes.
   x = 0 au milieu du palier A (côté moteur) ; le pignon est à x = 25, le palier B à x = 130, comme dans le module Engrenages. */
{
const T = window.THREE, K = window.K, F = window.F, L = window.L = {};
L.Z = [[-68, -32, 9], [-32, 11, 10], [11, 40, 11], [40, 118, 14], [118, 124, 12.5], [124, 140, 10]];
L.GO = [[-7.3, -6, 9.5], [136, 137.3, 9.5]];
L.RA = [{ x0: -66, x1: -34, b: 6, t: 3.5 }, { x0: 11.5, x1: 39.5, b: 6, t: 3.5 }];
/* profils [[x, r]…] des pièces de révolution fixes */
L.CA = [[-20, 40], [-20, 17.5], [-13, 17.5], [-13, 12], [-10, 12], [-10, 18], [-6, 18], [-6, 21], [-10, 21], [-10, 22.5], [-11.51, 22.5], [-11.51, 25.4], [-10, 25.4], [-10, 40]];
L.CB = [[150, 0], [150, 40], [140, 40], [140, 21], [138, 21], [138, 18], [143, 18], [143, 0]];
/* paliers : murs du bâti en coupe [x0, x1, rayon d'alésage] */
L.MA = [[-10, 6, 21], [6, 8, 19]]; L.MB = [[122, 140, 21]];
L.H = 75; /* hauteur d'axe */
/* la nomenclature : repère, nom, référence, quantité, chapitre */
L.NOM = {
  arbre: [1, 'Arbre', 'C45, Ø 28 × 208', 1, 'arbre'], pignon: [2, 'Pignon', '18 dents, module 3, largeur 30', 1, 'clavette'], clavette: [3, 'Clavette du pignon', 'A 6 × 6 × 28', 1, 'clavette'],
  entretoise: [4, 'Entretoise', 'Ø 20 × Ø 25 × 4', 1, 'arret-axial'], roulA: [5, 'Roulement, palier fixe', '6004-2RSH', 1, 'choisir-roulement'], roulB: [5, 'Roulement, palier libre', '6004-2RSH', 1, 'monter-roulement'],
  circlip: [6, 'Circlips d’arbre', '20 × 1,2', 2, 'arret-axial'], bati: [7, 'Bâti', 'S235 soudé', 1, 'monter-roulement'], couvA: [8, 'Couvercle traversé', 'Ø 80, centrage Ø 42', 1, 'joints'], couvB: [9, 'Couvercle borgne', 'Ø 80, centrage Ø 42', 1, 'joints'],
  levres: [10, 'Joint à lèvres', '20 × 35 × 7', 1, 'joints'], torique: [11, 'Joint torique', '45 × 2, nitrile', 1, 'joints'], plat: [12, 'Joint plat', 'papier, 0,5', 1, 'joints'], vis: [13, 'Vis des couvercles', 'CHC M6 × 20 – 8.8', 8, 'visserie'],
  clavAcc: [14, 'Clavettes de l’accouplement', 'A 6 × 6 × 32', 2, 'clavette'], acc: [15, 'Accouplement élastique', 'ROTEX 28, anneau 92 Sh A', 1, 'accouplement'], moteur: [16, 'Motoréducteur à frein', 'Cb 3032, 0,55 kW, 98,3 tr/min', 1, 'motoreducteur']
};

/* ---------- la coupe, en SVG ---------- */
const P = (pts, s) => pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(2) + ' ' + (s * p[1]).toFixed(2)).join('') + 'Z';
/* une pièce de révolution coupée : le profil au-dessus et au-dessous de l'axe */
const rev = pts => P(pts, -1) + P(pts, 1);
const rect = (x0, x1, r0, r1) => [[x0, r0], [x1, r0], [x1, r1], [x0, r1]];
/* roulement rigide en coupe, à l'échelle, centré en x */
L.roulement = (x, d, D, B, o = {}) => {
  const p = F.prop ? F.prop(d, D, B) : L.prop(d, D, B), b = (F.bagues || L.bagues)(p, x), m = p.dm / 2, c = s => `<circle cx="${x}" cy="${s * m}" r="${p.w / 2}" class="bille"/>`, e = B * .06, j = o.joints ? [1, -1].map(s => [1, -1].map(t => `<path class="jt" d="M${x + s * (B / 2 - e * 1.3)} ${t * p.ri}V${t * p.re}"/>`).join('')).join('') : '';
  return `<g class="${o.ci || 'rot'}"><path class="pl" d="${rev(b.int)}"/><path class="h1" d="${rev(b.int)}"/></g><g class="${o.ce || 'fix'}"><path class="pl" d="${rev(b.ext)}"/><path class="h3" d="${rev(b.ext)}"/></g>${j}${c(1)}${c(-1)}`;
};
L.prop = (d, D, B, k = .3) => { const dm = (d + D) / 2, w = Math.min((D - d) * k, B * .72); return { d, D, B, dm, w, z: Math.max(6, Math.round(.6 * Math.PI * dm / w)), ri: d / 2 + (D - d) * .165, re: D / 2 - (D - d) * .165 }; };
L.bagues = (p, x = 0) => { const { d, D, B, dm, w, ri, re } = p, R = w * .52, m = dm / 2, h = B / 2, ai = Math.acos((m - ri) / R), ae = Math.acos((re - m) / R), bi = [], be = []; for (let i = 0; i <= 12; i++) { const t = ai - 2 * ai * i / 12, u = -ae + 2 * ae * i / 12; bi.push([x + R * Math.sin(t), m - R * Math.cos(t)]); be.push([x + R * Math.sin(u), m + R * Math.cos(u)]); } return { int: [[x - h, d / 2], [x + h, d / 2], [x + h, ri], ...bi, [x - h, ri]], ext: [[x - h, re], ...be, [x + h, re], [x + h, D / 2], [x - h, D / 2]] }; };

let nh = 0;
const hach = (id, a, e) => `<pattern id="${id}" width="${e}" height="${e}" patternUnits="userSpaceOnUse" patternTransform="rotate(${a})"><path d="M0 0V${e}" class="hl" stroke-width="${e * .2}"/></pattern>`;
L.pieces = {
  arbre: () => { const c = 1, Z = L.Z, pt = []; Z.forEach(([a, b, r], i) => { if (!i) pt.push([a, 0], [a, r - c], [a + c, r]); else pt.push([a, r]); if (i === Z.length - 1) pt.push([b - c, r], [b, r - c], [b, 0]); else pt.push([b, r]); }); const g = L.GO.map(([a, b, r]) => [a, b, r]), Q = []; pt.forEach((p, i) => { Q.push(p); const n = pt[i + 1]; if (n && n[1] === p[1]) g.forEach(([a, b, r]) => { if (a > p[0] && b < n[0]) Q.push([a, p[1]], [a, r], [b, r], [b, p[1]]); }); });
    const d = P(Q, -1).replace('Z', '') + Q.slice().reverse().map(p => 'L' + p[0].toFixed(2) + ' ' + p[1].toFixed(2)).join('') + 'Z', ar = Z.slice(1).map(([a, , r], i) => { const m = Math.max(r, Z[i][2]); return `M${a} ${-m}V${m}`; }).join('');
    return `<path class="pl" d="${d}"/><path class="fi" d="${ar}"/>` + L.RA.map(r => { const R = Z.find(z => r.x0 >= z[0] && r.x1 <= z[1])[2]; return `<path class="vide" d="M${r.x0} ${-R - .1}V${-R + r.t}H${r.x1}V${-R - .1}Z"/>`; }).join(''); },
  clavette: () => `<rect class="pl" x="11.5" y="-13.5" width="28" height="6" rx=".4"/>`,
  clavAcc: () => `<rect class="pl" x="-66" y="-11.5" width="32" height="6" rx=".4"/>`,
  pignon: () => { const q = [[10, 13.8], [40, 13.8], [40, 23.25], [10, 23.25]], b = [[10, 11], [40, 11], [40, 23.25], [10, 23.25]], dent = s => `M10 ${s * 23.25}V${s * 29.5}L10.5 ${s * 30}H39.5L40 ${s * 29.5}V${s * 23.25}Z`; return `<path class="pl" d="${P(q, -1) + P(b, 1)}"/><path class="h1" d="${P(q, -1) + P(b, 1)}"/><path class="pl" d="${dent(-1) + dent(1)}"/><path class="ax" d="M6 -27H44M6 27H44"/>`; },
  entretoise: () => { const d = rev(rect(6, 10, 10, 12.5)); return `<path class="pl" d="${d}"/><path class="h2" d="${d}"/>`; },
  roulA: o => L.roulement(0, 20, 42, 12, Object.assign({ joints: 1 }, o)), roulB: o => L.roulement(130, 20, 42, 12, Object.assign({ joints: 1 }, o)),
  circlip: () => `<path class="pl" d="${rev(rect(-7.2, -6, 9.5, 13.2)) + rev(rect(136, 137.2, 9.5, 13.2))}"/>`,
  bati: () => { const f = M => [55, L.H].map((h, i) => P([[M[0][0], h], ...M.flatMap(([a, b, r]) => [[a, r], [b, r]]), [M[M.length - 1][1], h]], i ? 1 : -1)).join(''), d = f(L.MA) + f(L.MB), s = P([[-250, L.H], [150, L.H], [150, L.H + 12], [-250, L.H + 12]], 1); return `<path class="pl" d="${d}"/><path class="h1" d="${d}"/><path class="pl" d="${s}"/><path class="h2" d="${s}"/>`; },
  couvA: () => { const d = rev(L.CA); return `<path class="pl" d="${d}"/><path class="h2" d="${d}"/>`; },
  couvB: () => { const Q = L.CB, d = P(Q, -1).replace('Z', '') + Q.slice().reverse().map(p => 'L' + p[0] + ' ' + p[1]).join('') + 'Z'; return `<path class="pl" d="${d}"/><path class="h2" d="${d}"/>`; },
  levres: () => { const r = 10, R = 17.5, x = u => -13 - u, q = [[0, r + 1.6], [0, R], [7, R], [7, R - 1.3], [1.7, R - 1.6], [1.6, r + 3.1], [3.9, r + 2.7], [6.5, r + 3.1], [6.6, r + 1.5], [4.4, r - .05], [3.5, r + .7], [1.5, r + 1.4]].map(p => [x(p[0]), p[1]]); return `<path class="gom" d="${rev(q)}"/>` + [1, -1].map(s => `<circle class="bille" cx="${x(5.2)}" cy="${s * (r + 3.3)}" r=".75"/>`).join(''); },
  torique: () => [1, -1].map(s => `<ellipse class="gom" cx="-10.76" cy="${s * 23.7}" rx=".78" ry="1.25"/>`).join(''),
  plat: () => `<path class="gom" d="${rev(rect(139.6, 140.1, 21.5, 40))}"/>`,
  vis: () => [[-10, -1], [140, 1]].map(([x, s]) => [1, -1].map(t => { const y = t * 32, X = u => x + s * u; return `<rect class="vide" x="${Math.min(X(0), X(-14))}" y="${y - 3}" width="14" height="6"/><path class="pl" d="M${X(10)} ${y - 3}H${X(-10)}V${y + 3}H${X(10)}Z"/><rect class="pl" x="${Math.min(X(10), X(16))}" y="${y - 5}" width="6" height="10" rx=".5"/><path class="fi" d="M${X(0)} ${y - 2.5}H${X(-10)}M${X(0)} ${y + 2.5}H${X(-10)}"/><path class="ax" d="M${X(19)} ${y}H${X(-17)}"/>`; }).join('')).join(''),
  acc: () => { const m = (a, b) => P(rect(a, b, a < -80 ? 12.8 : 11.8, 32.5), -1) + P(rect(a, b, a < -80 ? 10 : 9, 32.5), 1), d = m(-67, -32) + m(-122, -87), e = rev(rect(-84.5, -69.5, 15, 32)); return `<path class="pl" d="${d}"/><path class="h1" d="${d}"/><path class="gom j" d="${e}"/>`; },
  moteur: () => `<path class="pl" d="M-87 -9.2L-87.8 -10H-127V-29L-133 -30L-134 -50L-139 -53H-160V53H-139L-134 50L-133 30L-127 29V10H-87.8L-87 9.2Z"/><rect class="vide" x="-122" y="-10.1" width="32" height="3.6"/><rect class="pl k" x="-122" y="-12.5" width="32" height="6"/><path class="fi" d="M-127 -10V10M-133 -30V30M-134 -50V50"/>`
};
const ROLE = { arbre: 'rot', pignon: 'rot', clavette: 'rot', clavAcc: 'rot', entretoise: 'rot', circlip: 'rot', acc: 'rot', bati: 'fix', couvA: 'fix', couvB: 'fix', levres: 'fix', torique: 'fix', plat: 'fix', vis: 'fix', moteur: 'fix', roulA: '', roulB: '' };
L.ordre = ['moteur', 'acc', 'bati', 'couvA', 'couvB', 'plat', 'torique', 'pignon', 'entretoise', 'arbre', 'clavAcc', 'clavette', 'roulA', 'roulB', 'circlip', 'levres', 'vis'];
/* o : box [x, y, l, h] ; focus : pièces en laiton ; sans : pièces absentes ; reps : [[numéro, xp, yp, xb, yb]…] ; extra(k) : dessin en plus ; label */
L.coupe = (host, o) => {
  const [x, y, w, h] = o.box, s = K.svg(host, o.box.join(' '), o.label, 'ds coupe'), id = 'hc' + (++nh), fo = o.focus || [], sans = o.sans || [];
  const body = L.ordre.filter(p => !sans.includes(p) && (!o.avec || o.avec.includes(p))).map(p => { const f = fo.includes(p), c = f ? 'lai' : ROLE[p]; return `<g data-p="${p}" class="${c}">${L.pieces[p](f ? { ci: 'lai', ce: 'lai' } : {})}</g>`; }).join('');
  s.innerHTML = `<defs>${hach(id + 'a', 45, 2.6)}${hach(id + 'b', -45, 2.6)}${hach(id + 'c', 45, 1.3)}</defs><style>#${id} .h1{fill:url(#${id}a)}#${id} .h2{fill:url(#${id}b)}#${id} .h3{fill:url(#${id}c)}</style><g id="${id}">${body}<path class="ax" d="M${Math.max(x + 1, -159)} 0H${Math.min(x + w - 1, 156)}"/></g><g class="reps"></g><g class="plus"></g>`;
  const R = s.querySelector('.reps'), E = s.querySelector('.plus'); let k = 1;
  const draw = () => { const W = s.clientWidth || s.getBoundingClientRect().width; if (!W) return; k = W / w; const r = 11 / k; R.innerHTML = (o.reps || []).map(([n, a, b, c, d]) => { const l = Math.hypot(c - a, d - b) || 1; return `<g class="rep"><path d="M${a} ${b}L${(c - (c - a) / l * r).toFixed(2)} ${(d - (d - b) / l * r).toFixed(2)}" stroke-width="${1.1 / k}"/><circle class="pt" cx="${a}" cy="${b}" r="${2.2 / k}"/><circle cx="${c}" cy="${d}" r="${r}" stroke-width="${1.3 / k}"/><text x="${c}" y="${d}" font-size="${13 / k}" dy="${4.6 / k}">${n}</text></g>`; }).join(''); E.innerHTML = o.extra ? o.extra(k) : ''; };
  s.style.setProperty('--ep', w > 120 ? .35 : w > 60 ? .28 : .2); K.size(s, draw); draw();
  return { svg: s, redraw: draw, get k() { return k; } };
};

/* ---------- la même ligne en 3D ---------- */
if (T && F.rev) {
/* déplacements de la vue éclatée [dx, dy] */
L.ECL = { pignon: [-32, 0], clavette: [-2, 17], entretoise: [-46, 0], bati: [0, 0], batiA: [-64, 0], batiB: [22, 0], roulA: [-88, 0], circA: [-104, 0], torique: [-112, 0], couvA: [-124, 0], levres: [-146, 0], visA: [-164, 0], roulB: [46, 0], circB: [62, 0], plat: [72, 0], couvB: [84, 0], visB: [108, 0], clavAcc: [0, 14] };
L.monte = () => {
  const M = K.M, G = {}, put = (id, rep, ...m) => { const g = F.grp(...m); g.userData.id = rep; g.userData.k = id; G[id] = g; return g; }, cf = '#c9cdd2';
  const mur = (W, q) => { const S = q ? [[0, 0], [-55, 0]] : null, pts = []; const R = 55; for (let i = 0; i <= 24; i++) { const a = Math.PI * i / 24; pts.push([R * Math.cos(a), R * Math.sin(a)]); } /* contour : arche posée sur le socle ; z' = -X */
    return W.map(([a, b, r]) => { let s; if (q) { /* quart y>0, z>0 (X<0) enlevé */ s = new T.Shape(); s.moveTo(55, -L.H); s.lineTo(55, 0); for (let i = 1; i <= 14; i++) { const t = Math.PI / 2 * i / 14; s.lineTo(R * Math.cos(t), R * Math.sin(t)); } s.lineTo(0, r); s.absarc(0, 0, r, Math.PI / 2, -Math.PI, true); s.lineTo(-55, 0); s.lineTo(-55, -L.H); s.closePath(); } else { s = F.shape([[55, -L.H], ...pts, [-55, -L.H]]); F.hole(s, 0, 0, r); }
      const g = F.grp(F.ext(s, a, b, M.fonte(), { seg: 40 })); if (q) { const c = M.coupe(cf), h = 55 - r, v = F.box(b - a - .06, h - .06, .05, c, (a + b) / 2, r + h / 2, .03), z = F.box(b - a - .06, .05, h - .06, c, (a + b) / 2, .03, r + h / 2); g.add(v, z); } return g; }); };
  const visC = (x, s, cut) => { const g = new T.Group(); [45, 135, 225, 315].forEach(a => { if (cut && a === 45) return; const t = a * Math.PI / 180, v = F.vis('CHC', 6, 20, { b: 17 }); if (s < 0) v.rotation.y = Math.PI; v.position.set(x, 32 * Math.cos(t), 32 * Math.sin(t)); g.add(v); }); return g; };
  const duo = (id, rep, f) => { const a = F.grp(f(true)), b = F.grp(f(false)); b.visible = false; const g = put(id, rep, a, b); g.userData.duo = [a, b]; return g; };
  put('arbre', 'arbre', F.arbre(L.Z, L.RA, L.GO, M.arbre()));
  put('pignon', 'pignon', F.pignon(18, 3, 10, 40, 11, 6, 2.8, M.pignon())); put('clavette', 'clavette', F.clavette(6, 6, 28, 25.5, 7.5, M.laiton())); put('clavAcc', 'clavAcc', F.clavette(6, 6, 32, -50, 5.5, M.laiton()));
  duo('entretoise', 'entretoise', c => F.rev(F.rect(6, 10, 10, 12.5, .3), M.acier(), { cut: c }));
  const A = duo('roulA', 'roulA', c => { const r = F.rigide(20, 42, 12, { cut: c, joints: '2RS' }); (L._r = L._r || []).push(r); return r.g; }), B = duo('roulB', 'roulB', c => { const r = F.rigide(20, 42, 12, { cut: c, joints: '2RS' }); L._r.push(r); r.g.position.x = 130; return r.g; });
  put('circA', 'circlip', F.circlip(19, 2.6, 4, 1.2, -7.2, M.laiton())); put('circB', 'circlip', F.circlip(19, 2.6, 4, 1.2, 136, M.laiton()));
  duo('batiA', 'bati', c => mur(L.MA, c)); duo('batiB', 'bati', c => mur(L.MB, c)); put('bati', 'bati', F.box(400, 12, 150, M.fonte(), -50, -L.H - 6, 0));
  duo('couvA', 'couvA', c => F.rev(L.CA, M.fonte(), { cut: c, cap: M.coupe(cf) })); duo('couvB', 'couvB', c => F.rev(L.CB, M.fonte(), { cut: c, cap: M.coupe(cf) }));
  duo('levres', 'levres', c => F.levres(20, 35, 7, -20, -1, c)); duo('torique', 'torique', c => F.torique(45, 2, -10.7, M.noir(), c)); duo('plat', 'plat', c => F.rev([[139.7, 21.2], [140, 21.2], [140, 40], [139.7, 40]], M.teinte('#c9b98f', 0, .9), { cut: c }));
  duo('visA', 'vis', c => visC(-20, 1, c)); duo('visB', 'vis', c => visC(150, -1, c));
  const j = M.teinte('#d8b24c', 0, .5); put('acc', 'acc', F.moyeu(-32, 35, 32.5, 9, 15, -1, 0, M.acier()), F.etoile(-84.5, 15, 32, Math.PI / 8, j), F.moyeu(-122, 35, 32.5, 10, 15, 1, Math.PI / 4, M.acier()));
  put('moteur', 'moteur', F.at(F.moteur(), -127, 0, 0));
  return G;
};
L.TOURNE = ['arbre', 'pignon', 'clavette', 'clavAcc', 'circA', 'circB', 'acc'];
}
}
