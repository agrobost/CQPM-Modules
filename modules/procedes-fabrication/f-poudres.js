/* f-poudres.js — partir d’une poudre de métal ou de céramique, la tasser, puis la souder par la chaleur sans la fondre. */
{ const { C, n, R, O, E, D, L, G, NT, op, Hx, DC, RC, rd, U, u, mix, cyc, va, rnd, PI, pol, V, W, T, Z, Zv, H, X, Q, cop, dents, fla, onde, te, froid, vis, boulon, sol, clip, louche } = window.K;
const P = o => window.PROCEDES.push(Object.assign({ f: 'poudres' }, o));
/* deux à sept grains vus au microscope : k = 0 posés, 1 soudés ; des ponts se forment entre eux */
const grains = (cx, cy, r, k, col = 'p') => { const p = [[0, 0]]; for (let i = 0; i < 6; i++) p.push(pol(0, 0, r * mix(2.02, 1.72, k), i * 60 + 12)); for (let i = 0; i < 12; i++) p.push(pol(0, 0, r * mix(2.02, 1.72, k) * (i % 2 ? 2 : 1.732), i * 30 + 12)); let l = ''; for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) { const d = Math.hypot(p[i][0] - p[j][0], p[i][1] - p[j][1]); if (d < r * 2.2 && k > .02) l += `<path d="M${n(p[i][0])} ${n(p[i][1])}L${n(p[j][0])} ${n(p[j][1])}" stroke="${window.K.co(col)}" stroke-width="${n(r * 1.5 * k)}"/>`; } return G(`translate(${cx} ${cy})`, p.map(([x, y]) => O(x, y, r, col, `stroke="${C.n}" stroke-width="${n(2.4 * (1 - k * .9))}"`)).join(''), l); };

P({ id: 'frittage', n: 'Frittage', a: 'métallurgie des poudres, sintering', k: 1,
 q: 'On presse une poudre dans un moule, puis on la chauffe sans la fondre : les grains se soudent entre eux.',
 d: 14, v: .84,
 s: [[0, 'Une trémie remplit la matrice avec une dose exacte de poudre métallique.'], [.12, 'Deux poinçons écrasent la poudre, un par le haut et un par le bas. Les grains s’accrochent.'], [.34, 'Le poinçon du bas éjecte la pièce. Elle a déjà sa forme, mais elle se casse comme une craie.'], [.48, 'Elle traverse un four, sous la température de fusion.'], [.56, 'Dans la loupe : aux points de contact, des ponts de métal grandissent. Les vides se referment en partie.'], [.92, 'La pièce est solide. On garde parfois les petits vides pour y mettre de l’huile.']],
 ex: 'Coussinets autolubrifiants en bronze, pignons de perceuses, poulies crantées, plaquettes en carbure, filtres, aimants',
 m: 'ac ix cu du ce ti', fo: 'rev pla mas', qt: 'g', px: 3, ou: 2,
 c: [['Poudre', 'Grains de moins de 180 µm', 'wk:Powder_metallurgy'], ['Température du four', 'Sous le point de fusion du métal principal', 'wk:Powder_metallurgy']],
 oui: ['Pièce finie sans copeau, très répétable', 'Mélanges impossibles à fondre ensemble : carbure et cobalt, bronze et graphite', 'Porosité utile : la bague garde son huile'],
 non: ['Outillage de presse cher : grandes séries', 'Moins résistant qu’un acier plein', 'Pas de trou en travers ni de contre-dépouille'],
 be: ['Dessine une forme qui sort de la matrice vers le haut : parois parallèles à la course, sans dépouille nécessaire.', 'Évite les parois minces et les angles vifs : la poudre les remplit mal.', 'Un trou perpendiculaire, une gorge ou un filet se font après, en reprise.', 'Une bague frittée s’achète toute faite : regarde d’abord le catalogue.'],
 cf: [['sls', 'En impression 3D, un laser fritte la poudre couche par couche, sans presse ni moule.'], ['mim', 'Pour des formes compliquées, on injecte la poudre avec un liant.'], ['cic', 'Sous très haute pression, on supprime presque tous les vides.']],
 li: [['frottement/index.html', 'Bagues et frottement'], ['ressorts/index.html', 'Le jeu et les paliers']], src: 'wk:Powder_metallurgy',
 dessin(t, s) {
  if (t < .47) { const re = U(t, .02, .11), k = u(t, .14, .3), ej = u(t, .35, .45), yb = 236, h = mix(96, 48, k), yt = yb - 96 - 0, bas = mix(yb, yb - 14, k), top = bas - h, yo = re < 1 ? -40 : 0, x1 = 170, x2 = 310, my = 140, up = ej > 0 ? mix(top, 20, u(t, .33, .38)) : k > 0 ? top : mix(60, 128, u(t, .11, .14)), eb = mix(bas, my, ej), tx = t < .11 ? 240 : mix(240, 90, u(t, .11, .14));
   return sol() + DC(`M96 ${my}H${x1}V262H96Z`, 'o') + DC(`M${x2} ${my}H384V262H${x2}Z`, 'o') + R(x1, my, x2 - x1, 122, 'f', 0, NT) + R(x1, ej > 0 ? eb : bas, x2 - x1, 200, 'oh') + (ej > 0 ? '' : clip(rd(x1, top, x2 - x1, h), t < .14 ? D(rd(x1, yb - 96 * re, x2 - x1, 96 * re), 'q', NT) : D(rd(x1, top, x2 - x1, h), 'q', NT) + D(rd(x1, top, x2 - x1, h), 'p', `stroke="none" opacity="${n(k * .55)}"`)))
    + (ej > 0 ? R(x1, eb - h, x2 - x1, h, 'q', 2) + D(rd(x1, eb - h, x2 - x1, h), 'p', `stroke="${C.n}" stroke-width="1.4" opacity=".6"`) : '') + R(224, my, 32, 200, 'ol') + (t > .11 ? D(`M${x1} ${n(up - 90)}H${x2}V${n(up)}H256V${n(up - 26)}H224V${n(up)}H${x1}Z`, 'oh') + R(156, up - 150, 168, 60, 'b', 3) : '')
    + (t < .15 ? G(`translate(${n(tx - 240)} 0)`, D('M176 40H304L282 110V138H198V110Z', 'b'), D('M186 48H294L274 112V138H206V112Z', 'q', NT)) : '') + (k > 0 && k < 1 ? V(410, 50, 410, 104) + V(240, 296, 240, 270) : ej > 0 ? V(410, 230, 410, 180) : '')
    + (t < .12 ? T(84, 40, 'poudre', 200, 66) + T(424, 196, 'matrice', 372, 196) : t < .34 ? T(84, 60, 'poinçon', 178, Math.max(20, up - 60)) + T(424, 196, 'poudre tassée', 300, 196) : T(84, 90, 'pièce crue, fragile', 176, eb - h / 2)); }
  const k = U(t, .5, .92), x = mix(-20, 330, U(t, .48, .98)), f = u(t, .56, .9), ch = Math.sin(Math.min(1, Math.max(0, (x - 40) / 200)) * PI);
  return sol() + R(10, 236, 330, 14, 'b', 3) + Array.from({ length: 9 }, (_, i) => O(26 + i * 37, 228, 9, 'o') + G(`translate(${26 + i * 37} 228) rotate(${n(s * 90)})`, L('M-6 0H6', 'od', 2))).join('') + D('M54 218V142Q54 124 72 124H262Q280 124 280 142V218H262V142H72V218Z', 'b') + D('M72 218V142H262V218Z', '#5a2a14', 'stroke="none" opacity=".8"') + [92, 122, 152, 182, 212, 242].map(q => O(q, 152, 6, 'h') + H(q, 152, 20, .4)).join('')
   + [0, 1, 2, 3].map(i => { const xx = x - i * 76, q = Math.max(0, Math.min(1, (xx - 50) / 60)), c = Math.max(0, Math.min(1, (xx - 250) / 60)); return xx > -30 && xx < 330 ? R(xx - 24, 186, 48, 32, te(te('pd', 'h', q), 'p', c), 3) + R(xx - 6, 186, 12, 32, 'f', 0, 'opacity=".5"') : ''; }).join('')
   + `<circle cx="382" cy="100" r="82" fill="${C.f}"/>` + clip('M302 100a80 80 0 1 0 160 0a80 80 0 1 0 -160 0Z', grains(382, 100, 23, f * .8, te('h', 'p', U(t, .9, .98)))) + `<circle cx="382" cy="100" r="82" fill="none" stroke="#fff" stroke-width="2.6"/>` + (x > 20 && x < 330 ? L(`M${n(x + 20)} 190L318 152`, 'm', 1.6, 'stroke-dasharray="5 5" opacity=".7"') : '')
   + T(168, 112, 'four') + T(382, 208, f < .5 ? 'grains qui se touchent' : t < .9 ? 'des ponts se forment' : 'il reste des vides') + V(90, 270, 150, 270);
 } });

P({ id: 'mim', n: 'Injection de poudre', a: 'MIM, metal injection moulding',
 q: 'On mélange une poudre très fine à du plastique, on l’injecte comme un plastique, puis on retire le plastique et on fritte.',
 d: 10, v: .62,
 s: [[0, 'Deux tiers de poudre de métal, un tiers de liant : on obtient des granulés à injecter.'], [.14, 'La presse injecte la pièce « verte », plus grande que la pièce finale.'], [.4, 'Un bain ou un four doux enlève le liant : il ne reste que la poudre, très fragile.'], [.62, 'Le frittage resserre les grains : la pièce rétrécit d’un cinquième environ, sans se déformer.'], [.9, 'On obtient une petite pièce en acier, dense et très détaillée.']],
 ex: 'Charnières de lunettes, pièces de téléphones et de montres, outils de chirurgie, gâchettes',
 m: 'ac ix ti ce du', fo: 'int mas', qt: 'g', px: 3, ra: [.8, 1.1], ou: 3,
 c: [['Masse', '0,5 à 150 g', 'mim'], ['Paroi', '0,4 à 6,3 mm', 'mim'], ['Précision', '±0,08 à ±0,13 mm sur une petite cote, ±0,5 % au-delà de 25 mm', 'mim'], ['Retrait', 'Environ 18 %', 'wk:Metal_injection_molding']],
 oui: ['Formes de l’injection plastique, mais en acier', 'Densité de 95 à 99 %'], non: ['Petites pièces seulement', 'Moule, déliantage et four : grandes séries'],
 be: ['Applique les règles de l’injection : parois régulières, congés, dépouille.', 'Prévois une face plate pour poser la pièce pendant le frittage.'],
 cf: [['frittage', 'La presse à poudre est moins chère, mais limitée à des formes simples.'], ['cire-perdue', 'La cire perdue va jusqu’à de bien plus grandes pièces.']], src: 'mim wk:Metal_injection_molding wk:Powder_metallurgy',
 dessin(t, s) {
  const i = U(t, .16, .32), de = U(t, .42, .6), fr = u(t, .64, .88), pc = 'M-62 40V-20Q-62 -46 -36 -46H-10V-22H14V-46H40Q62 -46 62 -20V40H34V8H-34V40Z', e = 1 - .18 * fr, et = t < .4 ? 0 : t < .62 ? 1 : 2, cx = [96, 240, 384][et], cx0 = t < .4 ? 96 : t < .62 ? mix(96, 240, u(t, .36, .42)) : mix(240, 384, u(t, .58, .64));
  const fond = de < 1 ? op(1 - de * .95, D(pc, 'a')) : '', gr = k => clip(pc, Array.from({ length: 11 * 9 }, (_, j) => { const x = -64 + (j % 11) * 12.6 + (Math.floor(j / 11) % 2) * 6.3, y = -46 + Math.floor(j / 11) * 11; return O(x, y, mix(5, 7.6, k), k > 0 ? te(te('p', 'h', Math.min(1, fr * 3)), 'p', U(t, .86, .94)) : 'p', `stroke="${C.n}" stroke-width="${n(1 - k * .8)}"`); }).join(''));
  return sol() + (t < .4 ? DC('M24 96H168V236H24Z', 'o') + G('translate(96 168)', D(pc, 'f')) + D('M168 158L186 148H290V188H186L168 178Z', 'o') + Q(192, 154, 92, 28, 40, 'p', 3) + clip(rd(168, 150, 122, 36), D(rd(168, 150, 122, 36), 'a', 'stroke="none" opacity=".45"')) + D('M236 108H284L272 148H248Z', 'b') + (i > 0 && i < 1 ? V(330, 168, 298, 168) : '') : '')
   + (t > .4 && t < .62 ? D('M150 90H330V250H150Z', 'ed', 'stroke="none" opacity=".35"') + L('M146 84V254H334V84', 'o', 5) : '') + (t >= .6 ? D('M292 82H476V250H292Z', '#5a2a14', 'opacity=".8"') + L('M290 80H478V252H290Z', 'b', 8) + [320, 352, 384, 416, 448].map(x => O(x, 96, 6, 'h') + H(x, 96, 20, .4)).join('') + G('translate(384 178)', L(pc, 'm', 1.6, 'stroke-dasharray="5 5" opacity=".8"')) : '')
   + (t > .15 ? G(`translate(${n(cx0)} ${n(168 + (t > .6 ? 10 : 0))}) scale(${n(e)})`, t < .34 ? clip(pc, G(`translate(${n((1 - i) * 130)} 0)`, D(pc, 'a'), gr(0))) : fond + gr(fr) + L(pc, C.n, 1.6)) : '') + (de > 0 && de < 1 ? Array.from({ length: 14 }, (_, j) => { const q = cyc(s * .7 + j / 14, 1), a = j * 77; return op(1 - q, O(240 + Math.cos(a) * (40 + q * 46), 168 + Math.sin(a) * (30 + q * 40), 3, 'a')); }).join('') : '') + (fr > 0 && fr < 1 ? V(296, 178, 316, 178, 'm', 3) + V(472, 178, 452, 178, 'm', 3) + V(384, 250, 384, 232, 'm', 3) : '')
   + (t < .4 ? T(96, 70, 'pièce verte') + T(330, 100, 'poudre et liant', 262, 124) : t < .62 ? T(240, 66, 'le liant s’en va') : T(384, 58, 'elle rétrécit'));
 } });

P({ id: 'cic', n: 'Compaction isostatique à chaud', a: 'CIC, HIP',
 q: 'Un gaz très chaud et très comprimé appuie de tous les côtés : les derniers vides se referment.',
 d: 8, v: .55,
 s: [[0, 'On enferme la pièce, ou de la poudre dans une boîte étanche, dans une enceinte.'], [.14, 'On chauffe et on injecte de l’argon sous une pression énorme.'], [.35, 'Le gaz pousse partout de la même façon. Les pores s’écrasent et leurs parois se soudent.'], [.88, 'La matière est presque sans défaut, et résiste bien mieux à la fatigue.']],
 ex: 'Aubes de turbines, implants, pièces critiques coulées ou imprimées en métal',
 m: 'ac ix ti al du ce', fo: 'mas int', qt: 'upm', px: 1, ou: 1,
 c: [['Pression', 'Environ 100 MPa, soit 1 000 bar', 'wk:Hot_isostatic_pressing'], ['Température', '482 °C pour l’aluminium à 1 320 °C pour les superalliages', 'wk:Hot_isostatic_pressing']],
 oui: ['Répare l’intérieur d’une pièce de fonderie ou imprimée', 'Forme conservée, juste un peu plus petite'], non: ['Très cher, cycle de plusieurs heures', 'Ne ferme pas un défaut ouvert en surface'],
 be: ['À demander sur une pièce de sécurité soumise à la fatigue, pas sur un support.'],
 cf: [['frittage', 'Le frittage ordinaire laisse des vides, sans pression.'], ['fusion-laser', 'Souvent suivie d’une CIC pour les pièces d’avion.']], src: 'wk:Hot_isostatic_pressing',
 dessin(t, s) {
  const k = u(t, .3, .86), ch = u(t, .14, .3) * (1 - u(t, .88, .97)), e = mix(1, .92, k);
  return sol() + D('M110 34Q110 16 130 16H350Q370 16 370 34V262H110Z', 'o') + D('M146 60Q146 48 160 48H320Q334 48 334 60V240H146Z', 'f') + R(110, 24, 260, 20, 'od', 4) + D('M146 60Q146 48 160 48H320Q334 48 334 60V240H146Z', 'h', `stroke="none" opacity="${n(ch * .28)}"`) + [70, 104, 138, 172, 206].map(y => O(157, y, 5, ch > .1 ? 'h' : 'od') + O(323, y, 5, ch > .1 ? 'h' : 'od')).join('') + R(196, 214, 88, 26, 'b', 2)
   + G(`translate(240 154) scale(${n(e)})`, D('M-46 60V20L-30 -10V-40Q-30 -58 0 -58T30 -40V-10L46 20V60Z', te('p', 'h', ch * .85)), Array.from({ length: 15 }, (_, i) => { const x = (rnd(i) - .5) * 60, y = -44 + rnd(i + 20) * 96; return Math.abs(x) < 30 - (y < 10 ? 6 : -8) ? E(x, y, (3 + rnd(i + 4) * 4) * (1 - k), (2.4 + rnd(i + 8) * 3) * (1 - k), 'f') : ''; }).join(''))
   + Array.from({ length: 26 }, (_, i) => { const q = cyc(s * (.25 + rnd(i) * .3) + rnd(i), 1); return op(ch, O(172 + rnd(i + 3) * 136, 64 + q * 160, 2, 'e', NT)); }).join('') + (ch > .3 ? [[180, 154, 194, 154], [300, 154, 286, 154], [204, 84, 216, 100], [276, 84, 264, 100], [240, 66, 240, 86], [176, 196, 192, 192], [304, 196, 288, 192]].map(([a, b, c, d]) => V(a, b, c, d, 'e', 2.8)).join('') : '')
   + T(424, 60, 'enceinte', 362, 80) + T(56, 100, 'gaz argon', 176, 112) + T(424, 180, k > .8 ? 'plus de vides' : 'vides', 262, 170) + T(56, 214, 'résistances', 153, 208);
 } });

P({ id: 'frittage-flash', n: 'Frittage flash', a: 'SPS, spark plasma sintering',
 q: 'Un courant électrique très fort traverse la poudre pressée : elle fritte en quelques minutes.',
 d: 7, v: .55,
 s: [[0, 'La poudre est placée dans un moule en graphite, entre deux pistons.'], [.16, 'On presse, et on fait passer des impulsions de courant.'], [.35, 'La chaleur naît directement dans la matière : la montée est très rapide.'], [.88, 'Les grains n’ont pas eu le temps de grossir : la matière est dense et très résistante.']],
 ex: 'Céramiques techniques, cibles, outils de coupe, matériaux de recherche',
 m: 'ce du ti ac', fo: 'mas', qt: 'up', px: 2, ou: 1,
 oui: ['Très rapide', 'Marie des matières difficiles à fritter'], non: ['Petites pièces simples, machines rares'],
 be: ['Un procédé de laboratoire et de pièces spéciales : à connaître, rarement à prescrire.'],
 cf: [['frittage', 'Le frittage ordinaire chauffe dans un four, pendant des heures.']], src: 'wk:Spark_plasma_sintering',
 dessin(t, s) {
  const k = u(t, .18, .84), h = mix(84, 52, k), act = t > .16 && t < .88, pul = act ? Math.max(0, Math.sin(s * 12)) : 0, y = 150, hot = u(t, .2, .5) * (1 - u(t, .88, .98)), yt = y + 40 - h;
  return R(120, 0, 240, 22, 'b') + R(120, 278, 240, 22, 'b') + DC('M150 80H200V220H150Z', '#59626a') + DC('M280 80H330V220H280Z', '#59626a') + R(200, yt, 80, h, 'q') + D(rd(200, yt, 80, h), te('p', 'h', hot), `stroke="none" opacity="${n(Math.max(k * .8, hot * .8))}"`) + R(202, yt - 100, 76, 100, '#7d878f') + R(202, y + 40, 76, 88, '#7d878f') + R(180, yt - 130, 120, 30, 'oh') + R(180, 256, 120, 22, 'oh') + R(222, 20, 36, Math.max(0, yt - 148), 'ov')
   + H(240, y + 40 - h / 2, 70 * hot, .7 * hot) + (act ? [214, 232, 248, 266].map((x, i) => L(`M${x} ${n(yt - 96)}L${x + 4} ${n(yt - 60)}L${x - 4} ${n(yt - 20)}L${x + 3} ${n(yt + h * .5)}L${x - 3} ${y + 60}L${x} ${y + 110}`, 'hl', 2.4, `opacity="${n(pul * (.5 + .5 * rnd(Math.floor(s * 12) + i)))}"`)).join('') : '')
   + L(`M300 ${n(yt - 115)}H420V130M420 170V267H300`, 'h', 3) + O(420, 150, 20, 'f', `stroke="${C.h}" stroke-width="3"`) + L('M409 150h5v-9h6v18h6v-9h5', 'hl', 2.4) + (act ? V(90, 40, 90, 90) + V(90, 260, 90, 210) : '')
   + T(78, 132, 'pression') + T(82, 170, 'moule graphite', 156, 176) + T(420, 196, 'courant') + T(400, 44, 'piston', 270, yt - 60);
 } });
}
