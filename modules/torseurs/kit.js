/* kit.js — petite boîte à outils 3D du cours (Three.js r149, build UMD) */
{
const T = window.THREE;
const K = window.K = {};
K.T = T;
K.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
K.webgl = (() => {
  try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); }
  catch (e) { return false; }
})();
K.ok = !!T && K.webgl;

/* ---------- KaTeX : macros communes ---------- */
K.macros = {
  '\\T': '\\mathcal{T}',
  '\\Vc': '\\mathcal{V}',
  '\\vect': '\\overrightarrow{#1}',
  '\\Tc': '\\left\\{\\begin{matrix}#1\\end{matrix}\\right\\}',
  '\\cF': '\\htmlClass{cF}{#1}',
  '\\cM': '\\htmlClass{cM}{#1}',
  '\\cV': '\\htmlClass{cV}{#1}',
  '\\cW': '\\htmlClass{cW}{#1}',
  '\\vR': '\\htmlClass{cF}{\\vec{R}}',
  '\\vF': '\\htmlClass{cF}{\\vec{F}}',
  '\\zz': '\\htmlClass{z0}{0}',
  '\\nd': '\\text{–}',
  '\\Nm': '\\text{N}{\\cdot}\\text{m}',
  '\\Nmm': '\\text{N}{\\cdot}\\text{mm}'
};
K.kopt = d => ({ throwOnError: false, trust: true, strict: false, macros: K.macros, displayMode: !!d });
K.texCache = {};
K.tex = (s, d) => {
  if (!window.katex) return s;
  const k = (d ? 'D' : 'i') + s;
  if (!(k in K.texCache)) K.texCache[k] = katex.renderToString(s, K.kopt(d));
  return K.texCache[k];
};
K.put = (el, s, d) => { if (!el) return; if (window.katex) katex.render(s, el, K.kopt(d)); else el.textContent = s; };

/* nombres à la française */
K.fr = (x, d = 2) => (Math.abs(x) < 1e-9 ? 0 : x).toLocaleString('fr-FR', { maximumFractionDigits: d });
K.tx = (x, d = 2) => K.fr(x, d).replace(',', '{,}').replace(/[\u202f\u00a0\s]/g, '\\,').replace('\u2212', '-');

if (T) {
T.ColorManagement.legacyMode = false;
const V3 = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
K.V3 = V3;
const UP = V3(0, 1, 0), ZV = V3(0, 0, 1);
K.UP = UP;

/* ---------- couleurs liées au thème (variables CSS) ---------- */
const pw = document.createElement('span'), probe = document.createElement('span');
pw.setAttribute('aria-hidden', 'true');
pw.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;visibility:hidden;color:rgb(1,2,3)';
pw.appendChild(probe); document.body.appendChild(pw);
const FALL = { steel: '#c3ccd8', part: '#7aa3df', part2: '#e8b04a', bati: '#aab6c7', grid: '#c3cddc', hatch: '#5e6e87', ink: '#0b1a33', mute: '#4a5a74', plan: '#1546a3', F: '#d9431a', M: '#6f37e0', V: '#0a8273', W: '#c9246b' };
K.css = name => { probe.style.color = 'var(' + name + ')'; const c = getComputedStyle(probe).color; return (!c || c === 'rgb(1, 2, 3)') ? (FALL[name.slice(2)] || '#888888') : c; };

const mats = [], cache = {};
K.mat = (key, o = {}) => {
  const id = key + '|' + JSON.stringify(o);
  if (cache[id]) return cache[id];
  let m;
  const tr = o.opacity != null;
  if (o.line) m = new T.LineBasicMaterial({ transparent: tr, opacity: tr ? o.opacity : 1 });
  else if (o.dash) m = new T.LineDashedMaterial({ dashSize: o.dash[0], gapSize: o.dash[1], transparent: tr, opacity: tr ? o.opacity : 1 });
  else if (o.basic) m = new T.MeshBasicMaterial({ transparent: tr, opacity: tr ? o.opacity : 1 });
  else {
    m = new T.MeshStandardMaterial({ roughness: o.rough ?? .5, metalness: o.metal ?? .12, flatShading: !!o.flat });
    if (tr) { m.transparent = true; m.opacity = o.opacity; m.depthWrite = false; }
  }
  if (o.side2) m.side = T.DoubleSide;
  if (o.vc) m.vertexColors = true;
  if (o.map) m.map = o.map;
  if (o.emi) m.emissive = new T.Color(0, 0, 0);
  m.userData.key = key; m.userData.emi = o.emi || 0;
  mats.push(m); cache[id] = m; K.paint(m);
  return m;
};
K.paint = m => {
  const k = m.userData.key;
  if (k[0] === '#') m.color.set(k); else m.color.setStyle(K.css('--' + k));
  if (m.userData.emi && m.emissive) m.emissive.copy(m.color).multiplyScalar(m.userData.emi);
};
K.all = []; K.live = []; K.MAX = 7;
K.retheme = () => { mats.forEach(K.paint); K.all.forEach(v => { v.dirty = true; if (v.o.retheme) v.o.retheme(); }); };
new MutationObserver(K.retheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class', 'style'] });
try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', K.retheme); } catch (e) {}

/* ---------- géométries partagées ---------- */
K.geo = {
  cyl: new T.CylinderGeometry(1, 1, 1, 18, 1).translate(0, .5, 0),
  cone: new T.ConeGeometry(1, 1, 22, 1).translate(0, .5, 0),
  sph: new T.SphereGeometry(1, 28, 18)
};

/* ---------- flèches ---------- */
K.Arrow = class {
  constructor(mat, o = {}) {
    this.r = o.r ?? .035; this.hr = o.hr ?? .095; this.hl = o.hl ?? .26; this.dbl = !!o.dbl;
    this.g = new T.Group();
    this.sh = new T.Mesh(K.geo.cyl, mat); this.h1 = new T.Mesh(K.geo.cone, mat);
    this.g.add(this.sh, this.h1);
    if (this.dbl) { this.h2 = new T.Mesh(K.geo.cone, mat); this.g.add(this.h2); }
    this.u = V3();
  }
  /* from : origine ; vec : vecteur (longueur dans la scène) ; tip=true : la pointe arrive sur from */
  set(from, vec, tip) {
    const L = vec.length();
    if (!(L > 1e-5)) { this.g.visible = false; return this; }
    this.g.visible = true;
    this.u.copy(vec).divideScalar(L);
    this.g.quaternion.setFromUnitVectors(UP, this.u);
    this.g.position.copy(from);
    if (tip) this.g.position.addScaledVector(this.u, -L);
    const hl = Math.min(this.hl, L * (this.dbl ? .3 : .5));
    const hr = this.hr * Math.max(hl / this.hl, .55);
    const se = this.dbl ? L - hl * 1.7 : L - hl;
    this.sh.scale.set(this.r, Math.max(se, 1e-4), this.r);
    this.h1.scale.set(hr, hl, hr); this.h1.position.y = L - hl;
    if (this.dbl) { this.h2.scale.set(hr, hl, hr); this.h2.position.y = L - hl * 1.7; }
    return this;
  }
  show(b) { this.g.visible = b; return this; }
};

/* flèche courbe (sens de rotation), autour de l'axe local z */
K.Curl = class {
  constructor(mat, R = .4, tube = .026, arc = Math.PI * 1.45) {
    this.g = new T.Group();
    const tor = new T.Mesh(new T.TorusGeometry(R, tube, 8, 48, arc), mat);
    const cone = new T.Mesh(K.geo.cone, mat);
    cone.scale.set(tube * 3.2, tube * 8, tube * 3.2);
    cone.position.set(R * Math.cos(arc), R * Math.sin(arc), 0);
    cone.quaternion.setFromUnitVectors(UP, V3(-Math.sin(arc), Math.cos(arc), 0));
    this.g.add(tor, cone);
    this.u = V3();
  }
  set(pos, axis, s = 1) {
    const L = axis.length();
    if (!(L > 1e-7)) { this.g.visible = false; return this; }
    this.g.visible = true; this.g.position.copy(pos);
    this.g.quaternion.setFromUnitVectors(ZV, this.u.copy(axis).divideScalar(L));
    this.g.scale.setScalar(s);
    return this;
  }
  show(b) { this.g.visible = b; return this; }
};

/* ---------- étiquettes HTML ---------- */
K.Label = class {
  constructor(view, html, cls) {
    this.el = document.createElement('div');
    this.el.className = 'lbl' + (cls ? ' ' + cls : '');
    view.layer.appendChild(this.el);
    this.p = V3(); this.on = true; this.h = null; this.s = ''; this.dx = 0; this.dy = 0;
    view.labels.push(this); this.v = view;
    if (html != null) this.set(html);
  }
  set(html) { if (html !== this.h) { this.h = html; this.el.innerHTML = html; } return this; }
  tex(s) { return this.set(K.tex(s)); }
  at(p, dx = 0, dy = 0) { this.p.copy(p); this.dx = dx; this.dy = dy; return this; }
  show(b) { this.on = !!b; return this; }
};

/* ---------- lumières ---------- */
K.lights = (s, zUp) => {
  const h = new T.HemisphereLight(0xffffff, 0x8d9bb0, 1.05);
  if (zUp) h.position.set(0, 0, 1);
  s.add(h);
  const d = new T.DirectionalLight(0xffffff, 1.55);
  d.position.set(...(zUp ? [3, -4, 7] : [3, 7, 5]));
  s.add(d);
  const f = new T.DirectionalLight(0xffffff, .5);
  f.position.set(...(zUp ? [-6, 4, 2] : [-6, 2, -4]));
  s.add(f);
};

/* ---------- vue 3D ---------- */
K.io = new IntersectionObserver(es => {
  for (const e of es) {
    const v = e.target.__view; if (!v) continue;
    v.vis = e.isIntersecting; v.seen = performance.now();
    if (v.vis) { v.mk(); v.dirty = true; }
  }
}, { rootMargin: '250px 0px' });

K.View = class {
  constructor(el, o = {}) {
    this.el = el; this.o = o; el.__view = this;
    this.zUp = (o.up || 'z') === 'z';
    this.s = new T.Scene(); this.ov = new T.Scene();
    this.cam = new T.PerspectiveCamera(o.fov || 30, 1.4, .05, 300);
    if (this.zUp) this.cam.up.set(0, 0, 1);
    this.tg = V3(...(o.target || [0, 0, 0]));
    this.az0 = this.az = o.az ?? -1.2;
    this.el0 = this.elv = o.elev ?? .45;
    this.d = o.dist ?? 8; this.asp = o.aspect || 1.4; this.fitK = 1;
    this.auto = o.auto || 0;
    this.t = 0; this.labels = []; this.dirty = true; this.r = null; this.vis = false; this.seen = 0; this.w = 0; this.h = 0;
    this.layer = document.createElement('div'); this.layer.className = 'lyr';
    el.appendChild(this.layer);
    K.lights(this.s, this.zUp); K.lights(this.ov, this.zUp);
    this.bind();
    K.all.push(this);
    if (!K.ok) this.fail(); else K.io.observe(el);
  }
  add(...a) { this.s.add(...a); return this; }
  top(...a) { this.ov.add(...a); return this; }
  bind() {
    const el = this.el;
    el.addEventListener('pointerdown', e => {
      if (e.button) return;
      this.drag = { x: e.clientX, y: e.clientY, id: e.pointerId }; this.auto = 0;
      try { el.setPointerCapture(e.pointerId); } catch (_) {}
      el.classList.add('grab');
    });
    el.addEventListener('pointermove', e => {
      const d = this.drag; if (!d || d.id !== e.pointerId) return;
      this.az -= (e.clientX - d.x) * .008;
      this.elv = Math.min(1.45, Math.max(-.3, this.elv + (e.clientY - d.y) * .006));
      d.x = e.clientX; d.y = e.clientY; this.dirty = true;
    });
    const end = () => { this.drag = null; el.classList.remove('grab'); };
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => el.addEventListener(n, end));
    el.addEventListener('dblclick', () => { this.az = this.az0; this.elv = this.el0; this.dirty = true; });
  }
  mk() {
    if (this.r || !K.ok || this.dead) return;
    if (K.live.length >= K.MAX) {
      const old = K.live.filter(v => !v.vis).sort((a, b) => a.seen - b.seen)[0];
      if (old) old.drop();
    }
    try {
      const r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
      r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      r.outputEncoding = T.sRGBEncoding;
      r.autoClear = false; r.setClearColor(0x000000, 0);
      r.domElement.addEventListener('webglcontextlost', ev => { ev.preventDefault(); if (this.r && this.r.domElement === ev.target) this.lost = true; });
      this.el.insertBefore(r.domElement, this.el.firstChild);
      this.r = r; this.w = 0; this.h = 0; this.dirty = true;
      K.live.push(this);
    } catch (e) { this.fail(); }
  }
  drop() {
    if (!this.r) return;
    const r = this.r; this.r = null;
    const i = K.live.indexOf(this); if (i >= 0) K.live.splice(i, 1);
    try { r.dispose(); r.forceContextLoss(); } catch (e) {}
    r.domElement.remove();
  }
  fail(msg) {
    this.dead = true;
    if (this.el.querySelector('.fail')) return;
    const d = document.createElement('div'); d.className = 'fail';
    d.textContent = msg || 'La vue 3D ne peut pas s’afficher sur cet appareil (WebGL indisponible). Le texte et les calculs restent valables.';
    this.el.appendChild(d);
  }
  size() {
    const w = this.el.clientWidth, h = this.el.clientHeight;
    if (!w || !h) return false;
    if (w !== this.w || h !== this.h) {
      this.w = w; this.h = h;
      this.r.setSize(w, h, false);
      this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
      this.fitK = Math.max(1, Math.pow(this.asp / this.cam.aspect, .85));
      this.dirty = true;
    }
    return true;
  }
  place() {
    const c = Math.cos(this.elv), d = this.d * this.fitK, t = this.tg;
    if (this.zUp) this.cam.position.set(t.x + d * c * Math.cos(this.az), t.y + d * c * Math.sin(this.az), t.z + d * Math.sin(this.elv));
    else this.cam.position.set(t.x + d * c * Math.sin(this.az), t.y + d * Math.sin(this.elv), t.z + d * c * Math.cos(this.az));
    this.cam.lookAt(t);
  }
  frame(dt) {
    if (this.lost) { this.lost = false; this.drop(); this.mk(); return; }
    const anim = !!this.o.anim && !K.reduce;
    if (anim) this.t += dt;
    if (this.auto && !K.reduce) { this.az += this.auto * dt; this.dirty = true; }
    if (!this.size()) return;
    if (!anim && !this.dirty) return;
    if (this.o.update) this.o.update(this.t, dt);
    this.dirty = false;
    this.place();
    const r = this.r;
    r.clear(); r.render(this.s, this.cam); r.clearDepth(); r.render(this.ov, this.cam);
    this.lab();
  }
  lab() {
    const w = this.w, h = this.h, p = K._p || (K._p = V3());
    for (const l of this.labels) {
      let s = 'none';
      if (l.on) {
        p.copy(l.p).project(this.cam);
        if (p.z < 1 && p.z > -1) s = 'translate(' + ((p.x * .5 + .5) * w + l.dx).toFixed(1) + 'px,' + ((-p.y * .5 + .5) * h + l.dy).toFixed(1) + 'px) translate(-50%,-50%)';
      }
      if (s !== l.s) {
        l.s = s;
        if (s === 'none') l.el.style.display = 'none';
        else { l.el.style.display = ''; l.el.style.transform = s; }
      }
    }
  }
};

let last = performance.now();
const loop = now => {
  const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now;
  for (const v of K.all) {
    if (v.vis && v.r) {
      try { v.frame(dt); }
      catch (e) { console.error(e); v.vis = false; v.drop(); v.fail('Cette vue 3D a rencontré une erreur. Le reste de la page fonctionne.'); }
    }
  }
  requestAnimationFrame(loop);
};
requestAnimationFrame(loop);

/* ---------- aides de construction ---------- */
K.mesh = (geo, mat, x = 0, y = 0, z = 0) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); return m; };
K.box = (sx, sy, sz, mat, x = 0, y = 0, z = 0) => K.mesh(new T.BoxGeometry(sx, sy, sz), mat, x, y, z);
K.cylX = (r, len, mat, x = 0, y = 0, z = 0, seg = 36, open = false) => { const g = new T.CylinderGeometry(r, r, len, seg, 1, open); g.rotateZ(-Math.PI / 2); return K.mesh(g, mat, x, y, z); };
K.cylY = (r, len, mat, x = 0, y = 0, z = 0, seg = 36, open = false) => K.mesh(new T.CylinderGeometry(r, r, len, seg, 1, open), mat, x, y, z);
K.cylZ = (r, len, mat, x = 0, y = 0, z = 0, seg = 36, open = false) => { const g = new T.CylinderGeometry(r, r, len, seg, 1, open); g.rotateX(Math.PI / 2); return K.mesh(g, mat, x, y, z); };
K.ball = (r, mat, x = 0, y = 0, z = 0) => { const m = new T.Mesh(K.geo.sph, mat); m.scale.setScalar(r); m.position.set(x, y, z); return m; };
K.line = (pts, mat) => { const l = new T.Line(new T.BufferGeometry().setFromPoints(pts), mat); if (mat.isLineDashedMaterial) l.computeLineDistances(); return l; };
K.setLine = (l, pts) => {
  const a = l.geometry.attributes.position;
  if (!a || a.count !== pts.length) { l.geometry.dispose(); l.geometry = new T.BufferGeometry().setFromPoints(pts); }
  else { pts.forEach((p, i) => a.setXYZ(i, p.x, p.y, p.z)); a.needsUpdate = true; l.geometry.computeBoundingSphere(); }
  if (l.material.isLineDashedMaterial) l.computeLineDistances();
};
K.grid = (size, step, zUp, at = 0) => {
  const pos = [], n = Math.round(size / step);
  for (let i = -n; i <= n; i++) { const a = i * step; pos.push(-size, a, 0, size, a, 0, a, -size, 0, a, size, 0); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  if (!zUp) g.rotateX(-Math.PI / 2);
  const m = new T.LineSegments(g, K.mat('grid', { line: true }));
  if (zUp) m.position.z = at; else m.position.y = at;
  return m;
};
let blobTex = null;
K.blob = (w, h, zUp, at = 0, op = .26) => {
  if (!blobTex) {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 6, 64, 64, 63);
    g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    blobTex = new T.CanvasTexture(c);
  }
  const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: blobTex, transparent: true, opacity: op, depthWrite: false, color: 0x0a1530 }));
  if (!zUp) m.rotation.x = -Math.PI / 2;
  if (zUp) m.position.z = at; else m.position.y = at;
  m.renderOrder = -1;
  return m;
};
let hatchImg = null;
K.hatch = (w, h) => {
  if (!hatchImg) {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const x = c.getContext('2d'); x.strokeStyle = '#fff'; x.lineWidth = 3;
    for (let i = -64; i <= 128; i += 16) { x.beginPath(); x.moveTo(i, 64); x.lineTo(i + 64, 0); x.stroke(); }
    hatchImg = c;
  }
  const t = new T.CanvasTexture(hatchImg); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(w / .28, h / .28);
  const m = new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false });
  m.userData.key = 'hatch'; mats.push(m); K.paint(m);
  return new T.Mesh(new T.PlaneGeometry(w, h), m);
};
/* trièdre (repère) avec étiquettes */
K.axes = (view, o = {}) => {
  const len = o.len ?? 1.2, org = o.at ? o.at.clone() : V3();
  const mat = K.mat('mute');
  const g = new T.Group(), names = ['x', 'y', 'z'], dirs = [V3(1, 0, 0), V3(0, 1, 0), V3(0, 0, 1)];
  const labels = [];
  dirs.forEach((d, i) => {
    if (o.only && !o.only.includes(names[i])) return;
    const a = new K.Arrow(mat, { r: .011, hr: .042, hl: .13 });
    a.set(org, d.clone().multiplyScalar(len)); g.add(a.g);
    labels.push(new K.Label(view, K.tex('\\vec ' + names[i]), 'ax').at(org.clone().addScaledVector(d, len + .17)));
  });
  (o.top ? view.ov : view.s).add(g);
  g.userData.labels = labels;
  return g;
};
K.dot = (mat, r = .055) => { const m = new T.Mesh(K.geo.sph, mat); m.scale.setScalar(r); return m; };
}
}
