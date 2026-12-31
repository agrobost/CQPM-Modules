/* vue.js — la fenêtre 3D, comme celle d'un logiciel de CAO : projection orthogonale, arêtes au trait noir, repères et textes par-dessus.
   three.min.js (r149, figée) n'est chargé qu'à la première vue. Un seul moteur WebGL sert toutes les vues d'une page : chacune recopie son image dans son propre canvas.
   Repère de toute la page, en mm : x suit le vantail, y s'éloigne du vantail, z monte. À l'écran, y est vers le haut. */
{
const { $, fr, calme, Horloge, rvb, ECHELLE, n1 } = B, rad = Math.PI / 180;
let promesse, R3, matcap;
const charge = () => promesse || (promesse = new Promise((ok, non) => { if (window.THREE) return ok(window.THREE); const s = document.createElement('script'); s.src = 'three.min.js'; s.onload = () => ok(window.THREE); s.onerror = () => { promesse = null; non(new Error('three.min.js')); }; document.head.append(s); }));

const moteur = T => {
  if (R3) return R3;
  R3 = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); R3.setPixelRatio(1); R3.outputEncoding = T.LinearEncoding; R3.localClippingEnabled = true; R3.autoClear = true;
  const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = 256;
  const g = x.createRadialGradient(92, 74, 6, 128, 128, 150); [[0, '#ffffff'], [.28, '#f1f3f6'], [.58, '#c4cbd4'], [.82, '#8e97a4'], [1, '#626b78']].forEach(p => g.addColorStop(...p)); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  const g2 = x.createRadialGradient(205, 212, 10, 205, 212, 90); g2.addColorStop(0, 'rgba(255,255,255,.34)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g2; x.fillRect(0, 0, 256, 256);
  matcap = new T.CanvasTexture(c); return R3;
};

/* ---------- la trousse : matières, traits épais, carte de couleurs ---------- */
const TON = { acier: '#ccd8e6', fonce: '#7f8c9d', actif: '#ffb01f', libre: '#4f8dff', fixe: '#36b765', faux: '#ec4a42', effort: '#a94be0', bois: '#d3a779', laiton: '#dcbf6a', blanc: '#f3f5f8', noir: '#3a424e' };
const trousse = T => {
  const M = {}, mat = (c, o = {}) => { const k = c + JSON.stringify(o); return M[k] || (M[k] = new T.MeshMatcapMaterial({ matcap, color: TON[c] || c, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, ...o })); };
  const verre = (c, a = .3) => mat(c, { transparent: true, opacity: a, depthWrite: false });
  /* des triangles en vrac → une géométrie, lissée sauf où deux faces font un angle de plus de `pli` degrés */
  const geo = (P, pli = 32) => {
    const pos = P instanceof Float32Array ? P : new Float32Array(P), n = pos.length / 9, F = new Float32Array(n * 3), N = new Float32Array(pos.length), H = new Map(), cs = Math.cos(pli * rad);
    for (let i = 0; i < n; i++) { const a = i * 9, ux = pos[a + 3] - pos[a], uy = pos[a + 4] - pos[a + 1], uz = pos[a + 5] - pos[a + 2], vx = pos[a + 6] - pos[a], vy = pos[a + 7] - pos[a + 1], vz = pos[a + 8] - pos[a + 2]; F[i * 3] = uy * vz - uz * vy; F[i * 3 + 1] = uz * vx - ux * vz; F[i * 3 + 2] = ux * vy - uy * vx;
      for (let k = 0; k < 3; k++) { const q = a + k * 3, h = Math.round(pos[q] * 100) + ',' + Math.round(pos[q + 1] * 100) + ',' + Math.round(pos[q + 2] * 100); let l = H.get(h); l || H.set(h, l = []); l.push(i, q); } }
    for (const l of H.values()) for (let i = 0; i < l.length; i += 2) { const f = l[i] * 3, q = l[i + 1], fl = Math.hypot(F[f], F[f + 1], F[f + 2]) || 1; let x = 0, y = 0, z = 0; for (let j = 0; j < l.length; j += 2) { const g = l[j] * 3, gl = Math.hypot(F[g], F[g + 1], F[g + 2]) || 1; if ((F[f] * F[g] + F[f + 1] * F[g + 1] + F[f + 2] * F[g + 2]) / fl / gl >= cs) { x += F[g]; y += F[g + 1]; z += F[g + 2]; } } const m = Math.hypot(x, y, z) || 1; N[q] = x / m; N[q + 1] = y / m; N[q + 2] = z / m; }
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.BufferAttribute(pos, 3)); G.setAttribute('normal', new T.BufferAttribute(N, 3)); return G; };
  /* des segments [ax, ay, az, bx, by, bz, …] → des traits d'épaisseur constante à l'écran */
  const traits = (S, c = 'noir', e = 1.5, o = {}) => {
    const s = S instanceof Float32Array ? S : new Float32Array(S), G = new T.InstancedBufferGeometry(); G.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0]), 3)); G.setIndex([0, 1, 2, 0, 2, 3]);
    const b = new T.InstancedInterleavedBuffer(s, 6, 1); G.setAttribute('a', new T.InterleavedBufferAttribute(b, 3, 0)); G.setAttribute('b', new T.InterleavedBufferAttribute(b, 3, 3)); G.instanceCount = s.length / 6;
    const col = new T.Color(TON[c] || c), m = new T.ShaderMaterial({ side: T.DoubleSide, transparent: true, depthTest: !o.dessus, depthWrite: false, clipping: !!o.coupe, uniforms: { col: { value: col }, op: { value: o.op ?? 1 }, e: { value: e }, res: { value: new T.Vector2(100, 100) }, tir: { value: o.tirets || 0 }, av: { value: o.dessus ? 0 : (o.av ?? .0011) } },
      vertexShader: 'attribute vec3 a,b;uniform float e,av;uniform vec2 res;varying float vl;\n#include <clipping_planes_pars_vertex>\nvoid main(){vec3 transformed=position.y<.5?a:b;vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);vec4 A=projectionMatrix*modelViewMatrix*vec4(a,1.),B=projectionMatrix*modelViewMatrix*vec4(b,1.);vec2 d=(B.xy-A.xy)*res;float L=length(d);d=L>1e-4?d/L:vec2(1.,0.);vec4 P=position.y<.5?A:B;vl=position.y<.5?0.:L*.5;P.xy+=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.35:.35))*e/res;P.z-=av;gl_Position=P;\n#include <clipping_planes_vertex>\n}',
      fragmentShader: 'uniform vec3 col;uniform float op,tir;varying float vl;\n#include <clipping_planes_pars_fragment>\nvoid main(){\n#include <clipping_planes_fragment>\nif(tir>0.&&mod(vl,tir)>tir*.6)discard;gl_FragColor=vec4(col,op);}' });
    const L = new T.Mesh(G, m); L.frustumCulled = false; L.trait = true; L.renderOrder = o.dessus ? 9 : 2; L.maj = q => { b.array = q instanceof Float32Array ? q : new Float32Array(q); b.count = b.array.length / 6; G.instanceCount = b.count; b.needsUpdate = true; b.version++; G.setAttribute('a', new T.InterleavedBufferAttribute(new T.InstancedInterleavedBuffer(b.array, 6, 1), 3, 0)); G.setAttribute('b', new T.InterleavedBufferAttribute(G.attributes.a.data, 3, 3)); return L; }; return L; };
  /* les arêtes vives d'une géométrie */
  const aretes = (G, c = '#141a22', e = 1.5, angle = 24, o) => traits(new T.EdgesGeometry(G, angle).attributes.position.array, c, e, o);
  const plein = (P, c = 'acier', o = {}) => { const g = new T.Group(), G = geo(P, o.pli), m = new T.Mesh(G, typeof c === 'string' ? mat(c, o.mat) : c); g.add(m); if (o.trait !== 0) g.add(aretes(G, o.trait || '#141a22', o.e || 1.5, o.angle || 26)); g.corps = m; return g; };
  const groupe = (...x) => { const g = new T.Group(); x.length && g.add(...x); return g; };
  /* une flèche dans l'espace, dessinée par-dessus */
  const fl3 = (a, b, c = 'effort', r = 1.6) => { const A = new T.Vector3(...a), D = new T.Vector3(...b).sub(A), L = D.length(), g = new T.Group(), m = mat(c, { depthTest: true }), h = Math.min(L * .45, r * 6), t = new T.Mesh(new T.CylinderGeometry(r, r, Math.max(.1, L - h), 16), m), p = new T.Mesh(new T.ConeGeometry(r * 2.6, h, 24), m); t.position.y = (L - h) / 2; p.position.y = L - h / 2; g.add(t, p); g.position.copy(A); g.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), D.normalize()); return g; };
  /* la carte de couleurs : val = une valeur par sommet, dep = le déplacement du sommet */
  const carte = (G, val, dep, o = {}) => {
    G.setAttribute('val', new T.BufferAttribute(val, 1)); if (dep) G.setAttribute('dep', new T.BufferAttribute(dep, 3)); else G.setAttribute('dep', new T.BufferAttribute(new Float32Array(val.length * 3), 3));
    const m = new T.ShaderMaterial({ side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, uniforms: { amp: { value: 0 }, mn: { value: 0 }, mx: { value: 1 }, fond: { value: 0 }, pal: { value: ECHELLE.map(c => new T.Color(c)) }, ac: { value: new T.Color(TON.acier) }, haut: { value: 0 } },
      vertexShader: 'attribute float val;attribute vec3 dep;uniform float amp;varying float v;varying vec3 n;void main(){v=val;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position+dep*amp,1.);}',
      fragmentShader: 'uniform float mn,mx,fond,haut;uniform vec3 pal[9];uniform vec3 ac;varying float v;varying vec3 n;void main(){float k=clamp((v-mn)/max(1e-9,mx-mn),0.,.9999);int b=int(floor(k*9.));vec3 c=pal[0];for(int i=0;i<9;i++)if(i==b)c=pal[i];if(haut>0.&&v>mx)c=vec3(.35,.05,.1);c=mix(c,ac,fond);vec3 q=normalize(n);if(!gl_FrontFacing)q=-q;float l=.70+.34*max(0.,dot(q,normalize(vec3(-.45,.72,.62))));gl_FragColor=vec4(min(vec3(1.),c*l+.05),1.);}' });
    const o3 = new T.Mesh(G, m); o3.frustumCulled = false; o3.u = m.uniforms; return o3; };
  return { T, mat, verre, geo, traits, aretes, plein, groupe, fl3, carte, TON };
};

/* ---------- une vue ---------- */
/* o = { az, el (degrés), R demi-hauteur et W demi-largeur à montrer (mm), c le point visé, aide, vues, h rapport largeur/hauteur }
   monte(v) construit la scène ; il reçoit v = { T, k (la trousse), scene, mots(), peint(), anime(), tourne() } */
const vue = (el, o, monte) => {
  el.classList.add('vue'); el.innerHTML = '<canvas tabindex="0"></canvas><svg class="mots" aria-hidden="true"></svg>';
  const can = $('canvas', el), sv = $('svg', el), ctx = can.getContext('2d'); can.setAttribute('role', 'img'); can.setAttribute('aria-label', fr(o.alt || 'Vue en 3D à tourner'));
  const v = { el, az: o.az ?? 35, inc: o.el ?? 26, R: o.R || 50, W: o.W || (o.R || 50) * 1.3, c: o.c || [0, 0, 0], sale: true, prete: null };
  if (o.aide !== 0) el.insertAdjacentHTML('beforeend', `<p class="aide${o.aide ? ' propre' : ''}">${fr(o.aide || 'Glisse pour tourner')}</p>`);
  let va = 0, but = null, M = [], anim = null, w = 0, h = 0, fini = false;
  v.prete = charge().then(T => {
    if (fini || !el.isConnected) return v;
    const R = moteur(T), k = trousse(T); v.T = T; v.k = k; v.scene = new T.Scene(); v.cam = new T.OrthographicCamera(-1, 1, 1, -1, -2000, 2000); v.scene.add(v.cam);
    const large = {}; document.fonts?.ready.then(() => { for (const c in large) delete large[c]; v.peint(); });
    v.peint = () => { v.sale = true; Horloge.reveille(el); }; v.mots = L => { M = L; v.peint(); }; v.anime = f => { anim = f; v.peint(); };
    v.tourne = (az, inc, vite) => { but = [az, inc]; if (vite || calme.matches) { v.az = az; v.inc = inc; but = null; } v.peint(); };
    v.ecran = p => { const q = new T.Vector3(...p).project(v.cam); return [(q.x + 1) / 2 * w, (1 - q.y) / 2 * h]; };
    monte(v);
    const taille = () => { const b = el.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); w = Math.round(b.width); h = Math.round(can.getBoundingClientRect().height); if (!w || !h) return; can.width = w * d; can.height = h * d; sv.setAttribute('viewBox', `0 0 ${w} ${h}`); v.d = d; v.w = w; v.h = h; v.peint(); };
    const ob = new ResizeObserver(taille); ob.observe(el); taille();
    const rend = () => {
      if (!w || !h) return; const s = Math.min(h / 2 / v.R, w / 2 / v.W), a = v.az * rad, i = v.inc * rad, C = v.cam; C.left = -w / 2 / s; C.right = w / 2 / s; C.top = h / 2 / s; C.bottom = -h / 2 / s; C.updateProjectionMatrix();
      C.position.set(v.c[0] + Math.sin(a) * Math.cos(i) * 500, v.c[1] + Math.sin(i) * 500, v.c[2] + Math.cos(a) * Math.cos(i) * 500); C.up.set(0, 1, 0); if (Math.abs(v.inc) > 89.5) C.up.set(-Math.sin(a), 0, -Math.cos(a) * Math.sign(v.inc)); C.lookAt(...v.c); C.updateMatrixWorld(true); v.s = s;
      const W = can.width, H = can.height; if (R.domElement.width < W || R.domElement.height < H) R.setSize(Math.max(W, R.domElement.width), Math.max(H, R.domElement.height), false);
      v.scene.traverse(x => { if (x.trait) { x.material.uniforms.res.value.set(W / 2, H / 2); x.material.uniforms.e.value = (x.e0 ??= x.material.uniforms.e.value) * v.d / 2 * 1.0; if (x.material.uniforms.tir.value) x.material.uniforms.tir.value = (x.t0 ??= x.material.uniforms.tir.value) * v.d; } });
      R.setViewport(0, 0, W, H); R.setScissor(0, 0, W, H); R.setScissorTest(true); R.render(v.scene, C); ctx.clearRect(0, 0, W, H); ctx.drawImage(R.domElement, 0, R.domElement.height - H, W, H, 0, 0, W, H);
      let t = ''; for (const m of M) { if (!m) continue; const [x, y] = v.ecran(m.p), X = x + (m.dx || 0), Y = y + (m.dy || 0), an = m.a || (Math.abs(m.dx || 0) < 12 ? 'middle' : m.dx > 0 ? 'start' : 'end'), dy = Math.abs(m.dx || 0) < 12 ? (m.dy > 0 ? 14 : -5) : 5; if (m.ligne !== 0 && (m.dx || m.dy)) t += `<path d="M${n1(x)} ${n1(y)}L${n1(X)} ${n1(Y)}"/><circle cx="${n1(x)}" cy="${n1(y)}" r="2.6"/>`; const tx = an === 'start' ? X + 5 : an === 'end' ? X - 5 : X; t += `<text class="${m.cl || ''}" x="${n1(tx)}" y="${n1(Math.min(h - 6, Math.max(19, Y + (m.ligne === 0 && !m.dy ? 5 : dy))))}" text-anchor="${an}"${m.enc ? ' data-e=""' : ''}>${fr(m.t)}</text>${m.cad ? `<g class="cad" data-l="${m.cad[1] * 1.18}">${m.cad[0]}</g>` : ''}`; } sv.innerHTML = t; sv.querySelectorAll('.mots>text').forEach(e => { const c = e.textContent + '|' + e.getAttribute('class'), q = e.nextElementSibling, cad = q && q.dataset.l ? q : null, lt = large[c] ??= e.getComputedTextLength(), l = Math.max(lt, cad ? +cad.dataset.l : 0), a = e.getAttribute('text-anchor'), x = +e.getAttribute('x'), g = a === 'start' ? x : a === 'end' ? x - l : x - l / 2, k = g < 6 ? 6 - g : g + l > w - 6 ? w - 6 - g - l : 0, y = +e.getAttribute('y'); if (k) e.setAttribute('x', n1(x + k)); if (cad) cad.setAttribute('transform', `translate(${n1(g + k)} ${n1(y + 8)}) scale(1.18)`); if (e.dataset.e === '') e.insertAdjacentHTML('beforebegin', `<rect x="${n1(g + k - 7)}" y="${n1(y - 20)}" width="${n1(l + 14)}" height="27"/>`); }); o.apres && o.apres(v); };
    v.rend = rend;
    let pris = null, vx = 0; const doigt = {};
    can.addEventListener('pointerdown', e => { if (e.button) return; pris = [e.clientX, e.clientY, v.az, v.inc]; but = null; vx = 0; can.setPointerCapture(e.pointerId); el.classList.add('pris'); });
    can.addEventListener('pointermove', e => { if (!pris) return; const az = pris[2] - (e.clientX - pris[0]) * .45; vx = az - v.az; v.az = az; v.inc = Math.max(-89, Math.min(89.9, pris[3] + (e.clientY - pris[1]) * .4)); v.touche = 1; v.peint(); });
    const lache = () => { pris = null; el.classList.remove('pris'); va = Math.abs(vx) > 1.5 && !calme.matches ? vx * 22 : 0; v.peint(); }; can.addEventListener('pointerup', lache); can.addEventListener('pointercancel', lache);
    can.addEventListener('keydown', e => { const d = { ArrowLeft: [8, 0], ArrowRight: [-8, 0], ArrowUp: [0, 6], ArrowDown: [0, -6] }[e.key]; if (d) { e.preventDefault(); v.az += d[0]; v.inc = Math.max(-89, Math.min(89, v.inc + d[1])); v.touche = 1; v.peint(); } });
    if (o.vues) { const L = { iso: [v.az, v.inc], face: [0, 0], dessus: [0, 90], cote: [-90, 0] }, d = B.bloc(el, 'cube'); [['iso', 'Iso'], ['face', 'Face'], ['dessus', 'Dessus'], ['cote', 'Gauche']].forEach(([i, t]) => { const b = B.bouton(d, t, () => { let a = L[i][0]; while (a - v.az > 180) a -= 360; while (a - v.az < -180) a += 360; v.tourne(a, L[i][1]); }); b.className = ''; }); }
    Horloge.suis(el, (dt, t) => {
      let bouge = false; if (but) { const p = Math.min(1, dt * 7); v.az += (but[0] - v.az) * p; v.inc += (but[1] - v.inc) * p; bouge = true; if (Math.abs(but[0] - v.az) + Math.abs(but[1] - v.inc) < .05) { v.az = but[0]; v.inc = but[1]; but = null; } } else if (Math.abs(va) > 1) { v.az += va * dt; va *= Math.pow(.02, dt); bouge = true; }
      if (o.manege && !v.touche && !calme.matches && !pris) { v.az += dt * o.manege; bouge = true; }
      if (anim) { const q = anim(dt, t); if (q === false) anim = null; else if (q !== 0) bouge = true; }
      if (bouge || v.sale) { v.sale = false; rend(); return true; } return !!pris || !!anim; }, () => { fini = true; ob.disconnect(); v.scene.traverse(x => x.geometry && x.geometry.dispose()); });
    return v;
  }).catch(e => { console.warn(e); el.classList.add('sans3d'); can.remove(); $('.aide', el)?.remove(); const id = location.hash.slice(1).replace(/-\d+$/, ''), repli = o.repli || (el.clientHeight < 230 ? '' : window.CHAPITRES[id] ? id : 'heros'); el.insertAdjacentHTML('beforeend', `${repli ? `<img src="images/${repli}.webp" alt="">` : ''}<p class="rate">${fr('La 3D ne s\'affiche pas sur cet appareil. Le texte à côté dit la même chose.')}</p>`); return null; });
  return v;
};
window.V3 = { charge, vue, TON };
}
