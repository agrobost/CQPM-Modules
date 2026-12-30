/* portail3d.js : le moteur de portail en volume, et les symboles des liaisons dans l'espace, dessinés par-dessus comme sur un calque.
   Même repère que portail.js : x suit le vantail fermé, y va vers la cour, z vers le haut. 1 unité = 250 mm.
   Le pilier, le vantail et le vérin sont coupés à mi-hauteur du vérin, pour voir dedans ; le filet de la vis est grossi. */
if (window.THREE && window.K && K.View) {
const T = THREE, S3 = window.S3 = {}, V3 = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), rad = Math.PI / 180, X = V3(1, 0, 0);

/* ---------- le trait dans l'espace ---------- */
const plein = k => K.mat(k, { basic: true, opacity: 1 }), dos = k => { const m = K.mat(k, { basic: true, opacity: 1, dos: 1 }); m.side = T.BackSide; return m; }, rec = k => { const m = K.mat(k, { basic: true, opacity: 1, deux: 1 }); m.side = T.DoubleSide; return m; };
const seg = (a, b, m, r) => { const d = b.clone().sub(a), L = d.length(), o = new T.Mesh(K.geo.cyl, m); o.position.copy(a); o.quaternion.setFromUnitVectors(K.UP, d.divideScalar(L || 1)); o.scale.set(r, L, r); return o; };
/* une ligne brisée épaisse */
S3.trait = (pts, k, r) => { const g = new T.Group(), m = plein(k); pts.forEach((q, i) => { const a = V3(...q), b = new T.Mesh(K.geo.sph, m); b.position.copy(a); b.scale.setScalar(r); g.add(b); if (i) g.add(seg(V3(...pts[i - 1]), a, m, r)); }); return g; };
/* un volume clair cerné d'un trait : le même volume, plus gros et vu de dos, dessine le contour */
const cerne = (geo, geo2, k) => { const g = new T.Group(); g.add(new T.Mesh(geo2, dos(k)), new T.Mesh(geo, plein('p' + k.slice(1)))); return g; };
S3.cyl = (h, R, k, r) => { const a = new T.CylinderGeometry(R, R, 2 * h, 40), b = new T.CylinderGeometry(R + r, R + r, 2 * h + 2 * r, 40); a.rotateZ(-Math.PI / 2); b.rotateZ(-Math.PI / 2); const g = cerne(a, b, k); [-1, 1].forEach(s => { const o = new T.Mesh(new T.TorusGeometry(R, r, 8, 40), plein(k)); o.rotation.y = Math.PI / 2; o.position.x = s * h; g.add(o); }); return g; };
const boite = (x, y, z, k, r) => { const g = cerne(new T.BoxGeometry(2 * x, 2 * y, 2 * z), new T.BoxGeometry(2 * x + 2 * r, 2 * y + 2 * r, 2 * z + 2 * r), k), s = [-1, 1]; s.forEach(a => s.forEach(b => { g.add(S3.trait([[-x, a * y, b * z], [x, a * y, b * z]], k, r), S3.trait([[a * x, -y, b * z], [a * x, y, b * z]], k, r), S3.trait([[a * x, b * y, -z], [a * x, b * y, z]], k, r)); })); return g; };
S3.bille = (R, k, r) => cerne(new T.SphereGeometry(R, 36, 24), new T.SphereGeometry(R + r, 36, 24), k);
const face = (pts, k) => { const g = new T.BufferGeometry().setFromPoints(pts.map(q => V3(...q))), i = []; for (let j = 2; j < pts.length; j++) i.push(0, j - 1, j); g.setIndex(i); return new T.Mesh(g, rec('p' + k.slice(1))); };
/* le symbole d'une liaison, d'après la table D2.S3 ; a = groupe de la pièce 1, b = groupe de la pièce 2 */
S3.sym = (id, a, b, r = .035) => {
  const g = new T.Group(), gs = [new T.Group(), new T.Group()], arcs = []; g.add(...gs);
  D2.S3[id].forEach(e => {
    const k = e.q === 1 ? a : b, add = (o, c) => { if (c) o.position.set(...c); gs[e.q - 1].add(o); return o; };
    if (e.plein) add(new T.Mesh(new T.BufferGeometry().setFromPoints(e.plein.map(q => V3(...q))), rec(k)));
    else if (e.cyl) add(S3.cyl(e.cyl[1], e.cyl[2], k, r), e.cyl[0]);
    else if (e.box) add(boite(e.box[1], e.box[2], e.box[3], k, r), e.box[0]);
    else if (e.croix) { const [q, h, y, z] = e.croix; [-1, 1].forEach(s => add(S3.trait([[s * (h + r * 1.6), -y * .8, -z * .8], [s * (h + r * 1.6), y * .8, z * .8]], k, r * .7), q) && add(S3.trait([[s * (h + r * 1.6), -y * .8, z * .8], [s * (h + r * 1.6), y * .8, -z * .8]], k, r * .7), q)); }
    else if (e.coin) { const [h, H, w, z] = e.coin, A = [-h, 0, 0], B = [h, 0, 0], C = [H, -w, z], D = [-H, -w, z], E = [H, w, z], F = [-H, w, z]; add(face([A, B, C, D], k)); add(face([A, B, E, F], k)); add(face([D, C, E, F], k)); add(face([A, D, F], k)); add(face([B, C, E], k)); [[A, B], [D, C, E, F, D], [A, D], [A, F], [B, C], [B, E]].forEach(L => add(S3.trait(L, k, r))); }
    else if (e.demi) { const [q, h, R] = e.demi, c = new T.CylinderGeometry(R, R, 2 * h, 40, 1, true, 0, Math.PI); c.rotateZ(-Math.PI / 2); c.rotateX(Math.PI); const o = new T.Mesh(c, rec('p' + k.slice(1))); add(o, q); [-1, 1].forEach(s => { const P = []; for (let i = 0; i <= 20; i++) { const t = Math.PI + Math.PI * i / 20; P.push([s * h, R * Math.cos(t), R * Math.sin(t)]); } add(S3.trait(P, k, r), q); add(S3.trait([[-h, s * R, 0], [h, s * R, 0]], k, r), q); }); }
    else if (e.cu) {
      const [q, R, a0, a1] = e.cu;
      if (a1 - a0 === 360) add(S3.bille(R, k, r), q);
      else { const o = new T.Group(); add(o, q); arcs.push({ o, R, a0, a1, m: plein(k), r, trou: e.trou, s: '' }); }   /* la coupelle fait toujours face à l'œil */
    }
    else if (e.f) { const n = e.l.length; add(face(e.l.slice(0, n - 1), k)); add(S3.trait(e.l, k, r)); }
    else add(S3.trait(e.l, k, e.devant ? r * .75 : r));
  });
  g.userData.mobile = gs[1];
  /* tourne les coupelles vers la caméra, et garde la fente en face du doigt */
  g.userData.oeil = cam => arcs.forEach(A => {
    A.o.quaternion.copy(cam.quaternion);
    let c = [[A.a0, A.a1]];
    if (A.trou) { const d = X.clone().applyQuaternion(cam.quaternion.clone().invert()), L = Math.hypot(d.x, d.y); if (L > .25) { let t = Math.atan2(d.y, d.x) / rad; while (t < A.a0) t += 360; const w = 13; c = t < A.a1 + w ? [[A.a0, t - w], [t + w, A.a1]].filter(z => z[1] - z[0] > 4) : c; } }
    const s = c.flat().map(Math.round).join(); if (s === A.s) return; A.s = s; A.o.clear();
    c.forEach(([p, q]) => { const P = [], N = Math.max(4, Math.round((q - p) / 8)); for (let i = 0; i <= N; i++) { const t = (p + (q - p) * i / N) * rad; P.push([A.R * Math.cos(t), A.R * Math.sin(t), 0]); } A.o.add(S3.trait(P, 'mute', A.r)); A.o.children[A.o.children.length - 1].traverse(m => { if (m.isMesh) m.material = A.m; }); });
  });
  return g;
};
/* le calque : un voile de la couleur du fond, posé entre les pièces et le schéma */
S3.voile = v => {
  const u = { c: { value: V3(1, 1, 1) }, a: { value: 0 } };
  const m = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: u, vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'uniform vec3 c;uniform float a;void main(){gl_FragColor=vec4(c,a);}', transparent: true, depthTest: false, depthWrite: false }));
  m.frustumCulled = false; m.renderOrder = -10; v.ov.add(m);
  const teint = () => { const c = (K.css('--calque').match(/[\d.]+/g) || [255, 255, 255]).map(Number); u.c.value.set(c[0] / 255, c[1] / 255, c[2] / 255); };
  teint(); v.o.retheme = teint;
  return u.a;
};
/* un mouvement de caméra : { az, elv, tg, H = hauteur vue, fov }. Un petit angle de vue donne une vue « à plat » */
S3.camera = v => {
  let de = null, vers = null, k = 1; const dec = V3();
  const lit = () => ({ az: v.az, elv: v.elv, tg: v.tg.clone().sub(dec), H: 2 * v.d * Math.tan(v.cam.fov * rad / 2), fov: v.cam.fov });
  const met = c => { v.az = c.az; v.elv = c.elv; v.tg.copy(c.tg).add(dec); v.cam.fov = c.fov; v.d = c.H / 2 / Math.tan(c.fov * rad / 2); v.cam.updateProjectionMatrix(); };
  return {
    va(c, sec) { vers = { fov: 30, ...c, tg: V3(...c.tg) }; v.az = ((v.az + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; while (vers.az - v.az > Math.PI) vers.az -= 2 * Math.PI; while (vers.az - v.az < -Math.PI) vers.az += 2 * Math.PI; de = lit(); k = 0; v.az0 = vers.az; v.el0 = vers.elv; this.s = K.reduce ? 0 : sec ?? 1.1; if (!this.s) { met(vers); k = 1; } v.dirty = true; },
    pas(dt) { if (k >= 1) return; if (v.drag) { k = 1; return; } k = Math.min(1, k + dt / this.s); const e = k * k * (3 - 2 * k), m = (a, b) => a + (b - a) * e; met({ az: m(de.az, vers.az), elv: m(de.elv, vers.elv), tg: de.tg.clone().lerp(vers.tg, e), H: m(de.H, vers.H), fov: m(de.fov, vers.fov) }); },
    /* décale la vue pour suivre une pièce qui s'en va */
    suit(x, y, z) { v.tg.sub(dec); dec.set(x, y, z); v.tg.add(dec); }
  };
};

/* ==================== le moteur de portail ==================== */
const M = 1 / 250, D = PO.D, Q = 1.12;                     /* Q : grosseur du vérin, un peu forcée pour rester lisible */
S3.portail = el => {
  const v = new K.View(el, { up: 'z', target: [1.6, .55, -.3], az: -1.25, elev: .8, dist: 9, aspect: 1.35, anim: true });
  const cam = S3.camera(v), voile = S3.voile(v), pieces = [];
  const Mt = (hex, o = {}) => K.mat(hex, { metal: .25, rough: .45, ...o });
  const acier = Mt('#8c98aa', { metal: .5, rough: .36 }), acierF = Mt('#5f6d83', { metal: .45, rough: .42 }), alu = Mt('#a9b5c6', { metal: .35, rough: .42 }), aluC = Mt('#c6d0de', { metal: 0, rough: .8 }), bronze = Mt('#b07a1e', { metal: .4, rough: .4 }), cuivre = Mt('#a9551f', { metal: .4, rough: .45 }), noir = Mt('#39455a', { rough: .7 }), pierre = Mt('#8d7c64', { rough: .95, metal: 0 }), pierreC = Mt('#8f7e66', { rough: .95, metal: 0 }), bois = Mt('#8f5f30', { rough: .8, metal: 0 }), boisC = Mt('#ddb989', { rough: .85, metal: 0 }), jaune = Mt('#d79a10', { rough: .5 });
  /* classe d'une pièce : k = groupe ; la couleur du groupe remplace la matière à l'étape 2 */
  const cl = [0, 1, 2, 3, 4].map(k => K.mat('s' + k, { metal: .12, rough: .55 })), clc = [0, 1, 2, 3, 4].map(k => K.mat('p' + k, { metal: 0, rough: .8 })), gx = K.mat('x3', { metal: 0, rough: .9 });
  const pose = (g, k, o, coupe) => { o.traverse(m => { if (m.isMesh) { m.userData.m = m.material; m.userData.k = k; m.userData.c = coupe; pieces.push(m); } }); g.add(o); return o; };
  /* demi-pièce de révolution autour de x, profil [[x, r], …] en mm : la moitié du dessous, et sa face coupée */
  const demi = (g, k, prof, m, mc) => {
    const P = [...prof, prof[0]].map(q => new T.Vector2(q[1] * Q * M, q[0] * M)), l = new T.LatheGeometry(P, 30, 0, Math.PI); l.rotateZ(-Math.PI / 2); l.scale(1, 1, 1);
    l.computeBoundingBox(); if (l.boundingBox.max.z > .01) l.rotateX(Math.PI); if (Math.abs(l.boundingBox.max.y) < .001 || Math.abs(l.boundingBox.min.y) < .001) l.rotateX(Math.PI / 2);
    l.computeBoundingBox(); if (l.boundingBox.max.z > .01) l.rotateX(Math.PI);
    /* le tour inverse l'axe : on remet x dans le bon sens */
    const x0 = Math.min(...prof.map(q => q[0])) * M; l.computeBoundingBox(); if (Math.abs(l.boundingBox.min.x - x0) > .002) l.scale(-1, 1, 1);
    const o = new T.Mesh(l, K.mat(m.userData.key, { metal: m.metalness, rough: m.roughness, side2: true })); pose(g, k, o);
    [1, -1].forEach(s => { const sh = new T.Shape(prof.map(q => new T.Vector2(q[0] * M, s * q[1] * Q * M))); const f = new T.Mesh(new T.ShapeGeometry(sh), K.mat(mc.userData.key, { metal: 0, rough: .8, side2: true })); f.position.z = .002; pose(g, k, f, 1); });
  };
  const cyl = (g, k, x0, x1, r, m, s = 32) => pose(g, k, K.cylX(r * Q * M, (x1 - x0) * M, m, (x0 + x1) / 2 * M, 0, 0, s));
  const bx = (g, k, x0, x1, y0, y1, z0, z1, m) => pose(g, k, K.box((x1 - x0) * M, (y1 - y0) * M, (z1 - z0) * M, m, (x0 + x1) / 2 * M, (y0 + y1) / 2 * M, (z0 + z1) / 2 * M));
  const cz = (g, k, x, y, r, z0, z1, m, s = 28) => pose(g, k, K.cylZ(r * M, (z1 - z0) * M, m, x * M, y * M, (z0 + z1) / 2 * M, s));
  const Z = -640, H0 = 34;                                /* le sol, et la hauteur de coupe du pilier et du vantail */
  /* 0 : le pilier en briques, la platine, l'axe, les gonds */
  const g0 = new T.Group(); v.add(g0);
  { let y = Z, i = 0; const joint = Mt('#c3b8a5', { rough: 1, metal: 0 }); bx(g0, 0, -396, -44, -166, 166, Z, H0 - 4, joint); while (y < H0 - 1) { const h = Math.min(74, H0 - y); const d = i++ % 2 ? 90 : 0; [[-400, -400 + 180 - d], [-400 + 184 - d, -400 + 360 - d], ...(d ? [[-400 + 364 - d, -40]] : [])].forEach(([a, b]) => { if (b - a > 5) bx(g0, 0, a, b, -170, 170, y, y + h - 5, y + h >= H0 - 1 ? pierre : pierre); }); y += h; } }
  bx(g0, 0, -400, -40, -170, 170, H0, H0 + 1.5, Mt('#8a7a62', { rough: 1, metal: 0 }));   /* la face coupée */
  bx(g0, 0, -160, -40, 170, 178, -70, H0 + 4, acierF); [[14, 24], [-24, -14]].forEach(([a, b]) => { bx(g0, 0, -120, -80, 176, 220, a, b, acier); cz(g0, 0, -100, 220, 20, a, b, acier); }); cz(g0, 0, -100, 220, 7, -34, 32, acierF);
  [-120, -540].forEach(z => { bx(g0, 0, -44, 0, -9, 9, z - 34, z - 18, acierF); cz(g0, 0, 0, 0, 9, z - 34, z + 26, acierF); });
  /* 4 : le vantail, un cadre et des planches, coupé en haut */
  const g4 = new T.Group(); v.add(g4);
  bx(g4, 4, 24, 74, -20, 20, Z + 40, H0, acier); bx(g4, 4, 1950, 2000, -20, 20, Z + 40, H0, acier); bx(g4, 4, 74, 1950, -18, 18, Z + 40, Z + 90, acier); bx(g4, 4, 74, 1950, -18, 18, -60, H0 - 10, acier);
  for (let x = 78; x < 1940; x += 104) bx(g4, 4, x, x + 98, -10, 10, Z + 90, -60, bois);
  [-120, -540].forEach(z => { cz(g4, 4, 0, 0, 16, z - 16, z + 16, acierF); bx(g4, 4, 0, 40, -8, 8, z - 12, z + 12, acierF); });
  bx(g4, 4, 850, 950, 18, 26, -40, H0 + 4, acierF); [[14, 24], [-24, -14]].forEach(([a, b]) => { bx(g4, 4, 882, 918, 24, 60, a, b, acier); cz(g4, 4, 900, 60, 18, a, b, acier); }); cz(g4, 4, 900, 60, 7.5, -34, 38, jaune);
  /* le vérin : gv suit l'axe (AE), l'origine est en A */
  const gv = new T.Group(); v.add(gv); const g1 = new T.Group(), g2 = new T.Group(), g3 = new T.Group(); gv.add(g1, g2, g3);
  cz(g1, 1, 0, 0, 15 * Q, -10, 10, alu); bx(g1, 1, 8, 30, -9, 9, -10, 10, alu);
  demi(g1, 1, [[26, 0], [36, 0], [36, 33], [216, 33], [216, 21], [240, 21], [240, 26], [604, 26], [604, 20.5], [628, 20.5], [628, 22], [645, 22], [645, 31], [240, 31], [240, 37], [26, 37]], alu, aluC);
  demi(g1, 1, [[606, 16.9], [627, 16.9], [627, 20.5], [606, 20.5]], bronze, bronze);
  demi(g1, 1, [[218, 16], [230, 16], [230, 21], [218, 21]], acierF, acierF);
  /* le motoréducteur, acheté complet : 'x' */
  demi(g1, 'x', [[52, 26], [122, 26], [122, 31], [52, 31]], acierF, acierF); cyl(g1, 'x', 60, 108, 14, cuivre); cyl(g1, 'x', 48, 128, 3.5, acierF); cyl(g1, 'x', 40, 45, 12, noir);
  demi(g1, 'x', [[128, 26], [186, 26], [186, 32], [128, 32]], acierF, acierF);
  const sat = [132, 160].map(x => { const g = new T.Group(); g1.add(g); cyl(g, 'x', x, x + 18, 7, acier, 14); for (let i = 0; i < 3; i++) { const o = K.cylX(9.6 * Q * M, 16 * M, acier, (x + 9) * M, 0, 0, 14), t = i * 2 * Math.PI / 3; o.position.y = 16.5 * Q * M * Math.cos(t); o.position.z = 16.5 * Q * M * Math.sin(t); pose(g, 'x', o); } cyl(g, 'x', x + 19, x + 23, 21, acierF); return g; });
  for (let i = 0; i < 7; i++) { const t = Math.PI + i * Math.PI / 6; pose(g1, 'x', K.ball(3.6 * Q * M, acier, 224 * M, 13.4 * Q * M * Math.cos(t), 13.4 * Q * M * Math.sin(t))); }
  /* 2 : la vis et son arbre */
  cyl(g2, 2, 184, 238, 7, acier); cyl(g2, 2, 190, 194, 13, acierF); cyl(g2, 2, 218, 230, 10.5, acierF);
  const pf = 14;
  { const pos = [], idx = [], N = 26, L = 372, K1 = Math.round(L / pf * 8), r0 = 7.4, r1 = 10; for (let i = 0; i <= K1; i++) for (let j = 0; j <= N; j++) { const x = L * i / K1, a = 2 * Math.PI * j / N, f = (((x / pf - a / 2 / Math.PI) % 1) + 1) % 1, h = f < .3 ? 1 : f < .5 ? 1 - (f - .3) / .2 : f < .8 ? 0 : (f - .8) / .2, r = (r0 + (r1 - r0) * h) * Q * M; pos.push((238 + x) * M, r * Math.cos(a), r * Math.sin(a)); } for (let i = 0; i < K1; i++) for (let j = 0; j < N; j++) { const a = i * (N + 1) + j, b = a + N + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); } const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); q.setIndex(idx); q.computeVertexNormals(); pose(g2, 2, new T.Mesh(q, acier)); cyl(g2, 2, 609, 611, 9, acier); }
  /* 3 : l'écrou, la tige creuse et la chape. Origine : la chape E */
  demi(g3, 3, [[-441, 10.2], [-413, 10.2], [-413, 12.6], [-405, 12.6], [-405, 15.6], [-416, 15.6], [-416, 20], [-441, 20]], bronze, bronze);
  demi(g3, 3, [[-415, 12.6], [-34, 12.6], [-34, 0], [-22, 0], [-22, 16.5], [-415, 16.5]], acier, aluC);
  cz(g3, 3, 0, 0, 15 * Q, -10, 10, acier); bx(g3, 3, -24, -8, -9, 9, -10, 10, acier);
  /* sol */
  const om = K.blob(2600 * M, 900 * M, true, Z * M - .002, .16); om.position.x = 700 * M; v.add(om);

  /* ---------- le schéma, par-dessus ---------- */
  const r = 5.2 * M, sc = new T.Group(); v.ov.add(sc);
  const tr = (g, k, ...L) => L.forEach(q => g.add(S3.trait(q.map(a => [a[0] * M, a[1] * M, (a[2] || 0) * M]), 'c' + k, r)));
  const cy = (g, k, x, y, h, R, vert) => { const o = S3.cyl(h * M, R * M, 'c' + k, r); if (vert) o.rotation.y = Math.PI / 2; o.position.set(x * M, y * M, 0); g.add(o); return o; };
  const s0 = new T.Group(), s1 = new T.Group(), s2 = new T.Group(), s3 = new T.Group(), s4 = new T.Group(), sv = new T.Group(); sv.add(s1, s2, s3); sc.add(s0, s4, sv); const ax0 = new T.Group(), ax4 = new T.Group(); s0.add(ax0); s4.add(ax4);   /* les axes verticaux : vus de dessus, on ne garde que les cercles */
  tr(s0, 0, [[-190, -60], [-190, 270]], [[-190, 0], [-24, 0]], [[-190, 220], [-124, 220]]); for (let y = -44; y < 270; y += 30) tr(s0, 0, [[-190, y], [-214, y - 20]]);
  [[0, 0], [-100, 220]].forEach(([x, y]) => tr(ax0, 0, [[x, y, -46], [x, y, 46]], [[x - 14, y, 34], [x + 14, y, 34]], [[x - 14, y, -34], [x + 14, y, -34]]));
  cy(s4, 4, 0, 0, 24, 17, 1); tr(s4, 4, [[22, 0], [1040, 0]], [[900, 0], [900, 38]]); tr(ax4, 4, [[900, 60, -46], [900, 60, 46]], [[886, 60, 34], [914, 60, 34]], [[886, 60, -34], [914, 60, -34]]);
  cy(s1, 1, 0, 0, 24, 17, 1); cy(s1, 1, 186, 0, 26, 17); cy(s1, 1, 624, 0, 20, 17); tr(s1, 1, [[0, 22], [0, 58], [624, 58], [624, 22]], [[186, 58], [186, 22]]);
  tr(s2, 2, [[148, 0], [160, 0]], [[212, 0], [240, 0]], [[152, -16], [152, 16]], [[220, -16], [220, 16]]);
  const visT = seg(V3(), V3(1, 0, 0), plein('c2'), r); s2.add(visT);
  cy(s3, 3, -440, 0, 23, 17); tr(s3, 3, [[-440, 22], [-440, 36], [-398, 36], [-398, 0], [-22, 0]]); cy(s3, 3, 0, 0, 24, 17, 1);
  const on = new T.Group(); s3.add(on);                    /* le filet, sur le devant de l'écrou */
  const onde = []; for (let i = 0; i < 24; i++) { const o = new T.Mesh(K.geo.cyl, plein('c2')); on.add(o); onde.push(o); }
  /* ---------- étiquettes ---------- */
  const noms = [['pilier', [-220, 0, 40]], ['vantail', [1180, 0, 36]], ['vérin électrique', [360, 0, 0]]].map(([s]) => new K.Label(v, s, 'nompc')), nb = [0, 1, 2, 3, 4].map(k => new K.Label(v, String(k), 'nk k' + k));
  let a = 28, cible = null, etape = 0, vo = 0, lect = false, sens = 1, onA = null;
  const poser = () => {
    const G = D.geo(a), an = G.an * rad, ph = (D.l0 - G.l) / pf * 2 * Math.PI, w = (x, y, z = 0) => V3(-100 + x * Math.cos(an) - y * Math.sin(an), 220 + x * Math.sin(an) + y * Math.cos(an), z).multiplyScalar(M), t = a * rad, wg = (x, y, z = 0) => V3(x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t), z).multiplyScalar(M);
    g4.rotation.z = s4.rotation.z = t; [gv, sv].forEach(g => { g.position.set(-100 * M, 220 * M, 0); g.rotation.z = an; });
    g2.rotation.x = ph; sat[0].rotation.x = ph * 4; sat[1].rotation.x = ph * 1.6; g3.position.x = s3.position.x = G.l * M;
    const C = G.l - 440; visT.position.set(238 * M, 0, 0); visT.scale.y = Math.max(.001, (C - 23 - 238) * M); visT.visible = C - 23 > 240;
    /* l'onde du filet, dessinée sur la face du cylindre tournée vers l'œil */
    const vue = v.cam.position.clone().sub(w(C, 0)).applyAxisAngle(V3(0, 0, 1), -an), f = Math.atan2(vue.z, vue.y), R = 19.5 * M; let q0 = null;
    onde.forEach((o, i) => { const pt = j => { const x = -21 + 42 * j / 24, h = Math.sin(2 * Math.PI * (j / 24 * 3) - ph) * .9; return V3((-440 + x) * M, R * Math.cos(f + h), R * Math.sin(f + h)); }, A = q0 || pt(i), B = pt(i + 1), d = B.clone().sub(A), L = d.length(); o.position.copy(A); o.quaternion.setFromUnitVectors(K.UP, d.divideScalar(L || 1)); o.scale.set(r * .72, L * 1.15, r * .72); q0 = B; });
    const ep = etape > 0, sch = etape > 1, el2 = etape > 1 ? 0 : 60;
    noms[0].at(V3(-220 * M, 0, 60 * M)); noms[1].at(wg(1250, 0, 70)); noms[2].at(w(330, 70, 0), a > 60 ? -52 : -22, a > 60 ? 0 : -16); noms.forEach(l => l.show(!ep));
    nb[0].at(V3((sch ? -236 : -220) * M, (sch ? 110 : 0) * M, sch ? 0 : 44 * M)); nb[1].at(w(sch ? 400 : 130, 58, el2 / 3), 0, sch ? -12 : -20); nb[2].at(w((238 + C - 23) / 2, sch ? 0 : 0, 0), 0, sch ? 22 : 24); nb[3].at(w(G.l - (sch ? 170 : 110), 0, 0), 0, sch ? 0 : -22); nb[4].at(wg(sch ? 560 : 1150, 0, sch ? 0 : 44)); nb.forEach(l => l.show(ep));
    if (sch) nb[3].at(w((G.l - 22 + Math.max(644, C + 42)) / 2, 0, 0), 0, 0);
  };
  const peindre = () => { pieces.forEach(m => { const u = m.userData; m.material = etape ? (u.k === 'x' ? gx : u.c ? clc[u.k] : cl[u.k]) : u.m; }); };
  /* les matières à deux faces gardent leur face visible */
  [...cl, ...clc].forEach(m => { m.side = T.DoubleSide; });
  const VUES = [{ az: -2, elv: .72, tg: [1.7, 1, -.5], H: 4.6, fov: 30 }, { az: -1.86, elv: .95, tg: [1.42, 1.3, -.1], H: 3.7, fov: 30 }, { az: -1.86, elv: .95, tg: [1.42, 1.3, -.1], H: 3.7, fov: 30 }, { az: -Math.PI / 2, elv: 1.5695, tg: [1.7, 1.95, 0], H: 4.75, fov: 6 }];
  v.o.update = (t, dt) => {
    cam.pas(dt);
    { const f = (a - 28) / 62; if (etape < 3) cam.suit(-.95 * Math.max(0, f), 1.05 * f, 0); else cam.suit(0, 0, 0); }
    const but = etape > 1 ? (etape > 2 ? .94 : .8) : 0; vo = K.reduce ? but : vo + (but - vo) * Math.min(1, dt * 5); if (Math.abs(but - vo) < .004) vo = but;
    voile.value = vo; sc.visible = vo > .25; ax0.visible = ax4.visible = v.elv < 1.4;
    if (cible != null) { const d = cible - a; a += d * Math.min(1, dt * 6); if (Math.abs(d) < .05 || K.reduce) { a = cible; cible = null; } }
    if (lect) { a += sens * dt * 90 / 9; if (a >= 90) { a = 90; sens = -1; } if (a <= 0) { a = 0; sens = 1; } onA && onA(a); }
    poser();
  };
  { const c = VUES[0]; v.tg.set(...c.tg); v.az = v.az0 = c.az; v.elv = v.el0 = c.elv; v.d = c.H / 2 / Math.tan(15 * rad); }
  poser(); peindre(); sc.visible = false;
  return {
    v,
    etape(i) { etape = i; cam.va(VUES[i], i === 3 ? 1.6 : 1.1); peindre(); v.dirty = true; },
    angle(x) { a = x; cible = null; v.dirty = true; }, get a() { return a; },
    lecture(b) { lect = b && !K.reduce; v.dirty = true; }, surAngle(f) { onA = f; }
  };
};
}
