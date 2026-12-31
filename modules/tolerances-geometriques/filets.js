/* filets.js : lire un plan, suite. Les filetages : la vraie forme, la convention, la vis dans son trou, la désignation.
   Règles : ISO 6410-1:1993 (confirmée en 2024). Filet métrique M10, pas de 1,5 : ISO 68-1 et ISO 724, donc Ø du noyau de la vis 10 − 1,2269 × 1,5 = 8,16
   et Ø du trou 10 − 1,0825 × 1,5 = 8,38, percé à 8,5. Vis CHC : ISO 4762 (tête Ø16 × 10, six pans de 8, creux de 5, 32 mm filetés sur une M10 × 45). */
{
const T = TRAIT, C = COTE, S = SOLIDE, P = PLAN, $ = C.$, n = T.n;
const txt = (x, y, s, c = 'ft', a = 'middle') => T.txt(x, y, s, c, `text-anchor="${a}"`);
const D = { d: 5, d3: 4.08, D1: 4.25, p: 1.5, tete: 8, ht: 10 };
const lig = (q, x1, x2, y, c) => `<path class="${c}" d="M${q.X(x1)} ${q.Y(y)}H${q.X(x2)}M${q.X(x1)} ${q.Y(-y)}H${q.X(x2)}"/>`;
/* une vis CHC selon la convention : x = dessous de tête, tige vers la gauche ; L = longueur, b = partie filetée ; o.inv = traits inversés (faute) */
const vis = (q, x, L, b, o = {}) => {
 const g = x - L, m = o.inv ? 'tn' : 'k', f = o.inv ? 'k' : 'tn', e = x - L + b;
 let s = `<path class="m-plein" d="${T.chem(q, [[g, 4.1], [g + .9, 5], [x, 5], [x, 8], [x + 9, 8], [x + 10, 7], [x + 10, -7], [x + 9, -8], [x, -8], [x, -5], [g + .9, -5], [g, -4.1]])}"/>`;
 s += `<path class="k" fill="none" d="M${q.X(e)} ${q.Y(5)}H${q.X(x)}V${q.Y(8)}H${q.X(x + 9)}L${q.X(x + 10)} ${q.Y(7)}V${q.Y(-7)}L${q.X(x + 9)} ${q.Y(-8)}H${q.X(x)}V${q.Y(-5)}H${q.X(e)}M${q.X(x)} ${q.Y(5)}V${q.Y(-5)}M${q.X(g + .9)} ${q.Y(5)}L${q.X(g)} ${q.Y(4.1)}V${q.Y(-4.1)}L${q.X(g + .9)} ${q.Y(-5)}ZM${q.X(e)} ${q.Y(5)}V${q.Y(-5)}"/>`;
 return s + `<path class="${m}" fill="none" d="M${q.X(g + .9)} ${q.Y(5)}H${q.X(e)}M${q.X(g + .9)} ${q.Y(-5)}H${q.X(e)}"/><path class="${f}" fill="none" d="M${q.X(g + (o.inv ? 0 : 0))} ${q.Y(4.1)}H${q.X(e)}M${q.X(g)} ${q.Y(-4.1)}H${q.X(e)}"/>`;
};
/* un bloc et son trou borgne taraudé, ouvert à droite : x1 = face, lt = longueur filetée, lp = profondeur percée ; o.r = rayon où s'arrêtent les hachures */
const trou = (q, x0, x1, H, lt, lp, o = {}) => {
 const f = x1 - lp, e = x1 - lt, a = 4.25, r = o.r || a, c = f - a / Math.tan(Math.PI / 3), m = o.m || 'm-alu';
 const bord = [[x1, H], [x1, a], [f, a], [c, 0], [f, -a], [x1, -a], [x1, -H]], ho = o.r ? [[x1, H], [x1, r], [e, r], [e, a], [f, a], [c, 0], [f, -a], [e, -a], [e, -r], [x1, -r], [x1, -H]] : bord;
 const g = o.casse ? T.casse(q, x0, -H, H) + 'Z' : '';
 return `<path class="${o.r ? '' : 'k '}${m}" d="${T.chem(q, [[x0, H], ...ho, [x0, -H]], !o.casse)}${g}"/>` + (o.r ? `<path class="k" fill="none" d="${T.chem(q, [[x0, H], ...bord, [x0, -H]])}"/>` : '') + `<path class="k" fill="none" d="M${q.X(x1)} ${q.Y(a)}V${q.Y(-a)}M${q.X(f)} ${q.Y(a)}V${q.Y(-a)}M${q.X(e)} ${q.Y(5)}V${q.Y(-5)}"/>` + lig(q, e, x1, 5, 'tn');
};
/* cercle fin ouvert, sur trois quarts de tour : le quart ouvert est en haut à droite */
const quart = (cx, cy, r) => `<path class="tn" d="M${n(cx + r * Math.cos(.1))} ${n(cy + r * Math.sin(.1))}A${n(r)} ${n(r)} 0 1 1 ${n(cx - r * Math.sin(.1) * -1)} ${n(cy - r * Math.cos(.1))}"/>`;
const cer = (cx, cy, r, c) => `<circle class="${c}" cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}"/>`, croix = (cx, cy, r) => `<path class="cl" d="M${n(cx - r)} ${n(cy)}H${n(cx + r)}M${n(cx)} ${n(cy - r)}V${n(cy + r)}"/>`;
const memo = f => { let v; return () => v || (v = f()); };

/* ==================== la vraie forme et la convention ==================== */
{
 const hexa = r => { const c = Array.from({ length: 6 }, (_, i) => [r * Math.cos(i * Math.PI / 3 + .3), r * Math.sin(i * Math.PI / 3 + .3)]); return c; };
 const F = {
  vis: {
   d3: memo(() => {
    const cam = S.vise(420, 262, S.rond([-45, 5], [10, 8]), { a: -44, e: 22, m: 8 }), th = { axe: 'x', ton: 'fonce', dx: 9 };
    return S.rendre(cam, [{ ...S.filet(-45, -13, D.d, D.d3, D.p, { q: S.TRI, n: 30, ton: 'fonce' }), c: 0 }, { ...S.tour([[-13, 0], [0, 0], [0, 5], [-13, 5]], { n: 64, ton: 'fonce', dx: 9 }), c: 1 }, { ...S.tour([[0, 0], [5, 0], [5, 8], [0, 8]], { n: 72, ton: 'fonce', dx: 9 }), c: 2 }, { ...S.prisme(S.rondin(0, 0, 8, 72), 5, 10, { ...th, bas: 0, trous: [hexa(4.62)] }), c: 3 }], null);
   }),
   d2: () => {
    const q = T.repere(5.2, 262, 128), cx = 416, cy = 128, k = 5.2;
    return vis(q, 0, 45, 32) + T.axe(q, -48, 13) + cer(cx, cy, 8 * k, 'k f-blanc') + cer(cx, cy, 5 * k, 'k f-blanc') + quart(cx, cy, 4.1 * k) + croix(cx, cy, 10.5 * k)
     + T.bulle(76, 44, 1, +q.X(-36), +q.Y(5)) + T.bulle(76, 214, 2, +q.X(-36), +q.Y(-4.1)) + T.bulle(196, 44, 3, +q.X(-13), +q.Y(4.6)) + T.bulle(472, 214, 4, cx + 4.1 * k * .8, cy + 4.1 * k * .6) + txt(cx, 34, 'vue de gauche');
   },
   lab: 'Une vis M10 × 45 à six pans creux. À gauche, son vrai filet en hélice. À droite, son dessin selon la norme : deux traits forts, deux traits fins.', t: '<b>La vis.</b> Ton doigt glisse sur les sommets du filet, à Ø10 : trait fort. Le fond est dans le creux, à Ø8,2 environ : trait fin.'
  },
  trou: {
   d3: memo(() => {
    const cam = S.vise(420, 262, S.rond([0, 14], [32, 14]), { a: -40, e: 22, m: 14 }), ex = [[4.55, 0], [7, 4.25], [12, 4.25]], q = { q: S.TRII }, dt = h => S.dents(12, 32, D.D1, 5, D.p, h, q);
    const b = S.tour([[0, 0], [0, 14], [32, 14], [32, 4.4], [12, 4.4], [12, 4.25], [7, 4.25], [4.55, 0]], { ton: 'alu', n: 84, dx: 9 }), co = { ...b, prof: null, F: b.F.filter(f => !(Math.abs(f.n[0]) < .01 && f.p.every(p => p[0] > 11.99 && Math.hypot(p[1], p[2]) < 4.5))), m: 'alu', sec: [[[0, 14], [32, 14], ...dt(1).reverse(), [7, 4.25], [4.55, 0], [7, -4.25], ...dt(0).map(([x, y]) => [x, -y]), [32, -14], [0, -14]]] };
    return S.rendre(cam, [S.filet(12, 32, D.D1, 5, D.p, { q: S.TRII, int: 1, n: 40, ton: 'alu' }), { ...co, sec: null, prof: null, F: co.F }, { F: [], sec: co.sec, m: 'alu' }], 0);
   }),
   d2: () => {
    const k = 5.2, q = T.repere(k, 262, 128), cx = 96, cy = 128;
    return trou(q, 0, 32, 14, 20, 25) + T.axe(q, -4, 36) + cer(cx, cy, 14 * k, 'k f-blanc') + cer(cx, cy, 4.25 * k, 'k f-trou') + quart(cx, cy, 5 * k) + croix(cx, cy, 16.5 * k)
     + T.bulle(486, 84, 1, +q.X(27), +q.Y(4.25)) + T.bulle(486, 176, 2, +q.X(27), +q.Y(-5)) + T.bulle(300, 26, 3, +q.X(12), +q.Y(4.8)) + T.bulle(180, 214, 4, cx + 5 * k * .76, cy + 5 * k * .65) + txt(cx, 34, 'vue de droite');
   },
   lab: 'Un trou borgne taraudé M10, coupé par son axe. À gauche, son vrai filet. À droite, son dessin selon la norme.', t: '<b>Le trou.</b> Même règle, mais les diamètres s’échangent. Le sommet du filet est au plus près de l’axe, à Ø8,5 : trait fort. Le fond est à Ø10 : trait fin. Les hachures vont jusqu’au trait fort.'
  }
 };
 P.vu('d-fil3', () => C.choix('b-fil', k => { const f = F[k]; C.met('d-fil3', T.svg(420, 262, f.d3(), f.lab)); C.met('d-fil2', T.svg(500, 256, `<g class="gras">${f.d2()}</g>`, f.lab)); C.met('t-fil', f.t); }, 'vis'));
}

/* ==================== la vis dans son trou ==================== */
{
 const sl = $('g-vis'), q = T.repere(8.2, 14, 138), V = 30, X1 = 32, X2 = 44;
 /* le couvercle percé Ø11, en acier */
 const couv = T.rev(q, [[X1, 5.5], [X2, 5.5], [X2, 15.2], [X1, 15.2]], 'm-acier2') + `<path class="k" fill="none" d="M${q.X(X2)} ${q.Y(5.5)}V${q.Y(-5.5)}"/>`, bloc = trou(q, 0, X1, 15.2, 20, 25);
 const des = () => {
  const t = +sl.value, x = X2 + V - t, bout = x - 30, dans = X1 - bout;
  C.met('d-vist', T.svg(728, 276, `<g class="gras">${bloc + couv + vis(q, x, 30, 25.5)}</g>` + T.axe(q, -1.4, 86), `Un couvercle en acier et un bloc en aluminium taraudé M10, en coupe. La vis est ${dans > 0 ? 'engagée de ' + T.fr(dans, 0) + ' millimètres' : 'encore dehors'}.`));
  $('o-vis').textContent = dans <= 0 ? 'pas encore engagée' : `engagée de ${T.fr(dans, 0)} mm`;
  C.met('t-vis', dans <= 0 ? '<b>Le trou est seul.</b> Trait fort à Ø8,5, trait fin à Ø10. Les hachures du bloc vont jusqu’au trait fort.' : t < 30 ? '<b>La vis cache le trou.</b> Partout où elle est entrée, on ne voit plus que ses traits à elle : le trait fort passe à Ø10, le trait fin à Ø8,2. Les hachures s’arrêtent maintenant à Ø10.' : '<b>C’est vissé.</b> Au bout de la vis, le trou redevient visible : le trait fort saute de Ø10 à Ø8,5. C’est là qu’on se trompe le plus souvent. Et il reste du filet libre, sinon la vis buterait avant de serrer.');
 };
 let id = 0; const stop = () => cancelAnimationFrame(id);
 sl.addEventListener('input', () => { stop(); des(); });
 $('b-vis').addEventListener('click', () => { stop(); if (C.RM) { sl.value = 30; return des(); } const t0 = performance.now(), pas = t => { const u = Math.min(1, (t - t0) / 3600), e = u < .5 ? 2 * u * u : 1 - 2 * (1 - u) ** 2; sl.value = 30 * e; des(); if (u < 1) id = requestAnimationFrame(pas); }; id = requestAnimationFrame(pas); });
 P.vu('d-vist', des);
}

/* ==================== quatre fautes ==================== */
P.vu('d-ffil', e => {
 const H = 134, v = o => x => { const q = T.repere(4.5, x + 102, 74); return vis(q, 0, 20, 14, o) + T.axe(q, -22, 12); };
 const t = o => x => { const q = T.repere(3, x + 24, 74); return trou(q, 0, 34, 15, 20, 25, o) + T.axe(q, -3, 38); };
 const as = faux => x => { const q = T.repere(3.1, x + 14, 74), X = 24; let s = trou(q, 0, X, 15, 18, 21) + vis(q, X + 5, 18, 16) + T.rev(q, [[X, 5.5], [X + 5, 5.5], [X + 5, 15], [X, 15]], 'm-acier2'); if (faux) s += lig(q, 6, X, 4.25, 'k') + `<path class="k" fill="none" d="M${q.X(6)} ${q.Y(5)}V${q.Y(-5)}"/>`; return s + T.axe(q, -3, X + 18); };
 const b = faux => x => { const cx = x + 80, cy = 74, k = 7; return cer(cx, cy, 8 * k, 'k f-blanc') + cer(cx, cy, 4.25 * k, 'k f-trou') + (faux ? `<circle class="tn" fill="none" cx="${cx}" cy="${cy}" r="${5 * k}"/>` : quart(cx, cy, 5 * k)) + croix(cx, cy, 9 * k); };
 e.innerHTML = [
  P.paire(H, 'À gauche, la vis a un contour fin et un trait fort à l’intérieur. À droite, l’inverse.', v({ inv: 1 }), v({}), 'Les traits inversés', 'Le contour de la vis est toujours en trait fort. À gauche, on croit voir un tube.'),
  P.paire(H, 'À gauche, les hachures s’arrêtent au trait fin. À droite, elles vont jusqu’au trait fort.', t({ r: 5 }), t({}), 'Des hachures trop courtes', 'Entre Ø8,5 et Ø10, il y a encore de la matière : les sommets du filet. Les hachures traversent donc le trait fin.'),
  P.paire(H, 'À gauche, on voit le trou à travers la vis. À droite, la vis le cache.', as(1), as(0), 'Le trou vu à travers la vis', 'La vis est devant, elle n’est pas coupée. Les traits du trou ne reprennent qu’après son bout.'),
  P.paire(H, 'À gauche, le cercle fin est complet. À droite, il est ouvert d’un quart.', b(1), b(0), 'Le cercle fin fermé', 'En bout, le fond du filet est un cercle fin ouvert, sur trois quarts de tour environ, de préférence ouvert en haut à droite.')
 ].join('').replace(/(<svg[^>]*>)/g, '$1<g class="gras">').replace(/<\/svg>/g, '</g></svg>');
});

/* ==================== la désignation ==================== */
P.vu('d-desi', e => {
 const q = T.repere(5.6, 178, 212), acc = (x1, x2, s1, s2) => `<path class="tn" d="M${x1} 52V60H${x2}V52M${(x1 + x2) / 2} 60V68"/>` + txt((x1 + x2) / 2, 82, s1) + txt((x1 + x2) / 2, 97, s2);
 const G = (x, s) => `<text x="${x}" y="42" style="font:600 30px 'Barlow Semi Condensed',Barlow,sans-serif;fill:var(--draw)" text-anchor="middle">${s}</text>`;
 let s = G(86, 'M10') + G(142, '×') + G(180, '20') + G(222, '/') + G(276, 'Ø8,5') + G(334, '×') + G(374, '25');
 s += acc(58, 114, 'filet métrique,', 'Ø nominal 10') + acc(160, 200, 'longueur', 'filetée') + acc(246, 306, 'diamètre', 'du foret') + acc(352, 396, 'profondeur', 'percée');
 s += trou(q, 0, 32, 13, 20, 25) + T.axe(q, -4, 36) + T.coteH(+q.X(12), +q.X(32), +q.Y(-16.5), '20', +q.Y(-13), +q.Y(-13)) + T.coteH(+q.X(7), +q.X(32), +q.Y(-21), '25', +q.Y(-4.4), +q.Y(-13)) + T.coteV(+q.X(38), +q.Y(5), +q.Y(-5), 'M10', +q.X(32), +q.X(32)) + `<path class="tn" d="M${q.X(5.4)} ${q.Y(1.5)}L${q.X(-6)} ${q.Y(8)}H${q.X(-13)}" marker-start="url(#ah)"/>` + txt(+q.X(-10), +q.Y(8) - 5, '120°');
 e.innerHTML = T.svg(460, 342, `<g class="gras">${s}</g>`, 'La désignation M10 × 20 / Ø8,5 × 25 décomposée, et le trou borgne correspondant avec ses cotes.');
});
}
