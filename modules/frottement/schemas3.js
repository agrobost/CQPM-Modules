/* schemas3.js — palier lisse, freins et embrayages, corde et courroie, rouler, lubrifier */
if (window.THREE) {
const T = window.THREE, { D, TAU, clamp, lerp, ease, calme, V, std, M, COL, cap, box, cyl, arrondi, extr, tour, tube, groupe, hachure, coupe, recoupe, tex } = OUTILS;
const refait = (m, g) => { m.geometry.dispose(); m.geometry = g; }, Z = V ? V(0, 0, 1) : null;
const secteur = (r0, r1, a0, a1, z0, z1, m, bev = .012) => { const n = 24, p = []; for (let i = 0; i <= n; i++) { const a = lerp(a0, a1, i / n); p.push([r1 * Math.cos(a), r1 * Math.sin(a)]); } for (let i = n; i >= 0; i--) { const a = lerp(a0, a1, i / n); p.push([r0 * Math.cos(a), r0 * Math.sin(a)]); } return extr(p, z0, z1, m, [], bev); };

/* ==================== 8. palier lisse ==================== */
SCHEMAS.palier = {
  p: { F: 1000, d: 20, L: 20, mu: .1, n: 500 }, sol: -1.95, vise: [0, -.3, 0], cam: { az: .34, el: .14, cx: 0, cy: .02, w: 4.3, h: 4.1 },
  construit(q) {
    const fo = M.fonte(), br = std('#d9994a', { metalness: .7, roughness: .33, envMapIntensity: 1, emissive: '#ff3b00', emissiveIntensity: 0 }), Ri = 1.09, s = new T.Shape(); s.moveTo(-1.75, -1.75); s.lineTo(1.75, -1.75); s.lineTo(1.75, -1.4); s.lineTo(1.55, -1.3); s.lineTo(1.55, 0); s.absarc(0, 0, 1.55, 0, Math.PI, false); s.lineTo(-1.55, -1.3); s.lineTo(-1.75, -1.4); s.closePath(); const h = new T.Path(); h.absarc(0, 0, 1.31, 0, TAU, true); s.holes.push(h);
    const mk = L => { const g = new T.ExtrudeGeometry(s, { depth: L, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelOffset: -.03, bevelSegments: 2, curveSegments: 48 }); g.translate(0, 0, -L - .03); return g; }; const co = new T.Mesh(new T.BufferGeometry(), fo), ba = new T.Mesh(new T.BufferGeometry(), br); q.add(co, ba); const so = arrondi(4.3, .2, 1.9, .03, M.sombre()); so.position.set(0, -1.86, -.75); q.add(so);
    const ar = new T.Group(), ac = M.poli(); q.add(ar); const ax = tour([[0, -3], [1, -3], [1, .37], [.95, .42], [0, .42]], ac); ax.rotation.x = Math.PI / 2; ar.add(ax); ar.add(box(.2, .52, .05, M.jaune(), 0, .72, .42), cyl(.07, .02, M.sombre(), 0, 0, .43, 'z')); let cle = ''; q.a = 0; q.ch = 0;
    return (c, p, k, t, dt) => {
      const r = CALC.palier(p), Lz = clamp(p.L / p.d * 1.3, .5, 2.4); if (cle !== Lz.toFixed(2)) { cle = Lz.toFixed(2); refait(co, mk(Lz)); const g = tour([[Ri, -Lz - .06], [1.33, -Lz - .06], [1.33, .05], [Ri, .05], [Ri, -Lz - .06]], br).geometry; g.rotateX(Math.PI / 2); refait(ba, g); }
      const w = p.n > 0 && !calme ? clamp(.35 + p.n / 420, .4, 5) : 0; q.a += w * dt; q.anime = p.n > 0 ? 'boucle' : false; const f = Math.max(r.phi, 6 * D), u = V(-Math.sin(f), -Math.cos(f)), O = u.clone().multiplyScalar(Ri - 1); ar.position.set(O.x, O.y, 0); ar.rotation.z = q.a; const ch = clamp(r.P / 130, 0, 1) * k.chaud; if (Math.abs(ch - q.ch) > .002) q.ch += (ch - q.ch) * Math.min(1, dt * 3 || 1); br.emissiveIntensity = q.ch * .85;
      const z = .46, A = u.clone().multiplyScalar(Ri), o = V(O.x, O.y, z), a = V(A.x, A.y, z), l = 1.25; c.f('F', o, V(0, -l), { c: 'P', k: k.F, t: '\\vec F', v: fr(p.F, 0) + ' N' }); c.f('S', a, V(0, l * .98), { c: 'S', k: k.S, ep: .9, t: '\\vec S' }); const n = u.clone().negate(), tg = V(-n.y, n.x), N = l * Math.cos(f), Ff = l * Math.sin(f) * (f > r.phi ? 1.6 : 1);
      c.f('N', a, n.clone().multiplyScalar(N), { c: 'R', k: k.N, ep: .85, t: '\\vec N', dir: V(1, .3, 0) }); c.f('Ff', a, V(n.y, -n.x).multiplyScalar(-Ff).multiplyScalar(n.y * 1 > 0 ? 1 : 1), { c: 'F', k: k.Ff, t: '\\vec{F_f}', dir: V(-1, -.4, 0) });
      const rho = Math.sin(f); c.l('cf', OUTILS.arc(o.x, o.y, rho, 0, TAU), { c: 'S', k: k.cf, z, w: 1.1 }); c.l('ru', [[o.x, o.y], [a.x, a.y]], { k: k.ray, z, w: 1, tiret: [.07, .05] }); c.pt('o', o, { k: Math.max(k.F, k.S), t: 'O', dir: V(1, .5, 0) }); c.pt('A', a, { k: Math.max(k.S, k.N), t: 'A', dir: V(-.4, -1, 0) });
      c.c('w', V(0, 0, z), Z, 1.2, .5, 2.2, { c: 'encre', k: k.w, t: 'n', v: fr(p.n, 0) + ' tr/min', pos: .5 }); c.c('Cf', V(0, 0, z), Z, .62, 5.4, 3.7, { c: 'F', k: k.Cf, t: 'C_f', v: fr(r.C, 2) + ' N·m', pos: .1 });
      c.cote('cd', [1, 0], [-1, 0], -1.52, `d = ${fr(p.d, 0)} mm`, { k: k.cotes, z: .4 });
    };
  }
};

/* ==================== 9. disques ==================== */
SCHEMAS.disque = {
  p: { F: 5000, mu: .4, n: 2, R: 140, r: 90 }, sol: -1.95, vise: [0, 0, 0], cam: { az: .72, el: .2, cx: 0, cy: .12, w: 4.6, h: 4.2 },
  construit(q) {
    /* frein : disque ventilé, étrier et deux plaquettes */
    const fr1 = new T.Group(), rot = new T.Group(), ac = std('#b9c3cf', { metalness: .85, roughness: .3, envMapIntensity: 1.15 }), so = M.sombre(), ga = M.garn(), et = std('#e2372b', { roughness: .35 }), RE = 1.62; q.add(fr1); fr1.add(rot); const an = (r0, r1, z0, z1, m, tr = []) => { const s = new T.Shape(); s.absarc(0, 0, r1, 0, TAU, false); const h = new T.Path(); h.absarc(0, 0, r0, 0, TAU, true); s.holes.push(h); for (const [x, y, r] of tr) { const g = new T.Path(); g.absarc(x, y, r, 0, TAU, true); s.holes.push(g); } const g = new T.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false, curveSegments: 72 }); g.translate(0, 0, z0); return new T.Mesh(g, m); };
    const tr = []; for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; tr.push([(1.05 + (i % 3) * .19) * Math.cos(a + (i % 3) * .05), (1.05 + (i % 3) * .19) * Math.sin(a + (i % 3) * .05), .035]); } rot.add(an(.84, RE, .035, .1, ac, tr), an(.84, RE, -.1, -.035, ac, tr)); for (let i = 0; i < 36; i++) { const a = i / 36 * TAU, b = box(.68, .022, .08, so, 1.22 * Math.cos(a), 1.22 * Math.sin(a), 0); b.rotation.z = a; rot.add(b); }
    const mo = tour([[.86, -.1], [.86, .02], [.66, .24], [.3, .24], [.3, .32], [.22, .32], [.22, .2], [0, .2]], so); mo.rotation.x = Math.PI / 2; rot.add(mo); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; rot.add(cyl(.06, .1, M.poli(), .48 * Math.cos(a), .48 * Math.sin(a), .28, 'z', 6)); } const ax = cyl(.2, 2.2, M.poli(), 0, 0, -1.2, 'z'); rot.add(ax);
    const p1 = new T.Group(), p2 = new T.Group(), a0 = Math.PI / 2 - .42, a1 = Math.PI / 2 + .42; p1.add(secteur(.95, 1.54, a0, a1, 0, .13, ga), secteur(.93, 1.58, a0 - .03, a1 + .03, .13, .2, so)); p2.add(secteur(.95, 1.54, a0, a1, -.13, 0, ga), secteur(.93, 1.58, a0 - .03, a1 + .03, -.2, -.13, so)); fr1.add(p1, p2);
    const etr = groupe(secteur(1.68, 1.9, a0 + .02, a1 - .02, -.62, .62, et, .03), secteur(1.0, 1.9, a0 + .06, a1 - .06, .5, .68, et, .03), secteur(1.0, 1.9, a0 + .06, a1 - .06, -.68, -.5, et, .03)); etr.traverse(o => { if (o.isMesh) { o.material = et; } }); et.transparent = true; fr1.add(etr);
    /* embrayage : empilage de disques */
    const em = new T.Group(); q.add(em); const dA = [], dB = [], mA = std('#aebccd', { metalness: .8, roughness: .34, envMapIntensity: 1.1 }), mB = std('#8a5a3c', { roughness: .8 }); for (let i = 0; i < 9; i++) { const g = i % 2 ? an(.78, 1.5, -.035, .035, mB) : an(.62, 1.42, -.035, .035, mA); if (i % 2) for (let j = 0; j < 8; j++) { const a = j / 8 * TAU, b = box(.16, .2, .07, mB, 1.54 * Math.cos(a), 1.54 * Math.sin(a), 0); b.rotation.z = a; g.add(b); } else for (let j = 0; j < 8; j++) { const a = j / 8 * TAU, b = box(.14, .16, .07, mA, .58 * Math.cos(a), .58 * Math.sin(a), 0); b.rotation.z = a; g.add(b); } em.add(g); (i % 2 ? dB : dA).push(g); g.userData.i = i; } const arb = cyl(.5, 3.4, M.poli(), 0, 0, 0, 'z', 64); em.add(arb); q.a = 0; q.b = 0;
    for (const g of [fr1, em]) g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
    return (c, p, k, t, dt) => {
      const r = CALC.disque(p), mul = k.multi > .5; fr1.visible = !mul; em.visible = mul; const e = p.R / p.r, Rm = r.rm / p.R, w = calme ? 0 : 1; q.anime = 'boucle';
      if (!mul) {
        const se = k.serre, v = w * lerp(2.4, .55, clamp(se * r.C / 900, 0, 1)); q.a += v * dt; rot.rotation.z = q.a; const j = lerp(.1, .004, se); p1.position.z = .1 + j; p2.position.z = -.1 - j; et.opacity = 1 - k.fant * .75; et.depthWrite = et.opacity > .6;
        const y = 1.25; for (const s of [1, -1]) c.f('F' + s, V(0, y, s * (1.25 + .1)), V(0, 0, -s * .95), { c: 'R', k: k.F, t: s > 0 ? '\\vec F' : '', v: s > 0 ? (p.F < 1000 ? fr(p.F, 0) + ' N' : fr(p.F / 1000, 1) + ' kN') : '', mil: true, pos: 0, dir: V(0, 1, s * .5) });
        const lf = clamp(.35 + p.mu * p.F / 5200, .4, 1.15); c.f('Ff', V(0, y, .36), V(lf, 0), { c: 'F', k: k.Ff, t: '\\vec{F_f}', dir: V(1, .1, 0) }); c.f('Ff2', V(0, y, -.36), V(lf, 0), { c: 'F', k: k.Ff * .7 }); c.f('rm', V(0, 0, .36), V(0, y - .02, 0), { c: 'encre', k: k.rm, ep: .6, t: 'r_m', v: fr(r.rm, 0) + ' mm', mil: true, dir: V(-1, 0, 0) });
        c.c('w', V(0, 0, .36), Z, 1.78, 2.55, 3.75, { c: 'encre', k: k.w, t: '\\omega', pos: .5 }); c.c('C', V(0, 0, .36), Z, .62, .4, -1.9, { c: 'F', k: k.C, t: 'C', v: fr(r.C, 0) + ' N·m', pos: .62 });
      } else {
        const n = Math.round(p.n), N = n + 1, se = k.serre, ec = lerp(.34, .078, se), L = (N - 1) * ec; for (const g of [...dA, ...dB]) { const i = g.userData.i; g.visible = i < N; g.position.z = -L / 2 + i * ec; } q.a += w * dt * 1.2; q.b += w * dt * (se > .6 ? 1.2 : 0); dA.forEach(g => { g.rotation.z = q.a; }); dB.forEach(g => { g.rotation.z = q.b; }); arb.rotation.z = q.a;
        for (let i = 0; i < n; i++) { const z = -L / 2 + (i + .5) * ec; c.txt('nf' + i, V(0, -1.62 - (i % 2) * .0, z), String(n - i), { k: k.num * (1 - se), cl: 'F num', dir: V(0, -1, 0), fixe: true }); }
        c.f('F1', V(0, 1.1, L / 2 + 1.05), V(0, 0, -.95), { c: 'R', k: k.F, t: '\\vec F', v: (p.F < 1000 ? fr(p.F, 0) + ' N' : fr(p.F / 1000, 1) + ' kN'), mil: true, pos: 0, dir: V(0, 1, .4) }); c.f('F2', V(0, 1.1, -L / 2 - 1.05), V(0, 0, .95), { c: 'R', k: k.F }); c.c('C', V(0, 0, L / 2 + .75), Z, .8, .3, 2.5, { c: 'F', k: k.C, t: 'C', v: fr(r.C, 0) + ' N·m', pos: .3 });
      }
    };
  }
};

/* ==================== 10. corde autour d'un bollard ==================== */
SCHEMAS.corde = {
  p: { mu: .3, th: 540, t: 100 }, sol: -1.6, vise: [0, -.2, 0], amb: 'neige', cam: { az: .12, el: .34, cx: .1, cy: .0, w: 5.4, h: 3.7 },
  construit(q) {
    const fo = std('#3f4b5c', { metalness: .5, roughness: .5 }), be = std('#cfd6de', { roughness: .95, envMapIntensity: .35 }); q.add(tour([[0, -1.6], [1.05, -1.6], [1.05, -1.46], [.8, -1.36], [.7, -1.2], [.7, .92], [.86, 1.06], [.98, 1.18], [.98, 1.3], [.86, 1.4], [0, 1.44]], fo)); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; q.add(cyl(.06, .08, M.poli(), .92 * Math.cos(a), -1.42, .92 * Math.sin(a), 'y', 6)); } q.add(box(7.4, .3, 3.4, be, 0, -1.76, 0));
    const mc = std('#e6c184', { roughness: .85, envMapIntensity: .35 }), co = new T.Mesh(new T.BufferGeometry(), mc); { const t = tex(64, 64, (x, w, h) => { x.fillStyle = '#e9c68b'; x.fillRect(0, 0, w, h); x.strokeStyle = '#a9762f'; x.lineWidth = 7; for (let i = -64; i < 128; i += 32) { x.beginPath(); x.moveTo(i, h); x.lineTo(i + w * .7, 0); x.stroke(); } }, 60, 2); mc.map = t; mc.color.set('#fff'); } q.add(co); let cle = '';
    return (c, p, k, t, dt) => {
      const r = CALC.corde(p), R = .7 + .085, rc = .085, n = p.th / 360, id = p.th.toFixed(0); const y0 = -.62, dy = .19;
      /* brin tendu vers la droite (bas), brin mou vers la droite ou la gauche selon l'angle enroulé */
      const at = a => [R * Math.sin(a), y0 + dy * a / TAU, R * Math.cos(a)], a0 = 0, a1 = p.th * D, der = a => [Math.cos(a), dy / TAU / R, -Math.sin(a)];
      if (id !== cle) { cle = id; const P = [], b = der(a0); for (let i = 7; i >= 1; i--) P.push([R * Math.sin(a0) - b[0] * i * .45, y0 - i * .012, R]); const m = Math.max(8, Math.round(n * 28)); for (let i = 0; i <= m; i++) P.push(at(a0 + (a1 - a0) * i / m)); const e = at(a1), d = der(a1); for (let i = 1; i <= 5; i++) P.push([e[0] + d[0] * i * .42, e[1] + i * .01, e[2] + d[2] * i * .42]); const cu = new T.CatmullRomCurve3(P.map(p => V(...p)), false, 'centripetal'); refait(co, new T.TubeGeometry(cu, Math.min(700, 60 + Math.round(n * 90)), rc, 12, false)); mc.map.repeat.set(12 + n * 16, 1); }
      const lT = clamp(.45 + Math.log(r.k) * .1, .5, 1.2), S = V(-.98, y0 - .04, R), e = at(a1), d = V(...der(a1)); d.y = 0; d.normalize(); const E = V(e[0], e[1] + .02, e[2]).addScaledVector(d, 1.35);
      c.f('T', S, V(-lT, 0), { c: 'P', k: k.T, ep: 1.25, t: '\\vec T', v: r.T >= 1e4 ? fr(r.T / 1000, 1) + ' kN' : fr(r.T, 0) + ' N', dir: V(-.2, 1, 0), mil: true }); c.f('t', E, d.clone().multiplyScalar(.5), { c: 'encre', k: k.t, t: '\\vec t', v: fr(p.t, 0) + ' N', dir: V(d.x, .8, d.z) });
      const nt = Math.floor((a1 - .001) / TAU) + 1; for (let i = 0; i < Math.min(5, nt); i++) { const a = i * TAU - .32, u = i * TAU + .42; if (a1 < u) break; const m = at(a); c.f('fr' + i, V(m[0] * 1.02, m[1], m[2] + .11), V(.62, .02, 0), { c: 'F', k: k.F, ep: .8, t: i === 0 ? '\\vec{F_f}' : '', dir: V(.2, -1, 0) }); }
      c.txt('nb', V(0, 1.72, 0), `<b>${fr(n, n % 1 ? (n * 2) % 1 ? 2 : 1 : 0)}</b> tour${n >= 2 ? 's' : ''}`, { k: k.nb, dir: V(0, 1, 0) });
    };
  }
};
/* ==================== 10 bis. courroie plate ou trapézoïdale ==================== */
SCHEMAS.courroie = {
  p: { mu: .3, th: 180, t: 100, gorge: 0, r: 60 }, sol: -1.9, vise: [0, 0, 0], cam: { az: .3, el: .12, cx: .45, cy: 0, w: 5, h: 3.8 },
  construit(q) {
    const po = new T.Group(), ac = std('#8fa3bd', { metalness: .65, roughness: .36, envMapIntensity: 1 }), so = M.sombre(), gm = std('#30343b', { roughness: .75 }), R = 1.12; q.add(po); const pr = tour([[.2, -.3], [R + .1, -.3], [R + .1, -.23], [R, -.21], [R, .21], [R + .1, .23], [R + .1, .3], [.2, .3]], ac); pr.rotation.x = Math.PI / 2; const cv = tour([[.86, .29], [.86, .305], [.3, .305], [.3, .29]], so); cv.rotation.x = Math.PI / 2; po.add(pr, cv, cyl(.3, .85, ac, 0, 0, 0, 'z')); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; po.add(cyl(.17, .02, std('#d5e0ee', { roughness: .8 }), .58 * Math.cos(a), .58 * Math.sin(a), .31, 'z', 32)); } po.add(box(.1, .22, .02, M.jaune(), 0, .2, .43));
    const co = new T.Mesh(new T.BufferGeometry(), gm), re = new T.Group(), mr = std('#f4f6f9', { roughness: .7 }); q.add(co, re); for (let i = 0; i < 26; i++) re.add(box(.02, .012, .4, mr)); let cle = ''; q.a = 0; q.s = 0;
    return (c, p, k, t, dt) => {
      const r = CALC.corde(p), th = p.th * D, e = .09, b0 = (TAU - th) / 2, Lb = 3.1, pt = [], N = 60;                                             /* brins vers la droite ; enroulement centré à gauche */
      const sens = Math.PI, h1 = sens - th / 2, h2 = sens + th / 2, P = (a, r) => [r * Math.cos(a), r * Math.sin(a)], tg = a => [-Math.sin(a), Math.cos(a)];
      if (cle !== p.th.toFixed(0)) { cle = p.th.toFixed(0); const ex = [], inn = [], u1 = tg(h1), u2 = tg(h2); ex.push([P(h1, R + e)[0] - u1[0] * Lb, P(h1, R + e)[1] - u1[1] * Lb]); inn.push([P(h1, R)[0] - u1[0] * Lb, P(h1, R)[1] - u1[1] * Lb]); for (let i = 0; i <= N; i++) { const a = lerp(h1, h2, i / N); ex.push(P(a, R + e)); inn.push(P(a, R)); } ex.push([P(h2, R + e)[0] + u2[0] * Lb, P(h2, R + e)[1] + u2[1] * Lb]); inn.push([P(h2, R)[0] + u2[0] * Lb, P(h2, R)[1] + u2[1] * Lb]); refait(co, extr([...ex, ...inn.reverse()], -.2, .2, gm).geometry); }
      const w = calme ? 0 : 1.1; q.a += w * dt; po.rotation.z = q.a; q.s = (q.s + w * dt * R) % .36; q.anime = 'boucle'; const Lt = Lb * 2 + th * R; re.children.forEach((m, i) => { const s = i * .36 + q.s; m.visible = s < Lt - .05; if (s < Lb) { const u = tg(h1), o = P(h1, R + e); m.position.set(o[0] - u[0] * (Lb - s), o[1] - u[1] * (Lb - s), 0); m.rotation.z = Math.atan2(u[1], u[0]); } else if (s < Lb + th * R) { const a = h1 + (s - Lb) / R, o = P(a, R + e + .002); m.position.set(o[0], o[1], 0); m.rotation.z = a + Math.PI / 2; } else { const u = tg(h2), o = P(h2, R + e), z = s - Lb - th * R; m.position.set(o[0] + u[0] * z, o[1] + u[1] * z, 0); m.rotation.z = Math.atan2(u[1], u[0]); } });
      const u1 = tg(h1), u2 = tg(h2), o1 = P(h1, R + e / 2), o2 = P(h2, R + e / 2), lT = clamp(.6 + Math.log(r.k) * .22, .6, 1.25), xd = 1.55, z = .22; c.f('t', V(o1[0] - u1[0] * xd, o1[1] - u1[1] * xd, z), V(-u1[0] * .5, -u1[1] * .5), { c: 'encre', k: k.t, t: '\\vec t', v: fr(p.t, 0) + ' N', mil: true, dir: V(0, 1, 0) }); c.f('T', V(o2[0] + u2[0] * xd, o2[1] + u2[1] * xd, z), V(u2[0] * lT, u2[1] * lT), { c: 'P', k: k.T, ep: 1.2, t: '\\vec T', v: fr(r.T, 0) + ' N', mil: true, dir: V(0, -1, 0) });
      c.a('th', 0, 0, .5, -Math.PI / 2 - th / 2, -Math.PI / 2 + th / 2, { c: 'S', k: k.th, t: '\\theta', v: fr(p.th, 0) + '°', z: .45, dir: V(-1, 0, 0) }); for (let i = 0; i < 7; i++) { const a = lerp(h1 + .25, h2 - .25, i / 6), o = P(a, R + e + .04), u = tg(a); c.f('f' + i, V(o[0], o[1], z), V(-u[0] * .26, -u[1] * .26), { c: 'F', k: k.F, ep: .65 }); }
      c.c('C', V(0, 0, .46), Z, .72, -.9, .9, { c: 'Fr', k: k.C, t: 'C', v: fr((r.T - p.t) * p.r / 1000, 1) + ' N·m', pos: .5 });
    };
  }
};
SCHEMAS.gorge = {
  p: { mu: .3, gorge: 38 }, sol: -1.6, vise: [0, 0, 0], cam: { az: .32, el: .22, cx: 0, cy: .02, w: 4.6, h: 3.7 },
  construit(q) {
    const ma = std('#9db0c9', { metalness: .55, roughness: .4, envMapIntensity: .95 }), ha = std('#fff', { map: hachure('#cfe0f7', '#5f86c4', 2.2, 1), roughness: .85, envMapIntensity: .3 }), gm = std('#30343b', { roughness: .75 }), hg = std('#fff', { map: hachure('#4a4f58', '#6d7480', 2.6), roughness: .9, envMapIntensity: .3 }), po = new T.Mesh(new T.BufferGeometry(), ma), fp = coupe([[0, 0], [1, 0], [1, 1]], ha, .503), co = new T.Mesh(new T.BufferGeometry(), gm), fc = coupe([[0, 0], [1, 0], [1, 1]], hg, .505); q.add(po, fp, co, fc); let cle = '';
    return (c, p, k, t, dt) => {
      const g = p.gorge / 2 * D, tg = Math.tan(g), lp = .62, h = 1.05, hb = .82, yb = -.25; /* demi-largeur au fond de la courroie */
      if (cle !== p.gorge.toFixed(1)) { cle = p.gorge.toFixed(1); const f = y => .34 + (y + .85) * tg, P = [[-1.75, -1.5], [1.75, -1.5], [1.75, .62], [f(.62), .62], [f(-.85), -.85], [-f(-.85), -.85], [-f(.62), .62], [-1.75, .62]]; refait(po, extr(P, -1, .5, ma).geometry); recoupe(fp, P); const C = [[-f(-.42) + .004, -.42], [f(-.42) - .004, -.42], [f(.5) - .004, .5], [-f(.5) + .004, .5]]; refait(co, extr(C, -1.35, .503, gm).geometry); recoupe(fc, C); q.f = f; }
      const f = q.f, y = .04, x = f(y), N = clamp(.5 / Math.sin(g) * .42, .45, 1.25), z = .51; c.f('F', V(0, 1.55, z), V(0, -1), { c: 'P', k: k.F, t: '\\vec F', mil: true, pos: .15, dir: V(1, 0, 0) }); for (const s of [1, -1]) { const u = V(-s * Math.cos(g), Math.sin(g)); c.f('n' + s, V(s * x, y, z).addScaledVector(u, -N), u.clone().multiplyScalar(N), { c: 'R', k: k.N, t: s > 0 ? '\\vec N' : '', mil: true, pos: .1, dir: V(s * .2, -1, 0) }); }
      const ys = -.85 - .34 / tg; c.a('g', 0, Math.max(ys, -3.4), .62 - Math.max(ys, -3.4), -g, g, { k: k.g, t: '\\beta', v: fr(p.gorge, 0) + '°', z, dir: V(0, 1, 0), o: .001 });
    };
  }
};

/* ==================== 11. rouler ==================== */
SCHEMAS.rouler = {
  p: { P: 2000, mu: .15, delta: .5, r: 25 }, sol: -.62, vise: [0, 0, 0], cam: { az: .34, el: .16, cx: .25, cy: .55, w: 5.4, h: 3.5 },
  construit(q) {
    const so = M.socle(), ta = SOLS_.tole(); q.add(ta, box(6.84, .46, 2.52, so, 0, -.39, -.3)); q.theme = n => so.color.set(n ? '#40557c' : '#c3d3e8'); const re = new T.Group(), mr = std('#5e6b7b', { roughness: .8 }); for (let i = 0; i < 15; i++) re.add(box(.014, .006, .3, mr, -3.2 + i * .46, .002, .82)); q.add(re);
    const b = arrondi(2.1, .95, 1.25, .05, std('#f0a63a', { roughness: .4 }), .03), g = groupe(b); b.position.y = .475; for (const x of [-.8, .8]) { const a = new T.Mesh(new T.TorusGeometry(.12, .03, 12, 32), M.sombre()); a.position.set(x, 1.03, 0); g.add(a); } q.add(g); const ro = []; for (let i = 0; i < 4; i++) { const r = groupe(cyl(.24, 1.7, M.poli(), 0, 0, 0, 'z', 48)); for (const z of [.86, -.86]) r.add(box(.3, .04, .012, M.sombre(), 0, 0, z), box(.04, .3, .012, M.sombre(), 0, 0, z)); r.traverse(o => { o.castShadow = o.receiveShadow = true; }); q.g.add(r); ro.push(r); } q.s = 0;
    return (c, p, k, t, dt) => {
      const r = CALC.rouler(p), h = k.ro * .48, F = lerp(r.gl, r.ro, k.ro), v = calme ? 0 : lerp(.35, .8, k.ro) * k.bouge; q.s += v * dt; q.anime = k.bouge > .05 ? 'boucle' : false; re.position.x = -(q.s % .46); g.position.y = h; const pas = .86, d = q.s / 2; ro.forEach((m, i) => { m.visible = k.ro > .02; const x = ((i * pas - d) % (4 * pas) + 4 * pas) % (4 * pas) - 1.72 + .3; m.position.set(x, .24 * k.ro, 0); m.scale.setScalar(Math.max(.001, k.ro)); m.rotation.z = -d / .24; m.visible = m.visible && x < 1.35 && x > -1.6; });
      const y = h + .475, l = clamp(F / r.gl * 1.35, .16, 1.5); c.f('F', V(1.06, y, 0), V(l, 0), { c: 'encre', k: k.F, t: '\\vec F', v: fr(F, 0) + ' N', dir: V(.3, 1, 0) }); c.f('P', V(0, y, .64), V(0, -1.05), { c: 'P', k: k.P, t: '\\vec P', v: fr(p.P, 0) + ' N', mil: true, pos: .25, dir: V(-1, 0, 0) }); c.f('Ff', V(-.2, .0, .64), V(-l * .9, 0), { c: 'F', k: k.Ff * (1 - k.ro), t: '\\vec{F_f}', mil: true, dir: V(0, -1, 0) });
    };
  }
};
SCHEMAS.roue = {
  p: { P: 2000, delta: .5, r: 25, C: 0, mua: .7 }, sol: -1.62, vise: [0, -.2, 0], cam: { az: .16, el: .1, cx: .1, cy: -.1, w: 4.8, h: 3.9 },
  construit(q) {
    const so = std('#c3d3e8', { roughness: .95, envMapIntensity: .4 }), te = new T.Mesh(new T.BufferGeometry(), so); q.add(te); q.theme = n => so.color.set(n ? '#40557c' : '#c3d3e8'); const mg = std('#33383f', { roughness: .8 }), pn = new T.Mesh(new T.BufferGeometry(), mg), al = M.poli(), fo = M.sombre(), ro = new T.Group(); q.add(pn, ro); ro.add(cyl(.72, .5, fo, 0, 0, 0, 'z', 64), cyl(.74, .06, al, 0, 0, .27, 'z', 64)); ro.add(cyl(.62, .05, fo, 0, 0, .285, 'z', 64)); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU, b = box(.62, .13, .06, al, .35 * Math.cos(a), .35 * Math.sin(a), .31); b.rotation.z = a; ro.add(b); } ro.add(cyl(.15, .14, al, 0, 0, .32, 'z')); q.a = 0;
    /* déformation du contact, très exagérée : bourrelet devant la roue */
    const R = 1.18, yb = -1.05, N = 160, pr = []; for (let i = 0; i <= N; i++) { const a = i / N * TAU, x = R * Math.cos(a), y = R * Math.sin(a); let yy = y; if (y < yb + .05) { const s = x; yy = Math.max(y, yb - .035 + .06 * Math.max(0, s)); } pr.push([x, yy]); } refait(pn, extr(pr, -.27, .27, mg, [[0, 0, .7]], .02).geometry); const g = []; for (let i = 0; i <= 80; i++) { const x = -3.2 + i * .08; let y = yb - .0; const b = Math.exp(-Math.pow((x - .62) / .2, 2)) * .085; if (Math.abs(x) < .55) y = yb - .037 + .06 * Math.max(0, x); g.push([x, y + b]); } refait(te, extr([[-3.2, -1.62], [3.2, -1.62], ...g.reverse()], -1.1, .6, so).geometry);
    return (c, p, k, t, dt) => {
      const w = calme ? 0 : .7 * k.roule + (k.patine > .5 ? 6 : 0); q.a -= w * dt; ro.rotation.z = q.a; q.anime = w ? 'boucle' : false; const z = .36, dl = .34, A = V(dl, yb + .0, z), o = V(0, 0, z); c.f('P', o, V(0, -1.32), { c: 'P', k: k.P, t: '\\vec P', v: fr(p.P, 0) + ' N', dir: V(-1, -.1, 0) }); c.f('S', A, V(-dl * .98, 1.36).multiplyScalar(1), { c: 'S', k: k.S, ep: .9, t: '\\vec S', dir: V(-1, .35, 0) }); c.f('F', o, V(.75, 0), { c: 'encre', k: k.F, t: '\\vec F', v: fr(CALC.rouler({ ...p, mu: 0 }).ro, 0) + ' N', dir: V(0, 1, 0), mil: true, pos: .9 });
      c.cote('d', [0, yb], [dl, yb], -.24, `δ = ${fr(p.delta, 1)} mm`, { k: k.d, z }); c.l('v', [[0, 0], [0, yb - .1]], { k: k.d, w: .9, tiret: [.06, .05], z }); c.l('v2', [[dl, yb + .1], [dl, yb - .1]], { k: k.d, w: .9, z }); c.pt('o', o, { k: Math.max(k.P, k.F) }); c.c('C', V(0, 0, z), Z, .95, 2.4, .7, { c: 'encre', k: k.C, t: 'C', pos: .5 }); c.f('Fm', V(0, yb, z), V(.95, 0), { c: 'F', k: k.Fm, t: '\\vec{F_f}', dir: V(.2, 1, 0) });
    };
  }
};
SCHEMAS.roulement = {
  p: { F: 1000, d: 20, mu: .0015, n: 500 }, sol: -1.85, vise: [0, 0, 0], cam: { az: .5, el: .16, cx: 0, cy: 0, w: 4.3, h: 4 },
  construit(q) {
    const ac = M.poli(), bi = std('#aebaca', { metalness: .9, roughness: .24, envMapIntensity: .95 }), ca = std('#d79a4a', { metalness: .6, roughness: .4 }), Rb = .27, Rm = 1.08, gor = (r, s) => { const p = []; for (let i = 0; i <= 14; i++) { const a = lerp(-1.05, 1.05, i / 14); p.push([Rm + s * Rb * 1.03 * Math.cos(a), Rb * 1.03 * Math.sin(a)]); } return p; };
    const ex = tour([[1.27, -.4], [1.66, -.4], [1.7, -.36], [1.7, .36], [1.66, .4], [1.27, .4], ...gor(0, 1).reverse(), [1.27, -.4]], ac), inn = tour([[.89, .4], [.56, .4], [.52, .36], [.52, -.36], [.56, -.4], [.89, -.4], ...gor(0, -1), [.89, .4]], ac); ex.rotation.x = inn.rotation.x = Math.PI / 2; const ri = groupe(inn), ar = cyl(.52, 2.4, M.sombre(), 0, 0, -.2, 'z', 64), cg = new T.Group(); ri.add(ar, box(.12, .3, .05, M.jaune(), 0, .3, 1.0)); q.add(ex, ri, cg); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, b = new T.Mesh(new T.SphereGeometry(Rb, 40, 28), bi); b.position.set(Rm * Math.cos(a), Rm * Math.sin(a), 0); cg.add(b); const a2 = a + TAU / 18, k = box(.05, .3, .5, ca, Rm * Math.cos(a2), Rm * Math.sin(a2), 0); k.rotation.z = a2; cg.add(k); } for (const z of [.27, -.27]) { const t = new T.Mesh(new T.TorusGeometry(Rm, .035, 10, 90), ca); t.position.z = z; cg.add(t); } cg.traverse(o => { o.castShadow = o.receiveShadow = true; }); q.a = 0;
    const pd = arrondi(1.6, .22, 1.2, .03, M.fonte()); pd.position.set(0, -1.76, 0); q.add(pd);
    return (c, p, k, t, dt) => { const w = calme ? 0 : clamp(.35 + p.n / 420, .4, 4); q.a += w * dt; ri.rotation.z = q.a; cg.rotation.z = q.a * .4; q.anime = 'boucle'; const r = CALC.roulement(p); c.f('F', V(0, .0, .48), V(0, -1.35), { c: 'P', k: k.F, t: '\\vec F', v: fr(p.F, 0) + ' N', dir: V(1, .4, 0) }); c.c('Cf', V(0, 0, .5), Z, 1.5, 2.5, 1.2, { c: 'F', k: k.Cf, t: 'C_f', v: fr(r.C, 3) + ' N·m', pos: .4 }); };
  }
};

/* ==================== 12. lubrifier ==================== */
SCHEMAS.film = {
  p: { u: .1 }, sol: -1, vise: [0, 0, 0], cam: { az: .42, el: .2, cx: 0, cy: .22, w: 4.9, h: 3.1 },
  construit(q) {
    const N = 220, L = 6.4, f = (g, A) => { let s = g; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, a = Array.from({ length: 6 }, (_, i) => [A * (.5 + r()) / (i + 1.3), r() * 7, 1.6 + i * 1.9 + r()]); return x => a.reduce((z, [m, h, w]) => z + m * Math.sin(w * x + h), 0); }, fb = f(17, .12), fh = f(41, .11), per = 6.4;
    const mb = std('#8fa6c4', { metalness: .55, roughness: .42, envMapIntensity: .95 }), mh = std('#e2a24b', { metalness: .55, roughness: .4, envMapIntensity: .95 }), mo = std('#ffd23c', { roughness: .15, transparent: true, opacity: .62, depthWrite: false }), bas = new T.Mesh(new T.BufferGeometry(), mb), hau = new T.Mesh(new T.BufferGeometry(), mh), hui = new T.Mesh(new T.BufferGeometry(), mo); q.add(bas); q.g.add(hau, hui); hau.castShadow = hau.receiveShadow = true; const xs = Array.from({ length: N + 1 }, (_, i) => -L / 2 + L * i / N), yb = xs.map(fb); refait(bas, extr([[-L / 2, -1], [L / 2, -1], ...xs.map((x, i) => [x, yb[i]]).reverse()], -1, .6, mb).geometry); q.s = 0;
    const bu = []; for (let i = 0; i < 26; i++) { const b = new T.Mesh(new T.SphereGeometry(.035, 12, 8), std('#fff1b0', { roughness: .3, transparent: true, opacity: .9 })); q.g.add(b); bu.push([b, Math.random() * L, Math.random(), Math.random()]); }
    return (c, p, k, t, dt) => {
      const r = CALC.film(p), v = calme ? 0 : p.u * 2.2; q.s += v * dt; q.anime = v > .02 ? 'boucle' : false; const yh = xs.map(x => fh(x - q.s)); const ec = xs.map((x, i) => yb[i] - yh[i]), of = ec.slice().sort((a, b) => a - b)[Math.floor(N * lerp(.86, 1, clamp((p.u - .08) / .42, 0, 1)))] + Math.max(0, p.u - .46) * .95; hau.geometry.dispose(); const sh = xs.map((x, i) => [x, Math.max(yb[i] + .001, yh[i] + of)]); hau.geometry = extr([...sh, [L / 2, 1.05], [-L / 2, 1.05]], -1, .6, mh).geometry;
      hui.geometry.dispose(); hui.visible = k.huile > .02; if (hui.visible) hui.geometry = extr([...xs.map((x, i) => [x, yb[i] - .003]), ...sh.slice().reverse().map(([x, y]) => [x, y + .003])], -.99, .59, mo).geometry; mo.opacity = .62 * k.huile;
      let n = 0, der = -9; for (let i = 6; i < N - 5 && n < 9; i++) if (yh[i] + of < yb[i] + .012 && xs[i] - der > .3 && Math.abs(xs[i]) < 2.7) { der = xs[i]; c.pt('c' + n, V(xs[i], yb[i], .62), { c: 'R', k: k.contacts, r: 2.2 }); n++; }
      for (const [b, x0, h, z] of bu) { const x = ((x0 + q.s * lerp(.2, .8, h)) % L + L) % L - L / 2, i = clamp(Math.round((x + L / 2) / L * N), 0, N), g = sh[i][1] - yb[i]; b.visible = k.huile > .5 && g > .12; b.position.set(x, yb[i] + g * lerp(.2, .8, h), lerp(-.8, .5, z)); }
      c.f('v', V(-1.0, .66, .62), V(clamp(.25 + p.u * 1.25, .3, 1.5), 0), { c: 'encre', k: k.v * (p.u > .01), t: '\\vec v', dir: V(1, 0, 0) }); c.f('F', V(.75, 1.72, -.2), V(0, -.64), { c: 'P', k: k.F, t: '\\vec F', mil: true, dir: V(1, 0, 0) });
    };
  }
};
}
