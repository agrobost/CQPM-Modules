/* graphique.js : la résolution graphique (SG) : la feuille quadrillée, la règle, le déroulé d'un tracé pas à pas, puis les chapitres `force-dessinee` et `deux-forces`.
   Les trois tracés à l'échelle (potence, vantail, funiculaire) sont dans epures.js.
   UNE FEUILLE se mesure en centimètres : u = nombre de pixels d'un centimètre, environ 37 sur un ordinateur, donc le tracé y a sa vraie taille ; moins sur un téléphone.
   Une longueur lue à la règle est arrondie au millimètre, comme sur le papier. Le calcul exact est toujours fait à côté, pour comparer. */
{
const SG = window.SG = {}, $ = S.$, press = S.press, inl = S.inl, fr = K.fr, tx = K.tx, { n, p, g, t, num, vec, fl, tour } = D2, nb = '\u00a0', rad = Math.PI / 180;
let no = 0;
const lerp = (a, b, k) => a + (b - a) * k, mix = (P, Q, k) => [lerp(P[0], Q[0], k), lerp(P[1], Q[1], k)], cla = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), doux = k => k * k * (3 - 2 * k), part = (k, a, b) => doux(cla((k - a) / (b - a)));
const mm = v => Math.round(v * 10) / 10;                 /* lecture à la règle, au millimètre */
const inter = (P, d, Q, e) => { const D = d[0] * e[1] - d[1] * e[0], s = ((Q[0] - P[0]) * e[1] - (Q[1] - P[1]) * e[0]) / D; return [P[0] + s * d[0], P[1] + s * d[1]]; };
const fx = q => inl(q.replace(/\$\$(.+?)\$\$/g, (m, f) => K.tex(f, true)));  /* $$…$$ : formule seule sur sa ligne */
const uni = (P, Q) => { const L = Math.hypot(Q[0] - P[0], Q[1] - P[1]) || 1; return [(Q[0] - P[0]) / L, (Q[1] - P[1]) / L]; };
Object.assign(SG, { lerp, mix, cla, doux, part, mm, inter, uni, fx });

/* ---------- la feuille ---------- */
SG.papier = (w, h, u) => { const id = 'sg-q' + ++no; return '<defs><pattern id="' + id + '" width="' + n(u) + '" height="' + n(u) + '" patternUnits="userSpaceOnUse"><path class="q5" d="M' + n(u / 2) + ' 0V' + n(u) + 'M0 ' + n(u / 2) + 'H' + n(u) + '"/><path class="q1" d="M0 0H' + n(u) + 'M0 0V' + n(u) + '"/></pattern></defs><rect class="pap" width="' + n(w) + '" height="' + n(h) + '" rx="8"/><rect width="' + n(w) + '" height="' + n(h) + '" rx="8" fill="url(#' + id + ')"/>'; };
/* le nom d'une zone, et la règle graphique de son échelle : 2 cm */
SG.titre = (x, y, u, a, b) => '<g class="ztit">' + t(x, y, a, { an: 'start', c: 'pt' }) + p('M' + n(x) + ' ' + n(y + 15) + 'h' + n(2 * u) + 'm0 -4v8M' + n(x) + ' ' + n(y + 11) + 'v8M' + n(x + u) + ' ' + n(y + 12) + 'v6', 'ink fin') + t(x + 2 * u + 9, y + 20, b, { an: 'start', c: 'mu' }) + '</g>';
/* une droite d'action qui passe par P, de direction d, entre les abscisses s0 et s1 comptées en px depuis P ; k = part déjà tracée */
SG.droite = (P, d, s0, s1, k = 1, c = 'act') => '<path class="' + c + '" d="M' + n(P[0] + d[0] * s0) + ' ' + n(P[1] + d[1] * s0) + 'L' + n(P[0] + d[0] * lerp(s0, s1, k)) + ' ' + n(P[1] + d[1] * lerp(s0, s1, k)) + '"/>';
SG.point = (P, l, dx, dy, c = '') => '<circle class="ptf ' + c + '" cx="' + n(P[0]) + '" cy="' + n(P[1]) + '" r="4.6"/>' + (l ? t(P[0] + dx, P[1] + dy, l, { c: 'pt ' + c }) : '');
/* la règle graduée, posée le long de [ab], du côté s ; zéro en a. La lecture est écrite au bout */
SG.regle = (a, b, u, s, lu, o = 1) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) / u, an = Math.atan2(b[1] - a[1], b[0] - a[0]) / rad, N = Math.max(2, Math.ceil(L + .35)), h = .95 * u, fl2 = Math.abs(an) > 90.5, pas = u > 30 ? 1 : 2; let d = '', e = '', T = '';
  for (let i = 0; i <= N * 10; i += pas) { const x = n(i * u / 10); if (i % 10 === 0) e += 'M' + x + ' 0v' + n(s * .4 * u); else d += 'M' + x + ' 0v' + n(s * (i % 5 ? .17 : .27) * u); }
  for (let i = 0; i <= N; i++) T += '<text class="rgt" transform="translate(' + n(i * u) + ' ' + n(s * .67 * u) + ') rotate(' + (fl2 ? 180 : 0) + ')" y="4">' + i + '</text>';
  const m = L * u;
  return '<g class="rgl" opacity="' + n(o) + '" transform="translate(' + n(a[0]) + ' ' + n(a[1]) + ') rotate(' + n(an * 100) / 100 + ')"><rect x="' + n(-.35 * u) + '" y="' + n(s > 0 ? 0 : -h) + '" width="' + n((N + .7) * u) + '" height="' + n(h) + '" rx="3"/><path class="g5" d="' + d + '"/><path class="g1" d="' + e + '"/>' + T + '<path class="rgm" d="M' + n(m) + ' ' + n(-s * 7) + 'V' + n(s * h) + '"/>' + (lu ? '<g transform="translate(' + n(m / 2) + ' ' + n(s * (h + 14)) + ') rotate(' + (fl2 ? 180 : 0) + ')"><rect class="rgb" x="' + (lu.length > 8 ? -39 : -29) + '" y="-12" width="' + (lu.length > 8 ? 78 : 58) + '" height="23" rx="11"/><text class="rgv" y="4.500">' + lu + '</text></g>' : '') + '</g>';
};
/* une ligne de cote : flèches et texte ; d = décalage du texte */
SG.cote = (a, b, s, d = -7, v = 0) => { const [x, y] = uni(a, b), f = (P, q) => 'M' + n(P[0]) + ' ' + n(P[1]) + 'l' + n(q * 8 * x - 2.6 * y) + ' ' + n(q * 8 * y + 2.6 * x) + 'M' + n(P[0]) + ' ' + n(P[1]) + 'l' + n(q * 8 * x + 2.6 * y) + ' ' + n(q * 8 * y - 2.6 * x), m = mix(a, b, .5); return '<path class="cotl" d="M' + n(a[0]) + ' ' + n(a[1]) + 'L' + n(b[0]) + ' ' + n(b[1]) + f(a, 1) + f(b, -1) + '"/>' + (v ? '<text class="lb" transform="translate(' + n(m[0] + d) + ' ' + n(m[1]) + ') rotate(-90)" text-anchor="middle">' + s + '</text>' : t(m[0], m[1] + d, s)); };
/* une flèche de force de P vers Q, tracée jusqu'à k, et son nom */
SG.force = (P, Q, k = 1, w = 3.6) => { const R = mix(P, Q, k); return fl(...P, ...R, 'fF', w); };
SG.nom = (x, y, l, i, fs = 16) => vec(x, y, l, i, { c: 'cF', fs });

/* ---------- le déroulé d'un tracé : le dessin, les numéros d'étape, le texte à gauche, le tableau à droite, les réglages dessous ----------
   o.E = titres des étapes ; o.des(W, i, k) = dessin ; o.txt(i) et o.tab(i) = texte et tableau ; o.reg = réglages [id, nom, min, max, pas, valeur, affichage] ; o.dur = durée de chaque étape en ms */
SG.epure = (id, o) => {
  const e = $(id), N = o.E.length; let i = 0, k = 1, r = 0;
  e.innerHTML = '<div class="ep-d"></div><div class="ep-n" role="group" aria-label="Étapes du tracé"><button type="button" class="seg" data-d="-1" aria-label="Étape précédente">←</button><span class="ep-c">' + o.E.map((q, j) => '<button type="button" class="seg" data-i="' + j + '" aria-label="Étape ' + (j + 1) + ', ' + q.replace(/<[^>]+>|&nbsp;/g, ' ') + '">' + (j + 1) + '</button>').join('') + '</span><button type="button" class="seg" data-d="1">Suivant →</button></div><div class="ep-b"><div class="ep-t" aria-live="polite"></div><div class="ep-r"></div></div>' + (o.reg ? '<div class="ep-g">' + o.reg.map(q => '<div class="ctl"><label for="' + q[0] + '"><span>' + q[1] + '</span> <output id="' + q[0] + '-o"></output></label><input type="range" id="' + q[0] + '" min="' + q[2] + '" max="' + q[3] + '" step="' + q[4] + '" value="' + q[5] + '"></div>').join('') + '</div>' : '');
  const [d, nav, T, R] = ['.ep-d', '.ep-n', '.ep-t', '.ep-r'].map(q => e.querySelector(q)), B = [...e.querySelectorAll('.ep-c button')], [av, ap] = [nav.firstElementChild, nav.lastElementChild];
  const V = o.V = {}, lis = () => (o.reg || []).forEach(q => { V[q[0]] = +$(q[0]).value; $(q[0] + '-o').textContent = q[6](V[q[0]]); });
  lis();
  const des = D2.toile(d, W => o.des(W, i, k)), ecris = () => { T.innerHTML = '<h3>' + (i + 1) + '. ' + o.E[i] + '</h3>' + fx(o.txt(i)); R.innerHTML = fx(o.tab(i)); };
  const go = j => {
    const av0 = j > i; i = cla(j, 0, N - 1); cancelAnimationFrame(r); B.forEach((b, q) => { b.setAttribute('aria-pressed', q === i); b.classList.toggle('fait', q < i); }); av.disabled = !i; ap.disabled = i === N - 1; ecris();
    if (!av0 || K.reduce) { k = 1; des(); return; }
    const D = (o.dur && o.dur[i]) || 900; let t0 = 0; k = 0;
    const pas = q => { t0 = t0 || q; k = Math.min(1, (q - t0) / D); des(); if (k < 1) r = requestAnimationFrame(pas); }; r = requestAnimationFrame(pas);
  };
  nav.addEventListener('click', q => { const b = q.target.closest('button'); if (b) go(b.dataset.d ? i + +b.dataset.d : +b.dataset.i); });
  e.addEventListener('input', () => { cancelAnimationFrame(r); k = 1; lis(); des(); ecris(); });
  go(0); return { go, des };
};
/* le tableau du bilan : une ligne par force ; '?' = inconnu */
SG.bilan = (tete, L) => '<table class="bil"><thead><tr>' + tete.map(q => '<th scope="col">' + q + '</th>').join('') + '</tr></thead><tbody>' + L.map(l => '<tr><th scope="row">' + l[0] + '</th>' + l.slice(1).map((c, j) => '<td data-l="' + tete[j + 1] + '"' + (c === '?' ? ' class="inc">?' : '>' + c) + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
/* règle contre calcul */
SG.compare = L => '<table class="bil cmp"><thead><tr><th scope="col">Force</th><th scope="col">À la règle</th><th scope="col">Par le calcul</th><th scope="col">Écart</th></tr></thead><tbody>' + L.map(([l, a, b]) => '<tr><th scope="row">' + l + '</th><td data-l="À la règle">' + fr(a, 0) + nb + 'N</td><td data-l="Par le calcul">' + fr(b, 0) + nb + 'N</td><td data-l="Écart">' + fr(Math.abs(a - b) / b * 100, 1) + nb + '%</td></tr>').join('') + '</tbody></table>';

/* ---------- de quoi dessiner des pièces ---------- */
const rect = SG.rect = (x, y, w, h, c, r = 0, at = '') => '<rect class="' + c + '" x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" rx="' + n(r) + '" ' + at + '/>';
const rond = SG.rond = (x, y, r, c) => '<circle class="' + c + '" cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '"/>';
const tr = SG.tr = (d, c) => '<path class="' + c + '" d="' + d + '"/>';
/* un axe d'articulation vu en bout : rondelle, tête, reflet */
SG.axe = (x, y, r) => rond(x, y, r * 1.75, 'v-s') + rond(x, y, r, 'v-n') + tr('M' + n(x - r * .45) + ' ' + n(y - r * .35) + 'a' + n(r * .6) + ' ' + n(r * .6) + ' 0 0 1 ' + n(r * .8) + ' ' + n(-r * .1), 'v-r');
/* une chaîne de (x, y) à (X, Y), maillon m px */
SG.chaine = (P, Q, m) => { const L = Math.hypot(Q[0] - P[0], Q[1] - P[1]), N = Math.max(2, Math.round(L / m)), q = L / N, a = Math.atan2(Q[1] - P[1], Q[0] - P[0]) / rad; let s = ''; for (let i = 0; i < N; i++) s += i % 2 ? '<path class="mail1" d="M' + n(i * q - q * .18) + ' 0h' + n(q * 1.36) + '" stroke-width="' + n(m * .3) + '"/>' : ''; for (let i = 0; i < N; i += 2) s += '<rect class="mail0" x="' + n(i * q - q * .2) + '" y="' + n(-m * .34) + '" width="' + n(q * 1.4) + '" height="' + n(m * .68) + '" rx="' + n(m * .34) + '" stroke-width="' + n(m * .24) + '"/>'; return g(P[0], P[1], a, s); };
/* un crochet de levage : la tige en haut en (x, y), l'appui de l'anneau en (x, y + 1.5 s) */
SG.crochet = (x, y, s) => g(x, y, 0, rect(-.26 * s, 0, .52 * s, .42 * s, 'v-n', .08 * s) + tr('M' + [-.15, .4].map(v => n(v * s)).join(' ') + 'C' + [-.18, .62, -.74, .78, -.74, 1.34].map(v => n(v * s)).join(' ') + 'C' + [-.74, 1.86, -.32, 2.1, .06, 2.1].map(v => n(v * s)).join(' ') + 'C' + [.5, 2.1, .84, 1.76, .84, 1.24].map(v => n(v * s)).join(' ') + 'C' + [.66, 1.2, .5, 1.26, .44, 1.34].map(v => n(v * s)).join(' ') + 'C' + [.36, 1.58, .18, 1.66, .02, 1.66].map(v => n(v * s)).join(' ') + 'C' + [-.2, 1.66, -.36, 1.5, -.34, 1.28].map(v => n(v * s)).join(' ') + 'C' + [-.3, .92, .14, .74, .15, .4].map(v => n(v * s)).join(' ') + 'Z', 'v-o'));
/* un moteur électrique à pattes, vu de côté, suspendu par son anneau : (x, y) = l'anneau, L = longueur du corps */
SG.moteur = (x, y, L) => { const h = L * .56, y0 = L * .13; let f = ''; for (let i = 1; i < 9; i++) f += 'M' + n(-L * .36) + ' ' + n(y0 + h * i / 9) + 'h' + n(L * .66); return g(x, y, 0, tr('M0 ' + n(L * .02) + 'a' + n(L * .05) + ' ' + n(L * .05) + ' 0 1 1 -.1 0', 'an') + rect(-L * .05, y0 - L * .035, L * .1, L * .05, 'v-n') + rect(L * .42, y0 + h * .42, L * .2, h * .16, 'v-s', 1) + rect(-L * .5, y0 + h * .05, L * .13, h * .9, 'v-n', L * .04) + rect(-L * .38, y0, L * .7, h, 'v-m', L * .03) + tr(f, 'v-t') + rect(L * .31, y0 + h * .03, L * .12, h * .94, 'v-m2', L * .02) + rect(-L * .15, y0 + h * .24, L * .26, h * .36, 'v-n', L * .02) + [[-.07, .3], [.03, .3], [-.07, .54], [.03, .54]].map(q => rond(L * (q[0] - .03 + .01), y0 + h * q[1], L * .012, 'v-s')).join('') + tr('M' + n(-L * .3) + ' ' + n(y0 + h) + 'h' + n(L * .2) + 'v' + n(L * .06) + 'h' + n(-L * .24) + 'zM' + n(L * .08) + ' ' + n(y0 + h) + 'h' + n(L * .2) + 'l' + n(L * .04) + ' ' + n(L * .06) + 'h' + n(-L * .24) + 'z', 'v-n')); };
/* une chandelle de levage et son œil ; un châssis de groupe motopompe de 1,4 m, points de levage à ±0,5 m, (x, y) = milieu entre les deux yeux, s = px par mètre */
SG.groupe = (x, y, s) => { const R = (a, b, w, h, c, q = 0) => rect(a * s, b * s, w * s, h * s, c, q * s), yb = .52;
  return g(x, y, 0, [-1, 1].map(q => tr('M' + n((.5 * q - .035) * s) + ' ' + n(yb * s) + 'V' + n(.05 * s) + 'a' + n(.035 * s) + ' ' + n(.05 * s) + ' 0 0 1 ' + n(.07 * s) + ' 0V' + n(yb * s) + 'Z', 'v-s') + rond(.5 * q * s, .02 * s, .045 * s, 'v-s') + rond(.5 * q * s, .02 * s, .021 * s, 'v-vide')).join('')
    + g(-.1 * s, .02 * s, 0, SG.moteur(0, -.0 * s, .52 * s).replace(/<path class="an"[^>]*>/, '')) + R(.18, .17, .1, .13, 'v-o', .02)
    + tr('M' + n(.3 * s) + ' ' + n(.1 * s) + 'h' + n(.12 * s) + 'l' + n(-.02 * s) + ' ' + n(-.015 * s) + 'h' + n(-.08 * s) + 'z', 'v-n') + R(.32, .1, .08, .08, 'v-m2') + rond(.36 * s, .26 * s, .115 * s, 'v-m') + rond(.36 * s, .26 * s, .055 * s, 'v-m2') + rond(.36 * s, .26 * s, .02 * s, 'v-n') + R(.27, .36, .18, .08, 'v-n')
    + R(-.42, .4, .74, .05, 'v-n') + R(-.7, yb - .075, 1.4, .1, 'v-g1', .008) + R(-.7, yb - .075, 1.4, .014, 'v-c1') + R(-.7, yb + .011, 1.4, .014, 'v-f1')); };

/* ======================= une force à l'échelle ======================= */
SG.fleche = () => D2.toile($('sg-fleche'), W => {
  const large = W >= 560, SW = large ? 18 : 12.4, u = W / SW, A = [(large ? 5 : 2.4) * u, (large ? 5.2 : 6) * u], an = -28 * rad, L = 5.8 * u, d = [Math.cos(an), Math.sin(an)], B = [A[0] + d[0] * L, A[1] + d[1] * L], N = [-d[1], d[0]], m = mix(A, B, .5);
  const mot = (x, y, a, b, an = 'start') => t(x, y, a, { an, c: 'pt' }) + t(x, y + 18, b, { an, c: 'mu' });
  const lien = (x, y, X, Y) => tr('M' + n(x) + ' ' + n(y) + 'L' + n(X) + ' ' + n(Y), 'cotf');
  return { h: (large ? 7.6 : 9) * u, a: 'Une flèche de force et ses quatre informations : le point d’application A, la droite d’action, le sens et la norme, ici 5,8 cm pour 2 900 newtons.', s: SG.papier(W, (large ? 7.6 : 9) * u, u)
    + SG.droite(A, d, -1.7 * u, L + 2 * u) + SG.regle(A, B, u, 1, '') + fl(...A, ...B, 'fF', 4.2) + SG.point(A, 'A', -4, large ? -14 : -14)
    + lien(A[0] - 1.1 * u * d[0] - 2, A[1] - 1.1 * u * d[1] - 6, A[0] - 1.35 * u, A[1] - (large ? 1.75 : 1.5) * u) + mot(A[0] - (large ? 4.4 : 1.9) * u, A[1] - (large ? 2.45 : 2.5) * u, '2. La droite d’action', 'elle porte la flèche')
    + lien(A[0] - 5, A[1] + 7, A[0] - 1 * u, A[1] + 1.2 * u) + mot(A[0] - (large ? 4.4 : 1.9) * u, A[1] + 1.55 * u, '1. Le point', 'là où la force agit')
    + lien(B[0] + 3, B[1] - 7, B[0] + (large ? -.4 : -1.2) * u, B[1] - 1 * u) + mot(B[0] + (large ? -1.2 : -5.4) * u, B[1] - 1.55 * u, '3. Le sens', 'la pointe de la flèche', 'start')
    + mot(...(large ? [m[0] + 1.9 * u, m[1] + 1.95 * u] : [m[0] - .4 * u, m[1] + 2.9 * u]), '4. La norme', '5,8 cm × 500 N/cm = 2' + nb + '900' + nb + 'N') };
});

/* ======================= l'élingue à deux brins ======================= */
SG.elingue = () => {
  const P = 5000, eN = 1000, e = .5;
  const calc = a => ({ T: P / 2 / Math.cos(a / 2 * rad), h: e / Math.tan(a / 2 * rad) });
  const o = { E: ['Isoler l’anneau', 'Poser la force connue', 'Reporter les directions', 'Fermer, puis mesurer'], dur: { 1: 800, 2: 2200, 3: 1700 }, reg: [['el-a', 'Angle entre les deux brins', 40, 140, 5, 60, v => v + nb + '°']] };
  o.des = (W, i, k) => {
    const large = W >= 640, SW = large ? 24 : 13, u = W / SW, h1 = 13.6, h2 = 8, cm = .2, s = u / cm, al = o.V['el-a'], c = calc(al), A = [(large ? 7 : 6.5) * u, 3.8 * u], hh = c.h * s, G = [A[0] - e * s, A[1] + hh], D = [A[0] + e * s, A[1] + hh], d1 = uni(A, G), d2 = uni(A, D), z = [SG.papier(W, (large ? h1 : h1 + h2) * u, u)], f = i ? .22 : 1;
    z.push(SG.titre(.5 * u, .5 * u + 12, u, 'Figure', 'échelle 1:20'));
    const cr = .62 * u, yc = A[1] - .4 * u - 1.66 * cr; z.push('<g opacity="' + f + '">' + SG.chaine([A[0] + d1[0] * .5 * u, A[1] + d1[1] * .5 * u], [G[0], G[1] + .1 * u], .3 * u) + SG.chaine([A[0] + d2[0] * .5 * u, A[1] + d2[1] * .5 * u], [D[0], D[1] + .1 * u], .3 * u) + SG.groupe(A[0], A[1] + hh, s)  + tr('M' + n(A[0]) + ' 0V' + n(yc + 2), 'cable') + '</g>');
    z.push('<ellipse class="ann0" cx="' + n(A[0]) + '" cy="' + n(A[1]) + '" rx="' + n(.36 * u) + '" ry="' + n(.5 * u) + '" stroke-width="' + n(.2 * u) + '"/><ellipse class="ann1" cx="' + n(A[0]) + '" cy="' + n(A[1]) + '" rx="' + n(.33 * u) + '" ry="' + n(.47 * u) + '" stroke-width="' + n(.06 * u) + '"/>', '<g opacity="' + f + '">' + SG.crochet(A[0], yc, cr) + '</g>');
    /* l'angle */
    const ra = Math.min(2.1 * u, hh * .75 / Math.max(.3, Math.cos(al / 2 * rad))); z.push(tr('M' + n(A[0] + d1[0] * ra) + ' ' + n(A[1] + d1[1] * ra) + 'A' + n(ra) + ' ' + n(ra) + ' 0 0 0 ' + n(A[0] + d2[0] * ra) + ' ' + n(A[1] + d2[1] * ra), 'cotl') + t(A[0], A[1] + ra + (al > 110 ? 20 : -8), al + '°'));
    const LT = c.T / eN * u, LP = P / eN * u, q = i ? 1 : 0;
    if (q) z.push(SG.droite(A, d1, -.9 * u, Math.max(4.4 * u, LT + .8 * u)), SG.droite(A, d2, -.9 * u, Math.max(4.4 * u, LT + .8 * u)));
    if (i) { const k1 = i === 1 ? part(k, 0, .5) : 1, lh = 2.6 * u; z.push(fl(A[0], A[1], A[0], A[1] - lh * k1, 'fF', 3.8), SG.nom(A[0] + 12, A[1] - lh * .7, 'F', '')); if (i === 3) { const k3 = part(k, .5, .8), l3 = 2.6 * u * c.T / P; z.push(fl(...A, A[0] + d1[0] * l3 * k3, A[1] + d1[1] * l3 * k3, 'fF', 3.8), fl(...A, A[0] + d2[0] * l3 * k3, A[1] + d2[1] * l3 * k3, 'fF', 3.8), SG.nom(A[0] + d1[0] * l3 * .8 - 34, A[1] + d1[1] * l3 * .8 - 4, 'T', '1'), SG.nom(A[0] + d2[0] * l3 * .8 + 12, A[1] + d2[1] * l3 * .8 - 4, 'T', '2')); } }
    if (i) z.push(SG.point(A, 'A', .85 * u, .2 * u));
    /* le dynamique */
    const X0 = large ? 14.5 : .5, Y0 = large ? 0 : h1, dx = LT * Math.sin(al / 2 * rad) / 2, a = [(large ? 19.2 : 6.8) * u + dx, (Y0 + (large ? 9.4 : 7.2)) * u], b = [a[0], a[1] - LP], cc = [b[0] + d1[0] * LT, b[1] + d1[1] * LT];
    if (!large) z.push(tr('M' + n(.5 * u) + ' ' + n(h1 * u) + 'H' + n(W - .5 * u), 'sepa'));
    z.push('<g opacity="' + (i ? 1 : .5) + '">' + SG.titre(X0 * u, (Y0 + .5) * u + 12, u, 'Dynamique', '1 cm = 1' + nb + '000' + nb + 'N') + '</g>');
    if (i) {
      const e1 = i > 2 ? 1 : i === 2 ? part(k, 0, .42) : 0, e2 = i > 2 ? 1 : i === 2 ? part(k, .5, .92) : 0, g1 = SG.droite(b, d1, -.8 * u, LT + .9 * u), g2 = SG.droite(a, d2, -LT - .9 * u, .8 * u);
      if (e1) z.push(e1 > .995 ? '<g opacity="' + (i > 2 ? .6 : 1) + '">' + g1 + '</g>' : SG.glisse(mix(A, G, .5), mix(b, cc, .5), d1, 2.4 * u, e1)); if (e2) z.push(e2 > .995 ? '<g opacity="' + (i > 2 ? .6 : 1) + '">' + g2 + '</g>' : SG.glisse(mix(A, D, .5), mix(cc, a, .5), d2, 2.4 * u, e2));
      z.push(SG.force(a, b, i === 1 ? part(k, .4, 1) : 1), SG.nom(a[0] + 12, (a[1] + b[1]) / 2 + 5, 'F', ''));
      if (i === 2 && e2 > .99) z.push('<circle class="ici" cx="' + n(cc[0]) + '" cy="' + n(cc[1]) + '" r="8"/>');
      if (i === 3) { const f1 = part(k, 0, .28), f2 = part(k, .28, .56), ro = part(k, .62, .9); if (ro) z.push(SG.regle(b, cc, u, 1, fr(mm(LT / u), 1) + ' cm', ro)); z.push(SG.force(b, cc, f1), f2 ? SG.force(cc, a, f2) : ''); const p1 = SG.etq(b, cc, .97, .95 * u + 16), p2 = SG.etq(cc, a, .5, 24); z.push('<g opacity="' + n(f2) + '">' + SG.nom(p1[0] - 9, p1[1] + 6, 'T', '1') + SG.nom(p2[0] - 9, p2[1] + 6, 'T', '2') + '</g>'); }
    }
    return { h: (large ? h1 : h1 + h2) * u, a: 'Groupe motopompe levé par une élingue à deux brins, et le triangle des forces sur l’anneau. Étape ' + (i + 1) + ' sur 4 : ' + o.E[i] + '.', s: z.join('') };
  };
  o.txt = i => { const al = o.V['el-a'], c = calc(al), l = mm(c.T / eN);
    return ['<p>Un pont roulant lève un groupe motopompe de 5' + nb + '000' + nb + 'N, soit environ 510' + nb + 'kg, avec une élingue à deux brins. Quel effort dans chaque brin&nbsp;?</p><p>Isole <b>l’anneau</b> du haut. Trois forces s’y rejoignent&nbsp;: celle du crochet, et celle de chaque brin.</p>',
      '<p>Le crochet porte toute la charge&nbsp;: $\\cF F=5\\,000$ N, vers le haut. Avec 1' + nb + 'cm pour 1' + nb + '000' + nb + 'N, la flèche mesure <b>5' + nb + 'cm</b>.</p><p>Une chaîne tendue ne peut que tirer, dans son axe. On connaît donc aussi les <b>droites d’action</b> des deux brins, sans rien calculer.</p>',
      '<p>Une force s’ajoute en posant son origine sur la <b>pointe</b> de la précédente. Trace donc, par la pointe de $\\cF{\\vec F}$, la parallèle au premier brin.</p><p>L’anneau ne bouge pas&nbsp;: la dernière flèche doit revenir au départ. Trace la parallèle au second brin par l’origine de $\\cF{\\vec F}$.</p>',
      '<p>Le tracé est <b>fermé</b>&nbsp;: la somme des trois forces est nulle, l’anneau est en équilibre. Chaque brin mesure <b>' + fr(l, 1) + nb + 'cm</b>, donc tire avec ' + fr(l * eN, 0) + nb + 'N.</p><p>Ouvre l’angle avec le curseur&nbsp;: le triangle s’étire. ' + (al === 120 ? '<b>À 120°, chaque brin tire autant que toute la charge.</b>' : 'Va voir à 120°.') + '</p>'][i]; };
  o.tab = i => { const al = o.V['el-a'], c = calc(al), l = mm(c.T / eN) * eN;
    if (i < 3) return SG.bilan(['Force', 'Point', 'Droite d’action', 'Sens', 'Norme'], [['$\\cF{\\vec F}$', 'A', 'verticale', 'vers le haut', '5' + nb + '000' + nb + 'N'], ['$\\cF{\\vec T_1}$', 'A', 'le brin 1', 'vers la charge', '?'], ['$\\cF{\\vec T_2}$', 'A', 'le brin 2', 'vers la charge', '?']]);
    return SG.compare([['$\\cF{T_1}=\\cF{T_2}$', l, c.T]]) + '<p class="ep-n2">Le calcul&nbsp;: chaque brin porte la moitié de la charge en hauteur, donc $\\cF T=\\dfrac{5\\,000}{2\\cos(' + tx(al / 2, 1) + '°)}$.</p>' + (al > 120 ? '<p class="ep-al"><b>Trop ouvert.</b> L’INRS demande de ne pas dépasser 120° entre deux brins.</p>' : ''); };
  SG.epure('ep-elingue', o);
};
/* une parallèle qui glisse de la figure vers le dynamique : elle passe par M au début, par N à la fin ; L = demi-longueur */
SG.glisse = (M, N, d, L, k) => { const P = mix(M, N, k); return SG.droite(P, d, -L, L, 1, 'outil') + [-5, 5].map(s => tr('M' + n(P[0] + d[0] * (s - 3) - d[1] * 6) + ' ' + n(P[1] + d[1] * (s - 3) + d[0] * 6) + 'L' + n(P[0] + d[0] * (s + 3) + d[1] * 6) + ' ' + n(P[1] + d[1] * (s + 3) - d[0] * 6), 'outil')).join(''); };
/* où poser un nom : à la fraction f du côté PQ, à d pixels sur la normale */
SG.etq = (P, Q, f, d) => { const m = mix(P, Q, f), v = uni(P, Q); return [m[0] - v[1] * d, m[1] + v[0] * d]; };

/* ======================= deux forces ======================= */
SG.deux = () => {
  const z = $('df-d'), b = $('df-b'), r = $('df-a'), F = 1000, Lm = .3; let i = 0, a = 24, w = 0;
  const E = ['Un tirant droit', 'Une biellette coudée']; b.innerHTML = E.map((e, k) => '<button type="button" class="seg" data-i="' + k + '">' + e + '</button>').join('');
  const des = D2.toile(z, W => {
    const u = W / (W >= 480 ? 20 : 12.5), L = (W >= 480 ? 9 : 6) * u, cx = W / 2, cy = 3.6 * u, h = 7.2 * u, an = -a, A = [cx - L / 2 * Math.cos(a * rad), cy + L / 2 * Math.sin(a * rad)], B = [cx + L / 2 * Math.cos(a * rad), cy - L / 2 * Math.sin(a * rad)], q = .52 * u, eq = Math.abs(a) < .6, lf = (W >= 480 ? 3.2 : 2) * u;
    const oeil = x => rond(x, 0, q, 'v-g2') + rond(x, 0, q * .5, 'v-vide');
    const cor = i ? tr('M0 ' + n(-q * .98) + 'C' + [L * .16, -q * .98, L * .2, -2.5 * u, L * .5, -2.5 * u].map(n).join(' ') + 'S' + [L * .84, -q * .98, L, -q * .98].map(n).join(' ') + 'V' + n(q * .98) + 'C' + [L * .8, q * .98, L * .74, -1.35 * u, L * .5, -1.35 * u].map(n).join(' ') + 'S' + [L * .2, q * .98, 0, q * .98].map(n).join(' ') + 'Z', 'v-g2') : rect(0, -.17 * u, L, .34 * u, 'v-g2') + rect(L * .5 - 1.1 * u, -.42 * u, 2.2 * u, .84 * u, 'v-g2', .2 * u) + rect(L * .5 - .75 * u, -.17 * u, 1.5 * u, .34 * u, 'v-vide', .1 * u) + rect(L * .5 - .75 * u, -.08 * u, .5 * u, .16 * u, 'v-n') + rect(L * .5 + .25 * u, -.08 * u, .5 * u, .16 * u, 'v-n');
    const s = [SG.papier(W, h, u), g(A[0], A[1], an, cor + oeil(0) + oeil(L)), SG.axe(A[0], A[1], q * .3), SG.axe(B[0], B[1], q * .3)];
    s.push(tr('M' + n(.4 * u) + ' ' + n(A[1]) + 'H' + n(W - .4 * u) + (eq ? '' : 'M' + n(.4 * u) + ' ' + n(B[1]) + 'H' + n(W - .4 * u)), 'act'));
    s.push(fl(A[0] - q, A[1], Math.max(.3 * u, A[0] - q - lf), A[1], 'fF', 4), fl(B[0] + q, B[1], Math.min(W - .3 * u, B[0] + q + lf), B[1], 'fF', 4), SG.nom(Math.max(.7 * u, A[0] - lf), A[1] - 13, 'A', ''), SG.nom(Math.min(W - 1.2 * u, B[0] + q + lf * .55), B[1] - 13, 'B', ''));
    s.push(t(A[0], A[1] + q + 19, 'A', { c: 'pt' }), t(B[0], B[1] + q + 19, 'B', { c: 'pt' }));
    if (Math.abs(A[1] - B[1]) > 26) { const x = W >= 480 ? B[0] + q + lf + .5 * u : cx + .2 * u, X = Math.min(W - .9 * u, x); s.push(SG.cote([X, B[1]], [X, A[1]], 'd', -10, 0).replace(/<text.*<\/text>/, '') + t(X + 11, (A[1] + B[1]) / 2 + 5, 'd')); }
    if (!eq) s.push(tour(cx, cy, 1.35 * u, a > 0 ? 200 : 160, a > 0 ? 200 - 40 - Math.abs(a) * 2.6 : 160 + 40 + Math.abs(a) * 2.6, 'fM', 3.4));
    else s.push(t(cx, h - .55 * u, 'Équilibre : la même droite, (AB)', { c: 'pt' }));
    return { h, a: E[i] + ' tiré par deux forces opposées, ' + (eq ? 'alignées sur la droite A B : équilibre.' : 'décalées de d : la pièce tourne.'), s: s.join('') };
  });
  const txt = () => { const d = Lm * Math.sin(Math.abs(a) * rad), eq = Math.abs(a) < .6; $('df-o').textContent = fr(a, 0) + nb + '°'; $('df-t').innerHTML = inl(eq ? '<p><b>Équilibre.</b> Les deux forces sont opposées, de même norme, et portées par la même droite&nbsp;: (AB).</p>' + (i ? '<p>La droite passe <b>en dehors</b> de la matière. Elle reste pourtant la seule possible&nbsp;: la forme de la pièce ne compte pas. Elle change autre chose, la pièce travaille aussi en <a href="#cohesion">flexion</a>.</p>' : '<p>Ici, la droite suit la barre&nbsp;: elle travaille en traction pure.</p>') : '<p>Les deux forces s’annulent, mais elles sont décalées de $d$. Il reste un couple&nbsp;:</p><p>$\\cM C=\\cF F\\times d=' + tx(F, 0) + '\\times' + tx(d, 3) + '\\approx' + tx(F * d, 0) + '$ N·m</p><p>La pièce <b>tourne</b>, jusqu’à ce que $d$ soit nul.</p>'); };
  /* la pièce lâchée : un pendule amorti, a en degrés, w en degrés par seconde */
  const an = D2.anime(z, dt => { w += (-1700 * Math.sin(a * rad) - 3.2 * w) * dt; a += w * dt; if (Math.abs(a) < .35 && Math.abs(w) < 3) { a = 0; w = 0; an.on = false; txt(); } r.value = a; $('df-o').textContent = fr(a, 0) + nb + '°'; des(); });
  const maj = () => { txt(); des(); };
  b.addEventListener('click', e => { const q = e.target.closest('button'); if (!q) return; i = +q.dataset.i; press(b, q); maj(); });
  r.addEventListener('input', () => { an.on = false; w = 0; a = +r.value; maj(); });
  $('df-l').addEventListener('click', () => { if (Math.abs(a) < 1) { a = 30; } if (K.reduce) { a = 0; r.value = 0; maj(); return; } w = 0; an.on = true; txt(); });
  press(b, b.children[0]); r.value = a; maj();
};
/* les trois cartes : le vérin, la bielle, et la poutre qui n'en est pas une. Dessins de 300 × 150 */
SG.cartes = () => {
  const ca = (h, d, a, x) => '<div class="card"><svg class="zo" viewBox="0 0 300 150" role="img" aria-label="' + a + '">' + d + '</svg><h3>' + h + '</h3><p>' + x + '</p></div>', ptl = (x, y, l) => t(x, y, l, { c: 'pt' }), dr = (x, y, X, Y) => tr('M' + x + ' ' + y + 'L' + X + ' ' + Y, 'act');
  const oe = (x, r, c) => rond(x, 0, r, c) + SG.axe(x, 0, r * .42);
  const ver = g(48, 58, 8, dr(-46, 0, 250, 0) + rect(6, -6, 22, 12, 'v-g1', 2) + rect(24, -17, 58, 34, 'v-g1', 5) + tr('M32 -10H74M32 0H74M32 10H74', 'v-t') + rect(80, -12, 62, 24, 'v-g1', 2) + rect(140, -14, 9, 28, 'v-f1', 2) + rect(149, -6, 50, 12, 'v-g3', 2) + oe(0, 11, 'v-g1') + oe(204, 11, 'v-g3') + fl(-44, 0, -13, 0, 'fF', 3.6) + fl(249, 0, 217, 0, 'fF', 3.6));
  const bie = g(62, 96, -16, dr(-50, 0, 232, 0) + tr('M14 -12L142 -7.500V7.500L14 12Z', 'v-s') + tr('M30 -5.500L132 -3.200V3.200L30 5.500Z', 'v-n') + rond(0, 0, 25, 'v-s') + tr('M0 -25h-7a25 25 0 0 0 0 50h7z', 'v-m2') + rect(-13, -30, 26, 8, 'v-s', 2) + rect(-13, 22, 26, 8, 'v-s', 2) + rect(-17, -29, 6, 6, 'v-n', 1) + rect(-17, 23, 6, 6, 'v-n', 1) + rond(0, 0, 15, 'v-vide') + '<circle r="15" class="an" style="stroke:var(--c2)"/>' + rond(150, 0, 14, 'v-s') + rond(150, 0, 7.5, 'v-vide') + '<circle cx="150" r="7.500" class="an" style="stroke:var(--c2)"/>' + fl(-62, 0, -29, 0, 'fF', 3.6) + fl(200, 0, 167, 0, 'fF', 3.6));
  const pou = rect(22, 66, 256, 20, 'v-g1', 1.5) + rect(22, 66, 256, 4.5, 'v-c1', 1) + rect(22, 81.5, 256, 4.5, 'v-f1', 1) + SG.axe(34, 76, 4) + SG.axe(246, 76, 4) + fl(34, 76, 96, 63, 'fF', 3.6) + fl(246, 76, 182, 38, 'fF', 3.6) + fl(182, 76, 182, 128, 'fF', 3.6) + ptl(32, 106, 'A') + ptl(248, 106, 'D') + ptl(168, 106, 'C') + '<circle class="ptf" cx="182" cy="76" r="4"/>';
  $('df-c').innerHTML = ca('Le vérin du portail', ver + ptl(44, 86, 'A') + ptl(246, 116, 'E'), 'Le vérin du portail poussé à ses deux bouts, le long de la droite A E.', 'Un pivot en A, un pivot en E. L’effort suit (AE), que le vent pousse ou qu’il tire. C’est le point de départ des <a href="#efforts-verin">efforts dans le vérin</a>.')
    + ca('La bielle', bie + ptl(66, 143, 'A') + ptl(208, 87, 'B'), 'Une bielle de moteur, comprimée le long de la droite qui joint ses deux alésages.', 'Un axe à chaque bout, rien entre les deux. Elle est comprimée ou tendue dans son axe. Elle travaille dans la <a href="../mecanismes/index.html#bielle-manivelle">bielle-manivelle</a> de Mécanismes.')
    + ca('La poutre d’une potence&nbsp;: non', pou, 'Une poutre de potence reçoit trois forces, en A, C et D.', 'Le palan appuie entre les deux articulations. Il y a <b>trois forces</b>, et aucune n’est dirigée suivant (AD). C’est le <a href="#trois-forces">chapitre suivant</a>.');
};
}
