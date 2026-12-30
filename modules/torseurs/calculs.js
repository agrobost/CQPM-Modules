/* calculs.js : le vérin du portail en chiffres : efforts (SC.efforts), vitesses (SC.vitesses), mobilité (SC.mobilite).
   Tous les nombres viennent de PO.D (portail.js) ; ici, on les affiche et on compte les liaisons. */
{
const $ = S.$, press = S.press, inl = S.inl, fr = K.fr, tx = K.tx, SC = window.SC, D = PO.D, { n, p, pl, g, cir, t, num, vec, fl, tour, sym } = D2, rad = Math.PI / 180, nk = SC.nk, nb = '\u00a0';
const BOI = [-262, -170, 1040, 330], ARR = v => Math.round(v / 10) * 10;

/* ======================= les efforts ======================= */
SC.efforts = () => {
  const z = $('ef-d'), b = $('ef-b'), x = $('ef-t'), r = $('ef-r'), E = ['Le vérin entier', 'Le vantail', 'La vis et la tige']; let i = 0, v = 60;
  b.innerHTML = E.map((e, k) => '<button class="seg" data-i="' + k + '">' + (k + 1) + '. ' + e + '</button>').join('');
  const kF = W => Math.min(W, 760) / 760 * .0313;       /* px par newton */
  const des = D2.toile(z, W => {
    const w = Math.min(W, 760), V = D.vent(v), F = V.F, k = kF(W), o = { W: w, boite: BOI, num: 0 };
    if (i === 2) {                                      /* la coupe, agrandie sur la vis et la tige */
      const q = w / 390, X = m => (m - 196) * q, y = 74 * q + 8, L = Math.max(34, 78 * q);
      return { h: y + 74 * q + 30, a: 'La vis pousse l’écrou et tend à le faire tourner ; la chape retient la tige.', s: '<g class="coupe col" transform="translate(' + n(-196 * q) + ' ' + n(y) + ') scale(' + n(q * 1000) / 1000 + ')">' + PO.coupe(40).replace(/<g class="pc ([^"]*)" data-p="([^"]*)" data-k="(.)"/g, (m, c, d, e) => '<g class="pc ' + c + ('23'.includes(e) ? '' : ' pale') + '" data-p="' + d + '" data-k="' + e + '"') + '</g>'
        + fl(X(280), y - 40 * q, X(280) + L, y - 40 * q, 'fF', 3.4) + t(X(280) + L / 2, y - 40 * q - 11, 'F', { c: 'cF pt' }) + fl(X(558) + 6, y, X(532), y, 'fF', 3.4) + t(X(556), y - 14, 'F', { c: 'cF pt', an: 'end' })
        + ell(X(262), y, 12 * q, 33 * q, 1) + t(X(262) - 8, y + 33 * q + 20, 'C', { c: 'cM pt' }) + ell(X(488), y, 9 * q, 26 * q, -1) + t(X(488), y + 26 * q + 20, 'C', { c: 'cM pt' }) };
    }
    const R = PO.schema(0, { ...o, vu: c => i === 0 ? !'04O'.includes(c) : '4OE'.includes(c), L4: 1010, plus: q => {
      const u = [Math.cos(-D.geo(0).an * rad), Math.sin(-D.geo(0).an * rad)], e = 11, A = q.A, Ep = q.E, s = []; s.push(q.r ? '' : '');
      if (i === 0) {
        const L = Math.max(26, F * k); s.push('<path class="mixte" d="M' + n(A[0] - 22 * u[0]) + ' ' + n(A[1] - 22 * u[1]) + 'L' + n(Ep[0] + 26 * u[0]) + ' ' + n(Ep[1] + 26 * u[1]) + '"/>');
        const f = Math.min(L * 1.4, A[0] - 14, w - Ep[0] - e - 4); s.push(fl(A[0] - (f + e) * u[0], A[1] - (f + e) * u[1], A[0] - e * u[0], A[1] - e * u[1], 'fF', 3.6), fl(Ep[0] + (f + e) * u[0], Ep[1] + (f + e) * u[1], Ep[0] + e * u[0], Ep[1] + e * u[1], 'fF', 3.6));
        s.push(t(A[0] - f * .6, A[1] - 24, 'F', { c: 'cF pt' }), t(Ep[0] + f * .62, Ep[1] - 8, 'F', { c: 'cF pt' }), t(A[0], A[1] + q.r + 17, 'A', { c: 'pt' }), t(Ep[0], Ep[1] + q.r + 17, 'E', { c: 'pt' }), num(...q.W(342 * q.u, -Math.max(46 * q.u, q.H + 9) - 9), 1, 11), num(...q.W(290 * q.u, q.H + 16), 2, 11), num(...q.W(830 * q.u, 0), 3, 11));
      } else {
        const G1 = q.P(1000, 0), Lf = Math.max(14, F * k), Lw = Math.max(9, V.W * k), y0 = q.O[1];
        for (let m = 90; m < 1010; m += 115) { const a = q.P(m, -24); s.push('<g opacity=".45">' + fl(a[0], a[1] + 15, a[0], a[1], 'fF', 1.6) + '</g>'); }
        s.push(fl(G1[0], y0 + 13 + Lw, G1[0], y0 + 5, 'fF', 3.6), t(G1[0] - 8, y0 + 22 + Lw, 'W', { c: 'cF pt', an: 'end' }), fl(Ep[0] - (Lf + e) * u[0], Ep[1] - (Lf + e) * u[1], Ep[0] - e * u[0], Ep[1] - e * u[1], 'fF', 3.6), t(Ep[0] - Lf * .75, Ep[1] - Lf * .12 - 14, 'F', { c: 'cF pt' }));
        /* le gond et le bras de levier */
        const X0 = -F * Math.cos(9.09 * rad), Y0 = -V.W + F * Math.sin(9.09 * rad), Lo = Math.hypot(X0, Y0) || 1, l = Math.max(12, Math.min(Lo * k, q.O[0] - e - 4));
        s.push(fl(q.O[0] + e * X0 / Lo, q.O[1] - e * Y0 / Lo, q.O[0] + (l + e) * X0 / Lo, q.O[1] - (l + e) * Y0 / Lo, 'fF', 3.6), t(q.O[0] - e - l * .55, q.O[1] - 12, 'R', { c: 'cF pt' }));
        const Hx = D.geo(0), pr = (() => { const P = Hx.p, d = [Math.cos(Hx.an * rad), Math.sin(Hx.an * rad)], m = -(P[0] * d[0] + P[1] * d[1]); return q.P(P[0] + m * d[0], P[1] + m * d[1]); })();
        s.push('<path class="mixte" d="M' + n(pr[0] - 40 * u[0]) + ' ' + n(pr[1] - 40 * u[1]) + 'L' + n(Ep[0] - (Lf + e) * u[0]) + ' ' + n(Ep[1] - (Lf + e) * u[1]) + '"/>', '<path class="cotb" d="M' + n(q.O[0] + u[1] * -13) + ' ' + n(q.O[1] - 13) + 'L' + n(pr[0]) + ' ' + n(pr[1]) + '"/>', t(q.O[0] - 2, (q.O[1] + pr[1]) / 2, 'b', { c: 'pt', an: 'end' }), t(q.O[0], q.O[1] + q.r + 17, 'O', { c: 'pt' }), t(Ep[0] + q.r + 10, Ep[1] + 4, 'E', { c: 'pt' }), num(...q.P(560, 0), 4, 11));
      }
      return s.join(''); } });
    return { h: R.h, a: i ? 'Le vantail isolé : le vent W le pousse, le vérin F le retient, le gond R complète.' : 'Le vérin isolé : deux forces opposées, portées par la droite AE.', s: R.s };
  });
  const ell = (x, y, a, b, s) => { const P = v => [x + a * Math.cos(v), y + b * Math.sin(v)], N = 26, A = []; for (let j = 0; j <= N; j++) A.push(P((-1.15 + s * 0 + j / N * 4.1) * 1).map(n).join(' ')); const q = s > 0 ? A : [...A].reverse(), f = q[q.length - 1].split(' ').map(Number), e = q[q.length - 4].split(' ').map(Number), L = Math.hypot(f[0] - e[0], f[1] - e[1]), u = (f[0] - e[0]) / L, v = (f[1] - e[1]) / L; return '<g class="fM"><path class="fh" d="M' + q.slice(0, -2).join('L') + '" stroke-width="3"/><path class="fp" d="M' + n(f[0] + u * 5) + ' ' + n(f[1] + v * 5) + 'L' + n(f[0] - u * 6 - v * 5.5) + ' ' + n(f[1] - v * 6 + u * 5.5) + 'L' + n(f[0] - u * 6 + v * 5.5) + ' ' + n(f[1] - v * 6 - u * 5.5) + 'Z"/></g>'; };
  const texte = () => {
    const V = D.vent(v), F = V.F, X = -F * Math.cos(9.09 * rad), Y = -V.W + F * Math.sin(9.09 * rad);
    $('ef-o').textContent = v + nb + 'km/h';
    if (i === 0) x.innerHTML = '<h3>Isole 1 + 2 + 3</h3><p>Pour trouver ce qui passe dans le vérin, isole-le <b>en entier</b>&nbsp;: la vis et l’écrou deviennent intérieurs, ils disparaissent du calcul.</p><p>Il reste deux pivots, en A et en E. Dans le plan, un pivot ne transmet qu’une force. Le vérin est donc soumis à <b>deux forces</b>&nbsp;: à l’équilibre, elles sont opposées et portées par la droite (AE).</p><p class="cle">La direction de $\\cF{\\vec F}$ est connue avant tout calcul.</p>'.replace(/\$([^$]+)\$/g, (m, q) => K.tex(q));
    else if (i === 1) x.innerHTML = '<h3>Isole 4</h3><p>Le vent pousse le vantail fermé, le vérin le retient, le gond complète. En O, le moment du gond est nul&nbsp;: on écrit les moments en O.</p>' + K.tex('\\cF W\\times 1-\\cF F\\times b=0', true) + K.tex('\\cF F=\\frac{' + tx(V.W, 0) + '\\times1}{' + tx(V.b, 3) + '}\\approx' + tx(ARR(F), 0) + '\\ \\text{N}', true) + '<dl class="vals"><div><dt>Vent sur le vantail, ' + K.tex('\\cF W') + '</dt><dd>' + fr(V.W, 0) + nb + 'N</dd></div><div><dt>Effort dans le vérin, ' + K.tex('\\cF F') + '</dt><dd>' + fr(ARR(F), 0) + nb + 'N</dd></div><div><dt>Effort sur les gonds, ' + K.tex('\\cF R') + '</dt><dd>' + fr(ARR(Math.hypot(X, Y)), 0) + nb + 'N</dd></div></dl>';
    else { const c = D.couple(D.Fm); x.innerHTML = '<h3>Isole 3, puis 2</h3><p>La vis pousse l’écrou, et elle essaie aussi de le faire <b>tourner</b>. Le guidage en D laisse tourner la tige&nbsp;: seule la chape en E peut retenir ce couple ' + K.tex('\\cM C') + '. Au vent de manœuvre, l’effort retenu est de 1' + nb + '500' + nb + 'N.</p><dl class="vals"><div><dt>Liaison parfaite, ' + K.tex('\\frac{p}{2\\pi}F') + '</dt><dd>' + fr(c.C0, 2) + nb + 'N·m</dd></div><div><dt>Avec le frottement, µ = 0,10</dt><dd>' + fr(c.C, 2) + nb + 'N·m</dd></div><div><dt>Rendement de la vis</dt><dd>' + fr(c.eta * 100, 0) + nb + '%</dd></div></dl><p>Le modèle parfait est ici trop optimiste&nbsp;: la vis demande <b>deux fois et demie</b> plus de couple. Une vis frotte beaucoup, c’est aussi pour cela que le vent ne peut pas la faire tourner.</p>'; }
  };
  const go = k => { i = k; press(b, b.children[k]); $('ef-m').hidden = k !== 1; texte(); des(); };
  b.addEventListener('click', e => { const q = e.target.closest('button'); if (q) go(+q.dataset.i); });
  r.addEventListener('input', () => { v = +r.value; texte(); des(); });
  go(0);
};

/* ======================= les vitesses ======================= */
SC.vitesses = () => {
  /* la chaîne, du moteur au vantail */
  const M = [[[36, -34, 92, 68], 'x', 'Moteur', '3' + nb + '000' + nb + 'tr/min', 'cW'], [[118, -34, 92, 68], 'x2', 'Vis', fr(D.N, 0) + nb + 'tr/min', 'cW'], [[258, -34, 92, 68], '23', 'Tige', D.V + nb + 'mm/s', 'cV'], [[470, -26, 92, 68], '34', 'Vantail', '4,3 à 9,2' + nb + '°/s', 'cW']];
  $('vi-c').innerHTML = M.map(([bo, vf, h, val, c]) => '<div class="mail">' + SC.zoom(bo, vf) + '<b>' + h + '</b><span class="' + c + '">' + val + '</span></div>').join('');
  const z = $('vi-d'), r = $('vi-r'); let a = 0; const an = D2.anime(z, dt => { const rr = (D.l0 - D.geo(a).l) + an.s * dt * D.V * 3; if (rr >= D.course) { a = 90; an.s = -1; } else if (rr <= 0) { a = 0; an.s = 1; } else a = D.angle(rr); r.value = a; maj(); }); an.s = 1;
  const kv = w => w / 720 * .92;
  const des = D2.toile(z, W => {
    const w = Math.min(W, 720), R = PO.schema(a, { W: w, boite: [-390, -84, 1130, 1060], num: 1, haut: 1, ph: -(D.l0 - D.geo(a).l) / 14, plus: q => {
      const G = q.G, k = kv(w), vt = D.vit(a), d = G.an * rad, u = [Math.cos(d), -Math.sin(d)], c = [G.q[0] - 0, G.q[1]], L = Math.hypot(...c), o = [-c[1] / L, -c[0] / L], vE = vt.w * L, E = q.E, F = [E[0] + o[0] * vE * k, E[1] + o[1] * vE * k], Q = [E[0] - u[0] * D.V * k, E[1] - u[1] * D.V * k];
      return '<path class="rappel" d="M' + E.map(n).join(' ') + 'L' + q.O.map(n).join(' ') + '"/>' + fl(...Q, ...F, 'fV f2', 2.4) + fl(...E, ...F, 'fV', 3.8) + fl(...E, ...Q, 'fV f3', 3) + t(E[0] + .62 * (F[0] - E[0]) + 14 * c[0] / L, E[1] + .62 * (F[1] - E[1]) - 14 * c[1] / L + 5, 'V', { c: 'cV pt' }) + tour(...q.O, Math.max(30, 95 * q.u), a + 10, a + 62, 'fW', 2.8) + t(q.O[0] + Math.max(44, 95 * q.u + 14) * Math.cos((a + 32) * rad), q.O[1] - Math.max(44, 95 * q.u + 14) * Math.sin((a + 32) * rad) + 5, 'ω', { c: 'cW pt' }) + t(E[0] + 19 * c[0] / L, E[1] - 19 * c[1] / L + 5, 'E', { c: 'pt' }) + t(q.O[0], q.O[1] + q.r + 17, 'O', { c: 'pt' }) + t(q.A[0] - 3, q.A[1] + q.r + 16, 'A', { c: 'pt' }); } });
    return { h: R.h, a: 'Le vantail ouvert de ' + Math.round(a) + ' degrés et les vitesses du point E.', s: R.s };
  });
  /* la courbe */
  const courbe = D2.toile($('vi-g'), W => {
    const w = Math.min(W, 720), h = 230, x0 = 46, x1 = w - 14, y0 = h - 38, y1 = 26, X = q => x0 + (x1 - x0) * q / 90, Y = q => y0 - (y0 - y1) * q / 10; let d = '', gr = '';
    for (let q = 0; q <= 90; q += 1.5) d += (q ? 'L' : 'M') + n(X(q)) + ' ' + n(Y(D.vit(q).deg));
    for (let q = 0; q <= 10; q += 2) gr += '<path class="gri" d="M' + x0 + ' ' + n(Y(q)) + 'H' + x1 + '"/>' + t(x0 - 9, Y(q) + 5, q, { c: 'mu', an: 'end' });
    for (let q = 0; q <= 90; q += 15) gr += t(X(q), y0 + 20, q + '°', { c: 'mu' });
    const v = D.vit(a).deg;
    return { h, a: 'Vitesse de rotation du vantail en degrés par seconde selon son ouverture : 5,1 au départ, 4,3 au minimum vers 36 degrés, 9,2 à 90 degrés.', s: gr + t(x0 - 34, 14, 'vitesse du vantail, en °/s', { c: 'mu', an: 'start' }) + t(x1, h - 2, 'ouverture', { c: 'mu', an: 'end' }) + '<path class="crb" d="' + d + '"/><path class="rappel" d="M' + n(X(a)) + ' ' + y0 + 'V' + n(Y(v)) + '"/><circle cx="' + n(X(a)) + '" cy="' + n(Y(v)) + '" r="6.500" class="crp"/>' };
  });
  const maj = () => { const G = D.geo(a), v = D.vit(a); $('vi-o').textContent = Math.round(a) + nb + '°'; $('vi-t').innerHTML = [['Bras de levier ' + K.tex('b'), fr(G.bras, 0) + nb + 'mm', ''], ['Rotation du vantail ' + K.tex('\\cW{\\omega}'), fr(v.deg, 1) + nb + '°/s', 'cW'], ['Vitesse du point E', fr(v.E, 0) + nb + 'mm/s', 'cV'], ['Vitesse du bout du vantail', fr(v.bout, 2) + nb + 'm/s', 'cV']].map(([q, w, c]) => '<div><dt>' + q + '</dt><dd class="' + c + '">' + w + '</dd></div>').join(''); des(); courbe(); };
  const stop = SC.bouton($('vi-p'), on => { an.on = on; }); if (K.reduce) $('vi-p').hidden = true;
  r.addEventListener('input', () => { stop(false); a = +r.value; maj(); });
  a = +r.value; maj();
};

/* ======================= mobilité et hyperstatisme ======================= */
/* rang de la matrice d'équilibre : une colonne par inconnue de liaison, six lignes par groupe hors bâti */
const LIB = { pz: ['Tx', 'Ty', 'Tz', 'Rx', 'Ry'], dz: ['Tx', 'Ty', 'Tz', 'Rx'], ro: ['Tx', 'Ty', 'Tz'], px: ['Tx', 'Ty', 'Tz', 'Ry', 'Rz'], gx: ['Ty', 'Tz', 'Ry', 'Rz'] };
const compte = (lA, lE) => {
  const G = D.geo(20), d = G.an * rad, u = [Math.cos(d), Math.sin(d), 0], w = [-Math.sin(d), Math.cos(d), 0], k = [0, 0, 1], B0 = [[1, 0, 0], [0, 1, 0], k], B1 = [u, w, k], m = (s) => [(G.p[0] + u[0] * s) / 1000, (G.p[1] + u[1] * s) / 1000, 0], cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const E = m(G.l), col = [], lia = (i, j, P, B, l) => l.forEach(q => { const e = B['xyz'.indexOf(q[1])], v = q[0] === 'T' ? [...e, ...cr(P, e)] : [0, 0, 0, ...e]; col.push([i, j, v]); });
  /* à la rotule à doigt, la rotation bloquée est celle autour de l'axe du vérin */
  lia(0, 1, m(0), B1, LIB[lA]); lia(1, 2, m(80), B1, LIB.px); lia(1, 3, m(600), B1, LIB.gx); lia(3, 4, E, B1, LIB[lE]); lia(4, 0, [0, 0, 0], B0, LIB.pz);
  { const P = m(500), pas = .004 / 2 / Math.PI, a = [...u, ...cr(P, u)], b = [0, 0, 0, ...u]; col.push([2, 3, a.map((q, i) => q - pas * b[i])]);[['T', w], ['T', k], ['R', w], ['R', k]].forEach(([q, e]) => col.push([2, 3, q === 'T' ? [...e, ...cr(P, e)] : [0, 0, 0, ...e]])); }
  const A = Array.from({ length: 24 }, () => new Array(col.length).fill(0));
  col.forEach(([i, j, v], c) => v.forEach((q, r) => { if (i) A[(i - 1) * 6 + r][c] -= q; if (j) A[(j - 1) * 6 + r][c] += q; }));
  let rg = 0; for (let c = 0; c < col.length && rg < 24; c++) { let b = rg; for (let i = rg; i < 24; i++) if (Math.abs(A[i][c]) > Math.abs(A[b][c])) b = i; if (Math.abs(A[b][c]) < 1e-9) continue; [A[b], A[rg]] = [A[rg], A[b]]; for (let i = rg + 1; i < 24; i++) { const f = A[i][c] / A[rg][c]; if (f) for (let j = c; j < col.length; j++) A[i][j] -= f * A[rg][j]; } rg++; }
  return { Is: col.length, m: 24 - rg, h: col.length - rg };
};
SC.compte = compte;
SC.mobilite = () => {
  const N = { pz: 'Pivot', dz: 'Rotule à doigt', ro: 'Rotule' }, z = $('mo-d'); let c = { A: 'pz', E: 'pz' };
  /* deux tabourets sur un sol bosselé : pieds = [x du haut, y du haut, x du bas, y du bas] ; le pied en l'air est le premier du second */
  const pied = ([x, y, X, Y], c) => '<path class="bo' + (c ? ' bf' : '') + '" d="M' + (x - 6) + ' ' + y + 'L' + (X - 4) + ' ' + Y + 'Q' + X + ' ' + (Y + 4) + ' ' + (X + 4) + ' ' + Y + 'L' + (x + 6) + ' ' + y + 'Z"/>', solb = '<path class="so" d="M18 176Q60 150 104 158Q150 168 190 152Q240 138 282 164Q292 190 262 204Q206 224 152 214Q92 222 46 208Q8 198 18 176Z"/><path class="cou" d="M52 190Q96 172 140 184Q196 196 250 176M96 168Q130 176 176 166M112 204Q170 196 214 204"/>';
  const ass = '<path class="bo bf" d="M88 58V70A62 21 0 0 0 212 70V58Z"/><ellipse class="bo" cx="150" cy="58" rx="62" ry="21"/>', omb = l => l.map(([, , X, Y]) => '<ellipse class="om" cx="' + (X + 5) + '" cy="' + (Y + 3) + '" rx="13" ry="4.500"/>').join('');
  const T = [[['M', [150, 62, 156, 168], 1], ['M', [104, 74, 84, 196], 0], ['M', [196, 74, 218, 192], 0]], [['M', [122, 62, 108, 166], 1], ['M', [180, 62, 196, 164], 1], ['M', [102, 74, 80, 194], 0], ['M', [198, 74, 222, 178], 0]]];
  $('mo-s').innerHTML = T.map((l, i) => '<figure class="tab"><svg viewBox="0 0 300 226" role="img" aria-label="' + (i ? 'Tabouret à quatre pieds sur un sol bosselé : un pied reste en l’air.' : 'Tabouret à trois pieds sur un sol bosselé : les trois pieds touchent.') + '">' + solb + omb(l.slice(0, 3).map(q => q[1])) + l.map(q => pied(q[1], q[2])).join('') + ass + (i ? '<ellipse class="om" cx="226" cy="199" rx="12" ry="4"/><path class="ko" d="M205 188a18 14 0 1 0 36 0a18 14 0 1 0 -36 0"/>' : '') + '</svg><figcaption>' + (i ? '<b>Quatre pieds.</b> Un pied en l’air&nbsp;: pour qu’il touche, il faut <b>une condition</b>, un sol plat ou un pied à la bonne longueur.' : '<b>Trois pieds.</b> Ils touchent toujours, quel que soit le sol&nbsp;: <b>aucune condition</b>.') + '</figcaption></figure>').join('');
  D2.toile($('mo-g'), W => SC.reseau(W, -1, e => e.s.filter(q => q !== '0').length - (e.l === 'C') + ' inconnues'));
  const des = D2.toile(z, W => {
    const w = Math.min(W, 760), R = PO.schema(0, { W: w, boite: [-262, -84, 1040, 350], num: 1, vu: i => !'AE'.includes(i), plus: q => {
      const f = (P, k, a, b, dir) => k === 'pz' ? cir(P[0], P[1], q.r, a + ' pl') : g(P[0], P[1], 0, cir(0, 0, q.r + 5, 'rien') + sym(k === 'dz' ? 'sdo' : 'rot', 0, 0, dir, a, b, q.r / 11, { tige: 0, bras: 0 }));
      return f(q.A, c.A, 'c1', 'c0', 180) + f(q.E, c.E, 'c3', 'c4', 180) + t(q.A[0] - 3, q.A[1] + q.r + 23, 'A', { c: 'pt' }) + t(q.E[0] + q.r + 15, q.E[1] - 4, 'E', { c: 'pt' }) + t(q.O[0], q.O[1] + q.r + 17, 'O', { c: 'pt' }); } });
    return { h: R.h, a: 'Schéma du portail avec ' + N[c.A].toLowerCase() + ' en A et ' + N[c.E].toLowerCase() + ' en E.', s: R.s };
  });
  const maj = () => {
    const { Is, m, h } = compte(c.A, c.E);
    $('mo-n').innerHTML = [['inconnues', Is, K.tex('I_s')], ['mobilité', m, K.tex('m')], ['degré', h, K.tex('h')]].map(([q, v, s]) => '<div><i>' + s + '</i><b>' + v + '</b><span>' + q + '</span></div>').join('');
    K.put($('mo-f'), '\\begin{aligned}h&=m+I_s-6\\,(n-1)\\\\&=' + m + '+' + Is + '-24=' + h + '\\end{aligned}', true);
    const E = c.E === 'ro', A = c.A === 'ro';
    $('mo-t').innerHTML = E && A ? '<b>Le vérin ne marche plus.</b> Trois mouvements libres au lieu d’un&nbsp;: la tige peut tourner avec la vis, et le corps peut rouler sur lui-même. Le moteur tourne, le vantail ne bouge pas.'
      : E ? '<b>Le vérin ne marche plus.</b> La rotule laisse la tige tourner avec la vis&nbsp;: l’écrou n’avance plus. C’est la raison pour laquelle <a href="../besoin-solution/index.html">Du besoin à la solution</a> écarte la rotule.'
      : A ? '<b>Le vérin ne marche plus.</b> Le corps peut rouler sur lui-même autour de (AE)&nbsp;: c’est lui qui tourne, au lieu de la vis.'
      : h === 6 ? '<b>C’est le montage du portail.</b> Une seule mobilité, celle qu’on veut&nbsp;: la vis tourne, le vantail s’ouvre. Six conditions de géométrie à respecter.'
      : '<b>Il marche encore</b>, avec ' + (6 - h) + ' condition' + (h < 5 ? 's' : '') + ' de moins à respecter. Le doigt retient le couple de la vis, et la rotule accepte un axe un peu penché. Mais la pièce coûte plus cher.';
  };
  ['A', 'E'].forEach(q => { const b = $('mo-' + q); b.innerHTML = Object.keys(N).map(k => '<button class="seg" data-k="' + k + '" aria-pressed="' + (k === 'pz') + '">' + N[k] + '</button>').join(''); b.addEventListener('click', e => { const s = e.target.closest('button'); if (!s) return; press(b, s); c[q] = s.dataset.k; des(); maj(); }); });
  maj();
  /* les six conditions, exagérées */
  const R = PO.R, pc = (k, ...e) => '<g class="pc" data-k="' + k + '">' + e.join('') + '</g>', cp = PO.S, vu = PO.V, cad = (s, al) => '<svg class="coupe col zo" viewBox="0 0 220 110" role="img" aria-label="' + al + '">' + s + '</svg>', tube = pc(1, cp(R(6, 26, 40, 14) + R(6, 70, 40, 14)), cp(R(160, 22, 22, 18) + R(160, 70, 22, 18)), vu(R(46, 24, 114, 5) + R(46, 81, 114, 5)));
  const tige = (y, a) => g(110, 55 + y, a, pc(3, vu(R(-16, -15, 118, 30, 2)))), visse = pc(2, vu(R(10, 46, 96, 18)), PO.L(Array.from({ length: 9 }, (_, i) => 'M' + (22 + i * 9) + ' 46l5 18').join(''))), ax = '<path class="mix" d="M0 55H220"/>';
  const pil = (x, y, a, k) => g(x, y, 0, pc(k, vu(R(-26, 26, 52, 14)), vu(R(-26, -40, 52, 14)))) + g(x, y, a, pc(k, vu(R(-6, -46, 12, 92, 2)))), corps = (y, a) => g(110, y, a, pc(1, vu(R(-88, -11, 104, 22, 4)), vu(R(-88, -15, 26, 30, 4))) + pc(3, vu(R(16, -8, 72, 16, 2)), vu(R(62, -13, 26, 26, 4))));
  $('mo-c').innerHTML = [
    ['2', 'Le palier, l’écrou et la bague sont <b>décalés</b>', cad(tube + visse + tige(9, 0) + ax, 'La tige est décalée par rapport à l’axe de la vis.'), 'En haut ou en bas, à gauche ou à droite&nbsp;: deux conditions. Le jeu entre la tige et sa bague les absorbe.'],
    ['2', 'La tige est <b>penchée</b> par rapport à la vis', cad(tube + visse + tige(0, 7) + ax, 'La tige est penchée par rapport à l’axe de la vis.'), 'Dans deux plans&nbsp;: deux conditions. C’est le rôle de la coaxialité sur le plan du corps.'],
    ['1', 'Les deux attaches ne sont pas <b>à la même hauteur</b>', cad(pil(34, 55, 0, 0) + pil(186, 42, 0, 4) + corps(55, 0), 'Vue de côté, l’attache du vantail est plus haute que celle du pilier.'), 'La chape force contre une joue de la patte. Le jeu en hauteur de la chape, de 0,20 à 0,76&nbsp;mm, et une platine réglable sur le pilier l’évitent.'],
    ['1', 'Les deux axes ne sont pas <b>parallèles</b>', cad(pil(34, 55, 0, 0) + pil(186, 55, 9, 4) + corps(55, 0), 'Vue de côté, l’axe du vantail est penché.'), 'Un vantail qui s’affaisse penche son axe. Un petit jeu entre l’axe et son trou, ou une rotule à doigt, donne la liberté qu’il faut.']
  ].map(([q, h, s, x]) => '<div class="card">' + s + '<h3><span class="plus">+' + q + '</span> ' + h + '</h3><p>' + x + '</p></div>').join('');
};
}
