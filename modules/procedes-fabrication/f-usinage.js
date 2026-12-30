/* f-usinage.js — enlever des copeaux avec un outil coupant. Une fiche = un objet ; le mode d'emploi des champs est dans README.md. */
{ const { C, n, R, O, E, D, L, G, NT, op, Hx, DC, RC, rd, U, u, mix, cyc, va, rnd, PI, pol, V, W, T, Z, Zv, H, X, Q, cop, dents, vis, boulon, sol } = window.K;
const P = o => window.PROCEDES.push(Object.assign({ f: 'usinage' }, o));

P({ id: 'tournage', n: 'Tournage', a: 'turning', k: 1,
 q: 'La pièce tourne, l’outil avance : on obtient toutes les formes rondes.',
 d: 9, v: .32,
 s: [[0, 'Le mandrin serre la barre et la fait tourner. C’est la pièce qui donne la vitesse de coupe, pas l’outil.'], [.08, 'L’outil avance le long de l’axe et enlève une épaisseur constante : c’est le chariotage. Le copeau s’enroule et tombe.'], [.5, 'L’outil revient et reprend plus profond, sur une longueur plus courte : un épaulement apparaît.'], [.9, 'Il reste une pièce à deux diamètres, parfaitement coaxiaux, car ils ont été faits sans la desserrer.']],
 ex: 'Axes, arbres, vis, poulies, bagues, pistons',
 m: 'ac ix fo al cu ti th co', fo: 'rev', qt: 'upmg', px: 4, ra: [.4, 6.3], ou: 0,
 c: [['Précision courante', 'IT 9 à 11 en demi-finition, IT 7 à 9 en finition', 'tol'], ['Outil', 'Une plaquette en carbure, vissée sur un porte-outil et changée quand elle est usée']],
 oui: ['Très précis dès la première pièce, sans outillage spécial', 'Fait l’extérieur, l’intérieur, les gorges, les cônes et les filetages'], non: ['Limité aux formes de révolution, sauf sur un tour à outils tournants', 'Une pièce longue et fine fléchit sous l’outil'],
 be: ['Prévois une gorge de dégagement au pied d’un filetage ou d’une portée rectifiée : l’outil a besoin de place pour sortir.', 'Laisse un petit rayon au fond des épaulements : la pointe d’une plaquette est arrondie, un angle vif est impossible.', 'Garde un diamètre où serrer la pièce, et groupe les surfaces précises du même côté pour les finir sans retourner la pièce.'],
 cf: [['fraisage', 'En fraisage, c’est l’outil qui tourne.'], ['decolletage', 'Le décolletage est du tournage en série, depuis une barre qui avance toute seule.']],
 li: [['tolerances-geometriques/index.html#ajustements-choisir', 'Les qualités IT de chaque usinage']], src: 'tol etb',
 dessin(t, s) {
  const y = 138, a = s * 2.4, R0 = 54, R1 = 39, R2 = 25;
  const x1 = mix(420, 190, U(t, .08, .44)), x2 = t < .5 ? 500 : mix(420, 285, U(t, .5, .84));
  const act = t < .46 ? 1 : t < .5 ? 0 : t < .86 ? 2 : 3;
  const tx = act === 1 ? x1 : act === 0 ? mix(190, 420, U(t, .46, .5)) : act === 2 ? x2 : mix(285, 440, u(t, .87, .95));
  const r = act === 1 ? R1 : act === 0 ? R0 + 14 : act === 2 ? R2 : mix(R2, R0 + 20, u(t, .85, .9));
  const xa = Math.min(x1, 400), xb = Math.min(x2, 400), coupe = (act === 1 && x1 < 400) || (act === 2 && x2 < 400);
  return R(0, 40, 62, 196, 'b', 6) + R(62, 58, 34, 160, 'bv', 5) + Z(62, 58, 34, 160, a, 6)
   + R(96, y - R0, xa - 96, R0 * 2, 'pv') + Z(96, y - R0, xa - 96, R0 * 2, a, 5)
   + (xa < 400 ? R(xa, y - R1, Math.min(xb, 400) - xa, R1 * 2, 'pv') + Z(xa, y - R1, Math.min(xb, 400) - xa, R1 * 2, a, 5) : '')
   + (xb < 400 ? R(xb, y - R2, 400 - xb, R2 * 2, 'pv') + Z(xb, y - R2, 400 - xb, R2 * 2, a, 5) : '')
   + [[-1, 0], [1, .5]].map(([q, w]) => { const c = Math.cos((a + w) * 2 * PI); return R(92, y + (q < 0 ? -R0 - 24 : R0), 44, 24, 'o', 2) + R(92, y + (q < 0 ? -R0 - 24 : R0) , 14, 24, 'od'); }).join('')
   + G(`translate(${n(tx)} ${n(y + r)})`, D('M8 16H34V104H8Z', 'o'), D('M0 0L26 6L22 28L2 22Z', 'ol'), O(14, 15, 3.4, 'od'), R(4, 74, 60, 44, 'b', 4), boulon(20, 96), boulon(48, 96))
   + (coupe ? cop(tx + 1, y + r + 1, 17, 1.2 + va(s, 1.1) * .7, 200, -1) + Array.from({ length: 4 }, (_, i) => { const q = cyc(s * 1.3 + i * .27, 1); return op(1 - q * .6, cop(tx - 12 - q * 26 + i * 3, y + r + 10 + q * q * 110, 7, 1.1, 90 + i * 70)); }).join('') : '')
   + W(424, y, 13, -100, 210, 'm', 44) + (act === 1 || act === 2 ? V(tx - 14, y + r + 88, tx - 60, y + r + 88) : '')
   + T(78, 32, 'mandrin', 79, 60) + T(238, 40, 'pièce', 238, y - R0 + 8) + T(tx > 330 ? tx - 34 : tx + 78, 262, 'outil', tx + (tx > 330 ? 8 : 34), 246, tx > 330 ? 'e' : 's');
 } });

P({ id: 'decolletage', n: 'Décolletage', a: 'bar turning, tour automatique',
 q: 'Le tournage en série : la barre avance, et une pièce finie tombe à chaque cycle.',
 d: 7, v: .5,
 s: [[0, 'Une barre de plusieurs mètres traverse la broche. Elle avance d’une longueur de pièce, puis la pince la bloque.'], [.15, 'Un premier outil réduit le diamètre, tout près de la pince : la barre ne fléchit pas.'], [.45, 'D’autres outils percent le bout, pendant que l’extérieur se termine.'], [.72, 'L’outil à tronçonner coupe la pièce. Elle tombe dans le bac et la barre avance de nouveau.']],
 ex: 'Vis spéciales, axes de montre, raccords, contacts électriques, injecteurs',
 m: 'ac ix al cu ti th', fo: 'rev', qt: 'mg', px: 4, ra: [.4, 3.2], ou: 1,
 c: [['Différence avec un tour ordinaire', 'La machine travaille seule tant qu’il reste des barres']],
 oui: ['Pièces petites et précises, produites jour et nuit', 'Tournage, perçage et filetage dans le même cycle'], non: ['Réglage long : inutile pour quelques pièces', 'Diamètre limité par le passage de la barre dans la broche'],
 be: ['Choisis un diamètre maxi qui existe en barre étirée : il restera brut et ne coûtera rien.', 'Accepte un petit téton ou un chanfrein du côté du tronçonnage.', 'Un laiton ou un acier de décolletage donne des copeaux courts, qui ne bloquent pas la machine.'],
 cf: [['tournage', 'Même coupe, mais une pièce à la fois et chargée à la main ou par robot.'], ['frappe-a-froid', 'Pour des vis simples en très grande série, la frappe à froid va plus vite et ne fait pas de copeaux.']], src: 'gen',
 dessin(t, s) {
  const y = 122, a = s * 3, av = u(t, 0, .12), x0 = 130, Lg = 150, xe = x0 + 14 + Lg * av, k1 = U(t, .15, .44), k2 = U(t, .45, .66), k3 = U(t, .72, .84), tb = U(t, .84, 1);
  const xt = mix(xe, x0 + 72, k1), rc = 30, rf = 17, prof = 60 * u(t, .47, .6) , per = t > .45;
  const piece = (dx, dy, rot) => G(`translate(${n(dx)} ${n(dy)}) rotate(${n(rot)})`, R(-60, -rc, 22, rc * 2, 'pv', 2), R(-38, -rf, 96, rf * 2, 'pv', 2), D(rd(16, -5, 42, 10), 'n'));
  return sol(270) + R(0, 60, 96, 124, 'b', 6) + D('M96 78L130 88V156L96 166Z', 'o') + Z(96, 84, 34, 76, a, 6)
   + R(0, y - rc, x0 + 14, rc * 2, 'pv') + Z(0, y - rc, x0 + 14, rc * 2, a)
   + (t < .84 ? R(x0 + 14, y - rc, (t < .15 ? xe : Math.max(xt, x0 + 14)) - x0 - 14, rc * 2, 'pv') + Z(x0 + 14, y - rc, (t < .15 ? xe : xt) - x0 - 14, rc * 2, a)
     + (t > .15 ? R(xt, y - rf, xe - xt, rf * 2, 'pv', 2) + Z(xt, y - rf, xe - xt, rf * 2, a) : '')
     + (per ? D(rd(xe - Math.min(prof, 42), y - 5, Math.min(prof, 42), 10), 'n') : '') + (k3 > 0 ? D(rd(x0 + 38, y - rc - 1, 6, rc * k3 + 1), 'f', NT) + D(rd(x0 + 38, y + rc * (1 - k3), 6, rc * k3 + 1), 'f', NT) : '') : '')
   + (t >= .84 ? piece(x0 + 104 + tb * 70, y + tb * tb * 116, tb * 70) : '')
   + (t > .13 && t < .47 ? G(`translate(${n(xt)} ${y + rf})`, D('M0 0L22 5L18 24L2 20Z', 'ol'), D('M6 16H28V76H6Z', 'o')) + cop(xt, y + rf, 13, 1.6, 200, -1) : '')
   + (t > .4 && t < .72 ? G(`translate(${n(xe - prof + 18 + (t < .47 ? 60 * (1 - U(t, .4, .47)) : 0))} ${y})`, vis(-18, -5, 70, 10, 14, s * 3), R(52, -14, 60, 28, 'o', 4)) : '')
   + (t > .66 && t < .9 ? G(`translate(${x0 + 38} ${n(y - rc - 6 + (t < .72 ? -40 * (1 - U(t, .66, .72)) : rc * k3 - (t > .84 ? 60 * U(t, .85, .9) : 0)))})`, D('M0 6H6V-40H0Z', 'ol'), D('M-14 -78H22V-34H-14Z', 'o')) : '')
   + D('M236 214L250 264H446L460 214Z', 'b') + [[290, 252, 20], [330, 246, -30], [376, 254, 80], [412, 250, 10]].map(([x, b, q]) => G(`translate(${x} ${b}) rotate(${q}) scale(.42)`, piece(0, 0, 0))).join('')
   + (t < .13 ? V(20, 212, 86, 212) : '') + W(116, y, 10, -100, 200, 'm', 46)
   + T(50, 48, 'broche', 50, 62) + T(12, 238, 'barre', 34, y + rc - 6, 's') + (t > .16 && t < .45 ? T(300, 212, 'outil', xt + 26, y + 60, 's') : '') + (t > .48 && t < .7 ? T(400, 74, 'foret', xe + 34, y - 6) : '') + (t > .7 && t < .86 ? T(300, 46, 'outil à tronçonner', x0 + 58, 62) : '') + T(400, 206, 'pièces finies', 400, 238);
 } });

P({ id: 'fraisage', n: 'Fraisage', a: 'milling, fraisage CN, 5 axes', k: 1,
 q: 'L’outil tourne et se déplace : il creuse des plans, des poches, des rainures et des formes.',
 d: 9, v: .55,
 s: [[0, 'La pièce est bridée dans un étau. La fraise tourne à grande vitesse : chaque dent enlève un petit copeau, puis refroidit pendant un demi-tour.'], [.1, 'La fraise descend d’une profondeur de passe, puis traverse la pièce.'], [.4, 'Elle redescend et repasse. Une poche profonde se fait ainsi, couche par couche.'], [.86, 'Le fond est plan et les bords sont droits. Mais, vus de dessus, les coins de la poche gardent le rayon de la fraise.']],
 ex: 'Carters, brides, moules, pièces de machine, supports',
 m: 'ac ix fo al cu ti th co bo', fo: 'mas', qt: 'upm', px: 3, ra: [.8, 6.3], ou: 0,
 c: [['Précision', '±0,1 mm sans effort particulier, ±0,02 mm possible', 'hubC'], ['Paroi mini conseillée', '0,8 mm en métal, 1,5 mm en plastique', 'hubC'], ['Profondeur d’une poche', '4 fois sa largeur pour rester facile à usiner', 'hubC'], ['3 ou 5 axes', 'En 5 axes, l’outil s’incline : on atteint cinq faces sans desserrer la pièce']],
 oui: ['Presque toutes les formes, dès la première pièce', 'Précis, dans presque toutes les matières'], non: ['Beaucoup de matière part en copeaux', 'Chaque retournement de la pièce coûte un réglage et un peu de précision'],
 be: ['Dans une poche, dessine des coins verticaux de rayon un peu plus grand que celui de la fraise. Un coin vif est impossible.', 'Limite le nombre de faces à usiner : chaque face de plus est un montage de plus.', 'Évite les poches étroites et profondes : la fraise devient longue, fléchit et vibre.'],
 cf: [['tournage', 'En tournage, c’est la pièce qui tourne.'], ['edm-enfoncage', 'Pour un coin vif au fond d’un moule, on termine par électroérosion.']], src: 'hubC etb',
 dessin(t, s) {
  const x0 = 108, x1 = 392, y0 = 128, yb = 214, xg = 160, xd = 340, w = 40, pas = 17, np = 3; let g = '', q = U(t, .1, .84) * np, i = Math.min(np - 1, Math.floor(q)), k = q - i;
  const sens = i % 2 === 0, desc = u(k, 0, .16), tr = u(k, .18, 1), xa = sens ? xg : xd - w, xb = sens ? xd - w : xg, x = mix(xa, xb, tr), yp = y0 + i * pas + pas * desc, fini = t > .86, yf = t < .1 ? y0 - 46 + 40 * u(t, 0, .1) : fini ? yp - 70 * u(t, .86, .94) : yp;
  let c = `M${x0} ${y0}H${xg}`; const prof = y0 + i * pas;
  if (t <= .1) c += ''; else { const nv = yp; if (sens) c += `V${n(nv)}H${n(x + w)}V${n(prof)}H${i ? xd : n(x + w)}V${y0}`; else c += `V${n(prof)}H${n(x)}V${n(nv)}H${xd}V${y0}`; }
  c += `H${x1}V${yb}H${x0}Z`;
  return sol() + R(84, 236, 312, 36, 'b', 4) + R(66, 168, 42, 76, 'o', 3) + R(392, 168, 42, 76, 'o', 3) + R(434, 192, 46, 18, 'ov') + (t > .1 ? D(rd(xg, y0, xd - xg, Math.min(np * pas, Math.max(0, yp - y0))), 'pf', NT) : '') + DC(c, 'p')
   + G(`translate(${n(x)} ${n(yf)})`, R(0, -58, w, 58, 'oh'), [0, 1, 2, 3].map(j => { const b = (s * 2.2 + j / 4) % 1; return b < .5 ? L(`M${n(w * b * 2)} 0Q${n(w * b * 2 + 12)} -28 ${n(Math.min(w, w * b * 2 + 18))} -56`, C.n, 2.4, 'opacity=".6"') : ''; }).join(''), R(-7, -128, w + 14, 72, 'oh', 4), R(-20, -210, w + 40, 88, 'bh', 6))
   + (t > .1 && !fini ? Array.from({ length: 9 }, (_, j) => { const z = cyc(s * 1.8 + j * .11, 1), dir = sens ? -1 : 1; return op(1 - z, G(`translate(${n(x + w / 2 + dir * (20 + z * (50 + 30 * rnd(j))))} ${n(yf - 8 - z * 62 * (.5 + rnd(j + 4)) + z * z * 60)}) rotate(${j * 50 + s * 400})`, L('M-5 0Q0 -7 5 0', 'pl', 3))); }).join('') : '')
   + W(x + w / 2, Math.max(yf - 92, 26), 34, 160, 20 - 360 + 360, 'm', 9) + (t > .12 && !fini ? V(x + w / 2 + (sens ? 34 : -34), yf - 24 - 40, x + w / 2 + (sens ? 84 : -84), yf - 64) : '')
   + T(70, 60, 'fraise', x - 4, Math.max(yf - 40, 40), 's') + T(424, 146, 'étau', 414, 170) + T(250, 204, 'pièce bridée') ;
 } });

P({ id: 'percage', n: 'Perçage et alésage', a: 'drilling, reaming, boring', k: 1,
 q: 'Un foret ouvre le trou, un alésoir le met à la bonne cote.',
 d: 9, v: .3,
 s: [[0, 'Le foret tourne et descend. Seule sa pointe coupe ; les deux goujures en hélice remontent les copeaux.'], [.36, 'Le foret débouche. Le trou est un peu trop grand, un peu conique et strié : il suffit pour passer une vis.'], [.5, 'Pour un trou précis, on perce plus petit, puis on passe un alésoir. Il n’enlève presque rien, avec beaucoup d’arêtes droites.'], [.9, 'Le trou est rond, lisse et à la cote : il peut recevoir une goupille ou un arbre ajusté.']],
 ex: 'Trous de vis, trous de goupilles, logements d’axes',
 m: 'ac ix fo al cu ti th co bo', fo: 'mas', qt: 'upmg', px: 3, ra: [1.6, 12.5], ou: 0,
 c: [['Précision au foret', 'IT 11 à 13, Ra 6,3 à 12,5 µm', 'tol'], ['Précision à l’alésoir', 'IT 6 à 9, Ra 0,8 à 3,2 µm', 'tol'], ['Profondeur conseillée', '4 fois le diamètre ; au-delà il faut un foret spécial', 'hubC'], ['Grands diamètres', 'On alèse avec une barre à un seul grain, réglable']],
 oui: ['L’usinage le plus courant et le moins cher', 'Tous les diamètres normalisés existent en stock'], non: ['Le foret glisse sur une face inclinée', 'Un trou long et fin dévie'],
 be: ['Fais arriver le foret perpendiculaire à la face, et déboucher de même : sinon il dévie ou casse.', 'Prends un diamètre de foret normalisé.', 'Un trou borgne finit par un cône à 118 ou 120° : ne demande pas un fond plat sans raison.'],
 cf: [['taraudage', 'Le taraudage ajoute un filet dans le trou percé.'], ['pierrage', 'Pour un cylindre très lisse, on termine par pierrage.']],
 li: [['tolerances-geometriques/index.html#ajustements-choisir', 'Choisir l’ajustement du trou']], src: 'tol hubC',
 dessin(t, s) {
  const y0 = 142, y1 = 232, xa = 158, xb = 322, r = 24, ra = 28, k = U(t, .06, .36), rem = u(t, .38, .46), yo = t < .06 ? mix(y0 - 70, y0 - 16, u(t, 0, .06)) : mix(y0 - 16, y1 + 20, k) - (y1 + 60) * rem;
  const pf = Math.max(0, Math.min(yo, y1)), k2 = U(t, .56, .86), re2 = u(t, .9, .98), ya = t < .5 ? -60 : t < .56 ? mix(20, y0, u(t, .5, .56)) : mix(y0, y1 + 14, k2) - 210 * re2, lar = Math.max(y0, Math.min(ya, y1)), fait = t > .86 ? y1 : lar;
  const trou1 = pf <= y0 - 1 && k === 0 ? '' : k >= 1 || rem > 0 ? rd(xa - r + 4, y0, 2 * r - 8, y1 - y0) : `M${xa - r} ${y0}V${n(Math.max(y0, yo))}L${xa} ${n(Math.min(y1, yo + 14))}L${xa + r} ${n(Math.max(y0, yo))}V${y0}Z`;
  const foret = (x, y) => G(`translate(${x} ${n(y)})`, `<g>${D(`M${-r} 0L0 14L${r} 0V-150H${-r}Z`, 'oh')}${[0, 1, 2, 3, 4].map(i => { const q = (i + s * 1.6 % 1) * 34; return D(`M${-r} ${n(-q)}Q0 ${n(-q - 4)} ${r} ${n(-q - 26)}V${n(-q - 38)}Q0 ${n(-q - 18)} ${-r} ${n(-q - 13)}Z`, 'od', NT); }).join('')}</g>`, R(-r - 8, -190, 2 * r + 16, 54, 'bh', 4));
  return sol() + R(60, 232, 360, 40, 'b', 4) + D(rd(xa - r - 2, 230, 2 * r + 4, 44), 'f', NT) + D(rd(xb - ra - 2, 230, 2 * ra + 4, 44), 'f', NT)
   + DC(`M84 ${y0}H396V${y1}H84Z`, 'p') + (t > .05 ? D(k >= 1 ? rd(xa - r, y0, 2 * r, y1 - y0) : k > 0 && yo > y0 - 14 ? `M${xa - Math.min(r, (yo + 14 - y0) * r / 14)} ${y0}${yo > y0 ? `V${n(yo)}` : ''}L${xa} ${n(Math.min(y1, yo + 14))}L${xa + Math.min(r, (yo + 14 - y0) * r / 14)} ${yo > y0 ? n(yo) : y0}V${y0}Z` : '', 'pf') : '')
   + D(`M${xb - r} ${y0}V${y1}H${xb + r}V${y0}Z`, 'pf') + (t > .56 ? D(rd(xb - ra, y0, 2 * ra, fait - y0), 'pf') : '')
   + (t < .47 ? foret(xa, yo) : '') + (t > .5 ? G(`translate(${xb} ${n(ya)})`, D(`M${-ra + 5} 10L${-ra} 0V-84H${ra}V0L${ra - 5} 10Z`, 'oh'), Zv(-ra, -84, 2 * ra, 92, s * .9, 8, C.n, 3), R(-10, -120, 20, 38, 'oh'), R(-20, -166, 40, 50, 'bh', 4)) : '')
   + (k > 0 && k < 1 && yo > y0 ? [-1, 1].map(q => cop(xa + q * (r + 6), y0 - 6, 15, 1.2 + va(s, .9), q < 0 ? 0 : 180, -q)).join('') : '') + (k2 > 0 && k2 < 1 ? Array.from({ length: 6 }, (_, i) => { const z = cyc(s + i / 6, 1); return op(1 - z, L(`M${xb - 30 + i * 12} ${n(y0 - 4 - z * 22)}l5 -4`, 'pl', 2.4)); }).join('') : '')
   + (t < .4 ? V(xa + 58, 40, xa + 58, 100) + W(xa, Math.max(yo - 112, 18), 34, 160, 20, 'm', 8) : t > .5 ? V(xb + 60, 40, xb + 60, 100) + W(xb, Math.max(ya - 98, 18), 30, 160, 20, 'm', 8) : '')
   + (t < .46 ? T(56, 84, 'foret', xa - r, Math.max(yo - 40, 60)) : '') + (t > .5 && t < .95 ? T(414, 122, 'alésoir', xb + ra, Math.max(ya - 40, 70)) : '') + T(xa, 256, 'percé') + T(xb, 256, t < .86 ? 'à aléser' : 'alésé');
 } });

P({ id: 'taraudage', n: 'Filetage et taraudage', a: 'threading, tapping', k: 1,
 q: 'Un taraud creuse un filet dans un trou ; une filière ou un tour le font sur une tige.',
 d: 9, v: .42,
 s: [[0, 'Le trou est d’abord percé plus petit que la vis : la différence sera la matière du filet.'], [.12, 'Le taraud entre en tournant. Ses premières dents, taillées en cône, enlèvent chacune un peu plus de matière.'], [.55, 'Il avance d’un pas exact à chaque tour. Les rainures en long laissent sortir les copeaux et entrer l’huile.'], [.68, 'Il ressort en tournant à l’envers. Le filet est fini, la vis peut se monter.']],
 ex: 'Trous de fixation M3 à M20, écrous, embouts de tiges',
 m: 'ac ix fo al cu ti th', fo: 'mas', qt: 'upmg', px: 3, ra: [1.6, 6.3], ou: 0,
 c: [['Longueur utile', '1,5 fois le diamètre suffit : l’effort passe surtout dans les premiers filets', 'hubC'], ['Taille mini conseillée', 'M2, ou M6 pour un usinage facile', 'hubC'], ['Taraud par déformation', 'Sans rainures : il repousse la matière au lieu de la couper, le filet est plus solide']],
 oui: ['Rapide, normalisé, démontable'], non: ['Un taraud cassé dans la pièce est difficile à retirer', 'Dans un métal tendre ou un plastique, le filet s’arrache'],
 be: ['Dans un trou borgne, perce plus profond que le filet : le bout du taraud est conique.', 'Mets un chanfrein à l’entrée : il guide la vis et évite la bavure.', 'Dans l’aluminium ou le plastique, prévois un insert fileté si la vis se démonte souvent.'],
 cf: [['roulage-filets', 'Pour une vis en grande série, le filet se roule : pas de copeau, et une vis plus résistante.']], src: 'hubC',
 dessin(t, s) {
  const x = 240, y0 = 120, y1 = 262, r = 30, h = 9, p = 14, tours = 9, k = t < .55 ? U(t, .12, .55) : 1 - U(t, .68, .9), yo = mix(y0 - 20, y0 + 112, k) - (t < .12 ? 40 * (1 - u(t, 0, .12)) : 0) - (t > .9 ? 60 * u(t, .9, 1) : 0);
  const fil = t < .55 ? Math.max(y0, yo - 6) : y0 + 106, a = k * tours;
  let g = `M${x - r} ${y0}`; for (let y = y0; y < fil - p; y += p) g += `L${x - r - h} ${y + p / 2}L${x - r} ${y + p}`; const yf = y0 + Math.max(0, Math.floor((fil - y0) / p)) * p; g += `V${y1 - 22}L${x} ${y1 - 6}L${x + r} ${y1 - 22}V${yf}`; for (let y = yf; y > y0 + 1; y -= p) g += `L${x + r + h} ${y - p / 2}L${x + r} ${y - p}`;
  const dent = q => { let d = ''; for (let i = 0; i < 9; i++) { const y = -i * p - 6, e = Math.min(1, (i + 1) / 4) * h; d += `M${q * r} ${y}L${q * (r + e)} ${y - p / 2}L${q * r} ${y - p}Z`; } return D(d, 'ol'); };
  return DC('M70 120H410V286H70Z', 'p') + D(g + 'Z', 'pf')
   + G(`translate(${x} ${n(yo)})`, D(`M${-r + 8} 8L${-r} -10V-136H${r}V-10L${r - 8} 8Z`, 'oh'), dent(-1), dent(1), [0, 1, 2, 3].map(i => { const b = Math.cos((a + i / 4) * 2 * PI), z = Math.sin((a + i / 4) * 2 * PI); return b > .1 ? D(rd(z * r - 7 * b, -134, 14 * b, 136), 'od', NT) : ''; }).join(''), R(-15, -190, 30, 56, 'oh'))
   + (t > .14 && t < .55 ? [-1, 1].map(q => cop(x + q * 52, y0 - 6, 10, 1.4 + va(s, 1), q < 0 ? 0 : 180, -q)).join('') : '')
   + W(x, Math.max(26, yo - 158), 44, t < .6 ? 170 : 10, t < .6 ? 10 : 170, 'm', 11) + V(330, t < .6 ? 34 : 92, 330, t < .6 ? 92 : 34)
   + T(120, 64, 'taraud', x - r - 6, Math.max(yo - 64, 50)) + T(376, 212, 'filet', x + r + h, 190) + T(116, 246, 'trou percé', x - r, 236);
 } });

P({ id: 'brochage', n: 'Brochage', a: 'broaching',
 q: 'Un outil long, à dents de plus en plus hautes, fait une rainure ou un trou de forme en un seul passage.',
 d: 7, v: .5,
 s: [[0, 'La broche traverse un trou déjà percé. Chaque dent dépasse un peu plus que la précédente.'], [.12, 'On la tire d’un trait. Chaque dent enlève une fine épaisseur : l’ébauche et la finition se suivent sur le même outil.'], [.85, 'La dernière dent passe, la rainure est finie. La forme est exactement celle de l’outil.']],
 ex: 'Rainures de clavette, cannelures, trous carrés ou hexagonaux, pieds d’aubes',
 m: 'ac fo al cu ti', fo: 'mas', qt: 'mg', px: 3, ra: [1.2, 4.3], ou: 3,
 c: [['Précision courante', '±0,05 mm, jusqu’à ±0,01 mm', 'wk:Broaching_(metalworking)']],
 oui: ['Une pièce en quelques secondes, toujours identique', 'Fait des formes intérieures impossibles à la fraise'], non: ['Une broche par forme, longue à fabriquer et chère', 'Le trou doit déboucher et la forme rester constante'],
 be: ['Laisse la forme déboucher des deux côtés.', 'Prends une taille de cannelure ou de clavette normalisée : la broche existe déjà.'],
 cf: [['mortaisage', 'Pour quelques pièces, le mortaisage fait la même rainure avec un petit outil simple.'], ['edm-fil', 'L’électroérosion à fil fait aussi ces formes, sans outil spécial mais lentement.']], src: 'wk:Broaching_(metalworking) etb',
 dessin(t, s) {
  const k = U(t, .1, .88), x = mix(80, 640, k), N = 21, dx = 25, y = 162, xg = 176, xd = 312, creux = Math.max(0, U(k, .24, .96) * 26);
  let g = 'M-560 22H270V-8H-20'; for (let i = N; i >= 0; i--) { const h = 4 + (N - i) / N * 26; g += `L${i * dx - 546} ${n(-h + 8)}L${i * dx - 560} ${n(-h - 6)}L${i * dx - 560} -4`; } g += 'Z';
  return D(rd(xg, y - 10 - creux, xd - xg, 34 + creux), 'pf') + DC(`M${xg} 56H${xd}V${n(y - 10 - creux)}H${xg}Z`, 'p') + RC(xg, y + 22, xd - xg, 74, 'p') + R(xd, 48, 22, 82, 'b', 3) + R(xd, 190, 22, 78, 'b', 3)
   + G(`translate(${n(x)} ${y})`, D(g, 'o'), L('M-556 14H262', 'od', 2), R(262, -22, 200, 58, 'b', 5))
   + (k > .22 && k < 1 ? Array.from({ length: 5 }, (_, i) => { const z = cyc(s * .9 + i / 5, 1); return cop(xg - 16 - i * 4 - z * 14, y - 20 + z * 90, 9, 1.4, i * 60 + s * 80); }).join('') : '')
   + V(360, 238, 440, 238) + G('translate(72 62)', O(0, 0, 46, 'p'), Hx('M-46 0A46 46 0 1 1 46 0A46 46 0 1 1 -46 0Z'), O(0, 0, 20, 'f'), D(rd(-8, -17 - creux * .62, 16, 20), 'f', NT), L(`M-8 -17V${n(-17 - creux * .62)}H8V-17`, C.n, 1.4))
   + T(72, 126, 'vue de face') + T(244, 40, 'pièce coupée', 244, 66) + T(400, 118, 'broche', 352, y + 4) + T(230, 288, 'dents de plus en plus hautes', 130, y + 4);
 } });

P({ id: 'taillage', n: 'Taillage d’engrenages', a: 'gear hobbing, fraise-mère, taillage par génération',
 q: 'Une fraise en forme de vis et la roue tournent ensemble : les dents se forment toutes seules.',
 d: 9, v: .6,
 s: [[0, 'On part d’un disque tourné. La fraise-mère ressemble à une vis sans fin dont les filets seraient coupés en dents.'], [.1, 'Les deux tournent ensemble, comme une vis et sa roue : quand une fraise à un filet fait un tour, la roue avance d’une dent.'], [.5, 'La fraise s’enfonce en tournant. Chaque arête coupe un peu, et le profil courbe des dents apparaît par le mouvement lui-même.'], [.88, 'À la bonne profondeur, la denture est finie. On traite puis on rectifie si elle doit être silencieuse.']],
 ex: 'Roues droites et hélicoïdales, arbres cannelés, pignons de boîtes de vitesses',
 m: 'ac fo cu th', fo: 'rev', qt: 'pmg', px: 3, ou: 1,
 c: [['Une fraise par module', 'La même fraise taille toutes les roues de ce module, quel que soit le nombre de dents'], ['Denture intérieure', 'La fraise-mère n’y entre pas : on utilise un outil-pignon']],
 oui: ['Rapide, précis, tout nombre de dents avec un seul outil'], non: ['Il faut de la place au bout de la denture pour que la fraise sorte'],
 be: ['Choisis un module normalisé.', 'Laisse un dégagement entre la denture et un épaulement voisin.', 'Indique le module, le nombre de dents et l’angle de pression : l’atelier ne mesure pas une dent sur un plan.'],
 cf: [['frittage', 'En grande série, une petite roue peut sortir finie d’un moule à poudre.'], ['injection', 'Une roue en plastique se moule.']],
 li: [['engrenages/index.html', 'Tout sur les engrenages']], src: 'wk:Hobbing',
 dessin(t, s) {
  const z = 22, r = 108, k = u(t, .1, .88), h = 1 + 19 * k, a = -s * .11 * 360 / z * 9 / 2, cx = 240, cy = 206, yh = cy - r - 34 + 18 * k - (t < .1 ? 20 * (1 - U(t, 0, .1)) : 0), tr = s * .11 * 9 / 2;
  const fil = Array.from({ length: 11 }, (_, i) => { const x = 92 + ((i + tr) % 11) * 27, w = 9, e = Math.min(1, (x - 84) / 14, (388 - x) / 14); return x < 100 || x > 372 ? '' : D(`M${n(x - w)} ${n(yh + 28)}L${n(x - 5)} ${n(yh + 28 + 20)}H${n(x + 5)}L${n(x + w)} ${n(yh + 28)}Z`, 'ol') + D(`M${n(x - w - 6)} ${n(yh - 28)}L${n(x - 11)} ${n(yh - 48)}H${n(x - 1)}L${n(x + w - 6)} ${n(yh - 28)}Z`, 'ol') + L(`M${n(x - 6)} ${n(yh - 28)}L${n(x)} ${n(yh + 28)}`, 'ol', 7) + L(`M${n(x - 1)} ${n(yh - 28)}L${n(x + 5)} ${n(yh + 28)}`, C.n, 1.2, 'opacity=".5"'); }).join('');
  return D(dents(cx, cy, r, z, h, a - 90 + 180 / z * .5, .5), 'p') + O(cx, cy, 30, 'f') + O(cx, cy, 22, 'oh') + [0, 1, 2, 3, 4].map(i => { const [x, y] = pol(cx, cy, 58, a + i * 72); return O(x, y, 13, 'f'); }).join('')
   + R(60, yh - 14, 360, 28, 'ov') + R(90, yh - 28, 296, 56, 'ov', 3) + fil + R(18, yh - 38, 46, 76, 'b', 5) + R(416, yh - 38, 46, 76, 'b', 5)
   + (k > 0 && k < 1 ? Array.from({ length: 7 }, (_, i) => { const q = cyc(s * 1.1 + i / 7, 1); return op(1 - q, L(`M${n(cx + 40 + i * 6 + q * 40)} ${n(yh + 50 + q * q * 60)}q4 -7 9 -1`, 'pl', 3)); }).join('') : '')
   + W(404, yh, 9, -110, 200, 'm', 34) + W(cx, cy, r + 16, 20, -24)
   + T(66, 176, 'fraise-mère', 120, yh + 30) + T(400, 262, 'roue', cx + 78, cy + 40);
 } });

P({ id: 'mortaisage', n: 'Mortaisage et rabotage', a: 'slotting, shaping, planing',
 q: 'Un outil simple va et vient en ligne droite et approfondit une rainure à chaque course.',
 d: 8, v: .5,
 s: [[0, 'L’outil descend dans l’alésage et arrache un copeau sur toute la hauteur.'], [.12, 'Il remonte à vide, la pièce avance d’un rien, et il redescend. Il ne coupe donc que la moitié du temps.'], [.9, 'Au bout de nombreuses courses, la rainure est à la bonne profondeur.']],
 ex: 'Rainures de clavette dans un moyeu, à l’unité ; grands plans et glissières (rabotage)',
 m: 'ac ix fo al cu', fo: 'mas', qt: 'up', px: 3, ra: [2, 12.5], ou: 0,
 c: [['Rabotage', 'Même principe à l’horizontale, pour de grandes surfaces planes']],
 oui: ['Aucun outillage à fabriquer : une lame affûtée suffit', 'Idéal pour réparer ou faire une seule poulie'], non: ['Lent : la moitié des courses ne coupe pas'],
 be: ['Fais déboucher la rainure, ou laisse une gorge au bout pour dégager l’outil.'],
 cf: [['brochage', 'Le brochage fait la même rainure en une fois, mais demande une broche.']], src: 'etb',
 dessin(t, s) {
  const N = 7, q = U(t, .02, .95) * N, i = Math.floor(q), k = q - i, desc = k < .5 ? u(k, 0, .5) : 1 - u(k, .5, 1), coupe = k < .5 && t < .95, y = mix(-30, 128, desc), pr = Math.min(N, i) * 4.6, pc = coupe ? pr + 4.6 : pr, x = 208, yt = 96, yb = 216;
  const yo = y + 88;
  return sol() + R(40, 232, 260, 40, 'b', 4) + D(rd(131, yt, 78 + pc, yb - yt), 'pf') + DC(`M60 ${yt}H132V${yb}H60Z`, 'p') + D(`M${x} ${yt}V${coupe ? n(Math.max(yt, Math.min(yo, yb))) : yb}${''}H${n(x)}V${yb}H290V${yt}Z`, 'p') + Hx(`M${x} ${yt}H290V${yb}H${x}Z`)
   + D(`M${x - 1} ${yt}H${n(x + pr)}V${yb}H${x - 1}Z`, 'pf', NT) + (coupe ? D(rd(x - 1, yt, pc + 1, Math.max(0, Math.min(yo, yb) - yt)), 'pf', NT) : '') + L(`M${x} ${yt}H290M${x} ${yb}H290`, C.n, 1.4) + D(rd(133, 232, 74, 42), 'f', NT)
   + G(`translate(${n(x + (coupe ? pc : pr - 5) - 4)} ${n(y)})`, D('M4 88L-26 78V-60H-4V66Z', 'o'), D('M4 88L-14 84L-12 70L2 74Z', 'ol'), R(-44, -120, 58, 78, 'b', 4))
   + (coupe && yo > yt ? cop(x + pc, yo, 14, .8 + k * 1.6, 90, 1) : '') + V(100, coupe ? 30 : 84, 100, coupe ? 84 : 30)
   + G('translate(390 150)', O(0, 0, 62, 'p'), O(0, 0, 30, 'f'), D(rd(26, -11, 4 + pc * .5, 22), 'f', NT), L(`M28 -11H${n(30 + pc * .5)}V11H28`, C.n, 1.4))
   + T(390, 238, 'vue de dessus') + T(256, 44, 'outil', x + 2, Math.max(y + 60, 58), 's') + T(96, 256, 'moyeu coupé', 96, 214) ;
 } });

P({ id: 'sciage', n: 'Sciage', a: 'sawing, scie à ruban', k: 1,
 q: 'La première opération de presque toutes les pièces : couper un morceau de barre.',
 d: 7, v: .52,
 s: [[0, 'La barre avance jusqu’à une butée, à la longueur voulue plus une surépaisseur.'], [.15, 'Le ruban denté tourne sans fin entre deux volants. Toutes les dents travaillent à leur tour, ce qui les laisse refroidir.'], [.82, 'Le morceau se détache. La face est un peu striée et pas tout à fait droite : l’usinage suivant la reprendra.']],
 ex: 'Débit de barres, tubes et profilés avant usinage ou soudage',
 m: 'ac ix fo al cu ti th co bo', fo: 'pro pla', qt: 'upmg', px: 1, ra: [2.4, 14.6], ou: 0,
 c: [['Scie à ruban', 'Trait fin, toutes sections'], ['Scie circulaire', 'Coupe plus droite et plus rapide, sections moyennes'], ['Dents avoyées', 'Penchées à droite et à gauche, elles ouvrent un trait plus large que la lame, pour qu’elle ne coince pas']],
 oui: ['Le moins cher pour débiter'], non: ['Ne fait que des coupes droites ou d’onglet'],
 be: ['Compte une surépaisseur : la face sciée doit être reprise si elle sert d’appui.', 'Groupe tes pièces dans la même barre pour limiter les chutes.'],
 cf: [['cisaillage', 'Une tôle se cisaille, sans copeau.'], ['laser', 'Les tubes et tôles fines se coupent aussi au laser.']], src: 'etb',
 dessin(t, s) {
  const k = U(t, .14, .82), y = mix(2, 130, k), dep = s * 60, yl = 113 + y, cx = 240, cy = 184, r = 56, cut = Math.max(cy - r, Math.min(cy + r, yl)), w = Math.sqrt(Math.max(0, r * r - (cut - cy) ** 2));
  return sol() + R(150, 244, 180, 28, 'b', 3) + O(cx, cy, r, 'p') + Hx(`M${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}Z`)
   + (cut > cy - r + 1 ? D(`M${n(cx - w)} ${n(cut)}A${r} ${r} 0 ${cut > cy ? 1 : 0} 1 ${n(cx + w)} ${n(cut)}Z`, 'pl') + Array.from({ length: 18 }, (_, i) => { const v = cy - r + 5 + i * 6.2, q = Math.sqrt(Math.max(0, r * r - (v - cy) ** 2)) - 2; return v < cut - 2 && q > 3 ? L(`M${n(cx - q)} ${n(v)}H${n(cx + q)}`, 'pd', 1, 'opacity=".45"') : ''; }).join('') : '')
   + D('M150 244L170 160H190L196 214L214 244Z', 'o') + D('M330 244L310 160H290L284 214L266 244Z', 'o')
   + G(`translate(0 ${n(y)})`, L('M80 13H400', 'ol', 5), [80, 400].map(x => O(x, 62, 48, 'o') + O(x, 62, 38, 'b') + [0, 1, 2, 3, 4].map(i => { const [a, c] = pol(x, 62, 36, i * 72 + dep * 1.2); return L(`M${x} 62L${n(a)} ${n(c)}`, 'o', 5); }).join('') + O(x, 62, 8, 'od')).join(''), L('M80 111H400', 'ol', 5), `<path d="M400 115H80" stroke="${C.ol}" stroke-width="5" stroke-dasharray="4 5" stroke-dashoffset="${n(-dep * 2)}"/>`, L('M400 14A48 48 0 0 1 400 110M80 14A48 48 0 0 0 80 110', 'ol', 5), R(138, 90, 18, 34, 'od', 2), R(324, 90, 18, 34, 'od', 2))
   + (k > 0 && k < 1 && w > 6 ? X(cx - w, yl + 3, s, { k: 9, dir: 170, ouv: 40, l: 40, f: 'pl', w: 2.4, g: 70 }) : '')
   + V(454, 60, 454, 120) + W(80, 62 + y, 58, 120, 230)
   + T(52, 24, 'volant', 70, Math.max(34, y + 32)) + T(330, 36, 'ruban denté', 300, y + 110) + T(470, 262, 'barre vue en bout', cx + 40, cy + 36, 'e') + (k > .4 ? T(cx, Math.min(cut - 12, 170), 'face sciée') : '');
 } });
}
