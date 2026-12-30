/* dessin.js : le trait des schémas cinématiques (D2) : toile à la largeur de l'écran, couleurs des groupes de pièces, flèches, et les symboles des liaisons.
   SYMBOLES : NF EN ISO 3952-1 (mai 1995) et son amendement A1 (juillet 2004), d'après les planches citées dans la page « Sources et normes ».
   Un symbole a deux pièces : a = celle qui entoure (cylindre, coupelle, plan), b = celle qui est dedans ou posée dessus. Chacune prend la couleur de son groupe, 'c0' à 'c4'.
   Tout est en SVG écrit en texte, en pixels : le dessin est refait quand la largeur change, donc les textes gardent leur taille au téléphone. */
{
const D2 = window.D2 = {}, n = v => Math.round(v * 100) / 100;
D2.n = n;

/* une zone de dessin : f(largeur) rend { h: hauteur, s: contenu SVG, a: description } */
D2.toile = (el, f) => {
  let w = 0;
  const d = () => {
    const W = Math.round(el.clientWidth); if (W < 40) return; w = W;
    const r = f(W);
    el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + n(r.h) + '" width="' + W + '" height="' + n(r.h) + '"' + (r.a ? ' role="img" aria-label="' + r.a + '"' : ' aria-hidden="true"') + '>' + r.s + '</svg>';
  };
  new ResizeObserver(() => { if (Math.round(el.clientWidth) !== w) d(); }).observe(el);
  d(); return d;
};
/* une animation : f(secondes écoulées depuis l'image d'avant). Elle s'arrête hors de l'écran */
D2.anime = (el, f) => {
  let vu = false, on = false, id = 0, t0 = 0;
  const pas = t => { id = 0; if (!on || !vu) return; f(Math.min(.05, (t - (t0 || t)) / 1000)); t0 = t; id = requestAnimationFrame(pas); };
  const go = () => { if (on && vu && !id) { t0 = 0; id = requestAnimationFrame(pas); } };
  new IntersectionObserver(e => { vu = e[0].isIntersecting; go(); }).observe(el);
  return { set on(b) { on = b; go(); }, get on() { return on; } };
};

/* ---------- trait et texte ---------- */
const p = (d, c, at = '') => '<path class="tr ' + c + '" d="' + d + '" ' + at + '/>';
const pl = (d, c, at = '') => p(d, c + ' pl', at);
const g = (x, y, a, s, at = '') => '<g transform="translate(' + n(x) + ' ' + n(y) + ')' + (a ? ' rotate(' + n(a) + ')' : '') + '" ' + at + '>' + s + '</g>';
const cir = (x, y, r, c, at = '') => '<circle class="tr ' + c + '" cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" ' + at + '/>';
Object.assign(D2, { p, pl, g, cir });
D2.t = (x, y, s, o = {}) => '<text class="lb ' + (o.c || '') + '" x="' + n(x) + '" y="' + n(y) + '" text-anchor="' + (o.an || 'middle') + '"' + (o.fs ? ' style="font-size:' + o.fs + 'px"' : '') + '>' + s + '</text>';
/* un vecteur unitaire écrit : lettre, indice, petite flèche au-dessus */
D2.vec = (x, y, l, i = '', o = {}) => { const f = o.fs || 15; return '<g class="vecu ' + (o.c || '') + '">' + '<text class="lb ' + (o.c || '') + '" x="' + n(x) + '" y="' + n(y) + '" style="font-size:' + f + 'px;font-style:italic">' + l + (i !== '' ? '<tspan dy="' + n(f * .22) + '" style="font-size:' + n(f * .72) + 'px">' + i + '</tspan>' : '') + '</text><path d="M' + n(x + f * .02) + ' ' + n(y - f * .72) + 'h' + n(f * .58) + 'm-3.500-2.600l3.500 2.600l-3.500 2.600" fill="none" stroke="currentColor" stroke-width="1.200"/></g>'; };
/* numéro d'un groupe dans son rond */
D2.num = (x, y, k, r = 12) => '<g class="nu"><circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + r + '" style="fill:var(--c' + k + ')"/><text x="' + n(x) + '" y="' + n(y + r * .4) + '" text-anchor="middle" style="font-size:' + n(r * 1.15) + 'px">' + k + '</text></g>';
/* flèche : t = classe de couleur (fF, fM, fV, fW, fK) */
D2.fl = (x1, y1, x2, y2, t = 'fK', w = 3) => {
  const L = Math.hypot(x2 - x1, y2 - y1); if (L < 1.5) return '';
  const u = (x2 - x1) / L, v = (y2 - y1) / L, h = Math.min(L * .6, 6 + w * 2.3), k = h * .42, X = x2 - u * h, Y = y2 - v * h;
  return '<g class="' + t + '"><path class="fh" d="M' + n(x1) + ' ' + n(y1) + 'L' + n(X + u * 1.5) + ' ' + n(Y + v * 1.5) + '" stroke-width="' + w + '"/><path class="fp" d="M' + n(x2) + ' ' + n(y2) + 'L' + n(X - v * k) + ' ' + n(Y + u * k) + 'L' + n(X + v * k) + ' ' + n(Y - u * k) + 'Z"/></g>';
};
/* flèche courbe autour de (x, y), de l'angle a0 à a1 en degrés (sens trigonométrique, 0 = vers la droite) */
D2.tour = (x, y, r, a0, a1, t = 'fW', w = 2.6) => {
  const R = Math.PI / 180, s = Math.sign(a1 - a0), P = a => [x + r * Math.cos(a * R), y - r * Math.sin(a * R)], b = a1 - s * Math.min(26, 640 / r), q = P(a0), e = P(b), f = P(a1), T = P(b), dx = Math.cos(b * R), dy = -Math.sin(b * R), k = 5;
  return '<g class="' + t + '"><path class="fh" d="M' + n(q[0]) + ' ' + n(q[1]) + 'A' + r + ' ' + r + ' 0 ' + (Math.abs(b - a0) > 180 ? 1 : 0) + ' ' + (s > 0 ? 0 : 1) + ' ' + n(e[0]) + ' ' + n(e[1]) + '" stroke-width="' + w + '"/><path class="fp" d="M' + n(f[0]) + ' ' + n(f[1]) + 'L' + n(T[0] + dx * k) + ' ' + n(T[1] + dy * k) + 'L' + n(T[0] - dx * k) + ' ' + n(T[1] - dy * k) + 'Z"/></g>';
};
/* le bâti : un trait et ses hachures, du côté s (1 = dessous) */
D2.sol = (x, y, L, c = 'c0', s = 1, a = 0) => { let h = ''; const N = Math.max(2, Math.round(L / 8)); for (let i = 0; i < N; i++) h += 'M' + n(-L / 2 + (i + .75) * L / N) + ' 0l-6 ' + 8 * s; return g(x, y, a, p('M' + n(-L / 2) + ' 0H' + n(L / 2), c) + p(h, c + ' fin')); };

/* ---------- les symboles plans. (x, y) = centre, a = angle de l'axe en degrés, s = taille (1 : cylindre de 44 × 20) ----------
   o.bras = [longueur, longueur] des traits de b de part et d'autre ; o.tige = longueur du trait qui part de a (0 pour ne pas le dessiner) */
const L0 = 22, H0 = 10;
const cadre = (l, h, a) => pl('M' + n(-l) + ' ' + n(-h) + 'H' + n(l) + 'V' + n(h) + 'H' + n(-l) + 'Z', a);
/* demi-longueur et demi-hauteur du cylindre : celles de la taille s, ou celles imposées par o.L et o.H */
const dim = (o, s) => [o.L || L0 * s, o.H || H0 * s];
const br = (o, l) => o.bras || [l + 16, l + 16];
const tg = (o, a, y, d = 15) => (o.tige === 0 ? '' : p('M0 ' + n(y) + 'v' + n(o.tige ?? d), a));
const F = {
  enc: (a, b, s) => p('M' + n(-26 * s) + ' 0H' + n(26 * s), a) + p('M0 0V' + n(-26 * s), b) + '<path class="' + b + ' plein" d="M0 0H' + n(9 * s) + 'L0 ' + n(-9 * s) + 'Z"/>',
  piv: (a, b, s, o) => { const [l, H] = dim(o, s), [u, v] = br(o, l), q = l + (o.q || 6 * s), h = H * .95; return tg(o, a, H) + cadre(l, H, a) + p('M' + n(-u) + ' 0H' + n(v) + 'M' + n(-q) + ' ' + n(-h) + 'V' + n(h) + 'M' + n(q) + ' ' + n(-h) + 'V' + n(h), b); },
  pgl: (a, b, s, o) => { const [l, H] = dim(o, s), [u, v] = br(o, l); return tg(o, a, H) + cadre(l, H, a) + p('M' + n(-u) + ' 0H' + n(v), b); },
  gli: (a, b, s, o) => { const [l, H] = dim(o, s), [u, v] = br(o, l); return tg(o, a, H) + cadre(l, H, a) + p('M' + n(-u) + ' 0H' + n(-l) + 'M' + n(l) + ' 0H' + n(v), b); },
  hel: (a, b, s, o) => { const [l, H] = dim(o, s), [u, v] = br(o, l), w = 2 * l / (o.N || 4), h = H * .72, f = (o.ph || 0) % 1; let d = ''; const M = 48; for (let i = 0; i <= M; i++) { const x = -l + 2 * l * i / M; d += (i ? 'L' : 'M') + n(x) + ' ' + n(-h * Math.sin(2 * Math.PI * ((x + l) / w - f))); } return tg(o, a, H) + cadre(l, H, a) + p(d, b + ' moyen') + p('M' + n(-u) + ' 0H' + n(-l) + 'M' + n(l) + ' 0H' + n(v), b); },
  rot: (a, b, s, o) => { const r = 11 * s, R = 16 * s; return tg(o, a, R, 14) + p('M' + n(-R * .98) + ' ' + n(-R * .2) + 'A' + n(R) + ' ' + n(R) + ' 0 1 0 ' + n(R * .98) + ' ' + n(-R * .2), a) + cir(0, 0, r, b + ' pl') + (o.bras === 0 ? '' : p('M' + n(r * .71) + ' ' + n(-r * .71) + 'l' + n(o.bras || 15) + ' ' + n(-(o.bras || 15)), b)); },
  sdo: (a, b, s, o) => { const r = 11 * s, R = 16 * s, c = d => [n(R * Math.cos(d * Math.PI / 180)), n(-R * Math.sin(d * Math.PI / 180))], A = (d1, d2) => 'M' + c(d1) + 'A' + n(R) + ' ' + n(R) + ' 0 0 0 ' + c(d2); return tg(o, a, R, 14) + p(A(150, 200) + A(222, 330), a) + cir(0, 0, r, b + ' pl') + p('M' + n(-r * .87) + ' ' + n(r * .5) + 'L' + n(-(R + 7) * .87) + ' ' + n((R + 7) * .5), b) + (o.bras === 0 ? '' : p('M' + n(r * .71) + ' ' + n(-r * .71) + 'l' + n(o.bras || 15) + ' ' + n(-(o.bras || 15)), b)); },
  apl: (a, b, s, o) => p('M' + n(-24 * s) + ' ' + n(3 * s) + 'H' + n(24 * s), a) + tg(o, a, 3 * s) + p('M' + n(-24 * s) + ' ' + n(-3 * s) + 'H' + n(24 * s) + 'M0 ' + n(-3 * s) + 'v-15', b),
  lan: (a, b, s, o) => { const r = 11 * s; return tg(o, a, H0 * s) + pl('M' + n(-L0 * s) + ' ' + n(-H0 * s * .5) + 'H' + n(L0 * s) + 'V' + n(H0 * s) + 'H' + n(-L0 * s) + 'Z', a) + cir(0, n(-H0 * s * .1), r * .98, b + ' pl') + p('M0 ' + n(-H0 * s * .1 - r) + 'v-14', b); },
  lre: (a, b, s, o) => p('M' + n(-27 * s) + ' 0H' + n(27 * s), a) + tg(o, a, 0) + pl('M' + n(-14 * s) + ' 0H' + n(14 * s) + 'L' + n(21 * s) + ' ' + n(-17 * s) + 'H' + n(-21 * s) + 'Z', b) + p('M0 ' + n(-17 * s) + 'v-13', b) + p('M' + n(-27 * s) + ' 0H' + n(27 * s), a),
  pon: (a, b, s, o) => p('M' + n(-24 * s) + ' 0H' + n(24 * s), a) + tg(o, a, 0) + cir(0, -10 * s - 1.4, 10 * s, b + ' pl') + p('M0 ' + n(-20 * s - 1.4) + 'v-13', b)
};
/* vus en bout : on regarde le long de l'axe */
const B = {
  enc: F.enc,
  piv: (a, b, s, o) => { const r = 10 * s; return tg(o, a, r) + cir(0, 0, r, a + ' pl') + (o.bras === 0 ? '' : p('M' + n(r * .71) + ' ' + n(-r * .71) + 'l' + n(o.bras || 14) + ' ' + n(-(o.bras || 14)), b)); },
  pgl: (a, b, s, o) => { const r = 10 * s; return tg(o, a, r) + cir(0, 0, r, a + ' pl') + (o.bras === 0 ? '' : p('M0 0L' + n(r * .71 + (o.bras || 14)) + ' ' + n(-r * .71 - (o.bras || 14)), b)) + '<circle class="' + b + ' plein" r="' + n(3.4 * s) + '"/>'; },
  gli: (a, b, s, o) => { const r = 11 * s; return tg(o, a, r) + pl('M' + n(-r) + ' ' + n(-r) + 'H' + n(r) + 'V' + n(r) + 'H' + n(-r) + 'Z', a) + p('M' + n(-r * .72) + ' ' + n(-r * .72) + 'L' + n(r * .72) + ' ' + n(r * .72) + 'M' + n(r * .72) + ' ' + n(-r * .72) + 'L' + n(-r * .72) + ' ' + n(r * .72), b + ' moyen') + p('M0 0V' + n(-r - 14), b); },
  hel: (a, b, s, o) => { const r = 11 * s; return tg(o, a, r) + cir(0, 0, r, a + ' pl') + '<path class="tr ' + b + ' moyen" d="M' + n(r * .52) + ' ' + n(-r * .3) + 'A' + n(r * .6) + ' ' + n(r * .6) + ' 0 1 0 ' + n(r * .52) + ' ' + n(r * .3) + '"/>' + '<circle class="' + b + ' plein" r="' + n(2.4 * s) + '"/>'; },
  rot: F.rot, sdo: F.sdo, apl: F.apl,
  lan: (a, b, s, o) => { const r = 10 * s, R = 14.5 * s; return tg(o, a, R) + p('M' + n(-R) + ' 0A' + n(R) + ' ' + n(R) + ' 0 0 0 ' + n(R) + ' 0', a) + cir(0, 0, r, b + ' pl') + p('M0 ' + n(-r) + 'v-14', b); },
  lre: (a, b, s, o) => tg(o, a, 0) + pl('M0 -1.4L' + n(11 * s) + ' ' + n(-17 * s) + 'H' + n(-11 * s) + 'Z', b) + p('M0 ' + n(-17 * s) + 'v-13', b) + p('M' + n(-24 * s) + ' 0H' + n(24 * s), a),
  pon: F.pon
};
D2.sym = (id, x, y, ang, a, b, s = 1, o = {}) => g(x, y, ang, F[id](a, b, s, o));
D2.bout = (id, x, y, ang, a, b, s = 1, o = {}) => g(x, y, ang, B[id](a, b, s, o));

/* ---------- les symboles dans l'espace : une seule définition, dessinée ici en perspective et dans la vue 3D en gros trait (S.sym3, dans portail3d.js) ----------
   Repère du laboratoire des liaisons : axe suivant x, normale suivant z. q = 1 pièce fixe, 2 pièce mobile.
   cyl : [centre, demi-longueur suivant x, rayon] ; cu : cercle qui fait toujours face à l'œil, de a0 à a1 en degrés */
const rect = (x, y, z) => [[-x, -y, z], [x, -y, z], [x, y, z], [-x, y, z], [-x, -y, z]];
const heli = (L, r, p0) => { const P = []; for (let i = 0; i <= 90; i++) { const x = -L + 2 * L * i / 90, a = 2 * Math.PI * x / p0; P.push([x, -r * Math.cos(a), r * Math.sin(a)]); } return P; };
D2.S3 = {
  enc: [{ q: 1, l: [[-1.3, 0, 0], [1.3, 0, 0]] }, { q: 2, l: [[0, 0, 0], [0, 0, 1.3]] }, { q: 2, plein: [[0, 0, 0], [.4, 0, 0], [0, 0, .4]] }],
  piv: [{ q: 1, l: [[0, 0, -.33], [0, 0, -.95]] }, { q: 1, cyl: [[0, 0, 0], .5, .33] }, { q: 2, l: [[-1.5, 0, 0], [1.75, 0, 0]] }, { q: 2, l: [[-.68, 0, -.36], [-.68, 0, .36]] }, { q: 2, l: [[.68, 0, -.36], [.68, 0, .36]] }],
  gli: [{ q: 1, l: [[-1.6, 0, -.1], [1.6, 0, -.1]] }, { q: 2, box: [[0, 0, -.1], .6, .42, .36] }, { q: 1, croix: [[0, 0, -.1], .6, .42, .36] }, { q: 2, l: [[0, 0, .26], [0, 0, .95]] }],
  hel: [{ q: 1, l: [[0, 0, -.33], [0, 0, -.95]] }, { q: 1, cyl: [[0, 0, 0], .55, .33] }, { q: 2, l: heli(.55, .335, .36), devant: 1 }, { q: 2, l: [[-1.5, 0, 0], [1.75, 0, 0]] }],
  pgl: [{ q: 1, l: [[0, 0, -.33], [0, 0, -.95]] }, { q: 1, cyl: [[0, 0, 0], .7, .33] }, { q: 2, l: [[-1.6, 0, 0], [1.75, 0, 0]] }],
  sdo: [{ q: 1, l: [[0, 0, -.855], [0, 0, -1.25]] }, { q: 1, cu: [[0, 0, 0], .78, 165, 375], trou: 1 }, { q: 2, cu: [[0, 0, 0], .55, 0, 360] }, { q: 2, l: [[.57, 0, 0], [1.2, 0, 0]] }, { q: 2, l: [[0, 0, .6], [0, 0, 1.4]] }],
  rot: [{ q: 1, l: [[0, 0, -.855], [0, 0, -1.25]] }, { q: 1, cu: [[0, 0, 0], .78, 165, 375] }, { q: 2, cu: [[0, 0, 0], .55, 0, 360] }, { q: 2, l: [[0, 0, .6], [0, 0, 1.4]] }],
  apl: [{ q: 1, l: [[0, 0, -.07], [0, 0, -.75]] }, { q: 1, l: rect(1.15, .8, -.07), f: 1 }, { q: 2, l: rect(.95, .62, .1), f: 1 }, { q: 2, l: [[0, 0, .1], [0, 0, .95]] }],
  lan: [{ q: 1, l: [[0, 0, -.66], [0, 0, -1.15]] }, { q: 1, demi: [[0, 0, 0], .95, .66] }, { q: 2, cu: [[0, 0, 0], .5, 0, 360] }, { q: 2, l: [[0, 0, .55], [0, 0, 1.2]] }],
  lre: [{ q: 1, l: [[0, 0, 0], [0, 0, -.6]] }, { q: 1, l: rect(1.35, .9, 0), f: 1 }, { q: 2, coin: [.75, 1.05, .32, .55] }, { q: 2, l: [[0, 0, .55], [0, 0, 1.15]] }],
  pon: [{ q: 1, l: [[0, 0, 0], [0, 0, -.6]] }, { q: 1, l: rect(1.2, .85, 0), f: 1 }, { q: 2, cu: [[0, 0, .47], .45, 0, 360] }, { q: 2, l: [[0, 0, .92], [0, 0, 1.5]] }]
};
/* projection de la vue 3D par défaut : l'œil est à droite, devant et un peu au-dessus */
const AZ = -1.05, EL = .42, ca = Math.cos(AZ), sa = Math.sin(AZ), ce = Math.cos(EL), se = Math.sin(EL), oeil = [ce * ca, ce * sa, se];
D2.persp = (id, x, y, a, b, s = 26) => {
  const P = q => [n(x + s * (-sa * q[0] + ca * q[1])), n(y - s * (-se * ca * q[0] - se * sa * q[1] + ce * q[2]))], C = k => (k === 1 ? a : b);
  const L = (pts, z) => 'M' + pts.map(P).map(q => q.join(' ')).join('L') + (z ? 'Z' : '');
  const an = (c, r, xx, a0, a1, N = 24) => Array.from({ length: N + 1 }, (_, i) => { const t = a0 + (a1 - a0) * i / N; return [c[0] + xx, c[1] + r * Math.cos(t), c[2] + r * Math.sin(t)]; });
  const f0 = Math.atan2(oeil[2], oeil[1]);  /* direction de l'œil dans le plan (y, z) */
  return D2.S3[id].map(e => {
    const c = C(e.q);
    if (e.plein) return '<path class="' + c + ' plein" d="' + L(e.plein, 1) + '"/>';
    if (e.cyl) { const [q, h, r] = e.cyl; return pl(L([...an(q, r, h, f0 - Math.PI / 2, f0 + Math.PI / 2), ...an(q, r, -h, f0 + Math.PI / 2, f0 - Math.PI / 2)], 1), c + ' vol') + p(L(an(q, r, h, 0, 2 * Math.PI, 40), 1), c); }
    if (e.demi) { const [q, h, r] = e.demi, w = 2 * Math.PI, t = f0 + Math.PI / 2;  /* la gouttière : le fond, la bille, puis la paroi de devant */
      return pl(L([...an(q, r, -h, Math.PI, w), ...an(q, r, h, w, Math.PI)], 1), c + ' vol') + cir(...P(q), s * .5, b + ' pl vol') + pl(L([...an(q, r, h, t, Math.PI), ...an(q, r, -h, Math.PI, t)], 1), c + ' vol') + p(L(an(q, r, h, Math.PI, w)), c); }
    if (e.box) { const [q, h, r, k] = e.box, S = (u, v, w) => [q[0] + u * h, q[1] + v * r, q[2] + w * k]; return pl(L([S(-1, -1, -1), S(1, -1, -1), S(1, -1, 1), S(-1, -1, 1)], 1), c + ' vol') + pl(L([S(-1, -1, 1), S(1, -1, 1), S(1, 1, 1), S(-1, 1, 1)], 1), c + ' vol') + pl(L([S(1, -1, -1), S(1, 1, -1), S(1, 1, 1), S(1, -1, 1)], 1), c + ' vol'); }
    if (e.croix) { const [q, h, r, k] = e.croix, S = (v, w) => [q[0] + h, q[1] + v * r * .8, q[2] + w * k * .8]; return p(L([S(-1, -1), S(1, 1)]) + L([S(-1, 1), S(1, -1)]), c + ' moyen') + p(L([[q[0] + h, q[1], q[2]], [q[0] + h + 1, q[1], q[2]]]), c); }
    if (e.coin) { const [h, H, w, z] = e.coin; return pl(L([[-h, 0, 0], [h, 0, 0], [H, -w, z], [-H, -w, z]], 1), c + ' vol') + pl(L([[h, 0, 0], [H, w, z], [H, -w, z]], 1), c + ' vol') + pl(L([[-H, -w, z], [H, -w, z], [H, w, z], [-H, w, z]], 1), c + ' vol'); }
    if (e.cu) { const [q, r, a0, a1] = e.cu, o = P(q), R = s * r, t = v => [n(o[0] + R * Math.cos(v * Math.PI / 180)), n(o[1] - R * Math.sin(v * Math.PI / 180))], A = (u, v) => 'M' + t(u).join(' ') + 'A' + n(R) + ' ' + n(R) + ' 0 ' + (v - u > 180 ? 1 : 0) + ' 0 ' + t(v).join(' ');
      if (id === 'lan') return '';
      if (e.trou) { const m = 360 + Math.atan2(-se * ca, -sa) * 180 / Math.PI; return p(A(a0, m - 13) + A(m + 13, a1), c); }
      return a1 - a0 === 360 ? cir(o[0], o[1], R, c + ' pl vol') : p(A(a0, a1), c); }
    /* l'hélice : on ne dessine que le côté tourné vers l'œil */
    if (e.devant) { let d = '', k = 0; e.l.forEach(q => { if (q[1] * oeil[1] + q[2] * oeil[2] > -.02) { d += (k ? 'L' : 'M') + P(q).join(' '); k = 1; } else k = 0; }); return p(d, c + ' moyen'); }
    /* un trait qui traverse un cylindre ou un prisme : la partie cachée n'est pas dessinée */
    const cy = D2.S3[id].find(z => z.cyl || z.box), h = cy && (cy.cyl ? cy.cyl[1] : cy.box[1]);
    if (cy && e.l.length === 2 && e.l[0][2] === e.l[1][2] && e.l[0][0] < -h && e.q !== cy.q) { const q0 = e.l[0], q1 = e.l[1], r = cy.cyl ? cy.cyl[2] : .42, m = [-h - r * .72, q0[1], q0[2]]; return p(L([q0, m]), c) + p(L([[h, q0[1], q0[2]], q1]), c); }
    return (e.f ? pl : p)(L(e.l, 0), c + (e.f ? ' vol' : ''));
  }).join('');
};
}
