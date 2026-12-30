/* solides.js — de petits outils pour fabriquer des volumes : chacun rend une liste de triangles [x, y, z, …], sans bibliothèque de CAO.
   prisme : un contour qu'on élève, avec des trous débouchants ou borgnes ; nappe : une surface donnée par une formule ; tour : une révolution ; boite, cyl : les classiques.
   Puis la patte du vantail (PATTE) : ses cotes, son volume à chaque étape de l'arbre, ses arêtes, ses propriétés de masse. */
{
const PI = Math.PI, TAU = 2 * PI, cos = Math.cos, sin = Math.sin;
const S = {};
S.rond = (r, cx = 0, cy = 0, n = 48, a0 = 0, a1 = TAU) => Array.from({ length: a1 - a0 >= TAU - 1e-9 ? n : n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + r * cos(a), cy + r * sin(a)]; });
S.rect = (w, h, r = 0, cx = 0, cy = 0) => r <= 1e-6 ? [[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]] : [[1, -1, -PI / 2], [1, 1, 0], [-1, 1, PI / 2], [-1, -1, PI]].flatMap(([a, b, q]) => S.rond(r, cx + a * (w / 2 - r), cy + b * (h / 2 - r), 10, q, q + PI / 2));
S.oblong = (w, d, cx = 0, cy = 0) => [...S.rond(d / 2, cx + (w - d) / 2, cy, 16, -PI / 2, PI / 2), ...S.rond(d / 2, cx - (w - d) / 2, cy, 16, PI / 2, 3 * PI / 2)];
const aire = P => { let a = 0; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; a += p[0] * q[1] - q[0] * p[1]; } return a / 2; };
S.aire = aire;
/* triangule un contour percé de trous : liste de triangles [[x, y] × 3] */
const tri2 = (C, trous) => { const T = window.THREE, f = L => L.map(p => new T.Vector2(p[0], p[1])), c = f(aire(C) < 0 ? [...C].reverse() : C), h = trous.map(t => f(aire(t) > 0 ? [...t].reverse() : t)), all = [...c, ...h.flat()]; return T.ShapeUtils.triangulateShape(c, h).map(t => t.map(i => [all[i].x, all[i].y])); };
S.tri2 = tri2;
/* les plans d'esquisse : (u, v, w) → [x, y, z], w dans le sens de l'extrusion */
S.XY = (u, v, w) => [u, v, w]; S.XZ = (u, v, w) => [u, w, v]; S.YZ = (u, v, w) => [w, v, u];
/* contour C élevé de w0 à w1 dans le plan `pl` ; trous : contours débouchants, ou { P, de } = borgne, creusé depuis le haut jusqu'à la cote `de` */
S.prisme = (C, w0, w1, trous = [], pl = S.XY) => {
  const o = [], H = trous.map(t => Array.isArray(t) ? { P: t, de: w0 } : t), deb = H.filter(t => t.de <= w0 + 1e-6);
  const face = (T, w) => T.forEach(t => t.forEach(p => o.push(...pl(p[0], p[1], w))));
  const mur = (P, a, b) => { for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 1e-7) continue; const A = pl(p[0], p[1], a), Bb = pl(q[0], q[1], a), D = pl(p[0], p[1], b), E = pl(q[0], q[1], b); o.push(...A, ...Bb, ...E, ...A, ...E, ...D); } };
  if (w1 - w0 < 1e-6) return o;
  face(tri2(C, H.map(t => t.P)), w1); face(tri2(C, deb.map(t => t.P)), w0); mur(C, w0, w1); H.forEach(t => { mur(t.P, Math.max(w0, t.de), w1); if (t.de > w0 + 1e-6) face(tri2(t.P, []), t.de); }); return o; };
/* surface f(u, v) → [x, y, z], u et v de 0 à 1 */
S.nappe = (nu, nv, f) => { const o = [], G = []; for (let i = 0; i <= nu; i++) { G.push([]); for (let j = 0; j <= nv; j++) G[i].push(f(i / nu, j / nv, i, j)); } for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = G[i][j], b = G[i + 1][j], c = G[i + 1][j + 1], d = G[i][j + 1]; o.push(...a, ...b, ...c, ...a, ...c, ...d); } return o; };
/* une suite de sections (même nombre de points chacune) reliées entre elles ; bouts = ferme les deux extrémités */
S.peau = (R, bouts = true) => { const o = [], n = R[0].length; for (let i = 0; i < R.length - 1; i++) for (let j = 0; j < n; j++) { const k = (j + 1) % n, a = R[i][j], b = R[i][k], c = R[i + 1][k], d = R[i + 1][j]; o.push(...a, ...b, ...c, ...a, ...c, ...d); } if (bouts) [R[0], R[R.length - 1]].forEach(P => { const m = [0, 1, 2].map(c => P.reduce((s, p) => s + p[c], 0) / n); for (let j = 0; j < n; j++) o.push(...m, ...P[j], ...P[(j + 1) % n]); }); return o; };
/* profil [[rayon, hauteur], …] tourné autour de l'axe y, d'un angle a ; ferme = profil fermé, avec ses deux faces de bout si a < un tour */
S.tour = (P, a = TAU, ferme = true, n = 64) => { const m = Math.max(3, Math.ceil(n * a / TAU)), L = ferme ? [...P, P[0]] : P, o = []; for (let j = 0; j < L.length - 1; j++) for (let i = 0; i < m; i++) { const q = a * i / m, r = a * (i + 1) / m, f = (p, t) => [p[0] * cos(t), p[1], p[0] * sin(t)]; const A = f(L[j], q), Bb = f(L[j + 1], q), C = f(L[j + 1], r), D = f(L[j], r); o.push(...A, ...Bb, ...C, ...A, ...C, ...D); } if (ferme && a < TAU - 1e-3) [0, a].forEach(t => tri2(P, []).forEach(T => T.forEach(p => o.push(p[0] * cos(t), p[1], p[0] * sin(t))))); return o; };
S.boite = (x0, x1, y0, y1, z0, z1) => S.prisme([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1);
/* cylindre d'axe x, y ou z */
S.cyl = (r, a, b, axe = 'y', c = [0, 0], n = 48, trou = 0) => { const P = S.rond(r, ...c, n), T = trou ? [S.rond(trou, ...c, n)] : []; return S.prisme(P, a, b, T, axe === 'y' ? (u, v, w) => [u, w, v] : axe === 'x' ? (u, v, w) => [w, u, v] : S.XY); };
S.bouge = (P, dx = 0, dy = 0, dz = 0) => { const o = new Array(P.length); for (let i = 0; i < P.length; i += 3) { o[i] = P[i] + dx; o[i + 1] = P[i + 1] + dy; o[i + 2] = P[i + 2] + dz; } return o; };
S.map = (P, f) => { const o = []; for (let i = 0; i < P.length; i += 3) o.push(...f(P[i], P[i + 1], P[i + 2])); return o; };
S.ligne = (P, ferme) => { const o = []; for (let i = 0; i < P.length - (ferme ? 0 : 1); i++) o.push(...P[i], ...P[(i + 1) % P.length]); return o; };
/* arrondit les coins d'un contour : r = un rayon, ou un rayon par coin (0 = coin vif) ; le contour garde toujours le même nombre de points */
S.arrondi = (P, r, n = 8) => { const o = []; P.forEach((p, i) => { const R = Array.isArray(r) ? r[i] || 0 : r, a = P[(i + P.length - 1) % P.length], b = P[(i + 1) % P.length], u = [a[0] - p[0], a[1] - p[1]], v = [b[0] - p[0], b[1] - p[1]], lu = Math.hypot(...u), lv = Math.hypot(...v); u[0] /= lu; u[1] /= lu; v[0] /= lv; v[1] /= lv; if (R < 1e-3) return o.push(p); const c = Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]))) / 2, t = R / Math.tan(c), m = [u[0] + v[0], u[1] + v[1]], lm = Math.hypot(...m), C = [p[0] + m[0] / lm * R / sin(c), p[1] + m[1] / lm * R / sin(c)], A = [p[0] + u[0] * t - C[0], p[1] + u[1] * t - C[1]], Q = [p[0] + v[0] * t - C[0], p[1] + v[1] * t - C[1]]; let a0 = Math.atan2(A[1], A[0]), a1 = Math.atan2(Q[1], Q[0]); while (a1 - a0 > PI) a1 -= TAU; while (a1 - a0 < -PI) a1 += TAU; for (let k = 0; k <= n; k++) { const q = a0 + (a1 - a0) * k / n; o.push([C[0] + R * cos(q), C[1] + R * sin(q)]); } }); return o; };
S.masse = P => { let V = 0, x = 0, y = 0, z = 0; for (let i = 0; i < P.length; i += 9) { const [a, b, c, d, e, f, g, h, k] = P.slice(i, i + 9), v = (a * (e * k - f * h) - b * (d * k - f * g) + c * (d * h - e * g)) / 6; V += v; x += v * (a + d + g) / 4; y += v * (b + e + h) / 4; z += v * (c + f + k) / 4; } return { V, c: [x / V, y / V, z / V] }; };

/* ---------- la patte du vantail ---------- */
/* Taillée dans un profilé en T laminé à chaud de 60 × 60 × 7 (EN 10055), congé de laminage 7 mm.
   L longueur, H hauteur de la semelle, e épaisseur de la semelle, t épaisseur de l'âme, r congé de laminage, b largeur de l'oreille, h distance de l'axe à la face posée,
   d trou de l'axe, R congé au pied de l'oreille, ox décalage de l'oreille ; xv et zv placent les quatre trous dv. La largeur 34, l'axe à 33 et l'épaisseur 7 sont celles du module « Torseurs ». */
const DEF = { L: 100, H: 60, e: 7, t: 7, r: 7, top: 60, b: 34, h: 33, d: 12, xv: 38, zv: 19, dv: 9, R: 8, ox: 0 };
const PATTE = { DEF, rho: 7.85e-6 };
/* demi-largeur de l'âme à la hauteur y : le congé de laminage l'élargit au pied */
const w = (p, y) => { const q = y - p.e; return q >= p.r ? p.t / 2 : p.t / 2 + p.r - Math.sqrt(Math.max(0, p.r * p.r - (p.r - q) ** 2)); };
/* demi-largeur de l'oreille à la hauteur y */
const X = (p, y, brut) => { if (brut) return p.L / 2; const q = y - p.e; return q >= p.R || p.R <= 0 ? p.b / 2 : p.b / 2 + p.R - Math.sqrt(Math.max(0, p.R * p.R - (p.R - q) ** 2)); };
PATTE.w = w; PATTE.X = X;
PATTE.trous = p => p.trous || [[-p.xv, -p.zv], [p.xv, -p.zv], [p.xv, p.zv], [-p.xv, p.zv]];
/* le contour de l'oreille au-dessus de y0 */
PATTE.contour = (p, y0, brut) => { if (brut) return [[-p.L / 2, y0], [p.L / 2, y0], [p.L / 2, p.top], [-p.L / 2, p.top]]; const o = [], c = p.ox; const m = p.n ? Math.max(1, Math.round(p.n / 6)) : 12; for (let i = 0; i <= m && p.R > 0 && y0 < p.e + p.R; i++) { const y = y0 + (p.e + p.R - y0) * i / m; o.push([c + X(p, y), y]); } if (!o.length) o.push([c + p.b / 2, y0]); const nr = p.n ? Math.max(2, Math.round(p.n / 2)) : 36; o.push(...S.rond(p.b / 2, c, p.h, nr, 0, PI)); return [...o, ...[...o.slice(0, o.length - nr - 1)].reverse().map(q => [2 * c - q[0], q[1]])]; };
/* étapes : 1 profilé, 2 oreille découpée, 3 congés R, 4 trou de l'axe, 5 un trou de vis, 6 les quatre trous (répétition) */
/* `etape` peut aussi être la liste des étapes actives, par exemple [1, 5, 6] */
PATTE.solide = (q = {}, etape = 6) => {
  const p = { ...DEF, ...q }, A6 = new Set(Array.isArray(etape) ? etape : [1, 2, 3, 4, 5, 6].slice(0, etape)); if (!A6.has(3)) p.R = 0; const brut = !A6.has(2), T = PATTE.trous(p).slice(0, !A6.has(5) ? 0 : A6.has(6) ? 9 : 1), n = p.n ? Math.max(1, Math.round(p.n / 6)) : 10, y1 = p.e + p.r, o = {}, nt = p.n || 32, borgne = p.prof && p.prof < p.e - .01;
  o.semelle = S.prisme(S.rect(p.L, p.H), 0, p.e, T.map(([x, z]) => S.rond(p.dv / 2, x, z, nt)).map(P => borgne ? { P, de: p.e - p.prof } : P), S.XZ);
  /* le pied : les deux congés de laminage, et les flancs de l'oreille */
  const Y = Array.from({ length: n + 1 }, (_, i) => p.e + p.r * (1 - cos(i / n * PI / 2))); if (!brut && p.R > 0 && !p.n) [.02, .06, .13].forEach(k => Y.push(p.e + p.R * k)); Y.sort((a, b) => a - b); const P = [], m = Y.length - 1, xx = y => X(p, y, brut), cx = brut ? 0 : p.ox;
  P.push(...S.nappe(m, 1, (_, v, i) => [cx - xx(Y[i]) + 2 * xx(Y[i]) * v, Y[i], w(p, Y[i])]), ...S.nappe(m, 1, (_, v, i) => [cx + xx(Y[i]) - 2 * xx(Y[i]) * v, Y[i], -w(p, Y[i])]), ...S.nappe(m, 1, (_, v, i) => [cx + xx(Y[i]), Y[i], w(p, Y[i]) - 2 * w(p, Y[i]) * v]), ...S.nappe(m, 1, (_, v, i) => [cx - xx(Y[i]), Y[i], -w(p, Y[i]) + 2 * w(p, Y[i]) * v]));
  o.pied = P; const C = PATTE.contour(p, y1, brut), A = [];
  o.oreille = S.prisme(C, -p.t / 2, p.t / 2, A6.has(4) ? [S.rond(p.d / 2, p.ox, p.h, p.n || 48)] : []);
  /* la face du bas de l'oreille est dans la matière : on l'enlève */
  o.oreille = o.oreille.filter((_, i) => { const k = Math.floor(i / 9) * 9; return !(Math.abs(o.oreille[k + 1] - y1) < 1e-6 && Math.abs(o.oreille[k + 4] - y1) < 1e-6 && Math.abs(o.oreille[k + 7] - y1) < 1e-6); });
  /* les arêtes : on les connaît, donc on les trace nous-mêmes */
  const c4 = S.rect(p.L, p.H); [0, p.e].forEach(y => A.push(...S.ligne(c4.map(([x, z]) => [x, y, z]), 1))); c4.forEach(([x, z]) => A.push(x, 0, z, x, p.e, z));
  T.forEach(([x, z]) => (borgne ? [p.e] : [0, p.e]).forEach(y => A.push(...S.ligne(S.rond(p.dv / 2, x, z, p.n || 40).map(([a, b]) => [a, y, b]), 1))));
  [-1, 1].forEach(s => { if (brut) { A.push(...S.ligne([[-p.L / 2, p.top, s * p.t / 2], [p.L / 2, p.top, s * p.t / 2]])); [-1, 1].forEach(k => A.push(...S.ligne([...Y.map(y => [k * p.L / 2, y, s * w(p, y)]), [k * p.L / 2, p.top, s * p.t / 2]]))); }
    else { A.push(...S.ligne(PATTE.contour(p, y1).map(([x, y]) => [x, y, s * p.t / 2]))); [-1, 1].forEach(k => A.push(...S.ligne(Y.map(y => [cx + k * xx(y), y, s * w(p, y)])))); }
    A.push(cx - xx(p.e), p.e, s * w(p, p.e), cx + xx(p.e), p.e, s * w(p, p.e)); if (A6.has(4)) A.push(...S.ligne(S.rond(p.d / 2, p.ox, p.h, p.n || 48).map(([x, y]) => [x, y, s * p.t / 2]), 1)); });
  if (brut) [-1, 1].forEach(k => A.push(k * p.L / 2, p.top, -p.t / 2, k * p.L / 2, p.top, p.t / 2)); else if (p.R <= 0) [-1, 1].forEach(k => A.push(cx + k * p.b / 2, p.e, -w(p, p.e), cx + k * p.b / 2, p.e, w(p, p.e)));
  o.aretes = A; /* tangentes : la limite entre le congé et la face plane, trait fin */
  o.tangentes = [-1, 1].flatMap(s => [cx - xx(y1), y1, s * p.t / 2, cx + xx(y1), y1, s * p.t / 2]); o.p = p; return o; };
/* volume exact par intégration, tranche par tranche */
PATTE.masse = (q = {}) => { const p = { ...DEF, ...q }, n = 4000, T = PATTE.trous(p).length; let V = (p.L * p.H - T * PI * p.dv ** 2 / 4) * p.e, M = V * p.e / 2; const y1 = p.h + p.b / 2; for (let i = 0; i < n; i++) { const y = p.e + (y1 - p.e) * (i + .5) / n, x = y <= p.h ? X(p, y) : Math.sqrt(Math.max(0, p.b ** 2 / 4 - (y - p.h) ** 2)), tr = Math.abs(y - p.h) < p.d / 2 ? Math.sqrt(p.d ** 2 / 4 - (y - p.h) ** 2) : 0, a = 4 * (x - tr) * w(p, y) * (y1 - p.e) / n; V += a; M += a * y; } return { V, m: V * PATTE.rho, y: M / V }; };
/* le maillage de la patte pour une vue : couleur `actif` sur la partie qu'on vient de créer */
PATTE.objet = (k, q = {}, etape = 6, o = {}) => { const s = PATTE.solide(q, etape), g = k.groupe(), m = (P, c) => { const G = k.geo(P, 30), x = new k.T.Mesh(G, typeof c === 'string' ? k.mat(c) : c); g.add(x); return x; }; const c = o.c || 'acier'; g.parts = { semelle: m(s.semelle, o.semelle || c), pied: m(s.pied, o.pied || o.oreille || c), oreille: m(s.oreille, o.oreille || c) }; g.add(k.traits(s.aretes, o.trait || '#141a22', o.e || 1.6), k.traits(s.tangentes, '#141a22', .8, { op: .5 })); g.s = s; return g; };
/* la géométrie du calcul 3D (patte3d.js), décodée une fois */
let dec; PATTE.calcul = () => dec || (dec = new Promise((ok, non) => { if (window.PATTE3D) return ok(); const s = document.createElement('script'); s.src = 'patte3d.js'; s.onload = ok; s.onerror = non; document.head.append(s); }).then(() => { const oc = b => Uint8Array.from(atob(b), c => c.charCodeAt(0)), R = {}; for (const r of ['A', 'B']) { const D = window.PATTE3D[r], P = new Int16Array(oc(D.pos).buffer), pos = Float32Array.from(P, x => x / 500), tri = new Uint16Array(oc(D.tri).buffer), cas = {}; for (const c in D.cas) cas[c] = { ...D.cas[c], u: D.cas[c].u.map(L => { const d = new Int8Array(oc(L.dep).buffer), b = oc(L.con).buffer, s = L.o === 2 ? new Int16Array(b) : new Int8Array(b), q = L.o === 2 ? 32767 : 127; return { dep: Float32Array.from(d, x => x * L.d / 127), con: Float32Array.from(s, x => x * L.s / q) }; }) }; R[r] = { ...D, pos, tri, cas }; } return R; }));
/* Fx, Fy en newtons → déplacements et contrainte de von Mises à chaque nœud */
PATTE.combine = (C, fx, fy) => { const [a, b] = C.u, n = a.con.length / 6, dep = new Float32Array(3 * n), vm = new Float32Array(n), s = [0, 0, 0, 0, 0, 0]; for (let i = 0; i < 3 * n; i++) dep[i] = fx * a.dep[i] + fy * b.dep[i]; for (let i = 0; i < n; i++) { for (let j = 0; j < 6; j++) s[j] = fx * a.con[6 * i + j] + fy * b.con[6 * i + j]; vm[i] = Math.sqrt(.5 * ((s[0] - s[1]) ** 2 + (s[1] - s[2]) ** 2 + (s[2] - s[0]) ** 2) + 3 * (s[3] ** 2 + s[4] ** 2 + s[5] ** 2)); } return { dep, vm }; };
window.SOL = S; window.PATTE = PATTE;
}
