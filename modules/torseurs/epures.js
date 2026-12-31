/* epures.js : les trois tracés à l'échelle de la résolution graphique : la potence (SG.potence), le vantail du portail (SG.vantail), l'arbre de treuil (SG.funiculaire).
   La feuille, la règle et le déroulé pas à pas viennent de graphique.js. Tout est calculé ici : changer une cote change le dessin, la lecture à la règle et le calcul. */
{
const { lerp, mix, cla, doux, part, mm, inter, uni, papier, titre, droite, point, regle, cote, force, nom, epure, bilan, compare, rect, rond, tr, axe, chaine, crochet, moteur, glisse, etq } = SG, fr = K.fr, tx = K.tx, { n, p, g, t, num, vec, fl, tour } = D2, nb = '\u00a0', rad = Math.PI / 180;
const flou = (s, o) => o >= .995 ? s : '<g opacity="' + n(o) + '">' + s + '</g>';
const F = (l, i) => '$\\cF{\\vec ' + l + '_{' + i.replace('→', '\\to ') + '}}$';

/* ======================= la potence ======================= */
SG.potence = () => {
  const AB = 1.2, AD = 2, bout = 2.3, eN = 500, eL = .2, CM = 1 / eL;       /* mètres ; 1 cm = 500 N ; 1 cm = 0,2 m (échelle 1:20) */
  const th = Math.atan2(AB, AD);
  const calc = (x, P) => { const T = P * x / (AD * Math.sin(th)), X = T * Math.cos(th), Y = P - T * Math.sin(th); return { T, X, Y, A: Math.hypot(X, Y), I: [x, AB * (1 - x / AD)] }; };
  const o = {
    E: ['La potence', 'Isoler la poutre', 'Trouver le point de concours', 'Tracer la troisième droite', 'Poser la force connue', 'Reporter les deux directions', 'Flécher, puis mesurer', 'Vérifier par le calcul'],
    dur: { 2: 1100, 3: 800, 5: 2600, 6: 1900 },
    reg: [['po-x', 'Place du palan', .4, 2.2, .05, 1.5, v => fr(v, 2) + nb + 'm de A'], ['po-P', 'Palan et charge', 500, 2000, 50, 2000, v => fr(v, 0) + nb + 'N']]
  };
  o.des = (W, i, k) => {
    const large = W >= 640, SW = large ? 24 : 15, u = W / SW, ox = 3, oy = 9, h1 = 14.5, h2 = 10, x = o.V['po-x'], P = o.V['po-P'], c = calc(x, P), s = CM * u, X = m => ox * u + m * s, Y = m => oy * u - m * s, Q = (a, b) => [X(a), Y(b)];
    const z = [papier(W, (large ? h1 : h1 + h2) * u, u)], fond = i === 0 ? 1 : i === 1 ? lerp(1, .13, doux(k)) : .13;
    const A = Q(0, 0), B = Q(0, AB), Dp = Q(AD, 0), C = Q(x, 0), I = Q(...c.I), dT = uni(Dp, B), dA = uni(A, I), dn = [0, 1];
    /* --- le mur et ses platines --- */
    const pla = y => rect(X(-.122), Y(y + .15), .024 * s, .3 * s, 'v-g0', 1) + [-.11, .11].map(q => rect(X(-.098), Y(y + q + .017), .022 * s, .034 * s, 'v-n', 1)).join('') + tr('M' + n(X(-.1)) + ' ' + n(Y(y + .07)) + 'L' + n(X(0)) + ' ' + n(Y(y + .045)) + 'A' + n(.045 * s) + ' ' + n(.045 * s) + ' 0 0 1 ' + n(X(0)) + ' ' + n(Y(y - .045)) + 'L' + n(X(-.1)) + ' ' + n(Y(y - .07)) + 'Z', 'v-g0');
    const mur = tr('M' + n(X(-.12)) + ' ' + n(Y(1.45)) + 'V' + n(Y(-.78)) + 'l' + n(-.09 * s) + ' ' + n(-.04 * s) + 'l' + n(-.1 * s) + ' ' + n(.05 * s) + 'V' + n(Y(1.4)) + 'l' + n(.08 * s) + ' ' + n(-.05 * s) + 'Z', 'v-mur') + tr('M' + n(X(-.12)) + ' ' + n(Y(1.45)) + 'V' + n(Y(-.78)) + 'l' + n(-.09 * s) + ' ' + n(-.04 * s) + 'l' + n(-.1 * s) + ' ' + n(.05 * s) + 'V' + n(Y(1.4)) + 'l' + n(.08 * s) + ' ' + n(-.05 * s) + 'Z', 'v-hach') + tr('M' + n(X(-.12)) + ' ' + n(Y(1.45)) + 'V' + n(Y(-.78)), 'v-ar') + pla(0) + pla(AB);
    /* --- le tirant et son ridoir --- */
    const Lt = Math.hypot(AB, AD) * s, tir = g(Dp[0], Dp[1], Math.atan2(B[1] - Dp[1], B[0] - Dp[0]) / rad, rect(0, -.012 * s, Lt, .024 * s, 'v-g2') + rect(Lt * .5 - .15 * s, -.032 * s, .3 * s, .064 * s, 'v-g2', .02 * s) + rect(Lt * .5 - .1 * s, -.013 * s, .2 * s, .026 * s, 'v-vide', .01 * s) + rect(Lt * .5 - .1 * s, -.006 * s, .07 * s, .012 * s, 'v-n') + rect(Lt * .5 + .03 * s, -.006 * s, .07 * s, .012 * s, 'v-n') + tr('M' + n(Lt - .16 * s) + ' ' + n(-.014 * s) + 'L' + n(Lt - .06 * s) + ' ' + n(-.034 * s) + 'H' + n(Lt) + 'a' + n(.034 * s) + ' ' + n(.034 * s) + ' 0 0 1 0 ' + n(.068 * s) + 'H' + n(Lt - .06 * s) + 'L' + n(Lt - .16 * s) + ' ' + n(.014 * s) + 'Z', 'v-g2')) + axe(B[0], B[1], .017 * s);
    /* --- la poutre : deux profilés en U dos à dos --- */
    const hp = .056 * s, pou = rect(X(-.05), Y(0) - hp, (bout + .05) * s, 2 * hp, 'v-g1', 1.5) + rect(X(-.05), Y(0) - hp, (bout + .05) * s, .013 * s, 'v-c1', 1) + rect(X(-.05), Y(0) + hp - .013 * s, (bout + .05) * s, .013 * s, 'v-f1', 1) + rect(X(bout) - .012 * s, Y(0) - hp - .012 * s, .016 * s, 2 * hp + .05 * s, 'v-f1', 1) + [.32, .85, 1.35, 1.78].map(q => rond(X(q), Y(0), .011 * s, 'v-n')).join('') + axe(A[0], A[1], .017 * s) + axe(Dp[0], Dp[1], .017 * s);
    /* --- le palan et sa charge --- */
    const cx = X(x), pal = tr('M' + n(cx - .115 * s) + ' ' + n(Y(-.028)) + 'q0 ' + n(-.03 * s) + ' ' + n(.03 * s) + ' ' + n(-.03 * s) + 'h' + n(.17 * s) + 'q' + n(.03 * s) + ' 0 ' + n(.03 * s) + ' ' + n(.03 * s) + 'v' + n(.05 * s) + 'L' + n(cx + .035 * s) + ' ' + n(Y(-.17)) + 'h' + n(-.07 * s) + 'L' + n(cx - .115 * s) + ' ' + n(Y(-.078)) + 'Z', 'v-g3') + [-.066, .066].map(q => rond(cx + q * s, Y(-.024), .027 * s, 'v-s') + rond(cx + q * s, Y(-.024), .009 * s, 'v-n')).join('')
      + chaine([cx, Y(-.36)], [cx, Y(-.52)], .034 * s) + rect(cx - .19 * s, Y(-.2), .1 * s, .16 * s, 'v-n', .02 * s) + rect(cx + .09 * s, Y(-.205), .08 * s, .15 * s, 'v-f3', .03 * s) + rect(cx - .1 * s, Y(-.185), .2 * s, .18 * s, 'v-g3', .025 * s) + tr('M' + [-.165, -.14, -.115].map(q => n(cx + q * s) + ' ' + n(Y(-.215)) + 'v' + n(.13 * s)).join('M'), 'v-t') + rect(cx - .055 * s, Y(-.235), .11 * s, .05 * s, 'v-f3', 2) + crochet(cx, Y(-.515), .075 * s) + moteur(cx, Y(-.675), .44 * s);
    z.push(titre(.5 * u, .5 * u + 12, u, 'Figure', 'échelle 1:20, 1 cm = 0,2 m'));
    z.push(flou(mur, fond), flou(tir, fond), pou, flou(pal, fond));
    if (i === 0) {
      const y1 = Y(-1.03), y2 = Y(.17), xg = X(-.44);
      z.push(tr('M' + n(A[0]) + ' ' + n(A[1] + 16) + 'V' + n(y1 + 5) + 'M' + n(Dp[0]) + ' ' + n(Dp[1] + 16) + 'V' + n(y1 + 5) + 'M' + n(xg - 5) + ' ' + n(A[1]) + 'H' + n(X(-.13)) + 'M' + n(xg - 5) + ' ' + n(B[1]) + 'H' + n(X(-.13)) + 'M' + n(C[0]) + ' ' + n(C[1] - 14) + 'V' + n(y2 - 5) + 'M' + n(A[0]) + ' ' + n(A[1] - 14) + 'V' + n(y2 - 5), 'cotf'), cote([A[0], y1], [Dp[0], y1], '2 m'), cote([xg, B[1]], [xg, A[1]], '1,2 m', -6, 1), cote([A[0], y2], [C[0], y2], fr(x, 2) + ' m'));
      const nr = Math.max(9, .3 * u); z.push(num(X(-.21), Y(.6), 0, nr), num(X(.62), Y(-.15), 1, nr), num(...mix(Dp, B, .26).map((v, q) => v + (q ? -.42 * u : -.1 * u)), 2, nr), num(cx + .36 * s, Y(-.3), 3, nr));
    }
    /* --- les droites d'action --- */
    const kI = i > 2 ? 1 : i === 2 ? k : 0, fin = i >= 4 && i < 7 ? .55 : 1;
    if (kI) { const sB = Math.hypot(B[0] - Dp[0], B[1] - Dp[1]), sD = x > AD ? -Math.hypot(I[0] - Dp[0], I[1] - Dp[1]) - .9 * u : -.7 * u, y0 = Math.max(1.75 * u, I[1] - 1.1 * u); z.push('<g opacity="' + fin + '">' + droite(B, [-dT[0], -dT[1]], -.7 * u, sB - sD, part(kI, 0, .55)) + tr('M' + n(C[0]) + ' ' + n(C[1] + 1.6 * u) + 'V' + n(lerp(C[1] + 1.6 * u, y0, part(kI, .35, .9))), 'act') + '</g>'); }
    const kA = i > 3 ? 1 : i === 3 ? k : 0; if (kA) z.push('<g opacity="' + fin + '">' + droite(A, dA, -.9 * u, Math.hypot(I[0] - A[0], I[1] - A[1]) + 1.2 * u, doux(kA)) + '</g>');
    /* --- les forces sur la poutre --- */
    const LT = c.T / eN * u, LA = c.A / eN * u, LP = P / eN * u;
    if (i >= 1 && i < 7) z.push(force(C, [C[0], C[1] + LP], i === 1 ? part(k, .5, 1) : 1), nom(C[0] + (C[0] + 52 > W ? -43 : 11), C[1] + Math.max(LP * .62 + 5, .62 * u + 24), 'C', '3→1'));
    if (i === 1) z.push('<g opacity="' + n(part(k, .5, 1)) + '">' + t(Dp[0] + .1 * u, Dp[1] - .52 * u, '?', { c: 'cF inc' }) + t(A[0] - .1 * u, A[1] - .52 * u, '?', { c: 'cF inc' }) + '</g>');
    if (i === 7) { const e = part(k, 0, .8); z.push(force(C, [C[0], C[1] + LP], e), force(Dp, [Dp[0] + dT[0] * LT, Dp[1] + dT[1] * LT], e), force(A, [A[0] + c.X / eN * u, A[1] - c.Y / eN * u], e), nom(C[0] + (C[0] + 52 > W ? -43 : 11), C[1] + Math.max(LP * .62 + 5, .62 * u + 24), 'C', '3→1'), nom(...etq(Dp, [Dp[0] + dT[0] * LT, Dp[1] + dT[1] * LT], .82, 20).map((v, q) => v + (q ? 4 : -6)), 'D', '2→1'), nom(A[0] + Math.max(20, c.X / eN * u * .3), A[1] - c.Y / eN * u * .3 + (c.Y > -60 ? -14 : 30), 'A', '0→1')); }
    if (i > 0) z.push(point(A, 'A', -.05 * u, .62 * u), point(Dp, 'D', x > 1.8 && x < 2.2 ? .5 * u : 0, .62 * u), point(C, 'C', -.42 * u, .62 * u));
    if (kI > .8) z.push('<g opacity="' + n(part(kI, .8, 1)) + '">' + '<circle class="ici" cx="' + n(I[0]) + '" cy="' + n(I[1]) + '" r="10"/>' + point(I, 'I', 15, -9) + '</g>');
    /* --- le dynamique --- */
    {
      const X0 = large ? 15.5 : .5, Yt = large ? 0 : h1, a = [(large ? 22 : 11.5) * u, (Yt + (large ? 4 : 3.5)) * u], b = [a[0], a[1] + LP], cc = [b[0] + dT[0] * LT, b[1] + dT[1] * LT];
      if (!large) z.push(tr('M' + n(.5 * u) + ' ' + n(h1 * u) + 'H' + n(W - .5 * u), 'sepa'));
      z.push('<g opacity="' + (i >= 4 ? n(i === 4 ? part(k, 0, .3) : 1) : .5) + '">' + titre(X0 * u, (Yt + .5) * u + 12, u, 'Dynamique', '1 cm = 500 N') + (i < 4 ? t(X0 * u, (Yt + 2.6) * u, 'Le triangle se trace ici, à l’étape 5.', { an: 'start', c: 'mu' }) : '') + '</g>');
      if (i >= 4) {
        const k5 = i > 5 ? 1 : i === 5 ? k : 0, e1 = part(k5, 0, .42), e2 = part(k5, .5, .92), g1 = droite(b, dT, -1 * u, LT + 1.1 * u, 1, 'act'), g2 = droite(a, dA, -LA - 1.1 * u, 1 * u, 1, 'act');
        if (i === 5) { if (e1 > .995) z.push(g1); else z.push(glisse(mix(Dp, B, .5), mix(b, cc, .5), dT, 3 * u, e1)); if (k5 > .5) z.push(e2 > .995 ? g2 : glisse(mix(A, I, .6), mix(a, cc, .5), dA, 3 * u, e2)); }
        if (i > 5) z.push('<g opacity=".6">' + g1 + g2 + '</g>');
        z.push(force(a, b, i === 4 ? part(k, .25, 1) : 1), nom(a[0] + 12, (a[1] + b[1]) / 2 + 5, 'C', '3→1'));
        if (i > 5) {
          const q = i === 6 ? k : 1, f1 = part(q, 0, .3), f2 = part(q, .3, .6), ro = i === 6 ? part(q, .65, .9) : 0;
          /* un nom est posé au milieu de son côté : dedans quand la règle est dehors, dehors sinon ; si le triangle est trop petit, il passe dans la bulle de la règle */
          const d = i === 6 ? 24 : -24, m1 = etq(b, cc, i === 6 ? .4 : .5, d), m2 = etq(cc, a, i === 6 ? .66 : .5, d), serre = i === 6 && (Math.hypot(m1[0] - m2[0], m1[1] - m2[1]) < 34 || Math.max(m1[0], m2[0]) > a[0] - 26);
          if (ro) z.push(regle(b, cc, u, -1, (serre ? 'D : ' : '') + fr(mm(LT / u), 1) + ' cm', ro), regle(cc, a, u, -1, (serre ? 'A : ' : '') + fr(mm(LA / u), 1) + ' cm', ro));
          z.push(f1 ? force(b, cc, f1) : '', f2 ? force(cc, a, f2) : '');
          if (!serre) z.push('<g opacity="' + n(part(q, .5, .7)) + '">' + nom(m1[0] - 17, m1[1] + 7, 'D', '2→1') + nom(m2[0] - 17, m2[1] + 7, 'A', '0→1') + '</g>');
        }
        if (i === 5 && k5 > .93) z.push('<circle class="ici" cx="' + n(cc[0]) + '" cy="' + n(cc[1]) + '" r="8"/>');
      }
    }
    return { h: (large ? h1 : h1 + h2) * u, a: 'Potence d’atelier et son dynamique, étape ' + (i + 1) + ' sur 8 : ' + o.E[i] + '.', s: z.join('') };
  };
  const sensA = c => (c.Y > 30 ? 'à droite, vers le haut' : c.Y < -30 ? 'à droite, vers le bas' : 'à droite');
  o.txt = i => {
    const x = o.V['po-x'], P = o.V['po-P'], c = calc(x, P), lT = mm(c.T / eN), lA = mm(c.A / eN);
    return ['<p>Un palan ' + SC.nk(3) + ' roule sous une poutre ' + SC.nk(1) + '. La poutre est articulée au mur ' + SC.nk(0) + ' en A. Un tirant ' + SC.nk(2) + ', articulé à ses deux bouts, la retient en D.</p><p>Palan et charge pèsent ensemble ' + fr(P, 0) + nb + 'N. Le poids de la poutre et celui du tirant sont négligés. <b>Quel effort tire sur le tirant&nbsp;? Quel effort passe dans l’axe A&nbsp;?</b></p>',
      '<p>Enlève tout ce qui n’est pas la poutre, et mets une force à chaque contact. Il y en a <b>trois</b>.</p><p>Celle du palan est connue. Le tirant n’a que deux articulations&nbsp;: <a href="#deux-forces">sa force suit la droite qui les joint</a>, (BD). De celle du mur, on ne sait qu’une chose&nbsp;: elle passe par A.</p>',
      '<p>Prolonge les deux droites d’action que tu connais&nbsp;: la verticale qui passe par C, et la droite (BD). Elles se coupent en <b>I</b>, le point de concours.</p><p>Il tombe souvent en dehors de la pièce. C’est normal&nbsp;: ce n’est qu’un point de construction.</p>',
      '<p>À l’équilibre, trois forces non parallèles passent <b>toutes par le même point</b>. La troisième passe par A, et par I&nbsp;: sa droite est (AI).</p><p>Pourquoi&nbsp;? En I, le moment des deux premières est nul, puisqu’elles y passent. Pour que la somme des moments soit nulle, celui de la troisième doit l’être aussi.</p>',
      '<p>Choisis une échelle des forces&nbsp;: ici, 1' + nb + 'cm pour 500' + nb + 'N. À côté de la figure, trace la seule force connue en entier&nbsp;: ' + fr(P, 0) + nb + 'N, donc <b>' + fr(P / eN, 1) + nb + 'cm</b>, vers le bas.</p><p>Le tracé des forces mises bout à bout s’appelle le <b>dynamique</b>.</p>',
      '<p>Avec la règle et l’équerre, fais glisser la direction (BD) jusqu’à la <b>pointe</b> de la flèche, et la direction (AI) jusqu’à son <b>origine</b>.</p><p>Les deux droites se coupent&nbsp;: le triangle est fait. Dans l’autre ordre, on obtient un triangle retourné, avec les mêmes longueurs.</p>',
      '<p>Tourne autour du triangle dans le sens de la flèche connue. Chaque force part de la pointe de la précédente, et la dernière <b>revient au départ</b>&nbsp;: la somme est nulle. Les sens viennent tout seuls.</p><p>Mesure les côtés&nbsp;: ' + fr(lT, 1) + nb + 'cm et ' + fr(lA, 1) + nb + 'cm, à 500' + nb + 'N par centimètre.</p>',
      '<p>Le PFS donne la même chose. En A, le moment du mur est nul, et le bras du tirant vaut $2\\times\\sin31{,}0°=' + tx(AD * Math.sin(th), 3) + '$ m&nbsp;:</p>$$\\cF{D}=\\frac{' + tx(P, 0) + '\\times' + tx(x, 2) + '}{' + tx(AD * Math.sin(th), 3) + '}\\approx' + tx(c.T, 0) + '\\ \\text{N}$$$$\\cF{X_A}=\\cF{D}\\cos31{,}0°\\approx' + tx(c.X, 0) + '\\ \\text{N}\\qquad \\cF{Y_A}=' + tx(P, 0) + '-\\cF{D}\\sin31{,}0°\\approx' + tx(c.Y, 0) + '\\ \\text{N}$$'][i];
  };
  o.tab = i => {
    const x = o.V['po-x'], P = o.V['po-P'], c = calc(x, P), lT = mm(c.T / eN) * eN, lA = mm(c.A / eN) * eN;
    if (i === 0) return '<p class="ep-q"><b>Ce qu’on cherche</b>Le tirant et l’axe A se dimensionnent avec ces deux efforts. Et la place du palan change tout&nbsp;: essaie le curseur, à n’importe quelle étape.</p>';
    if (i === 7) return compare([[F('D', '2→1'), lT, c.T], [F('A', '0→1'), lA, c.A]]) + '<p class="ep-n2">Un demi-millimètre d’erreur sur la règle fait ici 25' + nb + 'N. C’est la précision normale d’un tracé.</p>';
    return bilan(['Force', 'Point', 'Droite d’action', 'Sens', 'Norme'], [[F('C', '3→1'), 'C', 'verticale', 'vers le bas', fr(P, 0) + nb + 'N'], [F('D', '2→1'), 'D', '(BD)', i > 5 ? 'vers B' : '?', i > 5 ? '≈' + nb + fr(lT, 0) + nb + 'N' : '?'], [F('A', '0→1'), 'A', i > 2 ? '(AI)' : '?', i > 5 ? sensA(c) : '?', i > 5 ? '≈' + nb + fr(lA, 0) + nb + 'N' : '?']]);
  };
  epure('ep-potence', o);
};

/* ======================= le vantail du portail ======================= */
SG.vantail = () => {
  const D = PO.D, eN = 200, eL = 200, V = D.vent(60), W0 = V.W, pA = [-D.B, D.A], pE = [D.D, D.c], pte = (pA[1] - pE[1]) / (pE[0] - pA[0]);   /* 1 cm = 200 N ; 1 cm = 200 mm ; pente du vérin */
  const calc = de => { const I = [D.larg / 2, pE[1] - pte * (D.larg / 2 - pE[0])], q = Math.tan(Math.atan2(I[1], I[0]) + de * rad), x = W0 / (pte + q); return { I, F: x * Math.hypot(1, pte), R: x * Math.hypot(1, q), x, y: x * q }; };
  const C0 = calc(0);
  const o = { E: ['Isoler le vantail', 'Trouver le point de concours', 'Tracer le triangle', 'Mesurer et comparer', 'Se tromper d’un degré'], dur: { 1: 1100, 2: 2600, 3: 900 }, reg: [['va-e', 'Erreur sur la direction (OI)', -1, 1, .1, 0, v => (v > 0 ? '+' : v < 0 ? '−' : '') + fr(Math.abs(v), 1) + nb + '°']] };
  o.des = (W, i, k) => {
    const large = W >= 700, SW = large ? 24 : 12.6, u = W / SW, h1 = 7.6, v = large ? u : W / 20.6, h2 = (large ? 6.6 : 10) * v, H = h1 * u + h2, ox = 2.4 * u, oy = 5 * u, X = m => ox + m / eL * u, Y = m => oy - m / eL * u, Q = P => [X(P[0]), Y(P[1])], e = i === 4 ? o.V['va-e'] : 0, c = calc(e);
    const z = [papier(W, h1 * u + (large ? h2 : 0), u)], s = u / eL, O = [ox, oy], A = Q(pA), E = Q(pE), I = Q(C0.I), G = [X(1000), Y(0)], dF = uni(A, E), pale = i ? .3 : 1, mm1 = q => q * s;
    if (!large) z.push('<g transform="translate(0 ' + n(h1 * u + 6) + ')">' + papier(W, h2 - 6, v) + '</g>');
    z.push(titre(.5 * u, .5 * u + 12, u, 'Figure, vue de dessus', 'échelle 1:20'));
    /* le pilier, le vérin, le vantail */
    const pil = 'M' + n(X(-236)) + ' ' + n(Y(300)) + 'H' + n(X(-150)) + 'V' + n(Y(-110)) + 'H' + n(X(-236)) + 'Z';
    z.push('<g opacity="' + pale + '">' + tr(pil, 'v-mur') + tr(pil, 'v-hach') + tr('M' + n(X(-150)) + ' ' + n(Y(300)) + 'V' + n(Y(-110)), 'v-ar') + rect(X(-150), Y(255), 14 * s, 70 * s, 'v-g0') + rect(X(-150), Y(232), 50 * s, 24 * s, 'v-g0', 1) + rect(X(-150), Y(35), 14 * s, 70 * s, 'v-g0') + rect(X(-150), Y(12), 150 * s, 24 * s, 'v-g0', 1)
      + g(A[0], A[1], pte ? Math.atan(pte) / rad : 0, rect(560 * s, -14 * s, (D.geo(0).l - 560) * s, 28 * s, 'v-g3', 1) + rect(15 * s, -14 * s, 26 * s, 28 * s, 'v-g1') + rect(36 * s, -42 * s, 210 * s, 84 * s, 'v-g1', 5 * s) + rect(246 * s, -32 * s, 380 * s, 64 * s, 'v-g1', 2 * s) + rect(622 * s, -37 * s, 26 * s, 74 * s, 'v-f1', 2 * s) + tr([-22, 0, 22].map(q => 'M' + n(56 * s) + ' ' + n(q * s) + 'H' + n(226 * s)).join(''), 'v-t')) + axe(A[0], A[1], Math.max(2.6, 15 * s)) + '</g>');
    z.push(tr('M' + n(X(868)) + ' ' + n(Y(20)) + 'L' + n(X(880)) + ' ' + n(Y(64)) + 'a' + n(20 * s) + ' ' + n(20 * s) + ' 0 0 1 ' + n(40 * s) + ' 0L' + n(X(932)) + ' ' + n(Y(20)) + 'Z', 'v-g4'), rect(X(-22), Y(27), 2022 * s, 54 * s, 'v-g4', 2), rect(X(-22), Y(27), 2022 * s, 11 * s, 'v-c4', 1), axe(O[0], O[1], Math.max(3, 17 * s)), axe(E[0], E[1], Math.max(2.6, 15 * s)));
    /* le vent, réparti puis remplacé par W */
    if (i === 0) for (let m = 100; m < 2000; m += 150) z.push('<g opacity=".5">' + fl(X(m), Y(-150), X(m), Y(-32), 'fF', 1.7) + '</g>');
    z.push(fl(G[0], Y(-330), G[0], Y(-34), 'fF', 4), nom(G[0] + 10, Y(-260), 'W', ''));
    if (i === 0) z.push(num(X(1500), Y(0), 4, large ? 11 : 9), num(X(-193), Y(120), 0, large ? 11 : 9), t(E[0] + .55 * u, E[1] - .55 * u, '?', { c: 'cF inc' }), t(O[0] - .1 * u, O[1] + 1.6 * u, '?', { c: 'cF inc' }));
    const kI = i > 1 ? 1 : i === 1 ? k : 0, k1 = part(kI, 0, .4), k2 = part(kI, .25, .55), k3 = part(kI, .6, 1);
    if (kI) z.push(droite(A, dF, -.8 * u, Math.hypot(I[0] - A[0], I[1] - A[1]) + 2.4 * u, k1), tr('M' + n(G[0]) + ' ' + n(Y(-34)) + 'V' + n(lerp(Y(-34), Y(330), k2)), 'act'));
    if (k3) { const d = uni(O, I), q = e * rad, dq = [d[0] * Math.cos(q) + d[1] * Math.sin(q), d[1] * Math.cos(q) - d[0] * Math.sin(q)]; z.push(droite(O, dq, -1.6 * u, 8 * u, k3, 'act a3')); }
    z.push(point(O, 'O', -.1 * u, .78 * u), point(E, 'E', -.3 * u, -.42 * u), t(A[0] - .1 * u, A[1] - .45 * u, 'A', { c: 'pt' }), kI > .5 ? point(I, '', 0, 0) + t(I[0] - .35 * u, I[1] - .35 * u, 'I', { c: 'pt' }) : point(G, '', 0, 0));
    /* la loupe : six fois plus grand, autour de I */
    if (i >= 1) {
      const q = large ? 5.5 : 4, R = (large ? 2.5 : 1.55) * u, L = large ? [18.6 * u, 3.9 * u] : [10.7 * u, 1.9 * u], ol = part(kI, .6, 1), P = m => [L[0] + (m[0] - 1000) * s * q, L[1] - (m[1] - 22) * s * q], id = 'lo' + Math.round(W) + i, G2 = P([1000, 0]), I2 = P(C0.I);
      z.push('<g opacity="' + n(ol) + '"><path class="rappel" d="M' + n(I[0] + 9) + ' ' + n(I[1] - 5) + 'L' + n(L[0] - R * .92) + ' ' + n(L[1] + R * .4) + '"/><circle class="ici" cx="' + n(I[0]) + '" cy="' + n(I[1]) + '" r="10"/><clipPath id="' + id + '"><circle cx="' + n(L[0]) + '" cy="' + n(L[1]) + '" r="' + n(R) + '"/></clipPath><circle class="pap" cx="' + n(L[0]) + '" cy="' + n(L[1]) + '" r="' + n(R) + '"/><g clip-path="url(#' + id + ')">' + rect(L[0] - R, P([0, 27])[1], 2 * R, 54 * s * q, 'v-g4') + rect(L[0] - R, P([0, 27])[1], 2 * R, 11 * s * q, 'v-c4')
        + tr('M' + n(G2[0]) + ' ' + n(L[1] - R) + 'V' + n(L[1] + R), 'act') + droite(I2, dF, -2 * R, 2 * R) + droite(I2, uni([0, 0], [C0.I[0], -C0.I[1]]), -2 * R, 2 * R) + tr('M' + n(L[0] - R) + ' ' + n(G2[1]) + 'H' + n(L[0] + R), 'cotf') + '</g><circle class="ici" cx="' + n(L[0]) + '" cy="' + n(L[1]) + '" r="' + n(R) + '"/>' + point(I2, 'I', 14, -9) + (large ? cote([I2[0] - .7 * u, I2[1]], [I2[0] - .7 * u, G2[1]], '', 0, 0) + t(I2[0] - .85 * u, (I2[1] + G2[1]) / 2 + 5, '44 mm', { an: 'end' }) : '') + '</g>');
    }
    /* le dynamique : W debout à gauche, le triangle file vers la droite */
    const y2 = h1 * u + (large ? 0 : 6), a = [(large ? 1.4 : 1.6) * v, y2 + (h2 - (large ? 0 : 6)) - (large ? 1.15 : 1.5) * v], b = [a[0], a[1] - W0 / eN * v], cc = [a[0] + c.x / eN * v, a[1] - c.y / eN * v];
    if (large) z.push(tr('M' + n(.5 * u) + ' ' + n(y2) + 'H' + n(W - .5 * u), 'sepa'));
    z.push('<g opacity="' + (i > 1 ? 1 : .5) + '">' + titre((large ? 13.6 : .75) * v, y2 + .35 * v + 12, v, 'Dynamique', '1 cm = 200 N') + (i < 2 ? t(large ? a[0] : .75 * v, y2 + (large ? 3.2 : 4.2) * v, 'Le triangle se trace ici, à l’étape 3.', { an: 'start', c: 'mu' }) : '') + '</g>');
    if (i >= 2) {
      const q = i === 2 ? k : 1, e1 = part(q, .28, .6), e2 = part(q, .64, .95), dR = uni(a, cc), dG = uni(b, cc), LF = c.F / eN * v, LR = c.R / eN * v;
      const g1 = droite(b, dG, -.7 * v, LF + 1.1 * v), g2 = droite(a, dR, -.7 * v, LR + 1.1 * v, 1, 'act a3');
      z.push(e1 > .995 ? g1 : e1 ? glisse(mix(A, E, .5), mix(b, cc, .4), dG, 2.6 * v, e1) : '', e2 > .995 ? g2 : e2 ? glisse(mix(O, I, .5), mix(a, cc, .4), dR, 2.6 * v, e2) : '', force(a, b, part(q, 0, .25)), nom(a[0] - (large ? 27 : 20), (a[1] + b[1]) / 2 + 5, 'W', '', large ? 16 : 14));
      if (i === 2 && e2 > .99) z.push('<circle class="ici" cx="' + n(cc[0]) + '" cy="' + n(cc[1]) + '" r="8"/>');
      if (i >= 3) {
        const f = i === 3 ? k : 1, ro = i === 3 ? part(f, .65, 1) : 0;
        if (i === 4) { const c1 = calc(-1), c2 = calc(1), P = w => [a[0] + w.x / eN * v, a[1] - w.y / eN * v]; z.push('<path class="fus" d="M' + [a, P(c1), P(c2)].map(w => w.map(n).join(' ')).join('L') + 'Z"/>'); }
        if (ro) z.push(regle(b, cc, v, -1, fr(mm(LF / v), 1) + ' cm', ro));
        z.push(force(b, cc, part(f, 0, .3), large ? 3.6 : 3), part(f, .3, .6) ? force(cc, a, part(f, .3, .6), large ? 3.6 : 3) : '');
        const p1 = etq(b, cc, i === 3 ? .2 : .42, i === 3 ? 18 : -20), p2 = large ? etq(cc, a, .42, 24) : etq(cc, a, .5, -13); z.push(nom(p1[0] - 10, p1[1] + (i === 3 ? 8 : 2), 'F', '', large ? 16 : 14), nom(p2[0] - 10, p2[1] + 6, 'R', '', large ? 16 : 14));
      }
    }
    return { h: H, a: 'Le vantail fermé vu de dessus, poussé par le vent, et son dynamique très allongé. Étape ' + (i + 1) + ' sur 5 : ' + o.E[i] + '.', s: z.join('') };
  };
  o.txt = i => {
    const c = calc(i === 4 ? o.V['va-e'] : 0), l = mm(c.F / eN), pc = (c.F / C0.F - 1) * 100;
    return ['<p>Le portail est fermé, le vent souffle à 60' + nb + 'km/h. C’est le problème déjà <a href="#efforts-verin">calculé pour le vérin</a>&nbsp;: on doit retrouver la même chose sans moments ni projections.</p><p>Le vantail ' + SC.nk(4) + ' reçoit trois forces. Le vent, au milieu&nbsp;: $\\cF W=' + tx(W0, 0) + '$ N. Le vérin, suivant (AE). Le gond, en O.</p>',
      '<p>La droite du vent et la droite (AE) se coupent en I. La force du gond est donc portée par (OI).</p><p>Regarde la loupe&nbsp;: I n’est qu’à <b>44' + nb + 'mm</b> du milieu du vantail. À l’échelle 1:20, cela fait à peine 2' + nb + 'mm sur la feuille. Il faut un crayon bien taillé.</p>',
      '<p>Même méthode qu’avant. $\\cF{\\vec W}$ d’abord&nbsp;: ' + fr(W0, 0) + nb + 'N à 200' + nb + 'N par centimètre, soit 3,3' + nb + 'cm. Par sa pointe, la parallèle à (AE). Par son origine, la parallèle à (OI).</p><p>Le triangle est <b>très allongé</b>. Une petite force sur le vantail en donne deux grandes, dans le vérin et dans le gond.</p>',
      '<p>Le côté du vérin mesure <b>' + fr(l, 1) + nb + 'cm</b>, donc $\\cF F\\approx' + tx(l * eN, 0) + '$ N. Le calcul avait donné ' + fr(C0.F, 0) + nb + 'N.</p><p>Les flèches donnent aussi les sens&nbsp;: le vérin <b>pousse</b> le vantail contre le vent, et le gond le <b>retient</b> vers le pilier.</p>',
      '<p>Un degré, c’est l’erreur d’une équerre mal posée. Déplace le curseur&nbsp;: la pointe du triangle court sur toute la zone colorée.</p><p>' + (Math.abs(pc) < .05 ? 'Sans erreur, $\\cF F$ vaut <b>' : 'Ici, $\\cF F$ passe à <b>') + fr(c.F, 0) + nb + 'N</b>' + (Math.abs(pc) < .05 ? '' : ', soit ' + (pc > 0 ? '+' : '−') + fr(Math.abs(pc), 0) + nb + '%') + '. Sur la potence, le même degré ne changeait le résultat que de 2' + nb + '%.</p>'][i];
  };
  o.tab = i => {
    const l = mm(C0.F / eN) * eN, m = mm(C0.R / eN) * eN;
    if (i < 3) return bilan(['Force', 'Point', 'Droite d’action', 'Sens', 'Norme'], [['$\\cF{\\vec W}$', 'milieu', '⟂ vantail', 'vers la cour', fr(W0, 0) + nb + 'N'], ['$\\cF{\\vec F}$', 'E', '(AE)', '?', '?'], ['$\\cF{\\vec R}$', 'O', i ? '(OI)' : '?', '?', '?']]);
    if (i === 3) return compare([['$\\cF F$, le vérin', l, C0.F], ['$\\cF R$, le gond', m, C0.R]]);
    return '<table class="bil cmp"><thead><tr><th scope="col">Erreur de tracé</th><th scope="col">$\\cF F$ lue</th><th scope="col">Écart</th></tr></thead><tbody>' + [-1, 0, 1].map(e => { const c = calc(e), q = (c.F / C0.F - 1) * 100; return '<tr><th scope="row">' + (e ? (e > 0 ? '+1' : '−1') + nb + '°' : 'aucune') + '</th><td data-l="F lue">' + fr(c.F, 0) + nb + 'N</td><td data-l="Écart">' + (e ? (q > 0 ? '+' : '−') + fr(Math.abs(q), 0) : '0') + nb + '%</td></tr>'; }).join('') + '</tbody></table><p class="ep-n2">Un triangle plat grossit les erreurs. Un triangle bien ouvert les pardonne.</p>';
  };
  const ep = epure('ep-vantail', o), g0 = document.querySelector('#ep-vantail .ep-g'), maj = () => { g0.hidden = document.querySelector('#ep-vantail .ep-c [aria-pressed=true]').dataset.i !== '4'; };
  document.querySelector('#ep-vantail .ep-n').addEventListener('click', maj); maj(); return ep;
};

const $ = id => document.getElementById(id);
/* le même triangle dans une esquisse de CAO : une contrainte parallèle, une cote, une cote pilotée */
SG.esquisse = () => D2.toile($('va-cao'), W => {
  const D = PO.D, w = Math.min(W, 1000), h = Math.max(190, w * .27), V = D.vent(60).W, pte = 160 / 1000, q = .044, x = V / (pte + q), m0 = w < 560 ? 26 : 70, k = (w - m0 - (w < 560 ? 26 : 70)) / x, a = [m0, h - 52], b = [m0, a[1] - V * k], c = [a[0] + x * k, a[1] - x * q * k], F = x * Math.hypot(1, pte), uF = uni(b, c), N = [uF[1], -uF[0]], d = 26, B1 = [b[0] + N[0] * d, b[1] + N[1] * d], C1 = [c[0] + N[0] * d, c[1] + N[1] * d], m = mix(B1, C1, .56);
  const par = (P, y) => g(P[0], P[1] + y, 0, rect(-10, -10, 20, 20, 'cao-c', 4) + tr('M-5 5L1 -5M-1 5L5 -5', 'cao-i'));
  return { h, a: 'Le triangle des forces dessiné dans une esquisse de CAO : deux côtés contraints parallèles à la figure, le côté du vent coté à 653, et la cote pilotée du vérin qui affiche ' + fr(F, 0) + '.', s: rect(0, 0, w, h, 'cao-f', 8)
    + tr('M' + [a, b, c].map(P => P.map(n).join(' ')).join('L') + 'Z', 'cao-l') + [a, b, c].map(P => rond(P[0], P[1], 3.6, 'cao-p')).join('') + (w < 560 ? par(mix(b, c, .36), 20) + par(mix(a, c, .1), -18) : par(mix(b, c, .3), 24) + par(mix(a, c, .3), -20))
    + tr('M' + n(b[0]) + ' ' + n(b[1]) + 'L' + n(B1[0] + N[0] * 5) + ' ' + n(B1[1] + N[1] * 5) + 'M' + n(c[0]) + ' ' + n(c[1]) + 'L' + n(C1[0] + N[0] * 5) + ' ' + n(C1[1] + N[1] * 5), 'cotf') + cote(B1, C1, '', 0) + g(m[0], m[1], Math.atan2(uF[1], uF[0]) / rad, rect(-44, -12, 88, 24, 'cao-b', 4) + t(0, 5, '(' + fr(F, 1) + ')', { c: 'pt' })) + t(m[0] + (w < 560 ? 0 : 60), m[1] - (w < 560 ? 24 : 6), 'cote pilotée', { an: w < 560 ? 'middle' : 'start', c: 'mu' })
    + (w < 560 ? t(a[0] - 4, a[1] + 26, 'coté à ' + fr(V, 1), { an: 'start', c: 'pt' }) : tr('M' + n(a[0]) + ' ' + n(a[1]) + 'H' + n(a[0] - 34) + 'M' + n(b[0]) + ' ' + n(b[1]) + 'H' + n(b[0] - 34), 'cotf') + cote([a[0] - 28, b[1]], [a[0] - 28, a[1]], fr(V, 1), -8, 1)) + t(w - 12, h - 14, '1 mm = 1 N', { an: 'end', c: 'mu' }) };
});

/* ======================= les forces parallèles : dynamique et funiculaire ======================= */
SG.funiculaire = () => {
  const P = 1500, AB = 200, eN = 300, eL = 20, hS = 2.5;                    /* 1 cm = 300 N ; 1 cm = 20 mm (échelle 1:2) ; hauteur du pôle, en cm sous a */
  const calc = (x, H) => { const A = P * (AB - x) / AB, B = P * x / AB, X = x / eL, yD = hS / H * X, yB = yD + (hS - P / eN) / H * (AB / eL - X); return { A, B, X, yD, yB, o: yD - yB * X / (AB / eL), M: A * x / 1000 }; };
  const o = {
    E: ['Trois forces parallèles', 'Poser la charge, choisir un pôle', 'Reporter les rayons', 'Fermer le polygone', 'Reporter la ligne de fermeture', 'Mesurer et comparer', 'En prime&nbsp;: le moment fléchissant'],
    dur: { 2: 2600, 4: 1500, 5: 1300 },
    reg: [['fu-x', 'Place de la charge', 40, 160, 5, 80, v => v + nb + 'mm de A'], ['fu-h', 'Distance du pôle S', 4, 7, .5, 5, v => fr(v, 1) + nb + 'cm']]
  };
  o.des = (W, i, k) => {
    const large = W >= 640, SW = large ? 24 : 15, u = W / SW, h1 = large ? 13.6 : 14.4, h2 = 9.4, x = o.V['fu-x'], H = o.V['fu-h'], c = calc(x, H), xA = 2.4 * u, xB = xA + AB / eL * u, xD = xA + c.X * u, yc = (large ? 4.4 : 5.1) * u, z = [papier(W, (large ? h1 : h1 + h2) * u, u)], pale = i ? .3 : 1;
    z.push(titre(.5 * u, .5 * u + 12, u, 'Figure', 'échelle 1:2'));
    /* --- les deux paliers, l'arbre et le tambour --- */
    const R = (X, y, w, h, cl, q = 0) => rect(X * u, y * u, w * u, h * u, cl, q * u);
    const pal = X => g(X, yc, 0, tr('M' + [-1.25, 2.25, -1.25, 1.85, -.8, 1.7, -.8, -1.35].map((v, j) => (j % 2 ? '' : j ? 'L' : '') + n(v * u) + (j % 2 ? '' : ' ')).join('') + 'q0 ' + n(-.3 * u) + ' ' + n(.3 * u) + ' ' + n(-.3 * u) + 'h' + n(1 * u) + 'q' + n(.3 * u) + ' 0 ' + n(.3 * u) + ' ' + n(.3 * u) + 'L' + n(.8 * u) + ' ' + n(1.7 * u) + 'L' + n(1.25 * u) + ' ' + n(1.85 * u) + 'V' + n(2.25 * u) + 'Z', 'v-g0') + [-1, 1].map(s => R(-.45, s > 0 ? 1.02 : -1.3, .9, .28, 'v-s', .05) + R(-.45, s > 0 ? .62 : -.86, .9, .24, 'v-s', .05) + rond(0, s * .94 * u, .19 * u, 'v-s')).join('') + R(-1.6, 2.25, 3.2, .16, 'v-n'));
    const sol = X => tr([-1.5, -.9, -.3, .3, .9, 1.5].map(q => 'M' + n(X + q * u) + ' ' + n(yc + 2.41 * u) + 'l' + n(-.28 * u) + ' ' + n(.32 * u)).join(''), 'v-ar f');
    z.push('<g opacity="' + pale + '">' + pal(xA) + pal(xB) + sol(xA) + sol(xB) + '</g>');
    z.push(g(0, yc, 0, R(1, -.6, 12.9, 1.2, 'v-g1', .06) + R(13.25, -1.05, .75, 2.1, 'v-f1', .08) + R(12.75, -.8, .5, 1.6, 'v-g1', .06)), g(xD, yc, 0, R(-1.2, -2, 2.4, 4, 'v-g1') + [-1.2, 1].map(q => R(q - .02, -2.3, .24, 4.6, 'v-f1', .05)).join('') + '<g opacity="' + (i ? .45 : 1) + '">' + [-.86, -.64, -.42, -.2, 0].map(q => tr('M' + n((q - .03) * u) + ' ' + n(-1.98 * u) + 'L' + n((q + .06) * u) + ' ' + n(1.98 * u), 'cab')).join('') + '</g>'));
    if (!i) { z.push(tr('M' + n(xD) + ' ' + n(yc) + 'V' + n(yc + 4.1 * u), 'cab f'), crochet(xD, yc + 4 * u, .55 * u), num(xA + (x < 100 ? 7 : 2.6) * u, yc, 1, large ? 11 : 9)); const y = yc + 6.9 * u; z.push(tr('M' + [xA, xD, xB].map(q => n(q) + ' ' + n(q === xD ? yc + 5.6 * u : yc + 2.8 * u) + 'V' + n(y + (q === xD ? .2 : 1.3) * u)).join('M'), 'cotf'), cote([xA, y], [xD, y], x + ' mm'), cote([xA, y + 1.1 * u], [xB, y + 1.1 * u], '200 mm')); }
    /* --- les droites d'action, toutes verticales --- */
    const y0 = yc + 3.1 * u, y1 = (h1 - .5) * u; if (i) { const e = 1; z.push(tr([xA, xD, xB].map(q => 'M' + n(q) + ' ' + n(yc - 2.5 * u) + 'V' + n(y1)).join(''), 'act')); }
    const LP = P / eN * u; z.push(fl(xD, yc + (i ? 0 : 1.2 * u), xD, yc + (i ? 2.6 : 3.4) * u, 'fF', 4), nom(xD + 11, yc + (i ? 2.7 : 3) * u + (i ? 4 : 0), 'P', ''));
    if (i < 5) z.push(t(xA - .75 * u, yc + 3.35 * u, '?', { c: 'cF inc' }), t(xB + .75 * u, yc + 3.35 * u, '?', { c: 'cF inc' })); else { const e = i === 5 ? part(k, .5, 1) : 1; z.push(fl(xA, yc + 3.9 * u, xA, yc + (3.9 - 2.4 * c.A / P * e - .4 * e) * u, 'fF', 4), fl(xB, yc + 3.9 * u, xB, yc + (3.9 - 2.4 * c.B / P * e - .4 * e) * u, 'fF', 4), nom(xA - .95 * u, yc + 3.6 * u, 'A', ''), nom(xB + .4 * u, yc + 3.6 * u, 'B', '')); }
    z.push(point([xA, yc], 'A', 0, -1.95 * u), point([xB, yc], 'B', 0, -1.95 * u), i ? point([xD, yc], 'D', 0, -2.55 * u) : '');
    /* --- le dynamique : ab = la charge, S = le pôle --- */
    const Y0 = large ? 0 : h1, a = [(large ? 16.1 : 4.4) * u, (Y0 + (large ? 3.6 : 2.2)) * u], b = [a[0], a[1] + LP], S = [a[0] + H * u, a[1] + hS * u], cc = [a[0], a[1] + c.A / eN * u];
    if (!large) z.push(tr('M' + n(.5 * u) + ' ' + n(h1 * u) + 'H' + n(W - .5 * u), 'sepa'));
    z.push('<g opacity="' + (i ? 1 : .5) + '">' + titre((large ? 14.9 : 6.4) * u, (Y0 + .5) * u + 12, u, 'Dynamique', '1 cm = 300 N') + (i ? '' : t((large ? 14.9 : 2.5) * u, (Y0 + 3.6) * u, 'Il se trace ici, dès l’étape 2.', { an: 'start', c: 'mu' })) + '</g>');
    /* --- le funiculaire : A', D', B' sous la figure --- */
    const lo = Math.min(0, c.yD, c.yB), hi = Math.max(0, c.yD, c.yB), base = yc + (4.1 + (4.7 - (hi - lo)) / 2 - lo) * u, A1 = [xA, base], D1 = [xD, base + c.yD * u], B1 = [xB, base + c.yB * u];
    if (i >= 6) z.push('<path class="fus m" opacity="' + n(part(k, 0, .4)) + '" d="M' + [A1, D1, B1].map(q => q.map(n).join(' ')).join('L') + 'Z"/>');
    if (i >= 2) {
      const q = i === 2 ? k : 1, e1 = part(q, 0, .42), e2 = part(q, .5, .92), d1 = uni(a, S), d2 = uni(b, S);
      z.push(e1 > .995 ? tr('M' + A1.map(n).join(' ') + 'L' + D1.map(n).join(' '), 'const') : glisse(mix(a, S, .5), mix(A1, D1, .5), d1, 2.6 * u, e1), !e2 ? '' : e2 > .995 ? tr('M' + D1.map(n).join(' ') + 'L' + B1.map(n).join(' '), 'const') : glisse(mix(b, S, .5), mix(D1, B1, .5), d2, 2.6 * u, e2));
      if (e1 > .995) z.push(point(A1, '', 0, 0), point(D1, '', 0, 0)); if (e2 > .995) z.push(point(B1, '', 0, 0));
    }
    if (i >= 3) z.push(tr('M' + A1.map(n).join(' ') + 'L' + (i === 3 ? mix(A1, B1, doux(k)) : B1).map(n).join(' '), 'ferm'));
    if (i === 6) { const f = [xD, base + c.yB * u * c.X / (AB / eL)]; z.push('<g opacity="' + n(part(k, .4, .8)) + '">' + tr('M' + n(D1[0]) + ' ' + n(D1[1]) + 'L' + n(f[0]) + ' ' + n(f[1]), 'ord') + t(D1[0] + (x > 120 ? -10 : 10), (D1[1] + f[1]) / 2 + 5, fr(mm(c.o), 1) + ' cm', { an: x > 120 ? 'end' : 'start', c: 'pt' }) + '</g>'); }
    if (i >= 1) {
      const e = i === 1 ? k : 1, r2 = part(e, .55, 1);
      z.push(tr('M' + S.map(n).join(' ') + 'L' + mix(S, a, r2).map(n).join(' ') + 'M' + S.map(n).join(' ') + 'L' + mix(S, b, r2).map(n).join(' '), 'const'));
      if (i >= 4) { const q = i === 4 ? part(k, 0, .8) : 1; z.push(q > .995 ? tr('M' + S.map(n).join(' ') + 'L' + cc.map(n).join(' '), 'ferm') : glisse(mix(A1, B1, .5), mix(S, cc, .5), uni(A1, B1), 3 * u, q)); }
      z.push(force(a, b, part(e, 0, .4)), i < 5 ? nom(a[0] - 24, a[1] + LP * (i === 4 ? .8 : .5), 'P', '') : '');
      if (i >= 5) { const q = i === 5 ? k : 1, dx = .55 * u, a2 = [a[0] - dx, a[1]], b2 = [b[0] - dx, b[1]], c2 = [cc[0] - dx, cc[1]], ro = i === 5 ? part(q, .6, .95) : 0; if (ro) z.push(regle(b2, a2, u, -1, '', ro)); z.push(tr('M' + [a, b, cc].map(P => n(P[0]) + ' ' + n(P[1]) + 'h' + n(-dx)).join('M'), 'cotf'), force(b2, c2, part(q, 0, .3)), force(c2, a2, part(q, .3, .6)), i === 5 ? '' : nom(a2[0] - 24, (b2[1] + c2[1]) / 2 + 5, 'B', '') + nom(a2[0] - 24, (a2[1] + c2[1]) / 2 + 5, 'A', '')); if (i === 5 && part(q, .6, .9)) z.push(nom(a[0] + 9, (cc[1] + b[1]) / 2 + (H < 5 ? 12 : 5), 'B', ''), nom(a[0] + 9, (a[1] + cc[1]) / 2 + 2, 'A', '')); }
      z.push(point(a, 'a', 0, -11), point(b, 'b', 0, 22), r2 ? point(S, 'S', 13, 5) : '', i >= 4 && (i > 4 || k > .8) ? point(cc, 'c', i > 4 ? 13 : -13, i > 4 ? -7 : 4) : '');
      if (i === 6) z.push(cote([a[0], b[1] + 1.15 * u], [S[0], b[1] + 1.15 * u], fr(H, 1) + ' cm'), tr('M' + n(S[0]) + ' ' + n(S[1] + 10) + 'V' + n(b[1] + 1.4 * u), 'cotf'));
    }
    return { h: (large ? h1 : h1 + h2) * u, a: 'Arbre de treuil sur deux paliers, son dynamique et son polygone funiculaire. Étape ' + (i + 1) + ' sur 7.', s: z.join('') };
  };
  o.txt = i => {
    const x = o.V['fu-x'], H = o.V['fu-h'], c = calc(x, H), lA = mm(c.A / eN), lB = mm(c.B / eN), lo = mm(c.o);
    return ['<p>C’est l’arbre de l’<a href="#exercice">exercice corrigé</a>&nbsp;: un tambour porte 1' + nb + '500' + nb + 'N, entre un palier A et un palier B. On le regarde de face, dans le plan vertical.</p><p>Les trois forces sont <b>verticales</b>. Leurs droites ne se coupent jamais&nbsp;: pas de point I, donc pas de triangle.</p>',
      '<p>Trace la charge à l’échelle, de a à b&nbsp;: 1' + nb + '500' + nb + 'N à 300' + nb + 'N par centimètre, soit <b>5' + nb + 'cm</b>. Puis choisis un point S <b>n’importe où</b> à côté. C’est le <b>pôle</b>.</p><p>Relie S à a et à b. Ces deux traits sont les <b>rayons polaires</b>.</p>',
      '<p>Sous la figure, pars d’un point quelconque de la droite de A. Trace la <b>parallèle à Sa</b> jusqu’à la droite de la charge.</p><p>De là, trace la <b>parallèle à Sb</b> jusqu’à la droite de B. Tu viens de dessiner une corde qui porterait la charge.</p>',
      '<p>Joins le départ et l’arrivée. Ce trait est la <b>ligne de fermeture</b>, et le tout s’appelle le <b>polygone funiculaire</b>.</p><p>Un dynamique fermé veut dire «&nbsp;somme des forces nulle&nbsp;». Un funiculaire fermé veut dire «&nbsp;somme des moments nulle&nbsp;». Il faut les deux.</p>',
      '<p>Retour au dynamique. Par S, trace la <b>parallèle à la ligne de fermeture</b>. Elle coupe la charge en c.</p><p>Ce point partage la charge entre les deux paliers.</p>',
      '<p>Le palier A porte ca, soit ' + fr(lA, 1) + nb + 'cm. Le palier B porte bc, soit ' + fr(lB, 1) + nb + 'cm.</p><p>Déplace le pôle avec le curseur&nbsp;: la corde se tend ou se creuse, mais <b>c ne bouge pas</b>.</p>',
      '<p>La hauteur entre la corde et la ligne de fermeture est proportionnelle au <a href="#cohesion">moment fléchissant</a>. Le funiculaire <b>est</b> son diagramme, sans calcul de plus.</p><p>Sous la charge&nbsp;: ' + fr(lo, 1) + nb + 'cm. Une hauteur se lit à l’échelle des longueurs, la distance du pôle à celle des forces&nbsp;:</p>$$\\cM{M_f}=\\underbrace{' + tx(lo, 1) + '\\times20}_{\\text{mm}}\\times\\underbrace{' + tx(H, 1) + '\\times300}_{\\text{N}}\\approx' + tx(lo * 20 * H * 300 / 1000, 0) + '\\ \\Nm$$'][i];
  };
  o.tab = i => {
    const x = o.V['fu-x'], H = o.V['fu-h'], c = calc(x, H);
    if (i < 5) return bilan(['Force', 'Point', 'Droite d’action', 'Sens', 'Norme'], [['$\\cF{\\vec P}$', 'D', 'verticale', 'vers le bas', '1' + nb + '500' + nb + 'N'], ['$\\cF{\\vec A}$', 'A', 'verticale', 'vers le haut', '?'], ['$\\cF{\\vec B}$', 'B', 'verticale', 'vers le haut', '?']]);
    if (i === 5) return compare([['$\\cF A$', mm(c.A / eN) * eN, c.A], ['$\\cF B$', mm(c.B / eN) * eN, c.B]]) + '<p class="ep-n2">Le calcul, par les moments en A&nbsp;: $\\cF B=1\\,500\\times' + x + '/200$, puis $\\cF A=1\\,500-\\cF B$.' + (x === 80 ? ' Ce sont les 900' + nb + 'N et 600' + nb + 'N de l’exercice.' : '') + '</p>';
    return '<p class="ep-q"><b>Par le calcul</b>$\\cM{M_f}=\\cF A\\times' + tx(x / 1000, 3) + '=' + tx(c.A, 0) + '\\times' + tx(x / 1000, 3) + '=' + tx(c.M, 1) + '$ N·m</p><p class="ep-n2">C’est la valeur à mettre dans la formule de <a href="../materiaux/index.html#rdm">flexion</a> pour choisir le diamètre de l’arbre. Il faudra y ajouter la torsion.</p>';
  };
  epure('ep-funi', o);
};

/* pourquoi le funiculaire marche : trois cartes, 300 × 170 */
SG.corde = () => {
  const ca = (h, d, a, x) => '<div class="card"><svg class="zo" viewBox="0 0 300 170" role="img" aria-label="' + a + '">' + d + '</svg><h3>' + h + '</h3><p>' + x + '</p></div>', ptl = (x, y, l, o) => t(x, y, l, { c: 'pt', ...o });
  const A = [36, 34], D = [128, 96], B = [264, 48], fix = P => tr('M' + (P[0] - 18) + ' ' + (P[1] - 12) + 'h36', 'v-ar') + tr([-14, -4, 6, 16].map(q => 'M' + (P[0] + q) + ' ' + (P[1] - 12) + 'l6 -8').join(''), 'v-ar f') + rond(P[0], P[1], 4.5, 'v-s') + tr('M' + P[0] + ' ' + (P[1] - 12) + 'v8', 'v-ar f'), dA = uni(D, A), dB = uni(D, B), P = 52, sA = inter([0, 0], dA, [0, P], dB), T1 = Math.hypot(...sA), S = sA, T2 = Math.hypot(S[0], S[1] - P);
  const c1 = tr('M' + A.join(' ') + 'L' + D.join(' ') + 'L' + B.join(' '), 'cab f') + fix(A) + fix(B) + tr('M' + D[0] + ' ' + D[1] + 'v14', 'cab f') + rect(D[0] - 20, D[1] + 14, 40, 34, 'v-m', 3) + rect(D[0] - 6, D[1] + 9, 12, 7, 'v-n', 2) + ptl(A[0] - 22, A[1] + 6, 'A') + ptl(B[0] + 20, B[1] + 6, 'B');
  const e = 1.02, c2 = '<g opacity=".28">' + tr('M' + A.join(' ') + 'L' + D.join(' ') + 'L' + B.join(' '), 'cab f') + '</g>' + fl(D[0], D[1], D[0] + dA[0] * T1 * e, D[1] + dA[1] * T1 * e, 'fF', 3.6) + fl(D[0], D[1], D[0] + dB[0] * T2 * e, D[1] + dB[1] * T2 * e, 'fF', 3.6) + fl(D[0], D[1], D[0], D[1] + P * e, 'fF', 3.6) + '<circle class="ptf" cx="' + D[0] + '" cy="' + D[1] + '" r="4.6"/>' + nom(D[0] + 11, D[1] + 46, 'P', '') + nom(D[0] - 66, D[1] - 14, 'T', '1') + nom(D[0] + 78, D[1] - 6, 'T', '2');
  const m = 1.9, a = [92, 38], b = [92, 38 + P * m], s = [a[0] + Math.abs(S[0]) * m, a[1] + (S[0] < 0 ? -1 : 1) * 0 + Math.abs(S[1]) * m], ts = [a, b, s], c3 = fl(...a, ...b, 'fF', 3.6) + fl(...b, ...s, 'fF', 3.6) + fl(...s, ...a, 'fF', 3.6) + ptl(a[0], a[1] - 10, 'a') + ptl(b[0], b[1] + 18, 'b') + ptl(s[0] + 13, s[1] + 5, 'S') + nom(a[0] - 26, (a[1] + b[1]) / 2 + 5, 'P', '') + nom(...etq(b, s, .5, 24).map((v, q) => v - (q ? 2 : 6)), 'T', '2') + nom(...etq(s, a, .5, 24).map((v, q) => v + (q ? 8 : -4)), 'T', '1');
  $('fu-c').innerHTML = ca('1. Une corde porte la charge', c1, 'Une corde attachée en A et en B porte une caisse et prend la forme d’un V.', 'Chaque brin est une pièce soumise à <a href="#deux-forces">deux forces</a>&nbsp;: il tire dans son axe. La corde prend donc la forme qui équilibre la charge.')
    + ca('2. Isole le nœud', c2, 'Le nœud reçoit trois forces : la charge et la tension de chaque brin.', 'Trois forces concourantes, comme sur l’anneau de l’élingue&nbsp;: la charge, et la tension de chaque brin.')
    + ca('3. Son triangle est le dynamique', c3, 'Le triangle des trois forces au nœud, de sommets a, b et S.', 'Les deux tensions sont les rayons Sa et Sb. Choisir le pôle, c’est choisir si la corde est plus ou moins tendue. Les appuis, eux, n’en savent rien.');
};
}
