/* f-plasturgie.js — donner sa forme à un plastique ramolli par la chaleur, ou à une résine liquide. */
{ const { C, n, R, O, E, D, L, G, NT, op, Hx, DC, RC, rd, U, u, mix, cyc, va, rnd, PI, pol, V, W, T, Z, Zv, H, X, Q, cop, dents, fla, onde, te, froid, vis, boulon, sol, clip, louche } = window.K;
const P = o => window.PROCEDES.push(Object.assign({ f: 'plasturgie' }, o));
/* le fourreau chauffé et sa vis : les granulés entrent à gauche, le plastique fondu sort à droite. av = recul de la vis */
const four = (x0, x1, y, tour, av, s, tr = 1) => { const w = x1 - x0; let m = ''; for (let i = 0; i < 12; i++) m += R(x0 + i * w / 12, y - 15, w / 12 + .6, 30, te('p', 'h', Math.min(1, Math.max(0, (i - 1.5) / 7))), 0, NT);
  return R(x0 - 22, y - 34, 22, 68, 'bh', 3) + R(x0, y - 25, w, 50, 'o', 2) + clip(rd(x0, y - 15, w, 30), R(x0, y - 15, w, 30, 'f', 0, NT), m, vis(x0 - 40 + av, y - 14, w + 26, 28, 24, tour)) + [.36, .54, .72, .88].map(q => R(x0 + w * q, y - 33, 20, 8, 'hv', 1) + R(x0 + w * q, y + 25, 20, 8, 'hv', 1)).join('')
   + D(`M${x0 + 8} ${y - 92}H${x0 + 74}L${x0 + 54} ${y - 48}V${y - 24}H${x0 + 30}V${y - 48}Z`, 'b') + D(`M${x0 + 16} ${y - 84}H${x0 + 66}L${x0 + 50} ${y - 48}V${y - 14}H${x0 + 34}V${y - 48}Z`, 'f', NT) + Q(x0 + 20, y - 80, 42, 14, 16, 'p', 3.2) + Q(x0 + 27, y - 66, 28, 14, 14, 'pl', 3.2, 4) + Q(x0 + 35, y - 52, 13, 36, 14, 'p', 3, 9); };

P({ id: 'injection', n: 'Injection plastique', a: 'injection moulding', k: 1,
 q: 'Une vis fait fondre des granulés et les pousse d’un coup dans un moule froid : la pièce sort finie en quelques secondes.',
 d: 12, v: .27,
 s: [[0, 'Les deux moitiés du moule se ferment. Une presse les serre fort, car le plastique va pousser dessus.'], [.12, 'La vis avance comme un piston : le plastique fondu remplit la forme en une ou deux secondes.'], [.28, 'Elle maintient la pression pour compenser le retrait, pendant que la pièce refroidit.'], [.38, 'La vis tourne et recule : elle prépare la dose suivante pendant ce temps.'], [.6, 'Le moule s’ouvre, les éjecteurs poussent la pièce.'], [.86, 'Et on recommence, des centaines de milliers de fois.']],
 ex: 'Capots, boîtiers, bouchons, engrenages, briques de jeu, coffrets de moteurs',
 m: 'th td ca', fo: 'coq cre mas int', qt: 'g', px: 2, ou: 3,
 c: [['Quantité', 'Rentable vers 5 000 pièces ; dès 500 avec un moule simple', 'fl hubI'], ['Précision courante', '±0,25 mm', 'hubI'], ['Délai du moule', '2 à 4 mois', 'fl'], ['Charnière souple', '0,2 à 0,35 mm d’épaisseur', 'hubI']],
 oui: ['Prix à la pièce très bas en grande série', 'Formes très complètes : clips, nervures, textes, charnières'], non: ['Moule très cher et long à faire', 'Une modification du moule se paie cher'],
 be: ['Garde une épaisseur constante, et raidis avec des nervures plus fines que la paroi.', 'Ajoute au moins 1° de dépouille, plus si la paroi est haute ou grainée.', 'Évite les contre-dépouilles, sinon il faut un tiroir. Une fenêtre dans la paroi fait souvent l’affaire.', 'Arrondis tous les angles intérieurs.'],
 cf: [['sous-pression', 'La même idée avec du métal liquide.'], ['thermoformage', 'Le thermoformage part d’une plaque : moule bien moins cher, mais une seule face maîtrisée.'], ['rotomoulage', 'Le rotomoulage fait de grandes pièces creuses, sans pression.']],
 li: [['filaments/index.html', 'Pour quelques pièces : imprimer en 3D']], src: 'hubI fl',
 dessin(t, s) {
  const y = 146, f = t < .1 ? 1 - u(t, 0, .1) : u(t, .6, .7) * (1 - u(t, .9, 1)), dx = f * 96, inj = U(t, .13, .24), dos = U(t, .38, .58), av = t < .13 ? 0 : mix(36 * u(t, .13, .24), 0, dos) , tour = t > .38 && t < .58 ? s * 1.6 : 0, froi = U(t, .3, .56), ej = u(t, .7, .78), ch = U(t, .79, .9);
  const cu = U(inj, 0, .25), k1 = U(inj, .2, .6), k2 = U(inj, .55, 1), col = t > .3 ? froid(froi) : 'h', pc = 'M274 78H330V86H282V206H330V214H274Z';
  const pie = inj > 0 ? (inj < 1 ? R(240, y - 4, 34 * cu, 8, 'h', 0, NT) + R(274, y - 68 * k1, 8, 136 * k1, 'h', 0, NT) + (k2 > 0 ? R(274, 78, 56 * k2, 8, 'h', 0, NT) + R(274, 206, 56 * k2, 8, 'h', 0, NT) : '') : D('M240 142H274V78H330V86H282V206H330V214H274V150H240Z', col, froi >= 1 ? undefined : NT) + (froi >= 1 ? Hx('M240 142H274V78H330V86H282V206H330V214H274V150H240Z') : '')) : '';
  return sol() + R(10, 238, 460, 18, 'b', 3) + four(24, 206, y, tour, av, s) + D(`M206 ${y - 22}L236 ${y - 9}V${y + 9}L206 ${y + 22}Z`, 'o') + R(206, y - 4, 32, 8, t < .6 ? 'h' : 'h', 0, NT) + R(214 - 36 + av, y - 12, 26, 24, 'h', 0, NT) + D(`M${n(178 + av)} ${y - 9}L${n(200 + av)} ${y}L${n(178 + av)} ${y + 9}Z`, 'ol')
   + DC('M232 46H330V78H274V214H330V246H232Z', 'o') + D(rd(232, y - 4, 42, 8), 'f', NT) + [58, 234].map(q => [250, 290].map(x => O(x, q, 4, 'e')).join('')).join('')
   + G(`translate(${n(dx)} 0)`, DC('M330 46H404V246H330V206H282V86H330Z', 'o'), [120, 172].map(q => O(306, q, 4.6, 'e')).join(''), R(404, 60, 14, 172, 'bh'), R(418, 120, 80, 52, 'ov'), [82, 210].map(q => R(330 - ej * -0 + (ej ? -ej * 52 : 0), q - 2.6, 74 + ej * 52, 5.2, 'ol')).join(''))
   + (t < .92 ? G(`translate(${n((t < .6 ? 0 : dx) - ej * 52)} ${n(ch * ch * 170)}) rotate(${n(ch * 24)} 300 146)`, op(1 - U(t, .88, .92), pie)) : '')
   + (inj > 0 && inj < 1 ? V(20, 232, 90, 232) : t > .38 && t < .58 ? V(90, 232, 20, 232) + W(96, y, 8, -110, 110, 'm', 20) : '') + (f > .05 && f < .95 ? (t > .5 ? V(350, 28, 400, 28) : V(400, 28, 350, 28)) : '')
   + T(62, 34, 'granulés', 62, 66) + T(150, 90, 'vis', 140, y) + T(142, 212, 'fourreau chauffé', 142, y + 30) + (t < .6 ? T(276, 34, 'moule', 276, 52) : T(260, 34, 'moitié fixe', 260, 52)) + (ch > 0 && ch < .7 ? T(370, 282, 'pièce') : '');
 } });

P({ id: 'surmoulage', n: 'Surmoulage et bi-injection', a: 'overmoulding, 2K, moulage sur insert',
 q: 'On injecte un second plastique sur une première pièce, ou autour d’un insert en métal : tout sort assemblé.',
 d: 10, v: .62,
 s: [[0, 'Dans la première empreinte, on injecte le corps rigide.'], [.26, 'Le moule tourne ou un robot déplace la pièce : elle arrive dans une empreinte plus grande.'], [.44, 'On injecte par-dessus une matière souple. Elle colle par la chaleur, ou s’accroche dans des trous.'], [.76, 'La poignée sort avec son grip. Aucun collage, aucun montage.']],
 ex: 'Poignées d’outils, brosses à dents, touches de clavier, écrous noyés dans le plastique, connecteurs',
 m: 'th ca', fo: 'mas coq cre', qt: 'g', px: 2, ou: 3,
 oui: ['Supprime un assemblage', 'Grip, joint ou amortisseur intégrés'], non: ['Moule encore plus cher', 'Les deux matières doivent s’accrocher'],
 be: ['Prévois des trous ou des rainures dans le premier corps : la seconde matière s’y ancre.', 'Pour un insert en laiton, demande une forme moletée avec une gorge : il ne tournera pas et ne sortira pas.'],
 cf: [['injection', 'Un seul plastique, une seule empreinte.'], ['collage', 'Le collage assemble deux pièces déjà finies.']], src: 'wk:Overmolding wk:Multi-material_injection_molding',
 dessin(t, s) {
  const corps = 'M-84 -14Q-60 -26 -30 -20H70Q88 -14 88 0Q88 14 70 20H-30Q-60 26 -84 14Z', grip = 'M-50 -26Q-20 -34 10 -29T66 -28Q80 -22 74 -17H70L-30 -17Q-46 -20 -56 -19ZM-50 26Q-20 34 10 29T66 28Q80 22 74 17H70L-30 17Q-46 20 -56 19ZM-14 -18H-2V18H-14ZM30 -18H42V18H30Z';
  const i1 = U(t, .04, .2), tr = u(t, .28, .42), i2 = U(t, .46, .62), so = u(t, .78, .96), ouvr = u(t, .22, .28) - u(t, .42, .46) + u(t, .7, .78), x1 = 124, x2 = 352, y = 178, xp = mix(x1, x2, tr), yp = y - Math.sin(tr * PI) * 70 - so * 78;
  const bloc = (x, d) => D(`M${x - 104} ${y}V${y + 62}H${x + 104}V${y}Z`, 'o') + clip(rd(x - 104, y - 1, 208, 80), G(`translate(${x} ${y})`, D(d, 'f'))), haut = (x, d) => G(`translate(0 ${n(-ouvr * 74)})`, D(`M${x - 104} ${y}V${y - 62}H${x + 104}V${y}Z`, 'o'), clip(rd(x - 104, y - 62, 208, 63), G(`translate(${x} ${y})`, D(d, 'f'))), D(`M${x - 12} ${y - 78}H${x + 12}L${x + 4} ${y - 60}H${x - 4}Z`, 'b'));
  return sol() + bloc(x1, corps) + bloc(x2, corps + grip) + haut(x1, corps) + haut(x2, corps + grip) + G(`translate(${n(xp)} ${n(yp)})`, clip(corps, D(rd(-90, -40, 180 * i1, 80), te('h', 'p', U(t, .2, .3)), NT)) + (i1 >= 1 ? D(corps, te('h', 'p', U(t, .2, .3))) + D(rd(-14, -8, 12, 16) + rd(30, -8, 12, 16), 'pf', NT) : ''), i2 > 0 ? clip(grip, D(rd(-90 + 180 * (1 - i2), -40, 180, 80), t < .72 ? te('h', 'a', U(t, .62, .72)) : 'a', NT)) + (i2 >= 1 ? D(grip, t < .72 ? te('h', 'a', U(t, .62, .72)) : 'a') : '') : '')
   + (i1 > 0 && i1 < 1 ? V(x1, 56, x1, 96) : '') + (i2 > 0 && i2 < 1 ? V(x2, 56, x2, 96) : '')
   + (t < .28 ? T(x1, 36, '1. le corps rigide') : t < .44 ? T(240, 30, 'transfert') : t < .7 ? T(x2, 36, '2. la matière souple') : so > .5 ? T(150, 84, 'grip souple', x2 - 34, yp - 26) + T(110, 130, 'corps rigide', x2 - 78, yp) : '');
 } });

P({ id: 'extrusion', n: 'Extrusion plastique', a: 'plastics extrusion', k: 1,
 q: 'Une vis pousse sans arrêt du plastique fondu à travers une filière : on obtient un profilé aussi long qu’on veut.',
 d: 9, v: .55,
 s: [[0, 'Les granulés tombent dans le fourreau. La vis qui tourne les mélange et les fait fondre.'], [.18, 'Le plastique sort par la filière, une plaque percée à la forme du profil.'], [.36, 'Il passe dans un bac d’eau qui fige la forme, tiré par des chenilles bien synchronisées.'], [.72, 'Une scie coupe à la longueur voulue, sans arrêter la ligne.']],
 ex: 'Tubes, profilés de fenêtres, joints, gaines électriques, plaques, filament d’imprimante 3D',
 m: 'th ca', fo: 'pro', qt: 'mg', px: 2, ou: 2,
 c: [['Quantité', 'Rentable vers 1 000 pièces et plus', 'fl'], ['Variantes', 'Gainage de câble, coextrusion de plusieurs matières, plaque, film']],
 oui: ['Très économique au mètre', 'Outillage bien moins cher qu’un moule d’injection'], non: ['Une seule section d’un bout à l’autre', 'Il faut percer ou fraiser le reste ensuite'],
 be: ['Garde une épaisseur constante dans la section : une zone épaisse refroidit plus lentement et tord le profil.', 'Prévois des congés, et des formes ouvertes ou des alvéoles simples.'],
 cf: [['filage', 'Pour l’aluminium, on pousse une billette chaude : c’est le filage.'], ['pultrusion', 'La pultrusion tire des fibres dans la filière, au lieu de pousser.'], ['depot-laser', 'Tu cherches « extrusion laser » ? C’est sans doute le dépôt de métal au laser.']],
 li: [['filaments/index.html', 'Le filament des imprimantes est extrudé ainsi']], src: 'fl wk:Plastics_extrusion',
 dessin(t, s) {
  const y = 150, k = U(t, .16, .7), xf = 212, bout = mix(xf, 470, k), v = 258 / (.54 * 9), dep = (s - .7 * 9) * v, c = t > .7 ? cyc((t - .72) / .28 * 2 + 1, 1) : 0; const seg = Array.from({ length: 24 }, (_, i) => { const a = xf + i * 11; return a < bout ? R(a, y - 11, Math.min(11.4, bout - a), 22, te('h', 'p', Math.max(0, (a - 262) / 90)), 0, NT) : ''; }).join('');
  return sol() + R(6, 206, 210, 66, 'b', 4) + four(26, 178, y, s * 1.3, 0, s) + DC(`M178 ${y - 34}H200L${xf} ${y - 20}V${y - 11}L190 ${y - 13}H178Z`, 'od') + DC(`M178 ${y + 34}H200L${xf} ${y + 20}V${y + 11}L190 ${y + 13}H178Z`, 'od') + D(`M178 ${y - 15}L190 ${y - 13}L${xf} ${y - 11}V${y + 11}L190 ${y + 13}L178 ${y + 15}Z`, 'h', NT)
   + D('M246 118H358V196H246Z', 'ed', 'stroke="none" opacity=".4"') + L('M244 112V198H360V112', 'o', 5) + seg + (k > 0 ? L(`M${xf} ${y - 11}H${n(bout)}M${xf} ${y + 11}H${n(bout)}`, C.n, 1.4) : '') + L(`M246 118H358`, 'e', 2.4)
   + [-1, 1].map(q => { const cy = y + q * 27; return R(376, cy - 15, 58, 30, 'od', 15) + `<rect x="379" y="${cy - 12}" width="52" height="24" rx="12" fill="none" stroke="${C.ol}" stroke-width="3" stroke-dasharray="6 5" stroke-dashoffset="${n(q * s * 40)}"/>` + O(391, cy, 6, 'o') + O(419, cy, 6, 'o'); }).join('')
   + (t > .7 ? O(454, y - 52 + Math.sin(Math.min(1, c * 2.4) * PI) * 34, 20, 'o', `stroke="${C.n}" stroke-width="1.4" stroke-dasharray="4 2"`) + O(454, y - 52 + Math.sin(Math.min(1, c * 2.4) * PI) * 34, 5, 'od') : '')
   + R(238, 214, 100, 74, 'f', 8, 'stroke="#fff" stroke-width="2"') + D('M252 224H324V236H306V276H252ZM260 232V252H298V232ZM260 260V268H298V260Z', k > .3 ? 'p' : 'h', `fill-rule="evenodd" stroke="${C.n}" stroke-width="1.2"`)
   + V(300, 92, 350, 92) + T(60, 40, 'granulés', 60, 72) + T(150, 100, 'vis', 130, y) + T(216, 84, 'filière', 204, y - 24) + T(302, 56, '') + T(405, 94, 'tirage', 405, 108) + T(404, 258, 'section du profil', 326, 246) + T(302, 138, 'eau') + (t > .7 ? T(424, 60, 'scie', 444, 88) : '');
 } });

P({ id: 'extrusion-soufflage', n: 'Extrusion-soufflage', a: 'extrusion blow moulding', k: 1,
 q: 'Un tube de plastique mou pend entre deux moitiés de moule : on ferme, on souffle, et c’est un flacon.',
 d: 10, v: .52,
 s: [[0, 'Une extrudeuse fait descendre un tube chaud et mou : la paraison.'], [.26, 'Le moule se referme, pince le bas du tube et le soude.'], [.4, 'On souffle de l’air. Le tube gonfle comme un ballon et se plaque contre le moule froid.'], [.72, 'Le moule s’ouvre. On coupe les bavures pincées en haut et en bas.']],
 ex: 'Bidons, flacons, réservoirs d’essence, arrosoirs, conduits d’air',
 m: 'th', fo: 'cre', qt: 'g', px: 1, ou: 2,
 c: [['Quantité', 'Rentable vers 5 000 pièces et plus', 'fl']],
 oui: ['Corps creux d’une seule pièce, avec poignée', 'Moule moins cher qu’en injection : une seule face'], non: ['Épaisseur irrégulière : plus mince dans les angles', 'Des chutes à rebroyer'],
 be: ['Arrondis largement tous les angles : c’est là que la paroi s’amincit.', 'Évite les formes très plates ou très larges par rapport au tube de départ.'],
 cf: [['bi-etirage', 'Les bouteilles d’eau partent d’une préforme injectée, pas d’un tube.'], ['rotomoulage', 'Pour de grandes cuves en petite série.']], src: 'fl wk:Blow_molding',
 dessin(t, s) {
  const k1 = U(t, .02, .24), f = u(t, .27, .37) * (1 - u(t, .74, .84)), g = u(t, .42, .56), fr = U(t, .58, .72), fin = u(t, .86, .96), dx = (1 - f) * 78, Y0 = 62, Y1 = 262, B = y => { const q = (y - 84) / 160; return q <= 0 ? 13 : q >= 1 ? 13 : q < .12 ? 17 : q < .26 ? mix(17, 62, u(q, .12, .26)) : q < .95 ? 62 - 6 * Math.exp(-(((q - .62) / .05) ** 2)) - 6 * Math.exp(-(((q - .75) / .05) ** 2)) : mix(62, 48, (q - .95) / .05); };
  const yb = mix(Y0, Y1, k1), w = y => mix(13, B(y), g); let gd = '', dd = ''; for (let y = Y0; y <= yb; y += 4) { const a = y > 83 && y < 245 ? w(y) : 13 * (f > .6 && y >= 245 ? .35 : 1); gd += (gd ? 'L' : 'M') + n(240 - a) + ' ' + y; dd += (dd ? 'L' : 'M') + n(240 + a) + ' ' + y; }
  let m = 'M240 76'; for (let y = 76; y <= 250; y += 3) m += `L${n(240 + (y < 84 ? 14 : y > 244 ? 3 : B(y)) + 3)} ${y}`; const demi = m + 'V262H346V76Z', col = froid(fr);
  const net = fin > 0;
  return sol() + R(170, 0, 140, 30, 'b', 3) + D('M206 30H274L262 58H218Z', 'o') + D(rd(224, 20, 8, 38) + rd(248, 20, 8, 38), 'h', NT) + D('M234 30H246L250 58H230Z', 'od')
   + G(`translate(${n(dx)} 0)`, DC(demi, 'o'), R(346, 130, 60, 60, 'ov'), [96, 140, 184, 228].map(y => O(326, y, 5, 'e')).join('')) + G(`translate(${n(480 - dx)} 0) scale(-1 1)`, DC(demi, 'o'), R(346, 130, 60, 60, 'ov'), [96, 140, 184, 228].map(y => O(326, y, 5, 'e')).join(''))
   + (gd ? clip(net ? rd(100, 84, 280, 161) : rd(0, 0, 480, 300), L(gd, C.n, 8.4), L(dd, C.n, 8.4), L(gd, col, 6), L(dd, col, 6), net || (g > 0 && f > .9) || t > .7 ? L('M192 244H288', col, 6) : '') : '')
   + (t > .4 && t < .72 ? V(240, 70, 240, 104, 'e') + (g < 1 ? [130, 170, 210].map(y => V(240 + w(y) * .3, y, 240 + w(y) * .8, y, 'e', 2.8) + V(240 - w(y) * .3, y, 240 - w(y) * .8, y, 'e', 2.8)).join('') : '') : '')
   + (f > .05 && f < .95 ? (t < .5 ? V(440, 230, 404, 230) + V(40, 230, 76, 230) : V(404, 230, 440, 230) + V(76, 230, 40, 230)) : '')
   + (t < .27 ? T(370, 48, 'tube chaud', 256, 70) : t < .4 ? T(400, 48, 'le moule pince le tube', 262, 72, 'm') : t < .74 ? T(76, 48, 'air soufflé', 234, 80) + T(390, 48, 'moule froid', 330, 84) : T(90, 48, 'flacon', 186, 150));
 } });

P({ id: 'bi-etirage', n: 'Injection-soufflage bi-étirée', a: 'stretch blow moulding, bouteille PET',
 q: 'Une petite éprouvette en PET est chauffée, étirée par une tige et gonflée : c’est la bouteille d’eau.',
 d: 9, v: .55,
 s: [[0, 'La préforme sort d’une presse à injecter. Son goulot fileté est déjà définitif.'], [.08, 'Des lampes chauffent le corps vers 100 °C : le PET ramollit sans fondre.'], [.32, 'Une tige l’étire en longueur pendant que l’air la gonfle en largeur.'], [.6, 'Étirées dans deux sens, les molécules s’alignent : la paroi est très mince et pourtant solide.'], [.78, 'Le moule s’ouvre. En ligne, des dizaines de moules tournent en continu.']],
 ex: 'Bouteilles d’eau et de soda, flacons transparents',
 m: 'th', fo: 'cre rev', qt: 'g', px: 1, ou: 3,
 c: [['Température de la préforme', 'Environ 100 °C pour le PET', 'fl2']],
 oui: ['Très léger, transparent, étanche au gaz', 'Cadence énorme'], non: ['Seulement de très grandes séries', 'Pas de poignée creuse'],
 be: ['Le fond en pétales n’est pas une décoration : il résiste à la pression du gaz.'],
 cf: [['extrusion-soufflage', 'Là, le tube est extrudé, et le goulot est formé par le moule.']], src: 'fl2 wk:Blow_molding',
 dessin(t, s) {
  const ch = u(t, .08, .28), e = u(t, .34, .5), g = u(t, .4, .58), ouv = u(t, .8, .92) + (1 - u(t, .28, .33)), sort = 0, yn = 74, bas = mix(140, 256, e), B = q => q < .1 ? 14 : q < .3 ? mix(14, 50, u(q, .1, .3)) : q < .9 ? 50 - 3 * (Math.sin(q * 60) > .5 ? 1 : 0) : mix(50, 38, (q - .9) / .1), W2 = q => mix(13 * (q > .9 ? Math.sqrt(Math.max(0, 1 - ((q - .9) / .1) ** 2)) : 1), B(q), g);
  let d = `M${240 - 13} ${yn}`; for (let i = 0; i <= 40; i++) d += `L${n(240 - W2(i / 40))} ${n(mix(yn, bas, i / 40))}`; for (let i = 40; i >= 0; i--) d += `L${n(240 + W2(i / 40))} ${n(mix(yn, bas, i / 40))}`; const col = t < .6 ? te('p', 'h', ch) : te('h', 'p', U(t, .6, .74)), dx = Math.min(1, ouv) * 74, lamp = t > .06 && t < .3;
  let m = 'M240 80'; for (let i = 0; i <= 40; i++) m += `L${n(240 + B(i / 40) + 4)} ${n(mix(80, 259, i / 40))}`; m += 'L240 259V268H336V80Z';
  return sol(278) + (t > .27 ? G(`translate(${n(dx)} 0)`, DC(m, 'o')) + G(`translate(${n(480 - dx)} 0) scale(-1 1)`, DC(m, 'o')) : '') + D(d + 'Z', col, `stroke="${C.n}" stroke-width="1.4" opacity="${n(mix(1, .8, g))}"`) + L(d, te('p', 'h', t < .6 ? ch : 0), mix(7, 3, g)) + (g < .5 ? D(d + 'Z', 'f', `opacity="${n(.45 * (1 - g))}"`) : '')
   + R(222, 44, 36, 28, 'pv', 2) + [50, 58].map(y => R(218, y, 44, 5, 'p', 2)).join('') + R(212, 68, 56, 7, 'p', 2) + (t > .3 && t < .78 ? L(`M240 0V${n(t < .5 ? bas - 6 : mix(bas - 6, 60, u(t, .64, .74)))}`, C.n, 9) + L(`M240 0V${n(t < .5 ? bas - 6 : mix(bas - 6, 60, u(t, .64, .74)))}`, 'o', 6) : '')
   + (lamp ? [96, 116, 136].map(y => [100, 380].map(x => R(x - 26, y - 6, 52, 12, 'hv', 6) + H(x, y, 26, .5)).join('')).join('') + [96, 116, 136].map(y => V(144, y, 192, y, 'h', 2.8) + V(336, y, 288, y, 'h', 2.8)).join('') : '')
   + (g > 0 && g < 1 ? [130, 170, 210].map(y => y < bas ? V(250, y, 240 + 14 + g * 26, y, 'e', 2.8) + V(230, y, 226 - g * 26, y, 'e', 2.8) : '').join('') : '') + (t > .32 && t < .52 ? V(290, 24, 290, 62) : '')
   + (t < .3 ? T(240, 200, 'préforme', 240, 146) + (lamp ? T(76, 66, 'lampes') : '') : T(360, 40, 'goulot inchangé', 264, 58) + (t < .66 ? T(110, 40, 'tige', 236, 20) : '') + (t > .8 ? T(90, 180, 'bouteille', 188, 180) : ''));
 } });

P({ id: 'film-souffle', n: 'Extrusion-gonflage de film', a: 'blown film',
 q: 'Une bulle de plastique haute comme une maison, gonflée d’air, refroidit en montant : c’est le film des sacs.',
 d: 8, v: .5,
 s: [[0, 'Le plastique fondu sort par une fente en forme d’anneau.'], [.15, 'L’air soufflé à l’intérieur gonfle la bulle. Un autre jet la refroidit par dehors.'], [.45, 'Des rouleaux pincent le haut : l’air reste prisonnier, la bulle garde son diamètre.'], [.7, 'Le film à plat est enroulé. On règle son épaisseur par l’air et par la vitesse de tirage.']],
 ex: 'Sacs, film étirable, bâches agricoles',
 m: 'th', fo: 'pla', qt: 'g', px: 2, ou: 2,
 c: [['Film à plat (coulé)', '10 à 300 µm d’épaisseur', 'inrs']],
 oui: ['Film étiré dans les deux sens, donc solide', 'Sac sans soudure sur les côtés'], non: ['Grande installation, très grandes quantités'],
 be: ['Pour toi, le film s’achète tout fait : choisis la matière et l’épaisseur.'],
 cf: [['calandrage', 'Le calandrage fait des feuilles plus épaisses et plus régulières.'], ['extrusion', 'Même extrudeuse, filière différente.']], src: 'inrs',
 dessin(t, s) {
  const k = u(t, .02, .4), top = mix(226, 78, k), ry = y => { const q = (238 - y) / 160; return q < 0 ? 24 : q < .3 ? mix(24, 62, u(q, .02, .3)) : q < .72 ? 62 : mix(62, 3, U(q, .72, 1)); }; let g = '', d = ''; for (let y = 238; y >= top; y -= 4) { g += (g ? 'L' : 'M') + n(240 - ry(y)) + ' ' + y; d += (d ? 'L' : 'M') + n(240 + ry(y)) + ' ' + y; } const bul = g + d.split(/[ML]/).filter(Boolean).reverse().map(z => 'L' + z).join('') + 'Z', roul = t > .36;
  return sol() + R(180, 252, 120, 20, 'b', 3) + R(204, 238, 72, 16, 'od', 2) + R(40, 244, 142, 22, 'ov', 3) + D('M52 214H96L84 244H64Z', 'b') + D(bul, 'p', 'stroke="none" opacity=".38"') + clip(rd(100, 196, 280, 60), D(bul, 'h', 'stroke="none" opacity=".55"')) + L(g, 'pl', 2.6) + L(d, 'pl', 2.6) + Array.from({ length: 7 }, (_, i) => { const q = cyc(s * .22 + i / 7, 1), y = 238 - q * 150; return y > top && q < .92 ? `<path d="M${n(240 - ry(y))} ${n(y)}Q240 ${n(y + 14)} ${n(240 + ry(y))} ${n(y)}" fill="none" stroke="${C.pl}" stroke-width="1.6" opacity=".6"/>` : ''; }).join('')
   + (roul ? L('M240 78V40H384V96', 'pl', 3) + O(240, 40, 7, 'od') + O(384, 40, 7, 'od') + O(384, 122, 14 + U(t, .4, 1) * 18, 'p') + O(384, 122, 7, 'od') + W(384, 122, 42, 200, 300) : '') + O(229, 74, 10, 'o') + O(251, 74, 10, 'o') + (roul ? G(`translate(229 74) rotate(${n(s * 200)})`, L('M-7 0H7', 'od', 2)) + G(`translate(251 74) rotate(${n(-s * 200)})`, L('M-7 0H7', 'od', 2)) : '')
   + V(240, 234, 240, 196, 'e') + [-1, 1].map(q => D(`M${240 + q * 62} 214L${240 + q * 100} 208V228L${240 + q * 62} 224Z`, 'b') + [0, 1].map(i => { const z = cyc(s * 1.4 + i / 2, 1); return op(1 - z, L(`M${n(240 + q * (60 - z * 14))} ${n(214 - z * 18)}l${q * -4} -8`, 'e', 3)); }).join('')).join('')
   + (k > .7 ? T(98, 120, 'bulle', 184, 130) : '') + T(364, 200, 'anneau d’air', 336, 214) + T(110, 60, 'rouleaux pinceurs', 220, 72) + (roul ? T(424, 180, 'bobine', 400, 144) : '') + T(76, 204, 'extrudeuse', 76, 216);
 } });

P({ id: 'calandrage', n: 'Calandrage', a: 'calendering',
 q: 'Plusieurs gros rouleaux chauds écrasent la matière en une feuille de plus en plus mince.',
 d: 8, v: .55,
 s: [[0, 'On pose la matière pâteuse entre les deux premiers rouleaux.'], [.15, 'Elle s’aplatit et suit le rouleau, puis passe dans un espace plus étroit.'], [.45, 'Le dernier rouleau peut être gravé : il donne un grain, comme celui du cuir.'], [.7, 'La feuille est refroidie et enroulée.']],
 ex: 'Nappes, revêtements de sol, simili-cuir, feuilles de caoutchouc, toile de pneus',
 m: 'th ca', fo: 'pla', qt: 'g', px: 2, ou: 2,
 oui: ['Feuilles larges, régulières, avec un relief si on veut'], non: ['Très grosse machine'],
 be: ['Une feuille calandrée s’achète au mètre : précise l’épaisseur et le grain.'],
 cf: [['laminage', 'Le laminage fait la même chose au métal.'], ['film-souffle', 'Pour un film très mince.']], src: 'inrs',
 dessin(t, s) {
  const k = U(t, .06, .72), r = 46, c = [[118, 84], [214, 84], [214, 182], [312, 182]], a = s * 40, pts = []; pts.push([166, 40, 14]); for (let b = 180; b <= 360; b += 12) { } const arc = (cx, cy, r2, a0, a1, w) => { const N = 14; for (let i = 0; i <= N; i++) { const [x, y] = pol(cx, cy, r2, mix(a0, a1, i / N)); pts.push([x, y, w]); } };
  pts.length = 0; pts.push([166, 58, 12]); arc(214, 84, r + 3, 180, 90, 6); arc(214, 182, r + 2, -90, 0, 4); arc(312, 182, r + 2, 180, 90, 3); pts.push([400, 230, 3], [456, 230, 3]); const N = pts.length - 1, m = k * N; let g = ''; for (let i = 0; i < m && i < N; i++) { const q = Math.min(1, m - i), [x, y, w] = pts[i], [x2, y2] = pts[i + 1]; g += L(`M${n(x)} ${n(y)}L${n(mix(x, x2, q))} ${n(mix(y, y2, q))}`, te('h', 'p', Math.max(0, (i - 26) / 18)), w); }
  return sol() + R(60, 250, 320, 22, 'b', 3) + c.map(([x, y], i) => O(x, y, r, 'o') + G(`translate(${x} ${y}) rotate(${n((i === 0 ? 1 : i % 2 ? -1 : 1) * a)})`, i === 3 ? Array.from({ length: 18 }, (_, j) => { const [p, q] = pol(0, 0, r - 4, j * 20); return O(p, q, 2.4, 'od', NT); }).join('') : '', L('M-26 0H26M0 -26V26', 'od', 4), O(0, 0, 10, 'b'))).join('') + g + (t > .02 ? E(166, 48, 26 - U(t, .7, 1) * 4, 15, 'h') + G(`translate(166 48) rotate(${n(s * 60)})`, L('M-10 0Q0 -8 10 0', 'hl', 3)) : '')
   + (k > .97 ? '' : '') + W(118, 84, 30, 200, 300) + W(312, 182, 30, -20, -120) + T(60, 30, 'pâte chaude', 142, 46) + T(330, 60, 'rouleaux chauffés', 256, 70) + T(424, 120, 'rouleau gravé', 344, 150) + (k > .9 ? T(434, 214, 'feuille') : '');
 } });

P({ id: 'rotomoulage', n: 'Rotomoulage', a: 'rotational moulding', k: 1,
 q: 'Un moule fermé, chauffé, tourne lentement dans tous les sens : la poudre fond et tapisse l’intérieur.',
 d: 12, v: .42,
 s: [[0, 'On verse une dose de poudre de plastique dans le moule, et on le ferme.'], [.12, 'Le moule entre au four en tournant sur deux axes à la fois. La poudre reste en bas et roule sur toute la paroi.'], [.3, 'Elle fond et colle là où elle touche. La couche s’épaissit tour après tour, sans aucune pression.'], [.6, 'On sort le moule et on le refroidit à l’air ou à l’eau, toujours en tournant pour que rien ne coule.'], [.82, 'On ouvre : la cuve est creuse, d’une seule pièce, sans soudure.']],
 ex: 'Cuves, réservoirs, kayaks, jeux de plein air, balises routières, bacs à fleurs',
 m: 'th', fo: 'cre', qt: 'pm', px: 1, ou: 1,
 c: [['Quantité', '200 à 5 000 pièces', 'fl'], ['Matière', 'Du polyéthylène dans 80 % des cas', 'fl'], ['Épaisseur', '3,2 à 6,4 mm pour le polyéthylène, à ±20 %', 'arm'], ['Précision', '±0,5 à ±2 % des dimensions', 'arm']],
 oui: ['Très grandes pièces creuses, sans soudure', 'Moule simple, donc peu cher : il ne subit aucune pression', 'Inserts filetés et doubles parois possibles'],
 non: ['Cycle long : on chauffe et on refroidit tout le moule', 'Peu de matières possibles, cotes larges'],
 be: ['Arrondis largement les angles : la poudre ne remplit pas un coin vif.', 'Donne une petite dépouille : 1° dehors, plus à l’intérieur.', 'Évite les grandes faces planes, qui se voilent : bombe-les ou nervure-les.', 'Ne prévois pas de parois épaisses par endroits : l’épaisseur est la même partout, à peu près.'],
 cf: [['extrusion-soufflage', 'Le soufflage va bien plus vite, mais demande un moule plus cher : plutôt au-delà de 5 000 pièces.'], ['centrifuge', 'La coulée centrifuge tourne vite et plaque le métal. Ici la rotation est lente.']], src: 'fl arm',
 dessin(t, s) {
  const ch = u(t, .12, .16) * (1 - u(t, .58, .62)), fro = u(t, .62, .66) * (1 - u(t, .8, .83)), tourne = t > .1 && t < .82, a0 = (Math.min(Math.max(t, .1), .8) - .1) / .7, a = a0 * 1080, e = U(t, .26, .58), th = e * 11, col = te('h', 'p', U(t, .64, .8)), ouv = u(t, .84, .92), sort = u(t, .9, .99), pou = t < .1 ? U(t, .02, .09) : 1 - e;
  const ext = 'M-84 -46Q-84 -64 -66 -64H-24V-80H24V-64H66Q84 -64 84 -46V46Q84 64 66 64H-66Q-84 64 -84 46Z', cx = 240, cy = 142, ga = 'M-90 0H-84V-46Q-84 -64 -66 -64H-24V-80H24V-64H66Q84 -64 84 -46V0H90';
  const demi = q => `<g transform="translate(0 ${n(q * ouv * (q < 0 ? 66 : 54))})">${clip(q < 0 ? rd(-120, -110, 240, 110) : rd(-120, 0, 240, 100), L(ext, C.n, 15), L(ext, 'o', 12.4), D(rd(-100, q < 0 ? -9 : 0, 14, 9) + rd(86, q < 0 ? -9 : 0, 14, 9), 'od'))}</g>`;
  const inter = clip(ext, D(ext, 'f', NT), G(`rotate(${n(-a)})`, pou > 0 ? `<path d="M-120 ${n(64 - pou * 40 + Math.sin(s * 3) * 2)}L120 ${n(60 - pou * 34 - Math.sin(s * 3) * 2)}V130H-120Z" fill="url(#k-q)" stroke="none"/>` : ''), th > 0 ? L(ext, col, n((th + 6.4) * 2)) : '');
  return sol(282) + op(ch, D('M60 24H420V268H60Z', '#5a2a14', 'stroke="none" opacity=".5"') + L('M60 268V24H420V268', 'h', 3, 'opacity=".8"') + [110, 170, 240, 310, 370].map((x, i) => fla(x, 270, 30, s + i, 16)).join('')) + (fro > 0 ? Array.from({ length: 30 }, (_, i) => { const q = cyc(s * 1.2 + rnd(i), 1); return op(fro * (1 - q * .6), L(`M${n(90 + rnd(i + 7) * 300)} ${n(16 + q * 240)}v8`, 'e', 2.4)); }).join('') : '')
   + (ouv <= 0 ? L('M-10 142H118', 'b', 14) + O(118, 142, 13, 'od') : '') + G(`translate(${cx} ${cy}) rotate(${n(a)})`, ouv > 0 ? '' : inter, demi(-1), demi(1), ouv > 0 ? G(`translate(0 ${n(-sort * 0)})`, D(ext, 'p'), D(ext, 'pv', 'stroke="none" opacity=".6"'), L('M-24 -64H24', C.n, 1.4), L('M-60 -44V44M60 -44V44', 'pd', 3)) : '')
   + (tourne ? W(cx, cy, 116, -70, 10) + W(44, 142, 9, -110, 130, 'm', 26) : '') + (t < .1 ? T(240, 34, 'moule fermé', 240, 68) + T(400, 110, 'poudre', 290, 190) : t < .58 ? T(76, 50, 'four') + (e > .2 ? T(410, 250, 'couche fondue') : T(410, 250, 'poudre')) : t < .82 ? T(96, 50, 'eau et air') : T(404, 150, 'cuve creuse', 324, 142)) + (tourne && t < .3 ? T(72, 200, 'deux rotations', 48, 172) : '');
 } });

P({ id: 'thermoformage', n: 'Thermoformage', a: 'vacuum forming', k: 1,
 q: 'Une plaque de plastique chauffée se ramollit, puis le vide l’aspire sur un moule.',
 d: 10, v: .56,
 s: [[0, 'Une plaque est pincée dans un cadre, sous des résistances.'], [.08, 'Elle chauffe, devient souple comme du caoutchouc et s’affaisse un peu.'], [.36, 'Le moule monte, et une pompe aspire l’air par de petits trous. La plaque épouse la forme.'], [.62, 'On refroidit, on sort la coque.'], [.8, 'On découpe le bord et les ouvertures avec une fraise.']],
 ex: 'Gobelets, barquettes, coques de blisters, intérieurs de réfrigérateurs, carénages, pare-chocs de petite série',
 m: 'th', fo: 'coq', qt: 'pmg', px: 1, ou: 1,
 c: [['Épaisseur', 'Moins de 1,5 mm en rouleau pour l’emballage, plus de 3 mm en plaque pour les pièces techniques', 'wk:Thermoforming']],
 oui: ['Grandes coques avec un moule simple, en bois, résine ou aluminium', 'Une seule face de moule'], non: ['Paroi amincie dans les creux et les angles', 'Chutes : tout le bord est coupé', 'Précis d’un seul côté'],
 be: ['Donne beaucoup de dépouille et de grands rayons.', 'Ne dépasse pas une profondeur proche de la largeur.', 'Choisis quelle face touche le moule : c’est la seule précise.'],
 cf: [['injection', 'L’injection maîtrise les deux faces et ajoute nervures et clips.'], ['emboutissage', 'Même idée avec une tôle froide et un poinçon.']], src: 'wk:Thermoforming',
 dessin(t, s) {
  const ch = U(t, .06, .34), k = u(t, .38, .54), fr = U(t, .58, .7), re = u(t, .68, .78), co = u(t, .82, .92), Y = 122, ym = mix(292, 218, u(t, .36, .48)) + re * 70, M = x => { const a = Math.abs(x - 240); return a < 58 ? -76 : a < 74 ? mix(-76, -46, (a - 58) / 16) : a < 108 ? -46 : a < 122 ? mix(-46, 0, (a - 108) / 14) : 0; }, sag = x => 22 * u(ch, .3, 1) * (1 - ((x - 240) / 150) ** 2), hau = Y + 0; let d = '', pts = []; for (let x = 90; x <= 390; x += 4) { const plat = Y + sag(x) * (1 - k), forme = Y + 80 + M(x) - 2, y = mix(plat, Math.min(Y + 78, forme), k); pts.push([x, y]); d += (d ? 'L' : 'M') + x + ' ' + n(y); }
  const mou = dy => { let m = 'M100 0'; for (let x = 100; x <= 380; x += 4) m += `L${x} ${n(M(x))}`; return m + 'V34H100Z'; }, col = t < .5 ? te('p', 'h', ch) : te('h', 'p', fr), yM = mix(300, Y + 82, k) + re * 90, coq = pts.filter(([x]) => x >= 118 && x <= 362).map(([x, y], i) => (i ? 'L' : 'M') + x + ' ' + n(y)).join('');
  return sol(286) + G(`translate(0 ${n(yM)})`, DC(mou(), 'o'), [160, 184, 240, 296, 320].map(x => L(`M${x} ${n(M(x))}V34`, 'f', 2.4)).join('')) + (t > .4 && t < .66 ? [160, 184, 240, 296, 320].map((x, i) => V(x, yM - 40 + va(s + i * .1, .8) * 4, x, yM + 8, 'e', 2.6)).join('') : '')
   + (t < .36 ? [110, 160, 210, 260, 310, 360].map(x => R(x - 10, 34, 24, 12, 'hv', 6) + onde(x + 2, 88, 34, s + x, 'h')).join('') + R(90, 20, 300, 14, 'b', 3) : '')
   + (co <= 0 ? L(d, C.n, 9) + L(d, col, 6.4) + [76, 378].map(x => R(x, Y - 12, 26, 11, 'od', 2) + R(x, Y + 1, 26, 11, 'od', 2)).join('') + (k > 0 ? '' : '') : G(`translate(0 ${n(-co * 16)})`, L(coq, C.n, 9), L(coq, 'p', 6.4)) + op(1 - co, L(pts.filter(([x]) => x < 114).map(([x, y], i) => (i ? 'L' : 'M') + x + ' ' + n(y + co * 40)).join(''), 'p', 6.4) + L(pts.filter(([x]) => x > 366).map(([x, y], i) => (i ? 'L' : 'M') + x + ' ' + n(y + co * 40)).join(''), 'p', 6.4)))
   + (t > .78 && t < .86 ? [116, 364].map(x => R(x - 5, 60, 10, 90 + va(s, .6) * 10, 'oh', 2) + R(x - 12, 40, 24, 24, 'bh', 3)).join('') : '')
   + (t < .36 ? T(56, 60, 'résistances', 100, 42) + T(424, 104, 'cadre', 392, Y - 6) : t < .66 ? T(66, 160, 'plaque molle', 150, pts[15][1]) + T(424, 252, 'aspiration', 324, yM + 20) : t < .8 ? T(66, 80, 'coque', 160, pts[17][1]) : T(240, 252, 'bord coupé'));
 } });

P({ id: 'compression', n: 'Moulage par compression', a: 'compression, transfert, vulcanisation',
 q: 'On écrase une galette de matière dans un moule chaud, et elle y durcit pour toujours.',
 d: 8, v: .5,
 s: [[0, 'On pose une dose de caoutchouc cru, ou de résine en pâte, dans un moule chaud.'], [.16, 'La presse ferme : la matière s’étale et remplit la forme.'], [.42, 'La chaleur crée des liens entre les molécules. Le caoutchouc devient élastique : c’est la vulcanisation.'], [.76, 'On ouvre et on enlève la fine bavure. Refondre la pièce est impossible.']],
 ex: 'Joints, silentblocs, semelles, pneus, poignées de casserole, interrupteurs',
 m: 'ca td co', fo: 'mas rev coq', qt: 'pmg', px: 2, ou: 2,
 c: [['Variante par transfert', 'Un piston pousse la matière chaude dans plusieurs empreintes fermées, idéal autour d’un insert']],
 oui: ['Moule plus simple qu’en injection', 'Grandes pièces épaisses en caoutchouc'], non: ['Cycle de plusieurs minutes', 'Bavure à enlever'],
 be: ['Donne la dureté du caoutchouc (en Shore A), pas seulement la matière.', 'Le caoutchouc s’accroche au métal si on le prévoit : dessine l’insert avec lui.'],
 cf: [['smc', 'Le même geste avec des feuilles de résine et de verre.'], ['injection', 'Le caoutchouc s’injecte aussi, en grande série.']], src: 'wk:Compression_molding wk:Transfer_molding',
 dessin(t, s) {
  const k = u(t, .16, .38) * (1 - u(t, .78, .92)), cu = U(t, .42, .74), sort = u(t, .9, .99), yh = mix(52, 118, k), et = U(t, .27, .38), cav = 'M130 176H186V196H206V176H274V196H294V176H350V212H322V232H158V212H130Z', col = te('a', 'p', cu);
  return sol() + R(80, 250, 320, 22, 'b', 3) + DC('M96 176H130V212H158V232H322V212H350V176H384V250H96Z', 'o') + [120, 180, 240, 300, 360].map(x => O(x, 242, 5, 'h')).join('')
   + (t < .27 ? D(`M${200 - U(t, .22, .27) * 30} ${n(160 + U(t, .22, .27) * 20)}H${280 + U(t, .22, .27) * 30}V232H${200 - U(t, .22, .27) * 30}Z`, 'a') : t > .78 ? '' : clip(cav + 'M96 170H130V176H96ZM350 170H384V176H350Z', D(rd(240 - mix(70, 150, et), 160, mix(140, 300, et), 80), col, NT)) + G(`translate(0 ${n(-sort * 40)})`, t > .78 ? D(cav, col) + (cu >= 1 ? Hx(cav) : '') : ''))
   + G(`translate(0 ${n(yh - 118)})`, DC('M96 92H384V174H294V194H274V174H206V194H186V174H96Z', 'o'), [120, 180, 240, 300, 360].map(x => O(x, 106, 5, 'h')).join(''), R(80, 72, 320, 20, 'b', 3), R(204, -80, 72, 152, 'bh'))
   + (t < .4 ? V(430, 60, 430, 110) : t > .78 && t < .92 ? V(430, 110, 430, 60) : '') + (t > .42 && t < .76 ? [110, 370].map(x => onde(x, 60, 34, s)).join('') + T(56, 40, 'chaleur') : '') + (t < .2 ? T(60, 150, 'galette', 200, 200) : '') + T(410, 214, 'résistance', 364, 240) + (sort > .4 ? T(240, 222, 'joint terminé') : '');
 } });

P({ id: 'coulee-sous-vide', n: 'Coulée sous vide, moule silicone', a: 'vacuum casting, duplication',
 q: 'On copie une pièce modèle dans un moule en silicone souple : 25 belles copies avant de le jeter.',
 d: 13, v: .7,
 s: [[0, 'Un modèle parfait, souvent imprimé en 3D et poncé, est suspendu dans une boîte.'], [.1, 'On verse du silicone liquide autour. Il durcit et prend l’empreinte au centième.'], [.32, 'On coupe le bloc en deux au scalpel et on retire le modèle.'], [.52, 'On referme et on coule la résine sous vide : aucune bulle ne reste.'], [.82, 'On ouvre le moule souple. La copie sort, même avec de petites contre-dépouilles.']],
 ex: 'Prototypes de présentation, petites séries, pièces souples ou transparentes',
 m: 'td ca', fo: 'coq mas cre int', qt: 'up', px: 2, ou: 1,
 c: [['Un moule', '25 à 100 coulées pour un silicone courant', 'fl'], ['Précision', '±0,3 %, au mieux ±0,3 mm', 'mat'], ['Paroi', '0,75 mm au minimum, 1,5 mm conseillé', 'mat']],
 oui: ['Aspect d’une pièce injectée, sans moule en acier', 'Quelques jours de délai'], non: ['Résine moins solide que le vrai plastique', 'Moule vite usé'],
 be: ['Soigne le modèle : le silicone copie aussi les rayures.', 'Pratique pour valider un boîtier avant de payer un moule d’injection.'],
 cf: [['injection', 'Au-delà de quelques centaines de pièces, l’injection gagne.'], ['resine', 'Pour deux ou trois pièces, imprime-les directement.']], src: 'fl mat',
 dessin(t, s) {
  const pc = 'M176 128H304Q312 128 312 136V190H296V146H184V190H168V136Q168 128 176 128Z', evs = rd(236, 74, 8, 56) + rd(172, 186, 6, -112) + rd(302, 186, 6, -112), sil = U(t, .1, .26), co = u(t, .34, .4), ouv = u(t, .4, .47) - u(t, .54, .6) + u(t, .84, .92), res = U(t, .64, .76), cu = U(t, .76, .83), bo = 1 - u(t, .3, .34), vide = u(t, .6, .64) * (1 - u(t, .8, .84)), si = '#c4d2cf', dx = ouv * 66;
  const demi = q => G(`translate(${n(q * dx)} 0)`, clip(q < 0 ? rd(0, 0, 240, 300) : rd(240, 0, 240, 300), D(rd(130, 74, 220, 160), si), D(evs, 'f'), D(pc, 'f')));
  return sol() + R(112, 236, 256, 12, 'b', 2) + (t < .34 ? (sil > 0 ? D(rd(130, 234 - sil * 160, 220, sil * 160), si) : '') + D(pc, '#c08d55') + D(rd(236, 60, 8, 68), 'od') + op(bo, R(118, 66, 12, 172, 'o') + R(350, 66, 12, 172, 'o')) + (sil > 0 && sil < 1 ? L(`M330 20V${n(230 - sil * 160)}`, si, 9) + D('M318 6H352L342 22H328Z', 'b') : '')
     : demi(-1) + demi(1) + (t < .52 ? op(1 - U(t, .48, .52), G(`translate(0 ${n(-u(t, .44, .5) * 60)})`, D(pc, '#c08d55'))) : ''))
   + (t > .33 && t < .4 ? L(`M240 ${n(74)}V${n(74 + co * 160)}`, C.n, 3) + G(`translate(240 ${n(74 + co * 160)})`, D('M0 0L8 -26H-2Z', 'ol'), R(-3, -70, 12, 44, 'od', 3)) : '')
   + (res > 0 ? clip(t < .84 ? pc + evs : pc, t < .84 ? D(rd(130, 192 - res * 118, 220, 120), te('h', 'p', cu), NT) : D(rd(130, 0, 220, 300), 'p', NT)) + (t > .84 ? L(pc, C.n, 1.4) + Hx(pc) : '') : '') + (res > 0 && res < 1 ? louche(240, 44, -62, 80, true) : '')
   + (vide > 0 ? op(vide, `<rect x="84" y="10" width="312" height="246" rx="16" fill="none" stroke="${C.o}" stroke-width="6"/>` + R(396, 120, 60, 20, 'od') + [0, 1, 2].map(i => { const q = cyc(s + i / 3, 1); return V(mix(390, 420, q), 130, mix(412, 442, q), 130, 'e', 2.6); }).join('')) : '')
   + (t < .1 ? T(60, 60, 'modèle', 172, 140) : t < .32 ? T(56, 60, 'silicone', 150, 200) : t < .4 ? T(330, 40, 'scalpel', 250, 90 + co * 60) : t < .56 ? T(420, 60, 'moule souple', 350, 100) : t < .82 ? T(430, 100, 'vide') : T(240, 270, 'copie', 240, 140));
 } });

P({ id: 'rim', n: 'Injection-réaction', a: 'RIM, polyuréthane',
 q: 'Deux liquides se mélangent et réagissent directement dans le moule, presque sans pression.',
 d: 8, v: .5,
 s: [[0, 'Deux cuves contiennent chacune un composant. Seuls, ils restent liquides.'], [.15, 'Ils se rencontrent dans une tête de mélange et partent aussitôt vers le moule.'], [.4, 'La réaction chauffe et durcit la matière. Elle peut mousser : cœur léger, peau dense.'], [.8, 'On ouvre : une très grande pièce, avec un moule léger.']],
 ex: 'Pare-chocs, capots d’engins, volants, mobilier, isolation',
 m: 'td', fo: 'coq mas cre', qt: 'pm', px: 1, ou: 1,
 oui: ['Très grandes pièces, épaisseurs variables', 'Moule moins cher qu’en injection, car la pression est faible'], non: ['Cycle de quelques minutes', 'Presque toujours à peindre'],
 be: ['Bon choix pour un grand capot de 100 à quelques milliers de pièces.'],
 cf: [['injection', 'L’injection pousse un plastique déjà fini et fondu.'], ['rtm', 'En RTM, la résine traverse des fibres.']], src: 'wk:Reaction_injection_molding',
 dessin(t, s) {
  const k = U(t, .2, .62), cu = U(t, .62, .78), ouv = u(t, .82, .94), cav = 'M196 246V214Q196 176 236 176H404Q436 176 436 214V246H416V218Q416 196 398 196H240Q216 196 216 220V246Z', fl = t > .14 && t < .62;
  return sol() + [[40, 'a'], [110, 'e']].map(([x, c], i) => R(x, 40, 54, 92, 'o', 8) + clip(rd(x + 5, 45, 44, 82), D(rd(x, 58 + k * 44, 54, 90), c, NT)) + L(`M${x + 27} 132V${i ? 158 : 158}H${i ? 100 : 92}`, 'od', 9) + (fl ? `<path d="M${x + 27} 132V158H${i ? 100 : 92}" fill="none" stroke="${C[c]}" stroke-width="4.5" stroke-dasharray="8 5" stroke-dashoffset="${n(-s * 50)}"/>` : '')).join('')
   + R(76, 150, 40, 44, 'b', 4) + L('M96 194V210H196', 'od', 11) + (fl ? L('M96 176V210H196', 'h', 6) + G(`translate(96 172) rotate(${n(s * 300)})`, L('M-9 0H9M0 -9V9', 'hl', 3)) : '')
   + DC('M176 256V252H216V220Q216 196 240 196H398Q416 196 416 218V252H456V272H176Z', 'o') + G(`translate(0 ${n(-ouv * 70)})`, DC('M176 252V140H456V252H436V214Q436 176 404 176H236Q196 176 196 214V252Z', 'o')) + (ouv <= 0 ? D(cav, 'f', NT) : '')
   + (k > 0 ? clip(cav, D(k < 1 ? `M190 250V${n(mix(250, 170, U(k, 0, .3)))}H${n(mix(200, 440, U(k, .15, 1)))}L${n(mix(200, 446, U(k, .1, .9)))} 250Z` : rd(180, 160, 270, 100), te('h', 'p', cu), NT), Q(200, 178, 232, 66, 90 * (k > .9 ? 1 : 0), 'pl', 2.2)) + (cu >= 1 ? L(cav, C.n, 1.4) : '') : '')
   + T(66, 28, 'liquide A') + T(142, 28, 'liquide B') + T(150, 186, 'mélange', 112, 172) + T(330, 126, ouv > .3 ? '' : 'moule léger') + (ouv > .5 ? T(320, 164, 'capot', 320, 184) : '');
 } });

P({ id: 'mousse', n: 'Moulage de mousse', a: 'polystyrène expansé (PSE), PU, PPE',
 q: 'Des perles de plastique gonflent à la vapeur et se soudent entre elles dans le moule.',
 d: 9, v: .55,
 s: [[0, 'On remplit le moule de petites perles déjà un peu gonflées.'], [.28, 'On injecte de la vapeur d’eau par des fentes. Les perles ramollissent et gonflent encore.'], [.5, 'Elles se poussent, bouchent les vides et se soudent par contact.'], [.72, 'On refroidit et on ouvre : la pièce est surtout faite d’air.']],
 ex: 'Casques de vélo, calages d’emballage, caisses isothermes, modèles pour mousse perdue',
 m: 'th td', fo: 'mas coq', qt: 'mg', px: 1, ou: 2,
 c: [['Autre voie', 'Le polyuréthane : deux liquides mélangés moussent dans le moule (sièges, volants)']],
 oui: ['Très léger, amortit les chocs, isole'], non: ['Volumineux à transporter, fragile en surface'],
 be: ['Évite les parois plus fines que quelques perles.', 'Une forme qui s’emboîte sur la pièce emballée évite tout autre calage.'],
 cf: [['mousse-perdue', 'Ces pièces servent aussi de modèles de fonderie.'], ['rim', 'La mousse de polyuréthane se fabrique aussi par injection-réaction.']], src: 'wk:Foam_molding',
 dessin(t, s) {
  const re = U(t, .04, .26), g = u(t, .3, .6), ouv = u(t, .74, .88), cav = 'M116 226A124 124 0 0 1 364 226H318A78 78 0 0 0 162 226Z', vap = t > .28 && t < .66; const pts = []; for (let a = 184; a <= 356; a += 7.2) for (let r = 86; r < 122; r += 10.4) pts.push(pol(240, 226, r + ((a / 7.2) % 2 ? 4 : 0), a + (rnd(a + r) - .5) * 3)); const nb = Math.floor(re * pts.length);
  return sol() + DC('M84 226H162A78 78 0 0 1 318 226H396V262H84Z', 'o') + [180, 210, 240, 270, 300].map(x => L(`M${x} 262V${n(226 - Math.sqrt(Math.max(0, 78 * 78 - (x - 240) ** 2)))}`, 'f', 3)).join('') + (ouv <= 0 ? D(cav, 'f') : '')
   + clip(cav, g >= 1 ? D(cav, 'pl') : '', pts.slice(0, nb).map(([x, y], i) => O(x, y, mix(4, 7.4, g) * (.9 + rnd(i) * .2), 'pl', `stroke="${C.pd}" stroke-width="1.1"`)).join('')) + (ouv > 0 ? L(cav, C.n, 1.6) : '')
   + G(`translate(0 ${n(-ouv * 90)})`, DC('M84 226V76H396V226H364A124 124 0 0 0 116 226Z', 'o'), [150, 195, 240, 285, 330].map(x => L(`M${x} 76V${n(226 - Math.sqrt(124 * 124 - (x - 240) ** 2))}`, 'f', 3)).join(''))
   + (re > 0 && re < 1 ? Array.from({ length: 9 }, (_, i) => { const q = cyc(s * 1.8 + i / 9, 1); return O(240 + (rnd(i) - .5) * 8, 20 + q * 80, 4, 'pl', `stroke="${C.pd}"`); }).join('') : '') + (vap ? [150, 195, 285, 330].map((x, i) => V(x, 40 + va(s + i * .2, .8) * 6, x, 82, 'e', 3)).join('') + [195, 240, 285].map((x, i) => V(x, 292 - va(s + i * .2, .8) * 6, x, 262, 'e', 3)).join('') : '')
   + (t < .28 ? T(330, 40, 'perles', 248, 50) : vap ? T(430, 40, 'vapeur', 344, 56) : '') + (ouv > .5 ? T(424, 190, 'casque', 352, 196) : '') + T(66, 130, 'moule', 90, 130 - ouv * 60);
 } });

P({ id: 'trempage', n: 'Moulage au trempé', a: 'dip moulding',
 q: 'On plonge une forme chaude dans un plastique liquide : une peau régulière s’y dépose, puis on la déchausse.',
 d: 8, v: .45,
 s: [[0, 'La forme en métal est chauffée.'], [.14, 'On la plonge dans le bain. Le plastique fige à son contact ; plus on attend, plus c’est épais.'], [.5, 'On la ressort et on la cuit au four.'], [.76, 'On déchausse la peau souple en la retournant ou en soufflant de l’air.']],
 ex: 'Gants, poignées de pinces, embouts de tubes, capuchons, ballons',
 m: 'th ca', fo: 'coq', qt: 'pmg', px: 1, ou: 1,
 oui: ['Outillage très simple', 'Pièces souples et fines, sans joint'], non: ['Seul l’intérieur est précis', 'Une goutte reste souvent au bout'],
 be: ['Cote l’intérieur : c’est la forme qui le donne. L’extérieur dépend du temps de trempage.'],
 cf: [['galvanisation', 'Au trempé aussi, mais on garde le zinc sur la pièce.']], src: 'wk:Dip_moulding',
 dessin(t, s) {
  const pl = u(t, .14, .26) - u(t, .46, .58), dy = pl * 96, ep = U(t, .24, .46), cu = U(t, .6, .74), dec = u(t, .8, .95), f = 'M208 -30V96Q208 124 240 124Q272 124 272 96V-30Z', x2 = (d) => G(`translate(${d} 0)`, D(f, 'ov')), peau = 'M208 26V96Q208 124 240 124Q272 124 272 96V26', col = te('a', 'p', cu), xs = [-104, 0, 104];
  return sol() + D('M74 152H406V268H74Z', 'a', 'stroke="none" opacity=".35"') + R(60, 20 + dy - 10, 360, 16, 'b', 3) + xs.map(x => G(`translate(${x} ${n(28 + dy)})`, D(f, 'oh'), ep > 0 ? G(`translate(0 ${n(dec * 66)})`, L(peau, C.n, ep * 12 + 2.6), L(peau, col, ep * 12)) : '')).join('') + D(rd(74, 164, 332, 104), 'ad', `stroke="none" opacity="${pl > .05 ? .72 : .9}"`) + L('M70 140V270H410V140', 'o', 7)
   + (t < .13 ? xs.map(x => onde(240 + x, 200 - 60, 30, s)).join('') : '') + (t > .6 && t < .75 ? xs.map(x => onde(240 + x + 46, 130, 40, s)).join('') : '') + (t > .14 && t < .27 ? V(446, 70, 446, 120) : t > .46 && t < .58 ? V(446, 120, 446, 70) : dec > 0 && dec < 1 ? V(446, 70, 446, 120) : '')
   + (t < .5 ? T(240, 222, 'plastique liquide') + T(60, 118, 'forme chaude', 112, 100 + dy) : T(66, 128, dec > 0 ? 'embout souple' : 'peau', 104, 128 + dec * 40));
 } });
}
