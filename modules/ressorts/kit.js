/* kit.js — outils communs du guide : thème, boucle d'animation, moteur 3D partagé, balayages (fils, lames), dessin 2D, graphes
   Un seul contexte WebGL pour toute la page : chaque vue est rendue dans ce contexte puis recopiée dans son propre canvas 2D. */
{
const T = window.THREE;
const K = window.K = {};
K.T = T;
K.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
K.$ = (s, r = document) => r.querySelector(s);
K.$$ = (s, r = document) => [...r.querySelectorAll(s)];
K.safe = (n, f) => { try { return f(); } catch (e) { console.error('[' + n + ']', e); } };
K.clamp = (x, a, b) => Math.max(a, Math.min(b, x));
K.lerp = (a, b, t) => a + (b - a) * t;
K.smooth = (a, b, x) => { const t = K.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
K.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const TAU = Math.PI * 2;

/* ---------- nombres à la française ---------- */
K.fr = (x, d = 2) => (!isFinite(x) ? '—' : (Math.abs(x) < 1e-12 ? 0 : x).toLocaleString('fr-FR', { minimumFractionDigits: 0, maximumFractionDigits: d }));
K.fx = (x, d = 1) => (!isFinite(x) ? '—' : (Math.abs(x) < 1e-12 ? 0 : x).toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d }));
/* 3 chiffres significatifs, sans notation scientifique */
K.sg = (x, n = 3) => { if (!isFinite(x)) return '—'; if (!x) return '0'; const e = Math.floor(Math.log10(Math.abs(x))), d = K.clamp(n - 1 - e, 0, 6); return K.fr(+x.toFixed(d), d); };

/* ---------- lettres des figures : « F_1 = 12 N » → suites [texte, 0 droit | 1 indice | 2 lettre de formule] ---------- */
const USB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', 'ₑ': 'e', 'ₙ': 'n', 'ₐ': 'a', 'ₘ': 'm', 'ᵢ': 'i', 'ₜ': 't' };
K.runs = s => { const R = [], push = (t, k) => { if (t) R.push([t, k]); }; let i = 0, buf = ''; s = String(s); const sep = /[\s\u00a0\u202f(,=/×·]/, end = /[\s\u00a0\u202f),=/.:;·×]/;
  while (i < s.length) { const c = s[i], p = s[i - 1]; if (/[A-Za-zα-ορ-ωΔ]/.test(c) && (!p || sep.test(p))) { let j = i + 1, sb = ''; if (s[j] === '_') { if (s[j + 1] === '{') { const e = s.indexOf('}', j); sb = s.slice(j + 2, e); j = e + 1; } else { sb = s[j + 1]; j += 2; } } else while (USB[s[j]]) sb += USB[s[j++]]; const q = s[j], unit = !sb && (/\d[\s\u00a0\u202f]$/.test(s.slice(0, i)) || (p === '(' && (q === ')' || c === 'N'))); if ((!q || end.test(q)) && !unit && !(!sb && /[ay]/.test(c))) { push(buf, 0); buf = ''; push(c, 2); push(sb, 1); i = j; continue; } } buf += c; i++; } push(buf, 0); return R; };

/* ---------- couleurs du thème ---------- */
const probe = document.createElement('span'); probe.setAttribute('aria-hidden', 'true');
probe.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;visibility:hidden';
document.body.appendChild(probe);
let cc = {};
K.css = n => { if (cc[n]) return cc[n]; probe.style.color = 'rgb(1,2,3)'; probe.style.color = 'var(--' + n + ')'; return cc[n] = getComputedStyle(probe).color; };
K.onTheme = [];
const retheme = () => { cc = {}; K.views.forEach(v => { v.dirty = true; }); K.onTheme.forEach(f => K.safe('thème', f)); };
new MutationObserver(retheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', retheme); } catch (e) {}

/* ---------- boucle d'animation : seules les figures visibles tournent ---------- */
K.views = [];
const anims = [];
const io = new IntersectionObserver(es => { for (const e of es) { const a = e.target._an; if (a) { a.vis = e.isIntersecting; if (a.vis) a.dirty = true; } } }, { rootMargin: '80px' });
K.anim = (el, tick) => { const a = { el, tick, vis: false, dirty: true }; el._an = a; io.observe(el); anims.push(a); try { tick(0, 0); } catch (e) { console.error(e); } return a; };
let last = 0;
const loop = t => {
  const dt = last ? Math.min(.05, (t - last) / 1000) : 0; last = t;
  for (const a of anims) if (a.vis) { try { a.tick(dt, t / 1000); } catch (e) { if (!a.err) { a.err = 1; console.error(e); } } }
  requestAnimationFrame(loop);
};
requestAnimationFrame(loop);
K.size = (el, f) => { const o = new ResizeObserver(() => K.safe('taille', f)); o.observe(el); (K._ro = K._ro || []).push(o); return o; };

/* ---------- échelle de contrainte ---------- */
const hex = h => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];
const lin = c => c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4);
const lut = stops => { const A = new Float32Array(256 * 3), P = stops.map(([x, c]) => [x, hex(c).map(lin)]); for (let i = 0; i < 256; i++) { const x = i / 255; let k = 0; while (k < P.length - 2 && x > P[k + 1][0]) k++; const [a, ca] = P[k], [b, cb] = P[k + 1], t = K.clamp((x - a) / (b - a), 0, 1); for (let j = 0; j < 3; j++) A[i * 3 + j] = ca[j] + (cb[j] - ca[j]) * t; } return A; };
K.SEQ = [[0, '#b6c0ca'], [.1, '#b9c1c8'], [.34, '#ecd07c'], [.56, '#f6a422'], [.78, '#ea5420'], [1, '#c1121f']];
K.DIV = [[0, '#1d4fc4'], [.25, '#6d9fe8'], [.5, '#bcc5ce'], [.75, '#f3a340'], [1, '#cf2318']];
K.lutS = lut(K.SEQ); K.lutD = lut(K.DIV);
K.lutP = lut([[0, '#b6c0ca'], [1, '#b6c0ca']]);
K.grad = st => 'linear-gradient(90deg,' + st.map(([x, c]) => c + ' ' + x * 100 + '%').join(',') + ')';

/* ---------- moteur 3D partagé ---------- */
let R = null, envTex = null, glOK = null;
K.gl = () => {
  if (glOK !== null) return glOK;
  if (!T) return glOK = false;
  try {
    T.ColorManagement.legacyMode = false;
    R = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    R.setPixelRatio(1); R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.12;
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.setScissorTest(true); R.setClearColor(0, 0);
    /* studio : boîtes à lumière pour les reflets du métal */
    const s = new T.Scene(), box = new T.BoxGeometry(1, 1, 1);
    const add = (c, i, x, y, z, w, h, d) => { const m = new T.Mesh(box, new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.scale.set(w, h, d); s.add(m); };
    add('#7c8794', .62, 0, 0, 0, 24, 14, 24);
    add('#2a3038', .5, 0, -6.6, 0, 23, .1, 23);
    add('#ffffff', 7, 0, 6.6, 1, 9, .1, 6); add('#ffffff', 5, -11.5, 1.6, 3, .1, 6, 5); add('#eaf2ff', 4, 11.5, 2, -2, .1, 7, 3.4);
    add('#ffffff', 3.4, 3, 2, 11.5, 2.2, 8, .1); add('#fff4e2', 2.6, -4, 1, -11.5, 8, 5, .1); add('#10141a', 1, 5.5, 0, 11, 2.4, 10, .1); add('#10141a', 1, -11, 0, -5, .1, 10, 3);
    const pm = new T.PMREMGenerator(R); envTex = pm.fromScene(s, .025).texture; pm.dispose();
    R.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); });
    R.domElement.addEventListener('webglcontextrestored', () => K.views.forEach(v => { v.dirty = true; }));
    glOK = true;
  } catch (e) { console.error('WebGL', e); glOK = false; }
  return glOK;
};
const mats = {};
K.mat = (k, o) => mats[k] || (mats[k] = new T.MeshStandardMaterial(o));
K.M = {
  steel: () => K.mat('steel', { vertexColors: true, metalness: .9, roughness: .3, envMapIntensity: 1.15 }),
  plain: () => K.mat('plain', { color: '#c3ccd5', metalness: .85, roughness: .34 }),
  dark: () => K.mat('dark', { color: '#4b5561', metalness: .7, roughness: .42 }),
  plate: () => K.mat('plate', { color: '#e4e8ec', metalness: .25, roughness: .5 }),
  paint: c => K.mat('p' + c, { color: c, metalness: .05, roughness: .32, envMapIntensity: .9 }),
  rubber: () => K.mat('rubber', { vertexColors: true, metalness: 0, roughness: .62, envMapIntensity: .55 }),
  glass: () => K.mat('glass', { color: '#b9d6ee', metalness: 0, roughness: .08, transparent: true, opacity: .26, depthWrite: false, side: T.DoubleSide })
};

K.View = class {
  /* o : w,h = champ utile (mm) ; cy = hauteur visée ; th,ph = angles ; fov ; ground ; shadow */
  constructor(host, o = {}) {
    this.o = o = Object.assign({ fov: 24, th: .55, ph: 1.28, w: 100, h: 100, cx: 0, cy: 50, cz: 0, pmin: .35, pmax: 1.5, ground: true, gy: 0, drag: true, legend: null }, o);
    this.host = host; this.S = Math.max(o.w, o.h); this.th = o.th; this.ph = o.ph; this.dirty = true; this.zoom = 1;
    host.classList.add('vp');
    this.cv = document.createElement('canvas'); this.cv.setAttribute('aria-hidden', 'true'); this.g = this.cv.getContext('2d');
    host.prepend(this.cv);
    if (!K.gl()) { host.insertAdjacentHTML('beforeend', '<p class="fail">La vue 3D ne peut pas s’afficher sur cet appareil. Le cours reste complet sans elle.</p>'); this.off = true; return; }
    const S = this.S, sc = this.scene = new T.Scene(); sc.environment = envTex;
    this.cam = new T.PerspectiveCamera(o.fov, 1, S * .05, S * 60);
    const L = this.key = new T.DirectionalLight('#ffffff', 1.9); L.position.set(-S * .9, S * 2.3, S * 1.5); L.castShadow = true;
    L.shadow.mapSize.set(1024, 1024); const c = L.shadow.camera; c.left = c.bottom = -S * 1.1; c.right = c.top = S * 1.1; c.near = S * .3; c.far = S * 6; L.shadow.bias = -.0008; L.shadow.normalBias = S * .004; L.shadow.radius = 5;
    L.target.position.set(o.cx, o.cy * .6, o.cz); L.position.add(L.target.position); sc.add(L, L.target);
    const L2 = new T.DirectionalLight('#dfeaff', .5); L2.position.set(S, S * .6, -S); sc.add(L2);
    if (o.ground) { const g = new T.Mesh(new T.PlaneGeometry(S * 14, S * 14), new T.ShadowMaterial({ opacity: .2 })); g.rotation.x = -Math.PI / 2; g.position.y = o.gy - S * .001; g.receiveShadow = true; sc.add(g); }
    this.root = new T.Group(); sc.add(this.root);
    this.v = new T.Vector3();
    if (o.drag) this._drag();
    this.an = K.anim(host, (dt, t) => this.frame(dt, t));
    K.size(host, () => this._fit()); this._fit();
    K.views.push(this);
  }
  _fit() {
    const w = this.host.clientWidth, h = this.host.clientHeight; if (!w || !h) return;
    const p = Math.min(devicePixelRatio || 1, 2); this.W = w; this.H = h; this.p = p;
    const a = Math.round(w * p), b = Math.round(h * p); if (this.cv.width !== a || this.cv.height !== b) { this.cv.width = a; this.cv.height = b; }
    this.dirty = true;
  }
  _drag() {
    const h = this.host; let id = null, x = 0, y = 0;
    h.addEventListener('pointerdown', e => { if (e.target.closest('button,input,select,a')) return; id = e.pointerId; x = e.clientX; y = e.clientY; this.grab = true; h.classList.add('grab'); try { h.setPointerCapture(id); } catch (er) {} });
    h.addEventListener('pointermove', e => { if (e.pointerId !== id) return; const k = 5 / Math.max(260, this.W || 300); this.th -= (e.clientX - x) * k; if (e.pointerType === 'mouse' || Math.abs(e.clientY - y) < 40) this.ph = K.clamp(this.ph - (e.clientY - y) * k * .7, this.o.pmin, this.o.pmax); x = e.clientX; y = e.clientY; this.dirty = true; });
    const end = e => { if (e.pointerId === id) { id = null; this.grab = false; h.classList.remove('grab'); } };
    h.addEventListener('pointerup', end); h.addEventListener('pointercancel', end);
  }
  turn(dth, dph = 0) { this.th += dth; this.ph = K.clamp(this.ph + dph, this.o.pmin, this.o.pmax); this.dirty = true; }
  add(...m) { m.forEach(o => { o.traverse(x => { if (x.isMesh) { if (x.userData.noShadow) return; x.castShadow = true; x.receiveShadow = true; } }); this.root.add(o); }); return m[0]; }
  /* projection : mm → px CSS */
  px(x, y, z) { const v = this.v.set(x, y, z).project(this.cam); return [(v.x + 1) / 2 * this.W, (1 - v.y) / 2 * this.H]; }
  frame(dt, t) {
    if (this.off || !this.W) return;
    if (this.tick) this.tick(dt, t);
    if (this.dirty) { this.dirty = false; this.render(); }
  }
  place() {
    const o = this.o, f = Math.tan(o.fov * Math.PI / 360), asp = this.W / this.H;
    const r = Math.max(o.h / 2 / f, o.w / 2 / f / asp) * 1.12 * this.zoom, s = Math.sin(this.ph), c = this.cam;
    c.aspect = asp; c.position.set(o.cx + r * s * Math.sin(this.th), o.cy + r * Math.cos(this.ph), o.cz + r * s * Math.cos(this.th)); c.lookAt(o.cx, o.cy, o.cz); c.updateProjectionMatrix(); c.updateMatrixWorld();
  }
  render() {
    const w = this.cv.width, h = this.cv.height, el = R.domElement;
    if (el.width < w || el.height < h) R.setSize(Math.max(el.width, w), Math.max(el.height, h), false);
    this.place();
    const y = 0; R.setViewport(0, el.height - h - y, w, h); R.setScissor(0, el.height - h - y, w, h); R.clear(); R.render(this.scene, this.cam);
    const g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.drawImage(el, 0, 0, w, h, 0, 0, w, h);
    g.setTransform(this.p, 0, 0, this.p, 0, 0);
    if (this.over) this.over(new K.Pen(g, this), g);
  }
};

/* ---------- crayon 2D : flèches, cotes et étiquettes sur les vues 3D ---------- */
K.Pen = class {
  constructor(g, v) { this.g = g; this.v = v; g.lineCap = 'round'; g.lineJoin = 'round'; }
  p(a) { return a.length === 3 ? this.v.px(a[0], a[1], a[2]) : a; }
  line(a, b, c = 'ink', w = 1.4, dash) { const g = this.g, A = this.p(a), B = this.p(b); g.strokeStyle = K.css(c); g.lineWidth = w; g.setLineDash(dash || []); g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); g.stroke(); g.setLineDash([]); return this; }
  head(B, ux, uy, c, s) { const g = this.g; g.fillStyle = K.css(c); g.beginPath(); g.moveTo(B[0], B[1]); g.lineTo(B[0] - ux * s - uy * s * .42, B[1] - uy * s + ux * s * .42); g.lineTo(B[0] - ux * s + uy * s * .42, B[1] - uy * s - ux * s * .42); g.closePath(); g.fill(); }
  arrow(a, b, c = 'F', w = 4, s = 13) {
    const A = this.p(a), B = this.p(b), dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy); if (l < 3) return this; const ux = dx / l, uy = dy / l; s = Math.min(s, l * .7);
    this.line(A, [B[0] - ux * s * .8, B[1] - uy * s * .8], c, w); this.head(B, ux, uy, c, s); return this;
  }
  /* flèche à l'écran : part de (ou arrive à) un point 3D, longueur en px */
  push(tip, ux, uy, len, c = 'F', w = 4) { const B = this.p(tip); return this.arrow([B[0] - ux * len, B[1] - uy * len], B, c, w); }
  pull(from, ux, uy, len, c = 'F', w = 4) { const A = this.p(from); return this.arrow(A, [A[0] + ux * len, A[1] + uy * len], c, w); }
  arc(pts, c = 'M', w = 3.4, s = 12) { const g = this.g, P = pts.map(q => this.p(q)); if (P.length < 3) return this; g.strokeStyle = K.css(c); g.lineWidth = w; g.beginPath(); P.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.stroke(); const n = P.length - 1, m = Math.max(0, n - 3), dx = P[n][0] - P[m][0], dy = P[n][1] - P[m][1], l = Math.hypot(dx, dy) || 1; this.head([P[n][0] + dx / l * s * .5, P[n][1] + dy / l * s * .5], dx / l, dy / l, c, s); return this; }
  /* texte avec indices : « F_1 = 12 N » ou « L_{0} » */
  text(s, a, o = {}) {
    const g = this.g, A = this.p(a), z = Math.round((o.z || 15) * .86), w = 600, FT = [w + ' ' + z + 'px "IBM Plex Sans",system-ui,sans-serif', w + ' ' + Math.round(z * .7) + 'px "IBM Plex Sans",system-ui,sans-serif', 'italic 400 ' + Math.round(z * 1.2) + 'px Georgia,"Times New Roman",serif'], P = K.runs(s);
    let W = 0; P.forEach(q => { g.font = FT[q[1]]; q[2] = g.measureText(q[0]).width; W += q[2]; });
    let x = A[0] + (o.dx || 0), y = A[1] + (o.dy || 0); if (o.al === 'c') x -= W / 2; else if (o.al === 'r') x -= W;
    if (o.keep !== false) { x = K.clamp(x, 6, Math.max(6, this.v.W - W - 6)); y = K.clamp(y, z * .7, this.v.H - z * .5); }
    g.textBaseline = 'middle'; g.textAlign = 'left';
    if (o.tag) { const px = 7, h = z + 9; g.fillStyle = K.css(o.tag); g.beginPath(); const r = 4, X = x - px, Y = y - h / 2, WW = W + 2 * px; g.moveTo(X + r, Y); g.arcTo(X + WW, Y, X + WW, Y + h, r); g.arcTo(X + WW, Y + h, X, Y + h, r); g.arcTo(X, Y + h, X, Y, r); g.arcTo(X, Y, X + WW, Y, r); g.fill(); }
    let cx = x; P.forEach(q => { g.font = FT[q[1]]; const yy = q[1] === 1 ? y + z * .3 : y; if (!o.tag) { g.strokeStyle = K.css(o.halo || 'vp'); g.lineWidth = 4.5; g.lineJoin = 'round'; g.globalAlpha = .86; g.strokeText(q[0], cx, yy); g.globalAlpha = 1; } cx += q[2]; });
    cx = x; P.forEach(q => { g.font = FT[q[1]]; g.fillStyle = K.css(o.c || 'ink'); g.fillText(q[0], cx, q[1] === 1 ? y + z * .3 : y); cx += q[2]; });
    return W;
  }
  /* cote entre deux points, décalée de (ox,oy) px */
  dim(a, b, ox, oy, s, o = {}) {
    const A = this.p(a), B = this.p(b), C = [A[0] + ox, A[1] + oy], D = [B[0] + ox, B[1] + oy], c = o.c || 'mute'; const k = 1 + 5 / (Math.hypot(ox, oy) || 1);
    this.line(A, [A[0] + ox * k, A[1] + oy * k], c, 1); this.line(B, [B[0] + ox * k, B[1] + oy * k], c, 1);
    const dx = D[0] - C[0], dy = D[1] - C[1], l = Math.hypot(dx, dy); if (l < 2) return this; const ux = dx / l, uy = dy / l, sz = Math.min(8, l * .4);
    if (l > 18) { this.line(C, D, c, 1.2); this.head(D, ux, uy, c, sz); this.head(C, -ux, -uy, c, sz); } else { this.arrow([C[0] - ux * 16, C[1] - uy * 16], C, c, 1.2, 8); this.arrow([D[0] + ux * 16, D[1] + uy * 16], D, c, 1.2, 8); }
    const m = [(C[0] + D[0]) / 2, (C[1] + D[1]) / 2]; this.text(s, m, Object.assign({ al: Math.abs(uy) > .7 ? (ox < 0 ? 'r' : 'l') : 'c', dx: Math.abs(uy) > .7 ? (ox < 0 ? -9 : 9) : 0, dy: Math.abs(uy) > .7 ? 0 : (oy < 0 ? -12 : 13), c: o.tc || 'ink' }, o.t || {})); return this;
  }
  lead(a, ox, oy, s, o = {}) { const A = this.p(a), B = [A[0] + ox, A[1] + oy], g = this.g; this.line(A, B, o.lc || 'mute', 1.1); g.fillStyle = K.css(o.lc || 'mute'); g.beginPath(); g.arc(A[0], A[1], 2.6, 0, TAU); g.fill(); this.text(s, B, Object.assign({ al: ox < 0 ? 'r' : 'l', dx: ox < 0 ? -5 : 5 }, o)); return this; }
};

if (T) {
/* ---------- sections de fil ---------- */
K.round = (r, m = 14) => { const a = []; for (let j = 0; j <= m; j++) { const f = j / m * TAU, c = Math.cos(f), s = Math.sin(f); a.push([r * c, r * s, c, s, j / m]); } a.smooth = true; return a; };
/* rectangle w (suivant U) × h (suivant V), petits chanfreins */
K.rect = (w, h, e = .12) => {
  const b = Math.min(w, h) * e, x = w / 2, y = h / 2, P = [[x, -y + b], [x, y - b], [x - b, y], [-x + b, y], [-x, y - b], [-x, -y + b], [-x + b, -y], [x - b, -y]], a = [];
  for (let i = 0; i < 8; i++) { const p = P[i], q = P[(i + 1) % 8], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1, nx = dy / l, ny = -dx / l; a.push([p[0], p[1], nx, ny, i / 8], [q[0], q[1], nx, ny, (i + 1) / 8]); }
  a.smooth = false; return a;
};
/* ---------- balayage d'une section le long d'une ligne ---------- */
K.Sweep = class {
  constructor(n, sec, mat, o = {}) {
    this.n = n; this.sec = sec; const m = this.m = sec.length, N = n * m + 2 * (m + 1);
    this.P = new Float32Array(N * 3); this.N = new Float32Array(N * 3); this.C = new Float32Array(N * 3).fill(.6); this.U = o.uv ? new Float32Array(N * 2) : null;
    const id = []; const step = sec.smooth ? 1 : 2;
    for (let i = 0; i < n - 1; i++) for (let j = 0; j + 1 < m; j += step) { const a = i * m + j, b = a + 1, c = a + m, d = c + 1; id.push(a, b, c, b, d, c); }
    const c0 = n * m; for (let e = 0; e < 2; e++) { const s = c0 + e * (m + 1); for (let j = 0; j + 1 < m; j++) e ? id.push(s + m, s + j, s + j + 1) : id.push(s + m, s + j + 1, s + j); }
    const g = this.geo = new T.BufferGeometry();
    g.setAttribute('position', this.ap = new T.BufferAttribute(this.P, 3)); g.setAttribute('normal', this.an = new T.BufferAttribute(this.N, 3)); g.setAttribute('color', this.ac = new T.BufferAttribute(this.C, 3));
    if (this.U) g.setAttribute('uv', this.au = new T.BufferAttribute(this.U, 2));
    [this.ap, this.an, this.ac, this.au].forEach(a => a && a.setUsage(T.DynamicDrawUsage)); g.setIndex(id);
    this.mesh = new T.Mesh(g, mat); this.mesh.frustumCulled = false; this.lut = o.lut || K.lutS; this.flip = !!o.flip;
  }
  /* station i : centre p, axes u et v unitaires ; st(j) = contrainte relative 0…1 (ou nombre) ; k = échelle de section */
  put(i, px, py, pz, ux, uy, uz, vx, vy, vz, st, ku = 1, kv = 1, tw = 0, sv = 0) {
    const m = this.m, S = this.sec, P = this.P, N = this.N, C = this.C, L = this.lut, f = typeof st === 'function'; let o = i * m * 3;
    const ends = i === 0 ? 0 : i === this.n - 1 ? 1 : -1; let q = ends < 0 ? 0 : (this.n * m + ends * (m + 1)) * 3; const q0 = q;
    for (let j = 0; j < m; j++, o += 3) {
      const s = S[j], a = s[0] * ku, b = s[1] * kv;
      P[o] = px + ux * a + vx * b; P[o + 1] = py + uy * a + vy * b; P[o + 2] = pz + uz * a + vz * b;
      N[o] = ux * s[2] + vx * s[3]; N[o + 1] = uy * s[2] + vy * s[3]; N[o + 2] = uz * s[2] + vz * s[3];
      let t = f ? st(j, s) : st; t = t < 0 ? 0 : t > 1 ? 1 : t; const c = (t * 255 | 0) * 3; C[o] = L[c]; C[o + 1] = L[c + 1]; C[o + 2] = L[c + 2];
      if (this.U) { this.U[(i * m + j) * 2] = s[4] + tw; this.U[(i * m + j) * 2 + 1] = sv; }
      if (ends >= 0) { P[q] = P[o]; P[q + 1] = P[o + 1]; P[q + 2] = P[o + 2]; C[q] = C[o]; C[q + 1] = C[o + 1]; C[q + 2] = C[o + 2]; q += 3; }
    }
    if (ends >= 0) { P[q] = px; P[q + 1] = py; P[q + 2] = pz; C[q] = C[q - 3]; C[q + 1] = C[q - 2]; C[q + 2] = C[q - 1]; let tx = uy * vz - uz * vy, ty = uz * vx - ux * vz, tz = ux * vy - uy * vx; const k = ends ? 1 : -1; for (let j = 0, r = q0; j <= m; j++, r += 3) { N[r] = tx * k; N[r + 1] = ty * k; N[r + 2] = tz * k; } }
  }
  clampY(a, b) { const P = this.P; for (let i = 1; i < P.length; i += 3) { if (P[i] < a) P[i] = a; else if (P[i] > b) P[i] = b; } }
  done() { this.ap.needsUpdate = this.an.needsUpdate = this.ac.needsUpdate = true; if (this.au) this.au.needsUpdate = true; return this; }
};

/* ---------- hélice à extrémités rapprochées ----------
   o : R rayon moyen (ou R(u)), nt spires totales, dead spires mortes par bout, d hauteur du fil, L longueur, grind meulé, hand sens */
K.Helix = class {
  constructor(o, mat, opt) {
    this.o = o = Object.assign({ dead: 1, spt: 34, hand: 1, grind: true, w: 0 }, o);
    this.n = Math.round(o.nt * o.spt) + 1; const sec = o.sec || K.round(o.d / 2, o.seg || 14);
    this.sw = new K.Sweep(this.n, sec, mat || K.M.steel(), opt); this.mesh = this.sw.mesh;
    const W = this.W = new Float32Array(this.n), b = .22; let s = 0, p = 0;
    for (let i = 0; i < this.n; i++) { const u = o.nt * i / (this.n - 1), w = o.dead ? K.smooth(o.dead - b, o.dead + b, u) * (1 - K.smooth(o.nt - o.dead - b, o.nt - o.dead + b, u)) : 1; if (i) s += (w + p) / 2 * o.nt / (this.n - 1); p = w; W[i] = s; }
    this.y = new Float32Array(this.n);
  }
  /* L : longueur hors tout ; st : contrainte relative (moyenne du fil) ; fn.off(u,y) → [dx,dz] déport latéral ; fn.dy(u) */
  set(L, st = 0, fn = {}) {
    const o = this.o, n = this.n, d = o.d, H = o.grind ? L : L - d, y0 = o.grind ? 0 : d / 2, pa = d + (H - d * o.nt) / (this.W[n - 1] || 1);
    const kc = this.kc || 1.18, R0 = typeof o.R === 'number' ? o.R : 0, h = o.hand, ph = o.ph || 0, sw = this.sw, shade = j => 0;
    for (let i = 0; i < n; i++) { const u = o.nt * i / (n - 1); this.y[i] = y0 + d * u + (pa - d) * this.W[i] + (fn.dy ? fn.dy(u / o.nt) : 0); }
    for (let i = 0; i < n; i++) {
      const u = o.nt * i / (n - 1), a = h * u * TAU + ph, c = Math.cos(a), s = Math.sin(a), Rr = R0 || o.R(u / o.nt), y = this.y[i], of = fn.off ? fn.off(u / o.nt, y) : null;
      const y2 = this.y[Math.min(n - 1, i + 1)], y1 = this.y[Math.max(0, i - 1)], dy = (y2 - y1) / ((Math.min(n - 1, i + 1) - Math.max(0, i - 1)) * o.nt / (n - 1) * TAU), l = Math.hypot(Rr, dy);
      const tx = -s * h * Rr / l, ty = dy / l, tz = c * h * Rr / l, ux = c, uz = s;          /* u radial, t tangent, v = t × u */
      let vx = ty * uz - 0, vy = tz * ux - tx * uz, vz = 0 - ty * ux; if (vy < 0) { vx = -vx; vy = -vy; vz = -vz; }
      const f = fn.st ? fn.st(u / o.nt) : 1, act = o.dead ? K.smooth(o.dead * .4, o.dead * 1.1, u) * (1 - K.smooth(o.nt - o.dead * 1.1, o.nt - o.dead * .4, u)) : 1, t0 = st * f * act;
      const col = this.flat != null ? this.flat : (st ? (j, q) => t0 * (1 - (kc - 1) * q[2] * .9) / kc * 1.0 : 0);
      sw.put(i, Rr * c + (of ? of[0] : 0), y, Rr * s + (of ? of[1] : 0), ux, 0, uz, vx, vy, vz, col);
    }
    if (o.grind) sw.clampY(0, L); sw.done();
  }
};

/* repères transportés le long d'une polyligne (crochets, raccords) */
K.frames = (P, u0) => {
  const n = P.length, F = []; let u = u0.slice();
  for (let i = 0; i < n; i++) {
    const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)]; let t = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; const l = Math.hypot(...t) || 1; t = t.map(x => x / l);
    const k = u[0] * t[0] + u[1] * t[1] + u[2] * t[2]; u = [u[0] - k * t[0], u[1] - k * t[1], u[2] - k * t[2]]; const m = Math.hypot(...u) || 1; u = u.map(x => x / m);
    F.push([t, u.slice(), [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]]]);
  }
  return F;
};
/* Catmull-Rom rééchantillonné */
K.spline = (Q, n) => { const c = new T.CatmullRomCurve3(Q.map(q => new T.Vector3(...q)), false, 'centripetal'); return c.getSpacedPoints(n - 1).map(v => [v.x, v.y, v.z]); };

/* petites pièces */
K.cyl = (r, h, mat, o = {}) => { const m = new T.Mesh(new T.CylinderGeometry(o.r2 ?? r, r, h, o.s || 48, 1, !!o.open), mat); m.position.set(o.x || 0, (o.y || 0) + h / 2, o.z || 0); return m; };
K.box = (w, h, d, mat, x = 0, y = 0, z = 0) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); return m; };
/* disque percé ou plein, arêtes adoucies, posé entre y et y+h */
/* tournage : profil [r,y] → solide de révolution, arêtes vives et pourtour lisse */
K.lathe = (P, mat, seg = 72) => {
  const pos = [], nor = [], id = []; let b = 0;
  for (let k = 0; k + 1 < P.length; k++) { const [r0, y0] = P[k], [r1, y1] = P[k + 1], dr = r1 - r0, dy = y1 - y0, l = Math.hypot(dr, dy); if (l < 1e-6) continue; const nr = dy / l, ny = -dr / l;
    for (let i = 0; i <= seg; i++) { const a = i / seg * TAU, c = Math.cos(a), s = Math.sin(a); pos.push(r0 * c, y0, r0 * s, r1 * c, y1, r1 * s); nor.push(nr * c, ny, nr * s, nr * c, ny, nr * s); if (i < seg) { const q = b + i * 2; id.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } } b += (seg + 1) * 2; }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setIndex(id); return new T.Mesh(g, mat);
};
/* disque plein ou percé, arêtes chanfreinées, posé entre y et y+h */
K.disc = (r, h, mat, o = {}) => { const e = Math.min(h * .22, r * .05), ri = o.ri || 0, P = [[ri, 0], [r - e, 0], [r, e], [r, h - e], [r - e, h], [ri, h]]; if (ri) P.push([ri, 0]); const m = K.lathe(P, mat, o.s || 72); m.position.y = o.y || 0; return m; };
}

/* ---------- ressort à spires vu de face, en SVG ---------- */
K.NS = 'http://www.w3.org/2000/svg';
K.el = (t, a, p) => { const e = document.createElementNS(K.NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
K.Coil = class {
  /* vertical par défaut ; o : D largeur, d fil, n spires, c couleur claire, b couleur arrière, o contour */
  constructor(p, o = {}) {
    this.o = o = Object.assign({ D: 40, d: 6, n: 6, c: 'var(--stl)', b: 'var(--stl2)', k: 'var(--ink)', lw: 1.3 }, o); this.g = K.el('g', {}, p);
    /* gb : brins arrière, gf : brins avant ; on peut glisser une tige entre les deux */
    const at = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }; this.gb = K.el('g', at, this.g); this.gf = K.el('g', at, this.g);
    const mk = (g, c, w) => K.el('path', { stroke: c, 'stroke-width': w }, g);
    this.b1 = mk(this.gb, o.k, o.d); this.b2 = mk(this.gb, o.b, o.d - 2 * o.lw); this.f = []; for (let i = 0; i <= o.n; i++) this.f.push([mk(this.gf, o.k, o.d), mk(this.gf, o.c, o.d - 2 * o.lw)]);
  }
  /* de (x,y0) à (x,y1) ; hz : horizontal */
  set(x, y0, y1, hz) {
    const o = this.o, r = o.D / 2 - o.d / 2, e = o.d / 2, a = y0 + e, b = y1 - e, p = (b - a) / o.n, q = (u, v) => hz ? v.toFixed(1) + ' ' + u.toFixed(1) : u.toFixed(1) + ' ' + v.toFixed(1); let B = '';
    const pf = [];
    for (let i = 0; i <= o.n; i++) { const y = a + i * p; if (i === 0) pf.push(`M${q(x - r, y)}L${q(x + r, y)}`); else if (i === o.n) pf.push(`M${q(x - r, y)}L${q(x + r, y)}`); else pf.push(`M${q(x - r, y - p * .25)}L${q(x + r, y + p * .25)}`); if (i < o.n) { const s = i === 0 ? y : y + p * .25, t = i + 1 === o.n ? y + p : y + p * .75; B += `M${q(x + r, s)}L${q(x - r, t)}`; } }
    this.b1.setAttribute('d', B); this.b2.setAttribute('d', B); pf.forEach((d, i) => { this.f[i][0].setAttribute('d', d); this.f[i][1].setAttribute('d', d); });
  }
  tint(c) { this.f.forEach(f => f[1].setAttribute('stroke', c)); }
};

/* ---------- graphe cartésien léger ----------
   spec : {x:{max,min,lab,u}, y:{max,min,lab,u}, h, draw(api)} ; api : X(),Y(), path(), line(), dot(), text(), area() ; onPick(x) pour régler au doigt */
K.Chart = class {
  constructor(host, spec) { this.host = host; this.s = Object.assign({ h: 240, ml: 46, mr: 14, mt: 21, mb: 34 }, spec); this.svg = K.el('svg', { role: 'img', 'aria-label': spec.label || 'Graphe' }, host); this.svg.style.height = this.s.h + 'px';
    K.size(host, () => this.draw()); if (spec.onPick) { let on = false; const f = e => { const r = this.svg.getBoundingClientRect(), x = this.x0 + (e.clientX - r.left - this.s.ml) / (this.W - this.s.ml - this.s.mr) * (this.x1 - this.x0); spec.onPick(K.clamp(x, this.x0, this.x1)); }; this.svg.style.touchAction = 'pan-y'; this.svg.style.cursor = 'ew-resize'; this.svg.addEventListener('pointerdown', e => { on = true; try { this.svg.setPointerCapture(e.pointerId); } catch (er) {} f(e); }); this.svg.addEventListener('pointermove', e => on && f(e)); ['pointerup', 'pointercancel'].forEach(n => this.svg.addEventListener(n, () => { on = false; })); } }
  nice(a, b, n) { const r = (b - a) / n, e = Math.pow(10, Math.floor(Math.log10(r))), f = r / e, s = (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * e, o = []; for (let v = Math.ceil(a / s - 1e-9) * s; v <= b + s * 1e-6; v += s) o.push(Math.abs(v) < s * 1e-6 ? 0 : v); return [o, s]; }
  draw() {
    const s = this.s, W = this.W = this.host.clientWidth, H = s.h; if (!W) return; const x = s.x, y = s.y, x0 = this.x0 = x.min || 0, x1 = this.x1 = x.max, y0 = y.min || 0, y1 = y.max;
    const X = this.X = v => s.ml + (v - x0) / (x1 - x0) * (W - s.ml - s.mr), Y = this.Y = v => H - s.mb - (v - y0) / (y1 - y0) * (H - s.mt - s.mb);
    let h = ''; const [tx, sx] = this.nice(x0, x1, Math.max(2, Math.round(W / 90))), [ty, sy] = this.nice(y0, y1, 4), dx = sx < 1 ? (sx < .1 ? 2 : 1) : 0, dy = sy < 1 ? (sy < .1 ? 2 : 1) : 0;
    ty.forEach(v => { h += `<line class="gr" x1="${s.ml}" x2="${W - s.mr}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}"/>${y.tk === false ? '' : `<text class="tk" x="${s.ml - 7}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end">${K.fr(v, dy)}</text>`}`; });
    if (x.tk !== false) tx.forEach(v => { h += `<text class="tk" x="${X(v).toFixed(1)}" y="${H - s.mb + 16}" text-anchor="middle">${K.fr(v, dx)}</text>`; });
    h += `<line class="ax" x1="${s.ml}" x2="${W - s.mr}" y1="${Y(Math.max(0, y0)).toFixed(1)}" y2="${Y(Math.max(0, y0)).toFixed(1)}"/><line class="ax" x1="${X(x.ax ?? Math.max(0, x0)).toFixed(1)}" x2="${X(x.ax ?? Math.max(0, x0)).toFixed(1)}" y1="${s.mt}" y2="${H - s.mb}"/>`;
    h += `<text class="al" x="${W - s.mr}" y="${H - 3}" text-anchor="end">${K.sub(x.lab)}</text><text class="al" x="${s.ml + 6}" y="${s.mt - 7}">${K.sub(y.lab)}</text>`;
    const cl = 'c' + (this.id = this.id || (K._c = (K._c || 0) + 1)); h += `<clipPath id="${cl}"><rect x="${s.ml}" y="${s.mt - 2}" width="${W - s.ml - s.mr + 4}" height="${H - s.mt - s.mb + 2}"/></clipPath>`;
    const api = {
      X, Y, W, H, clip: k => `<g clip-path="url(#${cl})">${k}</g>`,
      fn: (f, a, b, c = 'l', n = 80) => { let d = ''; for (let i = 0; i <= n; i++) { const v = a + (b - a) * i / n; d += (i ? 'L' : 'M') + X(v).toFixed(1) + ' ' + Y(f(v)).toFixed(1); } return `<path class="${c}" d="${d}"/>`; },
      pts: (P, c = 'l') => `<path class="${c}" d="${P.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('')}"/>`,
      area: (f, a, b, c = 'a', n = 60) => { let d = 'M' + X(a).toFixed(1) + ' ' + Y(0).toFixed(1); for (let i = 0; i <= n; i++) { const v = a + (b - a) * i / n; d += 'L' + X(v).toFixed(1) + ' ' + Y(f(v)).toFixed(1); } return `<path class="${c}" d="${d}L${X(b).toFixed(1)} ${Y(0).toFixed(1)}Z"/>`; },
      line: (a, b, c, d, k = 'd') => `<line class="${k}" x1="${X(a).toFixed(1)}" y1="${Y(b).toFixed(1)}" x2="${X(c).toFixed(1)}" y2="${Y(d).toFixed(1)}"/>`,
      dot: (a, b, k = 'p', r = 6) => `<circle class="${k}" cx="${X(a).toFixed(1)}" cy="${Y(b).toFixed(1)}" r="${r}"/>`,
      text: (t, a, b, o = {}) => `<text class="${o.k || 't'}" x="${(X(a) + (o.dx || 0)).toFixed(1)}" y="${(Y(b) + (o.dy || 0)).toFixed(1)}" text-anchor="${o.al || 'start'}">${t}</text>`
    };
    this.svg.innerHTML = h + (s.draw ? s.draw(api) : '');
  }
};
/* « F_1 » → tspan indice, pour les textes SVG */
K.sub = s => K.runs(s).map(([t, k]) => (k === 1 ? `<tspan dy="3.5" font-size="72%">${t}</tspan><tspan dy="-3.5">\u200b</tspan>` : k === 2 ? `<tspan class="lt">${t}</tspan>` : t)).join('');
}
