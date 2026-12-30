/* f-composites.js — des fibres pour la résistance, une résine pour les tenir. */
{ const { C, n, R, O, E, D, L, G, NT, op, Hx, DC, RC, rd, U, u, mix, cyc, va, rnd, PI, pol, V, W, T, Z, Zv, H, X, Q, cop, dents, fla, onde, te, froid, vis, boulon, sol, clip, louche } = window.K;
const P = o => window.PROCEDES.push(Object.assign({ f: 'composites' }, o));
/* moule ouvert en forme de coque : hauteur du moule en x (y vers le bas) */
const M0 = x => { const a = Math.abs(x - 240); return a > 170 ? 152 : a > 128 ? 152 : a > 88 ? mix(228, 152, u(a, 88, 128)) : 228; };
const ligne = (d, x0 = 82, x1 = 398) => { let s = ''; for (let x = x0; x <= x1; x += 4) s += (s ? 'L' : 'M') + x + ' ' + n(M0(x) - d); return s; };
const moule = () => DC(ligne(0, 64, 416) + 'V268H64Z', 'o');
/* un pli de tissu : bande bleue quadrillée, sèche (claire) ou imprégnée */
const pli = (d, w, sec, x1 = 398) => L(ligne(d, 82, x1), C.n, w + 1.6, 'stroke-linecap="butt"') + L(ligne(d, 82, x1), sec ? 'pl' : 'p', w, 'stroke-linecap="butt"') + L(ligne(d, 82, x1), sec ? 'pd' : C.pf, w * .5, 'stroke-dasharray="3 4" stroke-linecap="butt" opacity=".7"');

P({ id: 'contact', n: 'Moulage au contact', a: 'stratification à la main, hand lay-up', k: 1,
 q: 'On pose des tissus de verre dans un moule et on les imbibe de résine au rouleau.',
 d: 10, v: .5,
 s: [[0, 'On cire le moule pour que rien ne colle, puis on applique une couche de finition : le gel-coat.'], [.14, 'On pose un premier tissu de fibres.'], [.24, 'On l’imbibe de résine liquide et on chasse les bulles avec un rouleau.'], [.4, 'On recommence, pli après pli, jusqu’à l’épaisseur voulue.'], [.8, 'La résine durcit toute seule grâce à un catalyseur. On démoule la coque.']],
 ex: 'Coques de bateaux, piscines, carrosseries spéciales, réparations',
 m: 'co', fo: 'coq', qt: 'up', px: 1, ou: 1,
 oui: ['Moule simple, très grandes pièces', 'Idéal pour l’unité et la réparation'], non: ['Une seule face lisse', 'Résultat qui dépend de la personne', 'Vapeurs de résine à aspirer'],
 be: ['Donne une grande dépouille et de grands rayons : le tissu n’aime pas les angles.', 'Précise l’ordre et la direction des plis : la pièce n’est résistante que dans le sens des fibres.'],
 cf: [['infusion', 'En infusion, le vide aspire la résine : pièce plus légère et plus propre.'], ['projection-simultanee', 'Au pistolet, plus rapide, mais moins résistant.']], src: 'cuk cw',
 dessin(t, s) {
  const gc = U(t, .02, .13), N = 3, z = U(t, .15, .78) * N, i = Math.min(N - 1, Math.floor(z)), q = z - i, pose = u(q, 0, .3), rl = U(q, .4, .96), dem = u(t, .86, .97), x = mix(100, 380, rl), act = t > .15 && t < .78; let g = '';
  for (let j = 0; j < (act ? i : t >= .78 ? N : 0); j++) g += pli(9 + j * 9, 8, false); if (act) g += G(`translate(0 ${n(-(1 - pose) * 90)})`, pli(9 + i * 9, 8, true)) + (rl > 0 ? pli(9 + i * 9, 8, false, 82 + Math.floor((x - 82) / 4) * 4) : '');
  return sol(276) + moule() + G(`translate(0 ${n(-dem * 70)})`, gc > 0 ? L(ligne(3, 82, 82 + Math.floor(316 * gc / 4) * 4), 'a', 5) : '', g)
   + (act && q > .38 ? G(`translate(${n(x)} ${n(M0(x) - 16 - i * 9 - 11)})`, O(0, 0, 11, 's'), G(`rotate(${n(x * 5)})`, L('M-7 0H7M0 -7V7', 'sd', 2)), L('M0 0L34 -56L30 -96', 'od', 5)) + [0, 1, 2].map(j => O(x + 26 + j * 5, M0(x) - 60 + cyc(s * 2 + j / 3, 1) * 40, 2.6, 'a', NT)).join('') : '')
   + (t < .15 ? T(240, 100, 'gel-coat', 240, 224) : t < .8 ? (act && q > .38 ? T(400, 60, 'rouleau', x + 30, M0(x) - 90) : '') + T(90, 100, 'tissu de verre', 128, 148 - (act ? (1 - pose) * 60 : 0)) : T(240, 80, 'coque', 240, 200 - dem * 70)) + T(110, 256, 'moule');
 } });

P({ id: 'projection-simultanee', n: 'Projection simultanée', a: 'spray-up',
 q: 'Un pistolet coupe un fil de verre en petits bouts et les projette avec la résine.',
 d: 8, v: .5,
 s: [[0, 'Le moule est ciré et couvert de gel-coat.'], [.1, 'Le pistolet hache le fil de verre et souffle fibres et résine ensemble.'], [.72, 'On passe un rouleau pour tasser et chasser les bulles.'], [.88, 'On laisse durcir et on démoule.']],
 ex: 'Baignoires, bacs, citernes, façades, coques simples',
 m: 'co', fo: 'coq', qt: 'up', px: 1, ou: 1,
 oui: ['Rapide, peu cher, formes compliquées'], non: ['Fibres courtes et en désordre : moins solide', 'Épaisseur irrégulière, vapeurs'],
 be: ['Pour une coque peu chargée. Sinon, choisis des tissus.'],
 cf: [['contact', 'Au contact, on pose des tissus entiers.']], src: 'cuk',
 dessin(t, s) {
  const k = U(t, .1, .72), N = 4, z = k * N, i = Math.min(N - 1, Math.floor(z)), q = z - i, dr = i % 2, x = dr ? mix(386, 94, q) : mix(94, 386, q), e = 6, act = t > .1 && t < .72, gx = mix(150, 330, (x - 94) / 292), gy = 66; let g = '';
  for (let j = 0; j <= i; j++) { if (j < i || !act) { if (t > .1) g += L(ligne(5 + j * e), 'p', e + .5, 'stroke-linecap="butt"'); } else g += L(dr ? ligne(5 + j * e, 82 + Math.floor((x - 82) / 4) * 4, 398) : ligne(5 + j * e, 82, 82 + Math.floor((x - 82) / 4) * 4), 'p', e + .5, 'stroke-linecap="butt"'); }
  const poils = t > .1 ? Array.from({ length: 120 }, (_, j) => { const xx = 86 + rnd(j) * 306, li = Math.floor(rnd(j + 7) * N), ok = li < i || !act || (dr ? xx > x : xx < x) && li === i; return ok ? G(`translate(${n(xx)} ${n(M0(xx) - 5 - li * e)}) rotate(${n(rnd(j + 3) * 180)})`, L('M-6 0H6', 'pl', 1.4)) : ''; }).join('') : '';
  const ang = Math.atan2(M0(x) - gy, x - gx) * 180 / PI, L2 = Math.hypot(M0(x) - gy, x - gx);
  return sol(276) + moule() + L(ligne(2), 'a', 4) + g + poils + (act ? G(`translate(${n(gx)} ${gy}) rotate(${n(ang)})`, Array.from({ length: 26 }, (_, j) => { const q2 = cyc(s * 2 + j / 26, 1), yy = (rnd(j) - .5) * 60 * q2; return j % 2 ? G(`translate(${n(26 + q2 * (L2 - 26))} ${n(yy)}) rotate(${n(rnd(j) * 180)})`, L('M-5 0H5', 'pl', 1.8)) : O(26 + q2 * (L2 - 26), yy, 2.2, 'a', NT); }).join(''), D('M-26 -11H14L26 -5V5L14 11H-26Z', 'o'), R(-30, 8, 14, 40, 'b', 4)) + L(`M${n(gx - 10)} ${gy - 8}Q${n(gx - 30)} 20 60 14`, 'pl', 2.4) + L(`M${n(gx - 20)} ${gy + 4}Q${n(gx + 30)} -10 420 10`, 'a', 4) : '') + (t > .72 && t < .88 ? G(`translate(${n(mix(100, 380, U(t, .72, .88)))} ${n(M0(mix(100, 380, U(t, .72, .88))) - 40)})`, O(0, 0, 10, 's'), L('M0 0L30 -60', 'od', 5)) : '')
   + (act ? T(56, 40, 'fil de verre') + T(430, 40, 'résine') : '') + T(110, 256, 'moule') + (act ? T(gx > 240 ? 130 : 370, 84, 'pistolet', gx, gy) : '');
 } });

P({ id: 'infusion', n: 'Infusion sous vide', a: 'vacuum infusion, VARTM', k: 1,
 q: 'Les tissus secs sont enfermés dans un sac ; le vide les plaque et aspire la résine à travers.',
 d: 10, v: .52,
 s: [[0, 'On empile tous les tissus secs dans le moule, sans se presser.'], [.12, 'On ferme avec un film étanche, collé tout autour. La pompe fait le vide : le film écrase la pile.'], [.34, 'On ouvre l’arrivée de résine. Elle avance dans les fibres, visible à travers le film.'], [.8, 'Quand tout est imbibé, on ferme et on laisse durcir sous vide.']],
 ex: 'Pales d’éoliennes, coques de bateaux, carénages, pièces de compétition',
 m: 'co', fo: 'coq', qt: 'up', px: 1, ou: 1,
 oui: ['Beaucoup de fibres, peu de résine : léger et solide', 'Peu de vapeurs, très grandes pièces'], non: ['Consommables jetés à chaque fois', 'Une fuite d’air et la pièce est perdue'],
 be: ['Prévois où entre la résine et où sort l’air : le trajet doit rester court.'],
 cf: [['rtm', 'En RTM, un moule rigide des deux côtés et de la pression.'], ['autoclave', 'En autoclave, les tissus sont déjà imprégnés.']], src: 'cuk cw',
 dessin(t, s) {
  const sac = u(t, .12, .32), k = U(t, .36, .8), x = 90 + k * 300, xi = 82 + Math.floor((x - 82) / 4) * 4, e = mix(11, 7, sac), dst = mix(40, 12, sac);
  return sol(276) + moule() + [0, 1, 2].map(j => pli(6 + j * e, e - 1, true)).join('') + (k > 0 ? [0, 1, 2].map(j => pli(6 + j * e, e - 1, false, Math.min(398, xi))).join('') : '') + (t > .1 ? L(ligne(6 + 3 * e + (1 - sac) * 24, 70, 410), 'e', 2.8) + [72, 408].map(q => R(q - 7, 140, 14, 14, 'a', 2)).join('') : '')
   + R(20, 60, 52, 62, 'o', 4) + D(rd(25, mix(70, 104, k), 42, mix(47, 13, k)), 'a', NT) + L('M46 122V136Q46 146 62 146L92 140', k > 0 && k < 1 ? 'a' : 'od', 5) + L('M390 140L418 146Q434 146 434 130V108', 'od', 5) + O(434, 84, 25, 'b') + G(`translate(434 84) rotate(${n(t > .12 ? s * 300 : 0)})`, L('M-15 0H15M0 -15V15', 'ol', 4)) + (t > .12 ? [0, 1, 2].map(j => { const q = cyc(s + j / 3, 1); return O(mix(396, 434, q), mix(141, 112, q * q), 2.6, 'e', NT); }).join('') : '')
   + (sac > .4 ? [150, 200, 240, 280, 330].map((q, j) => V(q, M0(q) - 74 + va(s + j * .1, 1.2) * 5, q, M0(q) - 36, 'e', 2.6)).join('') : '') + (k > 0 && k < 1 ? V(Math.max(70, x - 40), M0(x) - 86, Math.min(410, x + 6), M0(x) - 86, 'a', 3) : '')
   + T(46, 46, 'résine') + T(434, 46, 'pompe à vide') + (t < .12 ? T(240, 130, 'tissus secs', 240, 210) : T(240, 60, 'film étanche', 240, M0(240) - 28)) + T(110, 256, 'moule');
 } });

P({ id: 'rtm', n: 'Injection de résine sur fibres', a: 'RTM, resin transfer moulding',
 q: 'Les fibres sèches attendent dans un moule fermé ; on y injecte la résine sous pression.',
 d: 9, v: .55,
 s: [[0, 'On place une préforme : les tissus déjà mis en forme.'], [.16, 'On ferme le moule, rigide des deux côtés.'], [.3, 'La résine est injectée et chasse l’air vers les évents.'], [.72, 'Elle durcit dans le moule chaud. Les deux faces sont lisses et l’épaisseur est exacte.'], [.86, 'On ouvre et on ébavure.']],
 ex: 'Pièces d’avion et d’automobile, pales, cadres, capots techniques',
 m: 'co', fo: 'coq mas', qt: 'pm', px: 2, ou: 2,
 c: [['Pression', '10 à 20 bar ; 30 à 120 bar en version rapide', 'cuk'], ['Quantité', '100 à 10 000 pièces par an', 'cuk']],
 oui: ['Deux belles faces, cotes régulières'], non: ['Moule rigide et cher', 'Zones sèches possibles si la résine contourne les fibres'],
 be: ['Garde une épaisseur régulière : la résine suit le chemin le plus facile.'],
 cf: [['infusion', 'Un seul moule rigide et un film, avec le vide seul.'], ['injection', 'L’injection plastique n’a pas de fibres longues.']], src: 'cuk',
 dessin(t, s) {
  const fe = u(t, .1, .24) * (1 - u(t, .86, .97)), k = U(t, .3, .7), cu = U(t, .72, .85), dy = -(1 - fe) * 78, cav = 'M96 214V178Q96 156 118 156H190L206 128H274L290 156H362Q384 156 384 178V214H366V182Q366 174 358 174H280L264 146H216L200 174H122Q114 174 114 182V214Z', demi = U(k, 0, 1), sort = u(t, .9, .99);
  const trame = clip(cav, Array.from({ length: 60 }, (_, i) => L(`M${80 + i * 5.4} 120L${74 + i * 5.4} 220`, 'pd', 1.3)).join('') + [130, 138, 146, 154, 162, 170].map(y => L(`M80 ${y}H400`, 'pd', 1, 'opacity=".5"')).join(''));
  return sol() + DC('M60 214H114V182Q114 174 122 174H200L216 146H264L280 174H358Q366 174 366 182V214H420V266H60Z', 'o') + G(`translate(0 ${n(-sort * 34)})`, D(cav, 'pl'), k > 0 ? clip(cav, D(rd(240 - 150 * demi, 110, 300 * demi, 120), 'p', NT)) : '', trame, L(cav, C.n, 1.4)) + G(`translate(0 ${n(dy)})`, DC('M60 214H96V178Q96 156 118 156H190L206 128H274L290 156H362Q384 156 384 178V214H420V78H60Z', 'o'), R(232, 52, 16, 78, 'f', 0, NT), k > 0 && k < 1 ? R(236, 40, 8, 90, 'a', 0, NT) : '', [104, 376].map(x => R(x - 4, 78, 8, 100, 'f', 0, NT)).join(''), D('M222 30H258L250 54H230Z', 'b'))
   + (k > .1 && k < .95 ? [104, 376].map((x, j) => [0, 1].map(m => { const q = cyc(s * 1.4 + m / 2, 1); return O(x, mix(150, 60, q), 3, 'e', NT); }).join('')).join('') : '') + (k > 0 && k < 1 ? V(240, 6, 240, 32) : '') + (cu > 0 && cu < 1 ? onde(80, 250, 30, s) + onde(400, 250, 30, s) : '')
   + (t < .3 ? T(400, 130, 'fibres sèches', 350, 164) : t < .72 ? T(310, 34, 'résine', 250, 44) + T(66, 44, 'air', 102, 66) : '') + T(424, 60, fe > .9 ? 'moule fermé' : '');
 } });

P({ id: 'autoclave', n: 'Drapage de pré-imprégnés et autoclave', a: 'prepreg, autoclave', k: 1,
 q: 'Des tissus déjà imprégnés de résine sont empilés à la main ou au robot, puis cuits sous pression dans un grand four.',
 d: 11, v: .62,
 s: [[0, 'Les rouleaux de tissu pré-imprégné sortent du congélateur : la résine attend la chaleur pour durcir.'], [.08, 'On découpe et on empile les plis, chacun avec sa direction de fibres.'], [.4, 'On enferme le tout dans un sac sous vide.'], [.54, 'Dans l’autoclave, l’air chaud appuie très fort : plus de bulles, plus de résine en trop.'], [.88, 'On obtient les pièces en carbone les plus légères et les plus solides.']],
 ex: 'Ailes et fuselages d’avions, châssis de Formule 1, mâts, vélos haut de gamme',
 m: 'co', fo: 'coq', qt: 'up', px: 2, ou: 1,
 c: [['Température', '120 à 180 °C', 'cuk'], ['Pression', '2 à 6 bar', 'cuk']],
 oui: ['Meilleures performances possibles', 'Quantité de résine parfaitement réglée'], non: ['Matière chère, à garder au froid', 'Plusieurs heures de cuisson, autoclave rare'],
 be: ['Équilibre et symétrise les plis de part et d’autre du milieu : sinon la pièce se vrille en refroidissant.', 'Isole le carbone de l’aluminium : au contact, l’aluminium se corrode.'],
 cf: [['infusion', 'Moins cher, un peu moins performant.'], ['placement-fibres', 'Un robot peut poser les plis.']],
 li: [['materiaux/index.html', 'Le carbone et les autres composites']], src: 'cuk cw',
 dessin(t, s) {
  if (t < .5) { const N = 5, z = U(t, .08, .38) * N, i = Math.min(N, Math.floor(z)), q = z - i, dirs = ['0°', '45°', '90°', '−45°', '0°'], hach = [[1, 0], [.7, .7], [0, 1], [.7, -.7], [1, 0]], sac = u(t, .4, .48), iso = (y) => `M70 ${y}L170 ${y - 64}H410L310 ${y}Z`;
   const feuille = (j, y) => { const [a, b] = hach[j]; let l = ''; for (let m = -30; m < 60; m++) { const px = m * 12, x0 = px, y0 = 0; const f = (u1, v1) => [70 + u1 + v1 * 1.56, y - v1]; const P0 = a === 0 ? f(px, 0) : b === 0 ? f(0, m * 6) : b > 0 ? f(px, 0) : f(px, 64), P1 = a === 0 ? f(px, 64) : b === 0 ? f(240, m * 6) : b > 0 ? f(px + 64 * 1, 64) : f(px + 64, 0); l += `M${n(P0[0])} ${n(P0[1])}L${n(P1[0])} ${n(P1[1])}`; } return D(iso(y), 'pd') + clip(iso(y), L(l, 'pl', 1.6, 'opacity=".8"')) + D(iso(y), 'none', `stroke="${C.n}" stroke-width="1.4"`); };
   return sol(286) + D('M40 262L160 180H440L320 262V280H40Z', 'o') + D('M320 262L440 180V198L320 280Z', 'od') + Array.from({ length: Math.min(N, i + (i < N ? 1 : 0)) }, (_, j) => { const y = 252 - j * 8; return j < i ? feuille(j, y) : G(`translate(0 ${n(-(1 - u(q, 0, .7)) * 110)})`, op(U(q, 0, .15), feuille(j, y))); }).join('') + (sac > 0 ? op(sac * .5, D('M50 258L160 176H430L322 258Z', 'e')) + op(sac, L('M50 258L160 176H430L322 258Z', 'e', 3)) : '')
    + T(400, 60, i < N && t > .08 ? `pli à ${dirs[i]}` : t < .4 ? '' : 'sac sous vide', 300, i < N ? 150 : 200) + T(96, 60, 'plis pré-imprégnés') ; }
  const ch = u(t, .54, .64) * (1 - u(t, .86, .95)), pr = ch, ent = u(t, .5, .56);
  return sol() + R(50, 40, 380, 210, 'o', 100) + R(68, 58, 344, 174, 'f', 84) + R(68, 58, 344, 174, 'h', 84, `stroke="none" opacity="${n(ch * .26)}"`) + D('M96 250H132V272H96ZM348 250H384V272H348Z', 'b') + R(100, 196, 280, 8, 'od') + G(`translate(${n((1 - ent) * -300)} 0)`, D('M140 196V176Q240 116 340 176V196Z', 'o'), L('M140 172Q240 112 340 172', C.n, 14), L('M140 172Q240 112 340 172', 'p', 11), L('M140 172Q240 112 340 172', C.pf, 6, 'stroke-dasharray="4 5"'), L('M130 190V166Q240 100 350 166V190', 'e', 2.4)) + G(`translate(394 146) rotate(${n(s * 300)})`, L('M-3 -22H3L0 0ZM-3 22H3L0 0ZM-22 -3V3L0 0ZM22 -3V3L0 0Z', 'od', 4))
   + (pr > .2 ? [[160, 92, 168, 134], [200, 78, 205, 116], [240, 74, 240, 108], [280, 78, 275, 116], [320, 92, 312, 134], [96, 170, 128, 178], [372, 200, 352, 184]].map(([a, b, c, d]) => V(a, b, c, d, 'e', 3)).join('') : '') + (ch > .3 ? onde(110, 130, 40, s) + onde(362, 130, 40, s) : '')
   + `<rect x="196" y="6" width="88" height="30" rx="6" fill="${C.f}" stroke="#fff" stroke-width="2"/>` + `<g class="et"><text x="240" y="27" text-anchor="middle">${Math.round(mix(20, 180, ch) / 5) * 5} °C</text></g>` + T(66, 30, 'autoclave', 100, 70) + T(424, 284, 'pièce en carbone', 330, 176);
 } });

P({ id: 'enroulement', n: 'Enroulement filamentaire', a: 'filament winding',
 q: 'Un mandrin tourne et un chariot va et vient : le fil de carbone ou de verre s’enroule en croisant ses couches.',
 d: 10, v: .55,
 s: [[0, 'Les fibres sortent des bobines et traversent un bain de résine.'], [.08, 'Le mandrin tourne pendant que le chariot se déplace. Le rapport des deux vitesses règle l’angle du fil.'], [.5, 'Les couches se croisent : la pièce résiste à la pression dans toutes les directions utiles.'], [.92, 'On cuit, puis on retire le mandrin, ou on le garde comme doublure étanche.']],
 ex: 'Bouteilles à gaz, réservoirs d’hydrogène, tubes, mâts, cannes à pêche',
 m: 'co', fo: 'rev cre', qt: 'upm', px: 1, ou: 1,
 oui: ['Fibres continues, placées exactement où il faut', 'Automatique, peu de chutes'], non: ['Formes convexes autour d’un axe', 'Extérieur rugueux'],
 be: ['Pour un tube sous pression, l’enroulement proche de 55° équilibre les efforts en long et en travers.'],
 cf: [['pultrusion', 'La pultrusion fait des profils droits à fibres surtout longues.']], src: 'wk:Filament_winding cw',
 dessin(t, s) {
  const k = U(t, .08, .92), pas = 7, z = k * pas, i = Math.min(pas - 1, Math.floor(z)), q = z - i, dr = i % 2, x0 = 130, x1 = 350, w = x1 - x0, y = 110, r = 58, xc = dr ? mix(x1, x0, q) : mix(x0, x1, q), a = s * 2.2; const f = (m, sens) => { let d = ''; for (let j = 0; j < 9; j++) { const b0 = (j * 40 + m * 22) % 360, x2 = x0 - 60 + ((j * 38 + m * 13 + (sens ? a * 60 : a * 60)) % (w + 120)); d += sens ? `M${n(x2)} ${y - r}L${n(x2 - 46)} ${y + r}` : `M${n(x2 - 46)} ${y - r}L${n(x2)} ${y + r}`; } return d; };
  const corps = `M${x0} ${y - r}H${x1}Q${x1 + 44} ${y - r} ${x1 + 50} ${y}Q${x1 + 44} ${y + r} ${x1} ${y + r}H${x0}Q${x0 - 44} ${y + r} ${x0 - 50} ${y}Q${x0 - 44} ${y - r} ${x0} ${y - r}Z`;
  const cl = (m) => { const plein = m < i; return plein ? corps : m > i ? '' : dr ? rd(xc, y - r - 4, 400, 2 * r + 8) : rd(0, y - r - 4, xc, 2 * r + 8); };
  return R(20, y - 9, 440, 18, 'ov') + R(6, y - 44, 26, 88, 'b', 3) + R(448, y - 44, 26, 88, 'b', 3) + D(corps, 'ov') + clip(corps, Array.from({ length: i + 1 }, (_, m) => t > .08 ? clip(cl(m), D(corps, m % 2 ? 'p' : 'pd', `stroke="none" opacity=".55"`), L(f(m, m % 2), m % 2 ? 'pl' : 'p', 6, 'opacity=".95"')) : '').join('')) + D(corps, 'none', `stroke="${C.n}" stroke-width="1.6"`)
   + L(`M20 232H460`, 'b', 9) + (t < .93 ? L(`M${n(xc)} 214L${n(xc)} ${y + r - 2}`, 'p', 5) : '') + G(`translate(${n(xc)} 226)`, R(-32, -14, 64, 30, 'o', 3), D('M-24 -10H24V4H-24Z', 'a', NT), R(-7, -20, 14, 10, 'od', 2)) + L(`M${n(xc)} 240Q${n(mix(xc, 240, .5))} 276 250 274`, 'pl', 3) + [0, 1, 2].map(j => O(210 + j * 38, 276, 15, 'p') + O(210 + j * 38, 276, 5, 'od')).join('')
   + W(410, y, 12, -110, 110, 'm', 36) + V(xc > 300 ? xc - 50 : xc + 50, 214, xc > 300 ? xc - 50 + (dr ? -40 : 40) : xc + 50 + (dr ? -40 : 40), 214) + T(240, 30, 'mandrin', 240, y - r + 6) + T(xc > 240 ? 90 : 390, 196, 'bain de résine', xc, 220) + T(400, 284, 'bobines de fibre', 300, 276, 'm');
 } });

P({ id: 'pultrusion', n: 'Pultrusion', a: 'pultrusion',
 q: 'On tire des fibres imbibées de résine à travers une filière chaude : il sort un profilé composite sans fin.',
 d: 9, v: .55,
 s: [[0, 'Des dizaines de fils se déroulent de leurs bobines.'], [.12, 'Ils passent dans un bain de résine.'], [.34, 'La filière chaude leur donne la forme et durcit la résine.'], [.6, 'Des chenilles tirent le profilé. Une scie le coupe à longueur.']],
 ex: 'Échelles isolantes, manches d’outils, caillebotis, tiges, montants de tentes',
 m: 'co', fo: 'pro', qt: 'mg', px: 2, ou: 2,
 oui: ['Profils très résistants en long, légers et isolants', 'Production continue'], non: ['Section constante', 'Moins solide en travers'],
 be: ['Perce avec prudence : un trou coupe les fibres. Répartis l’effort avec une plaque.'],
 cf: [['extrusion', 'En extrusion, on pousse ; ici on tire.'], ['enroulement', 'Pour des tubes qui tiennent la pression.']], src: 'cw wk:Pultrusion',
 dessin(t, s) {
  const y = 150, k = U(t, .06, .7), tete = mix(60, 480, k), def = -s * 60; const fils = [-3, -2, -1, 0, 1, 2, 3].map(i => { const y0 = y + i * 34, d = `M40 ${y0}L120 ${y + i * 12}L144 ${y + i * 9 + 14}L196 ${y + i * 9 + 14}L226 ${y + i * 5}H262`; return clip(rd(0, 0, Math.min(tete, 262), 300), L(d, 'pl', 3.4) + `<path d="${d}" fill="none" stroke="${C.pd}" stroke-width="1.6" stroke-dasharray="6 8" stroke-dashoffset="${n(def)}"/>`) + O(30, y0, 13, 'p') + O(30, y0, 5, 'od'); }).join('');
  return sol() + fils + D('M124 150H216V214H124Z', 'a', 'stroke="none" opacity=".6"') + L('M120 142V218H220V142', 'o', 6) + O(144, 150, 9, 'od') + O(196, 150, 9, 'od') + (tete > 262 ? R(262, y - 20, Math.min(480, tete) - 262, 40, 'p') + L(`M262 ${y - 9}H${n(Math.min(480, tete))}M262 ${y}H${n(Math.min(480, tete))}M262 ${y + 9}H${n(Math.min(480, tete))}`, 'pl', 1.6, `stroke-dasharray="14 8" stroke-dashoffset="${n(def)}"`) : '') + DC(`M250 ${y - 58}H336V${y - 20}H262L250 ${y - 28}Z`, 'od') + DC(`M250 ${y + 58}H336V${y + 20}H262L250 ${y + 28}Z`, 'od') + [270, 294, 318].map(x => O(x, y - 40, 5, 'h') + O(x, y + 40, 5, 'h')).join('')
   + [-1, 1].map(q => { const cy = y + q * 36; return R(362, cy - 15, 66, 30, 'od', 15) + `<rect x="365" y="${cy - 12}" width="60" height="24" rx="12" fill="none" stroke="${C.ol}" stroke-width="3" stroke-dasharray="6 5" stroke-dashoffset="${n(q * s * 40)}"/>` + O(377, cy, 6, 'o') + O(413, cy, 6, 'o'); }).join('') + (tete >= 480 ? O(454, y - 56 + Math.sin(s * 2) * 14, 20, 'o', `stroke="${C.n}" stroke-width="1.4" stroke-dasharray="4 2"`) : '') + V(376, 82, 420, 82)
   + T(56, 24, 'bobines de fibres') + T(170, 240, 'bain de résine') + T(294, 74, 'filière chaude', 294, 94) + T(394, 220, 'tirage') + T(420, 262, 'profilé', 440, 168);
 } });

P({ id: 'smc', n: 'Compression de SMC et BMC', a: 'sheet moulding compound',
 q: 'Des feuilles de résine et de fibres courtes sont pressées dans un moule chaud en une ou deux minutes.',
 d: 8, v: .5,
 s: [[0, 'On découpe des morceaux de feuille prête à mouler, comme une pâte.'], [.18, 'La presse ferme le moule chaud. La pâte coule et remplit nervures et bossages.'], [.45, 'La chaleur durcit la résine.'], [.78, 'On ouvre : la pièce est rigide, avec deux belles faces.']],
 ex: 'Coffrets électriques, capots, hayons, trappes, sièges de bus',
 m: 'co td', fo: 'coq mas', qt: 'mg', px: 2, ou: 3,
 c: [['Quantité', 'Plutôt au-delà de 10 000 pièces', 'cw'], ['Température', '121 à 262 °C', 'cw'], ['Durée', '30 à 150 s', 'cw']],
 oui: ['Cadence élevée pour un composite', 'Isolant, tient la chaleur, ne rouille pas'], non: ['Moule en acier cher', 'Fibres courtes : moins solide qu’un tissu'],
 be: ['Un coffret électrique extérieur est un bon candidat : isolant et solide.', 'Applique les règles du plastique moulé : dépouille, congés, nervures.'],
 cf: [['compression', 'Même presse, sans fibres.'], ['injection', 'Le BMC, en vrac, s’injecte aussi.']], src: 'cw',
 dessin(t, s) {
  const k = u(t, .18, .42) * (1 - u(t, .78, .92)), et = U(t, .3, .44), cu = U(t, .45, .74), sort = u(t, .9, .99), cav = 'M116 148H364V214H350V164H290V188H280V164H200V188H190V164H130V214H116Z', yh = -(1 - k) * 96;
  const p2 = clip(cav, D(rd(240 - mix(60, 130, et), 140, 2 * mix(60, 130, et), 30 + et * 60), te('a', 'p', cu), NT), Array.from({ length: 70 }, (_, i) => { const x = 240 + (rnd(i) - .5) * 2 * mix(60, 130, et), y = 146 + rnd(i + 9) * (20 + et * 48); return G(`translate(${n(x)} ${n(y)}) rotate(${n(rnd(i + 3) * 180)})`, L('M-6 0H6', 'pl', 1.4)); }).join(''));
  return sol() + DC('M84 214H130V164H190V188H200V164H280V188H290V164H350V214H396V262H84Z', 'o') + [110, 175, 240, 305, 370].map(x => O(x, 236, 5.4, 'h')).join('') + (t < .3 ? [0, 1, 2].map(i => R(186 + i * 4, 156 - i * 9, 100 - i * 6, 8, 'a', 1) + Array.from({ length: 7 }, (_, j) => L(`M${196 + i * 4 + j * 12} ${158 - i * 9}l7 4`, 'pl', 1.3)).join('')).join('') : G(`translate(0 ${n(-sort * 40)})`, p2, t > .78 ? L(cav, C.n, 1.5) : '')) + G(`translate(0 ${n(yh)})`, DC('M84 214H116V148H364V214H396V92H84Z', 'o'), [110, 175, 240, 305, 370].map(x => O(x, 116, 5.4, 'h')).join(''), R(70, 70, 340, 22, 'b', 3), R(200, -80, 80, 150, 'bh'))
   + (t < .42 ? V(440, 60, 440, 112) : t > .78 && t < .92 ? V(440, 112, 440, 60) : '') + (t < .3 ? T(60, 150, 'feuilles SMC', 190, 158) : '') + (cu > 0 && cu < 1 ? onde(60, 200, 40, s) + onde(420, 200, 40, s) : '') + (sort > .3 ? T(240, 70, '') + T(430, 170, 'coffret', 360, 170 - sort * 40) : '') + T(100, 288, 'moule chaud');
 } });

P({ id: 'placement-fibres', n: 'Placement automatisé de fibres', a: 'AFP, ATL',
 q: 'Un robot colle des rubans de carbone côte à côte, sur une forme courbe, avec une précision de machine.',
 d: 8, v: .55,
 s: [[0, 'La tête du robot porte plusieurs bobines de ruban étroit.'], [.08, 'Une lampe ou un laser chauffe le ruban, un rouleau l’appuie sur le pli précédent.'], [.5, 'La tête coupe et relance chaque ruban séparément : presque aucune chute.'], [.92, 'La pièce part en cuisson, souvent en autoclave.']],
 ex: 'Fuselages, longerons, voilures d’avions récents',
 m: 'co', fo: 'coq', qt: 'upm', px: 2, ou: 1,
 oui: ['Grandes pièces, fibres orientées au degré près'], non: ['Machine très chère, réservée à l’aéronautique'],
 be: ['Le robot sait courber un peu les fibres pour contourner un trou : l’effort passe mieux.'],
 cf: [['autoclave', 'Drapage à la main, puis même cuisson.'], ['enroulement', 'L’enroulement garde la fibre tendue autour d’un axe.']], src: 'cw',
 dessin(t, s) {
  const N = 4, z = U(t, .08, .92) * N, i = Math.min(N - 1, Math.floor(z)), q = z - i, f = x => 232 - 70 * Math.sin((x - 40) / 400 * PI), act = t > .08 && t < .92, x = mix(70, 410, Math.min(1, q * 1.15)), li = (d, a, b) => { let r = ''; for (let xx = a; xx <= b; xx += 5) r += (r ? 'L' : 'M') + n(xx) + ' ' + n(f(xx) - d); return r; }, y = f(x) - 6 - i * 6, an = Math.atan2(f(x + 4) - f(x - 4), 8) * 180 / PI;
  return sol(284) + DC(li(0, 40, 440) + 'V270H40Z', 'o') + Array.from({ length: act ? i : t < .08 ? 0 : N }, (_, j) => L(li(3 + j * 6, 70, 410), C.n, 7) + L(li(3 + j * 6, 70, 410), j % 2 ? 'pd' : 'p', 5.6)).join('') + (act ? L(li(3 + i * 6, 70, 70 + Math.floor((x - 70) / 5) * 5), C.n, 7) + L(li(3 + i * 6, 70, 70 + Math.floor((x - 70) / 5) * 5), i % 2 ? 'pd' : 'p', 5.6) : '')
   + G(`translate(${n(act ? x : 420)} ${n(act ? y : 120)}) rotate(${n(act ? an : 0)})`, D('M-30 -30L-14 -84H44L52 -34L16 -14H-14Z', 'b'), O(0, -13, 13, 'od'), G(`rotate(${n(x * 4)} 0 -13)`, L('M-7 -13H7', 'ol', 2.6)), O(-2, -104, 17, 'p'), O(32, -104, 17, 'p'), O(-2, -104, 5, 'od'), O(32, -104, 5, 'od'), L('M-18 -100L10 -40L14 -13', 'p', 3.4), act ? D('M52 -44L20 -2L34 0Z', 'hl', 'stroke="none" opacity=".75"') + H(18, -2, 16, .9) : '', L('M14 -84L40 -190', 'od', 18))
   + (act ? V(x > 300 ? x - 110 : x + 70, 60, x > 300 ? x - 60 : x + 120, 60) : '') + T(x > 240 ? 90 : 400, 34, 'bobines de ruban', x, Math.max(10, y - 106)) + T(x > 240 ? 90 : 410, 104, 'chauffage', x + 34, y - 26) + T(240, 256, 'moule');
 } });
}
