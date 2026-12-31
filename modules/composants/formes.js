/* formes.js — les composants en 3D, construits à leurs vraies cotes (mm). L'axe de rotation est toujours x.
   Une pièce coupée perd le quart avant-haut (y > 0 et z > 0) et montre deux faces de coupe mates. */
{
const T = window.THREE, K = window.K, TAU = K.TAU, F = window.F = {};
if (T) {
const q90 = Math.PI / 2;
const mesh = (g, m) => new T.Mesh(g, m);
F.grp = (...m) => { const g = new T.Group(); m.flat().forEach(x => x && g.add(x)); return g; };
F.at = (o, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); return o; };

/* ---------- solide de révolution : profil fermé [[x, r]…] ; o.cut = enlever le quart avant ; o.seg ---------- */
F.rev = (P, mat, o = {}) => {
  let A = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; A += a[0] * b[1] - b[0] * a[1]; }
  const Q = A < 0 ? P.slice().reverse() : P, n = Q.length, a0 = o.cut ? q90 : 0, a1 = TAU, seg = o.seg || (o.cut ? 60 : 80);
  const E = Q.map((p, i) => { const q = Q[(i + 1) % n], dx = q[0] - p[0], dr = q[1] - p[1], l = Math.hypot(dx, dr) || 1; return [dr / l, -dx / l, l]; });
  const pos = [], nor = [], id = []; let b = 0;
  for (let k = 0; k < n; k++) {
    if (E[k][2] < 1e-6) continue; const p = Q[k], q = Q[(k + 1) % n]; if (p[1] < 1e-6 && q[1] < 1e-6) continue;
    /* arêtes voisines presque alignées : normale moyenne, sinon arête vive */
    const e = E[k], pr = E[(k + n - 1) % n], nx = E[(k + 1) % n], mix = (u, v) => { const c = u[0] * v[0] + u[1] * v[1]; if (c < .86) return u; const x = u[0] + v[0], y = u[1] + v[1], l = Math.hypot(x, y); return [x / l, y / l]; }, n0 = mix(e, pr), n1 = mix(e, nx);
    for (let i = 0; i <= seg; i++) { const a = a0 + (a1 - a0) * i / seg, c = Math.cos(a), s = Math.sin(a); pos.push(p[0], p[1] * c, p[1] * s, q[0], q[1] * c, q[1] * s); nor.push(n0[0], n0[1] * c, n0[1] * s, n1[0], n1[1] * c, n1[1] * s); if (i < seg) { const v = b + i * 2; id.push(v, v + 1, v + 2, v + 1, v + 3, v + 2); } }
    b += (seg + 1) * 2;
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setIndex(id);
  const m = mesh(g, mat); if (!o.cut) return m;
  const f = T.ShapeUtils.triangulateShape(Q.map(p => new T.Vector2(p[0], p[1])), []), cp = [], cn = [];
  [[a0, 1], [a1, -1]].forEach(([a, s]) => { const c = Math.cos(a), z = Math.sin(a); f.forEach(t => (s > 0 ? t.slice().reverse() : t).forEach(i => { cp.push(Q[i][0], Q[i][1] * c, Q[i][1] * z); cn.push(0, s * z, -s * c); })); });
  const h = new T.BufferGeometry(); h.setAttribute('position', new T.Float32BufferAttribute(cp, 3)); h.setAttribute('normal', new T.Float32BufferAttribute(cn, 3));
  return F.grp(m, mesh(h, o.cap || K.M.coupe('#cfd3d8')));
};
/* rectangle [x0, x1] × [r0, r1] à petits chanfreins */
F.rect = (x0, x1, r0, r1, c = .4) => [[x0 + c, r0], [x1 - c, r0], [x1, r0 + c], [x1, r1 - c], [x1 - c, r1], [x0 + c, r1], [x0, r1 - c], [x0, r0 + c]];
/* arc de cercle du profil : centre (x, r), rayon, angles en degrés comptés depuis +x */
F.arc = (x, r, R, a, b, n = 14) => { const o = []; for (let i = 0; i <= n; i++) { const t = (a + (b - a) * i / n) * Math.PI / 180; o.push([x + R * Math.cos(t), r + R * Math.sin(t)]); } return o; };

/* ---------- extrusion d'un contour (plan y, z), de x0 à x1 ---------- */
F.ext = (shape, x0, x1, mat, o = {}) => {
  const b = o.bevel || 0, g = new T.ExtrudeGeometry(shape, { depth: x1 - x0 - 2 * b, bevelEnabled: !!b, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 1, curveSegments: o.seg || 32 });
  g.translate(0, 0, x0 + b); g.applyMatrix4(new T.Matrix4().set(0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 0, 1)); g.computeVertexNormals(); return mesh(g, mat);
};
F.shape = P => { const s = new T.Shape(); P.forEach((p, i) => (i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1]))); s.closePath(); return s; };
F.hole = (s, x, y, r) => { const h = new T.Path(); h.absarc(x, y, r, 0, TAU, true); s.holes.push(h); return s; };
F.disk = (r) => { const s = new T.Shape(); s.absarc(0, 0, r, 0, TAU, false); return s; };
F.hexa = (s, a = 0) => Array.from({ length: 6 }, (_, i) => { const t = a + i * Math.PI / 3, R = s / Math.sqrt(3); return [R * Math.cos(t), R * Math.sin(t)]; });
F.box = (w, h, d, mat, x = 0, y = 0, z = 0) => F.at(mesh(new T.BoxGeometry(w, h, d), mat), x, y, z);
F.cylx = (r, x0, x1, mat, y = 0, z = 0, s = 40) => { const m = mesh(new T.CylinderGeometry(r, r, x1 - x0, s), mat); m.rotation.z = q90; return F.at(m, (x0 + x1) / 2, y, z); };

/* ---------- roulement rigide à billes ---------- */
/* proportions : diamètre moyen dm, bille Dw ≈ 0,3 (D − d), épaulements au tiers ; le nombre de billes suit le remplissage habituel */
F.prop = (d, D, B, k = .3) => { const dm = (d + D) / 2, w = Math.min((D - d) * k, B * .72); return { d, D, B, dm, w, z: Math.max(6, Math.round(.6 * Math.PI * dm / w)), ri: d / 2 + (D - d) * .165, re: D / 2 - (D - d) * .165 }; };
F.bagues = (p, x = 0) => {
  const { d, D, B, dm, w, ri, re } = p, c = Math.min(.6, B * .06), R = w * .52, m = dm / 2, h = B / 2, ai = Math.acos((m - ri) / R), ae = Math.acos((re - m) / R), n = 12, bi = [], be = [];
  for (let i = 0; i <= n; i++) { const t = ai - 2 * ai * i / n; bi.push([x + R * Math.sin(t), m - R * Math.cos(t)]); const u = -ae + 2 * ae * i / n; be.push([x + R * Math.sin(u), m + R * Math.cos(u)]); }
  return { int: [[x - h + c, d / 2], [x + h - c, d / 2], [x + h, d / 2 + c], [x + h, ri], ...bi, [x - h, ri], [x - h, d / 2 + c]], ext: [[x - h, re], ...be, [x + h, re], [x + h, D / 2 - c], [x + h - c, D / 2], [x - h + c, D / 2], [x - h, D / 2 - c]] };
};
/* cage en tôle : deux rubans ondulés, bombés autour de chaque bille, et leurs rivets */
F.cage = (dm, w, z, mat, larg) => {
  const g = new T.Group(), r = dm / 2, l = larg || w * .34, e = w * .09, R = w / 2 + e * 1.1, N = z * 18, ax = t => { const s = r * Math.abs(((t * z / TAU + .5) % 1 - .5) * TAU / z); return Math.max(e * .55, s < R ? Math.sqrt(R * R - s * s) : 0); };
  [1, -1].forEach(sg => {
    const pos = [], id = [];
    for (let i = 0; i <= N; i++) { const t = i / N * TAU, a = ax(t), c = Math.cos(t), s = Math.sin(t); [[a, r - l / 2], [a, r + l / 2], [a + e, r + l / 2], [a + e, r - l / 2]].forEach(q => pos.push(sg * q[0], q[1] * c, q[1] * s)); if (i < N) for (let j = 0; j < 4; j++) { const u = i * 4 + j, v = i * 4 + (j + 1) % 4; id.push(u, v, u + 4, v, v + 4, u + 4); } }
    const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); b.setIndex(id); const nb = b.toNonIndexed(); nb.computeVertexNormals(); g.add(mesh(nb, mat));
  });
  for (let i = 0; i < z; i++) { const t = (i + .5) / z * TAU; g.add(F.cylx(w * .11, -e * 2.6, e * 2.6, mat, r * Math.cos(t), r * Math.sin(t), 12)); }
  return g;
};
/* o : cut, joints ('2RS', '2Z' ou ''), x ; renvoie { g, tourne(angle de la bague intérieure) } */
F.rigide = (d, D, B, o = {}) => {
  const p = F.prop(d, D, B), b = F.bagues(p), M = K.M, cap = M.coupe('#d8dce1'), g = new T.Group(), rot = new T.Group();
  const bi = F.rev(b.int, M.acier(), { cut: o.cut, cap }), be = F.rev(b.ext, M.acier(), { cut: o.cut, cap });
  const sph = new T.SphereGeometry(p.w / 2, 28, 20);
  for (let i = 0; i < p.z; i++) { const t = i / p.z * TAU; rot.add(F.at(mesh(sph, M.poli()), 0, p.dm / 2 * Math.cos(t), p.dm / 2 * Math.sin(t))); }
  if (o.cage !== false) rot.add(F.cage(p.dm, p.w, p.z, M.laiton()));
  g.add(bi, be, rot);
  if (o.joints) { const e = B * .05, x = B / 2 - e * 1.6, m = o.joints === '2Z' ? M.acier() : M.noir(); [1, -1].forEach(s => g.add(F.rev([[s * x, p.ri + .15], [s * (x + e), p.ri + .15], [s * (x + e), p.re + .5], [s * x, p.re + .5]], m, { cut: o.cut, cap: M.coupe('#3a3d43') }))); }
  return { g, p, bi, be, rot, tourne: a => { rot.rotation.x = -a * (1 - p.w / p.dm) / 2; } };
};

/* ---------- les autres familles : même principe, un seul constructeur par famille ---------- */
const elem = (geo, z, r, o = {}) => { const g = new T.Group(); for (let i = 0; i < z; i++) { const a = new T.Group(), m = mesh(geo, K.M.poli()); m.position.set(o.x || 0, r, 0); if (o.pente) m.rotation.z = o.pente; a.add(m); a.rotation.x = i / z * TAU + (o.dec || 0); g.add(a); } return g; };
const peigne = (z, r, x0, x1, e, mat) => { const g = F.grp(F.rev(F.rect(x0 - e, x0, r - e, r + e, .1), mat), F.rev(F.rect(x1, x1 + e, r - e, r + e, .1), mat)); for (let i = 0; i < z; i++) { const a = new T.Group(); a.add(F.box(x1 - x0, e * 1.7, e * .9, mat, (x0 + x1) / 2, r, 0)); a.rotation.x = (i + .5) / z * TAU; g.add(a); } return g; };
const cylg = (r, l) => { const h = l / 2, c = r * .16, P = [[0, -h], [r - c, -h], [r, -h + c], [r, h - c], [r - c, h], [0, h]].map(p => new T.Vector2(p[0], p[1])), g = new T.LatheGeometry(P, 26); g.rotateZ(-q90); return g; };
F.FAM = {
  rigide: cut => F.rigide(20, 47, 14, { cut }),
  oblique: cut => {
    const p = F.prop(20, 47, 14), M = K.M, cap = M.coupe('#d8dce1'), h = 7, m = p.dm / 2, R = p.w * .52, g = new T.Group(), rot = new T.Group();
    const I = [], E = []; /* angle de contact 40° : un épaulement haut de chaque côté, en diagonale */
    for (let i = 0; i <= 14; i++) { const u = (-20 - (140) * i / 14) * Math.PI / 180; I.push([R * Math.cos(u), m + R * Math.sin(u)]); }
    for (let i = 0; i <= 14; i++) { const u = (160 - 140 * i / 14) * Math.PI / 180; E.push([R * Math.cos(u), m + R * Math.sin(u)]); }
    const riG = p.ri + 1.9;
    const pi = [[-h + .6, 10], [h - .6, 10], [h, 10.6], [h, p.ri - 1.2], ...I.filter(q => q[1] < p.ri + 1.7 && !(q[0] > 0 && q[1] > p.ri - 1.2)), [-h, riG]], pe = [[-h, p.re + 1.2], ...E.filter(q => q[1] > p.re - 1.7 && !(q[0] < 0 && q[1] < p.re + 1.2)), [h, p.re - 1.9], [h, 22.9], [h - .6, 23.5], [-h + .6, 23.5], [-h, 22.9]];
    g.add(F.rev(pi, M.acier(), { cut, cap }), F.rev(pe, M.acier(), { cut, cap })); const z = p.z + 2; rot.add(elem(new T.SphereGeometry(p.w / 2, 26, 18), z, m), F.cage(p.dm, p.w, z, M.laiton())); g.add(rot);
    return { g, p, rot, tourne: a => { rot.rotation.x = -a * .4; } };
  },
  rotuleBilles: cut => {
    const M = K.M, cap = M.coupe('#d8dce1'), w = 6.4, m = 16.4, xr = 3.5, Rs = Math.hypot(xr, m) + w / 2, g = new T.Group(), rot = new T.Group(), ext = new T.Group(), h = 7, E = [], I = [];
    for (let i = 0; i <= 18; i++) { const x = -h + 2 * h * i / 18; E.push([x, Math.sqrt(Rs * Rs - x * x)]); }
    const R = w * .52; for (const s of [1, -1]) for (let i = 0; i <= 8; i++) { const u = (s > 0 ? -35 - 95 * i / 8 : -50 - 95 * i / 8) * Math.PI / 180; I.push([s * xr + R * Math.cos(u), m + R * Math.sin(u)]); }
    g.add(F.rev([[-h + .6, 10], [h - .6, 10], [h, 10.6], [h, 14.4], ...I, [-h, 14.4], [-h, 10.6]], M.acier(), { cut, cap }));
    ext.add(F.rev([...E, [h, 22.9], [h - .6, 23.5], [-h + .6, 23.5], [-h, 22.9]], M.acier(), { cut, cap })); g.add(ext);
    const s = new T.SphereGeometry(w / 2, 26, 18), z = 12; rot.add(elem(s, z, m, { x: xr }), elem(s, z, m, { x: -xr, dec: TAU / 24 }), F.rev(F.rect(-.7, .7, m - 1.4, m + 1.5, .1), M.laiton()), F.rev(F.rect(6.2, 7, m - 1.2, m + 1.6, .1), M.laiton()), F.rev(F.rect(-7, -6.2, m - 1.2, m + 1.6, .1), M.laiton())); g.add(rot);
    return { g, rot, ext, bascule: true, tourne: a => { rot.rotation.x = -a * .4; } };
  },
  rouleaux: cut => {
    const M = K.M, cap = M.coupe('#d8dce1'), g = new T.Group(), rot = new T.Group(), int = new T.Group(), h = 7, r = 3.75, m = 16.9, l = 8.4;
    int.add(F.rev(F.rect(-h, h, 10, m - r, .5), M.acier(), { cut, cap }));
    g.add(int, F.rev([[-h, 19.3], [-l / 2 - .1, 19.3], [-l / 2 - .1, m + r], [l / 2 + .1, m + r], [l / 2 + .1, 19.3], [h, 19.3], [h, 22.9], [h - .6, 23.5], [-h + .6, 23.5], [-h, 22.9]], M.acier(), { cut, cap }));
    rot.add(elem(cylg(r, l), 11, m), peigne(11, m, -l / 2 - .3, l / 2 + .3, .8, M.laiton())); g.add(rot);
    return { g, rot, int, glisse: true, tourne: a => { rot.rotation.x = -a * .39; } };
  },
  rotuleRouleaux: cut => {
    const M = K.M, cap = M.coupe('#d8dce1'), g = new T.Group(), rot = new T.Group(), ext = new T.Group(), h = 9, w = 7, m = 16.6, xr = 4.3, inc = .26, Rs = Math.hypot(xr, m) + w / 2 - .05, E = [];
    for (let i = 0; i <= 18; i++) { const x = -h + 2 * h * i / 18; E.push([x, Math.sqrt(Rs * Rs - x * x)]); }
    const P = []; for (let i = 0; i <= 12; i++) { const y = -3.5 + 7 * i / 12; P.push(new T.Vector2(w / 2 - (y * y) / (2 * Rs), y)); } const to = new T.LatheGeometry([new T.Vector2(0, -3.5), ...P, new T.Vector2(0, 3.5)], 26); to.rotateZ(-q90);
    g.add(F.rev([[-h + .6, 10], [h - .6, 10], [h, 10.6], [h, 12.6], [7.6, 13.2], [7.2, 12], [1.1, 14], [.9, 14.6], [-.9, 14.6], [-1.1, 14], [-7.2, 12], [-7.6, 13.2], [-h, 12.6], [-h, 10.6]], M.acier(), { cut, cap }));
    ext.add(F.rev([...E, [h, 24.4], [h - .6, 25], [-h + .6, 25], [-h, 24.4]], M.acier(), { cut, cap })); g.add(ext);
    rot.add(elem(to, 13, m, { x: xr, pente: -inc }), elem(to, 13, m, { x: -xr, pente: inc, dec: TAU / 26 }), F.rev(F.rect(-.6, .6, m - 1.2, m + 2, .1), M.laiton()), F.rev(F.rect(8, 8.7, m - 2.6, m + .6, .1), M.laiton()), F.rev(F.rect(-8.7, -8, m - 2.6, m + .6, .1), M.laiton())); g.add(rot);
    return { g, rot, ext, bascule: true, tourne: a => { rot.rotation.x = -a * .39; } };
  },
  coniques: cut => {
    const M = K.M, cap = M.coupe('#d8dce1'), g = new T.Group(), rot = new T.Group(), ext = new T.Group();
    /* sommets confondus : les génératrices des deux pistes et du rouleau se coupent sur l'axe */
    const S = -62, a = Math.atan(16.6 / 62), b1 = a - .047, b2 = a + .047, x0 = -5, x1 = 6, r = (x, t) => (x - S) * Math.tan(t);
    g.add(F.rev([[-7.4, 10.4], [-7, 10], [6.6, 10], [7.4, 10.8], [7.4, r(7.4, a) - .3], [6.3, r(6.3, a) - .1], [6.1, r(6.1, b1)], [-5.2, r(-5.2, b1)], [-5.4, r(-5.4, b1) + 1], [-7.4, r(-7.4, b1) + 1]], M.acier(), { cut, cap }));
    ext.add(F.rev([[-7.4, r(-7.4, b2)], [5, r(5, b2)], [5, 23], [4.5, 23.5], [-6.8, 23.5], [-7.4, 22.9]], M.acier(), { cut, cap })); g.add(ext);
    const L = 11, ra = Math.tan(.047) * (x0 - S) / Math.cos(a), rb = Math.tan(.047) * (x1 - S) / Math.cos(a), c = new T.LatheGeometry([[0, -L / 2], [ra - .3, -L / 2], [ra, -L / 2 + .3], [rb, L / 2 - .3], [rb - .3, L / 2], [0, L / 2]].map(p => new T.Vector2(p[0], p[1])), 26); c.rotateZ(-q90);
    const z = 15; rot.add(elem(c, z, r(.5, a), { x: .5, pente: a })); const cg = new T.Group(); for (let i = 0; i < z; i++) { const u = new T.Group(), q = F.box(12.4, .8, 1.1, M.laiton(), .5, r(.5, a) + .9, 0); q.rotation.z = a; u.add(q); u.rotation.x = (i + .5) / z * TAU; cg.add(u); }
    cg.add(F.rev([[-6.6, r(-6.6, a) + .2], [-5.6, r(-5.6, a) + .2], [-5.6, r(-5.6, a) + 1.3], [-6.6, r(-6.6, a) + 1.3]], M.laiton()), F.rev([[6.5, r(6.5, a) + .5], [7.3, r(7.3, a) + .5], [7.3, r(7.3, a) + 1.5], [6.5, r(6.5, a) + 1.5]], M.laiton())); rot.add(cg); g.add(rot);
    return { g, rot, ext, separe: true, tourne: q => { rot.rotation.x = -q * .39; } };
  },
  aiguilles: cut => {
    const M = K.M, cap = M.coupe('#d8dce1'), g = new T.Group(), rot = new T.Group(), h = 8, r = 1.25, m = 11.25;
    g.add(F.rev([[-h, 11.4], [-h, 13], [-h + .6, 13.5], [h - .6, 13.5], [h, 13], [h, 11.4], [h - .9, 11.4], [h - .9, 12.5], [-h + .9, 12.5], [-h + .9, 11.4]], M.acier(), { cut, cap }));
    rot.add(elem(cylg(r, 12.6), 20, m), peigne(20, m, -6.5, 6.5, .5, M.laiton())); g.add(rot);
    return { g, rot, sansBague: true, tourne: a => { rot.rotation.x = -a * .44; } };
  },
  butee: cut => {
    const M = K.M, cap = M.coupe('#d8dce1'), g = new T.Group(), rot = new T.Group(), arb = new T.Group(), w = 5.6, m = 13.9, R = w * .53, gr = s => { const o = []; for (let i = 0; i <= 10; i++) { const u = (-55 + 110 * i / 10) * Math.PI / 180; o.push([s * (R * Math.cos(u)), m + R * Math.sin(u)]); } return o; };
    arb.add(F.rev([[5, 10.4], [5, 17.2], [4.6, 17.6], [1.9, 17.6], ...gr(1).reverse(), [1.9, 10.1], [4.6, 10]], M.acier(), { cut, cap })); g.add(arb);
    g.add(F.rev([[-5, 10.7], [-5, 17.2], [-4.6, 17.5], [-1.9, 17.5], ...gr(-1).reverse(), [-1.9, 10.6], [-4.6, 10.5]], M.acier(), { cut, cap }));
    rot.add(elem(new T.SphereGeometry(w / 2, 26, 18), 12, m), F.rev(F.rect(-.7, .7, m - 2.5, m + 2.4, .1), M.laiton())); g.add(rot);
    return { g, rot, arb, axial: true, tourne: a => { rot.rotation.x = -a * .5; } };
  }
};

/* ---------- pignon à denture droite en développante ---------- */
F.dents = (z, m) => {
  const r = z * m / 2, rb = r * Math.cos(Math.PI / 9), ra = r + m, rf = r - 1.25 * m, inv = t => Math.tan(t) - t, i0 = inv(Math.PI / 9), P = [], n = 7, rs = Math.max(rb, rf);
  for (let k = 0; k < z; k++) {
    const c = k / z * TAU, half = R => Math.PI / (2 * z) + i0 - inv(Math.acos(Math.min(1, rb / R))), L = [];
    for (let i = 0; i <= n; i++) { const R = rs + (ra - rs) * i / n; L.push([R, half(R)]); }
    const h0 = L[0][1], pas = Math.PI / z; P.push([rf, c - pas * .999], [rf, c - h0 - .02]); L.forEach(q => P.push([q[0], c - q[1]])); L.slice().reverse().forEach(q => P.push([q[0], c + q[1]])); P.push([rf, c + h0 + .02]);
  }
  return P.map(([R, t]) => [R * Math.cos(t), R * Math.sin(t)]);
};
/* alésage avec rainure de clavette : rayon r, rainure largeur b, profondeur t2 au-dessus du diamètre ; rainure en +y */
F.alesage = (r, b, t2) => { const h = new T.Path(), a = Math.asin(b / 2 / r); h.moveTo(b / 2, r * Math.cos(a)); h.absarc(0, 0, r, q90 - a, q90 + a, true); h.lineTo(-b / 2, r + t2); h.lineTo(b / 2, r + t2); h.closePath(); return h; };
F.pignon = (z, m, x0, x1, r, b, t2, mat) => { const s = F.shape(F.dents(z, m)); s.holes.push(F.alesage(r, b, t2)); return F.ext(s, x0, x1, mat, { bevel: .5, seg: 48 }); };

/* ---------- clavette forme A, posée sur le dessus (+y), dessous à la cote y0 ---------- */
F.clavette = (b, h, L, xc, y0, mat) => { const s = new T.Shape(), r = b / 2, l = L / 2 - r; s.moveTo(-l, -r); s.lineTo(l, -r); s.absarc(l, 0, r, -q90, q90, false); s.lineTo(-l, r); s.absarc(-l, 0, r, q90, q90 * 3, false); const c = .35, g = new T.ExtrudeGeometry(s, { depth: h - 2 * c, bevelEnabled: true, bevelThickness: c, bevelSize: c, bevelOffset: -c, bevelSegments: 1, curveSegments: 14 }); g.rotateX(-q90); g.translate(xc, y0 + c, 0); return mesh(g, mat); };

/* ---------- arbre : révolution, avec de vraies rainures de clavette (en +y) ----------
   Z : tronçons [x0, x1, r] ; R : rainures {x0, x1, b, t} ; G : gorges [x0, x1, r] ; ch : chanfrein des bouts */
F.arbre = (Z, R, G, mat, ch = 1) => {
  const g = new T.Group(), cuts = new Set(); Z.forEach(z => { cuts.add(z[0]); cuts.add(z[1]); }); G.forEach(z => { cuts.add(z[0]); cuts.add(z[1]); }); R.forEach(z => { cuts.add(z.x0); cuts.add(z.x1); });
  const X = [...cuts].sort((a, b) => a - b), ray = x => { for (const q of G) if (x > q[0] && x < q[1]) return q[2]; for (const q of Z) if (x > q[0] && x < q[1]) return q[2]; return 0; }, rai = x => R.find(q => x > q.x0 && x < q.x1);
  /* tronçons lisses regroupés entre deux rainures */
  let cur = []; const flush = () => { if (!cur.length) return; const P = [[cur[0][0], 0]]; cur.forEach(([a, b, r], i) => { const deb = a === X[0], fin = b === X[X.length - 1]; if (deb) P.push([a, r - ch], [a + ch, r]); else P.push([a, r]); if (fin) P.push([b - ch, r], [b, r - ch]); else P.push([b, r]); }); P.push([cur[cur.length - 1][1], 0]); g.add(F.rev(P, mat)); cur = []; };
  for (let i = 0; i < X.length - 1; i++) {
    const a = X[i], b = X[i + 1], m = (a + b) / 2, r = ray(m), k = rai(m); if (!r) continue;
    if (!k) { cur.push([a, b, r]); continue; } flush();
    /* tronçon rainuré : pourtour lisse, fond plat, joues, et petites marches qui dessinent les bouts arrondis */
    const rb = k.b / 2, pos = [], nor = [], q4 = (A, B, C, D, N) => { [A, B, C, A, C, D].forEach(p => { pos.push(...p); nor.push(...N); }); }, yf = r - k.t, n = 7, W = [];
    if (a === k.x0) for (let j = 0; j < n; j++) { const u0 = rb * j / n, u1 = rb * (j + 1) / n, um = (u0 + u1) / 2; W.push([a + u0, a + u1, Math.sqrt(rb * rb - (rb - um) * (rb - um))]); }
    W.push([a === k.x0 ? a + rb : a, b === k.x1 ? b - rb : b, rb]);
    if (b === k.x1) for (let j = n - 1; j >= 0; j--) { const u0 = rb * j / n, u1 = rb * (j + 1) / n, um = (u0 + u1) / 2; W.push([b - u1, b - u0, Math.sqrt(rb * rb - (rb - um) * (rb - um))]); }
    W.forEach(([x0, x1, w], l) => {
      const t = Math.asin(w / r), h = r * Math.cos(t), S = 72;
      for (let i = 0; i < S; i++) { const u = t + (TAU - 2 * t) * i / S, v = t + (TAU - 2 * t) * (i + 1) / S, p = (x, a) => [x, r * Math.cos(a), r * Math.sin(a)], N = a => [0, Math.cos(a), Math.sin(a)]; [[x0, u], [x1, u], [x1, v], [x0, u], [x1, v], [x0, v]].forEach(([x, a]) => { pos.push(...p(x, a)); nor.push(...N(a)); }); }
      q4([x0, yf, -w], [x0, yf, w], [x1, yf, w], [x1, yf, -w], [0, 1, 0]);
      q4([x0, yf, w], [x0, h, w], [x1, h, w], [x1, yf, w], [0, 0, -1]); q4([x0, yf, -w], [x1, yf, -w], [x1, h, -w], [x0, h, -w], [0, 0, 1]);
      const w0 = l ? W[l - 1][2] : 0, d = Math.sign(w - w0); if (Math.abs(w - w0) > 1e-6) [1, -1].forEach(s => q4([x0, yf, s * w0], [x0, h, s * w0], [x0, h, s * w], [x0, yf, s * w], [d, 0, 0]));
      if (l === W.length - 1) [1, -1].forEach(s => q4([x1, yf, 0], [x1, h, 0], [x1, h, s * w], [x1, yf, s * w], [-1, 0, 0]));
    });
    /* sens des triangles accordé aux normales */
    for (let i = 0; i < pos.length; i += 9) { const A = pos.slice(i, i + 9), ux = A[3] - A[0], uy = A[4] - A[1], uz = A[5] - A[2], vx = A[6] - A[0], vy = A[7] - A[1], vz = A[8] - A[2], d = (uy * vz - uz * vy) * nor[i] + (uz * vx - ux * vz) * nor[i + 1] + (ux * vy - uy * vx) * nor[i + 2]; if (d < 0) for (let c = 0; c < 3; c++) { [pos, nor].forEach(q => { const t = q[i + 3 + c]; q[i + 3 + c] = q[i + 6 + c]; q[i + 6 + c] = t; }); } }
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.add(mesh(geo, mat));
  }
  flush(); return g;
};

/* ---------- anneau élastique d'arbre (circlips extérieur) et d'alésage ---------- */
F.circlip = (d3, b, a, s, x0, mat, o = {}) => {
  const n = 60, gap = o.int ? .3 : .34, ri = d3 / 2, S = new T.Shape(), I = [], O = [];
  for (let i = 0; i <= n; i++) { const t = gap + (TAU - 2 * gap) * i / n, k = .55 + .45 * Math.sin((t) / 2) ** 2; O.push([t, k * b]); }
  const pt = (r, t) => [r * Math.sin(t), r * Math.cos(t)], e = o.int ? -1 : 1, lob = .26;
  /* oreilles : plus larges, percées */
  const base = O.map(([t, w]) => pt(ri, t)), fly = O.map(([t, w]) => pt(ri + e * w, t)); const l0 = [pt(ri, gap), pt(ri + e * a, gap), pt(ri + e * a, gap + lob * .8), pt(ri + e * a * .75, gap + lob)], l1 = l0.map(p => [-p[0], p[1]]).reverse();
  const inside = O.map(([t, w], i) => [t, fly[i]]).filter(q => q[0] > gap + lob * 1.1 && q[0] < TAU - gap - lob * 1.1).map(q => q[1]);
  const s2 = F.shape([...l0, ...inside, ...l1.slice(0, 3), l1[3], ...base.slice().reverse()]); const rt = ri + e * a * .52, h = pt(rt, gap + lob * .42); F.hole(s2, h[0], h[1], a * .2); F.hole(s2, -h[0], h[1], a * .2); return F.ext(s2, x0, x0 + s, mat, { seg: 16 });
};

/* ---------- vis : tête au-dessous de x = 0, tige vers +x ---------- */
F.VISD = { 4: [.7, 7, 4, 3, 7, 2.8], 5: [.8, 8.5, 5, 4, 8, 3.5], 6: [1, 10, 6, 5, 10, 4], 8: [1.25, 13, 8, 6, 13, 5.3], 10: [1.5, 16, 10, 8, 16, 6.4], 12: [1.75, 18, 12, 10, 18, 7.5] }; /* pas, Ø tête CHC, haut. CHC, clé 6 pans creux, plat H, haut. H */
F.filet = (d, p, x0, x1, mat, fin) => {
  const r1 = d / 2, r3 = d / 2 - .6134 * p, nt = fin ? 44 : 30, per = fin ? 10 : 6, nx = Math.round((x1 - x0) / p * per), pos = [], id = [];
  for (let i = 0; i <= nx; i++) { const x = x0 + (x1 - x0) * i / nx; for (let j = 0; j <= nt; j++) { const t = j / nt * TAU; let f = ((x / p - j / nt) % 1 + 1) % 1; const h = K.clamp((1 - Math.abs(2 * f - 1)) * 1.45 - .16, 0, 1), end = K.clamp((x1 - x) / p, 0, 1), r = Math.min(r3 + (r1 - r3) * h, r3 - .25 * p + (r1 - r3 + .25 * p) * end); pos.push(x, r * Math.cos(t), r * Math.sin(t)); if (i < nx && j < nt) { const a = i * (nt + 1) + j; id.push(a, a + 1, a + nt + 1, a + 1, a + nt + 2, a + nt + 1); } } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(id); g.computeVertexNormals(); return F.grp(mesh(g, mat), F.rev([[x1 - .01, 0], [x1, 0], [x1, r3 - .22 * p], [x1 - .01, r3 - .22 * p]], mat, { seg: 30 }));
};
F.vis = (type, d, L, o = {}) => {
  const [p, dk, k, s, sh, kh] = F.VISD[d], mat = o.mat || (type === 'H' ? K.M.acier() : K.M.sombre()), g = new T.Group(), b = Math.min(L - (o.lisse ?? 1) * p, o.b || L), nu = L - b;
  const creux = (x0, prof, cle, R, ep, bev) => { const S = F.disk(R), h = new T.Path(); F.hexa(cle).reverse().forEach((q, i) => (i ? h.lineTo(q[0], q[1]) : h.moveTo(q[0], q[1]))); h.closePath(); S.holes.push(h); g.add(F.ext(S, x0, x0 + ep, mat, { bevel: bev, seg: 48 })); const f = mesh(new T.CircleGeometry(cle * .62, 6), K.M.trou()); f.rotation.y = -q90; g.add(F.at(f, x0 + prof, 0, 0)); };
  if (type === 'CHC') { creux(-k, k * .55, s, dk / 2, k, .35); }
  else if (type === 'STHC') { const S = F.disk(d / 2 - .1), h = new T.Path(); F.hexa(d * .5).reverse().forEach((q, i) => (i ? h.lineTo(q[0], q[1]) : h.moveTo(q[0], q[1]))); h.closePath(); S.holes.push(h); g.add(F.ext(S, -.9 * p, p, mat, { bevel: .3, seg: 40 })); const f = mesh(new T.CircleGeometry(d * .31, 6), K.M.trou()); f.rotation.y = -q90; g.add(F.at(f, p * .9, 0, 0)); }
  else if (type === 'FHC') { const R = d, h = d * .55; g.add(F.rev([[-h * .02, 0], [-h * .02, d / 2], [-h + .35, R - .35], [-h, R - .35], [-h, s * .5], [-h * .45, s * .5], [-h * .45, 0]], mat)); const f = mesh(new T.CircleGeometry(s * .5, 6), K.M.trou()); f.rotation.y = -q90; g.add(F.at(f, -h * .46, 0, 0)); }
  else if (type === 'BHC') { const R = d * .875, h = d * .55, P = [[0, 0], [0, R], ...F.arc(h * .55, 0, Math.hypot(R, h * .55), 180 - Math.atan2(R, -h * -.55) * 0 - 58, 162, 8).map(q => [Math.max(-h, Math.min(0, q[0] - 0)), Math.min(R, q[1])])]; g.add(F.rev([[0, 0], [0, R], [-h * .28, R * .96], [-h * .62, R * .8], [-h * .88, R * .58], [-h, R * .42], [-h, s * .4], [-h * .4, s * .4], [-h * .4, 0]], mat)); const f = mesh(new T.CircleGeometry(s * .42, 6), K.M.trou()); f.rotation.y = -q90; g.add(F.at(f, -h * .41, 0, 0)); }
  else { const R = sh / Math.sqrt(3); g.add(F.ext(F.shape(F.hexa(sh)), -kh, 0, mat, { bevel: .3 }), F.rev([[-kh - .2, 0], [-kh - .2, sh * .43], [-kh + .02, sh * .47], [-kh + .02, 0]], mat), F.rev([[0, 0], [0, sh * .46], [.3, sh * .46], [.3, 0]], mat)); }
  if (nu > .05) g.add(F.rev([[0, 0], [0, (nu > 2 * p ? d : d - .8 * p) / 2], [nu, (nu > 2 * p ? d : d - .8 * p) / 2], [nu, 0]], mat, { seg: 40 }));
  g.add(F.filet(d, p, nu, L, mat, o.fin)); return g;
};
F.ecrou = (d, x0, mat = K.M.acier()) => { const [p, , , , sh] = F.VISD[d], h = .82 * d, S = F.shape(F.hexa(sh)); F.hole(S, 0, 0, d / 2 - .25 * p); return F.ext(S, x0, x0 + h, mat, { bevel: .4, seg: 40 }); };
F.rondelle = (d, x0, mat = K.M.acier()) => { const S = F.disk(d * 1.02); F.hole(S, 0, 0, d * .54); return F.ext(S, x0, x0 + d * .17, mat, { seg: 40 }); };

/* ---------- accouplement à étoile : moyeu à griffes et anneau élastique ---------- */
/* n griffes par moyeu ; sens = +1 : griffes vers +x ; x0 = face arrière */
F.moyeu = (x0, L, R, r, g1, sens, dec, mat, o = {}) => {
  const n = o.n || 4, g = new T.Group(), S = F.disk(R); S.holes.push(F.alesage(r, o.b || 6, o.t || 2.8)); const a = sens > 0 ? x0 : x0 - L, c = sens > 0 ? x0 + L : x0 - L - g1;
  g.add(F.ext(S, a, a + L, mat, { bevel: .7, seg: 56 }));
  for (let i = 0; i < n; i++) { const t = dec + i / n * TAU, w = TAU / n / 2 * .72, ri = R * .47, P = [], m = 8; for (let j = 0; j <= m; j++) { const u = t - w * .5 + w * j / m; P.push([R * .985 * Math.cos(u), R * .985 * Math.sin(u)]); } for (let j = 0; j <= m; j++) { const u = t + w * .36 - w * .72 * j / m; P.push([ri * Math.cos(u), ri * Math.sin(u)]); } g.add(F.ext(F.shape(P), c - .05, c + g1, mat, { bevel: .4 })); }
  return g;
};
F.etoile = (x0, e, R, dec, mat, n = 8) => { const P = [], m = 9; for (let i = 0; i < n; i++) { const t = dec + i / n * TAU, w = TAU / n; for (let j = 0; j <= m; j++) { const u = t - w * .2 + w * .4 * j / m; P.push([R * .97 * Math.cos(u), R * .97 * Math.sin(u)]); } for (let j = 0; j <= 4; j++) { const u = t + w * .32 + w * .36 * j / 4; P.push([R * .44 * Math.cos(u), R * .44 * Math.sin(u)]); } } const S = F.shape(P); F.hole(S, 0, 0, R * .3); return F.ext(S, x0, x0 + e, mat, { bevel: .5 }); };

/* ---------- joint à lèvres (coupe type BA : armature, lèvre, ressort) ; ouverture côté sens ---------- */
F.levres = (d, D, b, x0, sens, cut) => {
  const r = d / 2, R = D / 2, X = u => sens > 0 ? x0 + u : x0 + b - u, M = K.M;
  const P = [[0, r + 1.6], [0, R - .3], [.4, R], [b - .4, R], [b, R - .4], [b, R - 1.3], [1.7, R - 1.6], [1.6, r + 3.1], [b * .55, r + 2.7], [b * .92, r + 3.1], [b * .95, r + 1.5], [b * .62, r - .05], [b * .5, r + .7], [1.5, r + 1.4]].map(q => [X(q[0]), q[1]]);
  const t = mesh(new T.TorusGeometry(r + 2.95, .62, 10, 60, cut ? TAU * .75 : TAU), M.acier()); t.rotation.y = q90; if (cut) t.rotation.x = 0; const tg = new T.Group(); tg.add(t); if (cut) tg.rotation.x = -q90 * 0;
  const w = new T.Group(); w.add(F.rev(P, M.noir(), { cut, cap: M.coupe('#e2b04a') })); if (cut) { const ca = M.coupe('#aeb6c0').clone(); ca.polygonOffset = true; ca.polygonOffsetFactor = ca.polygonOffsetUnits = -4; w.add(F.rev([[.45, r + 2.3], [.45, R - .5], [b - .7, R - .5], [b - .7, R - 1.15], [1.15, R - 1.15], [1.15, r + 2.3]].map(q => [X(q[0]), q[1]]), M.acier(), { cut, cap: ca })); } const tor = F.rev(F.arc(X(b * .74), r + 3.2, .62, 0, 330, 10), M.acier(), { cut, cap: M.coupe('#d8dce1') }); w.add(tor); return w;
};
F.torique = (di, e, x, mat = K.M.noir(), cut) => F.rev(F.arc(x, di / 2 + e / 2, e / 2, 0, 340, 16), mat, { cut, cap: K.M.coupe('#33363c') });

/* ---------- motoréducteur : réducteur coaxial à pattes et moteur asynchrone ; sortie vers +x, face avant à x = 0 ---------- */
F.moteur = (o = {}) => {
  const M = K.M, c = M.moteur(), g = new T.Group(), H = 75;
  g.add(F.rev([[0, 0], [0, 29], [-6, 30], [-7, 50], [-12, 53], [-60, 55], [-64, 62], [-100, 66], [-107, 66], [-107, 0]], c));
  const pat = F.shape([[-70, 0], [70, 0], [70, 11], [52, 14], [44, 40], [-44, 40], [-52, 14], [-70, 11]]); const p1 = F.ext(pat, -22, -8, c), p2 = F.ext(pat, -100, -86, c); [p1, p2].forEach(p => { p.rotation.x = q90 * 0; p.position.set(0, -H, 0); g.add(p); });
  g.add(F.box(92, 8, 128, c, -54, -H + 4, 0));
  /* moteur LS 71 : carcasse à ailettes, boîte à bornes, capot de ventilateur */
  const R = 62, A = []; const n = 44; for (let i = 0; i < n; i++) { const t = i / n * TAU, w = TAU / n; [[R - 6, 0], [R - 6, .5], [R, .56], [R, .94]].forEach(q => A.push([q[0] * Math.cos(t + w * q[1]), q[0] * Math.sin(t + w * q[1])])); }
  g.add(F.rev(F.rect(-122, -107, 0, 70, 2), c), F.ext(F.shape(A), -238, -122, c), F.rev([[-238, 0], [-238, 66], [-242, 68], [-282, 68], [-290, 62], [-290, 12], [-289, 0]], M.sombre()));
  for (let i = 0; i < 5; i++) g.add(F.rev([[-290.4, 16 + i * 9], [-290.4, 19 + i * 9], [-289.9, 19 + i * 9], [-289.9, 16 + i * 9]], M.trou()));
  g.add(F.box(72, 40, 78, M.sombre(), -172, 80, 0), F.box(76, 5, 82, c, -172, 102, 0));
  g.add(F.arbre([[0, 40, 10]], [{ x0: 5, x1: 37, b: 6, t: 3.5 }], [], M.arbre(), 1), F.clavette(6, 6, 32, 21, 6.5, M.laiton()));
  return g;
};
}
}
