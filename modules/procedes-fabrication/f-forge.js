/* f-forge.js — déformer un bloc de métal, à chaud ou à froid, sans en enlever. */
{ const { C, n, R, O, E, D, L, G, NT, op, Hx, DC, RC, rd, U, u, mix, cyc, va, rnd, PI, pol, V, W, T, Z, Zv, H, X, Q, cop, dents, fla, onde, te, froid, vis, boulon, sol, clip, louche } = window.K;
const P = o => window.PROCEDES.push(Object.assign({ f: 'forge' }, o));

P({ id: 'forge-libre', n: 'Forge libre', a: 'open die forging',
 q: 'On frappe un bloc rouge entre deux outils plats, en le tournant : la forme vient coup après coup.',
 d: 9, v: .42,
 s: [[0, 'Le lingot est chauffé au rouge vif : l’acier devient malléable.'], [.06, 'Le marteau écrase le bloc. La matière chassée part en longueur.'], [.3, 'Le forgeron fait tourner la pièce d’un quart de tour entre les coups, pour garder une section régulière.'], [.9, 'La barre est longue et dense. Elle sera usinée, car la forme reste grossière.']],
 ex: 'Arbres de bateaux, gros vilebrequins, couteaux, outils, pièces uniques',
 m: 'ac ix ti al cu', fo: 'mas rev', qt: 'up', px: 1, ou: 0,
 c: [['Température de l’acier', '930 à 1 260 °C', 'wk:Forging'], ['Aluminium', 'Environ 430 °C', 'wk:Forging']],
 oui: ['Aucun outillage spécial, des pièces de plusieurs tonnes', 'Métal resserré, solide et sans bulles'], non: ['Cotes très larges, tout est à usiner', 'Demande un grand savoir-faire'],
 be: ['Dessine le brut autour de la pièce finie, avec plusieurs millimètres de surépaisseur partout.'],
 cf: [['estampage', 'En estampage, deux matrices gravées donnent la forme d’un coup.']], src: 'wk:Forging',
 dessin(t, s) {
  const N = 9, z = U(t, .06, .9) * N, i = Math.min(N, Math.floor(z)), q = z - i, cp = u(q, .42, .52), kk = Math.min(1, (i + (i < N ? cp : 0)) / N), h = mix(86, 38, kk), lg = 96 * 86 / h, y0 = 206, yt = y0 - h, haut = t < .06 || t > .9 ? 70 : q < .52 ? 74 * (1 - u(q, .2, .46)) : 74 * u(q, .52, .9), tr = i % 2, imp = t > .06 && t < .9 && q > .44 && q < .72, col = te('h', '#c2482f', t);
  return sol() + D('M176 206H304V222H284L276 252H296V272H184V252H204L196 222H176Z', 'o') + H(240, yt + h / 2, lg * .7, .5) + R(240 - lg / 2, yt, lg, h, 'hv', 5) + (imp ? X(240, yt + 4, s, { k: 24, dir: -90, ouv: 175, l: 110, g: 50, v: 1.6, w: 2.2 }) : '')
   + R(240 - lg / 2 - 118, yt + h / 2 - 13, 124, 6, 'od', 3) + R(240 - lg / 2 - 118, yt + h / 2 + 7, 124, 6, 'od', 3) + (tr ? G(`translate(${n(240 - lg / 2 - 60)} ${n(yt + h / 2)})`, L('M0 -7V7', 'b', 3)) : '')
   + G(`translate(0 ${n(yt - haut)})`, D('M184 0H296V-20L280 -36H200L184 -20Z', 'o'), R(200, -200, 80, 164, 'bh')) + (haut > 8 && q < .5 ? V(330, 60, 330, 110) : '') + (t > .06 && t < .9 && q > .6 ? W(240 - lg / 2 - 66, yt + h / 2, 9, -120, 120, 'm', 24) : '')
   + T(400, 60, 'marteau', 290, Math.max(20, yt - haut - 26)) + T(404, 250, 'enclume', 292, 260) + T(56, 100, 'pince', 240 - lg / 2 - 90, yt + h / 2 - 11) + T(420, 170, 'acier rouge', 240 + lg / 2 - 6, yt + h / 2);
 } });

P({ id: 'estampage', n: 'Estampage et matriçage', a: 'closed die forging', k: 1,
 q: 'Un morceau de métal chaud est écrasé entre deux matrices gravées : il prend la forme et garde des fibres continues.',
 d: 11, v: .4,
 s: [[0, 'On dépose un lopin chauffé dans la matrice du bas. On dit estampage pour l’acier, matriçage pour les autres métaux.'], [.14, 'La matrice du haut frappe ou presse. Le métal file dans la gravure.'], [.42, 'Le surplus sort tout autour : c’est la bavure. En se refroidissant, elle bouche la fuite et force le métal à tout remplir.'], [.56, 'On ouvre et on coupe la bavure sur une presse.'], [.8, 'Les fibres du métal suivent la forme de la pièce : elle résiste mieux aux chocs qu’une pièce taillée dans la masse.']],
 ex: 'Bielles, clés plates, crochets, moyeux, pignons bruts, leviers, trains d’atterrissage',
 m: 'ac ix al cu ti', fo: 'mas', qt: 'mg', px: 1, ra: [4.8, 16.6], ou: 2,
 c: [['Quantité', 'Rentable vers 10 000 petites pièces, ou 500 grosses', 'cam'], ['Dépouille', '3, 5, 7 ou 10° selon la machine et la profondeur', 'ens'], ['Matriçage de précision', 'Jusqu’à ±0,3 mm, dépouille 0,5 à 1°', 'wk:Forging']],
 oui: ['La meilleure résistance pour une pièce qui travaille fort', 'Rapide, peu de matière perdue'], non: ['Matrices chères', 'Pas de forme creuse ni de contre-dépouille', 'Surface à reprendre aux endroits précis'],
 be: ['Dessine un plan de joint simple, si possible plan et horizontal.', 'Donne de la dépouille à toutes les parois et de grands congés : le métal n’aime pas les angles vifs.', 'Ajoute plus de 1 mm de surépaisseur sur les faces à usiner.', 'Évite les nervures hautes et minces.'],
 cf: [['sable', 'La fonderie fait des formes creuses, mais un métal moins résistant.'], ['frappe-a-froid', 'À froid, pour de petites pièces en très grande série.']],
 li: [['materiaux/index.html', 'Aciers et alliages pour la forge']], src: 'cam ens etb wk:Forging',
 dessin(t, s) {
  const k = u(t, .16, .42), re = u(t, .5, .6), ej = u(t, .6, .68), co = u(t, .73, .83), y0 = 172, gap = mix(86, 0, k) + re * 90, col = t < .6 ? 'h' : te('h', 'p', U(t, .62, .84)), H1 = 'M168 172L176 148H204L212 116H268L276 148H304L312 172Z', B1 = 'M168 172L176 196H204L210 224H270L276 196H304L312 172Z', tout = 'M168 172L176 148H204L212 116H268L276 148H304L312 172L304 196H276L270 224H210L204 196H176Z', bav = U(t, .34, .42) * 34;
  const lop = t < .16 ? D('M206 118H274Q280 118 280 126V212L270 224H210L200 212V126Q200 118 206 118Z', 'hv') : '';
  const w = mix(40, 72, k), hh = mix(54, 56, k);
  const forme = k <= 0 ? '' : k < 1 ? clip(`M100 ${n(172 - gap)}H168L176 ${n(148 - gap)}H204L212 ${n(116 - gap)}H268L276 ${n(148 - gap)}H304L312 ${n(172 - gap)}H380V172H312L304 196H276L270 224H210L204 196H176L168 172H100Z`, D(`M${n(240 - w)} ${n(Math.max(116 - gap, 118 - gap * .2) )}Q240 ${n(Math.max(112 - gap, 114 - gap * .2))} ${n(240 + w)} ${n(Math.max(116 - gap, 118 - gap * .2))}L${n(240 + w + 4 * k)} 172V228H${n(240 - w - 4 * k)}V172Z`, col, NT)) : '';
  const fib = [-3, -2, -1, 0, 1, 2, 3].map(i => { const a = Math.abs(i) / 3, sg = Math.sign(i); return L(`M${174 + a * 4} ${172 + i * 5}Q198 ${172 + i * 6.4} 210 ${172 + i * 11}T240 ${172 + i * 15}T270 ${172 + i * 11}T${306 - a * 4} ${172 + i * 5}`, 'pl', 2, `opacity="${n(U(t, .82, .9))}"`); }).join('');
  const dyp = -ej * 24;
  return sol() + op(1 - U(t, .69, .73), DC('M96 172H168L176 196H204L210 224H270L276 196H304L312 172H384V262H96Z', 'o') + G(`translate(0 ${n(-gap)})`, DC('M96 172H168L176 148H204L212 116H268L276 148H304L312 172H384V82H96Z', 'o'), R(170, 52, 140, 30, 'bh')))
   + G(`translate(0 ${n(dyp)})`, lop, forme, k >= 1 ? op(1, D(tout, col)) + (co < 1 ? G(`translate(0 ${n(co * 60)})`, op(1 - U(t, .82, .86), R(168 - bav, 168, bav + 2, 8, col, 2) + R(310, 168, bav + 2, 8, col, 2))) : '') : '', t > .82 ? fib + L(tout, C.n, 1.6) : '')
   + (t > .7 && t < .84 ? [130, 316].map(x => R(x, 90 + co * 60 + dyp, 34, 30, 'o', 2)).join('') + V(240, 40, 240, 80) : '') + (t > .14 && t < .42 ? V(420, 60, 420, 112) : t > .5 && t < .6 ? V(420, 112, 420, 60) : '')
   + (t < .5 ? T(56, 60, 'matrice haute', 120, Math.max(20, 120 - gap)) + T(56, 292, 'matrice basse', 110, 250) + (t < .16 ? T(414, 150, 'lopin chaud', 276, 160) : bav > 20 ? T(430, 200, 'bavure', 340, 174) : '') : t < .7 ? '' : t < .85 ? T(420, 120, 'bavure coupée', 334, 148 + co * 60) : T(240, 60, 'fibres continues', 240, 110));
 } });

P({ id: 'frappe-a-froid', n: 'Frappe à froid', a: 'cold heading, boulonnerie', k: 1,
 q: 'Un fil d’acier froid est coupé puis écrasé en quelques coups : c’est ainsi que naissent les vis et les rivets.',
 d: 9, v: .55,
 s: [[0, 'Le fil avance depuis une bobine jusqu’à une butée. Une lame coupe un lopin.'], [.24, 'Premier coup : le bout dépasse de la matrice et s’élargit.'], [.5, 'Second coup : le poinçon creux forme la tête à six pans.'], [.78, 'La vis est éjectée. Le filet sera roulé juste après. Rien n’a été perdu en copeaux.']],
 ex: 'Vis, boulons, rivets, clous, axes à tête, billes',
 m: 'ac ix al cu', fo: 'rev', qt: 'g', px: 2, ou: 2,
 oui: ['Cadence de plusieurs pièces par seconde sur les petits formats', 'Acier plus résistant après déformation', 'Presque aucune chute'], non: ['Très grandes séries seulement', 'Petites pièces simples, métal ductile'],
 be: ['Préfère une vis du commerce : une vis spéciale demande un outillage et une grosse commande.', 'Garde un congé sous la tête : c’est l’endroit où elle casse.'],
 cf: [['roulage-filets', 'C’est l’étape suivante : le filet.'], ['decolletage', 'Pour quelques centaines de vis spéciales, on les tourne dans la barre.']], src: 'wk:Cold_forming',
 dessin(t, s) {
  const po = [90, 224, 358], av = u(t, .02, .12), cou = u(t, .14, .2), c1 = u(t, .34, .42) * (1 - u(t, .44, .5)), c2 = u(t, .6, .68) * (1 - u(t, .7, .76)), f1 = u(t, .37, .42), f2 = u(t, .63, .68), tr1 = u(t, .22, .32), tr2 = u(t, .5, .58), ej = u(t, .78, .92), y = 168, x = t < .5 ? mix(po[0], po[1], tr1) : mix(po[1], po[2], tr2), lev = Math.sin((t < .5 ? tr1 : tr2) * PI) * -46;
  const tige = (h1, h2) => { const a = mix(11, 24, h1), b = mix(56, 26, h1), w2 = mix(a, 26, h2), hh = mix(b, 22, h2); return R(-11, 0, 22, 74, 'ph') + (h2 > .5 ? D(`M${-w2} ${-hh}H${w2}V0H${-w2}Z`, 'p') + L(`M-10 ${-hh}V0M10 ${-hh}V0`, C.n, 1.2) : `<rect x="${n(-w2)}" y="${n(-hh)}" width="${n(2 * w2)}" height="${n(hh)}" rx="${n(h1 * 8)}" fill="url(#k-ph)" stroke="${C.n}" stroke-width="1.4"/>`); };
  const mat = q => DC(`M${q - 52} ${y}H${q - 11}V${y + 92}H${q - 52}Z`, 'o') + DC(`M${q + 11} ${y}H${q + 52}V${y + 92}H${q + 11}Z`, 'o') + R(q - 11, y, 22, 92, 'f', 0, NT);
  const pie = t < .2 ? '' : G(`translate(${n(x)} ${n(y + lev - ej * 84)})`, tige(f1, f2));
  return sol() + mat(po[1]) + mat(po[2]) + R(po[0] - 52, y, 41, 92, 'b') + R(po[0] + 11, y, 41, 92, 'b') + pie
   + R(po[0] - 11, mix(y - 160, y - 56, av) - (t > .2 ? 0 : 0), 22, t < .2 ? 0 : 0, 'ph') + (t < .2 ? R(po[0] - 11, -20, 22, mix(y - 30, y + 94, av), 'ph') + (cou > 0 ? R(po[0] - 12, y - 58, 24, 3, 'f', 0, NT) : '') : R(po[0] - 11, -20, 22, y - 40, 'ph'))
   + D(`M${n(mix(20, 78, cou * (1 - U(t, .22, .28))))} ${y - 64}h-60v14h52Z`, 'ol')
   + [[po[1], c1, 0], [po[2], c2, 1]].map(([q, c, h]) => G(`translate(${q} ${n(mix(56, y - (h ? 0 : 26), c))})`, h ? D('M-40 -96H40V0H27V-22H-27V0H-40Z', 'o') + Hx('M-40 -96H40V0H27V-22H-27V0H-40Z') : R(-40, -96, 80, 96, 'oh', 2))).join('') + R(170, 0, 242, 14, 'b')
   + (c1 > .02 && t < .42 ? V(290, 60, 290, 110) : c2 > .02 && t < .68 ? V(430, 60, 430, 110) : '') + T(40, 60, 'fil', 82, 74) + T(34, y - 22, 'lame', 50, y - 56) + T(224, 288, '1er coup') + T(358, 288, '2e coup');
 } });

P({ id: 'filage', n: 'Filage de l’aluminium', a: 'extrusion de métal, metal extrusion', k: 1,
 q: 'On pousse une billette chaude à travers une filière : il en sort un profilé, comme de la pâte à travers une douille.',
 d: 9, v: .5,
 s: [[0, 'Une billette d’aluminium chaude est placée dans un conteneur.'], [.12, 'Un piston très puissant la pousse. Le métal, encore solide mais mou, passe par le trou de la filière.'], [.4, 'Le profilé sort en continu, tenu droit par un tireur.'], [.8, 'On le refroidit, on l’étire un peu pour le redresser, puis on le scie.']],
 ex: 'Cadres de fenêtres, profilés de machines, radiateurs, rails, corps de vérins, échelles',
 m: 'al cu ti ac', fo: 'pro', qt: 'pmg', px: 2, ra: [1.2, 4.3], ou: 1,
 oui: ['Sections très compliquées, avec chambres fermées et rainures', 'Filière peu chère : intéressant dès quelques centaines de mètres'], non: ['Section constante', 'Limité par le diamètre de la presse', 'L’acier est difficile à filer'],
 be: ['Regroupe les fonctions dans la section : rainure pour écrou, passage de câble, clip.', 'Garde des parois d’épaisseur proche, avec des congés.', 'Regarde d’abord les profilés du catalogue : aucune filière à payer.'],
 cf: [['extrusion', 'Le même principe pour le plastique, avec une vis au lieu d’un piston.'], ['etirage', 'L’étirage tire la barre à froid, il ne la pousse pas.']],
 li: [['materiaux/index.html', 'Les alliages d’aluminium à filer']], src: 'etb',
 dessin(t, s) {
  const k = U(t, .12, .82), y = 140, xp = mix(66, 196, k), lx = mix(286, 520, U(t, .14, .6));
  return sol() + R(10, 214, 330, 58, 'b', 4) + DC('M80 76H262V104H80Z', 'o') + DC('M80 176H262V204H80Z', 'o') + R(80, 104, 182, 72, 'f', 0, NT) + DC('M262 66H290V128H276L262 118Z', 'od') + DC('M262 214H290V152H276L262 162Z', 'od')
   + D(`M${n(xp)} 105H262V118L276 128H290V152H276L262 162V175H${n(xp)}Z`, 'h', NT) + H(276, 140, 30, .5) + R(xp - 130, 118, 122, 44, 'ov') + R(xp - 12, 106, 12, 68, 'od') + [-24, -8, 8, 24].map(d => L(`M${n(Math.max(xp + 6, 120))} ${y + d}H${n(Math.max(xp + 8, 236))}Q262 ${y + d} 284 ${y + d * .4}`, 'hl', 1.6, 'opacity=".6"')).join('')
   + (k > 0 ? Array.from({ length: 24 }, (_, i) => { const a = 290 + i * 8; return a < lx ? R(a, 129, Math.min(8.5, lx - a), 22, te('h', 'p', i / 20), 0, NT) : ''; }).join('') + L(`M290 129H${n(Math.min(480, lx))}M290 151H${n(Math.min(480, lx))}`, C.n, 1.4) + L(`M290 137H${n(Math.min(480, lx))}M290 144H${n(Math.min(480, lx))}`, C.n, 1, 'opacity=".5"') : '')
   + R(356, 186, 108, 100, 'f', 8, 'stroke="#fff" stroke-width="2"') + D('M372 200H398V206H388V212H432V206H422V200H448V276H422V270H432V264H388V270H398V276H372ZM380 220V256H404V220ZM416 220V256H440V220Z', 'p', `fill-rule="evenodd" stroke="${C.n}" stroke-width="1.2"`)
   + (k < 1 ? V(20, 88, 66, 88) : '') + T(108, 52, 'piston', xp - 60, 120) + T(200, 52, 'conteneur', 200, 80) + T(300, 48, 'filière', 280, 72) + T(180, 246, 'billette chaude', 230, 166) + T(410, 116, 'profilé') + T(312, 262, 'section', 372, 246);
 } });

P({ id: 'filage-choc', n: 'Filage par choc', a: 'impact extrusion',
 q: 'Un poinçon frappe une pastille d’aluminium : le métal remonte d’un coup autour de lui et fait un tube fermé.',
 d: 6, v: .52,
 s: [[0, 'Une pastille épaisse est posée au fond d’une matrice, à froid.'], [.2, 'Le poinçon frappe très vite.'], [.36, 'Le métal n’a qu’une sortie : l’espace mince autour du poinçon. Il jaillit vers le haut.'], [.72, 'On remonte : le tube, à paroi fine et fond épais, est dévêtu.']],
 ex: 'Aérosols, tubes de crème, boîtiers de condensateurs et de piles, étuis',
 m: 'al cu', fo: 'rev cre', qt: 'g', px: 2, ou: 2,
 oui: ['Une pièce par coup, sans chute', 'Paroi mince et fond épais en une fois'], non: ['Métaux très ductiles', 'Formes simples autour d’un axe'],
 be: ['Laisse le fond plus épais que la paroi.'],
 cf: [['emboutissage', 'L’emboutissage part d’une tôle mince, pas d’une pastille.'], ['filage', 'Le filage ordinaire fait des profilés longs.']], src: 'wk:Impact_extrusion',
 dessin(t, s) {
  const k = u(t, .26, .5), re = u(t, .66, .92), y0 = 236, ep = mix(34, 10, k), yb = y0 - ep, hp = mix(0, 128, k), yp = t < .26 ? mix(20, y0 - 34, u(t, .14, .26)) : yb, dy = re * 176, sor = u(t, .9, .99);
  const tub = D(`M196 ${y0}H284V${n(yb - hp)}H276V${n(yb)}H204V${n(yb - hp)}H196Z`, 'p');
  return sol() + DC('M130 176H196V236H284V176H350V262H130Z', 'o') + R(196, 176, 88, 60, 'f', 0, NT) + G(`translate(0 ${n(-(re > 0 ? re * 100 : 0))})`, k <= 0 ? R(196, y0 - 34, 88, 34, 'p') + Hx(rd(196, y0 - 34, 88, 34)) : tub + Hx(`M196 ${y0}H284V${n(yb - hp)}H276V${n(yb)}H204V${n(yb - hp)}H196Z`))
   + G(`translate(0 ${n(yp - dy - (re > 0 ? 0 : 0))})`, R(204, -22, 72, 22, 'oh', 2), R(210, -300, 60, 280, 'oh')) + (k > 0 && k < 1 ? [200, 280].map(x => V(x, yb - hp + 30, x, yb - hp - 14, 'm', 3)).join('') : '') + (t > .14 && t < .5 ? V(340, 50, 340, 104) : re > 0 ? V(340, 104, 340, 50) : '')
   + (t > .18 && t < .8 ? T(110, 70, 'poinçon', 214, 90) : '') + T(90, 220, 'matrice', 140, 214) + (t < .26 ? T(410, 222, 'pastille', 280, 220) : T(414, 160, 'paroi mince', 281, Math.max(80, yb - hp * .6 - re * 100)));
 } });

P({ id: 'laminage', n: 'Laminage', a: 'rolling', k: 1,
 q: 'Des cylindres écrasent la barre qui passe entre eux : elle s’amincit et s’allonge.',
 d: 8, v: .55,
 s: [[0, 'Une brame chaude entre entre deux cylindres dont l’écart est plus petit qu’elle.'], [.2, 'Elle ressort plus mince et plus longue. Plusieurs cages se suivent, chacune un peu plus serrée.'], [.6, 'À chaud, on fait les tôles fortes et les poutres. Des cylindres à gorge donnent les profilés en I, en U ou en L.'], [.8, 'À froid, on finit les tôles minces : surface lisse, épaisseur précise, acier durci.']],
 ex: 'Tôles, poutrelles, cornières, rails, fers plats, papier d’aluminium',
 m: 'ac ix al cu ti', fo: 'pla pro', qt: 'g', px: 2, ra: [1, 42], ou: 3,
 c: [['À froid', 'Résistance augmentée jusqu’à 20 %', 'wk:Rolling_(metalworking)'], ['État de surface', 'Ra 19 à 42 µm à chaud, 1 à 4 µm à froid', 'etb']],
 oui: ['Fabrique presque tous les demi-produits que tu commandes'], non: ['Installations géantes : on achète, on ne fait pas laminer'],
 be: ['Choisis une épaisseur ou un profil normalisé du commerce. Une tôle de 2 mm existe, une de 2,3 mm se paie.', 'Une tôle est un peu plus résistante dans le sens du laminage : plie-la de préférence en travers.'],
 cf: [['roulage', 'Le roulage cintre une tôle en cylindre, il ne l’amincit pas.'], ['calandrage', 'Le même principe pour le plastique et le caoutchouc.']],
 li: [['materiaux/index.html', 'Aciers de construction']], src: 'etb wk:Rolling_(metalworking)',
 dessin(t, s) {
  const y = 150, cag = [150, 266, 382], ep = [54, 34, 20, 11], a = s * 90, xt = mix(-10, 560, U(t, .02, .62)); let up = '', dn = '', col = [];
  const e = x => { for (let i = 0; i < 3; i++) { if (x < cag[i] - 30) return ep[i]; if (x < cag[i]) return mix(ep[i], ep[i + 1], Math.sin((x - cag[i] + 30) / 30 * PI / 2)); } return ep[3]; }; let d = 'M-4 ' + n(y - e(-4) / 2); const pts = []; for (let x = -4; x <= Math.min(484, xt); x += 6) pts.push(x); d = pts.map((x, i) => (i ? 'L' : 'M') + x + ' ' + n(y - e(x) / 2)).join('') + pts.slice().reverse().map(x => `L${x} ${n(y + e(x) / 2)}`).join('') + 'Z';
  return sol() + R(90, 252, 350, 20, 'b', 3) + (pts.length > 1 ? `<path d="${d}" fill="url(#k-hv)" stroke="${C.n}" stroke-width="1.2"/>` : '') + Array.from({ length: 12 }, (_, i) => { const x = cyc(s * .16 + i / 12, 1) * 480; return x < xt ? L(`M${n(x)} ${n(y - e(x) / 2 + 3)}V${n(y + e(x) / 2 - 3)}`, 'hr', 1.6, 'opacity=".5"') : ''; }).join('')
   + cag.map((x, i) => [-1, 1].map(q => { const r = 46, cy = y + q * (ep[i + 1] / 2 + r); return R(x - 16, q < 0 ? cy - 84 : cy + 20, 32, 64, 'b') + O(x, cy, r, 'o') + G(`translate(${x} ${n(cy)}) rotate(${n(-q * a)})`, L('M-34 0H34M0 -34V34', 'od', 4), O(0, 0, 13, 'b')); }).join('')).join('')
   + W(cag[0], y - 14 - 46 - 3, 30, 250, 340, 'm') + V(28, 92, 76, 92) + T(60, 220, 'brame chaude', 30, 168) + T(266, 292, 'trois cages, de plus en plus serrées') + (xt > 440 ? T(446, 108, 'tôle', 462, 146) : '');
 } });

P({ id: 'laminage-circulaire', n: 'Laminage circulaire', a: 'ring rolling',
 q: 'Un anneau épais tourne entre deux rouleaux qui le pincent : sa paroi s’amincit et son diamètre grandit.',
 d: 8, v: .5,
 s: [[0, 'On part d’une galette forgée et percée, chaude.'], [.1, 'Un gros rouleau entraîne l’anneau. Un petit rouleau, à l’intérieur, le serre.'], [.4, 'Le métal chassé ne peut aller que le long de l’anneau : le diamètre grandit à chaque tour.'], [.9, 'L’anneau est sans soudure, avec des fibres circulaires.']],
 ex: 'Bagues de gros roulements, brides, couronnes d’éoliennes, anneaux de réacteurs',
 m: 'ac ix al ti', fo: 'rev', qt: 'pm', px: 1, ou: 1,
 oui: ['Anneaux sans soudure, jusqu’à plusieurs mètres', 'Très peu de chutes'], non: ['Seulement des anneaux'],
 be: ['Pour une grande couronne, demande un brut laminé plutôt qu’une tôle épaisse découpée.'],
 cf: [['laminage', 'Le laminage ordinaire fait des tôles et des barres.']], src: 'wk:Ring_rolling',
 dessin(t, s) {
  const k = U(t, .1, .9), ep = mix(48, 18, k), rm = 70 * 48 / ep * .62 + 26, R2 = Math.min(116, rm + ep / 2), x0 = 188, r1 = 58, cx = x0 + R2, y = 148, a = s * 60;
  return O(cx, y, R2, 'h') + O(cx, y, R2 - ep, 'f') + H(x0 + ep / 2, y, 36, .5) + G(`translate(${n(cx)} ${y}) rotate(${n(-a * r1 / R2)})`, Array.from({ length: 10 }, (_, i) => { const [p, q] = pol(0, 0, R2 - 4, i * 36), [v, w] = pol(0, 0, R2 - ep + 4, i * 36); return L(`M${n(p)} ${n(q)}L${n(v)} ${n(w)}`, 'hr', 2, 'opacity=".5"'); }).join('')) + `<circle cx="${n(cx)}" cy="${y}" r="${n(R2 - ep / 2)}" fill="none" stroke="${C.hl}" stroke-width="1.6" stroke-dasharray="12 8" stroke-dashoffset="${n(a * r1 * PI / 180)}"/>`
   + O(x0 - r1, y, r1, 'o') + G(`translate(${x0 - r1} ${y}) rotate(${n(a)})`, L('M-40 0H40M0 -40V40', 'od', 5), O(0, 0, 14, 'b')) + O(x0 + ep + 13, y, 13, 'o') + G(`translate(${n(x0 + ep + 13)} ${y}) rotate(${n(a * r1 / 13)})`, L('M-9 0H9', 'od', 3))
   + [-1, 1].map(q => { const [p, v] = pol(cx, y, R2 + 11, q * 62); return O(p, v, 11, 'o'); }).join('') + W(x0 - r1, y, r1 + 12, 200, 290) + V(x0 + ep + 60, y, x0 + ep + 30, y, 'm', 3)
   + T(80, 40, 'rouleau moteur', 120, 96) + T(cx + 30, y + 44, 'rouleau intérieur', x0 + ep + 14, y + 10) + T(420, 40, 'anneau', cx + R2 * .6, y - R2 * .74);
 } });

P({ id: 'etirage', n: 'Étirage et tréfilage', a: 'drawing, wire drawing', k: 1,
 q: 'On tire une barre ou un fil à froid à travers un trou plus petit : il ressort plus fin, plus lisse et plus dur.',
 d: 8, v: .5,
 s: [[0, 'On appointe le bout de la barre pour l’enfiler dans la filière.'], [.1, 'Une pince ou un cabestan tire. Le métal s’allonge en passant dans le cône.'], [.5, 'On enchaîne plusieurs filières pour descendre du fil machine au fil fin.'], [.85, 'À chaque passage le métal durcit. S’il devient cassant, on le recuit.']],
 ex: 'Barres étirées, fils électriques, cordes à piano, câbles, tubes précis, clavettes',
 m: 'ac ix al cu ti', fo: 'pro', qt: 'mg', px: 3, ra: [1, 4.1], ou: 1,
 c: [['Filière', 'En carbure ou en diamant, avec un lubrifiant', 'wk:Wire_drawing']],
 oui: ['Cote précise et surface lisse, directement utilisables', 'Métal plus résistant'], non: ['Section constante', 'Contraintes internes : une barre étirée peut se tordre quand on l’usine d’un seul côté'],
 be: ['Pour un axe simple, prends une barre étirée au bon diamètre : tu évites un tournage.', 'Regarde la tolérance de la barre au catalogue, souvent h9 ou h11, avant de choisir l’ajustement.'],
 cf: [['filage', 'Le filage pousse un métal chaud ; l’étirage tire un métal froid.']], src: 'wk:Wire_drawing etb',
 dessin(t, s) {
  const y = 132, fil = [128, 236, 344], ep = [40, 29, 20, 13], v = s * 46, k = U(t, .02, .1), pas = [1, 1.9, 4, 9.4]; const e = x => { for (let i = 0; i < 3; i++) { if (x < fil[i] - 16) return ep[i]; if (x < fil[i]) return mix(ep[i], ep[i + 1], (x - fil[i] + 16) / 16); } return ep[3]; }; const xs = []; for (let x = -4; x <= 400; x += 4) xs.push(x);
  const d = xs.map((x, i) => (i ? 'L' : 'M') + x + ' ' + n(y - e(x) / 2)).join('') + xs.slice().reverse().map(x => `L${x} ${n(y + e(x) / 2)}`).join('') + 'Z';
  return sol() + R(80, 214, 310, 58, 'b', 4) + D(d, 'pv') + [0, 1, 2, 3].map(j => { const a = j ? fil[j - 1] + 14 : 0, b = j < 3 ? fil[j] - 18 : 398, w = 14 * pas[j]; let r = ''; for (let x = a + ((v * pas[j]) % w); x < b; x += w) r += L(`M${n(x)} ${n(y - ep[j] / 2 + 3)}V${n(y + ep[j] / 2 - 3)}`, 'pd', 1.6, 'opacity=".7"'); return r; }).join('')
   + fil.map((x, i) => [-1, 1].map(q => DC(`M${x - 22} ${n(y + q * (ep[i] / 2 + 5))}L${x} ${n(y + q * ep[i + 1] / 2)}H${x + 10}V${y + q * 62}H${x - 22}Z`, 'od')).join('') + R(x - 28, y + 62, 44, 22, 'b')).join('') + [96, 204, 312].map((x, i) => [0, 1].map(j => { const q = cyc(s + j / 2 + i * .3, 1); return O(x + q * 10, mix(60, y - ep[i] / 2, q), 3, 'e', NT); }).join('') + R(x - 10, 46, 20, 14, 'b', 2)).join('')
   + O(424, y + 36, 42, 'o') + G(`translate(424 ${y + 36}) rotate(${n(s * 90)})`, L('M-28 0H28M0 -28V28', 'od', 5), O(0, 0, 10, 'b')) + L(`M398 ${y}H424A36 36 0 1 1 390 ${y + 24}`, 'p', 7) + W(424, y + 36, 54, -60, 30) + V(20, 88, 66, 88)
   + T(200, 34, 'lubrifiant', 204, 48) + T(182, 208, 'filières') + T(424, 244, 'cabestan') + T(46, 184, 'fil épais', 30, 148);
 } });

P({ id: 'roulage-filets', n: 'Roulage de filets', a: 'thread rolling',
 q: 'La tige roule entre deux peignes striés : le filet est imprimé dans le métal, sans copeau.',
 d: 7, v: .5,
 s: [[0, 'La vis brute est glissée entre deux peignes, l’un fixe, l’autre mobile.'], [.12, 'Le peigne mobile avance et fait rouler la tige.'], [.35, 'Le métal repoussé des creux monte et forme les sommets du filet.'], [.88, 'En quelques tours, c’est fini. Les fibres ne sont pas coupées : le filet résiste mieux.']],
 ex: 'Presque toutes les vis du commerce, goujons, vis à bois, moletages',
 m: 'ac ix al cu ti', fo: 'rev', qt: 'mg', px: 3, ou: 2,
 oui: ['Très rapide, filet lisse et plus résistant', 'Pas de copeaux'], non: ['Il faut un métal ductile et le bon diamètre de tige au départ'],
 be: ['Le diamètre avant roulage est plus petit que le diamètre nominal : le filet monte.', 'Pour un arbre fileté spécial en petite quantité, le filetage au tour reste plus simple.'],
 cf: [['taraudage', 'Un taraud coupe le filet intérieur. Il existe aussi des tarauds qui refoulent la matière.'], ['tournage', 'Au tour, le filet est taillé et les fibres sont coupées.']], src: 'wk:Thread_rolling',
 dessin(t, s) {
  const k = U(t, .12, .88), a = k * 3, h = 7 * u(k, .05, .8), x = mix(96, 330, k), xm = mix(-200, 268 - 0, k) , y1 = 82, y2 = 210, prof = (q, s2) => { let d = ''; for (let i = 0; i <= 26; i++) d += `L${n(q + i * 5)} ${n(s2 * (i % 2 ? h : 0))}`; return d; };
  const strie = (yy, x0, w) => clip(rd(x0, yy, w, 22), Array.from({ length: Math.ceil(w / 9) + 4 }, (_, i) => L(`M${n(x0 + i * 9 - 10)} ${yy}l8 22`, 'od', 2.4)).join(''));
  const vf = (cx, cy) => { let d = `M${cx - 24} ${cy - 66}`, N = 13; let g = `M${n(cx - 20)} ${cy - 40}`, dr = ''; for (let i = 0; i <= N * 2; i++) { const yy = cy - 40 + i * 4.6, o = i % 2 ? h : -h * .5; g += `L${n(cx - 20 - o)} ${n(yy)}`; } for (let i = N * 2; i >= 0; i--) { const yy = cy - 40 + i * 4.6, o = i % 2 ? h : -h * .5; g += `L${n(cx + 20 + o)} ${n(yy - 2.3)}`; } return D(`M${cx - 42} ${cy - 66}H${cx + 42}V${cy - 40}H${cx - 42}Z`, 'ph') + D(g + 'Z', 'ph') + (h > 1 ? Array.from({ length: N }, (_, i) => L(`M${n(cx - 20 - h)} ${n(cy - 35 + i * 9.2)}L${n(cx + 20 + h)} ${n(cy - 37.5 + i * 9.2)}`, C.n, 1.2, 'opacity=".6"')).join('') : ''); };
  return R(20, y2, 330, 34, 'o', 2) + strie(y2, 20, 330) + R(20, y2 + 34, 330, 18, 'b') + G(`translate(${n(x - 300 + 88)} 0)`, R(0, y1 - 12, 330, 34, 'o', 2), strie(y1, 0, 330), R(0, y1 - 30, 330, 18, 'b')) + O(x * .72 + 24, (y1 + y2 + 22) / 2, (y2 - y1 - 22) / 2, 'p') + G(`translate(${n(x * .72 + 24)} ${(y1 + y2 + 22) / 2}) rotate(${n(k * 620)})`, L('M-26 0H26M0 -26V26', 'pd', 4), O(0, 0, 32, 'none', `stroke="${C.pd}" stroke-width="2" stroke-dasharray="6 5" fill="none"`))
   + W(x * .72 + 24, 157, 30, 200, 320) + V(120, 34, 200, 34) + R(366, 34, 104, 226, 'f', 8, 'stroke="#fff" stroke-width="2"') + vf(418, 130) + T(418, 282, 'vue de face') + T(66, 34, 'mobile') + T(180, 282, 'peigne fixe', 180, y2 + 26);
 } });

P({ id: 'martelage', n: 'Martelage rotatif', a: 'rotary swaging',
 q: 'Quatre petits marteaux frappent un tube tout autour, des milliers de fois : le bout se rétreint.',
 d: 7, v: .55,
 s: [[0, 'On présente le tube ou la barre entre quatre matrices.'], [.12, 'Les matrices s’ouvrent et se ferment très vite, en tournant autour de la pièce.'], [.45, 'Le diamètre diminue à mesure qu’on pousse. La matière part en longueur.'], [.9, 'Le bout est conique ou rétreint, lisse et durci, sans copeau.']],
 ex: 'Manches, tubes de direction, cannes, embouts de câbles, aiguilles',
 m: 'ac ix al cu ti', fo: 'rev', qt: 'mg', px: 3, ou: 1,
 oui: ['Allège un arbre en le gardant solide', 'Bel état de surface'], non: ['Formes rondes autour d’un axe', 'Bruyant'],
 be: ['Pour réduire un bout de tube, donne le diamètre, la longueur et l’angle du cône.'],
 cf: [['clinchage', 'Le sertissage serre une bague sur un câble, avec un geste voisin.']], src: 'wk:Rotary_swaging',
 dessin(t, s) {
  const k = U(t, .12, .9), fr = t > .1 && t < .92 ? Math.abs(Math.sin(s * 22)) : 0, r1 = 34, r2 = 20, x0 = 246, bout = mix(236, 400, k), y = 152, d = fr * 9; const c = Math.min(bout, x0 + 50), rr = x => x < x0 ? r1 : x > x0 + 44 ? r2 : mix(r1, r2, (x - x0) / 44);
  const up = `M10 ${y - r1}H${n(Math.min(bout, x0))}` + (bout > x0 ? `L${n(c)} ${n(y - rr(c))}H${n(bout)}V${n(y + rr(bout))}H${n(c)}L${x0} ${y + r1}` : `V${y + r1}`) + `H10Z`;
  return R(0, 0, 0, 0) + D(up, 'pv') + (bout > x0 ? L(`M${x0} ${y - r1}V${y + r1}`, C.n, 1, 'opacity=".4"') : '') + Z(10, y - r1, Math.min(bout, x0) - 10, r1 * 2, s * .4, 5) + [-1, 1].map(q => G(`translate(0 ${n(q * d)})`, DC(`M${x0 - 6} ${y + q * (r1 + 4)}L${x0 + 44} ${y + q * r2}H${x0 + 82}V${y + q * 74}H${x0 - 6}Z`, 'o'))).join('') + [-1, 1].map(q => R(x0 - 14, q < 0 ? y - 122 : y + 88, 104, 34, 'b', 3)).join('')
   + (fr > .5 ? [-1, 1].map(q => L(`M${x0 + 96} ${y + q * 36}l10 ${q * 4}M${x0 + 94} ${y + q * 46}l9 ${q * 8}`, 'm', 2.4)).join('') : '') + V(40, 92, 96, 92) + G(`translate(420 78) rotate(${n(s * 30)})`, [0, 90, 180, 270].map(q => G(`rotate(${q}) translate(0 ${n(-d * .5)})`, D('M-15 -22Q0 -13 15 -22L20 -46H-20Z', 'o'))).join(''), O(0, 0, 17, 'p')) + `<circle cx="420" cy="78" r="54" fill="none" stroke="#fff" stroke-width="2"/>`
   + T(420, 154, 'vue en bout') + T(74, 60, 'tube') + T(300, 26, 'marteaux', 300, y - 84) + (bout > 340 ? T(410, 220, 'bout rétreint', Math.min(390, bout - 10), y + 16) : '');
 } });
}
