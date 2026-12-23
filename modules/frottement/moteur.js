/* moteur.js — un seul cadre 3D pour tout le module. Chaque schéma (schemas*.js) décrit ses pièces une fois,
   puis redessine à chaque image ses flèches, angles, zones et étiquettes avec les outils du contexte `c`.
   Three.js r149 (build UMD). Le plan des forces est z = 0. */
{
const T = window.THREE, D = Math.PI / 180, TAU = Math.PI * 2;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
const ease = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* nombres à la française, décimales fixes */
window.fr = (x, d = 1) => { const v = Math.abs(x) < .5 * Math.pow(10, -d) ? 0 : x; return v.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d }); };
window.SCHEMAS = {};
const O = window.OUTILS = { D, TAU, clamp, lerp, ease, calme };

if (T) {
T.ColorManagement.legacyMode = false;
const V = O.V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), UP = V(0, 1, 0), ZV = V(0, 0, 1);

/* ---------- code couleur, le même dans tout le module ---------- */
const COL = O.COL = { P: '#1b62e6', R: '#e0281b', T: '#f57a00', F: '#0a9a55', S: '#7a3cf0', Fr: '#dd1880', encre: '#17233d' };

/* ---------- textures dessinées ---------- */
const tex = O.tex = (w, h, f, rx = 1, ry = 1) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 4; return t; };
let graine = 7; const alea = O.alea = () => (graine = (graine * 16807) % 2147483647) / 2147483647;
const bois = O.bois = (base, veine) => tex(512, 128, (x, w, h) => {
  x.fillStyle = base; x.fillRect(0, 0, w, h); x.strokeStyle = veine; x.lineCap = 'round';
  for (let i = 0; i < 26; i++) { const y = alea() * h, d = (alea() - .5) * 10; x.globalAlpha = .1 + alea() * .22; x.lineWidth = .8 + alea() * 1.8; x.beginPath(); x.moveTo(-4, y); x.bezierCurveTo(w * .3, y + d, w * .6, y - d, w + 4, y); x.stroke(); }
  x.globalAlpha = 1;
});
/* hachures de coupe, comme sur un plan */
O.hachure = (fond, trait, pas = 1, inv) => tex(64, 64, (x, w, h) => { x.fillStyle = fond; x.fillRect(0, 0, w, h); x.strokeStyle = trait; x.lineWidth = 4.5; for (let i = -64; i <= 128; i += 32) { x.beginPath(); if (inv) { x.moveTo(i - 4, -4); x.lineTo(i + w + 4, h + 4); } else { x.moveTo(i - 4, h + 4); x.lineTo(i + w + 4, -4); } x.stroke(); } }, pas, pas);
/* face coupée, dans le plan z : polygone [x,y][] hachuré */
O.coupe = (pts, mat, z = .002) => { const g = new T.ShapeGeometry(new T.Shape(pts.map(p => new T.Vector2(p[0], p[1])))), m = new T.Mesh(g, mat); m.position.z = z; m.userData.sansOmbre = 0; return m; };
O.recoupe = (m, pts) => { m.geometry.dispose(); m.geometry = new T.ShapeGeometry(new T.Shape(pts.map(p => new T.Vector2(p[0], p[1])))); };

/* ---------- matières ---------- */
const std = O.std = (c, o = {}) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .55, metalness: 0, envMapIntensity: .4 }, o));
O.M = {
  acier: () => std('#b4bfcb', { metalness: .85, roughness: .32, envMapIntensity: 1.2 }), poli: () => std('#ccd5de', { metalness: .9, roughness: .2, envMapIntensity: 1.3 }), sombre: () => std('#66727f', { metalness: .8, roughness: .4, envMapIntensity: 1.1 }),
  fonte: () => std('#4a525d', { metalness: .55, roughness: .55 }), bronze: () => std('#d79a4a', { metalness: .8, roughness: .32, envMapIntensity: 1.15 }), jaune: () => std('#ffc21a', { roughness: .38 }), blanc: () => std('#f3f6fa', { roughness: .4 }),
  socle: () => std('#c3d3e8', { roughness: .95, envMapIntensity: .4 }), gomme: () => std('#2c3036', { roughness: .85 }), garn: () => std('#5b4a3f', { roughness: .95, envMapIntensity: .4 }), corde: () => std('#e2c08a', { roughness: .9, envMapIntensity: .4 })
};
const vif = c => { const m = new T.MeshStandardMaterial({ color: c, roughness: .45, envMapIntensity: 0, emissive: c, emissiveIntensity: .38, transparent: true }); m.toneMapped = false; return m; };
const plat = c => { const m = new T.MeshBasicMaterial({ color: c, transparent: true, depthTest: false, depthWrite: false, side: T.DoubleSide }); m.toneMapped = false; return m; };

/* ---------- formes ---------- */
O.cap = (a, b, r, m, sz) => { const A = V(...a), v = V(...b).sub(A), L = v.length(), x = new T.Mesh(new T.CapsuleGeometry(r, L, 8, 20), m); x.position.copy(A).addScaledVector(v, .5); x.quaternion.setFromUnitVectors(UP, v.divideScalar(L)); if (sz) x.scale.z = sz; return x; };
O.box = (w, h, d, m, x = 0, y = 0, z = 0) => { const b = new T.Mesh(new T.BoxGeometry(w, h, d), m); b.position.set(x, y, z); return b; };
O.cyl = (r, h, m, x = 0, y = 0, z = 0, axe = 'y', s = 48, r2) => { const g = new T.CylinderGeometry(r2 ?? r, r, h, s); if (axe === 'z') g.rotateX(Math.PI / 2); if (axe === 'x') g.rotateZ(-Math.PI / 2); const b = new T.Mesh(g, m); b.position.set(x, y, z); return b; };
O.arrondi = (w, h, d, r, m, bev = .02) => { const s = new T.Shape(), x = w / 2 - bev, y = h / 2 - bev; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y); s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y); const g = new T.ExtrudeGeometry(s, { depth: d - 2 * bev, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 3, curveSegments: 8 }); g.translate(0, 0, -d / 2 + bev); return new T.Mesh(g, m); };
/* profil [x,y][] extrudé de z0 à z1 ; trous : [[x,y,r]…] */
O.extr = (pts, z0, z1, m, trous = [], bev = 0) => { const s = new T.Shape(pts.map(p => new T.Vector2(p[0], p[1]))); for (const [x, y, r] of trous) { const h = new T.Path(); h.absarc(x, y, r, 0, TAU, true); s.holes.push(h); } const g = new T.ExtrudeGeometry(s, { depth: z1 - z0 - 2 * bev, bevelEnabled: bev > 0, bevelThickness: bev, bevelSize: bev, bevelOffset: -bev, bevelSegments: 2, curveSegments: 40 }); g.translate(0, 0, z0 + bev); return new T.Mesh(g, m); };
/* solide de révolution : profil [r, h][], arêtes vives, ouvert de a0 sur l'angle ph ; axe y */
O.tour = (P, m, a0 = 0, ph = TAU, seg = 72) => {
  const pos = [], nor = [], id = []; let b = 0;
  for (let k = 0; k + 1 < P.length; k++) { const [r0, y0] = P[k], [r1, y1] = P[k + 1], dr = r1 - r0, dy = y1 - y0, l = Math.hypot(dr, dy); if (l < 1e-6) continue; const nr = dy / l, ny = -dr / l;
    for (let i = 0; i <= seg; i++) { const a = a0 + i / seg * ph, c = Math.cos(a), s = Math.sin(a); pos.push(r0 * c, y0, r0 * s, r1 * c, y1, r1 * s); nor.push(nr * c, ny, nr * s, nr * c, ny, nr * s); if (i < seg) { const q = b + i * 2; id.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } } b += (seg + 1) * 2; }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setIndex(id); return new T.Mesh(g, m);
};
/* tube le long d'une courbe de points */
O.tube = (pts, r, m, s = 14) => { const c = new T.CatmullRomCurve3(pts.map(p => V(...p)), false, 'centripetal'); return new T.Mesh(new T.TubeGeometry(c, Math.max(24, pts.length * 4), r, s, false), m); };
O.groupe = (...m) => { const g = new T.Group(); g.add(...m); return g; };

/* ---------- flèches, rubans, arcs fléchés ---------- */
const G = { cyl: new T.CylinderGeometry(1, 1, 1, 22, 1).translate(0, .5, 0), cone: new T.ConeGeometry(1, 1, 30, 1).translate(0, .5, 0), sph: new T.SphereGeometry(1, 28, 20) };
class Fleche {
  constructor(c) { this.m = vif(c); this.o = new T.Group(); this.t = new T.Mesh(G.cyl, this.m); this.p = new T.Mesh(G.cone, this.m); this.o.add(this.t, this.p); this.from = V(); this.tip = V(); this.u = V(); }
  set(from, vec, r, k) {
    const L = vec.length() * k; this.from.copy(from); this.tip.copy(from); this.seg = false; if (!(L > 1e-3) || k < .015) { this.o.visible = false; return; }
    this.o.visible = true; this.u.copy(vec).normalize(); this.tip.addScaledVector(this.u, L); this.seg = k > .3; this.o.position.copy(from); this.o.quaternion.setFromUnitVectors(UP, this.u); this.m.opacity = Math.min(1, k * 1.6);
    const hl = Math.min(r * 7.6, L * .62), hr = Math.max(hl * .4, r * 1.25); this.t.scale.set(r, Math.max(L - hl * .92, 1e-4), r); this.p.scale.set(hr, hl, hr); this.p.position.y = L - hl;
  }
}
class Ruban {                                                                  /* surfaces et lignes plates, à la cote z demandée */
  constructor(c, ordre) { this.g = new T.BufferGeometry(); this.o = new T.Mesh(this.g, plat(c)); this.m = this.o.material; this.o.frustumCulled = false; this.o.renderOrder = ordre; }
  put(P) { const a = this.g.attributes.position; if (a && a.count >= P.length / 3) { a.array.set(P); a.needsUpdate = true; } else this.g.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); this.g.setDrawRange(0, P.length / 3); return this; }
  ligne(pts, w, tiret, z = 0) {
    const P = []; let reste = 0, plein = true; const seg = (ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1, nx = -dy / l * w / 2, ny = dx / l * w / 2; P.push(ax + nx, ay + ny, z, ax - nx, ay - ny, z, bx + nx, by + ny, z, bx + nx, by + ny, z, ax - nx, ay - ny, z, bx - nx, by - ny, z); };
    for (let i = 0; i + 1 < pts.length; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1], l = Math.hypot(bx - ax, by - ay); if (l < 1e-6) continue;
      if (!tiret) { const e = pts.length > 2 ? w * .25 / l : 0; seg(ax - (bx - ax) * e, ay - (by - ay) * e, bx + (bx - ax) * e, by + (by - ay) * e); continue; }
      let s = 0; while (s < l - 1e-9) { const len = (plein ? tiret[0] : tiret[1]) - reste, f = Math.min(l, s + len); if (plein) seg(ax + (bx - ax) * s / l, ay + (by - ay) * s / l, ax + (bx - ax) * f / l, ay + (by - ay) * f / l); if (f - s < len - 1e-9) reste += f - s; else { reste = 0; plein = !plein; } s = f; }
    }
    return this.put(P);
  }
  poly(p, z = 0) { const P = []; for (let i = 1; i + 1 < p.length; i++) P.push(p[0][0], p[0][1], z, p[i][0], p[i][1], z, p[i + 1][0], p[i + 1][1], z); return this.put(P); }
  vis(k, o = 1) { this.o.visible = k > .01; this.m.opacity = o * clamp(k, 0, 1); return this; }
}
class Tour {                                                                   /* flèche circulaire : couple ou sens de rotation */
  constructor(c) { this.m = vif(c); this.o = new T.Group(); this.t = new T.Mesh(new T.BufferGeometry(), this.m); this.t.frustumCulled = false; this.p = new T.Mesh(G.cone, this.m); this.o.add(this.t, this.p); this.c = ''; }
  set(ce, axe, R, a0, a1, r, k) {
    this.o.visible = k > .02 && Math.abs(a1 - a0) > .02; if (!this.o.visible) return; this.m.opacity = Math.min(1, k * 1.5); a1 = lerp(a0, a1, Math.min(1, k)); const s = Math.sign(a1 - a0), hl = Math.min(r * 7.4, Math.abs(a1 - a0) * R * .6), af = a1 - s * hl * .9 / R, cle = [R, a0, a1, r].map(x => x.toFixed(3)).join();
    if (cle !== this.c) { this.c = cle; this.t.geometry.dispose(); const n = 40, q = 10, P = [], N = [], I = []; for (let i = 0; i <= n; i++) { const a = lerp(a0, af, i / n), ca = Math.cos(a), sa = Math.sin(a); for (let j = 0; j <= q; j++) { const b = j / q * TAU, cb = Math.cos(b), sb = Math.sin(b); P.push((R + r * cb) * ca, (R + r * cb) * sa, r * sb); N.push(cb * ca, cb * sa, sb); if (i < n && j < q) { const u = i * (q + 1) + j, w = u + q + 1; I.push(u, w, u + 1, w, w + 1, u + 1); } } } const g = this.t.geometry = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I);
      this.p.position.set(R * Math.cos(af), R * Math.sin(af), 0); this.p.quaternion.setFromUnitVectors(UP, V(-Math.sin(af + s * hl * .4 / R) * s, Math.cos(af + s * hl * .4 / R) * s, 0)); this.p.scale.set(hl * .4, hl, hl * .4); }
    this.o.position.copy(ce); this.o.quaternion.setFromUnitVectors(ZV, axe);
  }
}
const arc = O.arc = (cx, cy, r, t1, t2) => { const n = Math.max(2, Math.ceil(Math.abs(t2 - t1) / .05)), p = []; for (let i = 0; i <= n; i++) { const a = lerp(t1, t2, i / n); p.push([cx + r * Math.sin(a), cy + r * Math.cos(a)]); } return p; };   /* angles comptés depuis la verticale, sens horaire */

/* cône de frottement en volume (sommet à l'origine, axe y), avec son bord ; part : portion déjà balayée */
O.Cone = class {
  constructor() {
    const g = new T.CylinderGeometry(1, 0, 1, 96, 1, true); g.translate(0, .5, 0); g.rotateY(-Math.PI / 2);
    this.m = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { c: { value: new T.Color(COL.S).convertLinearToSRGB() }, o: { value: 0 } },
      vertexShader: 'varying vec3 n,v;varying float h;void main(){h=position.y;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
      fragmentShader: 'uniform vec3 c;uniform float o;varying vec3 n,v;varying float h;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c,o*mix(.15,.55,f*f)*mix(.7,1.,h));}' });
    this.k = new T.Mesh(g, this.m); this.N = 72; this.S = 8; const b = this.bg = new T.BufferGeometry(), id = []; b.setAttribute('position', new T.BufferAttribute(new Float32Array((this.N + 1) * (this.S + 1) * 3), 3)); for (let i = 0; i < this.N; i++) for (let j = 0; j < this.S; j++) { const a = i * (this.S + 1) + j, q = a + this.S + 1; id.push(a, q, a + 1, q, q + 1, a + 1); } b.setIndex(id);
    this.b = new T.Mesh(b, new T.MeshBasicMaterial({ color: COL.S, transparent: true })); this.b.material.toneMapped = false; this.b.frustumCulled = false; this.o = new T.Group(); this.o.add(this.k, this.b); this.o.userData.sansOmbre = 1; this.o.visible = false;
  }
  set(pos, rot, R, h, r, part, k) {
    this.o.visible = k > .01 && R > 1e-3; if (!this.o.visible) return; this.o.position.copy(pos); this.o.rotation.z = rot; this.k.scale.set(R, h, R); this.m.uniforms.o.value = k; this.k.geometry.setDrawRange(0, Math.round(96 * part) * 6); this.b.material.opacity = k;
    const p = this.bg.attributes.position; let q = 0; for (let i = 0; i <= this.N; i++) { const a = i / this.N * TAU, c = -Math.cos(a), z = Math.sin(a); for (let j = 0; j <= this.S; j++) { const u = j / this.S * TAU, w = R + r * Math.cos(u); p.setXYZ(q++, c * w, h + r * Math.sin(u), z * w); } } p.needsUpdate = true; this.bg.setDrawRange(0, Math.round(this.N * part) * this.S * 6);
  }
};

/* ==================== moteur ==================== */
window.Moteur = class {
  constructor(host, o) {
    this.host = host; this.o = o; this.fov = 20; this.sch = {}; this.nom = null; this.k = {}; this.kb = {}; this.p = {}; this.pb = {}; this.pd = null;
    this.cam = { az: .4, el: .2, cx: 0, cy: 0, cz: 0, w: 5, h: 4.4 }; this.cb = { ...this.cam }; this.ct = 1; this.u = { az: 0, el: 0 }; this.now = 0; this.act = 20; this.valeurs = true; this.pause = false; this.objs = {}; this.lab = {};
    this.couche = document.createElement('div'); this.couche.className = 'etqs'; host.appendChild(this.couche);
    try {
      const r = this.r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      r.outputEncoding = T.sRGBEncoding; r.toneMapping = T.LinearToneMapping; r.toneMappingExposure = 1; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.autoClear = false; r.setClearColor(0, 0); r.localClippingEnabled = true;
    } catch (e) { this.ko = true; host.classList.add('ko'); return; }
    this.r.domElement.setAttribute('aria-hidden', 'true'); host.insertBefore(this.r.domElement, host.firstChild);
    this.r.domElement.addEventListener('webglcontextlost', e => e.preventDefault()); this.r.domElement.addEventListener('webglcontextrestored', () => { this.act = 20; });
    this.monde(); this.gestes(); this.ctx = this.contexte();
    this.ro = new ResizeObserver(() => { this.act = Math.max(this.act, 12); }); this.ro.observe(host);
    new MutationObserver(() => this.theme()).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
    try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => this.theme()); } catch (e) {}
    this.theme();
    let av = performance.now(); const tour = t => { const dt = clamp((t - av) / 1000, 0, .05); av = t; try { this.image(dt); } catch (e) { if (this.err !== e.message) { this.err = e.message; console.error(e); } } requestAnimationFrame(tour); }; requestAnimationFrame(tour);
  }
  monde() {
    const s = this.sc = new T.Scene(); this.ov = new T.Scene(); this.c = new T.PerspectiveCamera(this.fov, 1, 1, 80);
    const st = new T.Scene(), bx = new T.BoxGeometry(1, 1, 1), pan = (c, i, x, y, z, w, h, d) => { const m = new T.Mesh(bx, new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.scale.set(w, h, d); st.add(m); };
    pan('#9fb2cc', .75, 0, 0, 0, 24, 14, 24); pan('#6b7c96', .6, 0, -6.6, 0, 23, .1, 23); pan('#ffffff', 6.5, -1, 6.6, 1, 10, .1, 7); pan('#ffffff', 4.5, -11.5, 2, 3, .1, 7, 5); pan('#e6f0ff', 3.4, 11.5, 2, -2, .1, 7, 4); pan('#fff3df', 2.6, 3, 2, 11.5, 5, 8, .1);
    const pm = new T.PMREMGenerator(this.r); s.environment = pm.fromScene(st, .03).texture; pm.dispose();
    s.add(new T.HemisphereLight('#ffffff', '#b3c4de', .34));
    const l = this.sol = new T.DirectionalLight('#fff9ef', .98); l.position.set(-3.6, 7.5, 5.2); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); const c = l.shadow.camera; c.left = c.bottom = -4.8; c.right = c.top = 4.8; c.near = 1; c.far = 22; l.shadow.bias = -.0006; l.shadow.normalBias = .02; l.shadow.radius = 5; s.add(l, l.target);
    const pl = this.plan = new T.Mesh(new T.PlaneGeometry(60, 60), new T.ShadowMaterial({ opacity: .16 })); pl.rotation.x = -Math.PI / 2; pl.receiveShadow = true; s.add(pl);
    this.ov.add(new T.HemisphereLight('#ffffff', '#c3cbdd', .75)); const l2 = new T.DirectionalLight('#ffffff', .8); l2.position.set(-3, 6, 8); this.ov.add(l2);
    this.encres = [];
  }
  theme() {
    const nuit = this.nuit = getComputedStyle(this.host).getPropertyValue('--nuit').trim() === '1'; this.r.toneMappingExposure = nuit ? .86 : 1; this.plan.material.opacity = nuit ? .34 : .16; this.enc = nuit ? '#e6edf9' : COL.encre;
    for (const m of this.encres) { m.color.set(this.enc); if (m.emissive) m.emissive.set(this.enc); } for (const n in this.sch) if (this.sch[n].theme) this.sch[n].theme(nuit); this.act = 14;
  }
  gestes() {
    const h = this.host; let id = null, x = 0, y = 0;
    h.addEventListener('pointerdown', e => { if (e.target.closest('button,input,a')) return; id = e.pointerId; x = e.clientX; y = e.clientY; h.classList.add('prise'); try { h.setPointerCapture(id); } catch (_) {} });
    h.addEventListener('pointermove', e => { if (e.pointerId !== id) return; const k = 4.4 / Math.max(300, this.W || 300); this.u.az = clamp(this.u.az - (e.clientX - x) * k, -1.5 - this.cb.az, 1.5 - this.cb.az); this.u.el = clamp(this.u.el + (e.clientY - y) * k * .7, -.04 - this.cb.el, 1.3 - this.cb.el); x = e.clientX; y = e.clientY; this.act = 8; this.o.tourne && this.o.tourne(true); });
    const f = e => { if (e.pointerId === id) { id = null; h.classList.remove('prise'); } }; h.addEventListener('pointerup', f); h.addEventListener('pointercancel', f);
  }

  /* ---------- commandes ---------- */
  ouvre(nom) {
    if (this.ko || this.nom === nom) return; const d = SCHEMAS[nom]; let s = this.sch[nom];
    if (!s) { s = this.sch[nom] = { g: new T.Group(), d }; this.sc.add(s.g); const q = { g: s.g, anime: false, ...{ add: (...m) => { m.forEach(o => { o.traverse(x => { if (x.isMesh && !x.userData.sansOmbre) x.castShadow = x.receiveShadow = true; }); s.g.add(o); }); return m[0]; } } }; s.q = q; s.maj = d.construit(q); s.theme = q.theme; if (s.theme) s.theme(this.nuit); s.p = { ...d.p }; }
    for (const n in this.sch) this.sch[n].g.visible = n === nom; for (const n in this.objs) this.objs[n].o.visible = false; for (const n in this.lab) this.cache(this.lab[n]);
    this.nom = nom; this.s = s; this.sx = this.sy = 0; this.p = { ...s.p }; this.pb = { ...s.p }; this.pd = null; this.k = {}; this.kb = {}; this.plan.position.y = d.sol ?? 0; this.sol.target.position.set(...(d.vise || [0, 0, 0])); this.host.dataset.amb = d.amb || 'atelier'; this.act = 24;
    if (d.cam) this.vise(d.cam, true);
  }
  vise(c, net) { this.cd = { ...this.cam, az: this.cam.az + this.u.az, el: this.cam.el + this.u.el }; this.u = { az: 0, el: 0 }; this.cb = { az: 0, el: .09, cx: 0, cy: 0, cz: 0, w: 4.6, h: 4.5, ...((this.s && this.s.d.cam) || {}), ...c }; this.ct = net || calme ? 1 : 0; if (this.ct === 1) this.cam = { ...this.cb }; this.act = 10; this.o.tourne && this.o.tourne(false); }
  /* e : { on:{nom:1|[1,délai]}, cam, p } */
  etape(e, net) {
    if (this.ko) return; const kb = {}; for (const n in e.on || {}) { const v = e.on[n]; kb[n] = Array.isArray(v) ? { v: v[0], t: this.now + (net || calme ? 0 : v[1]) } : { v, t: this.now }; } for (const n in this.kb) if (!kb[n]) kb[n] = { v: 0, t: 0 }; this.kb = kb; for (const n in kb) if (!(n in this.k)) this.k[n] = 0; if (net || calme) for (const n in kb) this.k[n] = kb[n].v;
    if (e.p) this.regle(e.p, !net && !calme); this.s.d.arrete && this.s.d.arrete(this.s.q); this.s.q.debut = this.now; this.vise(e.cam || {}, net); this.act = 24;
  }
  regle(p, doux) { if (this.ko) return; const t = this.pb; if (doux) { this.pd = { de: { ...this.p }, t: 0 }; Object.assign(t, p); for (const n in p) if (typeof p[n] !== 'number') this.p[n] = p[n]; } else { Object.assign(t, p); Object.assign(this.p, p); this.pd = null; } Object.assign(this.s.p, t); this.act = Math.max(this.act, 16); }
  agit(...a) { if (this.ko) return; const f = this.s.d.agit; if (f) f(this.s.q, this.pb, this.o, ...a); this.act = 16; }
  /* change ce qui est visible sans changer d'étape */
  vois(on) { if (this.ko) return; for (const n in on) { this.kb[n] = { v: on[n], t: this.now }; if (!(n in this.k)) this.k[n] = 0; } this.act = 20; }
  face() { this.vise({ ...this.cb, az: 0, el: .09 }); }

  /* ---------- outils de dessin pour les schémas ---------- */
  contexte() {
    const M = this, objs = this.objs, prend = (id, cls, coul, ordre = 5) => { const cle = id + '|' + cls.name + '|' + coul; let x = objs[cle]; if (!x) { const enc = coul === 'encre'; x = objs[cle] = new cls(enc ? M.enc : (COL[coul] || coul), ordre); if (enc) M.encres.push(x.m); if (x.o.isMesh) x.o.renderOrder = ordre; M.ov.add(x.o); } x.vu = M.im; return x; };
    const etq = (id, pos, html, o = {}) => { let l = M.lab[id]; if (!l) { const e = document.createElement('div'); e.style.display = 'none'; M.couche.appendChild(e); l = M.lab[id] = { e, x: null, y: 0, w: 0, h: 0, t: null, c: '' }; } l.vu = M.im; l.k = o.k ?? 1; l.p = pos; l.d = o.dir || null; l.fixe = !!o.fixe; const c = 'etq ' + (o.cl || ''); if (l.c !== c) { l.e.className = l.c = c; l.w = 0; } if (l.t !== html) { l.t = html; l.e.innerHTML = html; l.w = 0; } return l; };
    const sym = o => (o.t ? M.o.tex(o.t) : '') + (o.v && (M.valeurs || o.vf) ? (o.t ? ' ' : '') + `<b>${o.v}</b>` : '');
    const c = {
      M, get px() { return 1 / M.ppu; }, get ep() { return clamp(M.W / 175, 2.3, 4.3) / M.ppu; }, get li() { return clamp(M.W / 420, 1.3, 2.2) / M.ppu; }, V,
      /* flèche ; étiquette au bout (ou au milieu si mil) */
      f(id, from, vec, o = {}) { const x = prend(id, Fleche, o.c || 'encre'), k = o.k ?? 1; x.set(from, vec, c.ep * (o.ep || 1), k); if ((o.t || o.v) && k > .02 && x.o.visible) { const m = o.mil; etq(id, m ? x.from.clone().lerp(x.tip, o.pos || .5) : x.tip.clone(), sym(o), { k, cl: o.cl || o.c || 'encre', dir: o.dir || (m ? null : x.u.clone()) }); } return x; },
      /* ligne plate ; points [x,y] */
      l(id, pts, o = {}) { const x = prend(id, Ruban, o.c || 'encre', o.ordre ?? 6), k = o.k ?? 1; if (k > .01) x.ligne(pts, c.li * (o.w || 1), o.tiret, o.z); x.vis(k, o.o ?? 1); if (o.v && k > .02) etq(id, V(pts[pts.length - 1][0], pts[pts.length - 1][1], o.z || 0), sym(o), { k, cl: o.cl || 'gris', dir: o.dir }); return x; },
      z(id, pts, o = {}) { const x = prend(id, Ruban, o.c || 'encre', o.ordre ?? 1), k = o.k ?? 1; if (k > .01) x.poly(pts, o.z); x.vis(k, o.o ?? .18); return x; },
      /* secteur d'angle, bornes comptées depuis la verticale dans le sens horaire */
      a(id, x, y, r, t1, t2, o = {}) { const k = (o.k ?? 1) * (Math.abs(t2 - t1) > .004 ? 1 : 0); const A = arc(x, y, r, t1, t2); c.z(id, [[x, y], ...A], { c: o.c, k, o: o.o ?? (o.c && o.c !== 'encre' ? .28 : .15), ordre: 2, z: o.z }); c.l(id + '_', A, { c: o.c, k, w: 1.15, z: o.z }); if (o.t && k > .02 && Math.abs(t2 - t1) > (o.min ?? .06)) { const m = (t1 + t2) / 2; etq(id, V(x + r * Math.sin(m), y + r * Math.cos(m), o.z || 0), sym(o), { k, cl: (o.v ? '' : 'an ') + (o.c && o.c !== 'encre' ? o.c : ''), dir: o.dir || V(Math.sin(m), Math.cos(m), 0), fixe: !o.v }); } },
      /* flèche circulaire autour d'un axe */
      c(id, ce, axe, R, a0, a1, o = {}) { const x = prend(id, Tour, o.c || 'encre'), k = o.k ?? 1; x.set(ce, axe, R, a0, a1, c.ep * (o.ep || 1), k); if ((o.t || o.v) && k > .02) { const m = lerp(a0, a1, o.pos ?? .5), q = new T.Quaternion().setFromUnitVectors(ZV, axe), d = V(Math.cos(m), Math.sin(m), 0).applyQuaternion(q); etq(id, ce.clone().addScaledVector(d, R), sym(o), { k, cl: o.cl || o.c || 'encre', dir: d }); } return x; },
      pt(id, pos, o = {}) { const cle = id + '|pt|' + (o.c || 'encre'); let x = objs[cle]; if (!x) { const enc = !o.c || o.c === 'encre', m = new T.MeshBasicMaterial({ color: enc ? M.enc : COL[o.c], transparent: true }); m.toneMapped = false; x = objs[cle] = { o: new T.Mesh(G.sph, m), m }; if (enc) M.encres.push(m); M.ov.add(x.o); } x.vu = M.im; const k = o.k ?? 1; x.o.visible = k > .02; x.m.opacity = k; x.o.position.copy(pos); x.o.scale.setScalar(c.ep * (o.r || 1.75)); if (o.t && k > .02) etq(id, pos.clone(), sym(o), { k, cl: 'pt', dir: o.dir }); },
      txt(id, pos, html, o = {}) { if ((o.k ?? 1) > .02) etq(id, pos, html, o); },
      /* cote de plan entre A et B [x,y], décalée de d le long de la normale */
      cote(id, A, B, d, txt, o = {}) { const k = o.k ?? 1; if (k < .02) return; const dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l * d, ny = dx / l * d, a = [A[0] + nx, A[1] + ny], b = [B[0] + nx, B[1] + ny], e = 1 + c.px * 5 / Math.abs(d || 1), ux = dx / l, uy = dy / l, s = Math.min(c.px * 9, l * .4), z = o.z || 0; const col = o.c || 'encre';
        c.l(id + 'a', [A, [A[0] + nx * e, A[1] + ny * e]], { k: k * .7, w: .7, z, c: col }); c.l(id + 'b', [B, [B[0] + nx * e, B[1] + ny * e]], { k: k * .7, w: .7, z, c: col }); c.l(id + 'c', [a, b], { k, w: .8, z, c: col }); for (const [n, p, g] of [['d', a, 1], ['e', b, -1]]) c.z(id + n, [p, [p[0] + g * ux * s - uy * s * .32, p[1] + g * uy * s + ux * s * .32], [p[0] + g * ux * s + uy * s * .32, p[1] + g * uy * s - ux * s * .32]], { k, o: 1, z, c: col, ordre: 7 }); etq(id, V((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z), txt, { k, cl: 'cote' + (o.cl ? ' ' + o.cl : ''), dir: V(Math.sign(d) * -uy, Math.sign(d) * ux, 0) }); }
    };
    return c;
  }

  /* ---------- une image ---------- */
  image(dt) {
    if (this.ko || !this.s) return; this.now += dt; let b = false; const vit = 1 - Math.exp(-dt * 6.5), s = this.s;
    for (const n in this.kb) { const q = this.kb[n]; if (this.now < q.t) { b = true; continue; } const d = q.v - this.k[n]; if (Math.abs(d) > .0015) { this.k[n] += d * vit; b = true; } else this.k[n] = q.v; }
    if (this.pd) { this.pd.t = Math.min(1, this.pd.t + dt / .8); const e = ease(this.pd.t); for (const n in this.pb) if (typeof this.pb[n] === 'number' && typeof this.pd.de[n] === 'number') this.p[n] = lerp(this.pd.de[n], this.pb[n], e); if (this.pd.t >= 1) this.pd = null; b = true; }
    if (this.ct < 1) { this.ct = Math.min(1, this.ct + dt / .95); const e = ease(this.ct); for (const n in this.cb) this.cam[n] = lerp(this.cd[n] ?? this.cb[n], this.cb[n], e); b = true; } else Object.assign(this.cam, this.cb);
    const bo = s.q.anime === 'boucle'; if (bo !== this.bo) { this.bo = bo; this.o.boucle && this.o.boucle(bo); } const an = s.q.anime && !(this.pause && bo); if (an) b = true; if (b) this.act = Math.max(this.act, 6); if (this.act <= 0) return; this.act--;
    if (!this.taille()) return; this.im = (this.im || 0) + 1; const K = new Proxy(this.k, { get: (o, n) => o[n] || 0 });
    s.maj(this.ctx, this.p, K, this.now, this.pause && s.q.anime === 'boucle' ? 0 : dt);
    for (const n in this.objs) if (this.objs[n].vu !== this.im) this.objs[n].o.visible = false; for (const n in this.lab) if (this.lab[n].vu !== this.im) this.cache(this.lab[n]);
    const r = this.r; r.clear(); r.render(this.sc, this.c); r.clearDepth(); r.render(this.ov, this.c); this.places();
  }
  cache(l) { if (l.x !== null) { l.x = null; l.e.style.display = 'none'; } }
  taille() {
    const w = this.host.clientWidth, h = this.host.clientHeight; if (w < 20 || h < 20) return false;
    if (w !== this.W || h !== this.H) { this.W = w; this.H = h; this.r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); this.r.setSize(w, h, false); }
    const q = this.cam, f = Math.tan(this.fov * D / 2), as = w / h, d = Math.max(q.h / 2 / f, q.w / 2 / f / as), az = q.az + this.u.az, el = q.el + this.u.el, c = this.c;
    const X = q.cx + this.sx, Y = q.cy + this.sy; c.aspect = as; c.position.set(X + d * Math.sin(az) * Math.cos(el), Y + d * Math.sin(el), q.cz + d * Math.cos(az) * Math.cos(el)); c.lookAt(X, Y, q.cz); c.near = Math.max(.5, d - 10); c.far = d + 26; c.updateProjectionMatrix(); c.updateMatrixWorld(); this.ppu = h / (2 * f * d); return true;
  }

  /* ---------- étiquettes : au bout des flèches, sans chevauchement ---------- */
  places() {
    const W = this.W, H = this.H, p = V(), P = v => { p.copy(v).project(this.c); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H]; }, L = [], seg = [], q = V();
    for (const n in this.objs) { const f = this.objs[n]; if (f instanceof Fleche && f.o.visible && f.seg) seg.push([P(f.from), P(f.tip)]); }
    for (const n in this.lab) {
      const l = this.lab[n]; if (l.vu !== this.im || !(l.k > .02)) { this.cache(l); continue; } const neuf = l.x === null; if (neuf) l.e.style.display = ''; if (!l.w) { l.w = l.e.offsetWidth; l.h = l.e.offsetHeight; }
      const a = P(l.p); let ux = 0, uy = 0; if (l.d) { const b = P(q.copy(l.p).addScaledVector(l.d, .1)); ux = b[0] - a[0]; uy = b[1] - a[1]; const z = Math.hypot(ux, uy); if (z > .4) { ux /= z; uy /= z; } else { ux = 0; uy = -1; } }
      const e = l.d ? 5 + Math.abs(ux) * l.w / 2 + Math.abs(uy) * l.h / 2 : 0; L.push({ l, neuf, x: a[0] + ux * e, y: a[1] + uy * e, w: l.w + 4, h: l.h + 2, fixe: l.fixe });
    }
    for (const e of this.host.querySelectorAll('.obs')) if (e.offsetWidth) L.push({ x: e.offsetLeft + e.offsetWidth / 2, y: e.offsetTop + e.offsetHeight / 2, w: e.offsetWidth + 8, h: e.offsetHeight + 8, mur: 1, fixe: 1 });
    for (let it = 0; it < 16; it++) {
      for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const A = L[i], B = L[j], ox = (A.w + B.w) / 2 - Math.abs(A.x - B.x), oy = (A.h + B.h) / 2 - Math.abs(A.y - B.y); if (ox <= 0 || oy <= 0) continue; if (A.mur && B.mur) continue; if (A.mur || B.mur) { const M = A.mur ? A : B, l = A.mur ? B : A, dw = (A.w + B.w) / 2, dh = (A.h + B.h) / 2, O = [[M.x + dw, l.y], [M.x - dw, l.y], [l.x, M.y + dh], [l.x, M.y - dh]].filter(o => o[0] >= l.w / 2 + 5 && o[0] <= W - l.w / 2 - 5 && o[1] >= l.h / 2 + 5 && o[1] <= H - l.h / 2 - 5).sort((a, b) => Math.hypot(a[0] - l.x, a[1] - l.y) - Math.hypot(b[0] - l.x, b[1] - l.y)); if (O.length) { l.x = O[0][0]; l.y = O[0][1]; } continue; } const fa = A.mur ? 0 : A.fixe ? .12 : 1, fb = B.mur ? 0 : B.fixe ? .12 : 1, z = fa + fb; if (oy < ox) { const g = A.y < B.y ? -1 : 1; A.y += g * oy * fa / z; B.y -= g * oy * fb / z; } else { const g = A.x < B.x ? -1 : 1; A.x += g * ox * fa / z; B.x -= g * ox * fb / z; } }
      for (const A of L) { if (A.fixe) continue; for (const [a, b] of seg) { const dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy; if (l2 < 60) continue; const t = clamp(((A.x - a[0]) * dx + (A.y - a[1]) * dy) / l2, 0, 1), cx = a[0] + dx * t, cy = a[1] + dy * t, ln = Math.sqrt(l2), nx = -dy / ln, ny = dx / ln, di = (A.x - cx) * nx + (A.y - cy) * ny, al = Math.abs((A.x - cx) * dx + (A.y - cy) * dy) / ln, re = Math.abs(nx) * A.w / 2 + Math.abs(ny) * A.h / 2 + 4, ra = Math.abs(dx / ln) * A.w / 2 + Math.abs(dy / ln) * A.h / 2; if (Math.abs(di) < re && al < ra) { const g = (di >= 0 ? 1 : -1) * (re - Math.abs(di)) * .55; A.x += nx * g; A.y += ny * g; } } }
      for (const A of L) { if (A.mur) continue; A.x = clamp(A.x, A.w / 2 + 6, W - A.w / 2 - 6); A.y = clamp(A.y, A.h / 2 + 6, H - A.h / 2 - 6); }
    }
    for (const A of L) { if (A.mur) continue; const l = A.l; if (A.neuf || Math.hypot(A.x - l.x, A.y - l.y) > 160) { l.x = A.x; l.y = A.y; } else { const dx = A.x - l.x, dy = A.y - l.y; if (Math.hypot(dx, dy) > .4) { l.x += dx * .34; l.y += dy * .34; this.act = Math.max(this.act, 3); } else { l.x = A.x; l.y = A.y; } } l.e.style.transform = `translate(${l.x.toFixed(1)}px,${l.y.toFixed(1)}px) translate(-50%,-50%)`; l.e.style.opacity = clamp(l.k * 1.5 - .3, 0, 1); }
  }
};
}
}
