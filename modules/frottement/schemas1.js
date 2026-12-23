/* schemas1.js — bloc tiré (adhérence et cône), plan incliné, guidage qui coince */
if (window.THREE) {
const T = window.THREE, { D, TAU, clamp, lerp, ease, calme, V, std, M, cap, box, cyl, arrondi, extr, tour, tube, groupe, bois, tex, alea, hachure, Cone } = OUTILS;

/* ---------- dalles de 6,9 m sur 2,6 m, dessus à y = 0 ---------- */
const X0 = -3.45, X1 = 3.45, Z0 = -1.6, Z1 = 1, EP = .16;
const dalle = (m, r = .07) => { const s = new T.Shape(), a = Z0, b = Z1; s.moveTo(a, -EP); s.lineTo(b, -EP); s.lineTo(b, -r); s.quadraticCurveTo(b, 0, b - r, 0); s.lineTo(a + r, 0); s.quadraticCurveTo(a, 0, a, -r); s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: X1 - X0, bevelEnabled: false, curveSegments: 8 }); g.rotateY(-Math.PI / 2); g.translate(X1, 0, 0); return new T.Mesh(g, m); };
const route = () => tex(256, 256, (x, w, h) => { x.fillStyle = '#5b616b'; x.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const v = 60 + alea() * 90 | 0; x.fillStyle = `rgba(${v},${v + 3},${v + 8},.55)`; x.fillRect(alea() * w, alea() * h, 1.6, 1.6); } });
const SOLS = {
  neige() { const g = groupe(dalle(std('#f5f8fd', { roughness: .92, envMapIntensity: .3 }))), t = std('#b4cbea', { roughness: .8 }); for (const z of [-.15, .15]) g.add(box(X1 - X0 - .02, .004, .13, t, 0, .001, z)); return g; },
  planches() { const g = new T.Group(), n = 6, w = (Z1 - Z0) / n; for (let i = 0; i < n; i++) g.add(box(X1 - X0, EP, w - .018, std('#fff', { map: bois(['#d3a469', '#c99757', '#d8ac74', '#c49152', '#d0a064', '#c89656'][i], '#8c5c28'), roughness: .8 }), 0, -EP / 2, Z0 + w * (i + .5))); return g; },
  tole() { const g = groupe(dalle(std('#c4cdd7', { metalness: .7, roughness: .38, envMapIntensity: 1.1 }), .03)), b = M.sombre(); for (const x of [-2.4, -1.2, 1.2, 2.4]) for (const z of [Z0 + .22, Z1 - .2]) g.add(cyl(.06, .04, b, x, .02, z, 'y', 6)); return g; },
  route() { const d = dalle(std('#fff', { map: route(), roughness: .95, envMapIntensity: .4 }), .03), p = d.geometry.attributes.position, u = d.geometry.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / 1.4, p.getZ(i) / 1.4 + p.getY(i)); const g = groupe(d), b = std('#f4f6f8', { roughness: .8 }); g.add(box(X1 - X0 - .02, .004, .09, b, 0, .001, Z1 - .22)); for (let i = 0; i < 5; i++) g.add(box(.75, .004, .09, b, -2.75 + i * 1.38, .001, -.95)); return g; }
};

/* ---------- objets posés (origine : point de contact) ---------- */
const OBJ = {
  ski() {
    const g = new T.Group(), comb = std('#33466b', { roughness: .6 }), somb = std('#1f2c47', { roughness: .5 }), jaune = M.jaune(), blanc = M.blanc(), verre = std('#1a2338', { roughness: .12, metalness: .4, envMapIntensity: 1.4 });
    const s = new T.Shape(); s.moveTo(-1.08, 0); s.lineTo(.98, 0); s.quadraticCurveTo(1.2, .004, 1.36, .15); s.lineTo(1.345, .172); s.quadraticCurveTo(1.19, .032, .98, .026); s.lineTo(-1.08, .026); s.closePath();
    const sk = new T.ExtrudeGeometry(s, { depth: .105, bevelEnabled: false, curveSegments: 16 }); sk.translate(0, 0, -.0525);
    for (const z of [-.15, .15]) {
      const k = new T.Mesh(sk, jaune); k.position.z = z; g.add(k, cap([-.16, .085, z], [.1, .075, z], .062, somb), cap([-.07, .13, z], [.23, .47, z], .06, comb), cap([.23, .47, z], [-.27, .6, z * .75], .085, comb),
        cap([.27, .85, z * 1.15], [-.03, .75, z * 1.45], .048, comb), cap([-.03, .75, z * 1.45], [-.3, .66, z * 1.2], .042, comb), cap([-.33, .65, z * 1.2], [-.39, .635, z * 1.2], .048, jaune));
    }
    const t = new T.Mesh(new T.SphereGeometry(.128, 32, 24), blanc), v = new T.Mesh(new T.SphereGeometry(.134, 32, 10, Math.PI - 1.15, 2.3, 1.2, .52), verre); t.position.set(.49, .95, 0); v.position.copy(t.position);
    g.add(cap([-.25, .63, 0], [.27, .84, 0], .135, comb, 1.35), t, v); return g;
  },
  caisse() {
    const g = new T.Group(), pl = std('#fff', { map: bois('#dcae72', '#8a5a26'), roughness: .75 }), cd = std('#fff', { map: bois('#c58e4d', '#7a4c1d'), roughness: .75 }), S = .9, e = .1, k = S / 2 - e / 2;
    for (let i = 0; i < 5; i++) g.add(box(S - .06, (S - .1) / 5 - .012, S - .06, pl, 0, .05 + (S - .1) / 5 * (i + .5), 0));
    for (const x of [-k, k]) for (const z of [-k, k]) g.add(box(e, S, e, cd, x, S / 2, z));
    for (const y of [e / 2, S - e / 2]) for (const z of [-k, k]) g.add(box(S - 2 * e, e, e, cd, 0, y, z), box(e, e, S - 2 * e, cd, z, y, 0));
    for (const z of [-k - .012, k + .012]) { const b = box((S - 2 * e) * 1.36, e * .9, .05, cd, 0, S / 2, z); b.rotation.z = -Math.PI / 4; g.add(b); } return g;
  },
  bloc() { const b = arrondi(1.15, .56, .8, .05, M.acier(), .03), s = M.sombre(), a = new T.Mesh(new T.TorusGeometry(.115, .03, 14, 40), s); b.position.y = .28; a.position.y = .72; return groupe(b, cyl(.1, .07, s, 0, .59, 0, 'y', 28, .085), a); },
  pneu() {
    const w = new T.Group(), gom = M.gomme(), al = M.poli(), fo = M.sombre(); w.add(tour([[.27, -.14], [.33, -.16], [.4, -.15], [.445, -.12], [.45, -.06], [.45, .06], [.445, .12], [.4, .15], [.33, .16], [.27, .14], [.27, -.14]], gom));
    for (let i = 0; i < 44; i++) for (const z of [-.075, .075]) { const a = (i + (z > 0 ? .5 : 0)) / 44 * TAU, b = box(.03, .1, .04, gom, .452 * Math.cos(a), z, .452 * Math.sin(a)); b.rotation.y = -a; w.add(b); }
    w.add(cyl(.27, .03, fo, 0, .03, 0)); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU, r = box(.23, .045, .075, al, .14 * Math.cos(a), .085, .14 * Math.sin(a)); r.rotation.y = -a; w.add(r); }
    const an = new T.Mesh(new T.TorusGeometry(.265, .02, 10, 56), al); an.rotation.x = Math.PI / 2; an.position.y = .105; w.add(an, cyl(.075, .1, al, 0, .09, 0, 'y', 28, .065)); w.rotation.x = Math.PI / 2; w.position.y = .47; return groupe(w);
  }
};
window.OBJETS = { ski: { nom: 'Skieur sur neige', sol: 'neige', mu: .04, m: 70 }, caisse: { nom: 'Caisse sur planches', sol: 'planches', mu: .4, m: 50 }, bloc: { nom: 'Bloc d’acier sur tôle', sol: 'tole', mu: .15, m: 100 }, pneu: { nom: 'Roue bloquée sur route', sol: 'route', mu: .8, m: 20 } };
const LP = 1.9;                                                                /* longueur dessinée du poids */
/* balayage : S fait le tour et engendre le cône */
const balai = { lance(q, d = .9) { if (calme) return; q.bal = -d; q.part = 0; q.anime = true; }, pas(q, dt) { if (q.bal === undefined) { q.th = 0; q.part = 1; return; } q.bal += dt; const u = clamp(q.bal / 2.6, 0, 1); q.part = ease(u); q.th = q.part * TAU; if (u >= 1) { q.bal = undefined; q.th = 0; q.part = 1; q.anime = !!q.course; } } };

/* ==================== 1. bloc tiré ==================== */
SCHEMAS.bloc = {
  p: { m: 40, F: 120, ms: .5, md: .3, sur: 0, chant: 0 }, sol: -.62, cam: { az: .42, el: .2, cx: .35, cy: .35, w: 5.4, h: 3.6 },
  construit(q) {
    const table = SOLS.planches(), so = M.socle(); q.add(table, box(X1 - X0 - .06, .46, Z1 - Z0 - .08, so, 0, -.39, (Z0 + Z1) / 2)); q.theme = n => so.color.set(n ? '#40557c' : '#c3d3e8');
    const reg = new T.Group(), rm = std('#7a4f22', { roughness: .9 }); for (let i = 0; i < 15; i++) reg.add(box(.014, .006, i % 2 ? .22 : .4, rm, X0 + .25 + i * .46, .002, Z1 - (i % 2 ? .13 : .22))); q.add(reg);
    const b = new T.Group(), cu = arrondi(1.5, .62, 1.05, .05, std('#fff', { map: bois('#c98f4e', '#6d4116'), roughness: .7 }), .025); cu.material.map.repeat.set(.7, 1.6); b.add(cu); q.add(b);
    const po = new T.Group(), fo = M.fonte(), an = new T.Mesh(new T.TorusGeometry(.09, .024, 12, 32), fo); an.position.y = .5; po.add(tour([[0, 0], [.36, 0], [.38, .03], [.38, .3], [.35, .34], [.12, .36], [.1, .42], [0, .42]], fo), an); po.scale.setScalar(.001); q.add(po);
    const cr = M.sombre(), co = M.corde(), dy = new T.Group(); const cor = cyl(.018, 1, co, 0, 0, 0, 'x', 10); dy.add(cor); const c1 = cyl(.085, .62, std('#ffc21a', { roughness: .4 }), 0, 0, 0, 'x', 32), c2 = cyl(.062, .5, M.poli(), 0, 0, 0, 'x', 32), gr = new T.Group(); for (let i = 0; i < 6; i++) gr.add(cyl(.0635, .008, std('#17233d'), i * .08, 0, 0, 'x', 32)); const an2 = new T.Mesh(new T.TorusGeometry(.085, .02, 12, 32), cr); dy.add(c1, c2, gr, an2); q.add(dy); const cro = new T.Mesh(new T.TorusGeometry(.06, .018, 10, 28), cr); q.add(cro);
    const cone = new Cone(); q.g.add(cone.o); q.s = 0; q.v = 0;
    /* loupe : deux profils rugueux qui ne se touchent que par endroits */
    const N = 120, pr = (g, f) => { graineL = g; const a = Array.from({ length: 5 }, (_, i) => [(.7 + rnd()) * f / (i + 1.4), rnd() * 7, 2 + i * 2.6 + rnd()]); return x => a.reduce((s, [m, h, w]) => s + m * Math.sin(w * x * .021 + h), 0); }; let graineL = 1; const rnd = () => (graineL = (graineL * 16807) % 2147483647) / 2147483647; const bas = pr(11, 13), haut = pr(29, 13);
    const loupe = `<svg viewBox="0 0 200 200" aria-hidden="true"><defs><clipPath id="lpc"><circle cx="100" cy="100" r="94"/></clipPath></defs><circle cx="100" cy="100" r="96" class="lf"/><g clip-path="url(#lpc)"><path class="lb"/><path class="lh"/><g class="lp"></g></g><circle cx="100" cy="100" r="95" class="lc"/></svg>`;
    let el = null; const dessineLoupe = dec => { const e = q.lab && q.lab.e; if (!e) return; if (el !== e.firstChild) { el = e.firstChild; if (!el) return; } const h = [], b2 = [], ec = []; for (let i = 0; i <= N; i++) { const x = i / N * 200, yb = bas(x + dec), yh = haut(x); b2.push(yb); h.push(yh); ec.push(yb - yh); } const of = ec.slice().sort((a, b) => a - b)[Math.floor(N * .9)]; let pb = 'M0 200', ph = 'M0 0', pts = '', der = -99; for (let i = 0; i <= N; i++) { const x = i / N * 200, yb = 104 - b2[i], yh = 104 - h[i] - of; pb += `L${x.toFixed(1)} ${yb.toFixed(1)}`; ph += `L${x.toFixed(1)} ${Math.min(yh, yb).toFixed(1)}`; if (yh > yb - 1.1 && x - der > 9) { pts += `<circle cx="${x.toFixed(1)}" cy="${yb.toFixed(1)}" r="6.5"/>`; der = x; } } el.querySelector('.lb').setAttribute('d', pb + 'L200 200Z'); el.querySelector('.lh').setAttribute('d', ph + 'L200 0Z'); el.querySelector('.lp').innerHTML = pts; };
    q.balai = d => balai.lance(q, d);
    return (c, p, k, t, dt) => {
      const r = CALC.bloc(p), px = c.px, ch = p.chant * Math.PI / 2, hy = .31 * Math.abs(Math.cos(ch)) + .525 * Math.abs(Math.sin(ch)); balai.pas(q, dt);
      const vb = r.gl ? .35 + Math.min(1.5, (p.F - r.dyn) / r.P * 5) : 0; q.v += (vb - q.v) * Math.min(1, dt * 5); if (q.v < .004 && !r.gl) q.v = 0; q.s += q.v * dt; q.anime = q.v > 0 || q.bal !== undefined; reg.position.x = -(q.s % .92);
      const tr = r.gl && !calme ? Math.sin(t * 60) * .003 : 0; b.position.set(tr, hy, 0); b.rotation.x = ch; po.position.set(tr, hy * 2, 0); po.scale.setScalar(Math.max(.001, p.sur));
      const F = p.F / 40, y = hy, ex = clamp(p.F / 420, 0, 1) * .3, xc = .78; cro.position.set(xc + tr, y, 0); const kd = k.dyn; dy.visible = cro.visible = kd > .02 || k.Ft > .02; cor.scale.x = .34; cor.position.set(xc + .06 + .17, y, 0); c2.position.set(xc + .4 + .22 + ex, y, 0); gr.position.set(xc + .74 + ex - .22, y, 0); c1.position.set(xc + .4 + .31, y, 0); an2.position.set(xc + .4 + .47 + .22 + ex + .02, y, 0); an2.rotation.x = Math.PI / 2;
      /* vecteurs : appliqués au centre du contact */
      const o = V(0, 0, 0), ech = LP * .82 / (p.m * 10), gr2 = 1 / (1 + p.sur * .55), L = r.R * ech * gr2, lf = r.Ff * ech * gr2, lm = r.max * ech * gr2, ct = Math.cos(q.th), sn = Math.sin(q.th), bl = q.bal !== undefined, vF = V(-(bl ? lm : lf) * ct, 0, (bl ? lm : lf) * sn), u = c.li;
      c.z('aire', [[-.72, 0], [.72, 0], [.72, 0], [-.72, 0]], { k: 0 });
      c.f('P', o, V(0, -L), { c: 'P', k: k.P, t: '\\vec P', v: fr(r.P, 0) + ' N' }); c.f('R', o, V(0, L), { c: 'R', k: k.R, t: '\\vec R', v: fr(r.R, 0) + ' N', dir: k.FR > .5 ? V(1, .35, 0) : null });
      c.f('Ft', V(xc + 1.2 + ex, y), V(Math.max(.02, p.F * ech * gr2), 0), { c: 'encre', k: k.Ft * (p.F > 1), t: '\\vec F', v: fr(p.F, 0) + ' N' });
      const oF = o.clone().lerp(V(0, L), k.FR); c.f('F', oF, vF, { c: 'F', k: k.F * (r.Ff > .5 || bl ? 1 : 0), t: '\\vec{F_f}', v: bl ? '' : fr(r.Ff, 0) + ' N', mil: k.FR > .5 && !bl, dir: k.FR > .5 && !bl ? V(0, 1, 0) : null });
      c.f('S', o, V(0, L).add(vF), { c: 'S', k: k.S, ep: .85, t: '\\vec S', dir: k.FR > .5 && !bl ? V(-1, 0, 0) : null }); cone.set(o, 0, lm, L, c.ep * .42, q.part, k.cone);
      const inc = Math.atan2(bl ? lm : lf, L), ph = Math.atan2(lm, L); c.a('phi', 0, 0, .95, -ph, 0, { c: 'S', k: k.phi * (bl ? 0 : 1), t: '\\varphi', o: .2 }); c.a('inc', 0, 0, .55, -inc, 0, { c: 'encre', k: k.inc * (bl ? 0 : 1), t: '\\theta', min: .1 });
      c.pt('o', o, { k: Math.min(1, k.P + k.R + k.S) });
      if (k.loupe > .02) { c.txt('loupe', V(-1.55, .95, 0), loupe, { k: k.loupe, cl: 'loupe', fixe: true }); q.lab = c.M.lab.loupe; dessineLoupe(q.s * 46); c.l('lpl', [[-.42, .02], [-1.05, .5]], { k: k.loupe, w: 1, c: 'encre', z: .53 }); c.pt('lpp', V(-.42, .02, .53), { k: k.loupe, r: 1.2 }); }
    };
  }
};

SCHEMAS.bloc.agit = q => q.balai(.2);

/* ==================== 1 bis. glisser ou basculer ==================== */
SCHEMAS.bascule = {
  p: { h: 1500, b: 600, mu: .4, m: 80 }, sol: -.62, vise: [0, 1, 0], cam: { az: .34, el: .12, cx: -.3, cy: 1.02, w: 4.9, h: 4.5 },
  construit(q) {
    const U = 1 / 650, H = 1800 * U, PR = .72, so = M.socle(); q.add(dalle(std('#d3dae3', { roughness: .95, envMapIntensity: .35 }), .03), box(X1 - X0 - .06, .46, Z1 - Z0 - .08, so, 0, -.39, (Z0 + Z1) / 2), box(X1 - X0 - .02, .004, .08, M.jaune(), 0, .001, Z1 - .22)); q.theme = n => so.color.set(n ? '#40557c' : '#c3d3e8');
    const jo = [], jm = std('#a9b4c2', { roughness: .95, envMapIntensity: .3 }); for (let i = 0; i < 8; i++) { const j = box(.024, .004, Z1 - Z0 - .1, jm, 0, .0006, (Z0 + Z1) / 2); jo.push(j); q.add(j); }
    const piv = new T.Group(), arm = new T.Group(), bl = std('#8b98a8', { roughness: .45, envMapIntensity: .7 }), pt = std('#b3bfcd', { roughness: .42, envMapIntensity: .7 }), fo = M.fonte(), po = M.sombre(), co = arrondi(1, H - .1, PR, .03, bl, .015); co.position.y = H / 2 + .05; piv.add(arm); arm.add(co, box(.95, .1, PR - .08, fo, 0, .05, 0));
    for (const s of [-1, 1]) { arm.add(box(.45, H - .32, .014, pt, s * .235, H / 2 + .06, PR / 2 + .007), cap([s * .06, H / 2 - .13, PR / 2 + .045], [s * .06, H / 2 + .13, PR / 2 + .045], .018, po)); for (let i = 0; i < 3; i++) arm.add(box(.22, .02, .008, fo, s * .235, H - .3 - i * .065, PR / 2 + .016)); }
    q.add(piv); q.s = q.v = q.t = q.th = 0;
    return (c, p, k, t, dt) => {
      const r = CALC.bascule(p), w = p.b * U, y = p.h * U, yl = r.lim * U, ba = r.etat === 'bascule', gl = r.etat === 'glisse', va = k.anim > .5;
      /* elle bascule en boucle ; si elle glisse, c'est le sol qui défile */
      if (q.et !== r.etat) { q.et = r.etat; q.t = 0; } q.v += ((gl && va && !calme ? .6 : 0) - q.v) * Math.min(1, dt * 4); if (q.v < .003) q.v = 0; q.s += q.v * dt;
      let vt = 0; if (ba && va) { q.t += dt; const u = q.t % 3; vt = calme ? .5 : u < .3 ? 0 : u < 1.4 ? Math.pow((u - .3) / 1.1, 2) : u < 2 ? 1 : 1 - ease(Math.min(1, (u - 2) / .7)); } q.th += (vt * 11 * D - q.th) * Math.min(1, dt * 14); const th = q.th;
      q.anime = va && !calme && r.etat !== 'limite' ? 'boucle' : q.v > 0 || Math.abs(th - vt * 11 * D) > .002;
      jo.forEach((j, i) => { const x = ((i * .9 - q.s) % 7.2 + 7.2) % 7.2 - 3.6; j.position.x = x; j.visible = Math.abs(x) < 3.4; });
      const xt = w / 2, ro = (a, b) => V(xt + (a - xt) * Math.cos(th) + b * Math.sin(th), (xt - a) * Math.sin(th) + b * Math.cos(th)); piv.position.x = xt; piv.rotation.z = -th; arm.position.x = -xt; arm.scale.x = w;
      const g = ro(0, H / 2), f = ro(-xt, y), lP = .98, lF = clamp(r.F / r.P * 1.7, .3, 1), xr = ba ? xt : Math.min(xt, r.x * U), z0 = -xt - 1.12, z1 = -xt - .03, yh = Math.min(yl, H), kz = k.zones;
      c.z('zg', [[z0, 0], [z1, 0], [z1, yh], [z0, yh]], { c: 'F', k: kz, o: .17 }); c.z('zb', [[z0, yh], [z1, yh], [z1, H], [z0, H]], { c: 'Fr', k: kz * (yl < H - .02), o: .17 });
      c.l('lim', [[z0, yl], [xt + .3, yl]], { c: 'Fr', k: kz * (yl < H + .05), w: 1.2, tiret: [.07, .05] }); c.txt('zt1', V((z0 + z1) / 2, (yl + H) / 2 + .1), 'bascule', { k: kz * (yl < H - .5 && c.M.H > 240 ? 1 : 0), cl: 'gris' }); c.txt('zt2', V((z0 + z1) / 2, yh / 2 - .1), 'glisse', { k: kz * (yh > .5 && c.M.H > 240 ? 1 : 0), cl: 'gris' }); c.txt('limt', V(xt + .3, yl), `limite ${fr(r.lim, 0)} mm`, { k: kz * (yl < H + .05 ? 1 : 0), cl: 'Fr', dir: V(1, 0, 0) });
      c.f('F', f.clone().add(V(-lF, 0)), V(lF, 0), { c: 'encre', k: k.F, ep: 1.15, t: '\\vec F', v: fr(r.F, 0) + ' N', mil: true, pos: .25, dir: V(0, 1, 0) }); c.f('P', g, V(0, -lP), { c: 'P', k: k.P, t: '\\vec P', v: fr(r.P, 0) + ' N', mil: true, pos: .8, dir: V(1, 0, 0) });
      c.f('R', V(xr, -lP), V(0, lP), { c: 'R', k: k.R, t: '\\vec R', v: fr(r.P, 0) + ' N', mil: true, pos: .25, dir: V(1, 0, 0) }); c.f('Ff', V(xr, 0), V(-lF, 0), { c: 'F', k: k.Ff, t: '\\vec{F_f}', mil: true, pos: .8, dir: V(0, -1, 0) });
      c.pt('o', g, { k: k.P }); c.pt('A', V(xt, 0), { c: 'Fr', k: k.piv * (gl ? 0 : 1), r: 2.3 });
      c.cote('ch', [z0, 0], [z0, y], .2, `h = ${fr(p.h, 0)}`, { k: k.cotes }); c.cote('cb', [-xt, H], [xt, H], .17, `b = ${fr(p.b, 0)}`, { k: k.cotes * clamp(1 - Math.abs(th) / .03, 0, 1) });
    };
  }
};

/* ==================== 2. plan incliné ==================== */
SCHEMAS.pente = {
  p: { a: 35, mu: .04, m: 70, g: 10, obj: 'ski', mode: 'libre' }, sol: -3, amb: 'neige', vise: [0, -.2, 0], cam: { az: 0, el: .09, cx: 0, cy: 0, w: 4.6, h: 4.5 },
  construit(q) {
    const so = M.socle(), corps = new T.Mesh(new T.BufferGeometry(), so), pente = new T.Group(), mob = new T.Group(), surf = {}, objs = {}; corps.receiveShadow = true; const plat = new T.Mesh(new T.BoxGeometry(5, .34, Z1 - Z0 - .02), std('#f5f8fd', { roughness: .92, envMapIntensity: .3 })); plat.receiveShadow = true; q.g.add(plat); q.g.add(corps, pente); pente.add(mob); q.theme = n => so.color.set(n ? '#40557c' : '#c3d3e8');
    const foret = new T.Group(), v = std('#4f8f7c', { roughness: .9 }), n = std('#ffffff', { roughness: .95, envMapIntensity: .3 }), tr = std('#80604a', { roughness: .9 }); q.g.add(foret);
    const sap = [[-2.72, -1.12, 1.5], [-2.02, -1.3, .95], [2.62, -1.15, 1.25], [3.05, -.75, .85], [-3.05, .62, .8]].map(([x, z, h]) => { const g = new T.Group(); g.add(cyl(.06, .3, tr, 0, .1, 0, 'y', 10, .05)); [[.36, .5, .38], [.29, .46, .64], [.2, .42, .9]].forEach(([r, H, y]) => { const c = new T.Mesh(new T.ConeGeometry(r, H, 9), v), k = new T.Mesh(new T.ConeGeometry(r * .72, H * .62, 9), n); c.position.y = y; k.position.y = y + H * .2 + .012; g.add(c, k); }); g.scale.setScalar(h / 1.1); g.userData = { x, z }; g.traverse(s => { s.castShadow = s.receiveShadow = true; }); foret.add(g); return g; });
    const cone = new Cone(); q.g.add(cone.o); let cle = null, op0 = 1, pd = [0, 0], pa = [0, 0]; q.x = 0; q.balai = d => balai.lance(q, d);
    const pose = nom => { const s = OBJETS[nom].sol; if (!surf[s]) { const g = surf[s] = SOLS[s](); g.traverse(o => { o.receiveShadow = true; }); pente.add(g); } if (!objs[nom]) { const g = objs[nom] = OBJ[nom](); g.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.material.transparent = true; } }); mob.add(g); } for (const x in surf) surf[x].visible = x === s; for (const x in objs) objs[x].visible = x === nom; foret.visible = s === 'neige'; plat.material.color.set(s === 'neige' ? '#f5f8fd' : so.color); q.obj = nom; q.o3 = objs[nom]; op0 = -1; };
    return (c, p, k, t, dt) => {
      if (q.obj !== p.obj) { pose(p.obj); c.M.host.dataset.amb = OBJETS[p.obj].sol === 'neige' ? 'neige' : 'atelier'; } balai.pas(q, dt);
      const r = CALC.pente(p), a = r.a, d = V(Math.cos(a), -Math.sin(a)), nn = V(Math.sin(a), Math.cos(a)), co = q.course;
      /* mouvement réel : 1 s à l'écran = 1 s */
      if (co) { co.t += dt; q.anime = true; const T1 = .45; if (co.fixe) { q.x = Math.sin(co.t * 46) * .012 * Math.max(0, 1 - co.t / .7); if (co.t > .7) SCHEMAS.pente.arrete(q); } else if (co.t < T1) q.x = lerp(co.de, co.x, ease(co.t / T1)); else if (!co.stop) { let s = co.t - T1; q.x = co.x + (co.uni ? co.v * s : co.a * s * s / 2); const fin = co.uni && co.v < 0 ? q.x <= co.bout : q.x >= co.bout; if (fin) { q.x = co.bout; co.stop = co.t; s = co.uni ? s : Math.sqrt(2 * (co.bout - co.x) / co.a); co.tf = s; } if (co.cb) co.cb({ t: s, v: co.uni ? Math.abs(co.v) : co.a * s, uni: co.uni }); } else if (co.t - co.stop > 1.6) SCHEMAS.pente.arrete(q); }
      else if (q.x) { q.x *= Math.exp(-dt * 7); if (Math.abs(q.x) < .003) q.x = 0; q.anime = q.x !== 0 || q.bal !== undefined; } else q.anime = q.bal !== undefined;
      pente.rotation.z = -a; mob.position.x = q.x; c.M.sx = q.x * d.x * .85; c.M.sy = q.x * d.y * .85; const ec = p.obj === 'caisse' ? clamp(Math.cbrt(p.m / 50), .72, 1.32) : p.obj === 'bloc' ? clamp(Math.cbrt(p.m / 100), .72, 1.25) : 1; q.o3.scale.setScalar(ec);
      const op = 1 - k.fant * .72; if (Math.abs(op - op0) > .004) { op0 = op; q.o3.traverse(o => { if (o.isMesh) { o.material.opacity = op; o.castShadow = op > .5; } }); }
      if (cle !== a) {
        cle = a; const e2 = EP * .5, A = [X0 * d.x - nn.x * e2, X0 * d.y - nn.y * e2], B = [X1 * d.x - nn.x * e2, X1 * d.y - nn.y * e2], yb = B[1] - .3, C = [B[0], yb], E = [A[0], yb], P = [], z0 = Z0 + .035, z1 = Z1 - .035, Q = (u, w, x, y) => P.push(...u, ...w, ...x, ...u, ...x, ...y), p3 = (s, z) => [s[0], s[1], z];
        Q(p3(E, z1), p3(C, z1), p3(B, z1), p3(A, z1)); Q(p3(C, z0), p3(E, z0), p3(A, z0), p3(B, z0)); Q(p3(E, z0), p3(E, z1), p3(A, z1), p3(A, z0)); Q(p3(C, z1), p3(C, z0), p3(B, z0), p3(B, z1)); Q(p3(A, z1), p3(B, z1), p3(B, z0), p3(A, z0));
        const g = corps.geometry; g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); g.computeBoundingSphere(); c.M.plan.position.y = yb; for (const s of sap) s.position.set(s.userData.x * d.x, s.userData.x * d.y, s.userData.z); pd = [X1 * d.x, X1 * d.y]; { const lim = 35 * D, x = a < lim ? lerp(1.85, X1 * Math.cos(lim), a / lim) : pd[0]; pa = [x, -x * Math.tan(a)]; } plat.position.set(pd[0] + 2.5 - .02 - EP * Math.sin(a) * .5, pd[1] - .17, (Z0 + Z1) / 2); plat.visible = p.a > .5;
      }
      /* angle φ dessiné : agrandi s'il est trop petit pour être vu, sans jamais inverser la comparaison avec α */
      let ph = r.phi; const pt = 13 * D; if (p.mu > 0 && ph < pt) { if (r.etat === 'glisse') ph = Math.max(ph, Math.min(pt, a * .5)); else if (r.etat === 'monte') ph = pt; } const gros = ph > r.phi + .02;
      const g = V().addScaledVector(d, q.x), Rl = LP * Math.cos(a), Tl = LP * Math.sin(a), gl = r.etat === 'glisse' || r.etat === 'monte', Fl = gl ? Rl * Math.tan(ph) : Tl, sg = -r.sens, Nn = g.clone().addScaledVector(nn, -Rl), Ru = g.clone().addScaledVector(nn, Rl), tip = V(g.x, g.y - LP), bas = c.ep * c.M.ppu > 3.4 ? .3 : .34, N1 = x => fr(x, 1) + ' N';
      const ct = Math.cos(q.th), sn = Math.sin(q.th), bl = q.bal !== undefined && q.bal > 0, vF = V().addScaledVector(d, sg * Fl * ct); vF.z = sg * Fl * sn; const xy = s => [s.x, s.y], cot = r.sens;
      /* triangle du poids */
      const S0 = Math.PI; c.z('tri', [xy(g), xy(Nn), xy(tip)], { c: 'P', k: k.tri, o: .17 });
      c.f('P', g, V(0, -LP), { c: 'P', k: k.P, t: '\\vec P', v: fr(r.P, 0) + ' N' }); c.f('Rc', g, nn.clone().multiplyScalar(-Rl), { c: 'R', ep: .8, k: k.Rc, t: 'R', v: N1(r.R) });
      c.f('T', g.clone().lerp(Nn, k.TN), d.clone().multiplyScalar(Tl), { c: 'T', k: k.T * (p.a > 1), t: k.TN > .5 ? 'T' : '\\vec T', v: N1(r.T), mil: k.TN > .5, dir: k.TN > .5 ? nn.clone().negate() : null });
      c.f('R', g, nn.clone().multiplyScalar(Rl), { c: 'R', k: k.R, t: '\\vec R', v: N1(r.R) });
      const oT = g.clone().addScaledVector(d, Tl).addScaledVector(nn, -bas), oF = g.clone().multiplyScalar(1 - k.FR - k.FT).addScaledVector(Ru, k.FR).addScaledVector(oT, k.FT), mF = (k.FR > .5 || k.FT > .5) && !bl;
      c.f('F', oF, vF, { c: 'F', k: k.F * (p.mu > 0 || r.F > .05 ? 1 : 0), t: '\\vec{F_f}', v: bl ? '' : N1(r.F), mil: mF, dir: mF ? nn.clone().multiplyScalar(k.FT > .5 ? -1 : 1) : null }); c.f('S', g, nn.clone().multiplyScalar(Rl).add(vF), { c: 'S', ep: .85, k: k.S, t: '\\vec S', dir: k.FR > .5 && !bl ? d.clone().multiplyScalar(sg) : null });
      const Frl = gl ? Math.max(0, Tl - Fl) : 0; c.f('Fr', g.clone().addScaledVector(nn, -bas), d.clone().multiplyScalar(Frl), { c: 'Fr', ep: 1.35, k: k.Fr * (r.Fr > 0), t: '\\vec{F_r}', v: N1(r.Fr), mil: k.FT > .5, dir: k.FT > .5 ? nn.clone().negate() : null });
      c.f('tr', g, d.clone().multiplyScalar(-(Tl + Fl)), { c: 'encre', k: k.tr, t: '\\vec F', v: N1(r.tr) });
      /* angles, projections, angles droits, verticale */
      const e = Math.min(.17, Tl * .4, Rl * .4), eq = (s, x, y) => [xy(s.clone().addScaledVector(x, e)), xy(s.clone().addScaledVector(x, e).addScaledVector(y, e)), xy(s.clone().addScaledVector(y, e))];
      c.l('dr', eq(Nn, nn, d), { k: k.tri * (Tl > .15) }); c.l('dr2', eq(Ru, nn.clone().negate(), d.clone().multiplyScalar(sg)), { k: k.cone * k.F * k.FR * (Fl > .15) * (bl ? 0 : 1) });
      c.l('proj', [xy(g.clone().addScaledVector(d, Tl)), xy(tip), xy(Nn)], { k: k.proj, tiret: [.07, .055], o: .5 }); c.l('vert', [xy(g), [g.x, g.y + 2.25]], { k: k.vert, w: 1.2, tiret: [.09, .06], o: .8 }); c.txt('vt', V(g.x, g.y + 2.25), 'verticale', { k: k.vert, cl: 'gris', dir: V(0, 1, 0) });
      c.a('al', g.x, g.y, .56, S0, S0 + a, { k: k.al, t: '\\alpha' }); c.a('al2', g.x, g.y, .56, 0, a, { k: k.al2, t: '\\alpha' });
      c.a('phi', g.x, g.y, 1.06, Math.min(a, a - cot * ph), Math.max(a, a - cot * ph), { c: 'S', k: k.phi * (p.mu > 0), t: '\\varphi', min: .03 }); c.a('reste', g.x, g.y, 1.06, 0, Math.max(0, a - ph), { c: 'Fr', k: k.reste * (r.etat === 'glisse'), t: '\\alpha-\\varphi' }); c.a('somme', g.x, g.y, 1.42, 0, a + ph, { c: 'Fr', k: k.somme * (r.etat === 'monte'), t: '\\alpha+\\varphi' });
      const rp = lerp(1.3, .8, Math.min(1, a / (35 * D))); c.l('pb', [[pa[0] - rp - .4, pa[1]], [pa[0] + .5, pa[1]]], { k: k.pied * (p.a > 0), w: 1 }); c.a('pied', pa[0], pa[1], rp, -Math.PI / 2, -Math.PI / 2 + a, { k: k.pied, t: '\\alpha', v: fr(p.a, 0) + '°', min: .01 });
      cone.set(g, -a, Rl * Math.tan(ph), Rl, c.ep * .42, q.part, k.cone * (p.mu > 0)); c.pt('o', g, { k: Math.min(1, k.P + k.R + k.T + k.S + k.tr) }); c.M.o.note && c.M.o.note(!gros ? null : k.cone > .3 ? 'c' + r.phid : k.F > .3 ? 'f' : null);
    };
  },
  arrete(q) { const c = q.course; q.course = null; if (c && c.cb) c.cb(null); q.anime = q.x !== 0; },
  agit(q, p, o, quoi, cb) {
    if (quoi === 'tour') return q.balai(.2); if (q.course) return; const r = CALC.pente(p);
    if (r.etat === 'monte') q.course = { v: -.9, x: 1.2, bout: -1.3, uni: true, t: 0, de: q.x, cb }; else if (r.etat === 'glisse') q.course = { a: r.acc, x: -1.75, bout: 2.2, t: 0, de: q.x, cb }; else q.course = { fixe: 1, t: 0, cb }; q.anime = true;
  }
};

/* ==================== 3. guidage qui coince ==================== */
SCHEMAS.guide = {
  p: { x: 120, L: 80, mu: .2, F: 300 }, sol: -1.9, vise: [1, -.2, 0], cam: { az: .1, el: .1, cx: 1.18, cy: .12, w: 4.7, h: 4.1 },
  construit(q) {
    const ac = M.poli(), so = M.fonte(), ho = 2.35, by = -1.9; q.add(cyl(.17, ho * 2 - .1, ac, 0, .18, 0), box(2.1, .16, 1.5, so, .35, by + .08, 0), cyl(.3, .16, so, 0, by + .22, 0, 'y', 48, .24)); for (const x of [-.5, 1.2]) for (const z of [-.55, .55]) q.add(cyl(.07, .06, M.poli(), x, by + .19, z, 'y', 6));
    /* coulisseau coupé par le plan des forces : on voit le jeu, exagéré */
    const mob = new T.Group(), ha = std('#fff', { map: hachure('#f7c98a', '#c07a1c', 2.2), roughness: .8, envMapIntensity: .4 }), br = std('#f0a63a', { roughness: .45 }), s = new T.Shape(); q.add(mob); s.absarc(0, 0, .36, 0, Math.PI, false); s.lineTo(-.215, 0); s.absarc(0, 0, .215, Math.PI, 0, true); s.closePath(); const ge = new T.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false, curveSegments: 40 }); ge.rotateX(-Math.PI / 2); ge.translate(0, -.5, 0);
    const man = new T.Mesh(ge, br), fa = new T.Group(); mob.add(man); for (const x of [-.2875, .2875]) { const f = new T.Mesh(new T.PlaneGeometry(.145, 1), ha); f.position.set(x, 0, .002); fa.add(f); } mob.add(fa);
    const bras = box(3.15, .2, .22, br, .36 + 1.575 - .02, 0, -.13); const cr = std('#fff3dc', { roughness: .7 }); mob.add(bras); for (let i = 1; i <= 15; i++) mob.add(box(.012, i % 5 ? .07 : .12, .01, cr, i * .2, .04, -.013));
    const ch = new T.Group(), fo = M.fonte(), an = new T.Mesh(new T.TorusGeometry(.17, .028, 12, 36), M.sombre()); an.position.y = -.05; an.rotation.y = Math.PI / 2; ch.add(an, cyl(.014, .4, M.sombre(), 0, -.4, 0), tour([[0, -1.22], [.27, -1.22], [.3, -1.18], [.3, -.74], [.26, -.69], [.08, -.66], [.07, -.58], [0, -.58]], fo)); ch.position.z = -.13; mob.add(ch); q.y = 0; q.vy = 0;
    man.traverse(o => { o.castShadow = o.receiveShadow = true; }); ch.traverse(o => { o.castShadow = true; });
    return (c, p, k, t, dt) => {
      const r = CALC.guide(p), L = p.L / 100, x = p.x / 100, ti = Math.min(.12, Math.atan(.09 / L)), W = k.charge;
      /* descente en boucle si ça glisse, blocage net sinon */
      if (k.vit > .5 && !r.coince && !calme) { q.vy += dt * 1.6; q.y -= q.vy * dt; if (q.y < -.95) { q.att = (q.att || 0) + dt; q.y = -.95; q.vy = 0; if (q.att > .7) { q.y = .35; q.att = 0; } } } else { q.y += (0 - q.y) * Math.min(1, dt * 6); q.vy = 0; q.att = 0; } q.anime = 'boucle'; if (r.coince || k.vit < .5) q.anime = Math.abs(q.y) > .004;
      mob.position.y = q.y; mob.rotation.z = -ti * W; man.scale.y = L; fa.scale.y = L; ch.position.x = x; ch.rotation.z = ti * W;
      const y = q.y, A = V(-.17, y + L / 2 - .02), B = V(.17, y - L / 2 + .02), f = r.phi, ln = 3.2, dA = Math.atan2(1, 0), li = L / (2 * p.mu);
      const ray = (o, s, m) => [o.x + ln * m, o.y + s * Math.tan(f) * ln * m]; const kc = k.cones;
      /* cônes prolongés du côté de la charge ; leur zone commune est la zone de coincement */
      c.z('cA', [[A.x, A.y], ray(A, 1, 1), ray(A, -1, 1)], { c: 'S', k: kc, o: .13 }); c.z('cB', [[B.x, B.y], ray(B, 1, 1), ray(B, -1, 1)], { c: 'S', k: kc, o: .13 }); for (const [n, o] of [['A', A], ['B', B]]) for (const s of [1, -1]) c.l('c' + n + s, [[o.x, o.y], ray(o, s, 1)], { c: 'S', k: kc, w: .9 });
      const xi = li, yi = (A.y + B.y) / 2, xe = A.x + ln, h1 = yi + (xe - xi) * Math.tan(f), h2 = yi - (xe - xi) * Math.tan(f); if (xi < xe) { c.z('zone', [[xi, yi], [xe, h1], [xe, h2]], { c: 'Fr', k: k.zone, o: .34 }); c.txt('zt', V(lerp(xi, xe, .62), h1 + .06), 'zone de coincement', { k: k.zone, cl: 'Fr', dir: V(0, 1, 0) }); }
      c.l('axe', [[0, 2.2], [0, -1.7]], { k: .55, w: .8, tiret: [.16, .05] }); c.l('lf', [[x, y + 1.35], [x, y - 1.55]], { c: 'P', k: k.ligne, w: 1.2, tiret: [.09, .06] });
      const lp = .95; c.f('F', V(x, y + .02), V(0, -lp), { c: 'P', k: W, t: '\\vec F' }); const Nl = clamp(.36 + x * .26, .35, 1.05), Fl = Nl * (r.coince ? Math.min(p.mu, 1) * 1.7 : p.mu * 1.7) + .1;
      c.f('NA', A, V(-Nl, 0), { c: 'R', k: k.N, t: '\\vec{N_A}' }); c.f('NB', B, V(Nl, 0), { c: 'R', k: k.N, t: '\\vec{N_B}' }); c.f('FA', A, V(0, Fl), { c: 'F', k: k.Fr, t: '\\vec{F_f}' }); c.f('FB', B, V(0, Fl), { c: 'F', k: k.Fr, t: '\\vec{F_f}' });
      c.pt('A', A, { k: k.pts, t: 'A', dir: V(-.6, 1, 0) }); c.pt('B', B, { k: k.pts, t: 'B', dir: V(.4, -1, 0) }); c.cote('cx', [0, y + 1.32], [x, y + 1.32], .16, `x = ${fr(p.x, 0)} mm`, { k: k.cotes }); c.cote('cL', [-.36, y - L / 2], [-.36, y + L / 2], .3, `L = ${fr(p.L, 0)}`, { k: k.cotes });
      c.l('lim', [[li, y - 1.05], [li, y + 1.05]], { c: 'Fr', k: k.lim, w: 1.1, tiret: [.05, .05] }); c.txt('limt', V(li, y + 1.05), `limite ${fr(r.lim, 0)} mm`, { k: k.lim * (li < 3.1 ? 1 : 0), cl: 'Fr', dir: V(.25, 1, 0) });
    };
  }
};
window.SOLS_ = SOLS; window.OBJ_ = OBJ;
}
