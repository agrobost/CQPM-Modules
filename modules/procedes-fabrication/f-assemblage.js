/* f-assemblage.js — réunir plusieurs pièces : en les fondant, en les collant, en les serrant ou en les clipsant. */
{ const { C, n, R, O, E, D, L, G, NT, op, Hx, DC, RC, rd, U, u, mix, cyc, va, rnd, PI, pol, V, W, T, Z, Zv, H, X, Q, cop, dents, fla, onde, te, froid, vis, boulon, sol, clip, louche } = window.K;
const P = o => window.PROCEDES.push(Object.assign({ f: 'assemblage' }, o));
const LO = 'M318 96a76 76 0 1 0 152 0a76 76 0 1 0 -152 0Z';
/* Les soudures au cordon montrent la même chose : deux tôles bord à bord, un cordon qui avance, et une loupe sur la coupe du joint. Cordon rose = métal ajouté, bleu clair = métal des tôles refondu. */
const cordon = (t, s, { tete, loupe, col = 'a', w = 15, ep = 14, crasse = 0, feu = 1, sous = '' }) => {
  const k = U(t, .08, .88), xa = 74, xb = 304, x = mix(xa, xb, k), y = 178, act = t > .08 && t < .88, p = (a, b) => `${18 + a + b * .5} ${226 - b * .62}`, e2 = b => 226 - b * .62; let c = '';
  for (let a = xa; a < x; a += 6) { const f = Math.min(1, (x - a) / 60); c += E(a, y, 7, w / 2, act && f < 1 ? te('h', col, f) : col, `stroke="${C.n}" stroke-width=".8"`); }
  if (crasse) { for (let a = xa; a < x - 44; a += 6) c += E(a, y - 1, 7, w / 2 + 1, '#5b554b', `stroke="${C.n}" stroke-width=".8"`); }
  return sol(286) + D(`M${p(0, 0)}V${226 + ep}H298V226Z`, 'pd') + D(`M${p(280, 0)}V${226 + ep}L${373} ${133 + ep}V133Z`, 'pd') + D(`M${p(0, 0)}L${p(280, 0)}L${p(280, 74)}L${p(0, 74)}Z`, 'p') + D(`M${p(0, 77)}L${p(280, 77)}L${p(280, 150)}L${p(0, 150)}Z`, '#469ce0') + [60, 160, 260].map(a => R(a, 228 + ep, 26, 44, 'b')).join('') + c
   + (act && feu ? H(x, y, 30) + X(x, y, s, { k: 16, dir: -90, ouv: 170, l: 56, g: 50, v: 2.2 }) : '') + tete(act ? x : t < .1 ? xa : mix(xb, 190, u(t, .88, .96)), act ? y : y - 40, act, s, k) + V(110, 262, 170, 262) + `<circle cx="394" cy="96" r="77" fill="${C.f}"/>` + clip(LO, loupe(s, act, t < .08 ? 0 : 1)) + `<circle cx="394" cy="96" r="77" fill="none" stroke="#fff" stroke-width="2.6"/>` + sous;
};
/* coupe d'un joint en V dans la loupe : remplissage k */
const joint = (k, col = 'a', f = 26, y0 = 112, ep = 44) => DC(`M300 ${y0}H${394 - f}L392 ${y0 + ep}H300Z`, 'p') + DC(`M490 ${y0}H${394 + f}L396 ${y0 + ep}H490Z`, 'p') + (k > 0 ? clip(`M${394 - f - 6} ${y0 - 14}H${394 + f + 6}V${y0}L397 ${y0 + ep + 5}H391L${394 - f - 6} ${y0}Z`, D(rd(340, y0 + ep + 5 - k * (ep + 16), 110, 90), col, NT)) + D(`M${394 - f - 5} ${y0 + 1}Q394 ${y0 - 12 * k} ${394 + f + 5} ${y0 + 1}`, col, NT) : '');

P({ id: 'mig-mag', n: 'Soudage MIG-MAG', a: 'soudage semi-automatique, GMAW', k: 1,
 q: 'Un fil se déroule tout seul dans l’arc électrique et fond ; un gaz protège le bain.',
 d: 9, v: .5,
 s: [[0, 'On prépare les bords : sur une tôle épaisse, un chanfrein en V laisse entrer la soudure.'], [.08, 'Un arc jaillit entre le fil et la pièce. Il fait fondre le fil et le bord des deux tôles.'], [.3, 'Le gaz empêche l’air d’attaquer le métal liquide : gaz neutre en MIG (aluminium), gaz actif en MAG (acier).'], [.88, 'En refroidissant, les deux tôles ne font plus qu’une. La chaleur a un peu tordu l’ensemble.']],
 ex: 'Châssis, portails, structures, carrosserie, robots de soudage',
 m: 'ac ix al', fo: 'tol mas pro', qt: 'upmg', px: 1, ou: 0,
 c: [['Fil', 'Ø 0,7 à 2,4 mm', 'wk:Gas_metal_arc_welding']],
 oui: ['Rapide, facile à apprendre et à robotiser', 'Un seul poste pour presque toutes les épaisseurs'], non: ['Projections à nettoyer', 'Le vent chasse le gaz : pas idéal dehors', 'Déformations dues à la chaleur'],
 be: ['Dessine de quoi passer la torche, avec un angle d’environ 45° dans un coin.', 'Cote la gorge « a » du cordon, sans l’exagérer : trop de soudure déforme et coûte.', 'Place les soudures loin des portées à usiner, et usine après soudage.', 'Choisis une nuance soudable : beaucoup d’alliages d’aluminium perdent leur résistance près du cordon.'],
 cf: [['tig', 'Le TIG est plus lent, mais plus propre et plus précis.'], ['electrode', 'La baguette enrobée travaille dehors, sans bouteille de gaz.'], ['fil-arc', 'La même torche peut construire une pièce entière.']],
 li: [['materiaux/index.html', 'Quels aciers se soudent bien']], src: 'wk:Gas_metal_arc_welding',
 dessin: (t, s) => cordon(t, s, { tete: (x, y, a) => G(`translate(${n(x)} ${n(y - 4)}) rotate(24)`, L('M0 -86Q2 -120 40 -150', 'b', 12), D('M-11 -20V-62H11V-20L8 -14H-8Z', '#d98b4a'), R(-8, -92, 16, 32, 'od', 2), L('M0 -14V-4', '#e9c46a', 3)),
  loupe: (z, on, k) => joint(on ? .55 + .45 * va(z, 3) : k, on ? 'h' : 'a') + D('M372 12H416V58L410 70H378L372 58Z', '#d98b4a') + R(382, 12, 24, 52, 'f', 0, NT) + R(388, 12, 12, 40, 'od') + (on ? [0, 1, 2].map(i => { const q = cyc(z * 1.5 + i / 3, 1); return L(`M${n(386 - q * 14)} ${n(40 + q * 56)}v9M${n(402 + q * 14)} ${n(40 + q * 56)}v9`, 'e', 2.6); }).join('') + L('M394 12V80', '#e9c46a', 6) + H(394, 92, 30) + O(394, mix(82, 116, cyc(z * 3, 1)), 4, 'h', NT) : L('M394 12V72', '#e9c46a', 6)), sous: T(292, 28, 'gaz', 382, 56) + T(286, 60, 'fil', 392, 34) + T(440, 194, 'bain fondu', 394, 124) }) });

P({ id: 'tig', n: 'Soudage TIG', a: 'GTAW', k: 1,
 q: 'L’arc part d’une pointe en tungstène qui ne fond pas ; le soudeur ajoute le métal avec une baguette.',
 d: 9, v: .5,
 s: [[0, 'L’électrode en tungstène ne fait que porter l’arc : elle ne fond pas.'], [.08, 'L’arc fait fondre les bords, sous un gaz neutre, l’argon.'], [.3, 'De l’autre main, on trempe une baguette dans le bain, goutte après goutte.'], [.88, 'Le cordon est fin, régulier et sans projection.']],
 ex: 'Tuyauterie inox, agroalimentaire, aéronautique, cadres de vélos, tôles minces',
 m: 'ac ix al cu ti', fo: 'tol pro mas', qt: 'up', px: 2, ou: 0,
 c: [['Électrode', 'Tungstène, qui ne fond qu’à 3 422 °C', 'wk:Gas_tungsten_arc_welding']],
 oui: ['Très propre et précis, même sur 1 mm', 'Presque tous les métaux'], non: ['Lent, demande de l’habileté'],
 be: ['À demander pour l’aspect, l’étanchéité ou le mince. Sinon, le MIG-MAG coûte moins cher.'],
 cf: [['mig-mag', 'En MIG-MAG, c’est le fil lui-même qui porte l’arc.']], src: 'wk:Gas_tungsten_arc_welding',
 dessin: (t, s) => cordon(t, s, { w: 11, tete: (x, y, a, z) => G(`translate(${n(x)} ${n(y - 5)}) rotate(18)`, L('M0 -80Q10 -120 60 -140', 'b', 11), D('M-10 -16V-44H10V-16Z', '#e8c7b0'), R(-8, -84, 16, 40, 'od', 3), L('M0 -16V-3', 'ol', 4)) + (a ? L(`M${n(x - 12 - va(z, .7) * 12)} ${n(y - 3 - va(z, .7) * 5)}L${n(x - 100)} ${n(y - 44)}`, 'a', 5) : ''),
  loupe: (z, on, k) => joint(on ? .5 + .5 * va(z, 3) : k, on ? 'h' : 'a') + D('M374 12H414V58H374Z', '#e8c7b0') + R(382, 12, 24, 46, 'f', 0, NT) + D('M388 12H400V70L394 84L388 70Z', 'ol') + (on ? D('M394 84L374 112H414Z', 'hl', 'stroke="none" opacity=".7"') + H(394, 104, 32) + L(`M${n(366 - va(z, .7) * 14)} ${n(104 - va(z, .7) * 9)}L300 62`, 'a', 9) + [0, 1, 2].map(i => { const q = cyc(z * 1.5 + i / 3, 1); return L(`M${n(385 - q * 10)} ${n(40 + q * 50)}v8M${n(403 + q * 10)} ${n(40 + q * 50)}v8`, 'e', 2.6); }).join('') : ''), sous: T(286, 26, 'tungstène', 390, 40) + T(276, 58, 'baguette', 324, 76) + T(440, 194, 'argon', 410, 84) }) });

P({ id: 'electrode', n: 'Soudage à l’électrode enrobée', a: 'soudage à l’arc, baguette, SMAW', k: 1,
 q: 'La baguette fond et comble le joint ; son enrobage brûle et fait un gaz et une croûte qui protègent.',
 d: 8, v: .5,
 s: [[0, 'On gratte la baguette sur la pièce pour amorcer l’arc.'], [.08, 'La baguette fond et raccourcit. Il faut la descendre au fur et à mesure.'], [.35, 'L’enrobage forme un nuage de gaz et une croûte, le laitier.'], [.88, 'On casse le laitier au marteau : le cordon est dessous.']],
 ex: 'Chantiers, réparation, charpente, clôtures, canalisations',
 m: 'ac ix fo', fo: 'tol mas pro', qt: 'up', px: 1, ou: 0,
 c: [['Épaisseur', 'À partir d’environ 1,5 mm', 'wk:Shielded_metal_arc_welding']],
 oui: ['Matériel simple, sans bouteille de gaz', 'Marche dehors et dans toutes les positions'], non: ['On change souvent de baguette', 'Laitier à enlever entre deux passes'],
 be: ['Parfait pour un montage sur chantier : prévois l’accès de la baguette et du marteau.'],
 cf: [['mig-mag', 'Plus rapide en atelier.']], src: 'wk:Shielded_metal_arc_welding',
 dessin: (t, s) => cordon(t, s, { crasse: 1, tete: (x, y, a, z, k) => { const l = mix(150, 60, k); return G(`translate(${n(x)} ${n(y - 4)}) rotate(28)`, L(`M0 -6V${n(-l)}`, C.n, 12), L(`M0 -6V${n(-l)}`, 's', 9), L(`M0 0V${n(-l - 12)}`, 'a', 4), R(-9, -l - 48, 18, 38, 'b', 4)); },
  loupe: (z, on, k) => joint(on ? .6 + .3 * va(z, 3) : k, on ? 'h' : 'a') + D('M378 0H410V74L402 82H386L378 74Z', 's') + R(388, 0, 12, 82, 'a', 0, NT) + (on ? H(394, 98, 34) + O(394, mix(84, 114, cyc(z * 3, 1)), 4, 'h', NT) + Array.from({ length: 9 }, (_, i) => { const q = cyc(z * .8 + i / 9, 1); return O(394 + (i % 2 ? 1 : -1) * (18 + q * 40), 96 - q * 40 + rnd(i) * 16, 5 + q * 7, 'e', `stroke="none" opacity="${n((1 - q) * .45)}"`); }).join('') : '') + (k ? (k ? D(`M362 111Q394 ${on ? 104 : 98} 426 111`, '#5b554b', NT) : '') : ''), sous: T(284, 28, 'enrobage', 382, 40) + T(440, 194, 'laitier', 412, 110) }) });

P({ id: 'arc-submerge', n: 'Soudage à l’arc sous flux', a: 'arc submergé, SAW',
 q: 'L’arc brûle caché sous une couche de poudre : pas d’éblouissement, et des cordons énormes.',
 d: 8, v: .5,
 s: [[0, 'Un chariot porte la torche et une trémie de poudre, le flux.'], [.08, 'Le flux couvre le joint juste devant l’arc.'], [.35, 'Il fond en partie et protège le bain. On ne voit pas l’arc.'], [.88, 'On aspire la poudre restante, on casse la croûte.']],
 ex: 'Poutres reconstituées, cuves, viroles, coques de navires',
 m: 'ac ix', fo: 'mas tol pro', qt: 'pmg', px: 1, ou: 1,
 c: [['Fil', 'Ø 1,6 à 6 mm', 'wk:Submerged_arc_welding']],
 oui: ['Très forte épaisseur en peu de passes', 'Cordon régulier, sans projections'], non: ['À plat seulement', 'Joints longs et droits ou circulaires'],
 be: ['Regroupe les efforts sur de longs cordons droits si tu dessines une poutre soudée.'],
 cf: [['mig-mag', 'Plus souple, pour toutes les positions.']], src: 'wk:Submerged_arc_welding',
 dessin: (t, s) => cordon(t, s, { feu: 0, crasse: 1, w: 19, ep: 26, tete: (x, y, a) => D(`M${n(x - 30)} ${y + 6}Q${n(x - 10)} ${y - 18} ${n(x + 20)} ${y - 18}T${n(x + 58)} ${y + 6}Z`, 'qs') + G(`translate(${n(x)} ${n(y - 10)})`, L('M0 0V-120', '#e9c46a', 5), R(-10, -70, 20, 46, '#d98b4a', 2), D('M20 -110H70L50 -66V-20H36V-66Z', 'b'), D('M26 -104H64L48 -68V-60H38V-68Z', 'qs', NT), R(-24, -96, 40, 24, 'bh', 3)) + (a ? H(x, y - 6, 14, .6) : ''),
  loupe: (z, on, k) => D(rd(300, 60, 200, 56), 'qs', NT) + joint(on ? .7 + .3 * va(z, 3) : k, on ? 'h' : 'a', 30) + R(386, 0, 16, 82, '#e9c46a') + (on ? O(394, 100, 20, 'hl', NT) + H(394, 102, 34) : ''), sous: T(290, 28, 'fil', 388, 40) + T(282, 60, 'flux', 340, 80) + T(440, 194, 'arc caché', 398, 104) }) });

P({ id: 'points', n: 'Soudage par points', a: 'soudage par résistance', k: 1,
 q: 'Deux électrodes en cuivre pincent deux tôles ; un courant énorme les fait fondre juste entre elles.',
 d: 8, v: .42,
 s: [[0, 'On superpose deux tôles.'], [.1, 'Les électrodes serrent.'], [.2, 'Le courant passe. Le point le plus résistant, entre les deux tôles, chauffe et fond.'], [.4, 'On coupe le courant en gardant l’effort : une lentille de métal, le noyau, les relie.'], [.55, 'On avance et on recommence.']],
 ex: 'Carrosseries, armoires électriques, électroménager, paniers en fil',
 m: 'ac ix al', fo: 'tol', qt: 'pmg', px: 1, ou: 0,
 c: [['Épaisseur des tôles', '0,5 à 3 mm', 'wk:Spot_welding']],
 oui: ['Moins d’une seconde par point', 'Ni gaz, ni métal d’apport, peu de déformation'], non: ['Il faut accéder des deux côtés', 'Pas étanche', 'Résiste bien au cisaillement, mal à l’arrachement'],
 be: ['Laisse un recouvrement assez large pour les électrodes, et de la place pour la pince.', 'Fais travailler les points en cisaillement.', 'Espace les points : trop proches, le courant passe par le voisin.'],
 cf: [['clinchage', 'Le clinchage assemble les mêmes tôles sans chaleur.'], ['rivetage', 'Le rivet accepte des matières différentes.']], src: 'wk:Spot_welding',
 dessin(t, s) {
  const N = 3, z = U(t, .06, .97) * N, i = Math.min(N - 1, Math.floor(z)), q = z - i, se = u(q, .05, .2) * (1 - u(q, .74, .84)), ch = U(q, .24, .52), fr = U(q, .54, .74), px = 150 + (i + (i < N - 1 ? u(q, .86, 1) : 0)) * 90 , y = 150, on = q > .24 && q < .54, d = (1 - se) * 30, noy = (x, k, f) => E(x, y, 22 * k, 11 * k, f);
  return R(40, y - 16, 400, 16, 'p') + Hx(rd(40, y - 16, 400, 16)) + R(40, y, 400, 16, '#469ce0') + Hx(rd(40, y, 400, 16)) + Array.from({ length: i }, (_, j) => noy(150 + j * 90, 1, 'pl')).join('') + (ch > 0 ? noy(150 + i * 90, ch, te('h', 'pl', fr)) + (on ? H(150 + i * 90, y, 34 * ch, .9) : '') : '')
   + G(`translate(${n(px)} 0)`, [-1, 1].map(k => G(`translate(0 ${n(y + k * (16 + d))}) scale(1 ${k})`, D('M-9 0Q0 2 9 0L18 16V70H-18V16Z', '#d98b4a'), R(-5, 22, 10, 48, 'ed', 0, NT), R(-26, 70, 52, 26, 'bh', 3), R(-10, 96, 20, 60, 'b'))).join(''), on ? [-6, 0, 6].map(x => L(`M${x} ${y - 90}V${y + 90}`, 'hl', 2.4, `stroke-dasharray="9 7" stroke-dashoffset="${n(-s * 120)}"`)).join('') : '', se > .9 ? V(44, 50, 44, 96) + V(44, 250, 44, 204) : '')
   + T(px > 240 ? 90 : 400, 70, 'électrode en cuivre', px + (px > 240 ? -12 : 12), 96) + T(px > 240 ? 110 : 400, 250, 'eau de refroidissement', px, 200) + T(424, 196, 'deux tôles', 420, 160) + (i > 0 ? T(100, 196, 'noyau soudé', 150, y + 2) : '');
 } });

P({ id: 'soudage-laser', n: 'Soudage laser ou par faisceau d’électrons', a: 'laser beam welding',
 q: 'Un rayon très fin perce le métal et le referme derrière lui : une soudure profonde et étroite.',
 d: 7, v: .5,
 s: [[0, 'Les bords sont dressés : ils doivent se toucher parfaitement.'], [.08, 'Le rayon creuse un trou de vapeur, plus profond que large.'], [.35, 'Le trou avance, le métal liquide se referme derrière.'], [.88, 'Peu de chaleur reste : presque pas de déformation.']],
 ex: 'Pignons de boîtes de vitesses, batteries, stimulateurs cardiaques, carrosseries',
 m: 'ac ix al ti cu th', fo: 'tol mas', qt: 'mg', px: 3, ou: 1,
 oui: ['Très rapide et très peu déformé', 'Pièce déjà usinée : on soude en dernier'], non: ['Machine chère', 'Aucun jeu permis entre les bords'],
 be: ['Prévois un emboîtement précis des deux pièces, un ajustement par exemple.'],
 cf: [['laser', 'Même rayon, mais un jet de gaz chasse le métal pour couper.'], ['fusion-laser', 'Même rayon encore, sur de la poudre.']], src: 'wk:Laser_beam_welding',
 dessin: (t, s) => cordon(t, s, { col: 'pl', w: 7, tete: (x, y, a) => R(x - 17, y - 150, 34, 62, 'bh', 4) + D(`M${n(x - 14)} ${n(y - 88)}H${n(x + 14)}L${n(x + 7)} ${n(y - 56)}H${n(x - 7)}Z`, 'o') + (a ? D(`M${n(x - 5)} ${n(y - 56)}H${n(x + 5)}L${n(x + 1)} ${n(y)}H${n(x - 1)}Z`, 'hl', NT) : ''),
  loupe: (z, on, k) => { const y0 = 86, ep = 74; return DC(rd(300, y0, 93, ep), 'p') + DC(rd(395, y0, 100, ep), 'p') + (k ? (k ? D(`M380 ${y0 - 3}Q394 ${y0 - 7} 408 ${y0 - 3}L399 ${y0 + ep - 8}H389Z`, on ? 'h' : 'pl', NT) : '') : '') + (on ? D(`M388 ${y0 - 4}H400L396 ${y0 + ep - 16}H392Z`, C.hl, NT) + D('M382 0H406L396 86H392Z', 'hl', 'stroke="none" opacity=".85"') + H(394, y0, 24) + Array.from({ length: 7 }, (_, i) => { const q = cyc(z * 1.6 + i / 7, 1); return O(394 + (rnd(i) - .5) * 30 * q, y0 - q * 34, 2.4, 'hl', `stroke="none" opacity="${n(1 - q)}"`); }).join('') : ''); }, sous: T(284, 34, 'rayon', 388, 40) + T(440, 194, 'trou de vapeur', 394, 134) }) });

P({ id: 'friction-malaxage', n: 'Soudage par friction-malaxage', a: 'FSW, friction stir welding',
 q: 'Un outil tournant s’enfonce entre deux tôles et les malaxe : elles se mélangent sans fondre.',
 d: 9, v: .5,
 s: [[0, 'Les tôles sont bridées très fermement, bord contre bord.'], [.08, 'L’outil tourne et s’enfonce. Le frottement ramollit l’aluminium, sans le fondre.'], [.35, 'Le pion malaxe le métal d’un bord dans l’autre, l’épaulement le tasse par-dessus.'], [.88, 'L’outil se retire et laisse un trou au bout. Le cordon est lisse et très solide.']],
 ex: 'Wagons, réservoirs de fusées, tabliers de bateaux, bacs de batteries',
 m: 'al cu', fo: 'tol pro', qt: 'mg', px: 2, ou: 1,
 c: [['Épaisseur', '0,5 à 50 mm', 'wk:Friction_stir_welding']],
 oui: ['Soude des aluminiums réputés non soudables', 'Ni fumée, ni gaz, ni métal d’apport'], non: ['Il faut brider très fort', 'Surtout des lignes droites'],
 be: ['Prévois un appui dessous et un bout de tôle en plus pour le trou final.'],
 cf: [['soudage-friction', 'La friction simple assemble deux pièces rondes bout à bout.']], src: 'wk:Friction_stir_welding',
 dessin: (t, s) => cordon(t, s, { col: 'pl', w: 22, feu: 0, tete: (x, y, a, z) => G(`translate(${n(x)} ${n(y - 2)})`, R(-13, -96, 26, 50, 'bh', 2), R(-21, -48, 42, 46, 'oh', 2), E(0, -2, 21, 7, 'od'), Zv(-21, -48, 42, 44, z * 3, 5), W(0, -70, 32, 160, 20, 'm', 9)) + (a ? H(x, y, 20, .5) : ''),
  loupe: (z, on, k) => { const y0 = 96, ep = 60; return DC(rd(300, y0, 93, ep), 'p') + DC(rd(395, y0, 100, ep), '#469ce0') + (!k ? '' : (!k ? '' : D(`M352 ${y0}H436L418 ${y0 + ep - 4}H370Z`, on ? te('h', 'p', .35) : 'pl', NT) + [0, 1, 2, 3].map(i => `<ellipse cx="394" cy="${y0 + 26}" rx="${34 - i * 8}" ry="${22 - i * 5}" fill="none" stroke="${i % 2 ? C.p : C.pl}" stroke-width="2.6" stroke-dasharray="26 8" stroke-dashoffset="${n(on ? z * 60 * (i % 2 ? 1 : -1) : 0)}"/>`).join('')) + (on ? R(356, 20, 76, 74, 'oh') + D(`M378 94H410L404 ${y0 + ep - 12}H384Z`, 'o') + L(`M380 104l26 6M381 118l24 6M383 132l20 5`, 'od', 2.4) + Zv(356, 20, 76, 74, z * 3, 5) : ''); }, sous: T(280, 34, 'épaulement', 362, 70) + T(440, 194, 'pion', 398, 136) }) });

P({ id: 'soudage-friction', n: 'Soudage par friction', a: 'friction welding',
 q: 'Une pièce tourne contre l’autre : le frottement les chauffe, puis on arrête et on pousse fort.',
 d: 8, v: .5,
 s: [[0, 'Une barre est fixe, l’autre tourne vite.'], [.16, 'On les met en contact. Le frottement ramollit les deux bouts.'], [.5, 'On arrête d’un coup la rotation et on pousse : le métal mou est chassé en bourrelet.'], [.8, 'La soudure est complète sur toute la section. On enlève le bourrelet au tour.']],
 ex: 'Soupapes, arbres de transmission, tiges de vérins, forets à queue rapportée',
 m: 'ac ix al cu ti', fo: 'rev', qt: 'mg', px: 2, ou: 1,
 oui: ['Marie des métaux différents : acier et aluminium, inox et acier', 'Quelques secondes, sans apport'], non: ['Une des pièces doit être ronde'],
 be: ['Utile pour mettre une matière chère seulement là où elle sert.'],
 cf: [['friction-malaxage', 'Un outil tournant, pour des tôles.'], ['brasage', 'Le brasage ajoute un métal d’apport.']], src: 'wk:Friction_welding',
 dessin(t, s) {
  const ap = u(t, .08, .16), ch = U(t, .16, .5), pr = u(t, .5, .62), fr = U(t, .62, .8), rot = t < .5 ? s * 4 : 2 * PI + (4 - 4), us = u(t, .84, .97), xj = 236, g = mix(40, 0, ap) - (ch * 6 + pr * 14), r = 44, y = 150, br = (ch * .3 + pr) * (1 - us), hot = Math.max(0, ch - fr);
  return R(0, y - 74, 60, 148, 'bv', 4) + R(60, y - 58, 34, 116, 'bv', 3) + R(94, y - r, xj - 94, r * 2, 'pv') + (t < .5 ? Z(94, y - r, xj - 94, r * 2, rot, 5) : '') + G(`translate(${n(g + 20)} 0)`, R(xj - 20, y - r, 170, r * 2, 'ov'), R(386, y - 62, 40, 124, 'bv', 3), R(426, y - 26, 120, 52, 'ov'))
   + (ch > 0 ? op(Math.min(1, ch * 2) * (1 - fr), [-1, 1].map(k => H(xj, y + k * r * .5, 60, .8)).join('') + H(xj, y, 60, .8)) + (br > .02 ? R(xj - 13 * br, y - r - 15 * br, 26 * br, 2 * r + 30 * br, fr > .6 ? 'pl' : te('h', 'pl', fr), 8) : '') + (t < .5 ? X(xj, y - r, s, { k: 10, dir: -90, ouv: 120, l: 60, g: 50 }) + X(xj, y + r, s, { k: 10, dir: 90, ouv: 120, l: 50, g: 30 }) : '') : '')
   + (t < .5 ? W(134, y, 13, -110, 110, 'm', 60) : '') + (t > .06 && t < .64 ? V(460, 84, 410, 84) : '') + (us > 0 && us < 1 ? G(`translate(${xj} ${n(y + r + 6)})`, D('M0 0L20 6V60H-14V22Z', 'o')) : '') + T(134, 60, t < .5 ? 'elle tourne' : 'arrêt net') + T(360, 240, 'pièce fixe', 340, y + r) + (br > .5 ? T(xj, 60, 'bourrelet', xj, y - r - 12) : '');
 } });

P({ id: 'brasage', n: 'Brasage', a: 'brazing, soldering', k: 1,
 q: 'On chauffe les pièces sans les fondre ; un métal plus fusible fond et s’infiltre tout seul dans le jeu.',
 d: 9, v: .55,
 s: [[0, 'On décape les surfaces et on emboîte, avec un petit jeu régulier.'], [.12, 'On chauffe les pièces, pas la baguette.'], [.4, 'La baguette touche le bord chaud, fond, et le jeu l’aspire : c’est la capillarité, comme l’eau dans une éponge.'], [.86, 'Le joint est étanche. Les pièces n’ont pas fondu.']],
 ex: 'Plomberie en cuivre, climatisation, plaquettes d’outils, composants électroniques, vélos',
 m: 'ac ix cu al ce', fo: 'tol pro mas', qt: 'upmg', px: 2, ou: 0,
 c: [['Limite entre tendre et fort', '450 °C : en dessous, brasage tendre (étain) ; au-dessus, brasage fort (argent, laiton)', 'wk:Brazing']],
 oui: ['Assemble des métaux différents', 'Peu de déformation, joint étanche'], non: ['Moins solide qu’une soudure', 'Ne supporte pas une température élevée'],
 be: ['Prévois un emboîtement, pas un bout à bout : la surface fait la résistance.', 'Garde un jeu fin et régulier : trop large, la capillarité ne fonctionne plus.'],
 cf: [['tig', 'En soudage, les pièces fondent.'], ['cms', 'Les cartes électroniques sont brasées à l’étain.'], ['collage', 'Une colle fait le même joint, à froid.']], src: 'wk:Brazing wk:Soldering',
 dessin(t, s) {
  const ch = u(t, .12, .36) * (1 - u(t, .84, .96)), k = U(t, .44, .82), y = 160, col = te('p', 'h', ch * .55), l = 92; const fl2 = t > .1 && t < .84;
  const tube = (yy, q) => DC(`M10 ${yy}H262V${yy + q * 12}H10Z`, col), man = q => { const a = y + q * 46; return DC(`M170 ${n(a - q * 0)}H470V${n(a + q * 14)}H170Z`, te('p', 'h', ch * .5)); };
  return R(10, y - 26, 460, 52, 'f', 0, NT) + tube(y - 42, 1) + tube(y + 42, -1) + man(-1) + man(1) + DC(rd(270, y - 46, 200, 16), te('p', 'h', ch * .4)) + DC(rd(270, y + 30, 200, 16), te('p', 'h', ch * .4)) + [-1, 1].map(q => R(170, y + q * 44 - 2, l, 4, 'f', 0, NT) + (k > 0 ? R(170, y + q * 44 - 2.4, l * k, 4.8, 'a', 0, NT) + D(`M170 ${y + q * 46}Q160 ${y + q * 44} 156 ${y + q * 42}H170Z`, 'a', NT) : '')).join('')
   + (fl2 ? G(`translate(${n(236 + Math.sin(s * 1.4) * 24)} 34) rotate(180)`, R(-9, 4, 18, 40, '#d9a441', 2), G('translate(0 4) scale(1 1)', '')) + G(`translate(${n(236 + Math.sin(s * 1.4) * 24)} 36) scale(1 -1)`, fla(0, 0, 58, s, 22)) : '') + (t > .38 && t < .86 ? L(`M${n(158 - 2)} ${y - 50}L${n(70)} ${n(56 - 0)}`, 'a', 6) + H(160, y - 48, 12, .7) : '')
   + `<circle cx="394" cy="232" r="56" fill="${C.f}" stroke="#fff" stroke-width="2.4"/>` + clip('M340 232a54 54 0 1 0 108 0a54 54 0 1 0 -108 0Z', DC(rd(330, 170, 130, 46), 'p') + DC(rd(330, 246, 130, 50), 'p') + D(rd(330, 216, 130 * k, 30), 'a', NT) + (k > 0 && k < 1 ? D(`M${n(330 + 130 * k)} 216q12 15 0 30Z`, 'a', NT) + V(340, 231, 372, 231, 'm', 3) : ''))
   + T(66, 236, 'tube', 60, y + 36) + (t > .38 && t < .86 ? T(110, 40, 'baguette', 90, 76) : '') + (fl2 ? T(340, 40, 'flamme', 252 + Math.sin(s * 1.4) * 24, 60) : '') + T(240, 262, 'jeu fin', 230, y + 46);
 } });

P({ id: 'soudage-plastique', n: 'Soudage des plastiques', a: 'ultrasons, plaque chauffante, vibration, laser',
 q: 'Un outil vibre des milliers de fois par seconde : le plastique fond juste au contact, et les deux pièces se soudent.',
 d: 8, v: .5,
 s: [[0, 'La pièce du bas porte une petite arête pointue, qui concentrera l’énergie.'], [.14, 'La sonotrode appuie et vibre : l’arête chauffe et fond.'], [.45, 'Le plastique fondu s’étale dans le joint.'], [.62, 'On arrête les vibrations et on maintient. En une seconde, c’est froid.']],
 ex: 'Blocs d’alimentation, jouets, filtres, réservoirs, cartes à puce',
 m: 'th', fo: 'coq mas', qt: 'mg', px: 2, ou: 2,
 c: [['Plaque chauffante', 'On appuie les deux bords sur une plaque 30 à 100 °C plus chaude que la fusion, puis l’un contre l’autre', 'wk:Hot_plate_welding']],
 oui: ['Ni vis ni colle, étanche', 'Moins d’une seconde aux ultrasons'], non: ['Indémontable', 'Deux plastiques compatibles seulement'],
 be: ['Ajoute une petite arête triangulaire sur tout le tour, et un guidage des deux coques.', 'Pour pouvoir réparer, préfère des vis ou des clips.'],
 cf: [['clipsage', 'Démontable, sans machine.'], ['ultrasons', 'La même vibration, avec des grains, use le verre.']], src: 'wk:Ultrasonic_welding wk:Hot_plate_welding',
 dessin(t, s) {
  const de = u(t, .04, .14), vb = t > .14 && t < .6 ? Math.sin(s * 80) * 2 : 0, k = u(t, .16, .56), re = u(t, .82, .95), y = 180, gap = 12 * (1 - k), ys = mix(20, y - 74 - gap, de) - re * 70 + vb, h = 12 * (1 - k);
  const bas = DC(`M120 ${y}H156V230H324V${y}H360V258H120Z`, 'p'), haut = G(`translate(0 ${n(-gap + vb * .5)})`, DC(`M120 ${y}V${y - 74}H360V${y}H324V${y - 44}H156V${y}Z`, '#469ce0'));
  return sol() + R(96, 230, 24, 42, 'od') + R(360, 230, 24, 42, 'od') + R(96, 258, 288, 14, 'od') + bas + [138, 342].map(x => h > .3 ? D(`M${x - 8} ${y}L${x} ${n(y - h)}L${x + 8} ${y}Z`, te('p', 'h', Math.min(1, k * 4))) : '').join('') + haut + [138, 342].map(x => k > .1 ? E(x, y, 17 * k, 3.4, t < .62 ? 'h' : te('h', 'pl', U(t, .62, .8)), NT) + (t > .14 && t < .62 ? H(x, y, 26, .8) : '') : '').join('')
   + G(`translate(240 ${n(ys)})`, D('M-124 0V-24H-60L-34 -60V-90H34V-60L60 -24H124V0Z', 'o'), R(-44, -140, 88, 50, 'bh', 4)) + (t > .14 && t < .6 ? L(`M388 ${n(ys - 24)}q8 -6 0 -12M400 ${n(ys - 18)}q14 -11 0 -24M92 ${n(ys - 24)}q-8 -6 0 -12M80 ${n(ys - 18)}q-14 -11 0 -24`, 'm', 2.6) : '') + (t > .1 && t < .8 ? V(430, 40, 430, 88) : '')
   + T(66, 40, 'sonotrode', 180, Math.max(20, ys - 14)) + T(430, 214, t < .3 ? 'petite arête' : 'soudure', 344, y) + T(240, 250, 'coque');
 } });

P({ id: 'collage', n: 'Collage', a: 'adhesive bonding', k: 1,
 q: 'Une colle mouille les deux surfaces, durcit, et répartit l’effort sur toute la zone.',
 d: 9, v: .55,
 s: [[0, 'Tout se joue ici : on dégraisse et on raye légèrement les deux surfaces.'], [.2, 'On dépose un cordon de colle.'], [.38, 'On assemble et on maintient : la colle s’étale en couche mince.'], [.58, 'Elle durcit : par mélange de deux composants, à l’humidité, à la chaleur ou aux ultraviolets.'], [.8, 'Le joint résiste très bien quand on tire dans son plan, et très mal quand on le pèle.']],
 ex: 'Panneaux, pare-brise, freinfilet, raquettes, carrosseries en aluminium, écrans',
 m: 'ac ix al cu ti th td ca co ce ve bo', fo: 'tol mas pro', qt: 'upmg', px: 2, ou: 0,
 oui: ['Marie des matières différentes', 'Ni trou, ni chaleur : pas de point faible', 'Étanche et amortissant'], non: ['Surfaces à préparer avec soin', 'Temps de prise', 'Vieillit à la chaleur et à l’humidité, difficile à contrôler'],
 be: ['Donne une grande surface de recouvrement, et fais travailler la colle en cisaillement.', 'Évite le pelage : ajoute un retour, un rivet ou un rebord au bout du joint.', 'Prévois une butée qui règle l’épaisseur de colle.'],
 cf: [['brasage', 'Un joint métallique, qui tient mieux la chaleur.'], ['vissage', 'Le freinfilet est une colle qui bloque les vis.']], src: 'wk:Adhesive_bonding',
 dessin(t, s) {
  const net = U(t, .02, .18), col = U(t, .2, .34), as = u(t, .38, .5), dur = U(t, .58, .76), ess = U(t, .82, .98), y = 180, x = mix(150, 340, net), xc = mix(160, 330, col), dy = (1 - as) * -84, tir = ess > 0 ? va(s, 1.4) * 5 : 0;
  return G(`translate(${n(-tir)} 0)`, RC(30, y, 320, 22, 'p'), t < .2 ? Array.from({ length: 20 }, (_, i) => { const q = 154 + i * 9.5; return q > x ? O(q, y - 2, 2 + rnd(i) * 1.4, 'sd', NT) : L(`M${n(q)} ${y + 1}l4 5`, 'pl', 1.4); }).join('') : '', col > 0 ? (as < 1 ? R(156, y - 11 * (1 - as * .5), Math.max(0, xc - 156), 11 * (1 - as * .5), 'a', 5) : R(146, y - 6, 206, 6, dur < 1 ? te('a', 'ad', dur) : 'ad', 2)) : '')
   + G(`translate(${n(tir)} ${n(dy)})`, RC(146, y - 28, 304, 22, '#469ce0')) + (t < .2 ? G(`translate(${n(x)} ${y - 8})`, R(-18, -14, 36, 16, 's', 3), L('M0 -14L20 -70', 'od', 8)) : '') + (col > 0 && col < 1 ? G(`translate(${n(xc)} ${y - 8}) rotate(20)`, D('M-4 -4H4L10 -34V-100H-10V-34Z', 'o'), R(-7, -94, 14, 56, 'a', 0, NT)) : '') + (as > .5 && t < .8 ? [200, 300].map(q => V(q, y - 84, q, y - 38)).join('') : '')
   + (ess > 0 ? V(60, y - 24, 14, y - 24) + V(420, y - 48, 466, y - 48) + G('translate(300 250)', R(-86, -34, 172, 72, 'f', 8, 'stroke="#fff" stroke-width="2"'), L('M-70 14H50', 'p', 8), L('M-70 4H10Q34 4 44 -22', '#469ce0', 8), L('M-70 9H6', 'ad', 3), V(56, -8, 66, -30, 'm', 2.6), L('M62 14l12 12M74 14l-12 12', 'hr', 4)) : '')
   + (t < .2 ? T(100, 110, 'dégraisser, rayer', x - 10, y - 20) : t < .38 ? T(400, 90, 'colle', xc + 10, y - 60) : t < .8 ? T(90, 130, 'couche mince', 160, y - 3) : T(110, 256, 'tirer : oui') + T(150, 284, 'peler : non', 212, 268));
 } });

P({ id: 'rivetage', n: 'Rivetage', a: 'rivet aveugle, rivet pop', k: 1,
 q: 'On passe un petit cylindre dans deux tôles percées, puis on l’écrase : il ne peut plus sortir.',
 d: 8, v: .55,
 s: [[0, 'On perce les deux tôles ensemble et on glisse le rivet.'], [.22, 'La pince tire sur la tige centrale.'], [.4, 'La tête de la tige écrase le corps du rivet, de l’autre côté de la tôle.'], [.66, 'La tige casse à sa partie amincie et tombe. Tout s’est fait d’un seul côté.']],
 ex: 'Avions, carrosseries, enseignes, boîtiers en tôle, casseroles',
 m: 'ac ix al cu th co', fo: 'tol', qt: 'upmg', px: 1, ou: 0,
 c: [['Rivet plein', 'Écrasé au marteau ou à la presse, avec accès des deux côtés : plus solide']],
 oui: ['Marie des matières différentes, sans chaleur', 'Tient bien aux vibrations'], non: ['Il faut percer', 'Démontage au foret'],
 be: ['Fais travailler le rivet en cisaillement.', 'Garde environ deux fois son diamètre entre l’axe et le bord.', 'Évite un rivet en acier sur de l’aluminium dehors : la corrosion s’y met.'],
 cf: [['vissage', 'La vis se démonte.'], ['clinchage', 'Le clinchage n’a besoin ni de trou ni de rivet.']], src: 'wk:Rivet',
 dessin(t, s) {
  const en = u(t, .02, .16), ti = u(t, .26, .6), ca = u(t, .66, .8), y = 150, dx = (1 - en) * -90, tg = ti * 34, bul = 18 * ti; const cx = 240;
  return DC(`M40 ${y - 24}H${cx - 13}V${y}H40Z`, 'p') + DC(`M440 ${y - 24}H${cx + 13}V${y}H440Z`, 'p') + DC(`M40 ${y}H${cx - 13}V${y + 24}H40Z`, '#469ce0') + DC(`M440 ${y}H${cx + 13}V${y + 24}H440Z`, '#469ce0') + R(cx - 13, y - 24, 26, 48, 'f', 0, NT)
   + G(`translate(0 ${n(dx)})`, D(`M${cx - 13} ${y - 26}V${y + 24}Q${n(cx - 13 - bul)} ${n(y + 30)} ${n(cx - 13 - bul * .8)} ${n(y + 62 - tg * .7)}H${cx - 5}V${y - 26}Z`, 'a') + D(`M${cx + 13} ${y - 26}V${y + 24}Q${n(cx + 13 + bul)} ${n(y + 30)} ${n(cx + 13 + bul * .8)} ${n(y + 62 - tg * .7)}H${cx + 5}V${y - 26}Z`, 'a'), D(`M${cx - 28} ${y - 25}Q${cx - 26} ${y - 38} ${cx - 5} ${y - 38}V${y - 25}ZM${cx + 28} ${y - 25}Q${cx + 26} ${y - 38} ${cx + 5} ${y - 38}V${y - 25}Z`, 'a'),
     O(cx, y + 72 - tg, 12, 'o'), R(cx - 4.5, (t > .66 ? y + 6 : y - 160) - tg * (t > .66 ? 1 : 1), 9, (t > .66 ? 66 : 232), 'oh')) + (t > .66 ? G(`translate(${n(ca * 80)} ${n(-ca * 90)}) rotate(${n(ca * 30)} ${cx} 40)`, op(1 - U(t, .76, .82), R(cx - 4.5, y - 160 - tg, 9, 150, 'oh'))) : '')
   + (t > .18 && t < .72 ? G(`translate(0 ${n(-tg - ca * 60)})`, D(`M${cx - 26} ${y - 124}H${cx - 5}V${y - 52}H${cx - 12}L${cx - 26} ${y - 74}ZM${cx + 26} ${y - 124}H${cx + 5}V${y - 52}H${cx + 12}L${cx + 26} ${y - 74}Z`, 'b')) + V(cx + 60, y - 50, cx + 60, y - 100) : '')
   + (t < .66 ? T(96, 60, 'tige', cx - 5, 60) : '') + T(400, 250, t > .62 ? 'bourrelet formé' : 'corps du rivet', cx + 14 + bul * .5, y + 50 + dx) + T(100, 230, 'deux tôles', 100, y + 20);
 } });

P({ id: 'clinchage', n: 'Clinchage et sertissage', a: 'clinching, crimping',
 q: 'On emboutit deux tôles ensemble jusqu’à ce qu’elles s’accrochent l’une dans l’autre, comme un bouton-pression.',
 d: 7, v: .52,
 s: [[0, 'Deux tôles sont pincées entre un poinçon et une matrice.'], [.16, 'Le poinçon enfonce les deux tôles ensemble.'], [.45, 'Au fond, le métal s’écrase et s’étale : la tôle du haut fait un crochet dans celle du bas.'], [.75, 'Pas de trou, pas de rivet, pas de chaleur : la peinture tient.']],
 ex: 'Gaines de ventilation, électroménager, carrosseries, cosses électriques serties',
 m: 'ac ix al cu', fo: 'tol', qt: 'mg', px: 1, ou: 1,
 c: [['Sertissage', 'On écrase une bague ou un bord pour serrer : cosse sur un câble, couvercle d’une boîte de conserve']],
 oui: ['Une seconde, sans consommable', 'Tôles prépeintes ou galvanisées'], non: ['Accès des deux côtés', 'Moins solide qu’un point soudé', 'Tôles ductiles seulement'],
 be: ['Place la tôle la plus épaisse côté poinçon.'],
 cf: [['points', 'Le point soudé est plus solide, mais brûle le revêtement.'], ['rivetage', 'Le rivet assemble aussi des matières dures.']], src: 'wk:Clinching',
 dessin(t, s) {
  const k = u(t, .16, .52), f = u(t, .4, .56), re = u(t, .66, .8), y = 130, p = k * 54, c = f * 8, xi = 30; const h = `M50 ${y}H${240 - xi - 8}Q${240 - xi} ${y} ${240 - xi} ${y + Math.min(8, p)}`, e1 = 16;
  const haut = `M50 ${y}H${240 - xi}V${n(y + p)}H${240 + xi}V${y}H430V${y + e1}H${240 + xi + 11}V${n(y + p - 2)}L${n(240 + xi + 11 + c)} ${n(y + p + 14 - f * 4)}H${n(240 - xi - 11 - c)}L${240 - xi - 11} ${n(y + p - 2)}V${y + e1}H50Z`, bas = `M50 ${y + e1}H${240 - xi - 11}V${n(y + p - 2)}L${n(240 - xi - 11 - c)} ${n(y + p + 14 - f * 4)}H${n(240 + xi + 11 + c)}L${240 + xi + 11} ${n(y + p - 2)}V${y + e1}H430V${y + e1 * 2}H${n(240 + xi + 24 + c)}V${n(y + p + 24 - f * 6)}H${n(240 - xi - 24 - c)}V${y + e1 * 2}H50Z`;
  const plat = k < .02;
  return sol(280) + DC(`M120 ${y + 33}H182V${y + 79}H298V${y + 33}H360V280H120Z`, 'o') + (plat ? RC(50, y, 380, e1, 'p') + RC(50, y + e1, 380, e1, '#469ce0') : DC(bas, '#469ce0') + DC(haut, 'p')) + G(`translate(0 ${n((t < .16 ? -40 * (1 - u(t, .04, .16)) : p) - re * 110)})`, R(240 - xi + 2, y - 90, 2 * xi - 4, 90, 'oh', 2), R(196, y - 130, 88, 42, 'bh', 3)) + [-1, 1].map(q => R(240 + q * 74 - 34, y - 26 - re * 60, 68, 24, 'b', 2)).join('')
   + (t < .56 ? V(330, 30, 330, 80) : re < 1 && re > 0 ? V(330, 80, 330, 30) : '') + T(100, 50, 'poinçon', 214, Math.max(16, y - 60 + p - re * 110)) + T(430, 240, 'matrice', 350, 240) + (f > .6 ? T(420, 210, 'crochet', 240 + xi + 13 + c, y + p + 6) : '') + T(76, 118, 'deux tôles', 76, y + 12);
 } });

P({ id: 'vissage', n: 'Vissage et boulonnage', a: 'bolting', k: 1,
 q: 'On serre une vis : elle s’allonge comme un ressort raide et plaque les pièces l’une contre l’autre.',
 d: 9, v: .55,
 s: [[0, 'On passe la vis dans des trous un peu plus grands qu’elle.'], [.16, 'On visse l’écrou jusqu’au contact.'], [.4, 'En continuant, on tire sur la vis : elle s’allonge de quelques centièmes. C’est la précharge.'], [.7, 'Les pièces sont pincées très fort. C’est le frottement entre elles qui les empêche de glisser, pas la vis.']],
 ex: 'Tout ce qui doit se démonter : carters, moteurs, roues, structures',
 m: 'ac ix al cu ti th co fo bo', fo: 'mas tol pro', qt: 'upmg', px: 1, ou: 0,
 oui: ['Démontable, normalisé, contrôlable à la clé', 'Aucune chaleur'], non: ['Peut se desserrer aux vibrations', 'Perçages, taraudages et montage à payer'],
 be: ['Prends le même diamètre partout si tu peux, et garde la place de la clé.', 'Donne une longueur en prise d’environ une fois le diamètre dans l’acier, davantage dans l’aluminium.', 'Ajoute un freinage si ça vibre : écrou frein, colle ou rondelles striées.', 'Évite de faire porter l’effort au corps de la vis : prévois un centrage ou une goupille.'],
 cf: [['rivetage', 'Pour ne jamais démonter.'], ['taraudage', 'Pour faire le filet dans la pièce.'], ['collage', 'Pour ne pas percer.']],
 li: [['frottement/index.html', 'Pourquoi une vis reste serrée'], ['ressorts/index.html', 'La vis se comporte comme un ressort']], src: 'gen',
 dessin(t, s) {
  const vi = U(t, .14, .4), se = U(t, .42, .72), y1 = 100, y2 = 150, y3 = 200, ec = mix(66, 0, vi), a = (vi * 6 + se * .5) * 360, cx = 200, l = se * 6; const f = se;
  return DC(`M40 ${y1}H${cx - 20}V${y2 - 1}H40Z`, 'p') + DC(`M360 ${y1}H${cx + 20}V${y2 - 1}H360Z`, 'p') + DC(`M40 ${y2 + 1}H${cx - 20}V${y3}H40Z`, '#469ce0') + DC(`M360 ${y2 + 1}H${cx + 20}V${y3}H360Z`, '#469ce0') + R(cx - 20, y1, 40, 100, 'f', 0, NT)
   + (f > 0 ? [-1, 1].map(q => D(`M${cx + q * 20} ${y1}L${cx + q * 34} ${y1}L${cx + q * 74} ${y2}L${cx + q * 34} ${y3}H${cx + q * 20}Z`, 'hr', `stroke="none" opacity="${n(f * .38)}"`)).join('') : '')
   + R(cx - 16, y1 - 4, 32, 170 + l, 'ph') + Array.from({ length: 9 }, (_, i) => L(`M${cx - 17} ${n(y3 - 4 + i * 7.4 + l)}L${cx + 17} ${n(y3 - 8 + i * 7.4 + l)}`, 'pd', 2)).join('') + D(`M${cx - 34} ${y1 - 30}Q${cx} ${y1 - 38} ${cx + 34} ${y1 - 30}V${y1 - 2}H${cx - 34}Z`, 'ph') + L(`M${cx - 14} ${y1 - 33}V${y1 - 2}M${cx + 14} ${y1 - 33}V${y1 - 2}`, C.n, 1.3)
   + G(`translate(0 ${n(ec)})`, D(`M${cx - 34} ${y3 + 2}H${cx + 34}V${y3 + 28}Q${cx} ${y3 + 34} ${cx - 34} ${y3 + 28}Z`, 'oh'), (() => { const q = ((a / 60) % 1) * 24; return L(`M${n(cx - 22 + q)} ${y3 + 2}V${y3 + 31}M${n(cx + 2 + q)} ${y3 + 2}V${y3 + 31}`, C.n, 1.3); })(), t > .12 && t < .72 ? W(cx, y3 + 16, 52, 160, 20, 'm', 13) : '')
   + (f > .1 ? V(cx, y1 + 40, cx, y1 - 20 + 26, 'hr', 3 + f * 2) + V(cx, y3 - 40, cx, y3 - 4, 'hr', 3 + f * 2) + [-1, 1].map(q => V(cx + q * 30, y1 - 44 + 0, cx + q * 30, y1 - 4, 'm', 3)).join('') : '')
   + G('translate(420 150)', [0, 1, 2, 3, 4, 5, 6].map(i => { const h = (96 + f * 26) / 7, yy = -(48 + f * 13) + i * h; return L(`M-15 ${n(yy)}L15 ${n(yy + h / 2)}L-15 ${n(yy + h)}`, 'p', 5); }).join(''), f > .1 ? V(0, -50 - f * 13, 0, -72 - f * 20, 'hr', 3.4) + V(0, 50 + f * 13, 0, 72 + f * 20, 'hr', 3.4) : '')
   + T(420, 276, 'comme un ressort')  + T(74, 60, 'vis', cx - 30, y1 - 16) + T(90, 244, 'écrou', cx - 34, y3 + 16 + ec) + (f > .5 ? T(96, 28, 'pièces pincées', cx - 44, y2 - 10) : '');
 } });

P({ id: 'emmanchement', n: 'Emmanchement serré et frettage', a: 'press fit, shrink fit', k: 1,
 q: 'L’arbre est un peu plus gros que le trou. On chauffe le moyeu, il s’agrandit, on l’enfile, et il serre en refroidissant.',
 d: 10, v: .5,
 s: [[0, 'À froid, l’arbre ne rentre pas : il dépasse de quelques centièmes.'], [.12, 'On chauffe le moyeu, à l’huile, au four ou par induction. Son trou grandit.'], [.38, 'On l’enfile sans forcer, vite, jusqu’à l’épaulement.'], [.58, 'Il refroidit et serre l’arbre très fort. Aucune clavette n’est nécessaire.'], [.88, 'Autre méthode : à froid, à la presse, avec un chanfrein d’entrée.']],
 ex: 'Roulements, bagues, volants, couronnes dentées, roues de train',
 m: 'ac ix fo al cu', fo: 'rev', qt: 'upmg', px: 4, ou: 0,
 c: [['Serrage du frettage', '0,1 à 0,25 % du diamètre', 'wk:Shrink-fitting']],
 oui: ['Transmet de grands couples, sans jeu ni clavette', 'Bien centré'], non: ['Cotes très précises à tenir', 'Démontage difficile'],
 be: ['Choisis un ajustement serré, H7 p6 par exemple, et vérifie la contrainte dans le moyeu.', 'Dessine un chanfrein d’entrée d’environ 15° et un épaulement de butée.', 'Pour un roulement, appuie toujours sur la bague qui serre.'],
 cf: [['collage', 'Une colle de blocage permet un ajustement plus large.'], ['vissage', 'Un moyeu à serrage par vis se démonte.']],
 li: [['tolerances-geometriques/index.html#ajustements-choisir', 'Choisir un ajustement serré']], src: 'wk:Shrink-fitting wk:Interference_fit',
 dessin(t, s) {
  const ch = u(t, .12, .34) * (1 - u(t, .6, .8)), en = u(t, .4, .54), x = mix(330, 196, en), y = 150, ra = 42, rt = 36 + ch * 9, Re = 82 + ch * 8, se = u(t, .62, .8), col = te('p', 'h', ch), lg = 74;
  const moy = q => DC(rd(x, q > 0 ? y + rt : y - Re, lg, Re - rt), col);
  return R(30, y - 58, 166, 116, 'pv') + R(196, y - ra, 150, ra * 2, 'pv', 3) + L(`M20 ${y}H470`, 'm', 1.4, 'stroke-dasharray="16 5 4 5" opacity=".6"') + (en >= 1 ? '' : D(rd(x, y - rt, lg, rt * 2), te('pf', '#7a3a18', ch), NT)) + (en > .02 && en < 1 ? R(196, y - ra, 150, ra * 2, 'pv', 3) : '') + moy(-1) + moy(1) + (ch > .1 ? H(x + lg / 2, y - 70, 60, ch * .5) + H(x + lg / 2, y + 70, 60, ch * .5) : '')
   + (t > .12 && t < .38 ? [0, 1].map(k => G(`translate(${x + lg / 2} ${k ? y + Re + 44 : y - Re - 44}) ${k ? '' : 'scale(1 -1)'}`, fla(-18, 14, 34, s, 14) + fla(8, 14, 36, s + 1, 14))).join('') : '') + (t > .36 && t < .56 ? V(x + lg + 60, 40, x + lg + 10, 40) : '')
   + (se > 0 ? [214, 233, 252].map(q => V(q, y - ra - 44, q, y - ra - 4, 'hr', 3 + se) + V(q, y + ra + 44, q, y + ra + 4, 'hr', 3 + se)).join('') : '')
   + (t < .12 ? L(`M340 ${y - ra}H${x + lg + 30}M${x} ${y - rt}H${x + lg + 30}`, 'm', 1.6, 'stroke-dasharray="5 4"') + T(424, 60, 'trop gros', x + lg + 20, y - ra) : t < .4 ? T(424, 150, 'le trou grandit') : t > .6 ? T(400, 60, 'il serre', 262, y - ra - 30) : '') + T(110, 60, 'arbre', 110, y - 54) + T(424, 276, 'moyeu', x + lg - 8, Math.min(y + Re - 12, 236));
 } });

P({ id: 'clipsage', n: 'Clipsage', a: 'snap-fit', k: 1,
 q: 'Une languette plie, passe derrière un rebord et revient : la pièce est tenue, sans vis ni outil.',
 d: 7, v: .5,
 s: [[0, 'Le couvercle porte des languettes avec un petit crochet.'], [.14, 'On appuie. La pente du crochet fait plier la languette.'], [.46, 'Le crochet passe le bord : clic ! La languette se redresse.'], [.72, 'Si on tire, la face droite du crochet retient. Une face en pente permettrait de démonter.']],
 ex: 'Piles de télécommande, capots, coffrets, tableaux de bord, jouets',
 m: 'th ac', fo: 'coq', qt: 'mg', px: 2, ou: 3,
 oui: ['Assemblage en une seconde, sans pièce en plus', 'Démontable si on l’a prévu'], non: ['Languettes qui cassent si elles plient trop', 'Demande un moule bien étudié'],
 be: ['Allonge la languette : à flèche égale, elle est bien moins contrainte.', 'Arrondis son pied : c’est là qu’elle casse.', 'Prévois une fenêtre en face du crochet : le moule reste simple, sans tiroir, et on peut démonter.'],
 cf: [['soudage-plastique', 'Définitif et étanche.'], ['vissage', 'Pour serrer vraiment.']],
 li: [['ressorts/index.html', 'Une languette est une poutre qui fléchit']], src: 'wk:Snap-fit',
 dessin(t, s) {
  const k = u(t, .12, .5), y = mix(-46, 30, k), fl = k < .52 ? U(k, .3, .52) : k < .9 ? 1 : 1 - U(k, .9, .94), clic = t > .5 && t < .66, tir = t > .74 ? va(s, 1.4) * 3 : 0, a = fl * 13;
  const lang = q => { const x = 240 + q * 92, p = z => x - q * a * Math.pow(z, 1.8); return `M${n(x - 8)} ${y + 40}L${n(p(.5) - 8)} ${y + 92}L${n(p(1) - 8)} ${y + 150}H${n(p(1) + (q > 0 ? 6 : -10) + 0)}`; };
  const L1 = q => { const x = 240 + q * 92, b = a, e = 12, pts = [0, .25, .5, .75, 1].map(z => [x - q * b * Math.pow(z, 1.8), y - tir + 36 + z * 114]); const o = pts.map(([px, py], i) => (i ? 'L' : 'M') + n(px + q * 0) + ' ' + n(py)).join(''), i2 = pts.slice().reverse().map(([px, py]) => 'L' + n(px - q * e) + ' ' + n(py)).join(''), [ex, ey] = pts[4]; return D(o + `L${n(ex)} ${n(ey - 28)}`.slice(0, 0) + `L${n(ex - q * 2)} ${n(ey + 14)}L${n(ex - q * e)} ${n(ey + 14)}` + i2 + 'Z', '#469ce0') + D(`M${n(ex)} ${n(ey - 22)}H${n(ex + q * 15)}L${n(ex)} ${n(ey + 14)}Z`, '#469ce0'); };
  return sol(284) + DC('M112 150H138V166H128V262H352V166H342V150H368V284H112Z'.replace('V284H112Z', 'V274H112Z'), 'p').replace(/$/, '') + D('M138 150H128V166H138Z', 'p', NT) + [L1(-1), L1(1)].join('') + D(`M104 ${n(y - tir)}H376V${n(y - tir + 38)}H104Z`, '#469ce0') + Hx(rd(104, y - tir, 272, 38))
   + (clic ? [-1, 1].map(q => [0, 1, 2].map(i => L(`M${240 + q * (142 + 8)} ${176 + (i - 1) * 10}L${240 + q * (142 + 24)} ${176 + (i - 1) * 20}`, 'hl', 3)).join('')).join('') + `<g class="et"><text x="430" y="150" text-anchor="middle">clic !</text></g>` : '') + (t < .5 ? V(240, y - 54 < 6 ? 6 : y - 54, 240, y - 4 < 40 ? 40 : y - 4) : t > .74 ? V(240, 44, 240, 8) : '')
   + T(56, 60, 'couvercle', 112, Math.max(20, y + 20)) + (t < .5 ? T(430, 120, 'languette', 330 - a, Math.max(70, y + 96)) : '') + T(240, 268, 'boîtier') + (t > .6 ? T(54, 200, 'crochet', 136, 180) : '');
 } });
}
