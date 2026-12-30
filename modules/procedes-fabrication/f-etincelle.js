/* f-etincelle.js — enlever de la matière sans outil coupant : étincelles, acide, ultrasons, rayons. */
{ const { C, n, R, O, E, D, L, G, NT, op, Hx, DC, RC, rd, U, u, mix, cyc, va, rnd, PI, pol, V, W, T, Z, Zv, H, X, Q, cop, dents, fla, onde, te, froid, vis, boulon, sol } = window.K;
const P = o => window.PROCEDES.push(Object.assign({ f: 'etincelle' }, o));
/* petits éclairs entre deux points voisins */
const ecl = (x, y, s, i, h = 9) => { const v = Math.floor(s * 14) + i * 7, a = rnd(v); return a > .45 ? L(`M${n(x)} ${n(y)}l${n((rnd(v + 1) - .5) * 7)} ${n(h * .4)}l${n((rnd(v + 2) - .5) * 7)} ${n(h * .6)}`, 'hl', 2.2) + H(x, y + h / 2, 9, .8) : ''; };

P({ id: 'edm-fil', n: 'Électroérosion à fil', a: 'découpe au fil, wire EDM', k: 1,
 q: 'Un fil fin comme un cheveu, parcouru par du courant, découpe l’acier trempé sans jamais le toucher.',
 d: 10, v: .5,
 s: [[0, 'On perce un petit trou de départ et on y enfile un fil de laiton. La pièce baigne dans de l’eau très pure, qui isole.'], [.1, 'Entre le fil et la pièce, des étincelles éclatent des milliers de fois par seconde. Chacune fond et arrache un grain de métal.'], [.35, 'Le fil défile sans arrêt : la partie usée est jetée, la partie neuve arrive. L’eau emporte les débris.'], [.86, 'Le contour se referme. Le noyau se détache : la découpe est nette, sans bavure et sans effort sur la pièce.']],
 ex: 'Outils de presse, poinçons et matrices, clavettes et engrenages en acier trempé, pièces d’horlogerie',
 m: 'ac ix fo al cu ti du', fo: 'pla mas', qt: 'up', px: 4, ra: [.4, 1.6], ou: 0,
 c: [['Fil', 'Laiton ou cuivre, Ø 0,02 à 0,3 mm', 'epflE'], ['Largeur de la saignée', 'Environ 0,34 mm avec un fil de 0,25 mm', 'wk:Electrical_discharge_machining'], ['Température d’une étincelle', '8 000 à 12 000 °C, sur un point minuscule', 'epflE']],
 oui: ['Coupe l’acier trempé le plus dur, avec une très grande précision', 'Aucun effort : une paroi très fine ne plie pas', 'Le fil peut s’incliner : dépouilles et formes réglées'],
 non: ['Seulement des matières qui conduisent le courant', 'La découpe traverse toujours la pièce : pas de poche borgne', 'Lent'],
 be: ['Un angle rentrant a toujours un petit rayon : celui du fil, plus l’étincelle. Accepte au moins 0,2 mm.', 'Pour une fenêtre fermée, prévois où percer le trou de départ.', 'Trempe d’abord, découpe ensuite : la pièce ne se déformera plus.'],
 cf: [['edm-enfoncage', 'L’enfonçage creuse une forme borgne avec une électrode taillée à cette forme.'], ['fil-chaud', 'Le fil chaud fond la mousse, il ne coupe pas le métal.']], src: 'epflE rjc',
 dessin(t, s) {
  const pts = [[330, 214], [330, 176], [354, 152], [396, 152], [420, 176], [420, 214], [398, 214], [398, 190], [352, 190], [352, 214]], lg = [0]; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; lg.push(lg[i] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
  const tot = lg[pts.length], k = U(t, .12, .86), pos = d => { let i = 0; while (i < pts.length - 1 && lg[i + 1] < d) i++; const a = pts[i], b = pts[(i + 1) % pts.length], q = Math.min(1, (d - lg[i]) / (lg[i + 1] - lg[i])); return [mix(a[0], b[0], q), mix(a[1], b[1], q), i]; };
  const [fx, fy, fi] = pos(k * tot), entr = U(t, .08, .12), px = t < .12 ? mix(312, 330, entr) : fx, py = t < .12 ? mix(232, 214, entr) : fy; let d = 'M312 232L330 214'; for (let i = 1; i <= fi; i++) d += `L${pts[i][0]} ${pts[i][1]}`; d += `L${n(fx)} ${n(fy)}`;
  const act = t > .08 && t < .86, chute = u(t, .89, .99), x = mix(104, 128, U(t, .08, .86)), def = s * 60;
  return R(8, 116, 226, 156, 'f', 4, `stroke="${C.o}" stroke-width="3"`) + D('M10 130H232V270H10Z', 'ed', 'stroke="none" opacity=".33"') + R(8, 270, 226, 8, 'b')
   + RC(24, 160, x - 24 - 3, 66, 'p') + R(x - 3, 160, 6, 66, 'pf', 0, NT) + D(`M${n(x + 3)} 160H214V226H${n(x + 3)}Z`, 'pl') + R(24, 226, 40, 44, 'b') + R(180, 226, 34, 44, 'b')
   + (act ? Array.from({ length: 9 }, (_, i) => ecl(x + 3, 162 + i * 7, s, i, 5)).join('') : '')
   + L(`M${n(x)} 40V262`, '#e9c46a', 3) + `<path d="M${n(x)} 40V262" stroke="#fff6d8" stroke-width="3" stroke-dasharray="3 9" stroke-dashoffset="${n(-def)}"/>` + R(x - 13, 122, 26, 22, 'o', 3) + R(x - 13, 240, 26, 22, 'o', 3) + L(`M${n(x)} 40L46 40`, '#e9c46a', 3) + O(46, 62, 24, 'b') + O(46, 62, 22, '#e9c46a') + G(`translate(46 62) rotate(${n(def * 2.4)})`, L('M-20 0H20M0 -20V20', '#a8842f', 2)) + O(46, 62, 7, 'od')
   + V(x + 26, 60, x + 26, 100) + [0, 1, 2].map(i => op(act ? .9 : 0, L(`M${n(x - 6 + i * 6)} ${146 + cyc(s * 2 + i / 3, 1) * 10}v5`, 'e', 2.4))).join('')
   + R(262, 92, 206, 178, 'p', 4) + (chute > 0 ? D('M330 214V176L354 152H396L420 176V214H398V190H352V214Z', 'f', `stroke="${C.n}" stroke-width="3"`) : '') + O(312, 232, 7, 'f') + L(d, 'f', 5) + (chute > 0 ? G(`translate(0 ${n(-chute * 60)})`, D('M332 212V177L355 154H395L418 177V212H400V188H350V212Z', 'pl')) : '')
   + (act ? H(px, py, 15, .9) + X(px, py, s, { k: 6, dir: 0, ouv: 360, l: 18, g: 0, v: 3 }) : '') + (t < .88 ? O(px, py, 3.4, '#e9c46a') : '')
   + T(158, 32, 'fil de laiton', x, 54) + T(178, 148, 'eau') + T(66, 206, 'pièce') + T(365, 82, 'la même pièce, vue de dessus') + T(376, 260, 'trou de départ', 314, 236) ;
 } });

P({ id: 'edm-enfoncage', n: 'Électroérosion par enfonçage', a: 'étincelage, die-sinking EDM', k: 1,
 q: 'Une électrode à la forme voulue descend dans l’acier : les étincelles y creusent son empreinte exacte.',
 d: 9, v: .55,
 s: [[0, 'On taille d’abord une électrode en graphite ou en cuivre : c’est la forme en relief de ce qu’on veut creuser.'], [.12, 'Elle s’approche dans un bain d’huile isolante, à quelques centièmes. Les étincelles éclatent au point le plus proche.'], [.4, 'L’électrode remonte souvent d’un petit coup, pour laisser partir les débris.'], [.88, 'L’empreinte est finie : coins vifs, nervures profondes, dans un acier déjà trempé.']],
 ex: 'Empreintes de moules à injecter, nervures fines, angles qu’une fraise ne peut pas faire',
 m: 'ac ix cu ti du', fo: 'mas int', qt: 'up', px: 4, ra: [.1, 3.2], ou: 1,
 c: [['Électrode', 'Cuivre ou graphite. Elle s’use aussi : il en faut souvent une d’ébauche et une de finition', 'epflE']],
 oui: ['Angles rentrants vifs et formes profondes', 'La dureté de l’acier ne compte pas'], non: ['Lent, et il faut fabriquer l’électrode', 'Laisse une peau très dure et fragile, à polir si la pièce fatigue'],
 be: ['Dans un moule, évite les nervures trop fines et profondes : chacune demande une électrode.', 'Un angle intérieur avec un rayon se fraise ; un angle vif se paie en électroérosion.'],
 cf: [['edm-fil', 'Le fil traverse la pièce, l’électrode creuse une forme borgne.'], ['electrochimique', 'L’usinage électrochimique dissout le métal, sans étincelle ni usure de l’outil.']], src: 'epflE rjc',
 dessin(t, s) {
  const k = U(t, .14, .86), pul = t > .14 && t < .86 ? Math.max(0, Math.sin(s * 3.4) - .72) * 40 : 0, y0 = 152, pr = k * 70, ye = (t < .14 ? mix(70, y0 - 3, u(t, 0, .14)) : t > .86 ? mix(y0 + 70 - 3, 60, u(t, .88, 1)) : y0 - 3 + pr) - pul, act = t > .13 && t < .86 && pul < 1;
  const F = (y, m, up) => `M${176 - m} ${n(up)}V${n(y - 26)}H${206 - m}V${n(y - 10)}H${222 - m}V${n(y)}H${258 + m}V${n(y - 10)}H${274 + m}V${n(y - 26)}H${304 + m}V${n(up)}Z`, cl = `<clipPath id="k-edm"><path d="M0 152H480V300H0Z"/></clipPath>`;
  return sol() + R(56, 104, 368, 160, 'f', 4, `stroke="${C.o}" stroke-width="3"`) + D('M58 120H422V262H58Z', '#8a6a2c', 'stroke="none" opacity=".4"') + R(50, 262, 380, 10, 'b')
   + R(116, 152, 248, 104, 'p') + Hx(rd(116, 152, 248, 104)) + cl + (pr > 0 ? `<g clip-path="url(#k-edm)">${D(F(y0 + pr, 4, 100), 'pf')}</g>` : '')
   + D(F(ye, 0, Math.min(ye - 56, 1000)), '#59626a') + L(`M190 ${n(ye - 50)}V${n(ye - 32)}M240 ${n(ye - 50)}V${n(ye - 8)}M290 ${n(ye - 50)}V${n(ye - 32)}`, '#7d878f', 2) + R(168, ye - 74, 144, 20, 'o', 3) + R(216, -20, 48, Math.max(0, ye - 54), 'bh', 3)
   + (act ? [[182, -26], [196, -26], [212, -10], [228, 0], [240, 0], [252, 0], [268, -10], [284, -26], [298, -26]].map(([x, d], i) => (d > pr - 70 + 70 || pr + d >= -4) ? ecl(x, ye + d - 1, s, i, 6) : '').join('') : '')
   + Array.from({ length: 12 }, (_, i) => { const q = cyc(s * .7 + i / 12, 1); return act || pul ? `<circle cx="${n((i % 2 ? 312 : 168) + (i % 2 ? 1 : -1) * q * 26)}" cy="${n(mix(y0 + pr * .5, 126, q))}" r="${n(1.5 + rnd(i) * 1.5)}" fill="${C.pl}" opacity="${n(1 - q)}"/>` : ''; }).join('')
   + (t < .86 ? V(340, 40, 340, 84) : '') + T(120, 62, 'électrode en graphite', 184, Math.max(28, ye - 40)) + T(392, 146, 'huile isolante') + T(140, 246, 'pièce') + (k > .9 ? T(240, 246, 'empreinte', 240, 222) : '');
 } });

P({ id: 'electrochimique', n: 'Usinage électrochimique', a: 'ECM',
 q: 'Un liquide salé et un fort courant dissolvent le métal : c’est une électrolyse à l’envers.',
 d: 8, v: .55,
 s: [[0, 'L’outil est branché au pôle moins, la pièce au pôle plus. Entre les deux coule un liquide salé.'], [.12, 'Le courant arrache les atomes de la pièce, qui partent dans le liquide. L’outil avance sans la toucher.'], [.5, 'L’outil ne s’use pas : il ne perd aucun métal.'], [.9, 'La surface est lisse, sans bavure, sans échauffement et sans contrainte.']],
 ex: 'Aubes de turbines, ébavurage de trous croisés, rayures de canons',
 m: 'ac ix ti du', fo: 'mas int', qt: 'mg', px: 3, ou: 2,
 oui: ['Aucune usure d’outil, aucune peau abîmée', 'Attaque les alliages les plus durs'], non: ['Installation chère, liquide corrosif à traiter', 'Seulement les métaux'],
 be: ['À réserver aux grandes séries d’alliages très durs, ou à l’ébavurage de perçages qui se croisent à l’intérieur d’un bloc.'],
 cf: [['edm-enfoncage', 'L’électroérosion fait fondre par étincelles, dans un liquide isolant. Ici le liquide conduit.']], src: 'wk:Electrochemical_machining',
 dessin(t, s) {
  const k = U(t, .12, .9), y0 = 150, pr = k * 66, ye = t < .12 ? mix(76, y0 - 8, u(t, 0, .12)) : y0 - 8 + pr;
  const F = (y, m) => `M${184 - m} 100V${n(y - 20)}Q${184 - m} ${n(y)} ${214 - m * .6} ${n(y)}H${266 + m * .6}Q${296 + m} ${n(y)} ${296 + m} ${n(y - 20)}V100Z`, haut = Math.min(100, ye - 46);
  return sol() + R(80, 256, 320, 16, 'b', 3) + R(96, y0, 288, 106, 'p') + Hx(rd(96, y0, 288, 106)) + `<clipPath id="k-ecm"><path d="M0 ${y0}H480V300H0Z"/></clipPath><g clip-path="url(#k-ecm)">${pr > 0 ? D(F(y0 + pr, 9), 'ed') : ''}</g>`
   + D(`M96 ${y0}h${88 - 9}v-6H96zM384 ${y0}h${-(88 - 9)}v-6H384z`, 'ed', NT) + R(0, 140, 96, 10, 'ed', 0, 'opacity=".6"') + R(384, 140, 96, 10, 'ed', 0, 'opacity=".6"')
   + D(F(ye, 0).replace('M184 100', `M184 ${n(haut)}`).replace('V100Z', `V${n(haut)}Z`), 'o') + R(232, haut, 16, ye - haut, 'ed', 0, NT) + R(204, -10, 72, haut + 10, 'bh', 4) + R(233, -10, 14, haut + 12, 'ed')
   + Array.from({ length: 10 }, (_, i) => { const q = cyc(s * 1.1 + i / 10, 1), c = i % 2 ? 1 : -1; return q < .45 ? O(240, mix(haut - 60, ye + 2, q / .45), 3, 'e', NT) : q < .7 ? O(240 + c * mix(0, 56, (q - .45) / .25), ye + 4, 3, 'e', NT) : O(240 + c * mix(60, 170, (q - .7) / .3), mix(ye - 4, 144, Math.min(1, (q - .7) / .16)), 3, 'e', NT); }).join('')
   + (k > 0 && k < 1 ? Array.from({ length: 8 }, (_, i) => { const q = cyc(s * .8 + i / 8, 1); return O(200 + i * 11.4 + (i < 4 ? -1 : 1) * q * 10, ye + 8 - q * 8, 2, 'pl', NT); }).join('') : '')
   + `<g fill="none" stroke="#fff" stroke-width="2.6"><circle cx="330" cy="40" r="13"/><path d="M324 40h12"/><circle cx="420" cy="214" r="13"/><path d="M414 214h12M420 208v12"/><path d="M276 40H317M384 214H407"/></g>`
   + T(112, 76, 'outil creux', 184, Math.max(haut + 12, 90)) + T(66, 128, 'liquide salé', 70, 144) + T(140, 236, 'pièce') + V(318, 70, 318, 110);
 } });

P({ id: 'gravure-chimique', n: 'Gravure et découpe chimique', a: 'photochemical machining, etching',
 q: 'On protège la tôle par un vernis, sauf là où il faut couper : un acide mange le reste.',
 d: 10, v: .62,
 s: [[0, 'On dégraisse la tôle et on la couvre des deux côtés d’une couche sensible à la lumière.'], [.14, 'On l’éclaire à travers un film imprimé. La lumière durcit le vernis aux endroits à garder.'], [.34, 'On rince : le vernis non durci part. Le métal est à nu à cet endroit.'], [.44, 'L’acide attaque des deux côtés à la fois, jusqu’à traverser.'], [.88, 'On enlève le vernis. Pas de bavure, pas de déformation, quel que soit le nombre de trous.']],
 ex: 'Grilles et filtres très fins, ressorts plats, contacts électriques, étiquettes gravées',
 m: 'ac ix cu al ti', fo: 'pla', qt: 'pmg', px: 3, ou: 1,
 c: [['Épaisseur', '0,01 à 2,5 mm', 'prec'], ['Plus petit détail', '0,1 mm', 'prec'], ['Précision', '±0,025 mm jusqu’à 0,25 mm d’épaisseur, puis ±10 % de l’épaisseur', 'prec']],
 oui: ['Des milliers de trous pour le prix d’un', 'Pas de bavure ni de contrainte, outillage presque gratuit (un film)'], non: ['Tôles minces seulement', 'Acides à recycler', 'L’acide ronge aussi un peu sur les côtés'],
 be: ['Fais des trous au moins aussi larges que la tôle est épaisse.', 'L’arête a un petit pic au milieu, là où les deux attaques se rejoignent : ne l’utilise pas comme portée.'],
 cf: [['laser', 'Le laser coupe trou après trou : il est vite plus cher pour une grille.'], ['circuit-imprime', 'Un circuit imprimé se fabrique avec la même méthode.']], src: 'prec wk:Photochemical_machining',
 dessin(t, s) {
  const ver = U(t, .02, .12), lum = t > .16 && t < .33, rev = u(t, .34, .43), g = U(t, .45, .86), fin = u(t, .89, .97), y = 128, ep = 56, tr = [150, 240, 330], ha = 17, q = Math.min(1, g * 1.02) * ep / 2, lat = g * 9;
  let cuve = t > .43 && t < .9 ? D('M20 78H40V240H440V78H460V262H20Z', 'b') + D('M40 94H440V240H40Z', 'ed', 'stroke="none" opacity=".4"') : '';
  const bul = t > .45 && t < .87 ? tr.map((x, j) => [0, 1, 2, 3].map(i => { const z = cyc(s * .9 + i / 4 + j * .3, 1); return `<circle cx="${n(x + Math.sin(i * 3 + z * 6) * 7)}" cy="${n(y - 6 - z * 26)}" r="${n(1.6 + z * 2)}" fill="${C.e}" opacity="${n(1 - z)}"/>`; }).join('')).join('') : '';
  const trou = tr.map(x => g > 0 ? D(`M${x - ha - lat * .3} ${y - 1}Q${n(x - ha - lat)} ${n(y + q * .8)} ${n(x - (g >= .98 ? ha - 3 : ha * .5))} ${n(y + q)}H${n(x + (g >= .98 ? ha - 3 : ha * .5))}Q${n(x + ha + lat)} ${n(y + q * .8)} ${n(x + ha + lat * .3)} ${y - 1}Z`, t > .43 && t < .9 ? '#33565c' : 'f', NT) + D(`M${x - ha - lat * .3} ${y + ep + 1}Q${n(x - ha - lat)} ${n(y + ep - q * .8)} ${n(x - (g >= .98 ? ha - 3 : ha * .5))} ${n(y + ep - q)}H${n(x + (g >= .98 ? ha - 3 : ha * .5))}Q${n(x + ha + lat)} ${n(y + ep - q * .8)} ${n(x + ha + lat * .3)} ${y + ep + 1}Z`, t > .43 && t < .9 ? '#33565c' : 'f', NT) : '').join('');
  const couche = (yy) => { const o = 1 - fin; let r = op(o * (ver > 0 ? 1 : 0), R(80, yy, 320 * ver, 9, t > .24 ? 'ad' : 'a')); if (t > .16) r += tr.map(x => op(o * (1 - rev), R(x - ha, yy, ha * 2, 9, 'a'))).join('') + tr.map(x => op(o * rev, R(x - ha - .5, yy - 1, ha * 2 + 1, 10.6, t > .43 ? '#33565c' : 'f', 0, NT))).join(''); return r; };
  return sol() + cuve + R(80, y, 320, ep, 'p') + Hx(rd(80, y, 320, ep)) + couche(y - 9) + couche(y + ep) + trou + bul
   + (t > .13 && t < .34 ? [y - 34, y + ep + 24].map((yy, j) => R(70, yy, 340, 10, '#dfe8ea', 0, `stroke="${C.n}" stroke-width="1.2" opacity=".75"`) + tr.map(x => R(x - ha, yy, ha * 2, 10, '#0c1212')).join('')).join('') : '')
   + (lum ? Array.from({ length: 13 }, (_, i) => 90 + i * 25).map(x => { const c = tr.some(q => Math.abs(q - x) < ha + 2), l = c ? 0 : 1; return L(`M${x} 44V${y - 36 + l * 24}`, 'hl', 2.6, `stroke-dasharray="7 6" stroke-dashoffset="${n(-s * 60)}"`) + L(`M${x} 258V${y + ep + 36 - l * 24}`, 'hl', 2.6, `stroke-dasharray="7 6" stroke-dashoffset="${n(-s * 60)}"`); }).join('') : '')
   + (t < .13 ? T(240, 100, 'vernis sensible à la lumière', 300 * ver + 60, y - 6) + T(240, 232, 'tôle mince', 240, y + ep - 10) : t < .34 ? T(120, 36, 'lumière') + T(420, 80, 'film', 404, 98) : t < .44 ? T(150, 90, 'métal à nu', 150, y + 4) : t < .87 ? T(400, 64, 'acide', 400, 108) : T(240, 90, 'trous nets, sans bavure', 240, y + 8));
 } });

P({ id: 'ultrasons', n: 'Usinage par ultrasons', a: 'ultrasonic machining',
 q: 'Un outil vibre très vite et martèle des grains durs contre la pièce : le verre et la céramique s’effritent sans casser.',
 d: 7, v: .5,
 s: [[0, 'On verse entre l’outil et la pièce une boue de grains abrasifs.'], [.1, 'L’outil vibre des milliers de fois par seconde, de quelques centièmes seulement. Il ne touche pas la pièce.'], [.45, 'Ce sont les grains, projetés, qui arrachent de minuscules éclats.'], [.9, 'Le trou a exactement la forme de l’outil : carré, étoile, fente.']],
 ex: 'Trous dans le verre, la céramique, le silicium, les pierres dures',
 m: 'ce ve du', fo: 'mas', qt: 'up', px: 3, ou: 1,
 oui: ['Pour les matières dures et cassantes, même isolantes', 'Trous de toutes les formes, sans chaleur'], non: ['Très lent, trous peu profonds'],
 be: ['Pense-y pour une forme non ronde dans une céramique déjà cuite. Sinon, donne la forme avant cuisson.'],
 cf: [['soudage-plastique', 'Les mêmes vibrations, sans grains, soudent deux plastiques.'], ['edm-enfoncage', 'L’électroérosion demande une matière conductrice.']], src: 'wk:Ultrasonic_machining',
 dessin(t, s) {
  const k = U(t, .1, .9), y0 = 178, pr = k * 48, vb = t > .08 && t < .92 ? Math.sin(s * 70) * 3 : 0, ye = (t < .08 ? mix(110, y0 - 9, u(t, 0, .08)) : t > .92 ? mix(y0 + 39, 110, u(t, .92, 1)) : y0 - 9 + pr) + vb;
  return sol() + R(90, 254, 300, 18, 'b', 3) + R(110, y0, 260, 76, '#8fd0ea') + Hx(rd(110, y0, 260, 76)) + D(`M110 ${y0}V${y0 - 20}H370V${y0}Z`, 'sd', 'stroke="none" opacity=".5"') + (pr > 0 ? D(rd(206, y0, 68, pr), 'sd') : '')
   + Array.from({ length: 34 }, (_, i) => { const x = 116 + rnd(i) * 248, d = Math.abs(x - 240) < 30, y = d ? y0 + pr - 4 - rnd(i + 3) * 7 + vb * .8 * (i % 2 ? 1 : -1) : y0 - 3 - rnd(i + 9) * 14; return `<path d="M${n(x)} ${n(y - 3)}l3.4 3l-2 3.4l-4 -1l-1 -4Z" fill="${i % 3 ? C.ol : C.s}"/>`; }).join('')
   + (k > 0 && k < 1 ? Array.from({ length: 6 }, (_, i) => { const q = cyc(s * 1.4 + i / 6, 1), c = i % 2 ? 1 : -1; return O(240 + c * (34 + q * 3), mix(y0 + pr, y0 - 12, q), 1.8, 'pl', NT); }).join('') : '')
   + D(`M196 ${n(ye - 128)}H284L262 ${n(ye - 66)}V${n(ye - 40)}H272V${n(ye)}H208V${n(ye - 40)}H218V${n(ye - 66)}Z`, 'o') + R(190, ye - 178, 100, 50, 'b', 5) + [0, 1, 2].map(i => R(190, ye - 170 + i * 15, 100, 7, 'hv', 0, NT)).join('')
   + L(`M300 ${n(y0 - 36)}q8 -6 0 -12M312 ${n(y0 - 32)}q14 -10 0 -20M168 ${n(y0 - 36)}q-8 -6 0 -12M156 ${n(y0 - 32)}q-14 -10 0 -20`, 'm', 2.6, `opacity="${n(.4 + .6 * Math.abs(Math.sin(s * 9)))}"`) + V(380, 60, 380, 104)
   + T(112, 52, 'vibreur', 192, Math.max(12, ye - 150)) + T(108, 118, 'outil', 214, ye - 22) + T(406, 150, 'boue abrasive', 350, y0 - 10) + T(150, 236, 'verre');
 } });

P({ id: 'faisceau', n: 'Micro-perçage laser ou par faisceau d’électrons', a: 'laser drilling, EBM',
 q: 'Un rayon concentré vaporise le métal : des trous plus fins qu’un foret ne peut les faire, par milliers.',
 d: 7, v: .45,
 s: [[0, 'Une lentille (ou une bobine magnétique, pour des électrons) concentre l’énergie sur un point.'], [.1, 'Le métal passe directement à l’état de vapeur et jaillit hors du trou.'], [.4, 'Une impulsion par trou, ou quelques-unes. La pièce avance, et on recommence.'], [.9, 'Une rangée de trous minuscules, même inclinés et dans un alliage très dur.']],
 ex: 'Trous de refroidissement des aubes de turbines, buses, filtres, tamis',
 m: 'ac ix ti du ce al', fo: 'pla mas', qt: 'pmg', px: 3, ra: [1, 7], ou: 0,
 c: [['Faisceau d’électrons', 'Travaille dans le vide : la pièce entre dans une chambre étanche', 'wk:Electron-beam_machining']],
 oui: ['Trous très fins et très rapides', 'Aucun outil à user ou à casser'], non: ['Trou légèrement conique, avec un peu de métal refondu au bord'],
 be: ['Accepte un trou un peu conique et ne lui demande pas une cote d’ajustement.'],
 cf: [['laser', 'La découpe laser suit un contour ; ici on perce sur place.'], ['percage', 'Au-dessus de 1 à 2 mm, un foret est plus simple.']], src: 'etb wk:Laser_beam_machining',
 dessin(t, s) {
  const N = 7, k = U(t, .08, .92) * N, i0 = Math.min(N - 1, Math.floor(k)), q = k - i0, bouge = u(q, .75, 1), xp = 0 - (i0 + (i0 < N - 1 ? bouge : 0)) * 30, tir = t > .08 && t < .92 && q < .7, y0 = 196, ep = 46, x0 = 240; let trous = '';
  for (let i = 0; i <= i0; i++) { const pr = i < i0 ? ep : Math.min(ep, U(q, 0, .6) * ep); if (t > .08 && pr > 0) trous += D(`M${x0 + i * 30 - 5} ${y0 - .7}L${n(x0 + i * 30 - 5 + pr * .05)} ${n(y0 + pr + (pr >= ep ? .7 : 0))}H${n(x0 + i * 30 + 5 - pr * .05)}L${x0 + i * 30 + 5} ${y0 - .7}Z`, pr >= ep ? 'f' : 'pf', NT); }
  return sol() + R(60, 258, 360, 14, 'b', 3) + G(`translate(${n(xp)} 0)`, R(140, y0 + ep, 320, 16, 'o', 2), R(150, y0, 300, ep, 'p'), Hx(rd(150, y0, 300, ep)), trous) + D('M206 16H274V96L258 128H222L206 96Z', 'b') + E(240, 74, 32, 9, 'e') + E(240, 71, 32, 7, 'e', 'opacity=".7"')
   + (tir ? D(`M216 16H264V72L242 ${y0 + 2}H238L216 72Z`, 'h', 'stroke="none" opacity=".55"') + D(`M230 16H250V72L241 ${y0 + 2}H239L230 72Z`, 'hl', NT) + H(240, y0 + 2, 26 + 6 * Math.sin(s * 40)) + X(240, y0, s, { k: 14, dir: -90, ouv: 70, l: 66, g: 24, v: 3 }) : '')
   + V(x0 + 156, 176, x0 + 104, 176) + T(338, 72, 'lentille', 266, 74) + T(118, 52, 'rayon laser', 228, 40) + (tir ? T(110, 178, 'métal vaporisé', 214, 166) : '') + T(400 + xp * .5, 226, 'pièce');
 } });
}
