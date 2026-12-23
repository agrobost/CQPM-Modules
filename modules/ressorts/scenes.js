/* scenes.js — les ressorts en 3D : chaque constructeur renvoie { g, set(t), fit, over } ; t = charge relative de 0 (libre) à 1 (maxi) */
{
const T = window.THREE, K = window.K, S = window.S = {}, TAU = Math.PI * 2, { clamp, lerp, smooth } = K;
S.ISO = { vert: '#0a8a4a', bleu: '#1660c4', rouge: '#cf2a1e', jaune: '#f0a500' };
const mesh = (sh, depth, mat, o = {}) => { const g = new T.ExtrudeGeometry(sh, { depth, bevelEnabled: o.b !== 0, bevelSize: o.b ?? .5, bevelThickness: o.b ?? .5, bevelSegments: 2, curveSegments: o.cs || 24 }); const m = new T.Mesh(g, mat); return m; };
const circ = (r, x = 0, y = 0) => { const p = new T.Path(); p.absarc(x, y, r, 0, TAU, true); return p; };
const group = (...a) => { const g = new T.Group(); a.forEach(x => x && g.add(x)); return g; };
/* quadrillage peint sur les barres : il rend la torsion visible */
let gridTex = null;
S.grid = () => { if (gridTex) return gridTex; const c = document.createElement('canvas'); c.width = 512; c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 64); g.fillStyle = '#1c2430'; for (let i = 0; i < 8; i++) g.fillRect(i * 64 - 3, 0, 6, 64); g.fillRect(0, 0, 512, 5); gridTex = new T.CanvasTexture(c); gridTex.wrapS = gridTex.wrapT = T.RepeatWrapping; gridTex.encoding = T.sRGBEncoding; gridTex.anisotropy = 4; return gridTex; };
S.gridMat = () => K.mat('grid', { vertexColors: true, metalness: .35, roughness: .4, map: S.grid(), envMapIntensity: 1 });

/* ================= 1. COMPRESSION ================= */
S.compression = (o = {}) => {
  o = Object.assign({ d: 3, D: 24, nt: 9, L0: 60, Lmin: 33, seg: 14, plates: true }, o);
  const R = o.D / 2, hx = new K.Helix({ R, nt: o.nt, d: o.d, grind: o.grind !== false, dead: o.dead ?? 1, seg: o.seg, hand: o.hand || 1 }, K.M.steel()); hx.kc = 1 + .62 / (o.D / o.d) * 1.6;
  const top = K.disc(R + o.d * 1.6, o.d * 1.1, K.M.plate()), bot = K.disc(R + o.d * 1.6, o.d * 1.1, K.M.plate(), { y: -o.d * 1.1 }), g = group(hx.mesh, o.plates && top, o.plates && bot);
  const r = { g, hx, o, L: o.L0, set(t) { r.L = lerp(o.L0, o.Lmin, t); hx.set(r.L, t * .95); top.position.y = r.L; }, fit: { w: o.D * 3.1, h: o.L0 * 1.5, cy: o.L0 * .56, th: .55, ph: 1.3 },
    over(p, t) { p.push([0, r.L + o.d * 1.1, 0], 0, 1, 18 + 42 * t); p.text('F', [0, r.L + o.d * 1.1, 0], { dx: 11, dy: -22 - 22 * t, c: 'F', z: 21, w: 700 }); } };
  return r;
};

/* ================= 2. CONIQUE, VOLUTE : fermeture progressive des spires ================= */
const tele = (o, mat) => {
  /* p(u) = max(pmin, p0 − a·t·(R/R1)³) : les grandes spires se ferment d'abord */
  const n = Math.round(o.nt * 34) + 1, sw = new K.Sweep(n, o.sec, mat), y = new Float32Array(n), q = new Float32Array(n);
  const Ru = u => lerp(o.R1, o.R2, clamp((u - o.e) / (o.nt - 2 * o.e), 0, 1));
  return { sw, H: 0, set(t) {
    const pm = o.pmin; y[0] = o.y0;
    for (let i = 0; i < n; i++) { const u = o.nt * i / (n - 1), act = o.e ? smooth(o.e - .25, o.e + .25, u) * (1 - smooth(o.nt - o.e - .25, o.nt - o.e + .25, u)) : 1, k = Ru(u) / o.R1; q[i] = pm + (Math.max(o.p0 - o.a * t * k * k * k, pm) - pm) * act; if (i) y[i] = y[i - 1] + (q[i] + q[i - 1]) / 2 * o.nt / (n - 1); }
    for (let i = 0; i < n; i++) {
      const u = o.nt * i / (n - 1), a = u * TAU, c = Math.cos(a), s = Math.sin(a), Rr = Ru(u), sl = q[i] / (TAU * Rr), l = Math.hypot(1, sl), k = Rr / o.R1, closed = q[i] <= pm + .02;
      const ax = [-s * c * 0, 1 / l, 0], tx = -s / l, ty = sl / l, tz = c / l; let vx = ty * s, vy = tz * c - tx * s, vz = -ty * c; const st = t * (closed ? .35 : .95) * k;
      if (o.flat) { vx = 0; vy = 1; vz = 0; }
      sw.put(i, Rr * c, y[i], Rr * s, c, 0, s, vx, vy, vz, st ? (j, e) => st * (1 - .18 * Math.sign(e[2]) * Math.abs(e[2])) : 0);
    }
    if (o.grind) sw.clampY(0, y[n - 1]); sw.done(); this.H = y[n - 1];
  } };
};
S.conique = () => {
  const d = 2.7, c = tele({ sec: K.round(d / 2, 14), nt: 7.2, e: .9, R1: 18, R2: 7.5, p0: 9.2, a: 10.5, pmin: 2.2, y0: 0, grind: true }, K.M.steel()), top = K.disc(12, 3, K.M.plate()), bot = K.disc(24, 3, K.M.plate(), { y: -3 });
  const r = { g: group(c.sw.mesh, top, bot), set(t) { c.set(t); top.position.y = c.H; }, fit: { w: 74, h: 78, cy: 27, th: .5, ph: 1.28 }, over(p, t) { p.push([0, c.H + 3, 0], 0, 1, 18 + 42 * t); p.text('F', [0, c.H + 3, 0], { dx: 11, dy: -22 - 22 * t, c: 'F', z: 21, w: 700 }); } };
  return r;
};
S.volute = () => {
  const b = 17, c = tele({ sec: K.rect(1.5, b), nt: 5, e: 0, R1: 18, R2: 5.2, p0: 5.6, a: 7.4, pmin: .05, y0: b / 2, flat: true }, K.M.steel()), top = K.disc(9, 3, K.M.plate()), bot = K.disc(24, 3, K.M.plate(), { y: -3 });
  return { g: group(c.sw.mesh, top, bot), set(t) { c.set(t); top.position.y = c.H + b / 2; }, fit: { w: 74, h: 78, cy: 25, th: .6, ph: 1.12 }, over(p, t) { p.push([0, c.H + b / 2 + 3, 0], 0, 1, 18 + 42 * t); p.text('F', [0, c.H + b / 2 + 3, 0], { dx: 11, dy: -22 - 22 * t, c: 'F', z: 21, w: 700 }); } };
};

/* ================= 3. RESSORT D'OUTILLAGE, fil rectangulaire ================= */
S.DIE = [{ c: 'vert', n: 'Vert', ch: 'légère', t: 3, nt: 13, k: 29.2, m: .4, l: .25 }, { c: 'bleu', n: 'Bleu', ch: 'moyenne', t: 3.4, nt: 12, k: 45, m: .375, l: .25 }, { c: 'rouge', n: 'Rouge', ch: 'forte', t: 4.6, nt: 11, k: 100, m: .3, l: .2 }, { c: 'jaune', n: 'Jaune', ch: 'extra-forte', t: 4.9, nt: 11, k: 125, m: .25, l: .17 }];
S.die = (D, o = {}) => new K.Helix({ R: 9.4, nt: D.nt, d: D.t, sec: K.rect(5.8, D.t * .93, .14), spt: o.spt || 30 }, K.M.paint(S.ISO[D.c]));
S.matrice = () => {
  const L0 = 76, hs = S.DIE.map(D => S.die(D)), rod = K.disc(5.6, 96, K.M.plain(), { y: -3 }), top = K.disc(15, 5, K.M.dark(), { ri: 6.1 }), bot = K.disc(17, 4, K.M.dark(), { y: -4 });
  hs.forEach(h => { h.mesh.visible = false; }); let cur = 0; const r = { g: group(rod, top, bot, ...hs.map(h => h.mesh)), L: L0, pick(i) { hs[cur].mesh.visible = false; cur = i; hs[cur].mesh.visible = true; }, set(t) { r.L = L0 * (1 - t * S.DIE[cur].m); hs[cur].set(r.L, 0); top.position.y = r.L; }, fit: { w: 88, h: 122, cy: 46, th: .5, ph: 1.28 },
    over(p, t) { for (const x of [-12, 12]) p.push([x, r.L + 5, 0], 0, 1, 14 + 32 * t); p.text('F', [12, r.L + 5, 0], { dx: 11, dy: -20 - 16 * t, c: 'F', z: 21, w: 700 }); } };
  r.pick(0); return r;
};

/* ================= 4. TRACTION ================= */
S.traction = (o = {}) => {
  o = Object.assign({ R: 9, d: 2.5, nb: 12, gap: 2.2, loop: 0 }, o);
  const { R, d, nb } = o, N = nb * 30 + 1, nh = 60, n = N + 2 * nh, sw = new K.Sweep(n, K.round(d / 2, 16), K.M.steel()), rh = R * .86, pin = K.disc(1.9, 13, K.M.dark()), pin2 = K.disc(1.9, 13, K.M.dark()); pin.rotation.x = pin2.rotation.x = Math.PI / 2; pin.position.z = pin2.position.z = -6.5;
  const a1 = nb * TAU, cut = .95;
  /* crochet ouvert : la dernière spire se relève, rejoint l'axe, puis s'enroule ; s = +1 en haut, −1 en bas (image par rotation) */
  const hook = (yb, s, p) => {
    const r = [], c = yb + s * (R * .98 + rh), q = (a, up) => [R * Math.cos(a), yb + s * (up - Math.abs(a) / TAU * p), s * R * Math.sin(a)];
    r.push(q(-cut, 0), q(-.62, d * .1), q(-.34, d * .5), q(-.12, d * 1.25), [R * .97, yb + s * d * 2.2, s * R * .02], [R * .8, yb + s * (d * 2.2 + R * .3), 0], [R * .42, yb + s * R * .93, 0]);
    for (let i = 0; i <= 10; i++) { const f = -Math.PI / 2 - .12 - i / 10 * (o.loop ? 5.5 : 4.75); r.push([rh * Math.cos(f), c + s * rh * Math.sin(f), 0]); } return { r, c }; };
  const r = {
    set(t, g0) {
      const gap = g0 != null ? g0 : o.gap * t, p = d + gap, Lb = nb * p, yt = 0, P = [], hT = hook(yt, 1, p), hB = hook(yt - Lb, -1, p), A = K.spline(hT.r, nh + 1), B = K.spline(hB.r, nh + 1);
      for (let i = nh; i > 0; i--) P.push(B[i]);
      for (let i = 0; i < N; i++) { const a = lerp(cut, a1 - cut, i / (N - 1)); P.push([R * Math.cos(a), yt - Lb + a / TAU * p, R * Math.sin(a)]); }
      for (let i = 1; i <= nh; i++) P.push(A[i]);
      const F = K.frames(P, [0, 0, 1]);
      for (let i = 0; i < n; i++) { const f = F[i], hk = i < nh || i > n - nh - 1, e = i < nh ? i / nh : i > n - nh ? (n - i) / nh : 1, st = t * (hk ? smooth(.12, .5, e) : .84), ax = P[i][0], az = P[i][2], rr = Math.hypot(ax, az) || 1;
        sw.put(i, P[i][0], P[i][1], P[i][2], ...f[1], ...f[2], st ? (j, q) => { const nx = f[1][0] * q[2] + f[2][0] * q[3], nz = f[1][2] * q[2] + f[2][2] * q[3]; return st * (1 - .16 * (hk ? 0 : (nx * ax + nz * az) / rr)); } : 0); }
      sw.done(); pin.position.y = hT.c + rh - d / 2 - 1.9; pin2.position.y = hB.c - rh + d / 2 + 1.9; r.top = pin.position.y; r.bot = pin2.position.y; r.yb = yt - Lb;
    }, fit: { w: 62, h: 132, cy: -33, th: .3, ph: 1.38, ground: false }, over(p, t) { p.pull([0, r.bot - 2, 7], 0, 1, 20 + 40 * t); p.text('F', [0, r.bot - 2, 7], { dx: 12, dy: 18 + 22 * t, c: 'F', z: 21, w: 700 }); p.text('point fixe', [0, r.top, 7], { al: 'r', dx: -15, dy: -2, c: 'mute', z: 15 }); } };
  r.g = group(sw.mesh, pin, pin2); r.sw = sw; return r;
};

/* ================= 5. TORSION À BRANCHES ================= */
S.torsion = (o = {}) => {
  o = Object.assign({ R: 11, d: 2.8, nb: 5, leg: 30, rm: 7.4, amax: 1.5, rest: 1.2, sens: 1 }, o); const { R, d, nb, leg } = o, N = nb * 34 + 1, nl = 5, n = N + 2 * nl, sw = new K.Sweep(n, K.round(d / 2, 16), K.M.steel(), { lut: K.lutD }), Lb = (nb + 1.7) * d * 1.06;
  const man = K.disc(o.rm, Lb + 11, K.M.plain(), { y: 0 }); man.rotation.x = Math.PI / 2; man.position.z = -Lb / 2 - 8; const base = K.disc(22, 4, K.M.plate()); base.rotation.x = Math.PI / 2; base.position.z = -Lb / 2 - 9; const stop = K.disc(3.2, Lb * .5, K.M.dark()); stop.rotation.x = Math.PI / 2;
  /* enroulement décrit dans le sens horaire (x → −x) : branche fixe en bas à droite, branche mobile en haut */
  const a0 = Math.PI * 1.5, n0 = nb * TAU + o.rest; const r = { o, sw, set(t, al) {
    const A = al != null ? al : o.amax * t, tot = n0 + A, Rr = r.Rr = R * n0 / tot, P = []; r.al = A; r.in = Rr - d / 2;
    const at = u => { const a = a0 + tot * u; return [-Rr * Math.cos(a), Rr * Math.sin(a), (u - .5) * (Lb - d)]; }, p0 = at(0), p1 = at(1), e = a0 + tot, T0 = [Math.sin(a0), Math.cos(a0)], T1 = [Math.sin(e), Math.cos(e)];
    for (let i = nl; i > 0; i--) P.push([p0[0] - T0[0] * leg * i / nl, p0[1] - T0[1] * leg * i / nl, p0[2]]);
    for (let i = 0; i < N; i++) P.push(at(i / (N - 1)));
    for (let i = 1; i <= nl; i++) P.push([p1[0] + T1[0] * leg * i / nl, p1[1] + T1[1] * leg * i / nl, p1[2]]);
    const sg = o.sens; r.tip = P[n - 1]; r.T1 = T1; r.fix = P[0]; r.e = e; r.p1 = p1;
    for (let i = 0; i < n; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], q = P[i], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, ux = -dy / l, uy = dx / l, k = i < nl ? i / nl : i > n - nl - 1 ? (n - 1 - i) / nl : 1, st = t * k * sg; sw.put(i, q[0], q[1], q[2], ux, uy, 0, 0, 0, -1, (j, c) => .5 - .5 * c[2] * st * (c[2] < 0 ? 1.0 : .84)); }
    sw.done(); stop.position.set(r.fix[0] - 3, r.fix[1] - sg * (d / 2 + 3.2), r.fix[2] - Lb * .25);
  }, fit: { w: 92, h: 74, cx: 7, cy: 8, cz: 0, th: .5, ph: 1.22, ground: false }, over(p, t) {
    const q = r.tip, s = o.sens, nx = r.T1[1] * s, ny = -r.T1[0] * s, L = 9 + 13 * t; p.arrow([q[0] - nx * L, q[1] - ny * L, q[2]], [q[0] - nx * 1.6, q[1] - ny * 1.6, q[2]], 'F', 4.5); p.text('F', [q[0] - nx * (L + 5), q[1] - ny * (L + 5), q[2]], { al: 'c', c: 'F', z: 21, w: 700 });
    if (Math.abs(r.al) > .12) { const a = [], rr = R + 13; for (let i = 0; i <= 18; i++) { const e = lerp(r.e - r.al, r.e, i / 18), k = .75; a.push([-R * Math.cos(e) + Math.sin(e) * leg * k, R * Math.sin(e) + Math.cos(e) * leg * k, q[2]]); } p.arc(a, 'S', 2.6, 10); p.text('α', a[9], { dx: 8, dy: -10, c: 'S', z: 19, w: 700 }); } } };
  r.g = group(sw.mesh, man, base, stop); return r;
};

/* ================= 6. SPIRALE ================= */
S.spirale = (o = {}) => {
  o = Object.assign({ ri: 5, ro: 24, N0: 4.2, e: .95, b: 9, dN: 1.7 }, o); const n = 300, sw = new K.Sweep(n, K.rect(o.e, o.b, .1), K.M.steel(), { lut: K.lutD }), ax = group(), th1 = Math.PI * .5;
  const arb = K.disc(o.ri - .3, o.b + 16, K.M.plain(), { s: 48 }); arb.rotation.x = Math.PI / 2; arb.position.z = -o.b / 2 - 4; const bar = K.box(22, 3.4, 3.4, K.M.dark(), 0, 0, o.b / 2 + 9), knob = K.disc(2.4, 8, K.M.dark()); knob.rotation.x = Math.PI / 2; knob.position.set(9.5, 0, o.b / 2 + 9); ax.add(arb, bar, knob);
  const post = K.disc(2, o.b + 12, K.M.dark()); post.rotation.x = Math.PI / 2; post.position.set(0, o.ro + 2.6, -o.b / 2 - 4); const pl = K.disc(31, 2.6, K.M.plate()); pl.rotation.x = Math.PI / 2; pl.position.z = -o.b / 2 - 6.6;
  const mean0 = o.ri + (o.ro - o.ri) / 2, Lw = TAU * o.N0 * mean0; const r = { o, set(t) {
    const N = o.N0 + o.dN * t, em = o.e * 1.25, D = o.ro - o.ri - em * N, g = D / (Lw / (TAU * N) - o.ri - em * N / 2) - 1; r.N = N;
    for (let i = 0; i < n; i++) { const s = i / (n - 1), a = th1 - TAU * N * (1 - s), R = o.ri + em * N * s + D * Math.pow(s, Math.max(.2, g)), c = Math.cos(a), q = Math.sin(a), dR = em * N + D * Math.max(.2, g) * Math.pow(Math.max(s, 1e-4), Math.max(.2, g) - 1), l = Math.hypot(R * TAU * N, dR), tr = dR / l, tt = R * TAU * N / l; const ux = c * tt + q * tr, uy = q * tt - c * tr; const st = t * .95; sw.put(i, R * c, R * q, 0, ux, uy, 0, 0, 0, 1, st ? (j, k) => .5 - .5 * Math.sign(k[0]) * st : .5); }
    sw.done(); ax.rotation.z = -TAU * (N - o.N0) ; }, fit: { w: 84, h: 72, cx: 0, cy: 0, th: .42, ph: 1.25, ground: false }, over(p, t) { const a = []; for (let i = 0; i <= 20; i++) { const f = 2.5 - i / 20 * (1.1 + 1.9 * t); a.push([14 * Math.cos(f), 14 * Math.sin(f), 14]); } p.arc(a, 'M', 3.6, 13); p.text('C', [-17, 10, 14], { al: 'r', c: 'M', z: 21, w: 700 }); p.text('extrémité fixe', [0, o.ro + 3, 0], { dx: 12, dy: -4, c: 'mute', z: 15 }); } };
  r.g = group(sw.mesh, ax, post, pl); return r;
};

/* ================= 7. BARRE DE TORSION ================= */
const toothed = (r1, r2, n, len, mat) => { const s = new T.Shape(); for (let i = 0; i < n; i++) { const a = i / n * TAU, w = TAU / n; [[r1, -.28], [r2, -.16], [r2, .16], [r1, .28]].forEach((q, j) => { const f = a + q[1] * w, x = q[0] * Math.cos(f), y = q[0] * Math.sin(f); i || j ? s.lineTo(x, y) : s.moveTo(x, y); }); } return mesh(s, len, mat, { b: .15, cs: 4 }); };
S.barre = (o = {}) => {
  o = Object.assign({ r: 4, L: 96, lev: 40, tw: 1.15 }, o); const n = 70, sw = new K.Sweep(n, K.round(o.r, 26), S.gridMat(), { uv: true }), x0 = -o.L / 2;
  const s1 = toothed(5.1, 6.2, 20, 9, K.M.plain()), s2 = toothed(5.1, 6.2, 20, 9, K.M.plain()); s1.rotation.y = s2.rotation.y = Math.PI / 2; s1.position.x = x0 - 8; s2.position.x = -x0 - 1;
  const blk = group(); { const s = new T.Shape(); s.moveTo(-15, -19); s.lineTo(15, -19); s.lineTo(15, 8); s.absarc(0, 8, 15, 0, Math.PI, false); s.lineTo(-15, -19); s.holes.push(circ(6.4)); const m = mesh(s, 11, K.M.dark()); m.rotation.y = Math.PI / 2; m.position.x = x0 - 9; blk.add(m); }
  const lv = group(); { const s = new T.Shape(); s.absarc(0, 0, 10, Math.PI * .6, Math.PI * 2.4, false); s.lineTo(4.6, o.lev); s.absarc(0, o.lev, 4.6, 0, Math.PI, false); s.closePath(); s.holes.push(circ(6.4), circ(2, 0, o.lev)); const m = mesh(s, 7, K.M.plate()); m.rotation.y = Math.PI / 2; m.position.x = -x0; lv.add(m); lv.add(s2); }
  const r = { o, set(t) { const ph = o.tw * t; r.ph = ph; for (let i = 0; i < n; i++) { const s = i / (n - 1), x = lerp(x0, -x0, s), a = ph * s; sw.put(i, x, 0, 0, 0, 0, 1, 0, 1, 0, t * .92, 1, 1, a / TAU, s * o.L / 8); } sw.done(); lv.rotation.x = -(Math.PI / 2 - .5) + 0; r.lev = lv; lv.rotation.x = Math.PI / 2 - .35 + ph; const a = lv.rotation.x; r.tip = [-x0 + 4, o.lev * Math.cos(a), o.lev * Math.sin(a)]; r.a = a; }, fit: { w: 146, h: 92, cx: 3, cy: -9, th: .62, ph: 1.12, ground: false },
    over(p, t) { const q = r.tip, A = p.p(q); p.arrow([A[0], A[1] - 26 - 36 * t], [A[0], A[1] - 4], 'F', 4.5); p.text('F', A, { al: 'r', dx: -11, dy: -24 - 26 * t, c: 'F', z: 21, w: 700 }); p.text('encastrée', [x0 - 6, 24, 0], { al: 'c', c: 'mute', z: 15 }); if (t > .08) { const a = []; const rr = 26, b0 = r.a - r.ph; for (let i = 0; i <= 14; i++) { const f = lerp(b0, r.a, i / 14); a.push([-x0 + 4, rr * Math.cos(f), rr * Math.sin(f)]); } p.arc(a, 'S', 2.6, 10); p.text('θ', a[5], { dx: 11, dy: -6, c: 'S', z: 19, w: 700 }); } } };
  r.g = group(sw.mesh, blk, s1, lv); return r;
};

/* ================= 8. RUBAN À FORCE CONSTANTE ================= */
S.constant = () => {
  const n = 230, w = 16, e = .7, sw = new K.Sweep(n, K.rect(e, w, .1), K.M.steel(), { lut: K.lutD }), dr = group(), R0 = 12, Lw = 190; const d = K.disc(R0 - .6, w - 2, K.M.dark()); d.rotation.x = Math.PI / 2; d.position.z = -w / 2 + 1; const ax = K.disc(2.6, 30, K.M.plain()); ax.rotation.x = Math.PI / 2; ax.position.z = -15; const mk = K.box(6, 1.6, .6, K.M.plate(), 5.5, 0, w / 2 - .5); dr.add(d, ax, mk); dr.position.set(-34, 14, 0);
  const han = K.box(5, 12, w + 4, K.M.dark()), pl = K.box(26, 3, 26, K.M.plate(), -34, -2.5, 0); const leg = K.box(5, 24, 3, K.M.plate(), -34, 8, -11), leg2 = K.box(5, 24, 3, K.M.plate(), -34, 8, 11);
  const r = { set(t) { const x = 24 + 56 * t, wr = Lw - x, dR = e * 1.35 / TAU; const N = (-R0 + Math.sqrt(R0 * R0 + dR * wr * 2)) / dR / TAU * 1, Ro = R0 + dR * N * TAU; r.x = x; let i = 0; const ns = 40; for (; i < n; i++) { let px, py, ux, uy, bd; const free = i >= n - ns; if (free) { const s = (i - (n - ns)) / (ns - 1); px = -34 + x * s; py = 14 - Ro; ux = 0; uy = -1; bd = .5 + .5 * .9 * 1; } else { const s = i / (n - ns), a = -Math.PI / 2 - TAU * N * (1 - s), R = R0 + (Ro - R0) * s; px = -34 + R * Math.cos(a); py = 14 + R * Math.sin(a); ux = Math.cos(a); uy = Math.sin(a); bd = .5; } const f = free ? smooth(0, .12, (i - (n - ns)) / (ns - 1)) : 0; sw.put(i, px, py, 0, ux, uy, 0, 0, 0, 1, (j, k) => .5 - .5 * .85 * f * Math.sign(k[0])); } sw.done(); han.position.set(-34 + x + 2.5, 14 - Ro, 0); dr.rotation.z = (x - 24) / Ro; r.y = 14 - Ro; },
    fit: { w: 116, h: 58, cx: 5, cy: 10, th: .36, ph: 1.16, gy: -4 }, over(p, t) { p.pull([-34 + r.x + 5, r.y, 0], 1, 0, 46); p.text('F constante', [-34 + r.x + 5, r.y, 0], { dx: 4, dy: -20, c: 'F', z: 19, w: 700 }); } };
  r.g = group(sw.mesh, dr, han, pl, leg, leg2); return r;
};

/* ================= 9. LAMES ================= */
S.lames = (o = {}) => {
  o = Object.assign({ n: 5, a: 52, h: 2.1, b: 13, c0: 17, c1: 2.5, sw: 1 }, o); const N = 61, L = [], eye = 9; const len = i => o.a * (1 - i / (o.n + .35));
  for (let i = 0; i < o.n; i++) L.push(new K.Sweep(i ? N : N + 2 * eye, K.rect(o.h, o.b, .14), K.M.steel(), { lut: K.lutD }));
  const clamp1 = K.box(11, 1.8, o.b + 5, K.M.dark()), under = K.box(20, 9, o.b + 5, K.M.dark()), bolts = [-1, 1].flatMap(x => [-1, 1].map(z => { const m = K.disc(1.1, o.n * o.h + 14, K.M.plain()); m.position.set(x * 4, 0, z * (o.b / 2 + 1.1)); return m; })), pins = [-1, 1].map(() => { const m = K.disc(2.2, o.b + 12, K.M.dark()); m.rotation.x = Math.PI / 2; m.position.z = -o.b / 2 - 6; return m; });
  const r = { o, set(t, c) { const C = c != null ? c : lerp(o.c0, o.c1, t), f = x => C * (x / o.a) * (x / o.a), df = x => 2 * C * x / o.a / o.a; r.c = C;
    for (let i = 0; i < o.n; i++) { const sw = L[i], l = len(i), m = sw.n, re = o.h * 1.55;
      for (let k = 0; k < m; k++) { let x, y, ux, uy; const q = i ? k / (m - 1) : (k - eye) / (N - 1); const s = t * .9 * (i ? 1 : smooth(0, .12, q) * smooth(0, .12, 1 - q));
        if (!i && (k < eye || k >= m - eye)) { const sd = k < eye ? -1 : 1, kk = k < eye ? eye - k : k - (m - eye) + 1, x0 = sd * l, g = df(x0), q1 = Math.hypot(1, g), nx = -g / q1, ny = 1 / q1, tx = sd / q1, ty = sd * g / q1, a = kk / eye * 4.9, cx = x0 + nx * re, cy = f(x0) + ny * re; x = cx + re * (Math.sin(a) * tx - Math.cos(a) * nx); y = cy + re * (Math.sin(a) * ty - Math.cos(a) * ny); ux = (cx - x) / re; uy = (cy - y) / re; if (kk === 1) r[sd < 0 ? 'e0' : 'e1'] = [cx, cy]; }
        else { x = lerp(-l, l, q); const g = df(x), q1 = Math.hypot(1, g); ux = -g / q1; uy = 1 / q1; y = f(x); x -= ux * i * o.h * 1.02; y -= uy * i * o.h * 1.02; }
        sw.put(k, x, y, 0, ux, uy, 0, 0, 0, 1, s ? (j, e) => .5 + .5 * Math.sign(e[0]) * s : .5); } sw.done(); }
    clamp1.position.y = o.h / 2 + 1; under.position.y = -(o.n - .5) * o.h * 1.02 - 4.6; bolts.forEach(b => { b.position.y = -(o.n - .5) * o.h * 1.02 - 9; }); pins.forEach((p, i) => { const e = i ? r.e1 : r.e0; p.position.x = e[0]; p.position.y = e[1]; }); },
    fit: { w: 134, h: 66, cy: 2, th: .32, ph: 1.2, gy: -(o.n - .5) * o.h * 1.02 - 9.2 }, over(p, t) { for (const e of [r.e0, r.e1]) { p.push([e[0], e[1] + 3, 0], 0, 1, 16 + 36 * t); } p.text('F/2', [r.e1[0], r.e1[1] + 3, 0], { al: 'r', dx: -11, dy: -18 - 20 * t, c: 'F', z: 19, w: 700 }); p.text('F/2', [r.e0[0], r.e0[1] + 3, 0], { dx: 11, dy: -18 - 20 * t, c: 'F', z: 19, w: 700 }); } };
  r.g = group(...L.map(s => s.mesh), clamp1, under, ...bolts, ...pins); return r;
};

/* ================= 10. RONDELLES BELLEVILLE ================= */
S.disque = (De, Di, t) => { const n = 66, w = (De - Di) / 2, sw = new K.Sweep(n, K.rect(w, t, .1), K.M.steel(), { lut: K.lutD }), rm = (De + Di) / 4; return { sw, mesh: sw.mesh, /* sg = +1 : petit diamètre en haut ; h hauteur du tronc de cône ; y milieu */ put(y, h, sg, st) { const l = Math.hypot(w, h), cb = w / l, sb = h / l; for (let i = 0; i < n; i++) { const a = i / (n - 1) * TAU, c = Math.cos(a), s = Math.sin(a); sw.put(i, rm * c, y, rm * s, cb * c, -sg * sb, cb * s, sg * sb * c, cb, sg * sb * s, st ? (j, q) => .5 - .5 * sg * Math.sign(q[1]) * st * (q[0] < 0 ? 1 : .7) : .5); } sw.done(); } }; };
S.belleville = (o = {}) => {
  o = Object.assign({ De: 46, Di: 23.5, t: 2.6, h0: 3, n: 1, i: 6, rod: true }, o); const D = []; for (let k = 0; k < o.n * o.i; k++) D.push(S.disque(o.De, o.Di, o.t));
  const top = K.disc(o.De / 2 + 1, 4, K.M.plate(), { ri: o.Di / 2 }), bot = K.disc(o.De / 2 + 6, 4, K.M.plate(), { y: -4 }), rod = K.disc(o.Di / 2 - .8, 1, K.M.plain()); const H0 = o.i * (o.h0 + o.n * o.t); rod.scale.y = H0 + 11; rod.position.y = -2;
  const r = { o, H: H0, set(t) { const h = r.h = o.h0 * (1 - .8 * t); let y = 0, k = 0; for (let i = 0; i < o.i; i++) { const sg = i % 2 ? -1 : 1; for (let j = 0; j < o.n; j++) D[k++].put(y + h / 2 + o.t / 2 + j * o.t, h, sg, t * .92); y += h + o.n * o.t; } r.H = y; top.position.y = y; }, fit: { w: o.De * 1.75, h: Math.max(64, H0 * 1.75), cy: H0 * .56, th: .5, ph: 1.2 }, over(p, t) { for (const x of [-o.De * .42, o.De * .42]) p.push([x, r.H + 4, 0], 0, 1, 15 + 36 * t); p.text('F', [o.De * .42, r.H + 4, 0], { dx: 11, dy: -20 - 18 * t, c: 'F', z: 21, w: 700 }); } };
  r.g = group(...D.map(d => d.mesh), top, bot, o.rod && rod); return r;
};

/* ================= 11. RESSORT ONDULÉ ================= */
S.ondule = () => {
  const R = 18, e = 1.1, nt = 5, W = 3.5, n = nt * 110 + 1, sw = new K.Sweep(n, K.rect(5, e, .1), K.M.steel(), { lut: K.lutS }), top = K.disc(24, 3, K.M.plate()), bot = K.disc(24, 3, K.M.plate(), { y: -3 });
  const r = { set(t) { const A = lerp(2.3, .55, t), p = 2 * A + e * 1.04, H = nt * p; for (let i = 0; i < n; i++) { const u = nt * i / (n - 1), a = u * TAU, c = Math.cos(a), s = Math.sin(a), env = smooth(0, .28, u) * (1 - smooth(nt - .28, nt, u)), y = e / 2 + u * p * (1 - 0) * (H - e) / H + A * env * Math.sin(W * a) * .98, dy = (p * (H - e) / H / TAU + A * env * W * Math.cos(W * a)) / R, l = Math.hypot(1, dy), tx = -s / l, ty = dy / l, tz = c / l; const vx = ty * s, vy = tz * c - tx * s, vz = -ty * c; sw.put(i, R * c, y, R * s, c, 0, s, vx, vy, vz, t * (.25 + .7 * Math.abs(Math.sin(W * a)))); } sw.clampY(0, H); sw.done(); r.H = H; top.position.y = H; }, fit: { w: 82, h: 62, cy: 14, th: .5, ph: 1.25 }, over(p, t) { p.push([0, r.H + 3, 0], 0, 1, 18 + 42 * t); p.text('F', [0, r.H + 3, 0], { dx: 11, dy: -22 - 22 * t, c: 'F', z: 21, w: 700 }); } };
  r.g = group(sw.mesh, top, bot); return r;
};

/* ================= 12. ÉLASTOMÈRE ================= */
K.lutR = null;
S.elastomere = (o = {}) => {
  o = Object.assign({ R: 17, h: 26, mode: 'c' }, o); const n = 30, sw = new K.Sweep(n, K.round(1, 46), K.M.rubber()), top = K.disc(o.R + 4, 3.2, K.M.plain()), bot = K.disc(o.R + 4, 3.2, K.M.plain(), { y: -3.2 }), st1 = K.disc(3.2, 12, K.M.dark()), tg = group(top, st1); st1.position.y = 3.2; const L = new Float32Array(768); { const a = [.028, .033, .04], b = [.5, .11, .02]; for (let i = 0; i < 256; i++) for (let k = 0; k < 3; k++) L[i * 3 + k] = lerp(a[k], b[k], Math.pow(i / 255, 1.2)); } sw.lut = L;
  const r = { o, set(t) { const sh = o.mode === 's', H = r.H = sh ? o.h : o.h * (1 - .34 * t), dx = r.dx = sh ? o.h * .72 * t : 0, B = sh ? 0 : .5 * (o.h / H - 1) * 1.5; for (let i = 0; i < n; i++) { const s = i / (n - 1), q = 1 - Math.pow(2 * s - 1, 2), R = o.R * (1 + B * q); sw.put(i, dx * (s + .06 * Math.sin(TAU * s) * -1), H * s, 0, 1, 0, 0, 0, 0, -1, sh ? t * .8 : t * (.25 + .7 * q), R, R); } sw.done(); tg.position.set(dx, H, 0); }, fit: { w: 74, h: 66, cx: 0, cy: 17, th: .5, ph: 1.26, gy: -3.3 }, over(p, t) { if (o.mode === 's') { p.pull([r.dx + o.R + 4, r.H + 1.6, 0], 1, 0, 18 + 44 * t); p.text('F', [r.dx + o.R + 4, r.H + 1.6, 0], { dx: 14 + 30 * t, dy: -17, c: 'F', z: 21, w: 700 }); } else { p.push([0, r.H + 15.4, 0], 0, 1, 16 + 36 * t); p.text('F', [0, r.H + 15.4, 0], { dx: 11, dy: -18 - 18 * t, c: 'F', z: 21, w: 700 }); } } };
  r.g = group(sw.mesh, tg, bot); return r;
};

/* ================= 13. RESSORT À GAZ ================= */
S.gaz = () => {
  const Rt = 14, Lt = 54, rr = 4.4, st = 36, tube = new T.Mesh(new T.CylinderGeometry(Rt, Rt, Lt, 56, 1, true), K.M.glass()); tube.position.y = Lt / 2 + 22; tube.userData.noShadow = true; const y0 = 22, cap = K.disc(Rt + .8, 6, K.M.dark(), { y: y0 + Lt }), guide = K.disc(Rt + .8, 6, K.M.dark(), { y: y0 - 5, ri: rr + .2 }), e1 = K.disc(3, 9, K.M.plain(), { y: y0 + Lt + 6 });
  const rod = K.disc(rr, 1, K.M.plain()), pist = K.disc(Rt - .7, 5, K.M.dark(), { ri: 0 }), foot = K.disc(7, 5, K.M.dark()); rod.scale.y = st + 10;
  const N = 130, P = new Float32Array(N * 3), V = [], g = new T.BufferGeometry(); for (let i = 0; i < N; i++) { const a = Math.random() * TAU, q = Math.sqrt(Math.random()) * (Rt - 1.6); P[i * 3] = q * Math.cos(a); P[i * 3 + 1] = Math.random(); P[i * 3 + 2] = q * Math.sin(a); V.push([(Math.random() - .5) * 2, (Math.random() - .5) * 1.4, (Math.random() - .5) * 2]); } const pos = new Float32Array(N * 3); g.setAttribute('position', new T.BufferAttribute(pos, 3)); const pm = new T.PointsMaterial({ size: 3.6, color: '#1f6fd6', sizeAttenuation: true, transparent: true, opacity: .9 }); const pts = new T.Points(g, pm); pts.frustumCulled = false; pts.userData.noShadow = true;
  const r = { live: true, set(t) { const s = st * (1 - t * .9); r.y = y0 + 4 + (st * .9 * t); pist.position.y = r.y; rod.position.y = r.y - st - 8; foot.position.y = r.y - st - 12; r.f = r.y - st - 12; r.t = t; r.move(0); }, move(dt) { const lo = y0 + 1, hi = y0 + Lt - .5, k = 9 * dt; for (let i = 0; i < N; i++) { const v = V[i]; P[i * 3] += v[0] * k; P[i * 3 + 2] += v[2] * k; P[i * 3 + 1] += v[1] * k * .05; const q = Math.hypot(P[i * 3], P[i * 3 + 2]); if (q > Rt - 1.4) { const nx = P[i * 3] / q, nz = P[i * 3 + 2] / q, d = v[0] * nx + v[2] * nz; if (d > 0) { v[0] -= 2 * d * nx; v[2] -= 2 * d * nz; } P[i * 3] = nx * (Rt - 1.4); P[i * 3 + 2] = nz * (Rt - 1.4); } if (P[i * 3 + 1] < 0) { P[i * 3 + 1] = 0; v[1] = Math.abs(v[1]); } if (P[i * 3 + 1] > 1) { P[i * 3 + 1] = 1; v[1] = -Math.abs(v[1]); } let y = lo + P[i * 3 + 1] * (hi - lo); pos[i * 3] = P[i * 3]; pos[i * 3 + 1] = y; pos[i * 3 + 2] = P[i * 3 + 2]; if (Math.abs(y - r.y - 2.5) < 3.4) pos[i * 3 + 1] = y > r.y + 2.5 ? r.y + 6.2 : r.y - 1.2; if (y < r.y && Math.hypot(pos[i * 3], pos[i * 3 + 2]) < rr + 1) { const a = Math.atan2(pos[i * 3 + 2], pos[i * 3]); pos[i * 3] = (rr + 1.3) * Math.cos(a); pos[i * 3 + 2] = (rr + 1.3) * Math.sin(a); } } g.attributes.position.needsUpdate = true; pm.color.setRGB(lerp(.05, .8, r.t), lerp(.2, .1, r.t), lerp(.6, .05, r.t)); },
    fit: { w: 84, h: 128, cy: 33, th: .4, ph: 1.36, ground: false }, over(p, t) { p.arrow([0, r.f - 12 - 14 * t, 0], [0, r.f - .5, 0], 'F', 4.5); p.text('F', [0, r.f, 0], { dx: 12, dy: 24 + 12 * t, c: 'F', z: 21, w: 700 }); p.text('azote', [Rt, y0 + Lt * .8, 0], { dx: 10, dy: 0, c: 'mute', z: 15 }); p.text('tige en bas', [7, r.f + 2.5, 0], { dx: 12, dy: 0, c: 'mute', z: 15 }); } };
  r.g = group(tube, cap, guide, e1, rod, pist, foot, pts); return r;
};

/* ================= MORPHING : la barre qu'on enroule, la lame qu'on enroule ================= */
S.morph = () => {
  const R = 11, n = 2.5, Lw = TAU * R * n, N = 240, sT = new K.Sweep(N, K.round(2.8, 26), S.gridMat(), { uv: true, lut: K.lutS }), sF = new K.Sweep(N, K.rect(2.3, 13, .06), S.gridMat(), { uv: true, lut: K.lutD }), ds = Lw / (N - 1);
  /* spirale plate de même longueur : rayon de 4,6 à 17,4 mm */
  const ri = 4.6, ro = 2 * R - ri, kS = s => 1 / Math.sqrt(ri * ri + (ro * ro - ri * ri) * s);
  const r = { Lw, R, n, mode: 'T', set(m, q) { /* m enroulement 0…1, q charge −1…1 */
    r.m = m; r.q = q; const tor = r.mode === 'T', sw = tor ? sT : sF, P = []; sT.mesh.visible = tor; sF.mesh.visible = !tor;
    if (tor) {
      const tw = q * .026, k = m / R, t0 = (10.4 - 3.7 * q) * m / (TAU * R);
      for (let i = 0; i < N; i++) { const s = (i / (N - 1) - .5) * Lw, a = s * k, fl = Math.abs(k) < 1e-5, x = fl ? s : Math.sin(a) / k, z = (fl ? 0 : (Math.cos(a) - 1) / k) + R * m, y = s * t0, l = Math.hypot(1, t0), tx = Math.cos(a) / l, tz = -Math.sin(a) / l, ty = t0 / l, ux = Math.sin(a), uz = Math.cos(a);
        P.push([x, y, z]); sw.put(i, x, y, z, ux, 0, uz, ty * uz, tz * ux - tx * uz, -ty * ux, Math.abs(q) * .9, 1, 1, -tw * s / TAU, s / 7); }
      r.th = tw * Lw;
    } else {
      let a = 0, x = 0, z = 0, mx = 0, mz = 0; const A = [];
      for (let i = 0; i < N; i++) { const s = i / (N - 1); P.push([x, 0, z]); A.push(a); mx += x; mz += z; a += (m * kS(1 - s) + q * .0085) * ds; x += Math.cos(a) * ds; z -= Math.sin(a) * ds; }
      mx /= N; mz /= N; const a0 = A[N >> 1] * (1 - m), c = Math.cos(a0), e = Math.sin(a0);
      for (let i = 0; i < N; i++) { const px = P[i][0] - mx, pz = P[i][2] - mz, X = px * c - pz * e, Z = px * e + pz * c, b = A[i] - a0; P[i] = [X, 0, Z]; const ux = Math.sin(b), uz = Math.cos(b); sw.put(i, X, 0, Z, ux, 0, uz, 0, 1, 0, (j, g) => .5 - .5 * Math.sign(g[0]) * q * .9, 1, 1, 0, i * ds / 7); }
    }
    sw.done(); r.P = P; }, w: m => lerp(Lw * 1.1, 56, Math.pow(m, .55)) };
  r.g = group(sT.mesh, sF.mesh); return r;
};

/* ================= VARIANTES ================= */
S.variable = () => {
  const d = 2.7, R = 13, nt = 10, n = Math.round(nt * 34) + 1, sw = new K.Sweep(n, K.round(d / 2, 14), K.M.steel()), y = new Float32Array(n), top = K.disc(18, 3, K.M.plate()), bot = K.disc(18, 3, K.M.plate(), { y: -3 });
  const p0 = u => lerp(3.5, 9.4, clamp((u - 1) / (nt - 2), 0, 1)); const r = { H: 0, act: 8, set(t) { y[0] = 0; let q0 = d, act = 0; for (let i = 0; i < n; i++) { const u = nt * i / (n - 1), w = smooth(.75, 1.25, u) * (1 - smooth(nt - 1.25, nt - .75, u)), q = d + (Math.max(p0(u) - 5 * t, d) - d) * w; if (i) y[i] = y[i - 1] + (q + q0) / 2 * nt / (n - 1); q0 = q; if (w > .5 && p0(u) - 5 * t > d) act += nt / (n - 1); } r.act = act;
    for (let i = 0; i < n; i++) { const u = nt * i / (n - 1), a = u * TAU, c = Math.cos(a), s = Math.sin(a), dy = (y[Math.min(n - 1, i + 1)] - y[Math.max(0, i - 1)]) / ((Math.min(n - 1, i + 1) - Math.max(0, i - 1)) * nt / (n - 1) * TAU), l = Math.hypot(R, dy), tx = -s * R / l, ty = dy / l, tz = c * R / l, shut = p0(u) - 5 * t <= d, st = u < .9 || u > nt - .9 ? 0 : t * (shut ? .45 : .95); sw.put(i, R * c, y[i], R * s, c, 0, s, ty * s, tz * c - tx * s, -ty * c, st ? (j, e) => st * (1 - .16 * e[2]) : 0); }
    r.H = y[n - 1]; sw.clampY(0, r.H); sw.done(); top.position.y = r.H; }, fit: { w: 74, h: 86, cy: 31, th: .5, ph: 1.28 }, over(p, t) { p.push([0, r.H + 3, 0], 0, 1, 18 + 42 * t); p.text('F', [0, r.H + 3, 0], { dx: 11, dy: -22 - 22 * t, c: 'F', z: 21, w: 700 }); } };
  r.g = group(sw.mesh, top, bot); return r;
};
S.concentriques = () => {
  const a = new K.Helix({ R: 15, d: 3.6, nt: 8, grind: true }, K.M.steel()), b = new K.Helix({ R: 9.6, d: 2.5, nt: 11, grind: true, hand: -1 }, K.M.paint('#2f74d8')), top = K.disc(21, 3, K.M.plate()), bot = K.disc(21, 3, K.M.plate(), { y: -3 }); a.kc = 1.25; b.kc = 1.3;
  const r = { H: 58, set(t) { r.H = lerp(58, 33, t); a.set(r.H, t * .9); b.set(r.H, t * .9); top.position.y = r.H; }, fit: { w: 74, h: 86, cy: 31, th: .5, ph: 1.28 }, over(p, t) { p.push([0, r.H + 3, 0], 0, 1, 18 + 42 * t); p.text('F', [0, r.H + 3, 0], { dx: 11, dy: -22 - 22 * t, c: 'F', z: 21, w: 700 }); } };
  r.g = group(a.mesh, b.mesh, top, bot); return r;
};
/* ================= DU LOSANGE AU RESSORT À LAMES ================= */
S.decoupe = () => {
  const a = 56, b = 11, n = 5, W = (2 * n - 1) * b / 1 * .56, h = 2.2, g = new T.Group(), P = []; const half = W / 2, z0 = i => (i ? b / 2 + (i - 1) * b / 2 : 0), tint = ['#2f6fd0', '#4a8be0', '#6aa4ea', '#8dbcf2', '#b0d2f7'];
  const Wt = b / 2 + (n - 1) * b / 2, xl = z => a * (1 - z / Wt * .86);
  const piece = (pts, col) => { const s = new T.Shape(); pts.forEach((p, i) => (i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1]))); s.closePath(); const e = new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelSize: .18, bevelThickness: .18, bevelSegments: 1 }); e.rotateX(Math.PI / 2); const m = new T.Mesh(e, K.mat('lam' + col, { color: col, metalness: .45, roughness: .38 })); g.add(m); return m; };
  { const q = b / 2; P.push({ m: piece([[-a, 0], [-xl(q), q], [xl(q), q], [a, 0], [xl(q), -q], [-xl(q), -q]], tint[0]), i: 0, s: 0 }); }
  for (let i = 1; i < n; i++) for (const s of [1, -1]) { const u = z0(i), v = u + b / 2; P.push({ m: piece([[-xl(u), s * u], [-xl(v), s * v], [xl(v), s * v], [xl(u), s * u]], tint[i]), i, s }); }
  const r = { n, set(t) { const e1 = smooth(0, .3, t), e2 = smooth(.3, .62, t), e3 = smooth(.62, 1, t); r.t = t; P.forEach(p => { const i = p.i, spread = p.s * i * 3.6 * e1, join = -p.s * (z0(i)) * e3, gone = -spread * e3; p.m.position.set(0, -i * (h + .35) * e2 - i * 3.2 * e2 * (1 - e3) + h, spread + join + gone); }); g.position.y = 6 * (1 - e2 * .2); }, fit: { w: 134, h: 70, cy: 0, th: .5, ph: .92, gy: -20 } };
  r.g = g; return r;
};

/* ---------- tous les types du panorama ---------- */
S.types = { compression: () => S.compression(), conique: S.conique, matrice: S.matrice, volute: S.volute, ondule: S.ondule, belleville: () => S.belleville(), traction: () => S.traction(), constant: S.constant, torsion: () => S.torsion(), spirale: () => S.spirale(), barre: () => S.barre(), lames: () => S.lames(), elastomere: () => S.elastomere(), gaz: S.gaz };
}
