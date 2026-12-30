/* lecture.js : le chapitre « Lire un schéma » (SC.lire) : trois mécanismes dessinés et animés à côté de leur schéma, les symboles des transmissions, le réducteur ouvert.
   Dimensions inventées pour le cours. Repère des dessins : 300 × 230, y vers le bas. Même code de couleurs : un groupe, un numéro, une couleur ; 0 = bâti. */
{
const $ = S.$, press = S.press, SC = window.SC, { n, p, pl, g, cir, t, num, sym, bout, sol } = D2, { R, RR, rond, S: cp, V: vu, L: li } = PO, rad = Math.PI / 180;
const G = (k, ...e) => '<g class="pc" data-k="' + k + '">' + e.join('') + '</g>', rot = (x, y, a, s) => g(x, y, a, s), dep = (x, y) => Math.hypot(x, y);
const pt = (x, y, l) => t(x, y, l, { c: 'pt' });
/* une barre arrondie d'un point à un autre */
const barre = (x1, y1, x2, y2, r1, r2) => { const L = dep(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1) / rad, m = (r1 + r2) / 2 * .62; return g(x1, y1, a, vu('M' + n(r1 * .8) + ' ' + n(-m) + 'H' + n(L - r2 * .8) + 'V' + n(m) + 'H' + n(r1 * .8) + 'Z') + vu(rond(0, 0, r1)) + vu(rond(L, 0, r2))); };

const M = [
  { nom: 'Compresseur', vb: '0 -44 300 272', t0: 40, vit: 95, max: 360, u: '°', lab: 'Angle du vilebrequin',
    pos(a) { const O = [150, 160], r = 28, l = 86, A = [O[0] + r * Math.sin(a * rad), O[1] - r * Math.cos(a * rad)], B = [O[0], A[1] - Math.sqrt(l * l - (A[0] - O[0]) ** 2)]; return { O, A, B, r }; },
    reel(a) { const { O, A, B, r } = this.pos(a), ail = [0, 1, 2, 3, 4].map(i => R(98, 34 + i * 12, 104, 5)).join('');
      return G(0, vu(ail), cp(R(118, 26, 7, 74) + R(175, 26, 7, 74)), cp(R(104, 14, 92, 12), 1), cp('M118 96H104Q92 104 92 128V190Q92 206 108 206H192Q208 206 208 190V128Q208 104 196 96H182V104Q200 110 200 130V188Q200 198 190 198H110Q100 198 100 188V130Q100 110 118 104Z'), cp(R(82, 206, 136, 10, 2), 1), vu(R(136, 4, 10, 10)), vu(R(156, 4, 10, 10)))
        + '<path class="cav" d="M125 26H175V100H182V104Q200 110 200 130V188Q200 198 190 198H110Q100 198 100 188V130Q100 110 118 104V100H125Z"/>'
        + G(1, rot(O[0], O[1], a, vu('M-14 -6L-9 -' + (r + 9) + 'A12 12 0 0 1 9 -' + (r + 9) + 'L14 -6A40 40 0 0 1 30 26A40 40 0 0 1 -30 26A40 40 0 0 1 -14 -6Z') + vu(rond(0, 0, 10), 'f')))
        + G(3, vu(R(126, B[1] - 20, 48, 36, 2)), li('M126 ' + n(B[1] - 14) + 'h48M126 ' + n(B[1] - 9) + 'h48M126 ' + n(B[1] - 4) + 'h48'))
        + G(2, barre(A[0], A[1], B[0], B[1], 12, 8)) + G(1, vu(rond(A[0], A[1], 6.5), 'f')) + G(3, vu(rond(B[0], B[1], 4), 'f'))
        + '<path class="mix" d="M150 2V222M80 160H220"/>'; },
    sch(a) { const { O, A, B } = this.pos(a);
      return p('M' + n(O[0]) + ' ' + n(O[1]) + 'L' + n(A[0]) + ' ' + n(A[1]), 'c1') + p('M' + n(A[0]) + ' ' + n(A[1]) + 'L' + n(B[0]) + ' ' + n(B[1]), 'c2') + p('M' + n(B[0]) + ' ' + n(B[1]) + 'V-26', 'c3')
        + sym('pgl', 150, 4, 90, 'c0', 'c3', 1, { L: 20, H: 10, tige: 26, bras: [20, 20] }) + D2.sol(114, 4, 40, 'c0', 1, 90)
        + p('M150 170V196', 'c0') + sol(150, 196, 46) + cir(...O, 9, 'c0 pl') + cir(...A, 8, 'c2 pl') + cir(...B, 8, 'c3 pl')
        + pt(168, 186, 'O') + pt(A[0] + (A[0] >= 150 ? 18 : -18), A[1] + 5, 'A') + pt(B[0] - 18, B[1] + 5, 'B') + pt(174, 9, 'C')
        + num(90, 4, 0, 10) + num(A[0] + 20 * (A[0] >= 150 ? -1 : 1) + (O[0] - A[0]) * .5 - 10 * (A[0] >= 150 ? 1 : -1), O[1] + 14, 1, 10) + num((A[0] + B[0]) / 2 + 16, (A[1] + B[1]) / 2, 2, 10) + num(150, -28, 3, 10); },
    lit: ['Le carter et son cylindre, <b>0</b>.', 'Le vilebrequin <b>1</b>. Un moteur le fait tourner.', 'Le piston <b>3</b>.', 'O, A et B&nbsp;: pivots. C&nbsp;: pivot glissant, le piston rond dans le cylindre.', 'Quand le vilebrequin fait <b>un tour</b>, la bielle <b>2</b> pousse puis tire le piston&nbsp;: il monte et redescend <b>une fois</b>. Sa course vaut deux fois le rayon OA.'] },
  { nom: 'Étau', vb: '0 34 300 180', t0: 500, vit: 300, max: 2520, u: '°', lab: 'Angle de la vis',
    pos(a) { const e = 12 + a / 360 * 6; return { e, x: 172 + e, f: a }; },
    reel(a) { const { e, x, f } = this.pos(a), c = Math.cos(f * rad);
      return G(0, vu(R(66, 112, 84, 70)), li('M66 150H150'))
        + G(1, cp(R(x - 126, 112, 126, 7), 1), vu(R(x - 126, 119, 126, 30)), '<path class="cav" d="' + R(x - 126, 119, 126, 30) + '"/>', cp(R(x - 126, 143, 126, 6), 1))
        + G(0, '<path class="cav" d="M86 143H116V150H86Z"/>', cp('M92 121H110V158H118V182H172V104H172V74H138V104Q136 110 128 112H150V150H110V150H92Z', 0), cp(R(40, 182, 150, 13, 2)), cp('M66 150H92V182H66Z'), vu(R(168, 72, 6, 30)))
        + G(2, vu(R(x - 100, 126, 100 + 36, 10)), li(Array.from({ length: 15 }, (_, i) => 'M' + n(x - 98 + i * 7) + ' 126l3 10').join('')), vu(R(x + 34, 120, 22, 22, 3)))
        + G(1, cp('M' + x + ' 72H' + (x + 14) + 'Q' + (x + 32) + ' 76 ' + (x + 32) + ' 96V125H' + x + 'Z', 1), cp('M' + x + ' 137H' + (x + 32) + 'V149H' + x + 'Z', 1), vu(R(x - 6, 72, 6, 30)))
        + G(2, vu(R(x + 42, 131 - 40 * Math.abs(c) - 3, 6, 80 * Math.abs(c) + 6, 2.5)), vu(rond(x + 45, 131 - 40 * c, 5)), vu(rond(x + 45, 131 + 40 * c, 5)))
        + '<g class="pc" data-k="x">' + vu(R(174, 80, e - 8, 16)) + '</g><path class="mix" d="M44 131H' + (x + 72) + '"/>'; },
    sch(a) { const { x, f } = this.pos(a), c = Math.cos(f * rad), xp = x + 14;
      return p('M' + xp + ' 121V92H60', 'c1') + p('M' + (x + 1) + ' 92V66', 'c1') + p('M100 82V54H172V84', 'c0')
        + sym('hel', 100, 131, 0, 'c0', 'c2', 1, { L: 20, H: 10, tige: 38, ph: a / 360, bras: [44, xp - 100 - 20] }) + sol(100, 179, 56)
        + sym('piv', xp, 131, 0, 'c1', 'c2', 1, { L: 16, H: 10, tige: 0, q: 5, bras: [21, 46] }) + p('M' + (xp + 46) + ' ' + n(131 - 32 * c) + 'V' + n(131 + 32 * c), 'c2') + cir(xp + 46, 131 - 32 * c, 3.5, 'c2 pl')
        + sym('gli', 100, 92, 180, 'c0', 'c1', 1, { L: 20, H: 10, tige: 0, bras: [36, 26] }) + sol(112, 54, 44, 'c0', -1)
        + pt(100, 118, 'A') + pt(xp, 160, 'B') + pt(80, 78, 'C') + num(100, 160, 0, 10) + num(146, 92, 1, 10) + num((120 + xp - 16) / 2, 131, 2, 10); },
    lit: ['Le corps boulonné sur l’établi, avec l’écrou et le mors fixe, <b>0</b>.', 'La vis <b>2</b>. La main la tourne avec le levier.', 'Le mors mobile <b>1</b>.', 'A&nbsp;: hélicoïdale. B&nbsp;: pivot, la vis tourne dans le mors mais l’entraîne. C&nbsp;: glissière, le coulisseau carré.', 'Quand on tourne la vis d’<b>un tour</b>, elle avance d’<b>un pas</b> dans l’écrou fixe et pousse le mors, qui <b>glisse sans tourner</b>. Même idée que le vérin, mais ici c’est l’écrou qui est fixe.'] },
  { nom: 'Essuie-glace', t0: 50, vit: 120, max: 360, u: '°', lab: 'Angle de la manivelle',
    pos(a) { const O = [70, 192], D = [190, 180], r = 20, b = 31, l = 121, A = [O[0] + r * Math.cos(a * rad), O[1] - r * Math.sin(a * rad)], dx = D[0] - A[0], dy = D[1] - A[1], d = dep(dx, dy), c = (d * d + b * b - l * l) / (2 * d * b), h = Math.acos(Math.max(-1, Math.min(1, c))), f = Math.atan2(-dy, -dx) - h, B = [D[0] + b * Math.cos(f), D[1] + b * Math.sin(f)]; return { O, A, B, D, f: f / rad }; },
    reel(a) { const { O, A, B, D, f } = this.pos(a), q = f - 89;
      return '<g class="pc verre" data-k="0"><path class="v" d="M44 150L74 22Q160 6 246 22L284 150Q164 134 44 150Z"/></g>' + G(0, vu('M20 158Q164 138 292 158V214Q160 206 20 214Z'), vu(R(52, 177, 156, 26, 12), 'f'))
        + G(3, rot(D[0], D[1], q, vu('M-5 0L-2.500 -100H2.500L5 0Z') + vu(R(-4, -126, 8, 84, 2), 'f'))) + G(1, vu(rond(...O, 11))) + G(1, barre(...O, ...A, 9, 7)) + G(3, barre(...D, ...B, 10, 7)) + G(2, barre(...A, ...B, 6, 6)) + G(1, vu(rond(...A, 3), 'f')) + G(3, vu(rond(...B, 3), 'f')) + G(0, vu(rond(...D, 4)), vu(rond(...O, 4))); },
    sch(a) { const { O, A, B, D, f } = this.pos(a), q = (f - 89 - 90) * rad, E = [D[0] + 122 * Math.cos(q), D[1] + 122 * Math.sin(q)], F = [D[0] + 60 * Math.cos(q), D[1] + 60 * Math.sin(q)], au = (v, d, P = O) => [P[0] + d * Math.cos((a + v) * rad), P[1] - d * Math.sin((a + v) * rad)], hl = (P, l) => t(P[0], P[1] + 5, l, { c: 'pt halo' });
      return p('M61 192H16M198 180H234', 'c0') + sol(16, 192, 40, 'c0', 1, 90) + sol(234, 180, 40, 'c0', 1, -90) + p('M' + O.join(' ') + 'L' + A.map(n).join(' '), 'c1') + p('M' + A.map(n).join(' ') + 'L' + B.map(n).join(' '), 'c2') + p('M' + B.map(n).join(' ') + 'L' + D.join(' ') + 'L' + E.map(n).join(' '), 'c3') + p('M' + n(D[0] + 9 * Math.cos(f * rad)) + ' ' + n(D[1] + 9 * Math.sin(f * rad)) + 'L' + n(D[0] + 9 * Math.cos(q)) + ' ' + n(D[1] + 9 * Math.sin(q)), 'c3 fin')
        + p('M' + au(0, 12).map(n).join(' ') + 'L' + au(100, 24).map(n).join(' '), 'c1 fin') + cir(...O, 8, 'c0 pl') + cir(...D, 8, 'c0 pl') + cir(...A, 7, 'c2 pl') + cir(...B, 7, 'c2 pl')
        + hl(au(-120, 21), 'O') + hl(au(0, 17, A), 'A') + pt(B[0] + 17, B[1] + 10, 'B') + pt(211, 178, 'D') + num(16, 158, 0, 10) + num(258, 180, 0, 10) + num(...au(100, 30), 1, 10) + num((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, 2, 10) + num(...F, 3, 10); },
    lit: ['La tôle et le support de tringlerie, <b>0</b>.', 'La manivelle <b>1</b>. Un moteur la fait tourner toujours dans le même sens.', 'Le levier et son balai <b>3</b>.', 'O, A, B et D&nbsp;: quatre pivots d’axes parallèles.', 'Quand la manivelle fait <b>un tour</b>, la biellette <b>2</b> fait aller et venir le levier&nbsp;: le balai balaie le pare-brise <b>une fois dans chaque sens</b>, sans inverser le moteur.'] }
];

/* ---------- roues dentées ---------- */
const dents = (x, y, r, z, a0 = 0, int = 0) => { const h = 4.6 * (int ? -1 : 1), P = []; for (let i = 0; i < z; i++) [[-.29, -.5], [-.15, .5], [.15, .5], [.29, -.5]].forEach(([u, v]) => { const f = (a0 + (i + u) * 360 / z) * rad, q = r + v * h; P.push(n(x + q * Math.cos(f)) + ' ' + n(y + q * Math.sin(f))); }); return 'M' + P.join('L') + 'Z'; };
/* symbole d'une roue vue de côté : un trait en travers de l'axe, deux petites barres au bout */
const roue = (x, y, r, k, o = 6, f = 1) => p('M' + x + ' ' + n(y - r) + 'V' + n(y + r) + 'M' + (x - o) + ' ' + n(y - r) + 'h' + 2 * o + (f ? 'M' + (x - o) + ' ' + n(y + r) + 'h' + 2 * o : ''), k);
const cp2 = (x, y, r, k) => '<circle class="tr fin ' + k + '" cx="' + x + '" cy="' + y + '" r="' + r + '" stroke-dasharray="9 3 2 3"/>';
const TRANS = [
  ['Engrenage extérieur', () => G(1, vu(dents(48, 62, 26, 14, 0)), vu(rond(48, 62, 6), 'f')) + G(2, vu(dents(112, 62, 38, 20, 9)), vu(rond(112, 62, 8), 'f')),
    () => cp2(34, 62, 17, 'c1') + cp2(77, 62, 26, 'c2') + cir(34, 62, 2.4, 'c1') + cir(77, 62, 2.4, 'c2') + p('M118 32H160', 'c1') + roue(139, 32, 17, 'c1') + p('M118 78H160', 'c2') + roue(139, 78, 26, 'c2'), 'Les deux roues tournent en sens <b>contraires</b>.'],
  ['Engrenage intérieur', () => G(2, vu(rond(80, 60, 52)), '<path class="cav" d="' + dents(80, 60, 42, 28, 6.4, 1) + '"/>') + G(1, vu(dents(101, 60, 20, 12, 15)), vu(rond(101, 60, 5), 'f')),
    () => cp2(46, 60, 34, 'c2') + cp2(63, 60, 17, 'c1') + cir(46, 60, 2.4, 'c2') + cir(63, 60, 2.4, 'c1') + p('M100 60H134M134 22V98M134 22H146M134 98H146', 'c2') + p('M136 46H166', 'c1') + roue(152, 46, 17, 'c1'), 'Petite roue dans une grande couronne&nbsp;: même sens de rotation.'],
  ['Engrenage conique', () => G(1, vu('M52 26L96 40V70L52 84Z'), li('M58 28V82M66 31V79M74 34V76M82 37V73M90 39V71'), vu(R(18, 48, 34, 14))) + G(2, vu('M100 40L118 -2H142L156 0V108L142 110H118L100 68Z'.replace('-2', '4').replace('156 0', '150 8').replace('150 8V108L142 110', '150 104L142 104')), li('M104 34L122 8M104 44L128 6M104 54H146M104 64L128 102M104 74L122 100')),
    () => p('M30 80H86M86 62V98M81 57l10 10M81 103l10 -10', 'c1') + p('M108 14V58M90 58H126M85 53l10 10M131 53l-10 10', 'c2'), 'Les deux axes se <b>coupent</b>. Les petites barres suivent les cônes.'],
  ['Roue et vis sans fin', () => G(2, vu(dents(80, 44, 34, 22, 0)), vu(rond(80, 44, 8), 'f')) + G(1, vu(R(16, 88, 128, 12, 3)), vu(R(44, 80, 72, 28, 4)), li(Array.from({ length: 8 }, (_, i) => 'M' + (48 + i * 8.5) + ' 80l6 28').join(''))),
    () => cp2(80, 44, 30, 'c2') + cir(80, 44, 2.4, 'c2') + p('M22 86H138', 'c1') + pl('M56 76H104V96H56Z', 'c1') + p('M56 96L72 76M72 96L88 76M88 96L104 76', 'c1 fin'), 'Axes perpendiculaires qui ne se coupent pas. Grand rapport en un étage.'],
  ['Pignon et crémaillère', () => G(1, vu(dents(80, 42, 28, 16, 11.25)), vu(rond(80, 42, 7), 'f')) + G(2, vu('M12 100V74' + Array.from({ length: 12 }, (_, i) => 'L' + n(14 + i * 11.4) + ' 74L' + n(16.5 + i * 11.4) + ' 68L' + n(20.5 + i * 11.4) + ' 68L' + n(23 + i * 11.4) + ' 74').join('') + 'H150V100Z')),
    () => cp2(80, 42, 28, 'c1') + cir(80, 42, 2.4, 'c1') + p('M20 71H140M20 64v14M140 64v14', 'c2') + p('M80 71V96', 'c2'), 'La rotation du pignon devient la translation de la crémaillère.'],
  ['Poulies et courroie', () => '<path class="crr" d="M42 38L116 26A28 28 0 0 1 116 82L42 72A17 17 0 0 1 42 38Z"/>' + G(1, vu(rond(44, 55, 15)), vu(rond(44, 55, 4), 'f')) + G(2, vu(rond(114, 54, 26)), vu(rond(114, 54, 6), 'f')),
    () => cir(44, 55, 16, 'c1') + cir(114, 54, 27, 'c2') + cir(44, 55, 2.4, 'c1') + cir(114, 54, 2.4, 'c2') + '<path class="tr ink fin" d="M42 39L110 27.300M42 71L110 80.700"/>', 'La courroie se déforme&nbsp;: elle n’a ni numéro ni groupe.']
];

SC.lire = () => {
  const b = $('le-b'), r = $('le-r'), d1 = $('le-1'), d2 = $('le-2'); let i = 0, a = 0;
  b.innerHTML = M.map((m, k) => '<button class="seg" data-i="' + k + '">' + m.nom + '</button>').join('');
  const des = () => { const m = M[i]; d1.innerHTML = '<svg class="coupe col" viewBox="' + (m.vb || '0 0 300 230') + '" role="img" aria-label="' + m.nom + ', dessin de la machine">' + m.reel(a) + '</svg>'; d2.innerHTML = '<svg viewBox="' + (m.vb || '0 0 300 230') + '" role="img" aria-label="' + m.nom + ', schéma cinématique">' + m.sch(a) + '</svg>'; };
  const lit = () => { $('le-o').textContent = Math.round(a) + '\u00a0°'; };
  const an = D2.anime($('le-d'), dt => { const m = M[i]; a += m.vit * dt * an.s; if (m.max === 360) a %= 360; else { if (a >= m.max) { a = m.max; an.s = -1; } if (a <= 0) { a = 0; an.s = 1; } } r.value = a; lit(); des(); }); an.s = 1;
  const stop = SC.bouton($('le-p'), on => { an.on = on; }); if (K.reduce) $('le-p').hidden = true;
  const go = k => { i = k; const m = M[k]; press(b, b.children[k]); r.max = m.max; a = m.t0; r.value = a; $('le-l').firstChild.textContent = m.lab + ' '; lit(); des(); $('le-t').innerHTML = ['Bâti', 'Entrée', 'Sortie', 'Liaisons', 'La phrase'].map((x, j) => '<div' + (j === 4 ? ' class="ph"' : '') + '><dt>' + x + '</dt><dd>' + m.lit[j] + '</dd></div>').join(''); };
  b.addEventListener('click', e => { const q = e.target.closest('button'); if (q) go(+q.dataset.i); });
  r.addEventListener('input', () => { stop(false); a = +r.value; lit(); des(); });
  go(0);
  $('le-tr').innerHTML = TRANS.map(([h, x, y, tx]) => '<div class="card"><h3>' + h + '</h3><div class="os"><svg class="coupe col" viewBox="0 0 160 116" aria-hidden="true">' + x() + '</svg><svg viewBox="0 0 168 116" aria-hidden="true">' + y() + '</svg></div><p>' + tx + '</p></div>').join('');
  /* le réducteur à deux étages, ouvert */
  D2.toile($('le-ep'), W => {
    const w = Math.min(W, 720), k = w / 720, X = v => v * k, y0 = 150, rs = 17, rp = 24, ax = y0 - rs - rp, Rc = rs + 2 * rp, o = Math.max(5, 7 * k), s = [];
    const et = (x, c1, c2, c3) => { const xs = X(x), xc = X(x + 62);   /* solaire, satellite, couronne, porte-satellites */
      s.push(p('M' + xs + ' ' + (y0 - rs) + 'V' + (y0 + rs) + 'M' + (xs - o) + ' ' + (y0 - rs) + 'h' + 2 * o + 'M' + (xs - o) + ' ' + (y0 + rs) + 'h' + 2 * o, c1));
      s.push(p('M' + xs + ' ' + (ax - rp + 3) + 'V' + (ax + rp - 3) + 'M' + (xs - o) + ' ' + (ax - rp + 3) + 'h' + 2 * o + 'M' + (xs - o) + ' ' + (ax + rp - 3) + 'h' + 2 * o + 'M' + xs + ' ' + ax + 'H' + (xs + X(16)), c2));
      s.push(p('M' + xs + ' ' + (y0 - Rc) + 'V' + 46 + 'M' + (xs - o) + ' ' + (y0 - Rc) + 'h' + 2 * o, 'c1'));
      const px = xs + X(32), l = Math.max(9, 14 * k); s.push(p('M' + n(xs + X(14)) + ' ' + ax + 'H' + n(px + l + 6) + 'M' + n(px - l - 5) + ' ' + (ax - 6) + 'v12M' + n(px + l + 5) + ' ' + (ax - 6) + 'v12', c2)); s.push(pl('M' + n(px - l) + ' ' + (ax - 7) + 'h' + n(2 * l) + 'v14h' + n(-2 * l) + 'Z', c3) + p('M' + n(px - l) + ' ' + ax + 'h' + n(2 * l), c2)); s.push(p('M' + n(px) + ' ' + (ax + 7) + 'V' + (y0 - 16) + 'H' + xc + 'V' + y0, c3)); };
    s.push(p('M' + X(24) + ' ' + y0 + 'H' + X(190), 'ink')); s.push(p('M' + X(252) + ' ' + y0 + 'H' + X(372), 'ink')); s.push(p('M' + X(434) + ' ' + y0 + 'H' + X(690), 'c2'));
    et(190, 'ink', 'ink', 'ink'); et(372, 'ink', 'ink', 'c2');
    s.push(p('M' + X(60) + ' 46H' + X(580), 'c1')); s.push(cir(X(70), y0, Math.max(15, 22 * k), 'ink pl') + t(X(70), y0 + 6, 'M', { c: 'pt' })); s.push(p('M' + X(70) + ' ' + n(y0 - Math.max(15, 22 * k)) + 'V46', 'c1'));
    s.push(sym('piv', X(560), y0, 0, 'c1', 'c2', 1, { L: Math.max(13, 22 * k), H: 9, tige: 0, q: 5, bras: [Math.max(18, 28 * k), Math.max(18, 28 * k)] }) + p('M' + X(560) + ' ' + (y0 - 9) + 'V46', 'c1'));
    const no = (x, y, m) => '<g class="nu int"><circle cx="' + n(x) + '" cy="' + y + '" r="11"/><text x="' + n(x) + '" y="' + (y + 5) + '" text-anchor="middle">' + m + '</text></g>';
    s.push(no(X(130), y0, 5) + no(X(190) - o - 14, ax, 6) + no(X(302), y0, 7) + no(X(372) - o - 14, ax, 8) + num(X(640), y0, 2, 11) + num(X(500), 46, 1, 11));
    return { h: 196, a: 'Schéma du motoréducteur : le moteur 5 entraîne un premier solaire, trois satellites 6 roulent dans une couronne fixée au corps, le porte-satellites 7 entraîne le second solaire, les satellites 8 et enfin la vis 2.', s: s.join('') };
  });
};
}
