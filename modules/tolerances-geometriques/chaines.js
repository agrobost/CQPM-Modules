/* chaines.js : les chaînes de cotes. La chape pour la méthode, puis le jeu de la vis, ses solutions et la série. */
{
const T = TRAIT, C = COTE, V = VERIN, $ = C.$, f2 = v => T.fr(v, 2);

/* ---------- la méthode, étape par étape ---------- */
{
 const a = 18, b = 12, c = 1.5, r = T.repere(5.4, 152, 146), X = r.X, Y = r.Y, y1 = -b / 2 - c, y2 = y1 + a;
 const ch = V.chape(r, { a, b, c, t: 8, xg: -26, xd: 17 }), li = [...document.querySelectorAll('#t-methode li')];
 const rap = (x, y, x2) => `<path class="tn" d="M${X(x) + 2} ${Y(y)}H${x2}"/>`;
 let e = 0;
 const des = () => {
  const xj = 266, xb = 288, xa = 332, ac = k => e >= k ? '' : 'style="opacity:0"';
  const s = `<g>${rap(14.5, y2, xa + 5)}${rap(11, b / 2 + c, xb + 5)}</g><g ${ac(1)}>${rap(17.6, b / 2, xb + 5)}</g><g ${ac(2)}>${rap(17.6, -b / 2, xb + 5)}${rap(11, y1, xa + 5)}</g>`
   + T.vectV(xj, Y(b / 2 + c), Y(y2), 'Ja', { dbl: 1, cl: 'vj', tc: 'fo', an: 'end', dx: -7 })
   + `<g ${ac(1)}>${T.vectV(xb, Y(b / 2 + c), Y(b / 2), 'c')}</g><g ${ac(2)}>${T.vectV(xb, Y(b / 2), Y(-b / 2), 'b')}${T.vectV(xb, Y(-b / 2), Y(y1), 'c')}</g><g ${ac(3)}>${T.vectV(xa, Y(y1), Y(y2), 'a')}</g>`
   + (e === 4 ? `<g><rect x="222" y="250" width="132" height="32" rx="8" fill="var(--bg)" stroke="var(--fn)" stroke-width="1.5"/>${T.txt(288, 271, 'Ja = a − b − 2c', 'ft2 fo', 'text-anchor="middle"')}</g>` : '');
  C.met('d-methode', T.svg(360, 296, ch + s, 'Chape du vérin en coupe, avec la patte du vantail, deux rondelles et l’axe. La chaîne de cotes du jeu Ja se construit étape par étape : c, b, c vers le bas, puis a vers le haut.'));
  li.forEach((x, i) => { x.classList.toggle('on', i === e); x.style.opacity = i > e ? .45 : 1; });
  $('m-av').disabled = e === 0; $('m-ap').disabled = e === 4;
 };
 $('m-av').addEventListener('click', () => { e = Math.max(0, e - 1); des(); });
 $('m-ap').addEventListener('click', () => { e = Math.min(4, e + 1); des(); });
 li.forEach((x, i) => { x.style.cursor = 'pointer'; x.addEventListener('click', () => { e = i; des(); }); });
 des();
}

/* ---------- répartir ---------- */
{
 const des = () => {
  const a = +$('r-a').value, it = +$('r-i').value, jm = a - 12 - 3, jM = a + it - 11.89 - 2.8, x = v => T.n(30 + (v + .3) * 214), ok = jm > .1995 && jM < .8005;
  $('o-ra').textContent = f2(a); $('o-ri').textContent = f2(it);
  let s = `<path d="M22 86H346" stroke="var(--draw)" stroke-width="1.4"/>`;
  for (let i = -2; i <= 11; i += 1) s += `<path class="tn" d="M${x(i / 10)} ${i % 2 ? 83 : 80}V86"/>` + (i % 2 ? '' : T.txt(x(i / 10), 102, T.fr(i / 10, 1), 'ft', 'text-anchor="middle"'));
  s += `<rect x="${x(.2)}" y="52" width="${T.n(x(.8) - x(.2))}" height="26" class="dz"/><path class="ze" d="M${x(.2)} 48V82M${x(.8)} 48V82"/>` + T.txt(x(.5), 44, 'demandé : 0,2 à 0,8', 'lab zo', 'text-anchor="middle"');
  s += `<rect x="${x(jm)}" y="58" width="${T.n(x(jM) - x(jm))}" height="14" rx="3" class="${ok ? 'jb' : 'jk'}"/>` + T.txt(Math.max(90, Math.min(270, x((jm + jM) / 2))), 22, `obtenu : ${f2(jm)} à ${f2(jM)}`, 'lab ' + (ok ? 'fo' : 'ba'), 'text-anchor="middle"');
  C.met('d-repart', T.svg(360, 124, s + T.txt(346, 120, 'jeu Ja en mm', 'ft', 'text-anchor="end" style="fill:var(--mute)"'), `Jeu demandé de 0,2 à 0,8 mm, jeu obtenu de ${f2(jm)} à ${f2(jM)} mm.`));
  C.met('t-repart', ok ? `<b>Tout se monte.</b> Avec a = ${f2(a)}&nbsp;(+${f2(it)}/0), le jeu reste dans les limites, même au pire.` : jm < .1995 ? `<b>Jeu trop petit.</b> La plus petite chape, avec les pièces les plus épaisses, ne laisse que ${f2(jm)}&nbsp;mm.` : `<b>Jeu trop grand.</b> La plus grande chape, avec les pièces les plus minces, laisse ${f2(jM)}&nbsp;mm.`);
 };
 ['r-a', 'r-i'].forEach(i => $(i).addEventListener('input', des)); des();

 /* la chape cotée de deux façons */
 const r = T.repere(4.3, 44, 92), X = r.X, Y = r.Y, h = 15.4 / 2, H = h + 9;
 const pc = `<path class="k m-acier" d="M${X(-8)} ${Y(H)}H${X(30)}V${Y(h)}H${X(-1)}V${Y(-h)}H${X(30)}V${Y(-H)}H${X(-8)}${T.casse(r, -8, -H, H).replace(/^C/, 'C')}Z"/>`;
 const bon = pc + T.coteV(208, Y(h), Y(-h), T.ecarts('15,2', '+0,25', '0'), X(30), X(30), { tc: 'zo', cl: 'zo' });
 const mal = pc + T.coteV(196, Y(H), Y(h), '9 ±0,1', X(30), X(30), {}) + T.coteV(196, Y(-h), Y(-H), '9 ±0,1', X(30), X(30), {}) + T.coteV(230, Y(H), Y(-H), '33,2 ±0,1', X(30), X(30)) + `<path class="tn fo" d="M${X(20)} ${Y(h)}V${Y(-h)}" marker-start="url(#ah)" marker-end="url(#ah)"/>` + T.txt(X(20) - 6, Y(0) + 4, '15,2 ±0,3', 'ft fo', 'text-anchor="end"');
 C.met('d-direct', `<figure><svg viewBox="0 0 250 184" role="img" aria-label="Chape cotée directement : ouverture 15,2 plus 0,25, moins 0.">${bon}</svg><figcaption><b>L'ouverture est cotée.</b> Sa tolérance est écrite&nbsp;: 0,25. Le reste de la chape suit la tolérance générale.</figcaption></figure><figure><svg viewBox="0 0 250 184" role="img" aria-label="Chape cotée par l'extérieur et les branches : 33,2 plus ou moins 0,1, et deux branches de 9 plus ou moins 0,1.">${mal}</svg><figcaption><b>L'ouverture se déduit.</b> 33,2 − 9 − 9 = 15,2, mais les trois tolérances s'ajoutent&nbsp;: 0,2 + 0,2 + 0,2 = 0,6.</figcaption></figure>`);
}

/* ---------- le jeu de la vis ---------- */
{
 const r = T.repere(4.5, 236, 124), X = r.X, Y = r.Y, g = 1.9; /* jeu très exagéré : le flanc de la gorge est reculé de 1,9 mm */
 const yh = 262, yb = 288, xf = -26.1 - g, d = (x, y, b) => `<path class="tn" d="M${X(x)} ${y}V${(b || yh) + 5}"/>`;
 const s = `<defs><clipPath id="cp-pal"><rect x="14" y="0" width="332" height="246"/></clipPath></defs><g clip-path="url(#cp-pal)">${V.palier(r, { fin: 20, g })}</g>`
  + d(0, Y(-13) + 3, yb) + d(-9, Y(-14) + 1) + d(-14, Y(-17.5) + 1) + d(-25, Y(-17.5) + 1) + d(-26, Y(-9.7) + 1) + d(xf, Y(-7.5) + 1, yb)
  + T.vect(X(-26), X(-25), yh, '') + T.txt(X(-25.2), yh - 7, 's', 'lab', 'text-anchor="middle"') + T.vect(X(-25), X(-14), yh, 'B') + T.vect(X(-14), X(-9), yh, 'e') + T.vect(X(-9), X(0), yh, 'T')
  + T.vect(X(0), X(xf), yb, 'L') + T.vect(X(-26), X(xf), yh, '', { cl: 'vj', dbl: 1 }) + T.txt(X(xf) - 4, yh - 6, 'J', 'lab fo', 'text-anchor="end"');
 C.met('d-jvis', T.svg(360, 298, s, 'Palier de la vis en coupe avec sa chaîne de cotes. Du circlip à la collerette : s, B, e et T. Puis L revient de la collerette au flanc de la gorge. Le jeu J est entre le circlip et ce flanc.'));

 const N = [['T', .27, 'f'], ['B', .12, 'f'], ['s', .06, 'f'], ['e', .1, 'n'], ['L', .1, 'n']];
 const SOL = {
  seul: { p: N, m: .03, v: ['ko', 'Refusé'], t: 'La solution la plus simple, une gorge et un circlip. Le jeu va de 0,03 à 0,68&nbsp;mm&nbsp;: plus du double de la limite.' },
  parfait: { p: N.slice(0, 3), m: .03, v: ['ko', 'Toujours refusé'], t: 'Imagine L et e usinées sans aucun écart, ce qui n’existe pas. Il reste les pièces achetées&nbsp;: 0,27 + 0,12 + 0,06 = 0,45&nbsp;mm. Resserrer nos cotes coûte cher et ne règle rien.' },
  cale: { p: [['reste', .1, 'c']], m: 0, v: ['ok', 'Choix retenu'], t: 'On mesure le jeu sur chaque vérin, puis on glisse la cale qui le remplit au dixième près. Une boîte de rondelles d’ajustage 15 × 21 (DIN 988) suffit. Il reste 0,1&nbsp;mm au plus, soit 1&nbsp;mm au bout du vantail. Prix à payer&nbsp;: une mesure au montage.' },
  ecrou: { p: [], m: 0, v: ['inc', 'Bon, mais plus cher'], t: 'Un écrou à encoches KM&nbsp;2 et sa rondelle-frein serrent l’empilage&nbsp;: jeu nul. Il faut fileter M15 × 1, fraiser une rainure et allonger la vis. On le garderait pour une machine-outil, où le moindre jeu se voit sur la pièce.' }
 };
 C.choix('b-sol', k => {
  const q = SOL[k], x = v => T.n(20 + v * 430), y = 54, h = 40; let c = q.m, z = `<rect x="${x(0)}" y="${y - 6}" width="${T.n(x(.3) - x(0))}" height="${h + 12}" class="dz"/>`;
  q.p.forEach(([n, w, t]) => { z += `<rect class="so-${t}" x="${x(c)}" y="${y}" width="${T.n(w * 430)}" height="${h}"/>` + (w > .05 ? T.txt(x(c + w / 2), y + 25, n, 'lab so-l', 'text-anchor="middle"') : ''); c += w; });
  z += `<path class="ze" d="M${x(.3)} ${y - 18}V${y + h + 8}"/>` + T.txt(x(.3), y - 23, 'limite 0,30', 'lab zo', 'text-anchor="middle"');
  z += `<path d="M${x(0)} ${y + h + 6}H346" stroke="var(--draw)" stroke-width="1.4"/>`; for (let i = 0; i <= 7; i++) z += `<path class="tn" d="M${x(i / 10)} ${y + h + 6}v5"/>` + T.txt(x(i / 10), y + h + 25, T.fr(i / 10, 1), 'ft', 'text-anchor="middle"');
  z += q.p.length ? T.txt(x(c) + (c > .5 ? 0 : 8), c > .5 ? y - 5 : y + 25, `J maxi ${f2(c)}`, 'lab ' + (c > .3 ? 'ba' : 'fo'), c > .5 ? 'text-anchor="end"' : '') : T.txt(x(0) + 8, y + 25, 'J = 0', 'lab fo');
  z += T.txt(346, 142, 'jeu J en mm', 'ft', 'text-anchor="end" style="fill:var(--mute)"') + (k === 'seul' || k === 'parfait' ? `<rect class="so-f" x="20" y="132" width="13" height="12"/>` + T.txt(38, 142, 'pièces achetées', 'ft') + (k === 'seul' ? `<rect class="so-n" x="136" y="132" width="13" height="12"/>` + T.txt(154, 142, 'nos usinages', 'ft') : '') : '');
  C.met('d-sol', T.svg(360, 152, z, `Jeu maximal ${f2(c)} mm, limite 0,30 mm.`));
  C.met('t-sol', `<p><span class="verdict ${q.v[0]}">${q.v[1]}</span></p><p class="cp" style="margin-top:10px">${q.t}</p>`);
 });
}

/* ---------- mille montages ---------- */
{
 const L = { c: { T: [8.885, .27], B: [10.94, .12] }, d: { T: [8.79, .06], B: [10.905, .04] } };
 let lot = 'c', v = [], id = 0;
 const g = () => { let s = 0; for (let i = 0; i < 6; i++) s += Math.random(); return (s - 3) / Math.SQRT1_2 / 6; }; /* environ gaussien, écart-type 1/6, borné */
 const un = () => { const q = L[lot], t = (m, it) => m + Math.max(-.5, Math.min(.5, g())) * it; return t(26.15, .1) - t(...q.T) - t(5, .1) - t(...q.B) - t(.97, .06); };
 const des = () => {
  const x = j => T.n(24 + j * 440), n = 36, h = Array(n).fill(0); v.forEach(j => { h[Math.max(0, Math.min(n - 1, Math.floor(j / .02)))]++; });
  const M = Math.max(110, ...h), Y = c => T.n(164 - c / M * 122); let s = `<rect x="${x(.19)}" y="34" width="${T.n(x(.52) - x(.19))}" height="130" class="dz"/>` + T.txt(x(.355), 28, 'prévu en statistique', 'ft zo', 'text-anchor="middle"');
  h.forEach((c, i) => { if (c) { const u = i * .02, hs = u < .189 || u >= .52; s += `<rect class="${hs ? 'hk' : 'hb'}" x="${x(u) + .6}" y="${Y(c)}" width="${T.n(.02 * 440 - 1.2)}" height="${T.n(164 - Y(c))}"/>`; } });
  s += `<path d="M${x(0)} 164H346" stroke="var(--draw)" stroke-width="1.4"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path class="tn" d="M${x(i / 10)} 164v5"/>` + T.txt(x(i / 10), 182, T.fr(i / 10, 1), 'ft', 'text-anchor="middle"')).join('');
  s += [[.03, 'pire mini', 'start'], [.68, 'pire maxi', 'end']].map(([j, t, a]) => `<path class="ze ba" d="M${x(j)} 48V164"/>` + T.txt(x(j) + (a === 'start' ? 4 : -4), 58, t, 'ft ba', `text-anchor="${a}"`)).join('') + T.txt(346, 198, 'jeu J en mm', 'ft', 'text-anchor="end" style="fill:var(--mute)"');
  C.met('d-serie', T.svg(360, 204, s, 'Histogramme du jeu J sur les vérins montés, entre le pire cas mini 0,03 et le pire cas maxi 0,68.'));
  const ho = v.filter(j => j < .19 || j > .52).length;
  C.met('t-serie', v.length ? `<b>${v.length === 1000 ? '1 000' : v.length} vérins</b>&nbsp;: jeu de ${f2(Math.min(...v))} à ${f2(Math.max(...v))}&nbsp;mm. ${ho === 0 ? 'Aucun hors de la prévision.' : `${ho} hors de la prévision de 0,19 à 0,52.`}` : 'Rien n’est encore monté.');
 };
 const lance = () => { cancelAnimationFrame(id); v = []; const pas = () => { for (let i = 0; i < (C.RM ? 1000 : 25) && v.length < 1000; i++) v.push(un()); des(); if (v.length < 1000) id = requestAnimationFrame(pas); }; pas(); };
 $('b-monter').addEventListener('click', lance);
 C.choix('b-lots', k => { lot = k; lance(); });
}
}
