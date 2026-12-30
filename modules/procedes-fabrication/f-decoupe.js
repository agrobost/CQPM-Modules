/* f-decoupe.js — découper une tôle ou une plaque : rayon, jet, flamme, lame ou poinçon. */
{ const { C, n, R, O, E, D, L, G, NT, op, Hx, DC, RC, rd, U, u, mix, cyc, va, rnd, PI, pol, V, W, T, Z, Zv, H, X, Q, cop, dents, fla, onde, te, froid, vis, boulon, sol } = window.K;
const P = o => window.PROCEDES.push(Object.assign({ f: 'decoupe' }, o));
/* Les quatre découpes au contour montrent la même pièce, pour qu'on puisse les comparer : une tôle vue en perspective, et une loupe sur la coupe. */
const iso = (a, b) => [18 + a + b * .5, 226 - b * .62];
const cont = q => { const r = 47 + 11 * Math.cos(3 * q * 2 * PI), a = q * 2 * PI + .5; return [140 + r * Math.cos(a) * 1.15, 75 + r * Math.sin(a) * 1.15]; }, trou = (j, q) => { const [cx, cy, r] = j ? [140 + 46 * Math.cos(.5 + (j - 1) * 2 * PI / 3) * 1.15, 75 + 46 * Math.sin(.5 + (j - 1) * 2 * PI / 3) * 1.15, 6] : [140, 75, 17]; return [cx + r * Math.cos(q * 2 * PI), cy + r * Math.sin(q * 2 * PI)]; };
const chemin = (f, k, N = 60) => { let d = ''; for (let i = 0; i <= N * k + .001; i++) { const [x, y] = iso(...f(i / N)); d += (i ? 'L' : 'M') + n(x) + ' ' + n(y); } return d; };
/* ep épaisseur dessinée, w largeur du trait de coupe, tete(x, y) la torche, loupe(s, k) le dessin de près */
const plaque = (t, s, id, { ep, w, tete, feu, loupe, sous = '' }) => {
  const kt = [0, 1, 2, 3].map(j => U(t, .06 + j * .05, .1 + j * .05)), kc = U(t, .28, .86), act = t > .06 && t < .86, sort = u(t, .89, .97);
  let pt = iso(...cont(kc)); if (t < .28) { const j = Math.min(3, Math.max(0, Math.floor((t - .06) / .05))); pt = iso(...trou(j, kt[j])); } const [a, b] = iso(0, 0), [c, d] = iso(280, 0), [e, f] = iso(280, 150), [g, h] = iso(0, 150), dep = -sort * 44;
  const trs = kt.map((q, j) => q <= 0 ? '' : q < 1 ? L(chemin(z => trou(j, z), q, 20), 'f', w) : D(chemin(z => trou(j, z), 1, 20) + 'Z', 'pf')).join('');
  return sol(282) + [[30, 0], [150, 0], [270, 0]].map(([q, z]) => { const [x, y] = iso(q, z); return L(`M${x} ${y + ep + 4}V278`, 'b', 7) + L(`M${x + 6} ${y + ep - 4}L${x + 81} ${y - 96}`, 'b', 4, 'opacity=".35"'); }).join('')
   + D(`M${a} ${b}V${b + ep}H${c}V${d}Z`, 'pd') + D(`M${c} ${d}V${d + ep}L${e} ${n(f + ep)}V${n(f)}Z`, 'pd') + D(`M${a} ${b}L${c} ${d}L${e} ${n(f)}L${g} ${n(h)}Z`, 'p')
   + (kc < 1 ? trs + (kc > 0 ? L(chemin(cont, kc), 'f', w) : '') : D(chemin(cont, 1) + 'Z', 'f') + G(`translate(0 ${n(dep)})`, D(chemin(cont, 1) + 'Z', 'pd', `stroke="${C.n}" stroke-width="1" transform="translate(0 ${Math.min(ep, 12)})"`), D(chemin(cont, 1) + 'Z', 'pl'), [0, 1, 2, 3].map(j => D(chemin(z => trou(j, z), 1, 20) + 'Z', 'f')).join('')))
   + (act ? feu(pt[0], pt[1], s) : '') + (t < .88 ? tete(pt[0], pt[1], s) : tete(pt[0] + sort * 60, pt[1] - sort * 40, s))
   + `<clipPath id="k-lp-${id}"><circle cx="394" cy="96" r="76"/></clipPath><circle cx="394" cy="96" r="77" fill="${C.f}"/><g clip-path="url(#k-lp-${id})">${loupe(s, act)}</g><circle cx="394" cy="96" r="77" fill="none" stroke="#fff" stroke-width="2.6"/>` + sous;
};
/* dans la loupe : la tôle coupée en long. À droite le métal plein, à gauche la face déjà coupée, avec ses stries */
const coupe = (y0, ep, xf, pas, s, col) => R(300, y0, xf - 300, ep, 'pl') + Array.from({ length: 14 }, (_, i) => { const x = xf - ((i * pas + s * 14) % (14 * pas)); return x > 304 ? L(`M${n(x)} ${y0}Q${n(x - 1)} ${n(y0 + ep * .5)} ${n(x - 7)} ${y0 + ep}`, 'pd', 1.3, 'opacity=".55"') : ''; }).join('') + D(`M${xf} ${y0}H490V${y0 + ep}H${xf - 7}Q${xf - 1} ${y0 + ep * .5} ${xf} ${y0}Z`, 'p') + Hx(`M${xf} ${y0}H490V${y0 + ep}H${xf - 7}Q${xf - 1} ${y0 + ep * .5} ${xf} ${y0}Z`);
const buse = (x, y, w, h, l, f) => D(`M${n(x - w / 2)} ${n(y - h - l)}H${n(x + w / 2)}V${n(y - h)}L${n(x + w * .16)} ${n(y)}H${n(x - w * .16)}L${n(x - w / 2)} ${n(y - h)}Z`, f);

P({ id: 'laser', n: 'Découpe laser', a: 'laser cutting', k: 1,
 q: 'Un rayon de lumière concentré fond la tôle, et un jet de gaz chasse le métal fondu.',
 d: 9, v: .5,
 s: [[0, 'Le programme vient du dessin à plat de la pièce. Il n’y a ni outil ni moule à fabriquer.'], [.06, 'La machine coupe d’abord les trous : après le contour, la pièce ne serait plus tenue.'], [.28, 'Le rayon suit le contour. Dans la loupe : la lumière fond le métal, le gaz le pousse vers le bas.'], [.86, 'La pièce se détache. Sur la tranche, de fines stries montrent le passage du rayon.']],
 ex: 'Tôlerie, châssis, supports, carters avant pliage, plaques de plexiglas',
 m: 'ac ix al cu ti th bo ca', fo: 'pla tol', qt: 'upmg', px: 2, ra: [1, 7], ou: 0,
 c: [['Épaisseur courante', '0,5 à 10 mm en tôlerie, jusqu’à 32 mm couverts par la norme', 'hubT iso9013'], ['Largeur de la saignée', 'Environ 0,3 mm', 'hubT']],
 oui: ['Aucun outillage : une pièce ou mille, le programme suffit', 'Trait fin, contours compliqués, très rapide sur tôle mince'], non: ['Seulement des plaques ou des tubes', 'Bord chauffé et durci sur l’acier épais', 'Le PVC est interdit : il dégage un gaz corrosif'],
 be: ['Donne des trous au moins aussi larges que la tôle est épaisse.', 'Laisse un peu de matière entre deux découpes, sinon la bande chauffe et se déforme.', 'Fournis le contour à plat en DXF, à l’échelle 1, sans traits en double.'],
 cf: [['plasma', 'Le plasma va plus épais et coûte moins cher, mais coupe moins fin.'], ['jet-eau', 'Le jet d’eau ne chauffe pas la pièce.'], ['poinconnage', 'Pour beaucoup de trous identiques, la poinçonneuse va plus vite.']], src: 'iso9013 hubT etb wk:Laser_cutting',
 dessin: (t, s) => plaque(t, s, 'laser', { ep: 7, w: 2.6, feu: (x, y) => H(x, y, 15) + X(x, y + 8, s, { k: 12, dir: 90, ouv: 70, l: 36, g: 20, v: 2.6 }), tete: (x, y) => R(x - 15, y - 118, 30, 74, 'bh', 4) + buse(x, y - 5, 22, 18, 20, 'o') + R(x - 17, y - 62, 34, 8, 'od', 2) + (t > .06 && t < .86 ? L(`M${n(x)} ${n(y - 5)}V${n(y)}`, 'hl', 3) : ''),
  loupe: (z, on) => coupe(94, 42, 394, 9, z) + D('M372 10H424V44L408 72H388L372 44Z', 'o') + D('M380 10H416V44L402 72H394L380 44Z', '#5a4631', NT) + (on ? D('M382 10H414L399 72L397.500 134H392L395 72Z', 'h', 'stroke="none" opacity=".6"') + D('M391 10H405L398.500 72L396.500 130H393.500L396 72Z', 'hl', NT) + [0, 1, 2, 3].map(i => { const q = cyc(z * 1.6 + i / 4, 1); return L(`M${n(mix(386, 392, q))} ${n(mix(24, 84, q))}v9M${n(mix(410, 401, q))} ${n(mix(24, 84, q))}v9`, 'e', 2.6); }).join('') + L('M393 98Q391 118 386 136', 'h', 6) + H(394, 100, 20, .9) + X(388, 136, z, { k: 12, dir: 96, ouv: 40, l: 34, g: 8, v: 2.4, w: 2.8 }) : '') + V(410, 158, 440, 158),
  sous: T(306, 26, 'gaz', 384, 50) + T(474, 194, 'métal fondu chassé', 388, 146, 'e') }) });

P({ id: 'jet-eau', n: 'Découpe au jet d’eau', a: 'waterjet cutting', k: 1,
 q: 'De l’eau sous une pression énorme, chargée de sable, traverse l’acier, la pierre ou le verre, sans chauffer.',
 d: 9, v: .5,
 s: [[0, 'Une pompe pousse l’eau à plusieurs milliers de bars. Elle sort par un trou de quelques dixièmes de millimètre.'], [.06, 'Pour les matières dures, on ajoute du sable fin dans le jet : c’est lui qui use le métal.'], [.28, 'Le jet suit le contour. Dans la loupe : les grains arrachent la matière, et le jet se courbe un peu vers l’arrière.'], [.86, 'La pièce sort froide : ni bord durci, ni déformation, ni peinture brûlée.']],
 ex: 'Titane et inox épais, pierre, carrelage, verre, mousse, composites, joints',
 m: 'ac ix fo al cu ti du th td ca co ce ve bo', fo: 'pla', qt: 'upm', px: 2, ou: 0,
 c: [['Épaisseur', 'Jusqu’à 600 mm selon la matière', 'epflJ'], ['Pression', 'Jusqu’à 6 150 bar', 'epflJ'], ['Vitesse du jet', '900 à 1 200 m/s', 'epflJ'], ['Largeur de la saignée', '1 à 1,3 mm avec abrasif', 'wk:Water_jet_cutter']],
 oui: ['Coupe presque tout, même ce que la chaleur abîme', 'Aucune zone chauffée'], non: ['Plus lent et plus cher que le laser sur tôle mince', 'Impossible sur le verre trempé : il éclate'],
 be: ['Compte un rayon intérieur d’au moins la moitié du jet : environ 0,7 mm.', 'Un peu de dépouille apparaît sur les fortes épaisseurs : dis quelle face est la bonne.'],
 cf: [['laser', 'Le laser est plus fin et plus rapide sur l’acier mince.'], ['edm-fil', 'Le fil est bien plus précis, mais seulement sur le métal.']], src: 'epflJ wk:Water_jet_cutter hubT',
 dessin: (t, s) => plaque(t, s, 'jet', { ep: 22, w: 4, feu: (x, y) => Array.from({ length: 12 }, (_, i) => { const q = cyc(s * 2.4 + i / 12, 1), a = (90 + (rnd(i) - .5) * 80) * PI / 180; return O(x + Math.cos(a) * 34 * q, y + 24 + Math.sin(a) * 30 * q, 2 * (1 - q) + .6, 'e', NT); }).join('') + O(x, y, 5, 'e', 'stroke="#fff" stroke-width="1.4"'), tete: (x, y) => R(x - 4, y - 130, 8, 60, 'ov') + R(x - 14, y - 82, 28, 28, 'bh', 3) + R(x - 5, y - 56, 10, 50, 'oh', 1) + L(`M${n(x + 12)} ${n(y - 66)}Q${n(x + 34)} ${n(y - 70)} ${n(x + 34)} ${n(y - 126)}`, 's', 6) + (t > .06 && t < .86 ? L(`M${n(x)} ${n(y - 6)}V${n(y)}`, 'e', 3.4) : ''),
  loupe: (z, on) => coupe(82, 72, 394, 8, z) + R(382, 0, 24, 62, 'oh') + R(391, 0, 6, 62, 'ed', 0, NT) + (on ? L('M394 0V84Q393 122 384 176', 'e', 7) + L('M394 0V84Q393 122 384 176', '#fff', 2, 'opacity=".7"') + [0, 1, 2, 3, 4, 5, 6].map(i => { const q = cyc(z * 1.8 + i / 7, 1), y = 6 + q * 160; return O(394 - (y > 84 ? ((y - 84) / 92) ** 2 * 10 : 0) + (rnd(i) - .5) * 5, y, 3, 's', `stroke="${C.n}" stroke-width=".8"`); }).join('') : '') + V(418, 172, 446, 158),
  sous: T(294, 26, 'eau et sable', 388, 74) + T(474, 194, 'face striée', 340, 130, 'e') }) });

P({ id: 'plasma', n: 'Découpe plasma', a: 'plasma cutting', k: 1,
 q: 'Un arc électrique transforme un gaz en plasma brûlant, qui fond et souffle le métal.',
 d: 8, v: .5,
 s: [[0, 'La torche approche. Un arc électrique saute entre son électrode et la tôle.'], [.06, 'Le gaz traverse l’arc, devient conducteur et brûlant : c’est le plasma. Il perce la tôle.'], [.28, 'Le jet est plus large que celui d’un laser : la saignée aussi, et les bords penchent un peu.'], [.86, 'La pièce tombe. Il reste parfois une bavure à enlever dessous.']],
 ex: 'Charpente métallique, bennes, cuves, réparation, découpe à la main',
 m: 'ac ix al cu fo ti', fo: 'pla', qt: 'upm', px: 1, ou: 0,
 c: [['Épaisseur', '0,5 à 150 mm', 'iso9013'], ['Précision', 'Environ ±0,5 mm', 'hubT']],
 oui: ['Rapide sur l’acier moyen et épais', 'Machine bien moins chère qu’un laser, existe en torche à main'], non: ['Bords inclinés, petits trous grossiers', 'Bruit, fumée, bord durci'],
 be: ['Ne lui confie pas un trou de passage de vis : perce-le ensuite.', 'Garde une surépaisseur si le bord doit être usiné.'],
 cf: [['laser', 'Plus précis et plus fin, mais plus cher.'], ['oxycoupage', 'Réservé à l’acier, mais imbattable sur le très épais.']], src: 'iso9013 hubT wk:Plasma_cutting',
 dessin: (t, s) => plaque(t, s, 'plasma', { ep: 14, w: 5.4, feu: (x, y) => H(x, y, 26) + X(x, y + 14, s, { k: 22, dir: 90, ouv: 90, l: 54, g: 24, v: 2.4, w: 2.4 }), tete: (x, y) => R(x - 13, y - 112, 26, 60, 'bh', 5) + buse(x, y - 9, 26, 16, 28, 'o') + L(`M${n(x)} ${n(y - 112)}q4 -20 30 -28`, 'b', 9) + (t > .06 && t < .86 ? L(`M${n(x)} ${n(y - 9)}V${n(y)}`, 'hl', 5) : ''),
  loupe: (z, on) => coupe(100, 48, 398, 11, z) + D('M362 0H434V48L412 78H404V62L416 40V0H380V40L392 62V78H384L362 48Z', 'o') + D('M390 0H406V46L398 58L390 46Z', 'od') + (on ? D(`M394 58L388 100Q385 128 ${n(374 + Math.sin(z * 30) * 3)} 170H${n(404 + Math.sin(z * 26) * 3)}Q408 128 406 100L402 58Z`, 'h', 'stroke="none" opacity=".75"') + D('M396 58L393 100L388 160H396L402 100L400 58Z', 'hl', NT) + H(398, 100, 26, .8) + X(390, 150, z, { k: 14, dir: 95, ouv: 60, l: 34, g: 8, v: 2.6, w: 3 }) + [0, 1, 2].map(i => { const q = cyc(z * 1.8 + i / 3, 1); return L(`M385 ${n(4 + q * 40)}v8M411 ${n(4 + q * 40)}v8`, 'e', 2.8); }).join('') : '') + V(424, 166, 452, 150),
  sous: T(292, 26, 'électrode', 392, 34) + T(286, 60, 'gaz', 384, 34) + T(474, 194, 'arc plasma', 396, 136, 'e') }) });

P({ id: 'oxycoupage', n: 'Oxycoupage', a: 'oxy-fuel cutting, chalumeau', k: 1,
 q: 'On chauffe l’acier au rouge, puis un jet d’oxygène pur le fait brûler : il se coupe tout seul.',
 d: 8, v: .5,
 s: [[0, 'Une couronne de petites flammes chauffe un point de la tôle.'], [.06, 'Quand l’acier est rouge vif, on ouvre l’oxygène. Le fer brûle, et cette combustion donne encore de la chaleur.'], [.28, 'Le jet chasse l’oxyde fondu. La coupe avance, même dans une tôle très épaisse.'], [.86, 'La pièce est séparée. Le bord garde une croûte d’oxyde à meuler.']],
 ex: 'Tôles fortes, charpente, construction navale, démolition',
 m: 'ac', fo: 'pla', qt: 'upm', px: 1, ra: [19, 42], ou: 0,
 c: [['Épaisseur', '3 à 300 mm', 'iso9013']],
 oui: ['Acier très épais, avec un matériel simple et transportable'], non: ['Seulement l’acier peu allié : l’inox, l’aluminium et la fonte ne brûlent pas ainsi', 'Bord grossier, zone chauffée large'],
 be: ['Laisse plusieurs millimètres à usiner sur les bords qui comptent.', 'Attention aux petites pièces : elles se déforment en refroidissant.'],
 cf: [['plasma', 'Plus rapide en dessous de quelques centimètres, et il coupe aussi l’inox et l’aluminium.']], src: 'iso9013 etb',
 dessin: (t, s) => plaque(t, s, 'oxy', { ep: 32, w: 5, feu: (x, y) => H(x, y, 24) + X(x, y + 34, s, { k: 24, dir: 92, ouv: 60, l: 44, g: 26, v: 2, w: 2.6 }), tete: (x, y) => R(x - 5, y - 130, 10, 76, 'ov') + L(`M${n(x - 11)} ${n(y - 130)}V${n(y - 66)}M${n(x + 11)} ${n(y - 130)}V${n(y - 66)}`, '#d9a441', 6) + R(x - 15, y - 70, 30, 14, 'b', 3) + buse(x, y - 12, 20, 14, 32, '#d9a441') + (t > .02 && t < .86 ? G(`translate(${n(x)} ${n(y - 12)}) scale(1 -1)`, fla(-5, 0, 13, s, 6), fla(5, 0, 13, s + 1, 6)) : ''),
  loupe: (z, on) => coupe(82, 80, 394, 7, z) + R(376, 82, 18, 80, 'h', 0, 'opacity=".35"') + D('M368 0H420V58H368Z', '#d9a441') + R(389, 0, 10, 58, 'ed', 0, NT) + R(374, 0, 5, 58, '#7d5b1c', 0, NT) + R(409, 0, 5, 58, '#7d5b1c', 0, NT) + (on || t < .06 ? G('translate(0 58) scale(1 -1)', fla(376, 0, 24, z, 10), fla(412, 0, 24, z + 2, 10)) : '') + (on ? L('M394 58V90Q393 130 383 176', 'e', 6) + L('M396 84Q396 130 386 172', 'h', 5) + H(396, 84, 22) + X(384, 164, z, { k: 12, dir: 100, ouv: 40, l: 28, g: 6, v: 2, w: 3.4, f: 'h' }) : '') + V(422, 172, 448, 156),
  sous: T(292, 26, 'oxygène pur', 392, 34) + T(290, 66, 'flamme', 374, 70) + T(474, 194, 'fer qui brûle', 394, 110, 'e') }) });

P({ id: 'cisaillage', n: 'Cisaillage', a: 'guillotine, shearing', k: 1,
 q: 'Une grande lame descend et coupe la tôle en ligne droite, comme une paire de ciseaux.',
 d: 7, v: .52,
 s: [[0, 'On pousse la tôle contre une butée réglable : elle donne la longueur de la bande.'], [.22, 'Des presseurs plaquent la tôle sur la table.'], [.34, 'La lame du haut est inclinée. Elle coupe d’un bord à l’autre, ce qui demande moins de force.'], [.7, 'La bande tombe. Sur la tranche : une partie lisse, puis une partie arrachée.']],
 ex: 'Débit des tôles en bandes et en rectangles, avant pliage ou poinçonnage',
 m: 'ac ix al cu', fo: 'pla', qt: 'upmg', px: 1, ou: 0,
 c: [['Jeu entre les lames', 'De 5 à 40 % de l’épaisseur selon la tôle et le bord voulu', 'wk:Shearing_(manufacturing)']],
 oui: ['Immédiat, sans chute ni copeau, très bon marché'], non: ['Lignes droites seulement', 'La bande étroite vrille', 'Bavure d’un côté'],
 be: ['Prévois des flans rectangulaires qui s’emboîtent bien dans la tôle du commerce.', 'Indique le côté de la bavure si on doit y passer la main.'],
 cf: [['poinconnage', 'Le poinçonnage fait des trous et des contours.'], ['laser', 'Le laser suit n’importe quel contour.']], src: 'wk:Shearing_(manufacturing)',
 dessin(t, s) {
  const av = u(t, .02, .2), pr = u(t, .22, .32) * (1 - u(t, .82, .9)), k = u(t, .34, .68) * (1 - u(t, .82, .95)), coup = U(t, .42, .62), ch = u(t, .62, .8), xl = 292, ym = 180, ep = 14, x1 = mix(300, 392, av), yb = mix(96, 206, k);
  return sol() + D('M40 194H284V252H40Z', 'b') + R(258, 194, 34, 40, 'o', 2) + R(396, 150, 14, 50, 'od', 2) + L('M410 176H470', 'od', 8)
   + (coup < 1 ? R(x1 - 340, ym, 340, ep, 'p', 0) + (coup > 0 ? R(xl - .5, ym, 3, ep * coup, 'f', 0, NT) : '') : R(x1 - 340, ym, xl - x1 + 340, ep, 'p') + G(`translate(${n(xl + 2 + ch * 6)} ${n(ym + ch * 62)}) rotate(${n(ch * 16)})`, R(0, 0, x1 - xl, ep, 'pl')))
   + R(196, mix(80, 122, pr), 46, 58, 'oh', 3) + R(204, 40, 30, mix(80, 122, pr) - 36, 'bh') + R(270, 20, 90, Math.max(20, yb - 40), 'b', 3) + D(`M${xl + 1} ${n(yb - 26)}H336V${n(yb - 14)}L${xl + 1} ${n(yb)}Z`, 'ol') + boulon(320, yb - 34)
   + R(24, 24, 146, 92, 'f', 8, 'stroke="#fff" stroke-width="2.2"') + R(36, 84, 122, 8, 'p') + D(`M34 ${n(mix(40, 74, k))}H160V${n(mix(56, 90, k))}L34 ${n(mix(66, 102, k))}Z`, 'ol') + (k > .4 ? R(36, 84, Math.min(122, (k - .4) * 220), 8, 'f', 0, 'opacity=".6"') : '')
   + (t < .2 ? V(80, 168, 140, 168) : t < .7 ? V(376, 40, 376, 92) : '') + T(97, 134, 'vue de face : lame inclinée') + T(420, 118, 'butée', 404, 156) + T(428, 40, 'lame', 332, Math.max(30, yb - 18)) + T(219, 30, 'presseur', 219, 66) + T(90, 184, 'tôle', 90, 186) + (ch > .5 ? T(410, 262, 'bande coupée', 360, 256) : '');
 } });

P({ id: 'poinconnage', n: 'Poinçonnage et découpage à la presse', a: 'punching, blanking', k: 1,
 q: 'Un poinçon pousse la tôle dans une matrice : le trou et la pièce sortent d’un seul coup.',
 d: 8, v: .46,
 s: [[0, 'La tôle est posée entre le poinçon, au-dessus, et la matrice percée, en dessous.'], [.12, 'Le poinçon descend. La tôle plie un peu, puis se coupe sur le bord.'], [.4, 'À mi-épaisseur, elle casse net : le débouchure tombe dans la matrice.'], [.55, 'Le dévêtisseur retient la tôle pendant que le poinçon remonte. La tôle avance d’un pas.'], [.62, 'En grande série, un outil à suivre fait un trou, puis un autre, puis le contour, à chaque coup de presse.']],
 ex: 'Rondelles, pattes, tôles perforées, cosses électriques, tôles de moteurs',
 m: 'ac ix al cu th', fo: 'pla tol', qt: 'pmg', px: 2, ou: 2,
 c: [['Jeu poinçon-matrice', 'Toujours plus petit que l’épaisseur, et d’autant plus grand que la tôle est épaisse', 'wk:Punching']],
 oui: ['Une fraction de seconde par trou', 'Très bon marché en série'], non: ['Outil propre à la forme du trou', 'Bavure et bord en partie arraché', 'Bruyant'],
 be: ['Ne fais pas un trou plus petit que l’épaisseur : le poinçon casserait.', 'Choisis un diamètre d’outil standard : la poinçonneuse l’a déjà.', 'Garde au moins une à deux épaisseurs entre un trou et le bord.'],
 cf: [['decoupage-fin', 'Le découpage fin donne un bord lisse sur toute l’épaisseur.'], ['laser', 'Le laser n’a pas besoin d’outil : mieux pour les petites séries.'], ['emboutissage', 'L’emboutissage ne coupe pas : il étire la tôle dans la matrice.']], src: 'wk:Punching',
 dessin(t, s) {
  const N = 3, z = U(t, .04, .96) * N, i = Math.min(N - 1, Math.floor(z)), q = z - i, de = u(q, .08, .42) * (1 - u(q, .52, .74)), av = (i + (i < N - 1 ? u(q, .78, .98) : 0)) * 74, casse = q > .36, chu = U(q, .36, .8), ym = 176, ep = 18, yp = mix(ym - 34, ym + 30, de), pen = Math.max(0, Math.min(1, (yp - ym) / ep));
  const trous = []; for (let j = 0; j < i + (casse ? 1 : 0); j++) trous.push(240 - av + j * 74); const bout = trous.map(x => R(x - 24, ym - .7, 48, ep + 1.4, 'f', 0, NT) + L(`M${n(x - 24)} ${ym}v${ep}M${n(x + 24)} ${ym}v${ep}`, C.n, 1.4)).join('');
  return sol() + RC(96, ym + ep, 118, 62, 'o') + RC(266, ym + ep, 118, 62, 'o') + R(80, 256, 320, 16, 'b', 3) + R(214, ym + ep, 52, 62, 'f', 0, NT)
   + R(0, ym, 480, ep, 'p', 0, NT) + Hx(rd(0, ym, 480, ep)) + L(`M0 ${ym}H480M0 ${ym + ep}H480`, C.n, 1.4) + bout
   + (casse ? G(`translate(0 ${n(chu * chu * 60)})`, R(216, ym + pen * 4, 48, ep, 'pl')) : pen > 0 ? R(216, ym + pen * 8, 48, ep, 'pl') : '')
   + [0, 1].map(j => R(120 + j * 146, ym - 24, 94, 18, 'b', 2)).join('') + R(216, yp - 104, 48, 104, 'oh', 1) + R(150, yp - 132, 180, 28, 'b', 4) + [170, 300].map(x => L(`M${x} ${n(yp - 104)}` + Array.from({ length: 6 }, (_, j) => `l${j % 2 ? 12 : -12} ${n((ym - 24 - yp + 104) / 6)}`).join(''), 'od', 3)).join('')
   + (q < .42 ? V(392, 62, 392, 112) : q < .76 ? V(392, 112, 392, 62) : V(410, 158, 356, 158))
   + T(80, 72, 'poinçon', 222, Math.max(60, yp - 60)) + T(58, 140, 'dévêtisseur', 130, ym - 16) + T(140, 232, 'matrice') + T(420, 232, 'débouchure', 262, 236) + T(440, 166, 'tôle');
 } });

P({ id: 'decoupage-fin', n: 'Découpage fin', a: 'fineblanking',
 q: 'On pince la tôle si fort qu’elle ne peut pas se déchirer : le bord sort lisse sur toute l’épaisseur.',
 d: 7, v: .55,
 s: [[0, 'Une presse à trois mouvements : un serre-flan, un poinçon et un contre-poinçon.'], [.15, 'Le serre-flan enfonce une petite arête en V autour du contour. La tôle ne peut plus fuir.'], [.38, 'Le poinçon et le contre-poinçon descendent ensemble, avec un jeu presque nul : le métal est tranché, pas arraché.'], [.8, 'Le contre-poinçon remonte et éjecte une pièce plate, à bord droit et lisse.']],
 ex: 'Engrenages plats, cames, mécanismes de sièges et de ceintures d’automobile',
 m: 'ac ix al cu', fo: 'pla', qt: 'mg', px: 3, ou: 3,
 c: [['Série minimale', '1 000 à 20 000 pièces selon la forme', 'wk:Fineblanking']],
 oui: ['Bord fonctionnel sans reprise : une denture peut servir telle quelle'], non: ['Presse et outil très chers'],
 be: ['Demande-le quand la tranche travaille (denture, came). Sinon un poinçonnage ordinaire suffit.'],
 cf: [['poinconnage', 'Au poinçonnage, un tiers du bord est lisse et le reste est arraché.']], src: 'wk:Fineblanking',
 dessin(t, s) {
  const se = u(t, .12, .28) * (1 - u(t, .72, .8)), k = u(t, .36, .7), rem = u(t, .82, .97), ym = 140, ep = 34, dy = k * 40, yo = (1 - se) * 34;
  return sol() + RC(70, ym + ep, 118, 82, 'o') + RC(292, ym + ep, 118, 82, 'o') + R(60, 256, 360, 16, 'b', 3)
   + R(60, ym, 128, ep, 'p') + Hx(rd(60, ym, 128, ep)) + R(292, ym, 128, ep, 'p') + Hx(rd(292, ym, 128, ep)) + (k > 0 ? D(rd(189, ym, 102, dy), 'f', NT) : '')
   + R(189, ym + dy - rem * 40, 102, ep, 'pl') + Hx(rd(189, ym + dy - rem * 40, 102, ep)) + R(190, ym + ep + dy - rem * 40, 100, 100, 'oh')
   + R(190, ym - 104 + dy - rem * 66, 100, 104, 'oh') + D(`M60 ${n(ym - 40 - yo)}H187V${n(ym - yo)}H170L163 ${n(ym + 9 - yo)}L156 ${n(ym - yo)}H60Z`, 'b') + D(`M420 ${n(ym - 40 - yo)}H293V${n(ym - yo)}H310L317 ${n(ym + 9 - yo)}L324 ${n(ym - yo)}H420Z`, 'b')
   + (se > .5 && t < .72 ? V(110, 52, 110, 92) + V(370, 52, 370, 92) : '') + (k > 0 && t < .72 ? V(240, 16, 240, 56) : rem > 0 ? V(240, 226, 240, 190) : '')
   + T(62, 82, 'arête en V', 162, ym - 2 - yo) + T(426, 82, 'serre-flan', 390, ym - 26 - yo) + T(396, 30, 'poinçon', 284, Math.max(24, ym - 94 + dy - rem * 66)) + T(120, 240, 'matrice') + T(240, 290, 'contre-poinçon', 240, 262);
 } });

P({ id: 'emporte-piece', n: 'Découpe à l’emporte-pièce', a: 'die cutting, forme de découpe',
 q: 'Une lame d’acier pliée au contour voulu, plantée dans du bois, tranche les matières souples d’un coup.',
 d: 6, v: .5,
 s: [[0, 'La forme est faite d’une lame fine, enfoncée dans une planche. Autour, de la mousse pour éjecter.'], [.15, 'On pose la feuille sur une plaque de plastique, et la presse descend.'], [.45, 'La lame traverse la feuille et s’arrête sur la plaque.'], [.65, 'La mousse se détend et repousse la pièce.']],
 ex: 'Joints plats, cartons d’emballage, mousses, cuir, autocollants',
 m: 'ca th bo', fo: 'pla', qt: 'pmg', px: 2, ou: 1,
 oui: ['Outil simple et peu cher', 'Très rapide sur des matières souples empilées'], non: ['Matières minces et souples seulement', 'Le bord se creuse un peu quand la matière est épaisse'],
 be: ['Dessine les joints plats avec des trous pas trop près du bord : la lame a besoin de place.'],
 cf: [['poinconnage', 'Pour le métal, il faut un poinçon et une matrice.']], src: 'wk:Die_cutting_(web)',
 dessin(t, s) {
  const k = u(t, .15, .46) * (1 - u(t, .6, .8)), coupe = t > .46, y0 = 196, yl = mix(88, y0 + 13, k), rem = t > .6 ? 1 : 0, mou = Math.max(0, yl - (y0 - 8)), lam = [112, 184, 296, 368];
  return sol() + R(60, 238, 360, 34, 'b', 3) + R(70, y0 + 12, 340, 30, '#dfe7df', 2) + R(74, y0, 332, 12, 'p') + (coupe ? lam.map(x => L(`M${x} ${y0 - 1}v14`, 'f', 3)).join('') : '')
   + (coupe && t > .8 ? op(u(t, .8, .86), G(`translate(0 ${n(-u(t, .82, .95) * 30)})`, R(113, y0, 70, 12, 'pl'), R(297, y0, 70, 12, 'pl'), L('M113 188', 'm', 1))) : '')
   + G(`translate(0 ${n(yl - 40)})`, R(70, -34, 340, 40, '#b98a58', 3), L('M80 -24H400M80 -8H400', '#8d6538', 1.4, 'opacity=".6"'), lam.map(x => [-1, 1].map(q => { const h = 40 - Math.min(24, mou); return R(q < 0 ? x - 20 : x + 3, 6, 17, h, 's', 2); }).join('') + D(`M${x - 2.4} -20V34L${x} 41L${x + 2.4} 34V-20Z`, 'ol')).join('')) + R(50, yl - 104, 380, 30, 'b', 4)
   + (t < .5 ? V(446, 80, 446, 126) : t < .8 ? V(446, 126, 446, 80) : '') + T(74, 40, 'planche', 90, yl - 60) + T(236, Math.max(30, yl - 116), 'lame d’acier', 296, yl - 56) + T(430, 176, 'mousse', 376, yl - 16) + T(240, y0 + 32, 'feuille de caoutchouc', 240, y0 + 7);
 } });

P({ id: 'fil-chaud', n: 'Découpe au fil chaud', a: 'hot wire cutting',
 q: 'Un fil tendu, chauffé par le courant, fond la mousse sur son passage.',
 d: 7, v: .5,
 s: [[0, 'Un fil résistant, comme celui d’un grille-pain, est tendu et parcouru par un courant.'], [.1, 'Il fond la mousse juste devant lui : il avance sans vraiment la toucher.'], [.5, 'Avec deux chariots indépendants, le fil s’incline : on fait une aile d’avion en une passe.'], [.9, 'La coupe est lisse. Le noyau sert souvent de modèle ou de mandrin.']],
 ex: 'Isolation, emballage, noyaux d’ailes, lettres d’enseigne, modèles de fonderie',
 m: 'th', fo: 'pla mas pro', qt: 'upm', px: 1, ou: 0,
 oui: ['Très simple et bon marché', 'Coupe des blocs entiers sans poussière'], non: ['Seulement les mousses qui fondent (polystyrène, polypropylène)', 'Fumées à aspirer'],
 be: ['Ne dessine que des formes réglées : le fil reste droit d’un bout à l’autre.'],
 cf: [['edm-fil', 'Le fil d’électroérosion coupe le métal avec des étincelles.'], ['mousse-perdue', 'La mousse découpée peut servir de modèle à couler.']], src: 'gen',
 dessin(t, s) {
  const k = U(t, .1, .9), x = mix(58, 420, k), pr = q => { const u1 = (q - 100) / 280; return u1 <= 0 || u1 >= 1 ? 0 : 58 * (1.45 * Math.sqrt(u1) - .63 * u1 - 1.7 * u1 * u1 + 1.42 * u1 ** 3 - .52 * u1 ** 4) * 1.5; }; let d = '', dh = ''; for (let q = 70; q <= Math.min(410, x); q += 5) d += (d ? 'L' : 'M') + n(q) + ' ' + n(170 - pr(q)); const y = 170 - pr(Math.min(410, x));
  for (let q = 100; q <= 380; q += 6) dh += (dh ? 'L' : 'M') + q + ' ' + n(170 - pr(q)); const fini = u(t, .91, .99);
  return sol() + R(40, 236, 400, 36, 'b', 3) + D('M70 236V104L100 84H440V216L410 236Z', 'p') + R(70, 104, 340, 132, 'qm') + D('M70 104L100 84H440L410 104Z', 'pl') + (d ? L(d, 'f', 4) : '') + (fini > 0 ? G(`translate(0 ${n(-fini * 34)})`, D('M70 104H410V170H380' + dh.slice(1).split('L').reverse().map(z => 'L' + z).join('') + 'H70Z', 'qm', `stroke="${C.n}" stroke-width="1.4"`), D('M70 104L100 84H440L410 104Z', 'pl'), D('M410 104L440 84V150L410 170Z', 'p')) : '')
   + L(`M${n(x)} ${n(y)}l44 -30`, 'h', 3.4) + H(x, y, 14 + 3 * Math.sin(s * 9), .9) + (t > .1 && t < .9 ? onde(x - 8, y - 12, 26, s, 'e') : '') + L(`M${n(x)} ${n(y)}V46M${n(x + 44)} ${n(y - 30)}V30`, 'o', 5) + R(x - 14, 30, 28, 18, 'b', 3) + R(x + 30, 16, 28, 18, 'b', 3)
   + V(x > 330 ? x - 80 : x + 76, 52, x > 330 ? x - 30 : x + 126, 52) + T(x > 240 ? 130 : 380, 70, 'fil chaud', x + 20, y - 14) + T(210, 222, 'bloc de mousse');
 } });
}
