/* f-tolerie.js — plier, cintrer ou étirer une tôle ou un tube. L’épaisseur change peu, la forme change beaucoup. */
{ const { C, n, R, O, E, D, L, G, NT, op, Hx, DC, RC, rd, U, u, mix, cyc, va, rnd, PI, pol, V, W, T, Z, Zv, H, X, Q, cop, dents, fla, onde, te, froid, vis, boulon, sol, clip, louche } = window.K;
const P = o => window.PROCEDES.push(Object.assign({ f: 'tolerie' }, o));
/* une tôle vue par la tranche */
const tole = (d, w = 7, f = 'p') => L(d, C.n, w + 2.6, 'stroke-linecap="butt"') + L(d, f, w, 'stroke-linecap="butt"');

P({ id: 'pliage', n: 'Pliage', a: 'press brake bending', k: 1,
 q: 'Un poinçon enfonce la tôle dans un vé : elle prend un angle, sans être coupée.',
 d: 10, v: .4,
 s: [[0, 'La tôle découpée à plat est posée contre une butée, qui donne la longueur de l’aile.'], [.14, 'Le poinçon descend. La tôle s’appuie sur les deux bords du vé et plie.'], [.44, 'On plie un peu trop fort : quand le poinçon remonte, la tôle se rouvre légèrement. C’est le retour élastique.'], [.6, 'On retourne la pièce et on fait le pli suivant.'], [.92, 'Dehors la matière s’est étirée, dedans elle s’est tassée. Au milieu, la fibre neutre a gardé sa longueur.']],
 ex: 'Équerres, capots, coffrets, supports, chemins de câbles',
 m: 'ac ix al cu', fo: 'tol', qt: 'upmg', px: 2, ou: 0,
 c: [['Épaisseur courante', '0,5 à 6 mm', 'hubT'], ['Rayon intérieur courant', '0,8, 1,5, 2,3 ou 3 mm', 'plT'], ['Facteur K (position de la fibre neutre)', '0,33 à 0,5 de l’épaisseur', 'hubT']],
 oui: ['Aucun outillage spécial : les mêmes poinçons servent à tout', 'Pièces légères et raides, dès l’unité'], non: ['Chaque pli demande une manipulation', 'Un trou trop près du pli s’ovalise'],
 be: ['Garde le même rayon de pli partout, proche de l’épaisseur de la tôle.', 'Éloigne les trous du pli : au moins deux à trois épaisseurs plus le rayon.', 'Fais une petite entaille au bout d’un pli qui s’arrête en pleine tôle.', 'Donne une aile assez longue pour s’appuyer sur le vé, et vérifie que la pièce passe entre les outils.', 'Laisse le logiciel de CAO calculer la longueur à plat, avec le bon facteur K.'],
 cf: [['roulage', 'Le roulage fait un arrondi continu, pas un angle.'], ['profilage', 'Pour des kilomètres du même profil, des galets plient en continu.'], ['emboutissage', 'L’emboutissage étire la tôle en creux dans un outil spécial.']], src: 'hubT plT wk:Bending_(metalworking)',
 dessin(t, s) {
  const p2 = t > .58, k = p2 ? u(t, .68, .84) : u(t, .16, .44), re = p2 ? u(t, .85, .91) : u(t, .46, .56), ang = (k * 48 - re * 3) * PI / 180, w = 40, cx = 240, y0 = 196, dy = w * Math.tan(ang), Lg = p2 ? 118 : 118, Ld = p2 ? 84 : 200, y = y0 + dy - 4, a = Math.cos(ang), b = Math.sin(ang), pyy = re > 0 ? mix(y - 5, 90, re) : k > 0 ? y - 5 : mix(90, y0 - 9, p2 ? u(t, .64, .68) : u(t, .1, .16));
  const g = [cx - Lg * a, y - Lg * b], d = [cx + Ld * a, y - Ld * b], rab = 116; let tr;
  if (!p2) tr = `M${n(g[0])} ${n(g[1])}L${n(cx - 6 * a)} ${n(y - 6 * b)}Q${cx} ${n(y)} ${n(cx + 6 * a)} ${n(y - 6 * b)}L${n(d[0])} ${n(d[1])}`; else { const q = (90 * PI / 180), ux = -a, uy = -b, vx = Math.cos(Math.atan2(uy, ux) + q), vy = Math.sin(Math.atan2(uy, ux) + q); tr = `M${n(g[0] + vx * rab * .72)} ${n(g[1] + vy * rab * .72)}L${n(g[0] + vx * 7)} ${n(g[1] + vy * 7)}Q${n(g[0])} ${n(g[1])} ${n(g[0] - ux * 7)} ${n(g[1] - uy * 7)}L${n(cx - 6 * a)} ${n(y - 6 * b)}Q${cx} ${n(y)} ${n(cx + 6 * a)} ${n(y - 6 * b)}L${n(d[0])} ${n(d[1])}`; }
  const fin = t > .915;
  return sol() + (fin ? '' : DC(`M186 200H200L236 244H244L280 200H294V272H186Z`, 'o') + R(166, 258, 148, 14, 'b') + (k === 0 && !p2 ? R(100, 172, 18, 32, 'od', 2) + L('M100 188H30', 'od', 7) : '') + D(`M${cx - 26} ${n(pyy - 110)}H${cx + 26}V${n(pyy - 44)}L${cx + 3} ${n(pyy)}H${cx - 3}L${cx - 12} ${n(pyy - 44)}H${cx - 26}Z`, 'o') + R(cx - 44, pyy - 150, 88, 42, 'bh', 3))
   + (fin ? G('translate(-20 10)', tole('M120 66V190Q120 200 130 200H226Q236 200 236 190V104', 12), W(120, 200, 1, 0, 1)) + `<circle cx="378" cy="130" r="78" fill="${C.f}" stroke="#fff" stroke-width="2.4"/>` + clip('M302 130a76 76 0 1 0 152 0a76 76 0 1 0 -152 0Z', D('M318 20V120Q318 190 388 190H480V150H398Q358 150 358 110V20Z', 'p'), L('M318 20V120Q318 190 388 190H480', 'hr', 4), L('M358 20V110Q358 150 398 150H480', 'e', 4), L('M334 20V118Q334 174 390 174H480', 'm', 2.4, 'stroke-dasharray="8 6"')) + L('M216 210L306 160', 'm', 1.6, 'stroke-dasharray="5 5" opacity=".7"') : tole(tr))
   + (!fin && k > 0 && k < 1 ? V(330, 50, 330, 100) : re > 0 && re < 1 && !fin ? V(330, 100, 330, 50) : '')
   + (fin ? T(430, 238, 'étiré', 360, 180) + T(430, 34, 'tassé', 366, 122) + T(250, 60, 'fibre neutre', 334, 100) : (t < .58 ? T(100, 60, 'poinçon', 216, Math.max(24, pyy - 60)) : T(90, 40, 'second pli')) + T(370, 252, 'vé (matrice)', 288, 240) + (t < .16 ? T(58, 150, 'butée', 106, 176) + T(420, 174, 'tôle', 400, 191) : ''));
 } });

P({ id: 'roulage', n: 'Roulage (cintrage de tôle)', a: 'roll bending, roulage de viroles', k: 1,
 q: 'Trois rouleaux courbent la tôle peu à peu, jusqu’à refermer un cylindre.',
 d: 8, v: .6,
 s: [[0, 'La tôle passe entre un rouleau du haut et deux rouleaux du bas.'], [.12, 'Le rouleau du haut appuie. La tôle prend un rayon régulier en avançant.'], [.5, 'Plus on appuie, plus le rayon est petit.'], [.9, 'Le cylindre, appelé virole, se referme. Il reste à souder la fente.']],
 ex: 'Cuves, silos, tuyaux de cheminée, gaines, mâts d’éoliennes',
 m: 'ac ix al cu', fo: 'tol rev', qt: 'upm', px: 1, ou: 0,
 oui: ['Grands rayons dans toutes les épaisseurs', 'Aucun outillage spécial'], non: ['Les deux bouts restent un peu plats', 'Rayon limité par le rouleau du haut'],
 be: ['Cote le diamètre moyen ou intérieur, et prévois la soudure de fermeture.', 'Développé à plat = π × diamètre de la fibre neutre.'],
 cf: [['pliage', 'Le pliage donne un angle vif.'], ['cintrage', 'Le cintrage courbe des tubes et des barres.']], src: 'wk:Bending_(metalworking)',
 dessin(t, s) {
  const k = U(t, .1, .9), Rr = 74, per = 2 * PI * Rr, x0 = 236, yb = 196, cy = yb - Rr, rol = k * per * .985, plat = per * .985 - rol, ang = rol / Rr, fin = u(t, .92, .99); let d = `M${n(x0 - plat)} ${yb}H${x0}`; const N = Math.max(1, Math.ceil(ang / .12)); for (let i = 1; i <= N; i++) { const a = ang * i / N; d += `L${n(x0 + Rr * Math.sin(a))} ${n(cy + Rr * Math.cos(a))}`; }
  const a = s * 60;
  return sol() + R(120, 256, 240, 16, 'b', 3) + tole(d, 8) + (fin > 0 ? H(x0 - 3, yb, 14, fin) : '') + [[x0, yb - 4 - 30, 30, -1], [x0 - 52, yb + 4 + 24, 24, 1], [x0 + 46, yb + 12 + 20, 24, 1]].map(([x, y, r, q]) => O(x, y, r, 'o') + G(`translate(${n(x)} ${n(y)}) rotate(${n(-q * a * 30 / r)})`, L(`M${-r * .7} 0H${r * .7}M0 ${-r * .7}V${r * .7}`, 'od', 4), O(0, 0, r * .3, 'b'))).join('') + L(`M${x0} ${yb - 34}V26`, 'b', 10) + (t < .3 ? V(x0 + 40, 30, x0 + 40, 70) : '') + (k < .8 ? V(Math.max(20, x0 - plat + 10), 170, Math.max(70, x0 - plat + 60), 170) : '')
   + T(100, 60, 'rouleau qui appuie', x0 - 20, yb - 44) + (plat > 90 ? T(60, 236, 'tôle', Math.max(30, x0 - plat + 30), yb) : '') + T(400, 246, 'rouleaux d’appui', x0 + 60, yb + 34) + (fin > .4 ? T(400, 60, 'virole', x0 + 66, cy - 30) : '');
 } });

P({ id: 'emboutissage', n: 'Emboutissage', a: 'deep drawing, stamping', k: 1,
 q: 'Un poinçon pousse une tôle plate dans une matrice creuse : elle s’étire et devient une coque.',
 d: 9, v: .45,
 s: [[0, 'Un disque de tôle, le flan, est posé sur la matrice.'], [.12, 'Le serre-flan appuie juste assez pour éviter les plis, sans bloquer la tôle.'], [.24, 'Le poinçon descend. La tôle glisse dans la matrice et devient un godet.'], [.6, 'Pour une pièce profonde, on recommence avec des outils de plus en plus étroits.'], [.78, 'On éjecte, puis on découpe le bord.']],
 ex: 'Casseroles, éviers, portières, réservoirs, boîtes de conserve, capsules',
 m: 'ac ix al cu', fo: 'coq tol cre', qt: 'mg', px: 2, ou: 3,
 oui: ['Coque mince sans soudure, très rapide en série', 'La tôle durcit en s’étirant'], non: ['Outils très chers à mettre au point', 'Plis si on serre trop peu, déchirure si on serre trop'],
 be: ['Donne de grands rayons au fond et à l’entrée : plusieurs fois l’épaisseur.', 'Évite les godets plus profonds que larges : il faudrait plusieurs passes.', 'Choisis une nuance « pour emboutissage », très ductile.'],
 cf: [['repoussage', 'Pour quelques pièces rondes, le repoussage évite l’outil.'], ['hydroformage', 'L’eau sous pression peut remplacer le poinçon ou la matrice.'], ['thermoformage', 'Le même geste avec du plastique chaud.']], src: 'wk:Deep_drawing',
 dessin(t, s) {
  const sf = u(t, .1, .2) * (1 - u(t, .72, .8)), k = u(t, .24, .58), re = u(t, .72, .84), so = u(t, .84, .94), cu = u(t, .93, .99), xi = 60, y0 = 146, prof = k * 88, r = 14, lon = 168, dep = prof < 4 ? prof : prof, bord = Math.max(xi + r + 14, lon - dep * .92), yf = y0 + prof, rp = Math.min(r, prof / 2);
  const demi = q => `M${240} ${n(yf)}H${n(240 + q * (xi - rp))}Q${n(240 + q * xi)} ${n(yf)} ${n(240 + q * xi)} ${n(yf - rp)}V${n(y0 + rp)}Q${n(240 + q * xi)} ${y0} ${n(240 + q * (xi + rp))} ${y0}H${n(240 + q * bord)}`, dyp = -so * 96, cp = cu > 0 ? clip(`M0 ${n(y0 + dyp + 14)}H480V300H0Z`, tole(demi(1), 7), '') : '';
  return sol() + DC(`M76 151H${240 - xi - 5 - r}Q${240 - xi - 5} 151 ${240 - xi - 5} ${151 + r}V262H76Z`, 'o') + DC(`M404 151H${240 + xi + 5 + r}Q${240 + xi + 5} 151 ${240 + xi + 5} ${151 + r}V262H404Z`, 'o') + [-1, 1].map(q => R(q < 0 ? 76 : 240 + xi + 4, mix(70, 124, sf), 100, 17, 'b', 2)).join('')
   + G(`translate(0 ${n(dyp)})`, tole(demi(-1) + demi(1), 7)) + (cu > 0 ? op(cu, L(`M${240 - bord - 14} ${n(y0 + dyp + 12)}H${240 + bord + 14}`, 'm', 2, 'stroke-dasharray="8 6"')) : '') + G(`translate(0 ${n(re > 0 ? mix(yf - 4, 40, re) : k > 0 ? yf - 4 : mix(40, y0 - 4, u(t, .16, .24)))})`, D(`M${240 - xi + 5} -200H${240 + xi - 5}V-13Q${240 + xi - 5} 0 ${240 + xi - 18} 0H${240 - xi + 18}Q${240 - xi + 5} 0 ${240 - xi + 5} -13Z`, 'oh'))
   + (t > .16 && t < .58 ? V(340, 40, 340, 90) : re > 0 && re < 1 ? V(340, 90, 340, 40) : '') + (k > .05 && k < 1 ? V(240 + bord + 20, 136, 240 + bord - 16, 136, 'm', 2.8) + V(240 - bord - 20, 136, 240 - bord + 16, 136, 'm', 2.8) : '')
   + (t > .2 && t < .8 ? T(110, 40, 'poinçon', 192, 60) : '') + (t < .8 ? T(52, 90, 'serre-flan', 96, mix(76, 130, sf)) : '') + T(424, 240, 'matrice', 380, 220) + (t < .24 ? T(424, 120, 'flan', 396, 146) : so > .4 ? T(424, 90, 'bord à couper', 240 + bord, y0 + dyp) : '');
 } });

P({ id: 'profilage', n: 'Profilage à galets', a: 'roll forming',
 q: 'Une bande de tôle traverse une série de galets, qui la plient chacun un peu plus : le profil sort en continu.',
 d: 8, v: .55,
 s: [[0, 'La bande se déroule d’une bobine et entre à plat.'], [.15, 'Chaque paire de galets plie de quelques degrés de plus.'], [.6, 'Après la dernière paire, la section est complète.'], [.85, 'Une cisaille coupe à longueur, sans arrêt.']],
 ex: 'Rails de cloisons, bardage, glissières de sécurité, lames de volets, pannes de toiture',
 m: 'ac ix al', fo: 'pro tol', qt: 'g', px: 2, ou: 3,
 c: [['Épaisseur', '0,1 à 3,2 mm le plus souvent', 'wk:Roll_forming'], ['Précision', '±0,38 mm en largeur', 'wk:Roll_forming']],
 oui: ['Cadence très élevée, grandes longueurs', 'Profils fermés possibles, soudés dans la foulée'], non: ['Un jeu de galets par profil', 'Section constante'],
 be: ['Commence par le catalogue : rails et profils galvanisés y sont en standard.'],
 cf: [['pliage', 'Pour des longueurs de quelques mètres, la presse plieuse suffit.'], ['filage', 'Pour l’aluminium épais avec des chambres, le filage.']], src: 'wk:Roll_forming nptelR',
 dessin(t, s) {
  const N = 5, z = U(t, .1, .86) * N, i = Math.min(N - 1, Math.floor(z)), ang = [0, 22, 45, 68, 90], q = u(z - i, 0, .45), av = (i ? ang[i - 1] : 0), A = mix(av, ang[i], t < .1 ? 0 : i === 0 ? 0 : q) * PI / 180, w = 52, h = 46, cx = 170, y0 = 112;
  const S = a => { const x1 = w + h * Math.cos(a), y1 = -h * Math.sin(a), b = Math.min(PI, a * 2), x2 = x1 + 16 * Math.cos(b), y2 = y1 - 16 * Math.sin(b); return `M${n(cx - x2)} ${n(y0 + y2)}L${n(cx - x1)} ${n(y0 + y1)}L${cx - w} ${y0}H${cx + w}L${n(cx + x1)} ${n(y0 + y1)}L${n(cx + x2)} ${n(y0 + y2)}`; };
  const a2 = ang[i] * PI / 180, bx = w + 60 * Math.cos(a2), by = -60 * Math.sin(a2), po = [150, 212, 274, 336, 398], yb = 236, tete = mix(96, 480, U(t, .02, .2));
  return sol(288) + DC(`M${cx - 122} ${y0 + 50}V${n(y0 + 4 + (a2 < 1.4 ? by * (122 - w) / Math.max(1, bx - w) * (122 - w > bx - w ? (bx - w) / (122 - w) : 1) : by * .5))}H${n(cx - (a2 < 1.4 ? bx : w + 7))}L${cx - w - 2} ${y0 + 5}H${cx + w + 2}L${n(cx + (a2 < 1.4 ? bx : w + 7))} ${n(y0 + 4 + (a2 < 1.4 ? by : by * .5))}H${cx + 122}V${y0 + 50}Z`, 'o') + DC(`M${cx - w + 4} ${y0 - 5}H${cx + w - 4}V${y0 - 66}H${cx - w + 4}Z`, 'o') + R(cx - 160, y0 + 24, 38, 14, 'ov') + R(cx + 122, y0 + 24, 38, 14, 'ov') + R(cx - 160, y0 - 46, 160 - w + 4, 14, 'ov') + R(cx + w - 4, y0 - 46, 160 - w + 4, 14, 'ov') + tole(S(A), 7)
   + O(66, yb - 24, 27 - U(t, 0, 1) * 5, 'p') + O(66, yb - 24, 17, 'p') + O(66, yb - 24, 8, 'od') + L(`M66 ${yb}H${n(tete)}`, C.n, 7.6) + L(`M66 ${yb}H${n(tete)}`, 'p', 5) + po.map((x, j) => [-1, 1].map(k => O(x, yb + k * 20, 16, j === i && t > .1 ? 'ol' : 'o') + G(`translate(${x} ${yb + k * 20}) rotate(${n(-k * s * 90)})`, L('M-10 0H10', 'od', 2.6))).join('') + (j === i && t > .1 ? `<rect x="${x - 23}" y="${yb - 42}" width="46" height="84" rx="8" fill="none" stroke="#fff" stroke-width="2.4"/>` : '')).join('')
   + (t > .86 ? D(`M446 ${n(yb - 44 + va(s, .5) * 34)}h14v22l-14 -6Z`, 'ol') : D(`M446 ${yb - 44}h14v22l-14 -6Z`, 'ol')) + V(92, yb - 40, 128, yb - 40) + T(384, 60, 'galet du haut', cx + w - 10, y0 - 54) + T(392, 156, 'galet du bas', cx + 116, y0 + 40) + T(384, 108, `pli à ${ang[i]}°`) + T(66, 288, 'bobine') + T(453, 184, 'cisaille') + T(274, 294, 'les galets se suivent');
 } });

P({ id: 'repoussage', n: 'Repoussage', a: 'metal spinning, fluotournage',
 q: 'Un disque de tôle tourne sur un tour, et une molette le rabat peu à peu sur un mandrin.',
 d: 9, v: .5,
 s: [[0, 'Le disque est pincé contre un mandrin qui a la forme intérieure de la pièce. Tout tourne.'], [.1, 'La molette appuie et va-et-vient. La tôle se couche sur le mandrin, passe après passe.'], [.5, 'En fluotournage, la molette écrase aussi la tôle : la paroi devient plus mince que le disque de départ.'], [.92, 'La pièce est ronde, sans soudure, avec un seul outil simple.']],
 ex: 'Abat-jour, casseroles, cuves, réflecteurs, cônes de fusées, jantes',
 m: 'ac ix al cu ti', fo: 'rev coq', qt: 'upm', px: 2, ou: 1,
 oui: ['Mandrin peu cher : parfait pour les petites séries rondes', 'Très grands diamètres possibles'], non: ['Seulement des formes de révolution', 'Lent, demande du savoir-faire'],
 be: ['Dessine une forme qui s’évase vers l’ouverture, pour pouvoir sortir du mandrin.'],
 cf: [['emboutissage', 'L’emboutissage va plus vite, mais l’outillage est bien plus cher.'], ['tournage', 'Au tournage, on enlève des copeaux ; ici, aucun.']], src: 'wk:Metal_spinning wk:Flow_forming',
 dessin(t, s) {
  const k = U(t, .1, .9), y = 150, xm = 300, rf = 40, prof = q => [xm - q * 128, rf + 52 * Math.pow(q, 1.4)], N = 26, a = s * 3, lon = 150; const pts = q => { const sg = [[xm + 3, 0], [xm + 3, rf]]; let reste = lon, p = [xm + 3, rf]; for (let i = 1; i <= N; i++) { const z = i / N; if (z > k) break; const [x, r] = prof(z), d = Math.hypot(x - p[0], r + 4 - p[1]); reste -= d; p = [x, r + 5]; sg.push(p); } const ang = mix(90, 134, Math.min(1, k * 1.2)) * PI / 180, L2 = Math.max(0, reste * (1 - Math.max(0, k - .9) * 6)); sg.push([p[0] + Math.cos(ang) * L2, p[1] + Math.sin(ang) * L2]); return sg.map(([x, r], i) => (i ? 'L' : 'M') + n(x) + ' ' + n(y + q * r)).join(''); };
  let man = `M${xm} ${y - rf}`; for (let i = 1; i <= 20; i++) { const [x, r] = prof(i / 20); man += `L${n(x)} ${n(y - r)}`; } for (let i = 20; i >= 1; i--) { const [x, r] = prof(i / 20); man += `L${n(x)} ${n(y + r)}`; } man += `L${xm} ${y + rf}Z`; const [mx, mr] = prof(k), on = t > .08 && t < .92;
  return sol() + R(0, 70, 80, 160, 'b', 4) + R(80, y - 34, 40, 68, 'bv') + R(120, y - 50, 52, 100, 'bv', 3) + D(man, 'ov') + Z(172, y - 86, 126, 172, a, 6) + tole(pts(1), 6) + tole(pts(-1), 6) + R(xm + 8, y - 36, 24, 72, 'ov', 3) + R(xm + 32, y - 14, 160, 28, 'ov')
   + (on ? G(`translate(${n(mx + 6)} ${n(y + mr + 8)}) rotate(32)`, E(12, 14, 13, 19, 'o'), E(12, 14, 4, 6, 'b'), R(12, 26, 14, 110, 'b', 3)) + V(mx + 70, 258, mx + 20, 258) : '') + W(xm + 100, y, 14, -110, 110, 'm', 40)
   + T(110, 34, 'mandrin', 220, y - 60) + (t < .16 ? T(420, 60, 'disque de tôle', xm + 4, Math.max(20, y - rf - 40)) : '') + (on ? T(420, 236, 'molette', mx + 30, y + mr + 34) : '');
 } });

P({ id: 'hydroformage', n: 'Hydroformage', a: 'hydroforming',
 q: 'De l’eau sous très forte pression gonfle un tube ou une tôle contre un moule.',
 d: 8, v: .52,
 s: [[0, 'On place un tube droit dans un moule en deux moitiés.'], [.18, 'Deux pistons bouchent les bouts et on remplit d’eau.'], [.34, 'La pression monte : le métal se plaque contre le moule, pendant que les pistons poussent de la matière.'], [.76, 'On vide et on ouvre : une pièce creuse à section variable, sans soudure.']],
 ex: 'Berceaux de moteurs, cadres de vélos, collecteurs, robinetterie, raccords en T',
 m: 'ac ix al cu', fo: 'cre coq', qt: 'mg', px: 2, ou: 3,
 c: [['Pression', 'Jusqu’à 100 MPa', 'wk:Hydroforming'], ['Précision', 'Environ ±0,76 mm', 'wk:Hydroforming']],
 oui: ['Remplace plusieurs pièces embouties et soudées', 'Parois régulières, surface sans marque'], non: ['Cycle plus lent que l’emboutissage', 'Presse très puissante'],
 be: ['Arrondis tout : la pression n’entre pas dans un angle vif.'],
 cf: [['extrusion-soufflage', 'Le même principe avec de l’air et du plastique mou.'], ['emboutissage', 'Avec un poinçon en acier.']], src: 'wk:Hydroforming',
 dessin(t, s) {
  const fe = u(t, .04, .16) * (1 - u(t, .8, .92)), pi = u(t, .18, .28) * (1 - u(t, .76, .82)), k = u(t, .36, .7), y = 146, B = x => { const q = (x - 130) / 220; return q < 0 || q > 1 ? 26 : 26 + 40 * Math.pow(Math.sin(q * PI), .8) * (q < .5 ? 1 : .62 + .38 * Math.cos((q - .5) * 2 * PI) * .5 + .19); }, r = x => mix(26, B(x), k); let h = '', b = '', mh = `M80 ${y - 28}`, mb = `M80 ${y + 28}`; const xa = 88 + pi * 0 + k * 8, xb = 392 - k * 8; for (let x = xa; x <= xb; x += 4) { h += (h ? 'L' : 'M') + n(x) + ' ' + n(y - r(x) + 3); b += (b ? 'L' : 'M') + n(x) + ' ' + n(y + r(x) - 3); } for (let x = 80; x <= 400; x += 4) { mh += `L${x} ${n(y - B(x) - 1)}`; mb += `L${x} ${n(y + B(x) + 1)}`; } const o = (1 - fe) * 46;
  const eau = pi > .5 && t < .8 ? D(h + b.split(/[ML]/).filter(Boolean).reverse().map(z => 'L' + z).join('') + 'Z', 'e', `stroke="none" opacity="${n(.35 + k * .4)}"`) : '';
  return sol() + G(`translate(0 ${n(-o)})`, DC(mh + `L400 ${y - 96}H80Z`, 'o')) + G(`translate(0 ${n(o * .6)})`, DC(mb + `L400 ${y + 96}H80Z`, 'o')) + eau + (pi > .5 && k < 1 && t < .72 ? [150, 200, 250, 300].map((x, i) => V(x, y - r(x) * .35, x, y - r(x) + 9, 'e', 2.8) + V(x, y + r(x) * .35, x, y + r(x) - 9, 'e', 2.8)).join('') : '')
   + tole(h, 5.4) + tole(b, 5.4) + [0, 1].map(q => { const x = q ? mix(440, 392 - k * 8, pi) : mix(-58, -10 + k * 8, pi); return R(x + (q ? 0 : 0), y - 23, 98, 46, 'ov', 2); }).join('') + (k > 0 && k < 1 ? V(24, 90, 66, 90) + V(456, 90, 414, 90) : '')
   + T(240, 32, 'moule', 240, 60 - o * .3) + T(50, 210, 'piston', 50, y + 22) + (pi > .5 && t < .8 ? T(240, y + 6, 'eau sous pression') : '') + (t < .18 ? T(240, y + 6, 'tube') : t > .86 ? T(240, y + 6, 'tube formé') : '');
 } });

P({ id: 'cintrage', n: 'Cintrage de tubes', a: 'tube bending', k: 1,
 q: 'Une mâchoire enroule le tube autour d’une forme ronde : il prend un coude, sans s’écraser.',
 d: 8, v: .55,
 s: [[0, 'Le tube est serré contre une forme à gorge, qui donne le rayon.'], [.12, 'La forme tourne et entraîne le tube. Un sabot le retient derrière.'], [.45, 'À l’intérieur du tube, un mandrin articulé empêche la paroi de s’aplatir.'], [.82, 'On desserre. Le tube se rouvre un peu : il fallait plier quelques degrés de plus.']],
 ex: 'Rampes, échappements, châssis, circuits hydrauliques, mobilier en tube',
 m: 'ac ix al cu ti', fo: 'pro', qt: 'upmg', px: 1, ou: 1,
 oui: ['Un seul tube remplace plusieurs morceaux soudés', 'Rapide sur machine à commande numérique'], non: ['La paroi s’amincit à l’extérieur du coude', 'Un outil par diamètre et par rayon'],
 be: ['Prends un rayon moyen d’au moins deux fois le diamètre du tube, et le même partout.', 'Garde une partie droite entre deux coudes, pour que la mâchoire puisse serrer.'],
 cf: [['roulage', 'Pour de très grands rayons, on passe le tube entre trois galets.'], ['pliage', 'Pour les tôles.']], src: 'wk:Tube_bending',
 dessin(t, s) {
  const k = u(t, .12, .78), re = u(t, .84, .92), a = (k * 124 - re * 6) * PI / 180, cx = 214, cy = 196, Rr = 92, w = 30, y0 = cy - Rr, Ld = 120; const e = [cx + Rr * Math.sin(a), cy - Rr * Math.cos(a)], tx = [Math.cos(a), Math.sin(a)], arcL = Rr * a, tail = Math.max(-60, -20 - 0) ; let d = `M-10 ${y0}H${cx}`; if (a > .01) d += `A${Rr} ${Rr} 0 ${a > PI ? 1 : 0} 1 ${n(e[0])} ${n(e[1])}`; d += `L${n(e[0] + tx[0] * Ld)} ${n(e[1] + tx[1] * Ld)}`;
  return O(cx, cy, Rr - 6, 'o') + `<circle cx="${cx}" cy="${cy}" r="${Rr - 20}" fill="none" stroke="${C.od}" stroke-width="2"/>` + G(`translate(${cx} ${cy}) rotate(${n(a * 180 / PI)})`, L('M0 0V-66', 'od', 5), O(0, 0, 18, 'b'), O(0, 0, 6, 'ol')) + L(d, C.n, w + 2.8, 'stroke-linecap="butt"') + L(d, 'p', w, 'stroke-linecap="butt"') + L(d, 'pl', 5, 'stroke-linecap="butt" transform="translate(0 -5)" opacity=".7"')
   + G(`translate(${n(e[0])} ${n(e[1])}) rotate(${n(a * 180 / PI)}) translate(0 ${n(-re * 16)})`, R(4, -40, 60, 24, 'b', 3), boulon(20, -28), boulon(48, -28)) + R(cx - 116, y0 - 39, 104, 22, 'od', 3) + (t > .12 && t < .84 ? [0, 1, 2].map(i => { const b = a - i * .24; return b > -.3 ? O(cx + Rr * Math.sin(Math.max(b, 0) * .2) - (i + 1) * 17 + 10, y0, 11, 'none', `stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="4 3"`) : ''; }).join('') + L(`M0 ${y0}H${cx - 52}`, 'm', 2, 'stroke-dasharray="6 5"') : '')
   + (k > 0 && k < 1 ? W(cx, cy, 40, -80, 20) : '') + T(cx, cy + 62, 'forme à gorge') + T(90, 40, 'sabot', cx - 70, y0 - 28) + T(66, 150, 'mandrin', 90, y0) + T(404, 60, 'mâchoire', e[0] + tx[0] * 30 + tx[1] * 28, e[1] + tx[1] * 30 - tx[0] * 28) + T(424, 276, k > .3 ? 'coude' : '');
 } });

P({ id: 'formage-incremental', n: 'Formage incrémental', a: 'incremental sheet forming',
 q: 'Une bille sur un robot descend en spirale sur la tôle et la creuse petit à petit, sans moule.',
 d: 9, v: .62,
 s: [[0, 'La tôle est tenue par son bord. L’outil est une simple bille.'], [.08, 'L’outil suit un contour, descend un peu, et recommence.'], [.5, 'La tôle s’étire localement. La forme vient directement du fichier 3D.'], [.92, 'Une pièce unique, sans avoir payé d’outil.']],
 ex: 'Prototypes de carrosserie, pièces de rechange anciennes, casques, implants',
 m: 'ac ix al ti', fo: 'coq', qt: 'u', px: 1, ou: 0,
 c: [['Diamètre de l’outil', '5 à 20 mm', 'wk:Incremental_sheet_forming']],
 oui: ['Aucun outillage', 'Tôle plus étirable qu’en emboutissage'], non: ['Très lent', 'Retour élastique : cote moyenne', 'Parois trop raides impossibles'],
 be: ['Garde des parois inclinées : une paroi verticale se déchire.'],
 cf: [['emboutissage', 'Pour la série.'], ['repoussage', 'Pour une forme ronde sur un tour.']], src: 'wk:Incremental_sheet_forming',
 dessin(t, s) {
  const k = U(t, .06, .92), y0 = 118, p = k * 104, bas = x => y0 + p, r0 = 110, ri = r0 - p * .78, a = s * 4.2, cx = 240, ox = cx + ri * Math.cos(a), dev = Math.sin(a); const pr = `M70 ${y0}H${cx - r0}L${n(cx - ri)} ${n(y0 + p)}H${n(cx + ri)}L${cx + r0} ${y0}H410`;
  const an = Array.from({ length: Math.floor(p / 8) }, (_, i) => { const z = i * 8, r = r0 - z * .78; return `<ellipse cx="${cx}" cy="${n(y0 + z)}" rx="${n(r)}" ry="${n(r * .24)}" fill="none" stroke="${C.pl}" stroke-width="1.2" opacity=".55"/>`; }).join('');
  const outil = D(`M${n(ox - 8)} ${n(y0 + p + dev * ri * .24 - 8)}V-20H${n(ox + 8)}V${n(y0 + p + dev * ri * .24 - 8)}A8 8 0 0 1 ${n(ox - 8)} ${n(y0 + p + dev * ri * .24 - 8)}Z`, 'oh') + R(ox - 20, -6, 40, 30, 'bh', 3);
  return sol() + R(60, y0 + 6, 46, 166 - 12, 'b', 2) + R(374, y0 + 6, 46, 166 - 12, 'b', 2) + E(cx, y0, 172, 42, 'p') + E(cx, y0, r0, r0 * .24, 'pd') + (p > 0 ? D(`M${cx - r0} ${y0}L${n(cx - ri)} ${n(y0 + p)}A${n(ri)} ${n(ri * .24)} 0 0 0 ${n(cx + ri)} ${n(y0 + p)}L${cx + r0} ${y0}A${r0} ${n(r0 * .24)} 0 0 1 ${cx - r0} ${y0}Z`, 'pd', `stroke="${C.n}" stroke-width="1.2"`) : '') + an + E(cx, y0 + p, ri, ri * .24, 'p') + outil + `<ellipse cx="${cx}" cy="${n(y0 + p)}" rx="${n(ri)}" ry="${n(ri * .24)}" fill="none" stroke="${C.hl}" stroke-width="2.4" stroke-dasharray="8 6"/>` + [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([q, w]) => R(cx + q * 146 - 16, y0 + w * 20 - 6, 32, 11, 'o', 2)).join('')
   + T(400, 50, 'outil à bille', ox + 8, 60) + T(60, 60, 'tôle', 100, y0) + T(240, 290, 'spirale qui descend') ;
 } });

P({ id: 'superplastique', n: 'Formage superplastique', a: 'superplastic forming',
 q: 'Certains alliages, très chauds, s’étirent comme du chewing-gum : un gaz les gonfle doucement dans un moule.',
 d: 8, v: .55,
 s: [[0, 'Une tôle de titane ou d’aluminium à grains très fins est serrée dans un moule chauffé.'], [.18, 'Un gaz pousse très lentement. La tôle s’allonge de plusieurs fois sa longueur sans casser.'], [.6, 'Elle touche le moule partout, même dans les détails.'], [.88, 'On obtient en une pièce ce qui en demandait plusieurs.']],
 ex: 'Capots de réacteurs, cloisons d’avion, bagages rigides, façades',
 m: 'ti al', fo: 'coq', qt: 'upm', px: 2, ou: 2,
 oui: ['Formes très profondes en une fois, sans retour élastique'], non: ['Lent, et peu d’alliages', 'Paroi plus mince au fond'],
 be: ['Réservé à l’aéronautique : pense d’abord à l’emboutissage ou au formage incrémental.'],
 cf: [['thermoformage', 'Le même geste avec du plastique, et le vide au lieu du gaz.']], src: 'wk:Superplastic_forming',
 dessin(t, s) {
  const k = u(t, .18, .84), y0 = 112, F = x => { const a = Math.abs(x - 240); return a > 118 ? 0 : a > 100 ? mix(0, 106, (118 - a) / 18) : a > 44 ? 106 : a > 32 ? mix(70, 106, (a - 32) / 12) : 70; }, S = x => { const a = Math.min(1, Math.abs(x - 240) / 118); return 150 * (1 - a * a) * k; }; let d = '', m = 'M90 112'; for (let x = 90; x <= 390; x += 3) { d += (d ? 'L' : 'M') + x + ' ' + n(y0 + Math.min(F(x) * (k > .97 ? 1 : 1), S(x) * 1.1, 200) - 3); m += `L${x} ${n(y0 + F(x))}`; }
  return sol() + DC(m + 'V250H90Z', 'o') + D(rd(90, 60, 300, 48), 'o') + Hx(rd(90, 60, 300, 48)) + D(`M122 ${y0 - 5}Q122 78 146 78H334Q358 78 358 ${y0 - 5}Z`, 'f') + R(232, 20, 16, 60, 'ed') + [110, 150, 190, 230, 270, 310, 350].map(x => O(x, 240, 5.4, 'h')).join('') + tole(d, 5, te('h', 'p', U(t, .88, .97)))
   + (k > 0 && t < .88 ? [170, 205, 240, 275, 310].map((x, i) => V(x, 90 + va(s + i * .1, 1.4) * 4, x, Math.max(106, y0 + Math.min(F(x), S(x)) - 14), 'e', 2.6)).join('') + V(240, 24, 240, 66, 'm', 3) : '')
   + T(300, 36, 'gaz', 250, 40) + T(430, 116, 'tôle', 384, y0) + T(52, 180, 'moule', 100, 180) + T(430, 246, 'chauffage', 356, 240);
 } });

P({ id: 'grande-vitesse', n: 'Formage par explosif ou par champ magnétique', a: 'explosive forming, magnétoformage',
 q: 'Une onde de choc plaque la tôle contre son moule en un instant, sans poinçon.',
 d: 7, v: .56,
 s: [[0, 'La tôle est posée sur un moule dont on a retiré l’air. Au-dessus : de l’eau et une petite charge.'], [.3, 'La charge explose. L’eau transmet l’onde de choc.'], [.42, 'La tôle est projetée dans le moule, presque sans retour élastique.'], [.75, 'Avec un aimant très puissant à la place de la charge, on forme ou on sertit des tubes en quelques dizaines de microsecondes.']],
 ex: 'Fonds de grandes cuves, pièces d’avion, sertissage de tubes, plaquage de deux métaux',
 m: 'ac ix al cu ti', fo: 'coq', qt: 'upm', px: 2, ou: 1,
 c: [['Magnétoformage', 'Des dizaines à des centaines de milliers d’ampères, pendant quelques dizaines de microsecondes', 'wk:Electromagnetic_forming']],
 oui: ['Très grandes pièces sans presse géante', 'Métaux difficiles à emboutir'], non: ['Site spécialisé et autorisations', 'Lent entre deux pièces'],
 be: ['À citer pour comprendre l’éventail des procédés : tu ne le prescriras presque jamais.'],
 cf: [['emboutissage', 'Avec un poinçon et une presse.']], src: 'wk:Explosive_forming wk:Electromagnetic_forming',
 dessin(t, s) {
  const b = U(t, .3, .44), k = u(t, .37, .5), fl = t > .3 && t < .52 ? 1 - U(t, .3, .52) : 0, y0 = 184, F = x => { const a = Math.abs(x - 240) / 104; return a > 1 ? 0 : 62 * Math.sqrt(1 - a * a) ** .7; }; let d = '', m = 'M96 184'; for (let x = 104; x <= 376; x += 4) { d += (d ? 'L' : 'M') + x + ' ' + n(y0 - 3 + F(x) * k); } for (let x = 96; x <= 384; x += 4) m += `L${x} ${n(y0 + F(x))}`;
  return sol(286) + D('M60 34V262H420V34H408V250H72V34Z', 'b') + D(`M72 58H408V250H72Z`, 'ed', 'stroke="none" opacity=".38"') + L('M72 58H408', 'e', 2.4) + DC(m + 'V250H96Z', 'o') + (t < .38 ? D(`M136 184H344Q330 246 240 246T136 184Z`, 'f', NT) : '') + L('M240 246V268H440', 'od', 6) + tole(d, 6) + [84, 366].map(x => R(x, y0 - 18, 30, 12, 'od', 2)).join('')
   + (t < .31 ? R(228, 96, 24, 22, 'hr', 3) + L('M240 96V20H300', 'h', 2.4) : '') + (fl > 0 ? H(240, 107, 30 + b * 60, fl) + [0, .22, .44].map(o => { const q = b - o; return q > 0 ? `<circle cx="240" cy="107" r="${n(q * 130)}" fill="none" stroke="#fff" stroke-width="3" opacity="${n((1 - q) * .9)}"/>` : ''; }).join('') : '') + (b > 0 && k < 1 ? [170, 240, 310].map(x => V(x, y0 - 46, x, y0 - 14, 'e', 3)).join('') : '')
   + (t < .31 ? T(320, 100, 'petite charge', 254, 106) : '') + T(120, 82, 'eau') + T(352, 232, 'moule') + T(428, 240, 'vide', 424, 266) + T(126, 160, 'tôle', 130, y0 - 3);
 } });
}
