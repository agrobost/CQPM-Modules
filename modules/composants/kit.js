/* kit.js — outils communs du module : nombres, thème, animation, moteur 3D unique, crayon posé sur la 3D, SVG
   Un seul contexte WebGL pour toute la page : chaque vue y est rendue puis recopiée dans son canvas. */
{
const T = window.THREE, K = window.K = {}, TAU = Math.PI * 2;
K.T = T; K.TAU = TAU;
K.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
K.$ = (s, r = document) => r.querySelector(s);
K.$$ = (s, r = document) => [...r.querySelectorAll(s)];
K.safe = (n, f) => { try { return f(); } catch (e) { console.error('[' + n + ']', e); } };
K.clamp = (x, a, b) => Math.max(a, Math.min(b, x));
K.lerp = (a, b, t) => a + (b - a) * t;
K.smooth = (a, b, x) => { const t = K.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/* ---------- nombres à la française ---------- */
K.fr = (x, d = 2) => (!isFinite(x) ? '—' : (Math.abs(x) < 1e-12 ? 0 : x).toLocaleString('fr-FR', { maximumFractionDigits: d }));
K.fx = (x, d = 1) => (!isFinite(x) ? '—' : (Math.abs(x) < 1e-12 ? 0 : x).toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d }));
/* arrondi lisible : trois chiffres utiles au plus */
K.ar = (x, n = 3) => { if (!isFinite(x)) return '—'; if (!x) return '0'; const p = Math.pow(10, n - 1 - Math.floor(Math.log10(Math.abs(x)))); return (p >= 1 ? Math.round(x * p) / p : Math.round(x * p) / p).toLocaleString('fr-FR', { maximumFractionDigits: 4 }); };
K.u = (x, u, d = 0) => K.fr(x, d) + '\u00a0' + u;

/* ---------- couleurs du thème ---------- */
const probe = document.createElement('span'); probe.setAttribute('aria-hidden', 'true');
probe.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;visibility:hidden'; document.body.appendChild(probe);
let cc = {};
K.css = n => { if (n[0] === '#') return n; if (cc[n]) return cc[n]; probe.style.color = 'var(--' + n + ')'; return cc[n] = getComputedStyle(probe).color; };
K.onTheme = []; K.views = [];
const retheme = () => { cc = {}; K.views.forEach(v => { v.dirty = true; }); K.onTheme.forEach(f => K.safe('thème', f)); };
new MutationObserver(retheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', retheme); } catch (e) {}

/* ---------- boucle d'animation : seules les figures visibles tournent ---------- */
const anims = [];
const io = new IntersectionObserver(es => { for (const e of es) { const a = e.target._an; if (a) { a.vis = e.isIntersecting; if (a.vis && a.wake) a.wake(); } } }, { rootMargin: '80px' });
K.anim = (el, tick, wake) => { const a = { el, tick, wake, vis: false }; el._an = a; io.observe(el); anims.push(a); return a; };
let last = 0;
const loop = t => {
  const dt = last ? Math.min(.05, (t - last) / 1000) : 0; last = t;
  for (const a of anims) if (a.vis) { try { a.tick(dt, t / 1000); } catch (e) { if (!a.err) { a.err = 1; console.error(e); } } }
  requestAnimationFrame(loop);
};
requestAnimationFrame(loop);
const ros = [];
K.size = (el, f) => { const o = new ResizeObserver(() => K.safe('taille', f)); o.observe(el); ros.push(o); return o; };

/* ---------- SVG et petits morceaux d'interface ---------- */
K.NS = 'http://www.w3.org/2000/svg';
K.svg = (host, vb, label, cls = 'ds') => { const s = document.createElementNS(K.NS, 'svg'); s.setAttribute('viewBox', vb); s.setAttribute('role', 'img'); s.setAttribute('aria-label', label); s.setAttribute('class', cls); host.appendChild(s); return s; };
K.P = a => a.map((p, i) => (i ? 'L' : 'M') + (+p[0]).toFixed(2) + ' ' + (+p[1]).toFixed(2)).join('') + 'Z';
let nid = 0; K.id = p => p + (++nid);
/* curseur : <label> + valeur ; o : lab, min, max, step, val, fmt, on */
K.slider = (host, o) => {
  const id = K.id('c'), d = document.createElement('div'); d.className = 'cur';
  d.innerHTML = `<label for="${id}">${o.lab}</label><output for="${id}"></output><input type="range" id="${id}" min="${o.min}" max="${o.max}" step="${o.step || 1}" value="${o.val}">`;
  host.appendChild(d); const i = d.querySelector('input'), out = d.querySelector('output');
  const f = () => { const v = +i.value; out.innerHTML = o.fmt(v); i.setAttribute('aria-valuetext', out.textContent); return v; };
  i.addEventListener('input', () => { const v = f(); o.on && o.on(v); }); f();
  return { el: d, get: () => +i.value, set: v => { i.value = v; f(); }, input: i, redo: f };
};
/* choix : boutons côte à côte ; o : lab, opts [[valeur, texte]…], val, on */
K.choice = (host, o) => {
  const d = document.createElement('div'); d.className = 'seg'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', o.lab);
  let v = o.val; const B = o.opts.map(([k, t]) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = t; b.setAttribute('aria-pressed', k === v); b.addEventListener('click', () => { set(k); o.on && o.on(k); }); d.appendChild(b); return [k, b]; });
  const set = k => { v = k; B.forEach(([q, b]) => b.setAttribute('aria-pressed', q === k)); };
  host.appendChild(d); return { el: d, get: () => v, set };
};

/* ---------- moteur 3D partagé ---------- */
let R = null, envTex = null, glOK = null;
K.gl = () => {
  if (glOK !== null) return glOK;
  if (!T) return glOK = false;
  try {
    T.ColorManagement.legacyMode = false;
    R = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    R.setPixelRatio(1); R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.1;
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.setScissorTest(true); R.setClearColor(0, 0);
    /* studio de prise de vue : des boîtes à lumière pour les reflets du métal */
    const s = new T.Scene(), box = new T.BoxGeometry(1, 1, 1);
    const add = (c, i, x, y, z, w, h, d) => { const m = new T.Mesh(box, new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.scale.set(w, h, d); s.add(m); };
    add('#828a94', .6, 0, 0, 0, 24, 14, 24); add('#2c2f35', .5, 0, -6.6, 0, 23, .1, 23);
    add('#ffffff', 7, 0, 6.6, 1, 11, .1, 5); add('#ffffff', 4.6, -11.5, 1.6, 3, .1, 6, 5); add('#eef3ff', 3.6, 11.5, 2, -2, .1, 7, 3.4);
    add('#ffffff', 3.2, 3, 2.6, 11.5, 3, 6, .1); add('#fff2e0', 2.6, -4, 1, -11.5, 8, 5, .1); add('#111318', 1, 6.5, 0, 11, 2.4, 10, .1); add('#111318', 1, -11, 0, -5, .1, 10, 3);
    const pm = new T.PMREMGenerator(R); envTex = pm.fromScene(s, .025).texture; pm.dispose();
    R.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); });
    R.domElement.addEventListener('webglcontextrestored', () => K.views.forEach(v => { v.dirty = true; }));
    glOK = true;
  } catch (e) { console.warn('3D indisponible', e); glOK = false; }
  return glOK;
};
/* matières : une seule clé pour toutes les vues */
const mats = {};
const mk = (k, o) => mats[k] || (mats[k] = new T.MeshStandardMaterial(Object.assign({ side: T.DoubleSide }, o)));
K.M = {
  acier: () => mk('acier', { color: '#c4cad1', metalness: .9, roughness: .27, envMapIntensity: 1.1 }),
  poli: () => mk('poli', { color: '#dfe4ea', metalness: 1, roughness: .1, envMapIntensity: 1.25 }),
  arbre: () => mk('arbre', { color: '#8fb0d6', metalness: .78, roughness: .33, envMapIntensity: 1.05 }),
  pignon: () => mk('pignon', { color: '#7a9fcb', metalness: .7, roughness: .4 }),
  fonte: () => mk('fonte', { color: '#9ba0a6', metalness: .28, roughness: .62, envMapIntensity: .8 }),
  laiton: () => mk('laiton', { color: '#d9a93a', metalness: .88, roughness: .26, envMapIntensity: 1.15 }),
  noir: () => mk('noir', { color: '#23252a', metalness: 0, roughness: .6, envMapIntensity: .5 }),
  sombre: () => mk('sombre', { color: '#3a3e45', metalness: .72, roughness: .4 }),
  moteur: () => mk('moteur', { color: '#6f7680', metalness: .35, roughness: .5, envMapIntensity: .9 }),
  trou: () => mk('trou', { color: '#17181b', metalness: 0, roughness: 1, envMapIntensity: .1 }),
  coupe: c => mk('coupe' + c, { color: c, metalness: .05, roughness: .85, envMapIntensity: .55 }),
  teinte: (c, m = .1, r = .45) => mk('t' + c + m + r, { color: c, metalness: m, roughness: r }),
  verre: () => mk('verre', { color: '#b7c6d6', metalness: 0, roughness: .1, transparent: true, opacity: .22, depthWrite: false })
};

K.View = class {
  /* o : label ; w,h = champ utile (mm) ; cx,cy,cz = point visé ; th,ph = angles ; ground, gy ; tick ; over ; pick */
  constructor(host, o = {}) {
    this.o = o = Object.assign({ fov: 20, th: .5, ph: 1.2, w: 100, h: 100, cx: 0, cy: 0, cz: 0, pmin: .3, pmax: 1.55, ground: true, gy: -50, label: 'Vue en 3D' }, o);
    this.host = host; this.S = o.S || Math.max(o.w, o.h); this.th = o.th; this.ph = o.ph; this.dirty = true;
    this.c = [o.cx, o.cy, o.cz, o.w, o.h]; this.to = null;
    host.classList.add('v3'); host.tabIndex = 0; host.setAttribute('role', 'img'); host.setAttribute('aria-label', o.label + '. Les flèches du clavier font tourner la vue.');
    this.cv = document.createElement('canvas'); this.cv.setAttribute('aria-hidden', 'true'); this.g = this.cv.getContext('2d'); host.prepend(this.cv);
    if (!K.gl()) { host.classList.add('sans3d'); host.insertAdjacentHTML('beforeend', '<p class="fail">La vue 3D ne peut pas s’afficher sur cet appareil. Le cours et les coupes restent complets sans elle.</p>'); this.off = true; this.scene = null; this.root = T ? new T.Group() : null; return; }
    const S = this.S, sc = this.scene = new T.Scene(); sc.environment = envTex;
    this.cam = new T.PerspectiveCamera(o.fov, 1, S * .05, S * 60);
    const L = new T.DirectionalLight('#ffffff', 1.75); L.position.set(-S * .8 + o.cx, S * 2.2, S * 1.6); L.castShadow = true; L.shadow.mapSize.set(1024, 1024);
    const c = L.shadow.camera, q = S * .9; c.left = c.bottom = -q; c.right = c.top = q; c.near = S * .2; c.far = S * 7; L.shadow.bias = -.0008; L.shadow.normalBias = S * .0025; L.shadow.radius = 5;
    L.target.position.set(o.cx, o.gy, 0); sc.add(L, L.target);
    const L2 = new T.DirectionalLight('#dfe8ff', .5); L2.position.set(S, S * .5, -S); sc.add(L2);
    if (o.ground) { const g = new T.Mesh(new T.PlaneGeometry(S * 16, S * 16), new T.ShadowMaterial({ opacity: .2 })); g.rotation.x = -Math.PI / 2; g.position.y = o.gy; g.receiveShadow = true; sc.add(g); }
    this.root = new T.Group(); sc.add(this.root); this.v = new T.Vector3(); this.ray = new T.Raycaster();
    this._drag(); K.anim(host, (dt, t) => this.frame(dt, t), () => { this.dirty = true; });
    K.size(host, () => this._fit()); this._fit(); K.views.push(this);
  }
  _fit() { const w = this.host.clientWidth, h = this.host.clientHeight; if (!w || !h) return; const p = Math.min(devicePixelRatio || 1, 2); this.W = w; this.H = h; this.p = p; const a = Math.round(w * p), b = Math.round(h * p); if (this.cv.width !== a || this.cv.height !== b) { this.cv.width = a; this.cv.height = b; } this.dirty = true; }
  _drag() {
    const h = this.host; let id = null, x = 0, y = 0, mv = 0;
    h.addEventListener('pointerdown', e => { if (e.target.closest('button,input,select,a')) return; id = e.pointerId; x = e.clientX; y = e.clientY; mv = 0; h.classList.add('tient'); });
    h.addEventListener('pointermove', e => { if (e.pointerId !== id) return; const dx = e.clientX - x, dy = e.clientY - y; mv += Math.abs(dx) + Math.abs(dy); if (mv > 5) { try { h.setPointerCapture(id); } catch (er) {} } this.turn(-dx * 5 / Math.max(300, this.W || 300), e.pointerType === 'mouse' ? -dy * .008 : 0); x = e.clientX; y = e.clientY; });
    const end = e => { if (e.pointerId !== id) return; id = null; h.classList.remove('tient'); if (mv < 6 && e.type === 'pointerup' && this.o.pick) { const r = h.getBoundingClientRect(); this.pick(e.clientX - r.left, e.clientY - r.top); } };
    h.addEventListener('pointerup', end); h.addEventListener('pointercancel', end);
    h.addEventListener('keydown', e => { if (e.target !== h) return; const k = { ArrowLeft: [.18, 0], ArrowRight: [-.18, 0], ArrowUp: [0, -.12], ArrowDown: [0, .12] }[e.key]; if (k) { e.preventDefault(); this.turn(...k); } });
  }
  turn(a, b = 0) { this.th += a; this.ph = K.clamp(this.ph + b, this.o.pmin, this.o.pmax); this.dirty = true; }
  pick(x, y) { this.place(); this.ray.setFromCamera({ x: x / this.W * 2 - 1, y: 1 - y / this.H * 2 }, this.cam); const H = this.ray.intersectObjects(this.root.children, true).filter(q => { let o = q.object; while (o) { if (!o.visible) return false; o = o.parent; } return true; }); let r = null; for (const q of H) { let o = q.object; while (o && !o.userData.id) o = o.parent; if (o) { r = o.userData.id; break; } } this.o.pick(r); }
  add(...m) { m.forEach(o => { o.traverse(x => { if (x.isMesh) { x.castShadow = x.receiveShadow = !x.userData.sansOmbre; } }); this.root.add(o); }); return m[0]; }
  /* cadrage visé : [cx, cy, cz, w, h] puis angles */
  aim(c, th, ph) { this.to = { c, th: th ?? this.th, ph: ph ?? this.ph }; if (K.reduce) { this.c = c.slice(); if (th != null) this.th = th; if (ph != null) this.ph = ph; this.to = null; } this.dirty = true; }
  px(x, y, z) { const v = this.v.set(x, y, z).project(this.cam); return [(v.x + 1) / 2 * this.W, (1 - v.y) / 2 * this.H]; }
  frame(dt, t) {
    if (this.off || !this.W) return;
    if (this.to) { const k = 1 - Math.exp(-dt * 6); let e = 0; for (let i = 0; i < 5; i++) { const d = this.to.c[i] - this.c[i]; this.c[i] += d * k; e += Math.abs(d); } this.th += (this.to.th - this.th) * k; this.ph += (this.to.ph - this.ph) * k; if (e < .3) this.to = null; this.dirty = true; }
    if (this.o.tick) this.o.tick(dt, t, this);
    if (this.dirty) { this.dirty = false; this.render(); }
  }
  place() {
    const o = this.o, [cx, cy, cz, w, h] = this.c, f = Math.tan(o.fov * Math.PI / 360), asp = this.W / this.H;
    const r = Math.max(h / 2 / f, w / 2 / f / asp) * 1.06, s = Math.sin(this.ph), c = this.cam;
    c.aspect = asp; c.position.set(cx + r * s * Math.sin(this.th), cy + r * Math.cos(this.ph), cz + r * s * Math.cos(this.th)); c.lookAt(cx, cy, cz); c.updateProjectionMatrix(); c.updateMatrixWorld();
  }
  render() {
    const w = this.cv.width, h = this.cv.height, el = R.domElement;
    if (el.width < w || el.height < h) R.setSize(Math.max(el.width, w), Math.max(el.height, h), false);
    this.place(); R.setViewport(0, el.height - h, w, h); R.setScissor(0, el.height - h, w, h); R.clear(); R.render(this.scene, this.cam);
    const g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.drawImage(el, 0, 0, w, h, 0, 0, w, h); g.setTransform(this.p, 0, 0, this.p, 0, 0);
    if (this.o.over) this.o.over(new K.Pen(g, this), this);
  }
};

/* ---------- crayon 2D posé sur la 3D : un point est [x,y,z] en mm ou [x,y] en pixels ---------- */
K.Pen = class {
  constructor(g, v) { this.g = g; this.v = v; g.lineCap = 'round'; g.lineJoin = 'round'; }
  p(a) { return a.length === 3 ? this.v.px(a[0], a[1], a[2]) : a; }
  line(a, b, c = 'ink', w = 1.4, dash) { const g = this.g, A = this.p(a), B = this.p(b); g.strokeStyle = K.css(c); g.lineWidth = w; g.setLineDash(dash || []); g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); g.stroke(); g.setLineDash([]); }
  head(B, ux, uy, c, s) { const g = this.g; g.fillStyle = K.css(c); g.beginPath(); g.moveTo(B[0], B[1]); g.lineTo(B[0] - ux * s - uy * s * .42, B[1] - uy * s + ux * s * .42); g.lineTo(B[0] - ux * s + uy * s * .42, B[1] - uy * s - ux * s * .42); g.closePath(); g.fill(); }
  arrow(a, b, c = 'eff', w = 5, s = 15) { const A = this.p(a), B = this.p(b), dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy); if (l < 3) return; const ux = dx / l, uy = dy / l; s = Math.min(s, l * .7); this.line(A, [B[0] - ux * s * .8, B[1] - uy * s * .8], c, w); this.head(B, ux, uy, c, s); }
  poly(P, c, w) { const g = this.g; g.strokeStyle = K.css(c); g.lineWidth = w; g.beginPath(); P.map(q => this.p(q)).forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.stroke(); }
  text(s, a, o = {}) {
    const g = this.g, A = this.p(a), z = o.z || 14; g.font = '600 ' + z + 'px "Sofia Sans","Segoe UI",sans-serif'; const W = g.measureText(s).width;
    let x = A[0] + (o.dx || 0), y = A[1] + (o.dy || 0); if (o.al === 'c') x -= W / 2; else if (o.al === 'r') x -= W;
    x = K.clamp(x, 8, Math.max(8, this.v.W - W - 8)); y = K.clamp(y, z * .8, this.v.H - z * .7); g.textBaseline = 'middle'; g.textAlign = 'left';
    if (o.tag) { const X = x - 7, Y = y - z / 2 - 5, w = W + 14, h = z + 10, r = 4; g.fillStyle = K.css(o.tag); g.beginPath(); g.moveTo(X + r, Y); g.arcTo(X + w, Y, X + w, Y + h, r); g.arcTo(X + w, Y + h, X, Y + h, r); g.arcTo(X, Y + h, X, Y, r); g.arcTo(X, Y, X + w, Y, r); g.fill(); }
    else { g.strokeStyle = K.css('vp'); g.lineWidth = 4.5; g.lineJoin = 'round'; g.globalAlpha = .88; g.strokeText(s, x, y); g.globalAlpha = 1; }
    g.fillStyle = K.css(o.c || (o.tag ? 'surtag' : 'ink')); g.fillText(s, x, y + .5); return [x, y, W];
  }
  /* repère : point, trait, étiquette décalée de (ox, oy) pixels */
  lead(a, ox, oy, s, o = {}) { const A = this.p(a), B = [A[0] + ox, A[1] + oy], g = this.g; this.line(A, B, o.lc || 'mute', 1.2); g.fillStyle = K.css(o.lc || 'ink'); g.beginPath(); g.arc(A[0], A[1], 2.8, 0, TAU); g.fill(); this.text(s, B, Object.assign({ al: ox < -4 ? 'r' : ox > 4 ? 'l' : 'c', dx: ox < -4 ? -5 : ox > 4 ? 5 : 0, dy: Math.abs(ox) <= 4 ? (oy < 0 ? -10 : 10) : 0 }, o)); }
};
}
