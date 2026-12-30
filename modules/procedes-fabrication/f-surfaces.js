/* f-surfaces.js — changer la surface d'une pièce : la nettoyer, la protéger, la durcir, la colorer ou l'écrire. */
{ const { C, n, R, O, E, D, L, G, NT, op, Hx, DC, RC, rd, U, u, mix, cyc, va, rnd, PI, pol, V, W, T, Z, Zv, H, X, Q, cop, dents, fla, onde, te, froid, vis, boulon, sol, clip, louche } = window.K;
const P = o => window.PROCEDES.push(Object.assign({ f: 'surfaces' }, o));
const LOU = (x, y, r, ...k) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.f}"/>` + clip(`M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`, ...k) + `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="2.6"/>`;
const bac = (x, y, w, h, niv, f) => R(x + 7, y + niv, w - 14, h - niv - 7, f, 0, NT) + D(`M${x} ${y}H${x + 7}V${y + h - 7}H${x + w - 7}V${y}H${x + w}V${y + h}H${x}Z`, 'b');
/* la pièce suspendue : une petite équerre percée */
const eq = (x, y, f, k = 1) => G(`translate(${n(x)} ${n(y)}) scale(${k})`, L('M0 -92V-30', 'od', 3), D('M-26 -34H26V4H60V34H-26Z', f), O(-8, -16, 7, 'f'), O(40, 19, 6, 'f'));

P({ id: 'grenaillage', n: 'Sablage et grenaillage', a: 'microbillage, corindonnage, grenaillage de précontrainte', k: 1,
 q: 'On projette des milliers de grains à grande vitesse : ils arrachent la rouille et tassent la surface.',
 d: 7, v: .5,
 s: [[0, 'La tôle est rouillée, avec de la calamine et de vieilles peintures.'], [.1, 'L’air comprimé projette des grains de corindon, des billes de verre ou d’acier.'], [.5, 'Chaque impact arrache la saleté et laisse un petit creux : la peinture accrochera mieux.'], [.9, 'Avec des billes rondes, la peau est aussi tassée : une pièce qui fatigue tient plus longtemps.']],
 ex: 'Avant peinture, dessablage de fonderie, ressorts, aspect mat de l’inox',
 m: 'ac ix fo al ti cu ve', fo: 'mas tol coq pro', qt: 'upmg', px: 1, ou: 0,
 oui: ['Nettoie des formes compliquées', 'Prépare l’accrochage d’une peinture'], non: ['Voile les tôles minces', 'Bruit et poussière : cabine fermée'],
 be: ['Fais masquer les portées, les filetages et les états de surface fins.', 'Prévois un trou d’évacuation : le grain reste coincé dans les creux.'],
 cf: [['polissage', 'Le polissage rend brillant, le grenaillage rend mat.']], src: 'wk:Shot_peening',
 dessin(t, s) {
  const k = U(t, .1, .9), x = mix(80, 440, k), y = 190, on = t > .1 && t < .9;
  const rouille = Array.from({ length: 46 }, (_, i) => { const q = 44 + i * 8.6; return q > x + 14 || !on && t < .5 ? E(q, y - 2 - rnd(i) * 3, 7, 4 + rnd(i * 2) * 4, i % 3 ? '#a4522a' : '#7c3b1e', NT) : ''; }).join(''), mat = `M40 ${y}` + Array.from({ length: Math.max(0, Math.floor((x - 40) / 8)) }, (_, i) => `q4 ${n(3 + rnd(i) * 3)} 8 0`).join('');
  return sol(286) + RC(40, y, 400, 34, 'p') + (on || t >= .9 ? D(mat + 'z', 'f', NT) + L(mat, 'pl', 2.2) : '') + rouille + R(70, y + 34, 20, 62, 'b') + R(390, y + 34, 20, 62, 'b')
   + G(`translate(${n(x - 58)} 74) rotate(-30)`, R(-15, -46, 30, 52, 'bh', 4), D('M-15 6H15L8 40H-8Z', 'o'), L('M0 -46Q0 -80 -40 -100', '#2f3b3f', 16)) + (on ? Array.from({ length: 34 }, (_, i) => { const q = cyc(s * 2.6 + rnd(i), 1), a = (rnd(i * 3) - .5) * 40; return q < .6 ? O(mix(x - 38, x + a, q / .6), mix(108, y - 3, q / .6), 2.6, i % 4 ? 'ol' : 'o') : O(x + a + (q - .6) * (60 + a * 3), y - 3 - (q - .6) * 130 * (1 - (q - .6) * 1.2), 2.6, i % 3 ? 'o' : '#a4522a'); }).join('') : '')
   + LOU(404, 78, 60, RC(330, 88, 150, 60, 'p'), D('M330 88' + Array.from({ length: 10 }, (_, i) => `q8 ${i * 16 + 330 < 330 + k * 190 ? 12 : 0} 16 0`).join('') + 'V84H330Z', 'f', NT), k < .5 ? Array.from({ length: 12 }, (_, i) => i * 14 > k * 260 ? E(332 + i * 14, 84, 11, 7, i % 2 ? '#a4522a' : '#7c3b1e', NT) : '').join('') : '', on ? [0, 1, 2].map(i => { const q = cyc(s * 1.6 + i / 3, 1), bx = 366 + i * 32; return O(bx + (q > .5 ? (q - .5) * 40 : 0), q < .5 ? mix(10, 82, q * 2) : mix(82, 30, (q - .5) * 2), 8, 'ol'); }).join('') : '')
   + T(x < 250 ? 270 : 90, 40, 'buse', x - 60, 60) + (t < .5 ? T(400, 250, 'rouille', 410, y - 2) : T(120, 250, 'surface mate', 110, y)) + (on ? V(x - 20, y + 60, x + 40, y + 60) : '');
 } });

P({ id: 'galvanisation', n: 'Galvanisation à chaud', a: 'hot-dip galvanizing', k: 1,
 q: 'On plonge la pièce en acier dans un bain de zinc fondu : elle ressort protégée partout, dedans comme dehors.',
 d: 9, v: .5,
 s: [[0, 'On dégraisse et on décape la pièce à l’acide : le zinc ne prend que sur un acier nu.'], [.2, 'On la plonge dans le zinc fondu, à environ 450 °C. Le zinc remplit aussi l’intérieur.'], [.42, 'Zinc et fer s’allient en couches très dures, soudées à l’acier.'], [.62, 'On la ressort en la penchant : le zinc s’égoutte par les trous prévus.'], [.9, 'Même rayé, le zinc se sacrifie et protège l’acier à côté.']],
 ex: 'Charpentes, portails, remorques, lampadaires, glissières, échelles',
 m: 'ac fo', fo: 'pro tol mas', qt: 'upmg', px: 1, ou: 0,
 c: [['Bain', 'Environ 450 °C', 'coat'], ['Zinc sur une pièce de 6 mm et plus', '85 µm en moyenne', 'coat'], ['Zinc sur une tôle de moins de 1,5 mm', '45 µm en moyenne', 'coat']],
 oui: ['Protège très longtemps dehors, sans entretien', 'Couvre l’intérieur des tubes', 'Encaisse les chocs'], non: ['Déforme les tôles minces', 'Surépaisseur à prévoir dans les filets', 'Longueur limitée par le bain'],
 be: ['Perce des trous d’évent et de vidange dans tous les corps creux : fermés, ils explosent dans le bain.', 'Fais reprendre les taraudages, ou protège-les.', 'Évite de mélanger des épaisseurs très différentes.'],
 cf: [['electrolytique', 'Le zingage électrolytique est bien plus mince et plus précis.'], ['thermolaquage', 'On peut peindre par-dessus : c’est le duplex.']], src: 'coat wk:Hot-dip_galvanization',
 dessin(t, s) {
  const de = u(t, .16, .32), re = u(t, .62, .84), y = 70 + (de - re) * 118, a = -8 - re * 10, zn = de > .6, on = t > .3 && t < .66, c = u(t, .3, .6);
  const f = zn ? te('p', '#dfe6ea', .75) : 'p';
  const pt = G(`translate(170 ${n(y)}) rotate(${n(a)})`, L('M-96 -14L0 -96L96 -14', 'od', 3), [-106, -36, 34, 98].map((x, i) => R(x, -14, 14, 66, f)).join(''), R(-112, -22, 224, 16, f, 2), R(-112, 44, 224, 16, f, 2), O(-102, 52, 3.4, 'f'), O(102, 52, 3.4, 'f'));
  return sol(286) + R(20, 146, 300, 138, 'bd', 6) + R(34, 158, 272, 112, '#8d999f', 0, NT) + pt + (y > 90 ? clip(rd(34, 164, 272, 106), R(34, 164, 272, 106, '#b9c5cb', 0, `stroke="none" opacity=".82"`)) : R(34, 164, 272, 106, '#b9c5cb', 0, NT)) + L(`M34 164q22 ${n(Math.sin(s * 3) * 3)} 45 0t45 0t45 0t45 0t45 0t47 0`, 'ol', 3) + D('M20 146H34V270H306V146H320V284H20Z', 'b') + [60, 120, 180, 240].map(x => fla(x + 10, 292, 14, s, 14)).join('') + (de > .3 && de < 1 || on ? Array.from({ length: 10 }, (_, i) => { const q = cyc(s * 1.4 + rnd(i), 1); return O(70 + rnd(i * 5) * 200, 164 - q * 4, 5 * (1 - q), 'ol', NT); }).join('') : '') + (re > .3 && t < .95 ? [0, 1, 2].map(i => { const q = cyc(s * 1.2 + i / 3, 1), Y0 = y + 76; return O(80, mix(Y0, 164, q), 3.4, '#dfe6ea', NT); }).join('') : '')
   + LOU(400, 108, 72, D(rd(320, 118, 160, 80), 'p', NT), Hx(rd(320, 118, 160, 80)), c > 0 || t > .3 ? Array.from({ length: 9 }, (_, i) => D(`M${326 + i * 18} 120L${330 + i * 18} ${n(120 - c * (20 + rnd(i) * 8))}L${340 + i * 18} ${n(120 - c * (22 + rnd(i + 4) * 8))}L${344 + i * 18} 120Z`, i % 2 ? '#8fa0ab' : '#a9b7c0', NT)).join('') : '', c > .3 ? D(`M320 60V${n(120 - c * 24)}` + Array.from({ length: 10 }, (_, i) => `l9 ${i % 2 ? 4 : -4}l9 ${i % 2 ? -4 : 4}`).join('') + 'V60Z', re < .5 ? '#dfe6ea' : 'f', NT) : '', re >= .5 ? R(320, 82, 160, 16, '#dfe6ea', 0, NT) : '') + (c > .4 ? T(400, 206, 'zinc et fer alliés', 400, 110) + T(400, 28, 'zinc pur', 404, re > .5 ? 90 : 80) : T(400, 206, 'acier décapé', 400, 140)) + T(170, 238, 'zinc fondu') + (re > .1 || t < .16 ? T(60, 40, 'trou de vidange', 170 - 98, y + 64) : '');
 } });

P({ id: 'electrolytique', n: 'Dépôt électrolytique', a: 'zingage, nickelage, chromage, electroplating', k: 1,
 q: 'Dans un bain, le courant arrache des atomes d’une plaque et les dépose sur la pièce.',
 d: 8, v: .55,
 s: [[0, 'La pièce est branchée au pôle moins, la plaque de métal au pôle plus.'], [.12, 'Le courant passe. Des atomes quittent la plaque et traversent le bain.'], [.3, 'Ils se déposent sur la pièce, atome par atome. Les pointes en reçoivent plus que les creux.'], [.9, 'La couche est mince et régulière. Zinc contre la rouille, nickel pour l’aspect, chrome dur contre l’usure.']],
 ex: 'Visserie zinguée, robinets chromés, tiges de vérins, contacts dorés',
 m: 'ac ix cu al fo', fo: 'mas tol rev pro', qt: 'pmg', px: 3, ou: 0,
 c: [['Chrome dur', '20 à 40 µm', 'wk:Chrome_plating']],
 oui: ['Couche mince et maîtrisée', 'Beaucoup de métaux possibles'], non: ['Mal réparti dans les creux', 'Bains à traiter', 'Peut fragiliser les aciers très durs'],
 be: ['Tiens compte de l’épaisseur dans tes ajustements : elle compte deux fois sur un diamètre.', 'Arrondis les arêtes : la couche y pousse en bourrelet.'],
 cf: [['galvanisation', 'Zinc épais, pour l’extérieur.'], ['anodisation', 'L’anodisation fait pousser une couche dans l’aluminium lui-même.'], ['electroformage', 'Même bain, mais on garde le dépôt et on jette le modèle.']], src: 'wk:Electroplating wk:Chrome_plating',
 dessin(t, s) {
  const k = U(t, .12, .9), on = t > .12 && t < .9, e = k * 8;
  const d = 'M-34 -56H34V-14H58V26H34V62H-34Z';
  return sol(286) + bac(40, 92, 400, 176, 16, '#2f6673') + L('M110 60V96M240 30V88M370 60V96', 'od', 5) + L('M110 60H190M290 60H370M240 30V46', '#d98b4a', 5) + R(190, 36, 100, 40, 'bh', 6) + `<g stroke="#fff" stroke-width="3" fill="none"><path d="M200 56h14M207 49v14M233 56h14M266 56h14M273 49v14"/></g>` + L('M240 76V104', '#d98b4a', 5)
   + [110, 370].map((x, i) => R(x - 16 + k * 3, 96, 32 - k * 6, 148, 'a', 3)).join('') + G('translate(240 172)', e > 0 ? `<path d="${d}" fill="none" stroke="${C.a}" stroke-width="${n(e * 2)}" stroke-linejoin="round"/>` : '', DC(d, 'p'))
   + (on ? Array.from({ length: 24 }, (_, i) => { const q = cyc(s * .7 + rnd(i), 1), g = i % 2, y = 112 + rnd(i * 3) * 120; return G(`translate(${n(g ? mix(352, y > 156 && y < 200 ? 304 : 280, q) : mix(128, 202, q))} ${n(y)})`, O(0, 0, 5, 'a'), L('M-2.6 0H2.6M0 -2.6V2.6', C.n, 1.3)); }).join('') : '') + T(108, 40, 'plaque de zinc', 110, 100) + T(240, 238, 'pièce') + T(414, 40, 'courant', 330, 60) + (k > .4 ? T(330, 256, 'couche', 276 + 2, 222) : '');
 } });

P({ id: 'anodisation', n: 'Anodisation', a: 'anodizing, oxydation anodique', k: 1,
 q: 'On fait pousser volontairement l’oxyde de l’aluminium : une couche dure et transparente, que l’on peut teinter.',
 d: 9, v: .6,
 s: [[0, 'La pièce en aluminium est au pôle plus, dans un bain d’acide.'], [.12, 'Le courant fait pousser une couche d’oxyde. Elle grandit pour moitié vers l’intérieur, pour moitié vers l’extérieur.'], [.5, 'Elle est pleine de trous minuscules et réguliers.'], [.62, 'On peut y faire entrer une teinture.'], [.8, 'On referme les trous dans l’eau chaude : la couleur est prisonnière.']],
 ex: 'Profilés de fenêtres, boîtiers, mousquetons, casseroles, pièces de vélo',
 m: 'al ti', fo: 'mas tol pro coq', qt: 'upmg', px: 3, ou: 0,
 c: [['Au bain sulfurique', '1,8 à 25 µm', 'wk:Anodizing'], ['Anodisation dure', 'plus de 25 µm', 'wk:Anodizing']],
 oui: ['Ne s’écaille pas : la couche fait partie du métal', 'Dure, isolante, colorée'], non: ['Aluminium et titane surtout', 'Teintes un peu variables d’un lot à l’autre'],
 be: ['La cote augmente de la moitié de la couche sur chaque face : 10 µm de couche ajoutent 5 µm.', 'Montre où accrocher la pièce : le contact laisse une marque.', 'Si le courant doit passer, demande une épargne.'],
 cf: [['electrolytique', 'Là, on ajoute un autre métal par-dessus.'], ['phosphatation', 'Sur l’acier, on fait pousser des cristaux de phosphate.']],
 li: [['materiaux/index.html', 'Pourquoi l’aluminium résiste à la corrosion']], src: 'wk:Anodizing',
 dessin(t, s) {
  const k = U(t, .12, .52), te2 = U(t, .62, .78), co2 = u(t, .82, .92), y0 = 150, ep = k * 96, hi = y0 - ep / 2, lo = y0 + ep / 2;
  const N = 9, w = 300 / N, col = '#d9eefc';
  return R(20, 24, 116, 128, 'f', 8, 'stroke="#3b4a4a" stroke-width="1.2"') + bac(32, 58, 92, 84, 12, '#2f6673') + G('translate(78 104) scale(.62)', L('M0 -92V-30', 'od', 4), D('M-26 -34H26V4H60V34H-26Z', te2 > 0 ? te('p', 'a', te2) : 'p'), O(-8, -16, 7, 'f')) + (t > .12 && t < .52 ? Q(40, 74, 76, 58, 10, 'e', 2, Math.floor(s * 8)) : '')
   + D('M160 40H460V270H160Z', '#25434c', NT) + D(rd(160, lo, 300, 270 - lo), 'p', NT) + Hx(rd(160, lo, 300, 270 - lo)) + (ep > 1 ? R(160, hi, 300, ep, col, 0, NT) + Array.from({ length: N }, (_, i) => { const x = 160 + i * w + w / 2; return D(`M${n(x - 5)} ${n(hi - 1)}V${n(lo - Math.min(9, ep * .12) - 5)}Q${n(x)} ${n(lo - Math.min(9, ep * .12) + 1)} ${n(x + 5)} ${n(lo - Math.min(9, ep * .12) - 5)}V${n(hi - 1)}Z`, '#25434c', NT) + (te2 > 0 ? R(x - 5, mix(lo - 14, hi, te2), 10, lo - 14 - mix(lo - 14, hi, te2) + 2, 'a', 0, NT) : '') + (co2 > 0 ? D(`M${n(x - 6)} ${n(hi)}H${n(x + 6)}V${n(hi + 13 * co2)}H${n(x - 6)}Z`, '#b9dcf2', NT) : '') + L(`M${n(160 + i * w)} ${n(hi)}V${n(lo)}`, '#9cc6de', 1); }).join('') : '') + L(`M160 ${y0}H460`, 'm', 2, 'stroke-dasharray="7 6"') + (t > .12 && t < .52 ? Array.from({ length: 12 }, (_, i) => { const q = cyc(s * .9 + rnd(i), 1); return O(178 + i * 24, mix(48, Math.max(60, hi), q), 4, 'e', NT); }).join('') : '') + (te2 > 0 && te2 < 1 ? Array.from({ length: 12 }, (_, i) => { const q = cyc(s * .9 + rnd(i), 1); return O(172 + i * 25, mix(48, Math.max(60, hi), q), 4, 'a', NT); }).join('') : '') + `<rect x="160" y="40" width="300" height="230" fill="none" stroke="#fff" stroke-width="2.4"/>`
   + T(78, 178, 'surface d’avant', 158, y0) + (k > .5 ? V(146, y0 - 4, 146, hi, 'm', 2.6) + V(146, y0 + 4, 146, lo, 'm', 2.6) + T(70, 226, 'moitié dedans', 142, lo - 14) + T(310, 32, 'moitié dehors') : '') + T(310, 256, 'aluminium') + (te2 > .3 ? T(400, 60, 'couleur', 396, hi + 30) : '');
 } });

P({ id: 'peinture', n: 'Peinture liquide et cataphorèse', a: 'laquage, électrophorèse', k: 1,
 q: 'On pose plusieurs couches minces : une qui accroche, une qui protège, une qui se voit.',
 d: 9, v: .55,
 s: [[0, 'On dégraisse et on ponce. Une peinture tient sur une surface propre, jamais sur du gras.'], [.12, 'Première couche : l’apprêt, qui accroche et empêche la rouille.'], [.42, 'Deuxième couche : la teinte.'], [.7, 'Troisième couche : le vernis, contre les rayures et le soleil.'], [.94, 'Variante en grande série, la cataphorèse : on plonge la pièce, et le courant dépose l’apprêt jusque dans les creux.']],
 ex: 'Carrosseries, machines, charpentes, châssis',
 m: 'ac ix fo al th td co bo', fo: 'mas tol coq pro', qt: 'upmg', px: 1, ou: 0,
 oui: ['Toutes les couleurs, toutes les tailles', 'Se retouche'], non: ['Solvants à capter', 'Se raye et s’écaille', 'Main-d’œuvre'],
 be: ['Donne la teinte (RAL), la brillance et l’épaisseur, et repère les zones à masquer.', 'Arrondis les arêtes : la peinture fuit les angles vifs.', 'Indique les masses électriques à épargner.'],
 cf: [['thermolaquage', 'Une poudre cuite au four, sans solvant.']], src: 'wk:Electrophoretic_deposition gen',
 dessin(t, s) {
  const c = [[.12, .4, '#b7bdb9'], [.42, .68, 'a'], [.7, .92, '#ffd3f2']], act = c.findIndex(([a, b]) => t >= a && t < b), q = act < 0 ? 0 : U(t, c[act][0], c[act][1]), xs = act < 0 ? 330 : mix(70, 290, va(q, .5)), ys = act < 0 ? 60 : 90 + q * 100;
  const face = (f) => D('M210 60L330 84V250L210 236Z', f);
  return sol(286) + L('M270 0V70', 'od', 4) + D('M330 84L342 78V244L330 250Z', 'pd') + D('M210 60L222 54L342 78L330 84Z', 'pl') + clip('M210 60L330 84V250L210 236Z', D(rd(200, 40, 150, 230), 'p', NT), c.map(([a, b, f], i) => { const k = U(t, a, b); return k > 0 ? R(200, 50, 150, 210 * k, f, 0, 'stroke="none" opacity="' + (i > 1 ? .45 : 1) + '"') : ''; }).join(''), t > .74 ? D('M230 60L250 60L300 250H280Z', '#fff', 'stroke="none" opacity=".35"') : '') + `<path d="M210 60L330 84V250L210 236Z" fill="none" stroke="${C.n}" stroke-width="1.4"/>` + O(232, 90, 7, 'f') + O(306, 220, 7, 'f')
   + (act >= 0 ? D(`M112 ${n(ys + 3)}L${240} ${n(ys - 28)}V${n(ys + 34)}Z`, c[act][2], 'stroke="none" opacity=".35"') + Q(120, ys - 22, 110, 48, 26, c[act][2], 2, Math.floor(s * 20)) : '') + G(`translate(${act < 0 ? 40 : 96} ${n(ys)})`, D('M-34 -10H10L16 -4V8H-8L-14 48H-34L-28 8H-34Z', 'b'), R(-22, -34, 26, 24, act < 0 ? 'o' : c[act][2], 3), R(10, -5, 8, 12, 'o'))
   + LOU(412, 176, 58, RC(350, 196, 130, 50, 'p'), c.map(([a, b, f], i) => { const k = U(t, a, b); return k > 0 ? R(350, 196 - (i + 1) * 20 + 20 * (1 - k), 130, 20 * k, f, 0, i > 1 ? 'stroke="none" opacity=".75"' : NT) : ''; }).join('')) + T(412, 262, t > .7 ? 'vernis' : t > .42 ? 'teinte' : t > .12 ? 'apprêt' : 'métal', 412, t > .7 ? 146 : t > .42 ? 166 : t > .12 ? 186 : 212) + (act >= 0 ? T(70, 40, 'pistolet', 90, ys - 30) : '');
 } });

P({ id: 'thermolaquage', n: 'Thermolaquage', a: 'peinture poudre, powder coating', k: 1,
 q: 'Une poudre chargée d’électricité colle toute seule à la pièce, puis fond au four en une couche lisse.',
 d: 9, v: .4,
 s: [[0, 'La pièce est suspendue et reliée à la terre.'], [.1, 'Le pistolet charge la poudre d’électricité statique : elle est attirée, et fait même le tour du tube.'], [.5, 'Au four, la poudre fond, s’étale et durcit.'], [.85, 'La couche est épaisse et résiste bien aux chocs. La poudre tombée est récupérée.']],
 ex: 'Portails, clôtures, mobilier de jardin, cadres de vélos, radiateurs',
 m: 'ac ix al fo', fo: 'mas tol pro coq', qt: 'pmg', px: 1, ou: 0,
 c: [['Cuisson', 'Environ 200 °C pendant 10 à 15 minutes', 'wk:Powder_coating']],
 oui: ['Ni solvant ni coulure', 'Plus solide qu’une peinture liquide'], non: ['La pièce doit supporter le four', 'Les creux profonds se couvrent mal'],
 be: ['Prévois un point d’accrochage caché.', 'Compte l’épaisseur de la couche dans les jeux et les taraudages.', 'Dehors, sur de l’acier, demande une galvanisation dessous.'],
 cf: [['peinture', 'Liquide, sans cuisson forte, pour les grandes pièces et le plastique.'], ['galvanisation', 'La vraie barrière contre la rouille dehors.']], src: 'wk:Powder_coating',
 dessin(t, s) {
  const pou = U(t, .1, .46), av = u(t, .48, .56), fu = u(t, .6, .74), so = u(t, .86, .97), x = 190 + av * 180, on = t > .1 && t < .46;
  const anneau = (r, f) => O(0, 0, r, f);
  const piece = G(`translate(${n(x)} 150)`, L('M0 -150V-60', 'od', 4), O(0, 0, 66, 'p'), Hx('M-66 0a66 66 0 1 0 132 0a66 66 0 1 0 -132 0Z'), O(0, 0, 50, 'f'), pou > 0 ? (fu < 1 ? op(1 - fu, Array.from({ length: 110 }, (_, i) => { const a = (rnd(i) * 360), r = 69 + (i % 3) * 4, dv = Math.abs(((a + 360) % 360) - 180) / 180; return rnd(i * 3) < pou * 1.6 - dv * .55 ? O(r * Math.cos(a * PI / 180), r * Math.sin(a * PI / 180), 3, 'a', NT) : ''; }).join('')) : '') + (fu > 0 ? `<circle r="${n(70)}" fill="none" stroke="${te('h', 'a', u(t, .78, .92))}" stroke-width="8" opacity="${n(fu)}"/>` : '') : '');
  return sol(286) + R(0, 0, 480, 10, 'b') + (t > .46 ? op(av, R(284, 50, 180, 210, '#4a2015', 8, 'stroke="#6b7883" stroke-width="6"'), [80, 120, 200, 236].map(y => R(296, y, 156, 4, 'h', 2, 'stroke="none" opacity=".5"')).join('')) : '') + piece + (t > .56 && t < .84 ? onde(300, 240, 40, s) + onde(446, 240, 40, s) : '') + (on ? Array.from({ length: 44 }, (_, i) => { const q = cyc(s * .9 + rnd(i), 1), h = (rnd(i * 5) - .5), a = Math.max(0, q - .55) / .45; const X0 = mix(82, 128, Math.min(1, q / .55)), Y0 = 150 + h * 200 * Math.min(1, q / .55); const ang = 180 + h * 150 * (1 + a * .9), R0 = mix(Math.hypot(X0 - 190, Y0 - 150), 72, a); return q < .55 ? O(X0, Y0, 2.6, 'a', NT) : O(190 + Math.cos(ang * PI / 180) * R0 * (1), 150 + Math.sin(ang * PI / 180) * -R0 * -1 * 1, 2.6, 'a', NT); }).join('') : '') + op(1 - av, G('translate(58 150)', D('M-50 -14H8L20 -6V8L8 14H-20L-26 58H-46L-40 14H-50Z', 'b'), R(18, -3, 12, 8, 'hl')) + `<g stroke="#fff" stroke-width="3" fill="none"><path d="M80 116h14M87 109v14"/></g>`)
   + (t < .46 ? T(80, 60, 'poudre chargée', 116, 118) + L('M212 28H300V52M284 52H316M290 60H310M296 68H304', 'm', 2.6) + T(370, 54, 'terre') + T(360, 200, 'le dos aussi', 262, 160) : t > .56 ? T(140, 120, t < .76 ? 'la poudre fond' : 'couche lisse', x - 72, 136) + T(374, 34, 'four') : '');
 } });

P({ id: 'phosphatation', n: 'Phosphatation, passivation, brunissage', a: 'traitements de conversion',
 q: 'Un bain chimique transforme la surface du métal en une fine couche qui protège ou qui accroche.',
 d: 7, v: .6,
 s: [[0, 'On plonge les pièces, souvent en vrac dans un panier.'], [.18, 'Le bain attaque très légèrement le métal, et des cristaux poussent sur place.'], [.7, 'La couche est mince et poreuse : elle retient l’huile ou la peinture.'], [.9, 'Sur l’inox, un bain acide enlève le fer libre et laisse la couche invisible qui le protège : c’est la passivation.']],
 ex: 'Visserie noire, pièces de moteur, armes, inox médical, tôles avant peinture',
 m: 'ac ix fo al', fo: 'mas tol rev pro', qt: 'pmg', px: 3, ou: 0,
 oui: ['Épaisseur négligeable : les cotes ne bougent pas', 'Bon marché, en vrac'], non: ['Protection faible si elle est seule : il faut huiler ou peindre'],
 be: ['Après soudage, demande un décapage et une passivation de l’inox : sinon il rouille au cordon.'],
 cf: [['anodisation', 'La conversion de l’aluminium, plus épaisse, avec du courant.'], ['electrolytique', 'Ajoute un autre métal.']], src: 'wk:Phosphate_conversion_coating wk:Passivation_(chemistry)',
 dessin(t, s) {
  const de = u(t, .04, .18), re = u(t, .84, .96), y = 60 + (de - re) * 96, k = U(t, .2, .74); const f = te('p', '#3e4c58', k * .85);
  return sol(286) + bac(24, 118, 236, 160, 20, '#4a5a34') + G(`translate(142 ${n(y)})`, L('M-60 0L0 -70L60 0', 'od', 3), Array.from({ length: 14 }, (_, i) => { const x = -50 + (i % 5) * 24 + rnd(i) * 6, Y = 58 - Math.floor(i / 5) * 20 - rnd(i * 2) * 4; return G(`translate(${n(x)} ${n(Y)}) rotate(${n(rnd(i * 7) * 180)})`, R(-4, -5, 26, 10, f, 1), D('M-14 -10H-4V10H-14Z', f)); }).join(''), `<path d="M-70 0V80H70V0" fill="none" stroke="${C.od}" stroke-width="4"/><path d="M-70 20H70M-70 40H70M-70 60H70M-46 0V80M-22 0V80M2 0V80M26 0V80M50 0V80" stroke="${C.od}" stroke-width="1.6" opacity=".8"/>`) + (y > 90 ? R(31, 138, 222, 133, '#8aa55a', 0, 'stroke="none" opacity=".34"') : '') + (k > 0 && k < 1 ? Array.from({ length: 12 }, (_, i) => { const q = cyc(s + rnd(i), 1); return O(60 + rnd(i * 5) * 160, 262 - q * 122, 2 + rnd(i) * 2, 'e', 'stroke="none" opacity=".7"'); }).join('') : '')
   + LOU(376, 138, 90, RC(280, 160, 200, 90, 'p'), Array.from({ length: 40 }, (_, i) => { const h = u(k, rnd(i) * .5, .5 + rnd(i) * .5), x = 284 + rnd(i * 3) * 184, l = 14 + rnd(i * 5) * 26, a = (rnd(i * 9) - .5) * 70; return h > 0 ? G(`translate(${n(x)} 162) rotate(${n(a)}) scale(${n(h)})`, D(`M-6 4L-5 ${n(-l)}L0 ${n(-l - 7)}L5 ${n(-l)}L6 4Z`, i % 3 ? 'a' : '#d06bb6')) : ''; }).join('')) + T(376, 252, k > .1 ? 'cristaux' : 'métal', 376, k > .1 ? 158 : 180) + T(142, 26, 'panier de vis', 130, y - 10 < 44 ? 48 : y - 4);
 } });

P({ id: 'pvd', n: 'Dépôts sous vide : PVD et CVD', a: 'physical / chemical vapor deposition',
 q: 'Dans une chambre vide, un métal est vaporisé atome par atome et se dépose en couche ultramince et très dure.',
 d: 8, v: .55,
 s: [[0, 'Les outils, parfaitement propres, tournent dans une chambre où l’on fait le vide.'], [.14, 'En PVD, des ions bombardent une plaque de titane, la cible, et en arrachent des atomes.'], [.4, 'Ils traversent le vide, réagissent avec un peu d’azote et se posent sur les outils.'], [.9, 'Quelques millièmes de millimètre suffisent. En CVD, ce sont des gaz chauds qui réagissent sur la pièce.']],
 ex: 'Forets dorés, plaquettes de coupe, montres, robinets, verres antireflet, puces',
 m: 'ac ix ti ve ce al', fo: 'mas rev tol', qt: 'pmg', px: 4, ou: 1,
 c: [['CVD', 'Environ 850 à 1 050 °C pour certains dépôts, alors que le PVD reste plus froid', 'wk:Chemical_vapor_deposition']],
 oui: ['Très dur, très mince : le tranchant reste vif', 'Couleurs métalliques durables'], non: ['Machine sous vide', 'L’intérieur des trous reste nu en PVD'],
 be: ['La couche suit la surface : une surface rugueuse reste rugueuse.'],
 cf: [['nitruration', 'Durcit la peau elle-même, plus profondément.'], ['projection-thermique', 'Des couches beaucoup plus épaisses.']], src: 'wk:Physical_vapor_deposition wk:Chemical_vapor_deposition',
 dessin(t, s) {
  const k = U(t, .14, .9), on = t > .14 && t < .9, col = te('p', '#e8b93a', k); const foret = (x, y, a, k2) => G(`translate(${n(x)} ${n(y)}) scale(${n(k2)})`, R(-9, 34, 18, 34, 'oh'), R(-7, -44, 14, 80, col), [0, 1, 2, 3, 4].map(i => { const q = ((i / 5 + a) % 1); return L(`M-7 ${n(-44 + q * 78)}L7 ${n(-52 + q * 78)}`, C.n, 2.4); }).join(''), D('M-7 -44L0 -54L7 -44Z', col));
  return R(56, 20, 368, 244, 'b', 26) + R(72, 36, 336, 212, '#0d1516', 16, NT) + R(72, 70, 18, 144, 'a', 2) + R(390, 70, 18, 144, 'a', 2) + (on ? [98, 382].map(x => `<ellipse cx="${x}" cy="142" rx="24" ry="74" fill="#b06be0" opacity=".35"/>`).join('') : '') + E(240, 226, 110, 16, 'od') + [0, 1, 2, 3, 4].map(i => { const a = s * .5 + i / 5 * 2 * PI; return [Math.sin(a), 240 + Math.cos(a) * 82, a]; }).sort((a, b) => a[0] - b[0]).map(([z, x]) => foret(x, 156 + z * 12, cyc(s, 1.4), 1 + z * .14)).join('')
   + (on ? Array.from({ length: 34 }, (_, i) => { const q = cyc(s * .8 + rnd(i), 1), g = i % 2, y = 78 + rnd(i * 3) * 128; return O(g ? mix(388, 250 + rnd(i) * 80, q) : mix(92, 150 + rnd(i) * 80, q), mix(y, 142, q * .3), 2.6, 'a', NT); }).join('') + [0, 1, 2, 3, 4, 5].map(i => { const q = cyc(s * 1.3 + i / 6, 1), y = 88 + i * 22; return O(i % 2 ? mix(340, 390, q) : mix(140, 90, q), y, 3.2, 'e', NT); }).join('') : '')
   + R(214, 250, 52, 30, 'bh', 3) + V(240, 278, 240, 298, 'e') + T(320, 288, 'pompe à vide', 266, 270) + T(120, 56, 'cible en titane', 84, 80) + (on ? T(330, 60, 'atomes', 366, 100) : '');
 } });

P({ id: 'projection-thermique', n: 'Projection thermique', a: 'métallisation, thermal spraying, cold spray',
 q: 'Un pistolet fond de la poudre ou un fil et projette les gouttes, qui s’écrasent et s’empilent sur la pièce.',
 d: 8, v: .55,
 s: [[0, 'On rend l’arbre rugueux par sablage, pour que ça accroche.'], [.12, 'Une flamme ou un plasma fond la poudre et la projette très vite.'], [.4, 'Chaque goutte s’écrase en crêpe et refroidit aussitôt. La pièce, elle, chauffe peu.'], [.9, 'On obtient une couche épaisse. On la rectifie pour la remettre à la cote.']],
 ex: 'Arbres usés rechargés, aubes de turbines isolées par de la céramique, prothèses, ponts métallisés',
 m: 'ac ix al ti fo', fo: 'rev mas tol', qt: 'upm', px: 1, ou: 0,
 oui: ['Métal, carbure ou céramique, sur presque tout', 'Répare une pièce usée'], non: ['Couche un peu poreuse', 'Accroche mécanique, pas une soudure', 'Seulement ce que le jet peut voir'],
 be: ['Prévois une saignée peu profonde pour loger la couche, avec des bords arrondis.'],
 cf: [['depot-laser', 'Le dépôt laser soude vraiment la couche.'], ['pvd', 'Des couches ultraminces, sous vide.'], ['galvanisation', 'Le zinc projeté remplace le bain sur un pont trop grand.']], src: 'wk:Thermal_spraying wk:Cold_spray',
 dessin(t, s) {
  const k = U(t, .12, .9), on = t > .12 && t < .9, y = 196, r = 40, x = 180 + Math.sin(k * PI * 6 - PI / 2) * 74, e = k * 9;
  return R(20, y - 30, 440, 60, 'pv') + R(60, y - r, 250, r * 2, 'pv') + op(Math.min(1, k * 4), R(92, y - r - e, 180, 2 * r + 2 * e, 'av', 4)) + Z(60, y - r - e * .5, 250, r * 2 + e, s * 1.2, 5) + W(440, y, 12, -120, 110, 'm', 44)
   + G(`translate(${n(x)} 0)`, R(-20, -4, 40, 54, 'bh', 5), D('M-20 50H20L12 70H-12Z', 'o'), on ? D(`M-9 70Q-15 100 -22 ${y - r - e}H22Q15 100 9 70Z`, 'h', 'stroke="none" opacity=".55"') + D(`M-5 70Q-6 90 0 122Q6 90 5 70Z`, 'hl', NT) + Array.from({ length: 16 }, (_, i) => { const q = cyc(s * 2.4 + rnd(i), 1); return O((rnd(i * 3) - .5) * 40 * q, mix(74, y - r - e, q), 2.6, q < .3 ? 'a' : 'hl', NT); }).join('') + H(0, y - r - e, 26, .8) : '', L('M20 20H60Q84 20 84 -10', 'a', 7), L('M-20 20H-56Q-76 20 -76 -10', 'e', 6))
   + LOU(400, 96, 66, RC(330, 128, 140, 40, 'p'), D('M330 128' + Array.from({ length: 14 }, (_, i) => `l5 -6l5 6`).join('') + 'Z', 'p', NT), Array.from({ length: 44 }, (_, i) => { const q = i / 44; return q < k ? E(336 + (i % 8) * 18 + (Math.floor(i / 8) % 2) * 9, 124 - Math.floor(i / 8) * 9, 13, 5, i % 3 ? 'a' : '#d06bb6') : ''; }).join(''), on ? O(400, mix(30, 122 - k * 50, cyc(s * 1.6, 1)), 7, 'hl') : '')
   + T(400, 20, 'gouttes écrasées') + (k > 0 ? T(120, 278, 'couche', 150, y + r + e - 2) : '') + T(320, 278, 'arbre à recharger', 300, y + 30);
 } });

P({ id: 'marquage', n: 'Marquage et gravure', a: 'laser, micro-percussion, jet d’encre, tampographie, sérigraphie',
 q: 'On écrit sur la pièce son numéro, son code ou son logo, pour savoir d’où elle vient.',
 d: 7, v: .6,
 s: [[0, 'La pièce arrive sous le laser. Deux petits miroirs dirigent le rayon.'], [.12, 'Le rayon change la couleur du métal ou en enlève quelques centièmes.'], [.8, 'Le code est fait en quelques secondes, sans contact.'], [.88, 'Autres façons : frapper des points, imprimer à l’encre, ou reporter un dessin avec un tampon en silicone.']],
 ex: 'Numéros de série, codes à scanner, graduations, touches de clavier, logos',
 m: 'ac ix fo al cu ti th td ca co ce ve bo', fo: 'mas tol coq', qt: 'upmg', px: 3, ou: 0,
 oui: ['Lisible toute la vie de la pièce', 'Chaque pièce peut avoir son numéro'], non: ['Une gravure profonde affaiblit une pièce qui fatigue', 'L’encre s’efface'],
 be: ['Montre sur le plan la zone, le contenu et la hauteur du texte.', 'Loin des congés et des portées de joint.'],
 cf: [['laser', 'La même source, plus puissante, pour couper.']], src: 'wk:Laser_engraving wk:Pad_printing',
 dessin(t, s) {
  const k = U(t, .12, .8), on = t > .12 && t < .8, M = 11, tot = M * M, fait = k * tot, bit = i => { const a = i % M, b = Math.floor(i / M); return a === 0 || b === M - 1 || (b === 0 && a % 2 === 0) || (a === M - 1 && b % 2 === 0) || (a > 0 && b > 0 && a < M - 1 && b < M - 1 && rnd(i * 13) > .5); }, c = 11, X0 = 150, Y0 = 0; const i = Math.min(tot - 1, Math.floor(fait)), px = (i % M) * c + c / 2, py = Math.floor(i / M) * c + c / 2;
  const iso = (a, b) => [96 + a * 1.0 + b * .55, 262 - b * .62], [lx, ly] = iso(px + 40, (M * c - py) + 14), par = (a, b, w, h) => { const q = [[a, b], [a + w, b], [a + w, b + h], [a, b + h]].map(([p, r]) => iso(p, r).map(n).join(' ')); return `M${q.join('L')}Z`; };
  let code = ''; for (let j = 0; j < Math.floor(fait); j++) if (bit(j)) code += par((j % M) * c + 40, (M * c - Math.floor(j / M) * c - c) + 14, c, c);
  const mx = 236, my = 60;
  return sol(290) + D(`M${iso(0, 0).map(n).join(' ')}V278H${iso(260, 0)[0]}V262Z`, 'pd') + D(`M${iso(260, 0).map(n).join(' ')}V278L${n(iso(260, 150)[0])} ${n(iso(260, 150)[1] + 16)}V${n(iso(260, 150)[1])}Z`, 'pd') + D(par(0, 0, 260, 150), 'p') + D(par(180, 100, 54, 12), 'pl', 'stroke="none" opacity=".5"') + (code ? D(code, '#16323f', NT) : '') + O(...iso(18, 18), 5, 'f') + O(...iso(240, 18), 5, 'f')
   + R(360, 24, 110, 40, 'bh', 6) + G(`translate(${mx} ${my}) rotate(${n(45 + (on ? Math.sin(s * 9) * 5 : 0))})`, R(-26, -4, 52, 8, 'ol')) + O(mx, my, 5, 'od') + R(mx - 34, 84, 68, 14, 'e', 7) + (on ? L(`M360 44L${mx} ${my - 8}`, 'h', 5) + L(`M360 44L${mx} ${my - 8}`, 'hl', 2) + L(`M${mx} ${my}L${n(lx)} ${n(ly)}`, 'h', 5) + L(`M${mx} ${my}L${n(lx)} ${n(ly)}`, 'hl', 2) + H(lx, ly, 18) + X(lx, ly, s, { k: 6, l: 24, g: 10 }) : '')
   + T(416, 90, 'source laser', 416, 60) + T(120, 36, 'miroir qui pivote', mx - 24, my - 6) + T(90, 100, 'lentille', mx - 30, 92) + (t > .8 ? T(440, 176, 'code', iso(150, 90)[0], iso(150, 90)[1]) : '');
 } });
}
