/* schemas2.js — coin, emmanchement conique, vis, boulon, frettage */
if (window.THREE) {
const T = window.THREE, { D, TAU, clamp, lerp, ease, calme, V, std, M, cap, box, cyl, arrondi, extr, tour, tube, groupe, hachure, coupe, recoupe } = OUTILS;
const haA = () => std('#fff', { map: hachure('#e3e9f0', '#7f8fa5', 2.4), roughness: .85, envMapIntensity: .3 }), haB = () => std('#fff', { map: hachure('#cfe0f7', '#5f86c4', 2.4, 1), roughness: .85, envMapIntensity: .3 }), haC = () => std('#fff', { map: hachure('#f8d7a3', '#c07a1c', 2.4, 1), roughness: .85, envMapIntensity: .3 });
const socle = (q, w, h, d, x, y, z) => { const so = M.socle(); q.add(box(w, h, d, so, x, y, z)); q.theme = n => so.color.set(n ? '#40557c' : '#c3d3e8'); return so; };
const refait = (m, g) => { m.geometry.dispose(); m.geometry = g; };

/* ==================== 4. coin ==================== */
SCHEMAS.coin = {
  p: { b: 8, mu: .15, Q: 10000 }, sol: -.36, vise: [0, .4, 0], cam: { az: .3, el: .16, cx: -.25, cy: 1.02, w: 5.6, h: 3.9 },
  construit(q) {
    socle(q, 6.6, .36, 2.2, -.2, -.18, -.1); const pl = arrondi(6.6, .08, 2.2, .02, M.acier(), .01); pl.position.set(-.2, .0, -.1); pl.position.y = -.035; q.add(pl);
    const fo = M.fonte(), g1 = arrondi(.34, 2.5, 1.5, .04, fo), g2 = arrondi(.34, 1.45, 1.5, .04, fo); g1.position.set(1.24, 1.32, -.12); g2.position.set(-.92, 1.86, -.12); q.add(g1, g2); const tr = arrondi(2.5, .22, .3, .04, fo); tr.position.set(.16, 2.42, -.74); q.add(tr);
    const mc = std('#f0a63a', { roughness: .35, metalness: .15 }), coin = new T.Mesh(new T.BufferGeometry(), mc), ch = new T.Mesh(new T.BufferGeometry(), std('#8fa6c4', { metalness: .45, roughness: .38, envMapIntensity: .9 })); q.add(coin, ch); let cle = ''; q.av = 0; q.v = 0;
    return (c, p, k, t, dt) => {
      const r = CALC.coin(p), tb = Math.tan(p.b * D), h0 = .1, Lg = 3.3;
      /* enfoncé par F ; quand on lâche, il reste si b ≤ 2φ, sinon il est chassé */
      const but = k.F > .5 ? 1 : r.tient ? 1 : 0; if (but && k.F <= .5 && q.av < .5) q.av += (1 - q.av) * Math.min(1, dt * 2.4); else if (but) q.av += (1 - q.av) * Math.min(1, dt * 1.6); else { q.v += dt * 5; q.av = Math.max(0, q.av - q.v * dt); } if (but || q.av === 0) q.v = 0; q.anime = Math.abs(but - q.av) > .003;
      const xe = lerp(.55, 1.5, q.av), hx = x => h0 + (xe - x) * tb, xg = -.74, xd = 1.06, id = [p.b.toFixed(2), q.av.toFixed(3)].join();
      if (id !== cle) { cle = id; refait(coin, extr([[xe - Lg, .006], [xe, .006], [xe, h0], [xe - Lg, h0 + Lg * tb]], -.6, .46, mc, [], .012).geometry); const H = 1.1; refait(ch, extr([[xg, hx(xg) + .004], [xd, hx(xd) + .004], [xd, hx(.16) + H], [xg, hx(.16) + H]], -.72, .58, mc, [], .015).geometry); }
      const yt = hx(.16) + 1.1, z = .6, xm = .16, ym = hx(xm), a = p.b * D; c.f('Q', V(xm, yt + 1.02, 0), V(0, -1), { c: 'P', k: k.Q, t: '\\vec Q', v: fr(p.Q / 1000, 0) + ' kN', mil: true, pos: .3, dir: V(1, 0, 0) });
      const Fl = clamp(r.E / p.Q * 1.9, .3, 1.7), yf = Math.min(.62, (h0 + Lg * tb) / 2); c.f('F', V(xe - Lg - Fl - .02, yf, 0), V(Fl, 0), { c: 'encre', k: k.F, t: '\\vec F', v: fr(r.E / 1000, 1) + ' kN', mil: true, dir: V(0, 1.6, 0) });
      const s = k.F > .5 ? -1 : 1, kf = k.fr, lf = .5 + p.mu * 1.6; c.f('f1', V(xm + (s < 0 ? .5 : -.5), hx(xm + (s < 0 ? .5 : -.5)), z), V(s * lf * Math.cos(a), -s * lf * Math.sin(a)), { c: 'F', k: kf, t: '\\vec{F_f}', mil: true, dir: V(.15, 1, 0) }); c.f('f2', V(xm - .75 + (s < 0 ? .4 : -.4), 0, z), V(s * lf, 0), { c: 'F', k: kf, t: '\\vec{F_f}', mil: true, dir: V(0, -1, 0) });
      c.f('n1', V(xm + .28, ym + .85 - .28 * tb, z), V(-.78 * Math.sin(a), -.78 * Math.cos(a)), { c: 'R', k: k.N, t: '\\vec{N}', mil: true, pos: .2, dir: V(1, 0, 0) }); c.f('n2', V(xm + .1, -.8, z), V(0, .78), { c: 'R', k: k.N, t: '\\vec{N}', mil: true, pos: .2, dir: V(1, 0, 0) });
      c.a('b', xe, h0, 1.25, -Math.PI / 2, -Math.PI / 2 + a, { k: k.b, t: '\\beta', v: fr(p.b, p.b % 1 ? 1 : 0) + '°', min: .001, z: .47, dir: V(.2, -1, 0) }); c.l('bl', [[xe, h0], [xe - 1.5, h0]], { k: k.b, w: .9, z: .47, tiret: [.07, .05] });
    };
  }
};

/* ==================== 5. emmanchement conique ==================== */
SCHEMAS.morse = {
  p: { b: 1.44, mu: .12 }, sol: -2.2, vise: [0, 0, 0], cam: { az: .3, el: .14, cx: .2, cy: .78, w: 4.4, h: 4.6 },
  construit(q) {
    const mb = std('#9fb0c6', { metalness: .55, roughness: .36, envMapIntensity: .95 }), ha = haB(), br = new T.Mesh(new T.BufferGeometry(), mb), c1 = coupe([[0, 0], [1, 0], [1, 1]], ha, .004), c2 = coupe([[0, 0], [1, 0], [1, 1]], ha, .004); br.material.side = T.DoubleSide; q.add(br, c1, c2);
    const ou = new T.Group(), ac = M.poli(), so = M.sombre(), qu = new T.Mesh(new T.BufferGeometry(), ac); q.add(ou); ou.add(qu); const col = tour([[0, -.42], [.62, -.42], [.72, -.36], [.72, -.2], [.62, -.14], [.62, -.1], [.72, -.04], [.72, .04], [.5, .04]], M.jaune()); ou.add(col, cyl(.42, .5, so, 0, -.66, 0, 'y', 48, .5));
    /* fraise : cylindre à quatre goujures */
    const s = new T.Shape(), n = 4; for (let i = 0; i <= 96; i++) { const a = i / 96 * TAU, u = ((a * n / TAU) % 1 + 1) % 1, r = u < .5 ? .25 : .25 - .1 * Math.sin((u - .5) * TAU); s[i ? 'lineTo' : 'moveTo'](r * Math.cos(a), r * Math.sin(a)); } const g = new T.ExtrudeGeometry(s, { depth: 1.15, bevelEnabled: false, steps: 40 }), po = g.attributes.position; for (let i = 0; i < po.count; i++) { const x = po.getX(i), y = po.getY(i), z = po.getZ(i), a = z * 2.1; po.setXYZ(i, x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), z); } g.computeVertexNormals(); g.rotateX(Math.PI / 2); g.translate(0, -.88, 0); ou.add(new T.Mesh(g, ac)); ou.traverse(o => { o.castShadow = o.receiveShadow = true; }); let cle = ''; q.y = 0; q.v = 0;
    return (c, p, k, t, dt) => {
      const r = CALC.morse(p), a = p.b * D, tb = Math.tan(a), H = 1.95, r0 = .58, ri = y => r0 - (y - .06) * tb, R = .98;
      if (cle !== p.b.toFixed(3)) { cle = p.b.toFixed(3); refait(br, tour([[ri(.06), .06], [R, .06], [R, 2.35], [ri(2.1), 2.35], [ri(2.1), 2.1], [ri(.06), .06]], mb, Math.PI, Math.PI).geometry); const e = 1.0; recoupe(c1, [[ri(.06), .06], [R, .06], [R, 2.35], [ri(2.1), 2.35], [ri(2.1), 2.1]]); recoupe(c2, [[-ri(.06), .06], [-R, .06], [-R, 2.35], [-ri(2.1), 2.35], [-ri(2.1), 2.1]]); refait(qu, tour([[0, 0], [ri(.06) - .004, .0], [ri(.06) - .004, .06], [ri(H) - .004, H], [ri(H) - .05, H + .05], [0, H + .05]], ac).geometry); }
      if (k.lache > .5 && !r.tient) { q.v += dt * 3; q.y -= q.v * dt; if (q.y < -.55) { q.y = -.55; q.v = 0; q.att = (q.att || 0) + dt; if (q.att > .9) { q.att = 0; q.y = 0; } } } else { q.y += (0 - q.y) * Math.min(1, dt * 5); q.v = 0; } q.anime = Math.abs(q.y) > .002 || (k.lache > .5 && !r.tient); ou.position.y = q.y;
      const y1 = 1.05, y = y1 + q.y, x = ri(y1), N = .95, F = N * Math.min(p.mu, tb) * 3.2 + .1; for (const s of [1, -1]) { const nx = V(-s * Math.cos(a), -Math.sin(a)); c.f('n' + s, V(s * x, y).addScaledVector(nx, -N), nx.clone().multiplyScalar(N), { c: 'R', k: k.N, t: s > 0 ? '\\vec N' : '', mil: true, pos: .12, dir: V(0, 1, 0) }); c.f('f' + s, V(s * x, y), V(-s * Math.sin(a), Math.cos(a)).multiplyScalar(F * 2.1), { c: 'F', k: k.F, t: s > 0 ? '\\vec{F_f}' : '', dir: V(s, .4, 0) }); }
      c.l('ax', [[0, 2.5], [0, -2.1]], { k: .6, w: .8, tiret: [.16, .05] }); /* le demi-angle, reporté depuis la génératrice */
      const yb = .06, L = 2.02; c.l('ge', [[x, y1], [ri(yb), yb]], { k: 0 }); c.l('v0', [[ri(.06), .06], [ri(.06), .06 + 2.25]], { k: k.b, w: 1, tiret: [.07, .05] }); c.a('b', ri(.06), .06, 2.0, -a, 0, { k: k.b, t: '\\beta', v: fr(p.b, 1) + '°', min: .001, dir: V(1, .35, 0) });
    };
  }
};

/* ==================== 6. vis ==================== */
const filet = (d2, pas, ech, H) => {                                           /* vis à filet trapézoïdal, à droite ; plusieurs filets si le pas est grand */
  const n = Math.max(1, Math.round(pas / 5)), pa = pas / n, h = Math.min(2, pa * .5), r1 = (d2 - h) / 2 * ech, r2 = (d2 + h) / 2 * ech, P = pas * ech, u = pa * ech, prof = [[0, r1], [.14, r1], [.26, r2], [.64, r2], [.76, r1], [1, r1]], pos = [], nor = [], id = []; let b = 0;
  for (let f = 0; f < n; f++) for (let e = 0; e + 1 < prof.length; e++) {
    const [u0, ra] = prof[e], [u1, rb] = prof[e + 1], du = (u1 - u0) * u, dr = rb - ra, l = Math.hypot(du, dr) || 1, nr = du / l, ny = -dr / l, a0 = -(f * u + u) / P * TAU, a1 = (H + u) / P * TAU, N = Math.ceil((a1 - a0) / TAU * 44);
    for (let i = 0; i <= N; i++) { const a = lerp(a0, a1, i / N), y = a / TAU * P + f * u, s = Math.sin(a), co = Math.cos(a), sn = P / TAU / ((ra + rb) / 2); for (const [q, r] of [[u0, ra], [u1, rb]]) { pos.push(r * s, clamp(y + q * u, 0, H), r * co); const nx = nr * s - ny * sn * co, nz = nr * co + ny * sn * s; nor.push(nx, ny, nz); } if (i < N) { const j = b + i * 2; id.push(j, j + 2, j + 1, j + 1, j + 2, j + 3); } } b += (N + 1) * 2;
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setIndex(id); g.normalizeNormals(); return g;
};
OUTILS.filet = filet;
SCHEMAS.vis = {
  p: { d2: 18, pas: 4, mu: .15, fl: 15, Q: 10000, der: 0 }, sol: -2.05, vise: [0, 0, 0], cam: { az: .26, el: .16, cx: 0, cy: .15, w: 4.6, h: 4.6 },
  construit(q) {
    const ech = .052, mv = std('#b9c5d2', { metalness: .85, roughness: .27, envMapIntensity: 1.15, side: T.DoubleSide }), vis = new T.Group(), fil = new T.Mesh(new T.BufferGeometry(), mv), so = M.fonte(); q.add(vis); vis.add(fil); const H = 3.35, y0 = -1.75;
    const vol = new T.Mesh(new T.TorusGeometry(.62, .06, 16, 60), M.jaune()); vol.rotation.x = Math.PI / 2; vol.position.y = H + .16; const moy = cyl(.16, .24, so, 0, H + .12, 0); vis.add(vol, moy); for (let i = 0; i < 3; i++) { const b = cyl(.035, .6, so, .3 * Math.cos(i * TAU / 3), H + .16, .3 * Math.sin(i * TAU / 3), 'x', 16); b.rotation.y = -i * TAU / 3; vis.add(b); } const man = cyl(.05, .3, M.sombre(), .62, H + .36, 0); vis.add(man); vis.position.y = y0;
    q.add(cyl(.62, .2, so, 0, y0 - .16, 0, 'y', 60, .5), cyl(1.05, .1, so, 0, y0 - .25, 0, 'y', 72));
    /* écrou coupé : la vis reste entière, comme sur un plan */
    const ec = new T.Group(), me = std('#e2a94f', { metalness: .55, roughness: .36, envMapIntensity: .9, side: T.DoubleSide }), ha = haC(), eg = new T.Mesh(new T.BufferGeometry(), me), c1 = coupe([[0, 0], [1, 0], [1, 1]], ha, .004), c2 = coupe([[0, 0], [1, 0], [1, 1]], ha, .004); q.add(ec); ec.add(eg, c1, c2);
    const mr = std('#ffd98f', { roughness: .6, side: T.DoubleSide, transparent: true, opacity: .93 }), rub = new T.Mesh(new T.BufferGeometry(), mr), bor = new T.Mesh(new T.BufferGeometry(), std('#e07a00', { roughness: .5 })); q.add(rub, bor); let cle = '', cr = ''; q.a = 0; q.v = 0; q.y = 0;
    return (c, p, k, t, dt) => {
      const r = CALC.vis(p), id = p.pas.toFixed(1), rm = p.d2 / 2 * ech, P = p.pas * ech;
      if (id !== cle) { cle = id; refait(fil, filet(p.d2, p.pas, ech, H)); const ri = rm, e = [[ri, -.42], [.78, -.42], [.78, .16], [1.2, .16], [1.2, .36], [ri, .36], [ri, -.42]]; refait(eg, tour(e, me, Math.PI, Math.PI).geometry); recoupe(c1, e.slice(0, 6)); recoupe(c2, e.slice(0, 6).map(([x, y]) => [-x, y])); }
      /* monter : on tourne ; lâcher : l'écrou ne redescend que si la vis est réversible. L'écrou est guidé, il ne tourne pas. */
      let v = 0; if (k.monte > .5 && !calme) v = 1; else if (k.lache > .5 && !r.bloque && !calme) { q.v = Math.min(5, q.v + dt * 2.6); v = -q.v; } if (v >= 0) q.v = 0; const vy = clamp(.34 / P, .6, 2.6) * v; q.a += vy * dt * TAU; q.y += vy * dt * P; if (q.y > .85) { q.y = -.75; } if (q.y < -.95) { q.y = .8; q.v = 0; } if (!v) { const b = k.lache > .5 || k.monte > .5 ? q.y : 0; if (Math.abs(b - q.y) > .002) { q.y += (b - q.y) * Math.min(1, dt * 4); } } q.anime = v ? 'boucle' : false;
      vis.rotation.y = -q.a; ec.position.y = q.y - (p.der > .02 ? .95 * p.der : 0); const xs = lerp(0, -1.45, p.der); vis.position.x = xs; ec.position.x = xs; ec.visible = p.der < .5 || k.ec > .5;
      /* un tour de filet déroulé */
      const vr = k.rub > .02; rub.visible = bor.visible = vr; if (vr) { const R = rm + .03, Lg = TAU * rm, ku = (1 - p.der) / R, yb = .35, cl = [p.der, p.pas, xs, k.rub].map(x => x.toFixed(3)).join(); if (cl !== cr) { cr = cl; const n = 80, X = [], I = [], pts = []; for (let i = 0; i <= n; i++) { const s = i / n * Lg * Math.min(1, k.rub * 1.02), th = s * ku, x = xs + (ku > 1e-4 ? Math.sin(th) / ku : s), z = R - (ku > 1e-4 ? (1 - Math.cos(th)) / ku : 0), y = yb + s / Lg * P; X.push(x, yb - .012, z, x, y, z); pts.push(V(x, y, z)); if (i < n) { const j = i * 2; I.push(j, j + 2, j + 1, j + 1, j + 2, j + 3); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(X, 3)); g.setIndex(I); g.computeVertexNormals(); refait(rub, g); refait(bor, new T.TubeGeometry(new T.CatmullRomCurve3(pts), 90, .022, 10, false)); }
        const kd = k.rub * clamp((p.der - .8) * 5, 0, 1), a = r.i; c.cote('cb', [xs, yb], [xs + Lg, yb], -.3, `π × d₂ = ${fr(Math.PI * p.d2, 1)} mm`, { k: kd, z: R }); c.cote('ch', [xs + Lg, yb], [xs + Lg, yb + P], -.2, `pas = ${fr(p.pas, 0)}`, { k: kd, z: R }); c.a('i', xs, yb, 1.7, Math.PI / 2 - a, Math.PI / 2, { k: kd, t: 'i', v: fr(r.id, 1) + '°', min: .001, z: R, c: 'T', dir: V(0, 1, 0) }); }
      const ye = ec.position.y + .36; for (const s of [1, -1]) c.f('Q' + s, V(xs + s * .98, ye + .95, 0), V(0, -.92), { c: 'P', k: k.Q, t: s > 0 ? '\\vec Q' : '', v: s > 0 ? fr(p.Q / 1000, 0) + ' kN' : '', mil: true, pos: .15, dir: V(1, 0, 0) });
      const yv = y0 + H + .16; c.c('C', V(xs, yv, 0), V(0, 1, 0), .86, -2.4, 1.1, { c: 'encre', k: k.C, t: 'C', v: fr(r.C, 1) + ' N·m', pos: .72 }); c.c('Cd', V(xs, yv, 0), V(0, 1, 0), .86, 1.1, -2.4, { c: 'Fr', k: k.lache * (r.bloque ? 0 : 1), t: '' });
    };
  }
};

/* ==================== 7. boulon ==================== */
SCHEMAS.boulon = {
  p: { C: 60, mu: .15, p: 1.75, d2: 10.863, rm: 7.3, Ft: 0, mup: .15, F0: 30000, nb: 1, ns: 1 }, sol: -1.35, vise: [0, -.2, 0], cam: { az: .38, el: .2, cx: 0, cy: .02, w: 5, h: 3.5 },
  construit(q) {
    const ep = .48, Rt = .37, rv = .25, ma = std('#aab9cc', { metalness: .5, roughness: .4, envMapIntensity: .9 }), mb = std('#7f9dc9', { metalness: .45, roughness: .42, envMapIntensity: .85 });
    const plq = (x0, x1, y0, m, h) => { const s = new T.Shape(); s.moveTo(x0, 0); s.lineTo(-Rt, 0); s.absarc(0, 0, Rt, Math.PI, 0, true); s.lineTo(x1, 0); s.lineTo(x1, 1.15); s.lineTo(x0, 1.15); s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: ep, bevelEnabled: false, curveSegments: 40 }); g.rotateX(-Math.PI / 2); g.translate(0, y0, 0); const o = groupe(new T.Mesh(g, m), coupe([[x0, y0], [-Rt, y0], [-Rt, y0 + ep], [x0, y0 + ep]], h, .003), coupe([[Rt, y0], [x1, y0], [x1, y0 + ep], [Rt, y0 + ep]], h, .003)); return o; };
    const haut = plq(-1.15, 2.05, 0, ma, haA()), bas = plq(-2.05, 1.15, -ep, mb, haB()); q.add(haut, bas); if (ep) { const so = M.socle(); q.theme = n => so.color.set(n ? '#40557c' : '#c3d3e8'); }
    const v = new T.Group(), ac = M.poli(), hexa = (r, h, y, bh) => { const s = new T.Shape(); for (let i = 0; i <= 6; i++) { const a = i * Math.PI / 3 + Math.PI / 6; s[i ? 'lineTo' : 'moveTo'](r * Math.cos(a), r * Math.sin(a)); } const g = new T.ExtrudeGeometry(s, { depth: h - .06, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelOffset: -.03, bevelSegments: 2 }); g.rotateX(-Math.PI / 2); g.translate(0, y + .03, 0); return new T.Mesh(g, bh || ac); };
    const ro = M.sombre(); v.add(hexa(.53, .36, ep + .07), cyl(.56, .07, ro, 0, ep + .035, 0), cyl(rv, 1.2, ac, 0, .05, 0)); const fi = new T.Mesh(OUTILS.filet(10.8, 1.9, rv / 6.1, .78), std('#c2ccd7', { metalness: .85, roughness: .3, envMapIntensity: 1.1, side: T.DoubleSide })); fi.position.y = -ep - .78 + .06; v.add(fi, cyl(.56, .07, ro, 0, -ep - .035, 0)); const ec = hexa(.53, .4, -ep - .47, M.jaune()); v.add(ec); q.add(v); q.dx = 0;
    return (c, p, k, t, dt) => {
      const j = CALC.joint(p), jeu = Rt - rv, gl = p.Ft > 0 && j.glisse && k.Ft > .3; q.dx += ((gl ? 1 : 0) - q.dx) * Math.min(1, dt * (gl ? 7 : 4)); haut.position.x = jeu * q.dx; bas.position.x = -jeu * q.dx; v.rotation.z = 0; q.anime = Math.abs((gl ? 1 : 0) - q.dx) > .004 || (k.C > .5 && !calme && 'boucle'); if (k.C > .5 && !calme && !c.M.pause) { q.ro = (q.ro || 0) + dt * .5 * k.C; ec.rotation.y = -(Math.min(1, (q.ro % 2.2) / 1.2) * Math.PI / 3); } else ec.rotation.y += (0 - ec.rotation.y) * Math.min(1, dt * 5);
      const F0 = p.F0, l0 = clamp(.38 + F0 / 80000, .4, .95), n0 = fr(F0 / 1000, F0 < 1e5 ? 1 : 0) + ' kN'; for (const s of [1, -1]) { c.f('h' + s, V(s * .46, ep + .08 + l0, 0), V(0, -l0), { c: 'R', k: k.F0, t: s > 0 ? '\\vec{F_0}' : '', v: s > 0 ? n0 : '', mil: true, pos: .15, dir: V(1, 0, 0) }); c.f('b' + s, V(s * .46, -ep - .08 - l0, 0), V(0, l0), { c: 'R', k: k.F0 }); }
      c.c('C', V(0, -ep - .28, 0), V(0, -1, 0), .82, .2, 3.4, { c: 'encre', k: k.C, t: 'C', v: fr(p.C, 0) + ' N·m', pos: .22 });
      const lt = clamp(.4 + p.Ft / 12000, .4, 1), nt = fr(p.Ft / 1000, 1) + ' kN'; c.f('t1', V(1.62 + haut.position.x, ep / 2, 0), V(lt, 0), { c: 'encre', k: k.Ft * (p.Ft > 0), t: '\\vec{F_t}', v: nt, mil: true, dir: V(0, 1, 0) }); c.f('t2', V(-1.62 + bas.position.x, -ep / 2, 0), V(-lt, 0), { c: 'encre', k: k.Ft * (p.Ft > 0), t: '\\vec{F_t}', v: nt, mil: true, dir: V(0, -1, 0) });
      const lf = clamp(.3 + Math.min(p.Ft, j.max) / 9000, .3, 1); c.f('f1', V(1.3, .035, .02), V(-lf, 0), { c: 'F', k: k.F * (p.Ft > 0), t: '\\vec{F_f}', dir: null, mil: true, dir: V(0, 1, 0) }); c.f('f2', V(-1.3, -.035, .02), V(lf, 0), { c: 'F', k: k.F * (p.Ft > 0) }); c.l('pj', [[-1.15, 0], [-Rt, 0]], { c: 'F', k: k.pj, w: 2.2 }); c.l('pj2', [[Rt, 0], [1.15, 0]], { c: 'F', k: k.pj, w: 2.2, v: 'plan de joint', cl: 'F', dir: V(1, 0, 0) });
      for (const [n, y, s, w] of [['z1', -ep - .28, 1, 'filets'], ['z2', ep + .07, 1, 'sous la tête']]) { c.pt(n, V(s * (n === 'z1' ? .26 : .5), y, .02), { c: 'F', k: k.ou, r: 1.5 }); c.txt(n + 't', V(s * (n === 'z1' ? .26 : .5), y, .02), w, { k: k.ou, cl: 'F', dir: V(1, n === 'z1' ? -.5 : .25, 0) }); }
    };
  }
};

/* ==================== 7 bis. frettage ==================== */
SCHEMAS.frette = {
  p: { pr: 60, d: 40, L: 40, mu: .12, Ca: 400 }, sol: -1.55, vise: [0, -.2, 0], cam: { az: .42, el: .2, cx: 0, cy: 0, w: 5, h: 3.7 },
  construit(q) {
    const ma = std('#8fa8cc', { metalness: .5, roughness: .4, envMapIntensity: .9, side: T.DoubleSide }), mo = new T.Group(), hg = new T.Mesh(new T.BufferGeometry(), ma), ha = haB(), c1 = coupe([[0, 0], [1, 0], [1, 1]], ha, .003), c2 = coupe([[0, 0], [1, 0], [1, 1]], ha, .003); q.add(mo); mo.add(hg, c1, c2);
    const ar = new T.Group(), ac = M.poli(), re = M.jaune(); q.add(ar); ar.add(cyl(.62, 4.3, ac, 0, 0, 0, 'x', 80), cyl(.58, 4.4, ac, 0, 0, 0, 'x', 80)); for (const x of [-1.65, 1.65]) ar.add(box(.5, .06, .13, re, x, .605, 0)); let cle = ''; q.a = 0;
    return (c, p, k, t, dt) => {
      const r = CALC.frette(p), L = clamp(p.L / 40 * 1.35, .5, 2.2), ri = .625, R = 1.25; if (cle !== L.toFixed(3)) { cle = L.toFixed(3); const g = tour([[ri, -L / 2], [R, -L / 2], [R, L / 2], [ri, L / 2], [ri, -L / 2]], ma, Math.PI, Math.PI).geometry; g.rotateZ(-Math.PI / 2); refait(hg, g); hg.rotation.x = 0; for (const [o, s] of [[c1, 1], [c2, -1]]) recoupe(o, [[-L / 2, s * ri], [L / 2, s * ri], [L / 2, s * R], [-L / 2, s * R]]); }
      const gl = p.Ca > r.C, v = k.Ca > .3 && !calme ? .9 : 0; q.a += v * dt * (gl ? 1 : .0); ar.rotation.x = -q.a; q.anime = v && gl ? 'boucle' : false; const n = Math.max(2, Math.round(L / .42)); for (let i = 0; i < n; i++) { const x = (i + .5) / n * L - L / 2, h = clamp(.18 + p.pr / 260, .2, .5); for (const s of [1, -1]) c.f('p' + i + s, V(x, s * (.62 + h)), V(0, -s * h), { c: 'R', k: k.pr, ep: .8, t: i === n - 1 && s > 0 ? 'p' : '', v: i === n - 1 && s > 0 ? fr(p.pr, 0) + ' N/mm²' : '', dir: V(.6, 1, 0), mil: true, pos: 0 }); }
      c.c('Ca', V(-2.0, 0, 0), V(-1, 0, 0), .86, 2.6, -.7, { c: 'encre', k: k.Ca, t: 'C', v: fr(p.Ca, 0) + ' N·m', pos: .35 }); c.c('Cf', V(L / 2 + .32, 0, 0), V(1, 0, 0), .82, -.6, 2.4, { c: 'F', k: k.Cf, t: 'C_{max}', v: fr(r.C, 0) + ' N·m', pos: .62 });
      c.l('ax', [[-2.5, 0], [2.5, 0]], { k: .6, w: .8, tiret: [.18, .06] }); c.cote('cL', [-L / 2, R], [L / 2, R], .22, `L = ${fr(p.L, 0)}`, { k: k.cotes }); c.cote('cd', [2.15, -.62], [2.15, .62], -.22, `d = ${fr(p.d, 0)}`, { k: k.cotes });
    };
  }
};
}
