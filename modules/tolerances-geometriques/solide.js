/* solide.js : les pièces du vérin en volume, ouvertes par un plan de coupe, pour la partie « Lire un plan ».
   Repère : x le long de l'axe du vérin, y vers le lecteur, z vers le haut, en mm. Le plan de coupe est y = c : on garde la matière derrière lui.
   Chaque corps rend une liste de facettes ; rendre() les ombre, les trie du fond vers l'avant et les écrit en SVG. Aucune bibliothèque. */
{
const S = window.SOLIDE = {}, n1 = v => Math.round(v * 10) / 10, R = Math.PI / 180;
S.TON = { alu: [226, 230, 235], acier: [182, 191, 201], fonce: [128, 138, 149], bronze: [222, 180, 106], joint: [74, 81, 90], moteur: [92, 101, 112] };
const L = (v => { const m = Math.hypot(...v); return v.map(a => a / m); })([.55, .5, .85]);

/* la caméra : a tourne autour de z (négatif = on voit le bout droit), e monte au-dessus de l'horizon, k = unités par mm */
S.cam = (k, ox, oy, a = -38, e = 25) => {
 const ca = Math.cos(a * R), sa = Math.sin(a * R), ce = Math.cos(e * R), se = Math.sin(e * R);
 return { k, d: [-sa * ce, ca * ce, se], P: (x, y, z) => [ox + k * (ca * x + sa * y), oy - k * (sa * se * x - ca * se * y + ce * z)], D: ([x, y, z]) => [k * (ca * x + sa * y), -k * (sa * se * x - ca * se * y + ce * z)] };
};
/* une caméra cadrée : les points pts [x, y, z] tiennent dans L × H, avec une marge m */
S.vise = (L, H, pts, o = {}) => {
 const a = o.a ?? -38, e = o.e ?? 25, m = o.m ?? 10, q = pts.map(p => S.cam(1, 0, 0, a, e).P(...p)), X = q.map(p => p[0]), Y = q.map(p => p[1]), x1 = Math.min(...X), x2 = Math.max(...X), y1 = Math.min(...Y), y2 = Math.max(...Y);
 const k = Math.min(o.k || 99, (L - 2 * m) / (x2 - x1), (H - 2 * m) / (y2 - y1)); return S.cam(k, L / 2 - k * (x1 + x2) / 2, H / 2 - k * (y1 + y2) / 2, a, e);
};
/* les points extrêmes d'un corps de révolution, ou d'une boîte, pour S.vise */
S.rond = (...q) => q.flatMap(([x, r]) => Array.from({ length: 16 }, (_, i) => [x, r * Math.cos(i * Math.PI / 8), r * Math.sin(i * Math.PI / 8)]));
S.boite = (x1, x2, y1, y2, z1, z2) => [x1, x2].flatMap(x => [y1, y2].flatMap(y => [z1, z2].map(z => [x, y, z])));
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
/* garde la partie d'un polygone, ou d'un segment, telle que n·p ≤ d */
const coupe = (p, [a, b, c, d], ouvert) => {
 const s = p.map(q => a * q[0] + b * q[1] + c * q[2] - d), r = [], N = p.length;
 for (let i = 0; i < (ouvert ? N - 1 : N); i++) { const j = (i + 1) % N, u = s[i], v = s[j]; if (u <= 1e-9) r.push(p[i]); if ((u < -1e-9 && v > 1e-9) || (u > 1e-9 && v < -1e-9)) { const t = u / (u - v); r.push(p[i].map((w, m) => w + (p[j][m] - w) * t)); } }
 if (ouvert && s[N - 1] <= 1e-9) r.push(p[N - 1]);
 return r;
};
/* un corps de révolution d'axe x : profil fermé [x, rayon] ; o = { ton, n: nombre de facettes par tour, dx: longueur maxi d'une facette }.
   o.ang = [t1, t2] ne garde qu'un secteur, en degrés depuis l'avant (90 = en haut) ; ses deux faces sont hachurées avec o.m */
S.tour = (prof, o = {}) => {
 let A = 0; prof.forEach((p, i) => { const q = prof[(i + 1) % prof.length]; A += p[0] * q[1] - q[0] * p[1]; });
 const P = A < 0 ? prof.slice().reverse() : prof, [g1, g2] = o.ang || [0, 360], N = Math.round((o.n || 40) * (g2 - g1) / 360), dx = o.dx || 6, F = [], ANG = j => (g1 + (g2 - g1) * j / N) * R;
 P.forEach((p, i) => {
  const q = P[(i + 1) % P.length]; if (p[1] < 1e-6 && q[1] < 1e-6) return;
  const l = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = (q[1] - p[1]) / l, nr = -(q[0] - p[0]) / l, m = Math.max(1, Math.ceil(l / dx));
  for (let s = 0; s < m; s++) for (let j = 0; j < N; j++) {
   const a = [p[0] + (q[0] - p[0]) * s / m, p[1] + (q[1] - p[1]) * s / m], b = [p[0] + (q[0] - p[0]) * (s + 1) / m, p[1] + (q[1] - p[1]) * (s + 1) / m], t1 = ANG(j), t2 = ANG(j + 1), tm = (t1 + t2) / 2, pt = (u, t) => [u[0], u[1] * Math.cos(t), u[1] * Math.sin(t)];
   const f = { p: [pt(a, t1), pt(b, t1), pt(b, t2), pt(a, t2)], n: [nx, nr * Math.cos(tm), nr * Math.sin(tm)], t: o.ton || 'acier', l: [], o: o.op };
   if (s === 0 && !o.doux) f.l.push([pt(a, t1), pt(a, t2)]); if (s === m - 1 && !o.doux) f.l.push([pt(b, t1), pt(b, t2)]);
   F.push(f);
  }
 });
 if (o.ang) [[g1, 1], [g2, -1]].forEach(([g, s]) => { const c = Math.cos(g * R), z = Math.sin(g * R), q = P.map(([x, r]) => [x, r * c, r * z]); F.push({ p: q, n: [0, s * z, -s * c], m: o.m, uv: [[1, 0, 0], [0, c, z]], l: [q.concat([q[0]])] }); });
 return { F, prof: o.ang ? null : P, m: o.m, plein: o.plein };
};
/* un prisme : contour [x, y] extrudé de z1 à z2, trous éventuels. Un segment coupé par le plan (o.coupe(p, q) vrai) est hachuré avec o.m.
   c.lisse(i) = vrai quand l'arête i ne se voit pas (arc) ; o.bas, o.haut = 0 pour ne pas tracer le bord ; o.axe = 'x' couche le prisme : contour [y, z], extrudé de x1 à x2 */
S.prisme = (ct, z1, z2, o = {}) => {
 const F = [], ton = o.ton || 'acier', b1 = o.bas !== 0, b2 = o.haut !== 0;
 const cote = (c, s) => c.forEach((p, i) => {
  const q = c[(i + 1) % c.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < 1e-9) return;
  const u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], hach = o.coupe && o.coupe(p, q), vif = k => !c.lisse || !c.lisse((k + c.length) % c.length), m = hach ? 1 : Math.max(1, Math.ceil(l / (o.dx || 5)));
  for (let w = 0; w < m; w++) {
   const g = t => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], a = g(w / m), b = g((w + 1) / m), L = [];
   if (b1) L.push([[...a, z1], [...b, z1]]); if (b2) L.push([[...a, z2], [...b, z2]]); if (w === 0 && vif(i)) L.push([[...a, z1], [...a, z2]]); if (w === m - 1 && hach) L.push([[...b, z1], [...b, z2]]);
   F.push({ p: [[...a, z1], [...b, z1], [...b, z2], [...a, z2]], n: [s * u[1], -s * u[0], 0], t: ton, l: L, ...(hach ? { m: o.m, uv: [[...u, 0], [0, 0, 1]], c: 1 } : {}) });
  }
 });
 let A = 0; ct.forEach((p, i) => { const q = ct[(i + 1) % ct.length]; A += p[0] * q[1] - q[0] * p[1]; });
 cote(ct, Math.sign(A)); (o.trous || []).forEach(t => { let B = 0; t.forEach((p, i) => { const q = t[(i + 1) % t.length]; B += p[0] * q[1] - q[0] * p[1]; }); cote(t, -Math.sign(B)); });
 [[z2, 1], [z1, -1]].forEach(([z, s]) => F.push({ p: ct.map(p => [...p, z]), h: (o.trous || []).map(t => t.map(p => [...p, z])), n: [0, 0, s], t: ton, l: (s > 0 ? b2 : b1) ? [ct, ...(o.trous || [])].flatMap(c => c.map((p, i) => [[...p, z], [...c[(i + 1) % c.length], z]])) : [], c: 1 }));
 if (o.axe === 'x') { const v = ([a, b, c]) => [c, a, b]; F.forEach(f => { f.p = f.p.map(v); f.n = v(f.n); f.l = f.l.map(q => q.map(v)); if (f.h) f.h = f.h.map(q => q.map(v)); if (f.uv) f.uv = f.uv.map(v); }); }
 return { F, m: o.m };
};
/* un arc de cercle en points, et un contour avec la liste de ses arêtes lisses */
S.arc = (cx, cy, r, a, b, N = 16) => Array.from({ length: N + 1 }, (_, i) => { const t = (a + (b - a) * i / N) * R; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; });
S.rondin = (cx, cy, r, N = 32) => { const c = S.arc(cx, cy, r, 0, 360, N).slice(0, N); c.lisse = () => true; return c; };
/* un corps limité à un demi-espace n·p ≤ d */
S.tranche = (B, h) => ({ ...B, prof: null, F: B.F.map(f => ({ ...f, p: coupe(f.p, h), l: f.l.map(q => coupe(q, h, 1)).filter(q => q.length > 1), h: f.h && f.h.map(q => coupe(q, h)).filter(q => q.length > 2) })).filter(f => f.p.length > 2) });
/* une face plane hachurée, et des traits seuls */
S.plat = (pts, n, m, uv, trous = []) => ({ F: [{ p: pts, n, m, uv, h: trous, l: [pts, ...trous].map(q => q.concat([q[0]])), c: 1 }] });
S.traits = (l, c = 0) => ({ F: [{ trait: 1, p: [], n: [0, 0, 0], l }], c });
/* un corps déplacé */
S.bouge = (B, dx, dy, dz) => { const v = ([x, y, z]) => [x + dx, y + dy, z + dz]; return { ...B, prof: null, F: B.F.map(f => ({ ...f, ...(f.b ? { b: v(f.b) } : { p: f.p.map(v), l: f.l.map(q => q.map(v)), h: f.h && f.h.map(q => q.map(v)) }) })) }; };
/* un filet à droite, en hélice, de x1 à x2 : sommet ra, fond rf, pas p. o.q = profil [fraction du pas, 0 au fond ou 1 au sommet], o.int = filet dans un trou */
const TRAP = [[0, 0], [.13, 1], [.5, 1], [.63, 0], [1, 0]]; S.TRI = [[0, 0], [.3125, 1], [.4375, 1], [.75, 0], [1, 0]]; S.TRII = [[0, 0], [.3125, 1], [.5625, 1], [.875, 0], [1, 0]];
S.filet = (x1, x2, ra, rf, p, o = {}) => {
 const F = [], N = o.n || 28, Q = (o.q || TRAP).map(([f, h]) => [f, rf + (ra - rf) * h]), tours = Math.ceil((x2 - x1) / p) + 1, sg = o.int ? -1 : 1;
 for (let j = -N; j < tours * N; j++) for (let s = 0; s < Q.length - 1; s++) {
  const t1 = -2 * Math.PI * j / N, t2 = -2 * Math.PI * (j + 1) / N, tm = (t1 + t2) / 2, a = Q[s], b = Q[s + 1], pt = (u, t) => [x1 + p * (u[0] - t / (2 * Math.PI)), u[1] * Math.cos(t), u[1] * Math.sin(t)];
  const l = Math.hypot((b[0] - a[0]) * p, b[1] - a[1]), nx = -(b[1] - a[1]) / l * sg, nr = (b[0] - a[0]) * p / l * sg;
  let f = { p: [pt(a, t1), pt(b, t1), pt(b, t2), pt(a, t2)], n: [nx, nr * Math.cos(tm), nr * Math.sin(tm)], t: o.ton || 'acier', l: [[pt(a, t1), pt(a, t2)]] };
  [[1, 0, 0, x2], [-1, 0, 0, -x1]].forEach(h => { f.p = coupe(f.p, h); f.l = f.l.map(q => coupe(q, h, 1)).filter(q => q.length > 1); });
  if (f.p.length > 2) F.push(f);
 }
 /* le bout, coupé net */
 if (!o.int) { const c = Array.from({ length: 56 }, (_, i) => { const t = 2 * Math.PI * i / 56, r = S.rayon(Q, ((x2 - x1) / p + t / (2 * Math.PI)) % 1); return [x2, r * Math.cos(t), r * Math.sin(t)]; }); F.push({ p: c, n: [1, 0, 0], t: o.ton || 'acier', l: [c.concat([c[0]])] }); }
 return { F, m: o.m, plein: o.plein };
};
S.rayon = (Q, u) => { u = (u + 1) % 1; for (let i = 0; i < Q.length - 1; i++) if (u <= Q[i + 1][0]) return Q[i][1] + (Q[i + 1][1] - Q[i][1]) * (u - Q[i][0]) / (Q[i + 1][0] - Q[i][0] || 1); return Q[0][1]; };
/* le profil du même filet dans le plan de coupe : haut = 1 pour le dessus, 0 pour le dessous (décalé d'un demi-pas) */
S.dents = (x1, x2, ra, rf, p, haut, o = {}) => {
 const Q = (o.q || TRAP).map(([f, h]) => [f, rf + (ra - rf) * h]), d = o.d ?? (haut ? .75 : .25), L = [[x1, S.rayon(Q, -d)]];
 for (let i = -1; i < (x2 - x1) / p + 1; i++) Q.slice(0, -1).forEach(q => { const x = x1 + p * (i + q[0] + d); if (x > x1 + 1e-6 && x < x2 - 1e-6) L.push([x, q[1]]); });
 L.push([x2, S.rayon(Q, (x2 - x1) / p - d)]); return L;
};
S.bille = (x, y, z, d, o = {}) => ({ F: [{ b: [x, y, z], r: d / 2, n: [0, 0, 0], l: [] }], m: o.m, bille: 1 });

/* la face que laisse le plan y = c dans un corps de révolution : contour en [x, z] */
S.face = (prof, c) => {
 let q = [], N = prof.length;
 prof.forEach((p, i) => { const r = prof[(i + 1) % N], m = p[1] !== r[1] && p[0] !== r[0] ? 8 : 1; for (let s = 0; s < m; s++) q.push([p[0] + (r[0] - p[0]) * s / m, p[1] + (r[1] - p[1]) * s / m]); });
 q = coupe(q.map(p => [p[0], p[1], 0]), [0, -1, 0, -Math.max(c, 0)]); return q.map(([x, r]) => [x, Math.sqrt(Math.max(0, r * r - c * c))]);
};
const chem = S.chem = (q, f) => q.map((p, i) => `${i ? 'L' : 'M'}${f(p).map(n1).join(' ')}`).join('') + 'Z';
/* le bord d'une face, sans le trait du milieu quand la matière est continue */
const bord = (q, f) => q.map((p, i) => { const r = q[(i + 1) % q.length]; return Math.abs(p[1]) < 1e-6 && Math.abs(r[1]) < 1e-6 ? '' : `M${f(p).map(n1).join(' ')}L${f(r).map(n1).join(' ')}`; }).join('');
S.faces = (prof, c, f) => { const q = S.face(prof, c); if (q.length < 3) return ['', '']; const b = q.map(([x, z]) => [x, -z]); return [chem(q, f) + chem(b, f), bord(q, f) + bord(b, f)]; };

/* un motif de hachures couché dans un plan : u et v = les deux directions du plan, dans l'espace */
let num = 0;
const MOT = { alu: ['--alu', '--edge', 7.5, 45, .9], acier: ['--aci', '--edge', 5, 45, 1], acier2: ['--aci2', '--edge', 5, -45, 1], bronze: ['--bro', '--broh', 4.5, -45, 1] }, YZ = [[1, 0, 0], [0, 0, 1]];
S.motif = (cam, id, k, [u, v]) => {
 const m = MOT[k]; if (!m) return `<pattern id="${id}" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" style="fill:light-dark(#3a4048,#0c0e11)"/></pattern>`;
 const f = w => w.map(t => t.toFixed(3)).join(' '), pas = (m[2] / cam.k * 1.15).toFixed(3); return `<pattern id="${id}" width="${pas}" height="${pas}" patternUnits="userSpaceOnUse" patternTransform="matrix(${f(cam.D(u))} ${f(cam.D(v))} 0 0) rotate(${m[3]})"><rect width="${pas}" height="${pas}" style="fill:var(${m[0]})"/><path d="M0 0V${pas}" style="stroke:var(${m[1]})" stroke-width="${(m[4] / cam.k).toFixed(3)}"/></pattern>`;
};
S.id = () => 'sol' + (++num);

/* dessine : corps = [corps], c = place du plan y = c, ou null s'il n'y a pas de plan. Un corps « plein » n'est pas coupé.
   o.clip = [a, b, c, d] ou une liste : demi-espaces gardés en plus. Une facette porte f.c, sa couche : les couches hautes se peignent après. */
S.rendre = (cam, corps, c, o = {}) => {
 const id = o.id || S.id(), der = [], dev = [], P = p => cam.P(...p), mot = {}, hach = (m, uv) => { const k = `${id}-${m}-${uv.flat().map(v => Math.round(v * 100)).join('_')}`; mot[k] = mot[k] || S.motif(cam, k, m, uv); return `url(#${k})`; };
 const clip = o.clip ? (o.clip[0].length ? o.clip : [o.clip]) : [];
 const met = (B, h, lot) => B.F.forEach(f => {
  if (f.b) { const v = !h || (h[1] > 0 ? f.b[1] < h[3] - 1e-3 : Math.abs(f.b[1] + h[3]) < 1e-3); if (v) lot.push([B.c || 0, dot(f.b, cam.d) + f.r * .3, f, null, []]); return; }
  if (f.trait) { let l = f.l; (h ? [h, ...clip] : clip).forEach(q => { l = l.map(s => coupe(s, q, 1)).filter(s => s.length > 1); }); lot.push([(B.c || 0) + .4, 1e9, f, null, l, []]); return; }
  if (dot(f.n, cam.d) <= 1e-6) return;
  let p = f.p, l = f.l, t = f.h || [];
  (h ? [h, ...clip] : clip).forEach(q => { p = coupe(p, q); l = l.map(s => coupe(s, q, 1)).filter(s => s.length > 1); t = t.map(s => coupe(s, q)).filter(s => s.length > 2); });
  if (p.length < 3) return;
  lot.push([(B.c || 0) + (f.c || 0) * .5, p.reduce((s, q) => s + dot(q, cam.d), 0) / p.length, f, p, l, t]);
 });
 corps.forEach(B => { if (c == null) return met(B, null, der); met(B, [0, 1, 0, c], der); if (B.plein) met(B, [0, -1, 0, -c], dev); });
 const trace = lot => lot.sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(([, , f, p, l, t]) => {
  if (f.b) { const [X, Y] = P(f.b), r = n1(f.r * cam.k); return `<circle class="k m-bille" cx="${n1(X)}" cy="${n1(Y)}" r="${r}"/>`; }
  const li = l.length ? `<path class="${f.m ? 'so-b' : 'so-t'}" d="${l.map(q => 'M' + q.map(r => P(r).map(n1).join(' ')).join('L')).join('')}"/>` : ''; if (!p) return li;
  const d = chem(p, P) + (t || []).map(h => chem(h, P)).join(''), eo = t && t.length ? ' fill-rule="evenodd"' : '';
  if (f.m) return `<path d="${d}" fill="${hach(f.m, f.uv)}"${eo}/>${li}`;
  const i = Math.max(0, dot(f.n, L)), ec = Math.pow(Math.max(0, 2 * dot(f.n, L) * dot(f.n, cam.d) - dot(L, cam.d)), 14), v = .5 + .52 * i + .28 * ec, s = `rgb(${S.TON[f.t].map(q => Math.min(255, Math.round(q * v)))})`;
  return `<path d="${d}" fill="${s}" stroke="${s}" stroke-width=".7"${eo}/>${li}`;
 }).join('');
 const v1 = trace(der), Pc = ([x, z]) => cam.P(x, c, z), faces = c == null ? '' : corps.map(B => { if (B.plein || !(B.prof || B.sec)) return ''; const [f, b] = B.sec ? (d => [d, d])(B.sec.map(q => chem(q, Pc)).join('')) : S.faces(B.prof, c, Pc); return f ? `<path d="${f}" fill="${hach(B.m || 'acier', YZ)}" fill-rule="evenodd"/><path class="so-b" d="${b}"/>` : ''; }).join(''), v2 = trace(dev);
 return `<defs>${Object.values(mot).join('')}</defs><g class="so-v">${v1}</g>${faces}${o.entre || ''}<g class="so-v">${v2}</g>`;
};
/* la vitre qui figure le plan de coupe */
S.vitre = (cam, x1, x2, z1, z2, c) => { const q = [[x1, z1], [x2, z1], [x2, z2], [x1, z2]].map(([x, z]) => cam.P(x, c, z).map(n1).join(' ')); return `<path class="vitre" d="M${q.join('L')}Z"/>`; };
}
