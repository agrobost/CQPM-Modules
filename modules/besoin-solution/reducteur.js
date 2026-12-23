/* reducteur.js — le réducteur cycloïdal dessiné en vue éclatée, pièce par pièce (canvas 2D, aucune bibliothèque).
   Propre à ce module : c'est l'exemple suivi dans tout le cours. Cotes en mm, relevées sur la maquette du module « Réducteur cycloïdal ».
   new Reducteur(boite, { eclat: 0..1, tourne: true, sur: { disque: 'fp' }, noms: ['disque', …], az, el })
   .regle({ … }) change l'état en douceur ; .stop() arrête l'animation. */
{
const PI = Math.PI, E = 1.75, N = 12, R = 27.5, LOB = 11;
const cercle = (r, n = 40, cx = 0, cy = 0) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos(i / n * 2 * PI), cy + r * Math.sin(i / n * 2 * PI)]);
/* profil du disque : 11 lobes qui roulent entre 12 colonnes de Ø6,5 sur Ø55, avec 0,25 mm de jeu */
const lobes = (() => {
  const L = [], q = 3.25 + .25;
  for (let i = 0; i < 264; i++) { const t = i / 264 * 2 * PI, p = Math.atan2(Math.sin((1 - N) * t), R / (E * N) - Math.cos((1 - N) * t)); L.push([R * Math.cos(t) - q * Math.cos(t + p) - E * Math.cos(N * t), R * Math.sin(t) - q * Math.sin(t + p) - E * Math.sin(N * t)]); }
  return L;
})();
const carre = (() => { const L = [], a = 31, r = 4; [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]].forEach(([x, y, k]) => { for (let i = 0; i <= 6; i++) { const t = (k + i / 6) * PI / 2; L.push([x * a + r * Math.cos(t), y * a + r * Math.sin(t)]); } }); return L; })();
const molette = Array.from({ length: 96 }, (_, i) => { const t = i / 96 * 2 * PI, r = 10.7 + .35 * Math.cos(16 * t); return [r * Math.cos(t), r * Math.sin(t)]; });
const couronne = (r, a, n) => Array.from({ length: n }, (_, i) => [r * Math.cos(i / n * 2 * PI), r * Math.sin(i / n * 2 * PI), a]);
const NOMS = { plaque: 'Plaque du socle', colonnes: '12 colonnes', axe: 'Axe', disque: 'Disque à 11 lobes', doigts: '6 doigts', plateau: 'Plateau de sortie', came: 'Came excentrée', molette: 'Molette', capuchon: 'Capuchon' };
const doux = matchMedia('(prefers-reduced-motion: reduce)');

class Reducteur {
  constructor(boite, o = {}) {
    this.b = boite; this.c = document.createElement('canvas'); this.c.className = 'redu'; this.c.setAttribute('role', 'img'); boite.append(this.c); this.g = this.c.getContext('2d');
    this.o = { eclat: 0, tourne: true, sur: {}, noms: [], az: -.5, el: .62, vit: .22, marge: 0, ...o }; this.k = this.o.eclat; this.phi = .6; this.t = 0; this.vif = true; this.vu = true;
    this.c.setAttribute('aria-label', o.label || 'Réducteur cycloïdal animé : une molette au centre, un disque à 11 lobes entre 12 colonnes, un plateau de sortie qui tourne 11 fois moins vite.');
    this.ro = new ResizeObserver(() => { this.taille(); }); this.ro.observe(boite);
    this.io = new IntersectionObserver(e => { this.vu = e[0].isIntersecting; if (this.vu) this.lance(); }); this.io.observe(this.c);
    this.th = () => this.lance(true); this.mq = matchMedia('(prefers-color-scheme: dark)'); this.mq.addEventListener('change', this.th);
    if (document.fonts) document.fonts.ready.then(() => this.lance(true));
    this.taille();
  }
  regle(o) { Object.assign(this.o, o); if (doux.matches) this.k = this.o.eclat; this.lance(true); }
  stop() { this.vif = false; cancelAnimationFrame(this.r); this.ro.disconnect(); this.io.disconnect(); this.mq.removeEventListener('change', this.th); }
  taille() { const w = this.b.clientWidth, h = this.b.clientHeight, d = Math.min(2, devicePixelRatio || 1); if (!w || !h) return; this.w = w; this.h = h; this.c.width = w * d; this.c.height = h * d; this.c.style.width = w + 'px'; this.c.style.height = h + 'px'; this.d = d; this.lance(true); }
  lance(force) { if (!this.vif) return; if (force) this.sale = true; if (!this.r) this.r = requestAnimationFrame(t => this.image(t)); }
  image(t) {
    this.r = 0; const dt = Math.min(.05, (t - this.t) / 1000); this.t = t; const bouge = Math.abs(this.k - this.o.eclat) > .002, anime = this.o.tourne && !doux.matches && this.vu;
    if (bouge) this.k += (this.o.eclat - this.k) * Math.min(1, dt * 5); else this.k = this.o.eclat;
    if (anime) this.phi += dt * 2 * PI * this.o.vit; if (this.w && (bouge || anime || this.sale)) { this.sale = false; this.dessine(); }
    if (this.vif && this.vu && (bouge || anime)) this.r = requestAnimationFrame(u => this.image(u));
  }
  /* angle de la molette, et du plateau : 11 fois moins, en sens inverse */
  tours() { return [this.phi / 2 / PI, this.phi / 2 / PI / LOB]; }
  dessine() {
    const { g, w, h, d, k, phi, o } = this, st = getComputedStyle(this.b), V = n => st.getPropertyValue(n).trim();
    /* light-dark() n'est pas résolu dans une variable : on lit la couleur appliquée à un élément témoin */
    const T = this.temoin || (this.temoin = (() => { const e = document.createElement('i'); e.hidden = true; this.b.append(e); return e; })());
    const lit = n => { T.style.color = `var(${n})`; const m = getComputedStyle(T).color.match(/[\d.]+/g); return m ? m.slice(0, 3).map(Number) : [120, 120, 120]; };
    const pal = this.pal && this.palT === V('--ink') + this.mq.matches + o.cle ? this.pal : (this.palT = V('--ink') + this.mq.matches + o.cle, this.pal = { neutre: lit('--r-corps'), trait: lit('--r-trait'), texte: lit('--ink'), be: lit('--be'), fp: lit('--fp'), fc: lit('--fc'), so: lit('--so') });
    const ez = { base: 0, disque: 26 * k, plateau: 46 * k, rotor: 62 * k, cap: 72 * k }, th = -phi / LOB, se = Math.sin(o.el), ce = Math.cos(o.el), ca = Math.cos(o.az), sa = Math.sin(o.az);
    const zmax = 31 + 72 * k, bas = 49.5 * se + 2, haut = zmax * ce + 12 * se + 2, mg = o.noms.length ? Math.min(150, w * .36) : 8, S = Math.min((w - mg - 8) / 97, (h - 12) / (bas + haut)), X0 = (w - mg) / 2, Y0 = (h - (bas + haut) * S) / 2 + haut * S;
    const P = (x, y, z) => { const u = x * ca - y * sa, v = x * sa + y * ca; return [X0 + u * S, Y0 + (v * se - z * ce) * S, v]; };
    const rgb = (c, f) => `rgb(${c.map(v => Math.round(f <= 1 ? v * f : v + (255 - v) * (f - 1))).join(' ')})`;
    const actif = Object.keys(o.sur).length > 0, coul = p => o.sur[p] ? pal[o.sur[p]] : pal.neutre, ombre = this.mq.matches;
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); g.lineJoin = 'round'; g.lineCap = 'round';
    /* un prisme : contour, trous, hauteurs, décalage, rotation */
    const prisme = (piece, L, z0, z1, { dx = 0, dy = 0, rot = 0, trous = [], fond } = {}) => {
      const cr = Math.cos(rot), sr = Math.sin(rot), pose = (M, z) => M.map(([x, y]) => P(dx + x * cr - y * sr, dy + x * sr + y * cr, z)), H = pose(L, z1), B = pose(L, z0), c = coul(piece), a = o.sur[piece] || !actif ? 1 : .9;
      g.globalAlpha = 1; g.lineWidth = Math.max(.7, S * .2);
      for (let i = 0, n = L.length; i < n; i++) { const j = (i + 1) % n, nx = H[j][0] - H[i][0]; if (nx >= -1e-6 ? true : false) continue; const l = Math.hypot(H[j][0] - H[i][0], (H[j][1] - H[i][1]) / se) || 1, q = (H[j][1] - H[i][1]) / se / l; g.fillStyle = g.strokeStyle = rgb(c, (.66 + .16 * q) * a); g.beginPath(); g.moveTo(...H[i].slice(0, 2)); g.lineTo(...H[j].slice(0, 2)); g.lineTo(...B[j].slice(0, 2)); g.lineTo(...B[i].slice(0, 2)); g.closePath(); g.fill(); g.lineWidth = .6; g.stroke(); }
      const chemin = M => { M.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); };
      if (trous.length) { g.beginPath(); trous.forEach(t => chemin(pose(t, z1))); g.fillStyle = fond || rgb(c, .42); g.fill(); }
      g.beginPath(); chemin(H); trous.forEach(t => chemin(pose(t, z1))); g.fillStyle = rgb(c, a); g.fill('evenodd');
      g.strokeStyle = rgb(pal.trait, 1); g.globalAlpha = .8; g.lineWidth = Math.max(.7, S * .16); g.stroke();
      /* silhouette : arêtes du bas côté lecteur et deux arêtes verticales */
      g.beginPath(); let deb = true; const n = L.length; for (let i = 0; i < n; i++) { const j = (i + 1) % n; if (H[j][0] - H[i][0] < -1e-6) { if (deb) { g.moveTo(B[i][0], B[i][1]); deb = false; } g.lineTo(B[j][0], B[j][1]); } else deb = true; }
      let mi = 0, ma = 0; H.forEach((p, i) => { if (p[0] < H[mi][0]) mi = i; if (p[0] > H[ma][0]) ma = i; }); [mi, ma].forEach(i => { g.moveTo(H[i][0], H[i][1]); g.lineTo(B[i][0], B[i][1]); }); g.stroke(); g.globalAlpha = 1;
    };
    const cyl = (piece, cx, cy, r, z0, z1, n = 24) => prisme(piece, cercle(r, n), z0, z1, { dx: cx, dy: cy });
    /* du bas vers le haut ; les colonnes de devant après le disque quand tout est assemblé */
    if (!ombre) { g.fillStyle = 'rgb(0 0 0 / .1)'; g.beginPath(); carre.forEach(([x, y], i) => { const p = P(x * 1.03 + 1.5, y * 1.03 + 1.5, -1.5); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); g.fill(); }
    prisme('plaque', carre, 0, 4.4); prisme('plaque', cercle(32.5, 72), 4.4, 6.5);
    const col = couronne(R, 0, N).map(([x, y]) => [x, y, P(x, y, 0)[2]]).sort((a, b) => a[2] - b[2]), fin = k > .5, der = c => c[2] < 0;
    col.filter(c => fin || der(c)).forEach(c => cyl('colonnes', c[0], c[1], 3.25, 6.5, 18.6)); cyl('axe', 0, 0, 3.5, 6.5, 27.4); cyl('axe', 0, 0, 2, 27.4, 29.7);
    if (k > .06) this.axeDe(g, P, pal, ez);
    const cx = E * Math.cos(phi), cy = E * Math.sin(phi), zd = 6.6 + ez.disque, dd = couronne(15.4, 0, 6);
    prisme('disque', lobes, zd, zd + 7.9, { dx: cx, dy: cy, rot: th, trous: [cercle(7.5, 32)] });
    const D = dd.map(([x, y]) => [cx + x * Math.cos(th) - y * Math.sin(th), cy + x * Math.sin(th) + y * Math.cos(th)]).sort((a, b) => P(a[0], a[1], 0)[2] - P(b[0], b[1], 0)[2]);
    D.forEach(([x, y]) => cyl('doigts', x, y, 2.25, zd + 7.9, zd + 12.7, 18));
    const zp = 15 + ez.plateau, av = () => prisme('plateau', cercle(21.5, 64), zp, zp + 4.5, { rot: th, trous: [cercle(9.45, 32), ...dd.map(([x, y]) => cercle(4.3, 20, x, y))] });
    av(); { const F = [[20.4, 0], [17.6, 1.5], [17.6, -1.5]]; const q = PI / 6 + th; g.beginPath(); F.forEach(([x, y], i) => { const p = P(x * Math.cos(q) - y * Math.sin(q), x * Math.sin(q) + y * Math.cos(q), zp + 4.5); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); g.closePath(); g.fillStyle = rgb(pal.trait, 1); g.fill(); }
    if (k < .06) D.forEach(([x, y]) => cyl('doigts', x, y, 2.25, zp + 4, zp + 4.4, 18));
    const zr = ez.rotor, r1 = cercle(7.25, 40), zc = 6.6 + zr;
    prisme('came', r1, zc, zc + 8.2, { dx: cx, dy: cy }); prisme('molette', cercle(9.2, 44), 14.8 + zr, 20.3 + zr); prisme('molette', molette, 20.3 + zr, 31.1 + zr, { rot: phi, trous: [cercle(6, 32)], fond: rgb(coul('molette'), .5) });
    { const p = P(8.4 * Math.cos(phi), 8.4 * Math.sin(phi), 31.1 + zr); g.beginPath(); g.ellipse(p[0], p[1], 1.15 * S, 1.15 * S * se, 0, 0, 7); g.fillStyle = rgb(pal.trait, 1); g.fill(); }
    if (!fin) col.filter(c => !der(c)).forEach(c => cyl('colonnes', c[0], c[1], 3.25, 6.5, 18.6));
    cyl('capuchon', 0, 0, 5.6, (k < .06 ? 29.6 : 27.4) + ez.cap, 30.9 + ez.cap, 32);
    if (o.noms.length) this.noms(g, P, pal, ez, S, mg);
  }
  axeDe(g, P, pal, ez) { const a = P(0, 0, 29.7), b = P(0, 0, 34 + ez.cap); g.save(); g.setLineDash([9, 3, 2, 3]); g.lineWidth = 1; g.globalAlpha = .55; g.strokeStyle = `rgb(${pal.trait.join(' ')})`; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.restore(); }
  noms(g, P, pal, ez, S, mg) {
    const A = { plaque: [35, 2.2], colonnes: [30.7, 15], axe: [3.5, 20 + 3 * (ez.disque > 9)], disque: [25, 10.6 + ez.disque], doigts: [16.5, 18.5 + ez.disque], plateau: [21, 17.3 + ez.plateau], came: [8, 10 + ez.rotor], molette: [10.5, 26 + ez.rotor], capuchon: [5.2, 30 + ez.cap] }, f = this.w < 420 ? 13 : 15, x1 = this.w - mg + 6;
    const L = this.o.noms.map(p => { const [r, z] = A[p], c = P(0, 0, z); return { p, x: c[0] + r * S, y: c[1], l: c[1] }; }).sort((a, b) => a.y - b.y);
    for (let i = 1; i < L.length; i++) L[i].l = Math.max(L[i].l, L[i - 1].l + f + 7); const dep = L.length ? L[L.length - 1].l - (this.h - f) : 0; if (dep > 0) for (let i = L.length - 1, m = this.h - f; i >= 0; i--) { L[i].l = Math.min(L[i].l, m); m = L[i].l - f - 7; }
    g.font = `600 ${f}px Barlow, sans-serif`; g.textBaseline = 'middle';
    L.forEach(e => { const c = this.o.sur[e.p] ? pal[this.o.sur[e.p]] : pal.texte; g.strokeStyle = g.fillStyle = `rgb(${c.join(' ')})`; g.lineWidth = 1.2; g.beginPath(); g.moveTo(e.x, e.y); g.lineTo(x1 - 10, e.l); g.lineTo(x1 - 3, e.l); g.stroke(); g.beginPath(); g.arc(e.x, e.y, 2.4, 0, 7); g.fill(); g.fillText(NOMS[e.p], x1, e.l, mg - 8); });
  }
}
Reducteur.NOMS = NOMS; window.Reducteur = Reducteur;
/* contrôle du dessin : le disque ne touche aucune colonne, à tout angle (renvoie la plus petite distance au profil, en mm) */
Reducteur.controle = () => { let m = 9; for (let a = 0; a < 2 * PI; a += .13) { const t = -a / LOB; for (const [x, y] of lobes) { const X = E * Math.cos(a) + x * Math.cos(t) - y * Math.sin(t), Y = E * Math.sin(a) + x * Math.sin(t) + y * Math.cos(t); for (const [u, v] of couronne(R, 0, N)) m = Math.min(m, Math.hypot(X - u, Y - v) - 3.25); } } return m; };
}
