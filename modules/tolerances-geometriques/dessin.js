/* dessin.js : le dessin de définition de la vis (vue partielle), les tolérances générales et la relecture.
   Vis : x = 0 sur la face de la collerette, x négatif vers le moteur, comme dans verin.js. Échelle du tracé : 6 unités par mm. */
{
const T = TRAIT, C = COTE, $ = C.$, n = T.n;
const r = T.repere(6, 400, 250), X = r.X, Y = r.Y;
const FL = 'marker-end="url(#ah)"';

/* ---------- le contour de la vis, au trait ---------- */
const PRO = [[-49, 5], [-48, 6], [-30, 6], [-30, 6.5], [-29, 7.5], [-26.25, 7.5], [-26.25, 7.15], [-25.15, 7.15], [-25.15, 7.5], [-2.1, 7.5], [-1.4, 7.25], [0, 7.25], [0, 13], [6, 13], [6, 7.5], [12, 7.5], [12, 7.75], [14.25, 10]];
const contour = () => {
 const haut = PRO.map(([x, y], i) => `${i ? 'L' : 'M'}${X(x)} ${Y(y)}`).join(''), bas = PRO.slice().reverse().map(([x, y]) => `L${X(x)} ${Y(-y)}`).join('');
 const bord = T.casse(r, 31, 10, -10);
 const ar = [[-48, 6], [-30, 6.5], [-29, 7.5], [-26.25, 7.5], [-25.15, 7.5], [-2.1, 7.5], [0, 13], [6, 13], [12, 7.75], [14.25, 10]].map(([x, y]) => `M${X(x)} ${Y(y)}V${Y(-y)}`).join('');
 return `<path d="${haut}L${X(31)} ${Y(10)}${bord}${bas}Z" fill="var(--bg)" stroke="none"/><path class="dd" d="M${X(31)} ${Y(10)}${PRO.slice().reverse().map(([x, y]) => `L${X(x)} ${Y(y)}`).join('')}${PRO.map(([x, y]) => `L${X(x)} ${Y(-y)}`).join('')}H${X(31)}"/><path class="dd" d="${ar}"/><path class="tn" d="M${X(31)} ${Y(10)}${bord}M${X(12)} ${Y(7.75)}H${X(31)}M${X(12)} ${Y(-7.75)}H${X(31)}"/>` + T.axe(r, -52, 33.5);
};
/* une surface concernée par la cotation choisie */
const sf = d => `<path class="sf" d="${d}"/>`, li = (x1, y1, x2, y2) => `M${X(x1)} ${Y(y1)}L${X(x2)} ${Y(y2)}`, mir = (x1, y1, x2, y2) => li(x1, y1, x2, y2) + li(x1, -y1, x2, -y2);
/* cote encadrée (théoriquement exacte) */
const enc = (x1, x2, y, s, a, b) => { const w = s.length * 6 + 8, m = (+x1 + +x2) / 2; return T.coteH(+x1, +x2, y, '', a, b) + `<rect class="box" x="${n(m - w / 2)}" y="${y - 20}" width="${w}" height="16"/>` + T.txt(m, y - 7.6, s, 'ft', 'text-anchor="middle"'); };
const rep = (d, x, y, s, an = 'start') => `<path class="tn" d="${d}" marker-start="url(#ah)"/>` + T.txt(x, y, s, 'ft', `text-anchor="${an}"`);

/* ---------- les dix cotations : tracé, surfaces visées, cadrage au téléphone, explication ---------- */
const env = `<svg class="mi" viewBox="0 0 24 24" role="img" aria-label="E entouré"><use href="#m-E" width="24" height="24"/></svg>`;
const S = [
 { t: 'Ø15 j6, avec l’enveloppe', v: [30, 170, 300], s: mir(-29, 7.5, -26.25, 7.5) + mir(-25.15, 7.5, -2.1, 7.5),
  g: T.coteV(56, +Y(7.5), +Y(-7.5), '', X(-29), X(-29)) + `<g transform="translate(52 250) rotate(-90)">${T.txt(-31, 0, 'Ø15 j6', 'ft')}<circle class="box" cx="15" cy="-4.400" r="6.400"/>${T.txt(15, -.2, 'E', 'ft', 'text-anchor="middle" style="font-size:10.500px"')}</g>`,
  p: 'Une seule portée porte le roulement et la butée.', c: `<a href="#ajustements-roulement">j6</a>, soit 15 (+0,008/−0,003). ${env} oblige la portée à tenir dans un cylindre parfait de Ø15,008&nbsp;: droite et ronde, sinon la bague ne glisse pas.`, m: 'Micromètre au micron, en plusieurs endroits. Bague calibre Ø15,008 pour l’enveloppe.' },
 { t: 'La référence A', v: [30, 200, 300], s: '', a: 1,
  g: T.reference(56, +Y(-7.5), 56, 320, 'A'),
  p: 'Dans le vérin, la vis tourne autour de cette portée. Tout le reste se mesure donc par rapport à elle.', c: 'Pas de valeur. Mais regarde sa place&nbsp;: le triangle est dans le prolongement de la cote Ø15, donc A est l’<b>axe</b> de la portée. Posé sur le contour, il désignerait la surface.', m: 'La vis repose sur deux vés par sa portée Ø15, et on la fait tourner.' },
 { t: 'Cylindricité 0,004', v: [190, 100, 300], s: mir(-29, 7.5, -26.25, 7.5) + mir(-25.15, 7.5, -2.1, 7.5),
  g: (q => q.s + `<path class="tn" d="M300 134V${Y(7.5)}" ${FL}/>`)(T.cadre(290, 116, 's-cyl', '0,004')),
  p: 'La bague intérieure est mince&nbsp;: serrée sur une portée ovale, elle devient ovale, et les billes tapent.', c: 'La moitié de l’IT5, conseil de SKF&nbsp;: 8 ÷ 2 = 4&nbsp;µm. L’enveloppe seule laisserait passer 11&nbsp;µm.', m: 'Sur une machine de circularité, qui relève plusieurs cercles le long de la portée.' },
 { t: 'La face d’appui : battement total 0,008', v: [250, 48, 300], s: mir(0, 7.6, 0, 13),
  g: `<path class="tn" d="M${X(0)} ${+Y(13) - 1.5}V62"/>` + (q => q.s + `<path class="tn" d="M${q.x2} ${q.y}H${X(0)}" ${FL}/>`)(T.cadre(290, 66, 's-runt', '0,008', ['A'])) + T.reference(+X(0), 130, 426, 130, 'B'),
  p: 'Les 3&nbsp;300&nbsp;N passent par cette face. Si elle penche, <a href="#ex-vis">trois billes</a> portent tout.', c: 'IT5 à Ø15, soit 8&nbsp;µm, conseil de SKF pour une face d’appui. La face devient aussi la <b>référence B</b>&nbsp;: c’est d’elle que partent les longueurs.', m: 'Vis tournante sur A, comparateur contre la face, à plusieurs distances de l’axe.' },
 { t: 'La place de la gorge : localisation 0,1', v: [190, 262, 260], s: mir(-26.25, 7.15, -26.25, 7.5) + mir(0, 7.6, 0, 13),
  g: enc(X(-26.25), X(0), 378, '26,25', +Y(-7.5), +Y(-13)) + (q => q.s + `<path class="tn" d="M288 ${q.y}H${X(-26.25)}" ${FL}/>`)(T.cadre(288, 334, 's-pos', '0,1', ['B'])),
  p: 'C’est elle qui donne le jeu J de la vis, calculé dans la <a href="#chaines-palier">chaîne de cotes</a>.', c: 'La chaîne demande de 26,2 à 26,3. La cote encadrée 26,25 est exacte, sans tolérance&nbsp;; la zone de 0,1 la partage en deux&nbsp;: 26,25&nbsp;±&nbsp;0,05. Pourquoi pas 26,2&nbsp;(+0,1/0)&nbsp;? Le flanc et la face sont <b>décalés</b>&nbsp;: aucun instrument ne les pince face à face, donc ce n’est pas une taille.', m: 'Projecteur de profil, ou machine à mesurer.' },
 { t: 'La gorge : 1,1 H13 et Ø14,3 h11', v: [110, 84, 260], s: mir(-26.25, 7.15, -25.15, 7.15),
  g: rep(`M${X(-25.7)} ${Y(7.2)}V100H128`, 130, 96, '1,1 H13 × Ø14,3 h11'),
  p: 'Trop étroite, le circlip n’entre pas. Trop peu profonde, il perd son appui et saute.', c: 'On ne calcule rien, on recopie&nbsp;: DIN 471, circlip 15 × 1. Une gorge d’élément du commerce se prend toujours dans la fiche du fabricant. Celle-ci tient 2,6&nbsp;kN, et le vérin tire avec 1,5&nbsp;kN.', m: 'Cale 1,1 «&nbsp;entre / n’entre pas&nbsp;», micromètre à touches fines pour le fond.' },
 { t: 'Le bout Ø12 h6 : battement 0,02', v: [30, 128, 260], s: mir(-48, 6, -30, 6),
  g: T.coteV(84, +Y(6), +Y(-6), 'Ø12 h6', X(-48), X(-48)) + (q => q.s + `<path class="tn" d="M160 170V${Y(6)}" ${FL}/>`)(T.cadre(112, 152, 's-run', '0,02', ['A'])),
  p: 'L’accouplement du réducteur se monte ici. Un bout excentré le plie à chaque tour.', c: 'h6 et 0,02&nbsp;: la notice de l’accouplement les donne. Ici, ce sont des données de l’exemple. Battement <b>simple</b>, car on contrôle chaque section seule.', m: 'Vis tournante sur A, comparateur sur le Ø12.' },
 { t: 'Ra 0,8 et le dégagement', v: [230, 100, 260], s: mir(-25.15, 7.5, -2.1, 7.5) + mir(0, 7.6, 0, 13),
  g: T.rugo(346, +Y(7.5), 'Ra 0,8', { h: 9, L: 34 }) + T.rugo(+X(0), 163, 'Ra 0,8', { h: 9, rot: -90, L: 34 }) + rep(`M${X(-1)} ${+Y(-7.25) + 1}L376 320H262`, 262, 316, 'DIN 509 – F 0,6 × 0,2'),
  p: 'Une portée IT6 se <a href="#etats-choisir">rectifie</a>. Mais la meule a un angle arrondi&nbsp;: sans dégagement, elle laisse un congé dans le coin, et la butée s’appuie sur ce congé au lieu de la face.', c: 'Ra 0,8, repère SKF pour IT6. Dégagement DIN 509 de forme F&nbsp;: rayon 0,6, profondeur 0,2, creusé dans la portée et dans la face.', m: 'Rugosimètre. Pour le dégagement, un projecteur de profil.' },
 { t: 'Le filetage Tr 20 × 4 – 7e', v: [430, 160, 260], s: mir(14.25, 10, 31, 10),
  g: T.coteV(622, +Y(10), +Y(-10), 'Tr 20 × 4 – 7e', X(31.5), X(31.5)) + rep(`M${X(9)} ${Y(-7.6)}L470 344H512`, 472, 340, '6 × Ø15'),
  p: 'Il pousse le vantail en glissant dans l’écrou en bronze. Il lui faut un jeu pour la graisse.', c: 'Tr&nbsp;: filet trapézoïdal, Ø20, pas de 4. 7e&nbsp;: qualité 7, position e, donc toujours du jeu. Les traits fins marquent le fond du filet&nbsp;: on ne dessine jamais les filets un par un. La gorge 6 × Ø15 laisse sortir l’outil.', m: 'Bagues filetées «&nbsp;entre&nbsp;» et «&nbsp;n’entre pas&nbsp;».' },
 { t: 'Tout le reste, et le cartouche', v: [470, 330, 290], s: '',
  g: rep(`M${X(4)} ${Y(13)}L458 146H490`, 462, 142, 'Ø26') + T.coteH(+X(0), +X(6), 378, '6', null, +Y(-13)) + enc(X(-30), X(0), 410, '30', +Y(-6), null) + enc(X(-49), X(0), 442, '49', +Y(-5), 370) + rep(`M${X(-48.5)} ${+Y(-5.5) + 1}L120 332H196`, 122, 328, '1 × 45° (2 fois)') + '§',
  p: 'Ces surfaces ne touchent rien, ou presque. On les veut au moins cher, mais pas sans limite.', c: 'Ø26 et 6 sont des tailles&nbsp;: ISO 2768-m donne ±0,2 et ±0,1. Les longueurs 30 et 49 sont encadrées&nbsp;: la ligne ISO 22081 du cartouche place ces deux faces dans une zone de 0,3. Détails sur la <a href="#dessin-general">page suivante</a>.', m: 'Pied à coulisse, et contrôle par sondage.' }
];
/* le cartouche et la rugosité générale appartiennent à la dernière cotation */
const cart = () => {
 const x = 478, y = 384, w = 268, m = x + 200, R = [['Matière', 'C45, étiré', 18], ['Principe', 'ISO 8015', 18], ['Arêtes', 'cassées, 0,3', 18], ['Tol. générales', 'ISO 22081', 23], ['et tailles', 'ISO 2768-m', 16]]; let q = y + 23;
 let s = `<rect class="box" x="${x}" y="${y}" width="${w}" height="116" style="stroke-width:1.400"/>` + T.txt(x + 8, y + 16, 'VIS DU VÉRIN, vue partielle', 'ft', 'style="font-weight:600"') + `<path class="tn" d="M${m} ${q}v54"/>`;
 R.forEach(([k, v, h], i) => { s += `<path class="tn" d="M${x} ${q}H${i === 1 || i === 2 ? m : x + w}"/>` + T.txt(x + 8, q + h / 2 + 4.4, k, 'ft', 'style="fill:var(--mute)"') + T.txt(x + 96, q + h / 2 + 4.4, v, 'ft'); if (h === 23) s += T.cadre(x + 158, q + 2.5, 's-ps', '0,3', ['A', 'B']).s; q += h; });
 /* première dièdre : tronc de cône à gauche de sa vue circulaire */
 s += `<g transform="translate(${m + 34} ${y + 42})"><path class="tn" d="M-24 3.500V12.500L-7 15.500V.500Z" style="stroke-width:1.100"/><circle class="tn" cx="14" cy="8" r="7.500" style="stroke-width:1.100"/><circle class="tn" cx="14" cy="8" r="4.500" style="stroke-width:1.100"/><path class="cl" d="M-28 8H-3M3 8H25M14 -3V19"/></g>`;
 return s + T.rugo(500, 372, 'Ra 3,2', { h: 11, L: 38 }) + T.txt(560, 367, '(', 'ft', 'style="font-size:20px"') + T.rugo(576, 372, 'Ra 0,8', { h: 11, L: 38 }) + T.txt(633, 367, ')', 'ft', 'style="font-size:20px"');
};
S[9].g = S[9].g.replace('§', cart());

/* ---------- montage et choix ---------- */
{
 const W = 760, H = 480, y0 = 32; /* la feuille commence à y0 */
 const s = `<rect class="box" x="1" y="${y0 + 1}" width="${W - 2}" height="${H - 2}" style="stroke-width:.7"/><rect class="box" x="10" y="${y0 + 10}" width="${W - 20}" height="${H - 20}" style="stroke-width:1.500"/>` + contour()
  + S.map((q, i) => `<g class="sfs" data-s="${i}"><path class="sf" d="${q.s}"/>${q.a ? `<path d="M${X(-31)} 250H${X(1.5)}" fill="none" stroke="var(--fn)" stroke-width="2.600" stroke-dasharray="12 4 3 4"/>` : ''}</g>`).join('')
  + S.map((q, i) => `<g class="sp" data-s="${i}">${q.g}</g>`).join('');
 C.met('d-def', `<svg class="sc dv" viewBox="0 ${y0} ${W} ${H}" role="img" aria-label="Dessin de définition de la vis, vue partielle côté palier, avec toutes ses cotes. Les dix boutons détaillent chaque cotation.">${s}</svg>`);
 const sv = $('d-def').firstChild, tout = [0, y0, W, H]; let vb = tout.slice(), id = 0;
 const vers = but => { cancelAnimationFrame(id); const de = vb.slice(), t0 = performance.now(), D = C.RM ? 1 : 420; const p = t => { const u = Math.max(0, Math.min(1, (t - t0) / D)), e = 1 - (1 - u) ** 3; vb = de.map((v, i) => v + (but[i] - v) * e); sv.setAttribute('viewBox', vb.map(n).join(' ')); if (u < 1) id = requestAnimationFrame(p); }; id = requestAnimationFrame(p); };
 let act = -1;
 const cadrer = () => { const petit = sv.clientWidth && sv.clientWidth < 560; if (act < 0 || !petit) return vers(tout); const [x, y, w] = S[act].v, h = w * H / W; vers([Math.max(0, Math.min(W - w, x)), Math.max(y0, Math.min(y0 + H - h, y)), w, h]); };
 const puces = $('b-def'); puces.innerHTML = `<button type="button" class="btn pt2" data-i="-1">Tout</button>` + S.map((q, i) => `<button type="button" class="btn pt2" data-i="${i}" aria-label="${i + 1}. ${q.t.replace(/<[^>]+>/g, '')}">${i + 1}</button>`).join('');
 const aller = i => {
  act = i; sv.classList.toggle('sel', i >= 0);
  sv.querySelectorAll('.sp,.sfs').forEach(g => g.classList.toggle('on', +g.dataset.s === i));
  puces.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
  $('t-def').innerHTML = i < 0 ? `<p>Dix cotations, et aucune n’est là par habitude. Touche un numéro, un titre ou le dessin.</p><ol class="ld">${S.map((q, k) => `<li><button type="button" data-i="${k}">${q.t}</button></li>`).join('')}</ol>`
   : `<h3>${i + 1}. ${S[i].t}</h3><dl><dt>Pourquoi</dt><dd>${S[i].p}</dd><dt>${i === 1 ? 'Comment la lire' : 'D’où vient la valeur'}</dt><dd>${S[i].c}</dd><dt>Contrôle</dt><dd>${S[i].m}</dd></dl>`;
  cadrer();
 };
 puces.addEventListener('click', e => { const b = e.target.closest('button'); if (b) aller(+b.dataset.i); });
 $('t-def').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { aller(+b.dataset.i); puces.querySelector(`[data-i="${b.dataset.i}"]`).focus({ preventScroll: true }); } });
 sv.addEventListener('click', e => { const g = e.target.closest('.sp'); aller(g && +g.dataset.s !== act ? +g.dataset.s : -1); });
 addEventListener('resize', cadrer); aller(-1);
}

/* ---------- les tolérances générales d'une taille, ISO 2768:2026 ---------- */
{
 const B = [3, 6, 30, 120, 400, 1000, 2000], K = { f: ['fine', [.05, .05, .1, .15, .2, .3, .5]], m: ['moyenne', [.1, .1, .2, .3, .5, .8, 1.2]], c: ['grossière', [.2, .3, .5, .8, 1.2, 2, 3]], v: ['très grossière', [null, .5, 1, 1.5, 2.5, 4, 6]] };
 const V = [1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 26, 30, 35, 40, 50, 60, 80, 100, 120, 150, 200, 250, 300, 400, 500, 650, 800, 1000, 1500, 2000], d = v => String(v).replace('.', ',').replace(/(\d)(\d{3})$/, '$1&nbsp;$2');
 let cl = 'm'; const sl = $('g-gen');
 const des = () => {
  const N = V[+sl.value], i = B.findIndex(b => N <= b), mx = K.v[1][i] || K.c[1][i], k = 84 / mx, x = v => n(222 + v * k); $('o-gen').textContent = d(N).replace('&nbsp;', ' ') + ' mm';
  let s = `<path class="cl" d="M222 26V196"/>` + T.txt(222, 18, `${d(N)} exactement`, 'ft', 'text-anchor="middle"');
  Object.keys(K).forEach((q, j) => { const e = K[q][1][i], y = 36 + j * 41, on = q === cl; s += T.txt(12, y + 14, q, 'lab', `style="font-weight:600${on ? ';fill:var(--zone)' : ''}"`) + T.txt(28, y + 14, K[q][0], 'lab', on ? 'style="fill:var(--zone)"' : ''); s += e == null ? T.txt(222, y + 14, 'pas de valeur', 'ft', 'text-anchor="middle"') : `<rect x="${x(-e)}" y="${y}" width="${n(2 * e * k)}" height="20" class="${on ? 'z-al' : 'z-ar'}" ${on ? '' : 'opacity=".45"'}/><path d="M222 ${y}V${y + 20}" stroke="var(--draw)"/>` + T.txt(316, y + 14, '±' + d(e), 'lab', on ? 'style="fill:var(--zone);font-weight:600"' : ''); });
  C.met('d-gen', T.svg(360, 200, s, `Tolérances générales pour une taille de ${d(N)} mm dans les quatre classes.`));
  const e = K[cl][1][i], f = v => String(Math.round(v * 100) / 100).replace('.', ',');
  C.met('t-gen', e == null ? 'La classe v ne donne rien sous 3&nbsp;mm.' : `<b>${d(N)}</b> sans tolérance, classe ${cl}&nbsp;: de <b>${f(N - e)}</b> à <b>${f(N + e)}&nbsp;mm</b>.`);
 };
 sl.max = V.length - 1; sl.value = V.indexOf(26); sl.addEventListener('input', des);
 C.choix('b-gen', k => { cl = k; des(); }, 'm');
 C.met('d-gentab', `<table class="tbl mini"><thead><tr><th>Taille en mm</th>${Object.keys(K).map(q => `<th>${q}</th>`).join('')}</tr></thead><tbody>${B.map((b, i) => `<tr><td>${i ? `plus de ${d(B[i - 1])} à ${d(b)}` : '0,5 à 3'}</td>${Object.keys(K).map(q => `<td>${K[q][1][i] == null ? '–' : '±' + d(K[q][1][i])}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
}

/* ---------- qui règle quelle surface de la vis ---------- */
{
 const Z = {
  une: { t: 'Cotées une par une', p: 'La portée, la face d’appui, la gorge, le bout Ø12 et le filetage ont une fonction. Chacun porte sa tolérance, écrite à côté de lui.',
   s: mir(-48, 6, -30, 6) + mir(-29, 7.5, -26.25, 7.5) + mir(-26.25, 7.15, -25.15, 7.15) + mir(-26.25, 7.15, -26.25, 7.5) + mir(-25.15, 7.5, -2.1, 7.5) + mir(0, 7.6, 0, 13) + mir(14.25, 10, 31, 10), g: T.txt(+X(-39), 196, 'Ø12 h6', 'lab zo', 'text-anchor="middle"') + T.txt(+X(-11), 187, 'Ø15 j6', 'lab zo', 'text-anchor="middle"') + T.txt(+X(23), 172, 'Tr 20 × 4', 'lab zo', 'text-anchor="middle"') + T.txt(+X(-1), 164, 'référence B', 'lab zo', 'text-anchor="end"') + T.txt(+X(-25.7), 187, 'gorge', 'lab zo', 'text-anchor="middle"') + `<g class="sp on">${enc(X(-26.25), X(0), 374, '26,25', +Y(-7.5), +Y(-13))}${T.cadre(288, 326, 's-pos', '0,1', ['B']).s}<path class="tn" d="M288 335H${X(-26.25)}" ${FL}/></g>` },
  taille: { t: 'Tailles sans tolérance', p: 'Un diamètre, une épaisseur, une largeur de gorge&nbsp;: deux surfaces se font face, un pied à coulisse les pince. La ligne ISO 2768-m du cartouche s’en charge. Ø26&nbsp;±0,2, Ø15&nbsp;±0,2, 6&nbsp;±0,1.',
   s: mir(0, 13, 6, 13) + mir(6, 7.6, 6, 13) + mir(6, 7.5, 12, 7.5), g: T.coteV(476, +Y(13), +Y(-13), 'Ø26', X(6), X(6), { cl: 'zo', tc: 'zo' }) + T.coteH(+X(0), +X(6), 362, '6', +Y(-13), +Y(-13), { cl: 'zo', tc: 'zo' }) },
  dist: { t: 'Distances', p: 'Le bout et l’épaulement regardent du même côté que la face B. Rien à pincer&nbsp;: 30 et 49 sont des distances. Depuis l’édition 2026, ISO 2768 ne les couvre plus. La ligne ISO 22081 prend le relais&nbsp;: chaque face doit tenir entre deux plans écartés de 0,3, placés à la cote exacte. Les chanfreins suivent la même règle. La zone est très élargie sur le dessin.',
   s: '', g: [[-49, 5], [-30, 7]].map(([x, h]) => `<rect x="${+X(x) - 7}" y="${Y(h + 1.5)}" width="14" height="${n((2 * h + 3) * 6)}" fill="var(--zf)" stroke="var(--zone)" stroke-width="1.300"/>`).join('') + enc(X(-30), X(0), 360, '30', 306, +Y(-13)) + enc(X(-49), X(0), 392, '49', 296, 346) + T.txt(+X(-49), 206, 'zone 0,3', 'lab zo', 'text-anchor="middle"') + T.reference(+X(0), 372, 422, 372, 'B').replace('<path class="tri"', '<path class="tn" d="M400 346V396"/><path class="tri"') }
 };
 C.choix('b-qui', k => { const q = Z[k]; C.met('d-qui', `<svg class="sc" style="max-width:none" viewBox="76 150 520 252" role="img" aria-label="La vis, avec les surfaces concernées : ${q.t}.">${contour()}<path class="face-ok" fill="none" d="${q.s}"/>${q.g}</svg>`); C.met('t-qui', `<h4>${q.t}</h4><p>${q.p}</p>`); }, 'une');
}

const port = q => `<path class="tn" d="M${q.X(-10)} ${q.Y(-7.5)}L${q.X(-14)} 122H${q.X(-38)}" marker-start="url(#ah)"/>` + T.txt(+q.X(-38), 118, 'Ø15 j6', 'ft') + `<circle class="box" cx="${+q.X(-38) + 44}" cy="113.500" r="6"/>` + T.txt(+q.X(-38) + 44, 117.3, 'E', 'ft', 'text-anchor="middle" style="font-size:10px"');
/* ---------- quatre défauts d'un plan : à gauche le faux, à droite le juste ---------- */
{
 const bout = (x0, o) => { /* le bout de la vis, simplifié : 2,4 unités par mm */
  const q = T.repere(2.4, x0 + 124, 78), P = [[-49, 0], [-49, 6], [-30, 6], [-30, 7.5], [0, 7.5], [0, 13], [6, 13]], h = P.map(([x, y], i) => `${i ? 'L' : 'M'}${q.X(x)} ${q.Y(y)}`).join(''), b = P.slice().reverse().map(([x, y]) => `L${q.X(x)} ${q.Y(-y)}`).join('');
  return `<path d="${h}${b}Z" fill="var(--bg)" class="dd" style="stroke-width:1.600"/><path class="dd" style="stroke-width:1.400" d="M${q.X(-30)} ${q.Y(7.5)}V${q.Y(-7.5)}M${q.X(0)} ${q.Y(13)}V${q.Y(-13)}"/><path class="cl" d="M${q.X(-52)} 78H${q.X(8)}"/>` + o(q);
 };
 const non = x => `<g transform="translate(${x} 14)"><circle r="8.500" fill="var(--badf)"/><path d="M-3.500-3.500L3.500 3.500M3.500-3.500L-3.500 3.500" stroke="var(--bad)" stroke-width="2" stroke-linecap="round"/></g>`, oui = x => `<g transform="translate(${x} 14)"><circle r="8.500" fill="var(--zf)"/><path d="M-4 .5L-1 3.500L4-3" stroke="var(--zone)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
 const paire = (H, lab, a, b, t, p) => `<figure><svg viewBox="0 0 336 ${H}" role="img" aria-label="${lab}">${non(14)}${oui(200)}${bout(8, a)}${bout(188, b)}</svg><figcaption><b>${t}</b>${p}</figcaption></figure>`;
 const L = (q, x1, x2, y, s, a, b, c) => T.coteH(+q.X(x1), +q.X(x2), y, s, a, b, c ? { cl: c, tc: c } : {});
 C.met('d-fautes', [
  paire(156, 'À gauche, trois longueurs 19, 30 et 49. À droite, seulement 30 et 49.',
   q => L(q, -49, -30, 122, '19 ±0,2', +q.Y(-6), +q.Y(-7.5), 'ba') + L(q, -30, 0, 122, '30 ±0,2', null, +q.Y(-13)) + L(q, -49, 0, 146, '49 ±0,3', 122, 122),
   q => L(q, -30, 0, 122, '30 ±0,2', +q.Y(-7.5), +q.Y(-13)) + L(q, -49, 0, 146, '49 ±0,3', +q.Y(-6), 122),
   'Une cote de trop', '19 et 30 mis bout à bout donnent 49 à ±0,4, mais le plan écrit 49 à ±0,3. Il se contredit. On garde les cotes qui partent de la face d’appui.'),
  paire(156, 'À gauche, le triangle A est posé sur le contour. À droite, il est dans le prolongement de la cote Ø15.',
   q => T.reference(+q.X(-15), +q.Y(7.5), +q.X(-15), 34, 'A') + `<path class="face-ko" d="M${q.X(-29)} ${q.Y(7.5)}H${q.X(-1)}"/>`,
   q => { const x = +q.X(-15); return `<path class="tn" d="M${x} ${q.Y(7.5)}V${q.Y(-7.5)}" marker-start="url(#ah)" marker-end="url(#ah)"/>` + `<text class="ft" transform="translate(${x - 4} 78) rotate(-90)" text-anchor="middle" style="paint-order:stroke;stroke:var(--bg);stroke-width:4px">Ø15</text>` + T.reference(x, +q.Y(-7.5), x, 122, 'A') + `<path d="M${q.X(-31)} 78H${q.X(1)}" stroke="var(--zone)" stroke-width="2.200" stroke-dasharray="9 3 3 3"/>`; },
   'Une référence mal posée', 'Sur le contour, A désigne la surface. Dans le prolongement de la cote, A est l’axe, et la vis tourne bien autour d’un axe.'),
  paire(126, 'À gauche, la collerette est cotée Ø26 h6 avec Ra 0,8. À droite, Ø26 tout court.',
   q => `<path class="tn ba" d="M${q.X(3)} ${q.Y(13)}L${q.X(-4)} 28H${q.X(-26)}" marker-start="url(#ah)"/>` + T.txt(+q.X(-26), 24, 'Ø26 h6', 'ft ba') + T.rugo(+q.X(4), +q.Y(13), 'Ra 0,8', { h: 8, L: 28, cl: 'ko' }),
   q => `<path class="tn" d="M${q.X(3)} ${q.Y(13)}L${q.X(-4)} 28H${q.X(-18)}" marker-start="url(#ah)"/>` + T.txt(+q.X(-18), 24, 'Ø26', 'ft'),
   'De la précision pour rien', 'h6 et Ra 0,8 obligent à rectifier. Or ce contour ne touche aucune pièce&nbsp;: la tolérance générale suffit.'),
  paire(126, 'À gauche, une cylindricité de 0,05 sur la portée Ø15 j6 avec enveloppe. À droite, 0,004.',
   q => (c => c.s + `<path class="tn" d="M${q.X(-22)} 36V${q.Y(7.5)}" marker-end="url(#ah)"/>`)(T.cadre(+q.X(-26), 18, 's-cyl', '0,05', [], { cl: 'ko' })) + port(q),
   q => (c => c.s + `<path class="tn" d="M${q.X(-22)} 36V${q.Y(7.5)}" marker-end="url(#ah)"/>`)(T.cadre(+q.X(-26), 18, 's-cyl', '0,004')) + port(q),
   'Un cadre qui n’ajoute rien', 'Avec l’enveloppe, la portée j6 ne peut déjà pas s’écarter d’un cylindre de plus de 11&nbsp;µm. À 0,05, le cadre ne limite rien&nbsp;: on le resserre, ou on l’enlève.')
 ].join(''));
}
}
