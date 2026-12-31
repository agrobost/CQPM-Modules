/* f-thermique.js — changer la dureté ou la ténacité d'un métal en le chauffant, sans changer sa forme. */
{ const { C, n, R, O, E, D, L, G, NT, op, Hx, DC, RC, rd, U, u, mix, cyc, va, rnd, PI, pol, V, W, T, Z, Zv, H, X, Q, cop, dents, fla, onde, te, froid, vis, boulon, sol, clip, louche } = window.K;
const P = o => window.PROCEDES.push(Object.assign({ f: 'thermique' }, o));
/* La courbe de température, en bas du dessin : pts = [[t, h]…], h de 0 (froid) à 1 (très chaud). Un point suit l'instant t. */
const ht = (pts, t) => { for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const [a, b] = [pts[i - 1], pts[i]]; return mix(a[1], b[1], (t - a[0]) / (b[0] - a[0] || 1)); } return pts[pts.length - 1][1]; };
const courbe = (t, pts, noms = []) => { const x = a => 60 + a * 380, y = h => 284 - h * 62, h = ht(pts, t); return R(44, 206, 412, 88, '#131c1c', 8, 'stroke="#3b4a4a" stroke-width="1.2"') + L('M60 284H444', '#8fa0a0', 1.6) + L('M60 284V216', '#8fa0a0', 1.6) + L('M' + pts.map(p => n(x(p[0])) + ' ' + n(y(p[1]))).join('L'), '#6d5a4a', 3) + L('M' + pts.filter(p => p[0] <= t).concat([[t, h]]).map(p => n(x(p[0])) + ' ' + n(y(p[1]))).join('L'), 'h', 4) + O(x(t), y(h), 5.5, 'hl') + noms.map(([a, b, s]) => T(x(a), y(b), s)).join(''); };
const chaud = h => froid(1 - Math.max(0, Math.min(1, (h - .12) / .7)));
const four = (x, y, w, h, on, porte = 0) => R(x, y, w, h, 'b', 6) + R(x + 12, y + 12, w - 24, h - 24, on ? '#5a2413' : '#1a2222', 3) + (on ? [0, 1, 2, 3].map(i => R(x + 16, y + 22 + i * (h - 44) / 3 - 2, w - 32, 4, 'h', 2, 'stroke="none" opacity=".55"')).join('') : '') + (porte < 1 ? R(x + 12, y + 12 - porte * (h - 24), w - 24, 0, 'bd') : '');
const cuve = (x, y, w, h, niv, f, o = .55) => R(x, y, w, h, 'bd', 4) + R(x + 7, y + niv, w - 14, h - niv - 7, f, 2, NT) + R(x + 7, y, w - 14, niv, 'f', 0, NT) + D(`M${x} ${y}H${x + 7}V${y + h - 7}H${x + w - 7}V${y}H${x + w}V${y + h}H${x}Z`, 'b');
const roue = (x, y, r, f, z = 14) => D(dents(x, y, r, z, r * .2, 0, .5), f) + O(x, y, r * .3, 'f');
/* une dent de pignon coupée en deux, dans une loupe : c = épaisseur de la couche durcie */
const dent = (c, coul, f = 'p') => { const d = 'M300 250V196H338Q352 190 356 168L366 96Q370 84 382 84H410Q422 84 426 96L436 168Q440 190 454 196H500V250Z'; return clip(d, D(rd(290, 60, 220, 200), f, NT), Hx(rd(290, 60, 220, 200)), c > 0 ? `<path d="${d}" fill="none" stroke="${C[coul] || coul}" stroke-width="${n(c * 2)}"/>` : '') + `<path d="${d}" fill="none" stroke="${C.n}" stroke-width="1.6"/>`; };

P({ id: 'trempe-revenu', n: 'Trempe et revenu', a: 'quenching, tempering', k: 1,
 q: 'On chauffe l’acier au rouge et on le refroidit d’un coup : il devient très dur, mais cassant. On le réchauffe un peu pour le rendre tenace.',
 d: 11, v: .4,
 s: [[0, 'On chauffe la pièce au rouge, assez longtemps pour que le cœur soit chaud.'], [.3, 'On la plonge dans l’huile, l’eau ou un gaz sous pression. L’acier se fige dans une structure très dure, la martensite.'], [.52, 'Elle est dure comme une lime, et cassante comme du verre.'], [.6, 'Le revenu la réchauffe modérément : elle perd un peu de dureté et gagne beaucoup de ténacité.'], [.9, 'Selon la température du revenu, on obtient un ressort, un arbre ou un outil.']],
 ex: 'Arbres, ressorts, lames, forets, clés, vis haute résistance',
 m: 'ac', fo: 'mas rev pro', qt: 'upmg', px: 1, ou: 0,
 c: [['Chauffage avant trempe', '815 à 900 °C pour la plupart des aciers', 'wk:Quenching']],
 oui: ['Augmente beaucoup la résistance d’un même acier', 'S’applique à la pièce finie ou presque'], non: ['Il faut assez de carbone', 'Déforme un peu, et peut fissurer', 'Une grosse pièce trempe mal à cœur'],
 be: ['Sur le plan, écris la dureté voulue et sa plage, en HRC par exemple.', 'Prévois une surépaisseur : on rectifie après trempe les cotes serrées.', 'Évite les angles vifs et les gros écarts d’épaisseur : c’est là que ça fissure.'],
 cf: [['recuit', 'Le recuit fait l’inverse : il refroidit lentement pour adoucir.'], ['cementation', 'La cémentation durcit surtout la peau.'], ['rectification', 'Pour finir une pièce trempée.']],
 li: [['materiaux/index.html', 'Dureté, ténacité, nuances d’acier']], src: 'wk:Quenching tm',
 dessin(t, s) {
  const pts = [[0, 0], [.2, .9], [.3, .9], [.4, .08], [.58, .05], [.7, .5], [.84, .5], [1, .02]], h = ht(pts, t); const x1 = u(t, .27, .33), pl = u(t, .33, .38), so = u(t, .5, .56), x2 = u(t, .56, .62), sort = u(t, .86, .94);
  const x = mix(mix(84, 236, x1), 390, x2), y = 104 - Math.sin(x1 * PI) * 46 + (pl - so) * 34 - 0 - Math.sin(x2 * PI) * 60 - 0; const bain = t > .33 && t < .56;
  return R(0, 178, 480, 14, 'bd') + four(22, 42, 124, 136, t < .3) + four(330, 42, 124, 136, t > .6 && t < .88) + cuve(176, 82, 120, 96, 18, '#3c5560') + G(`translate(${n(x)} ${n(y)})`, L('M0 -140V-34', 'od', 4), h > .3 ? H(0, 0, 60, h) : '', roue(0, 0, 38, chaud(h))) + (bain ? R(183, 100, 106, 71, '#4fa3b8', 0, 'stroke="none" opacity=".4"') + (h > .1 ? Array.from({ length: 16 }, (_, i) => { const q = cyc(s * 1.8 + rnd(i), 1); return O(190 + rnd(i * 7) * 92, 166 - q * 66, 2 + rnd(i) * 4, 'e', 'stroke="none" opacity=".8"'); }).join('') + onde(236, 80, 46, s, 'e') : '') : '')
   + courbe(t, pts, [[.24, .52, 'chauffe'], [.47, .5, 'trempe'], [.77, .16, 'revenu']]) + T(84, 28, 'four') + (t < .3 || t > .62 ? T(236, 28, 'bain d’huile', 236, 96) : '') + T(392, 28, 'four moins chaud');
 } });

P({ id: 'recuit', n: 'Recuit', a: 'annealing',
 q: 'On chauffe puis on laisse refroidir très lentement : le métal redevient doux et se détend.',
 d: 9, v: .55,
 s: [[0, 'Après laminage ou pliage, les grains du métal sont écrasés : il est dur et tendu.'], [.18, 'On chauffe. De nouveaux grains naissent, bien ronds.'], [.5, 'On laisse refroidir très lentement, dans le four éteint.'], [.88, 'Le métal est redevenu doux. On peut reprendre l’emboutissage ou l’usinage.']],
 ex: 'Tôles entre deux emboutissages, fils tréfilés, ensembles soudés à détendre',
 m: 'ac ix fo al cu ti', fo: 'mas tol pro rev', qt: 'upmg', px: 1, ou: 0,
 c: [['Recuit entre deux déformations', 'De 260 à 760 °C selon l’alliage', 'wk:Annealing_(materials_science)']],
 oui: ['Rend la ductilité perdue', 'Détend une pièce soudée ou moulée avant usinage'], non: ['Baisse la résistance', 'Oxyde la surface sans atmosphère protégée'],
 be: ['Demande un recuit de détente sur un bâti mécano-soudé qu’on usine ensuite : sinon il bouge.'],
 cf: [['trempe-revenu', 'La trempe refroidit vite pour durcir.']], src: 'wk:Annealing_(materials_science)',
 dessin(t, s) {
  const pts = [[0, 0], [.2, .8], [.48, .8], [.95, .03], [1, 0]], h = ht(pts, t), k = u(t, .2, .46); const GR = [[-46, -40], [-14, -46], [22, -42], [50, -30], [-58, -10], [-26, -14], [6, -10], [38, -4], [-44, 20], [-10, 20], [22, 24], [54, 26], [-28, 48], [8, 50], [36, 50]];
  const cx = 372, cy = 104, hexa = (x, y, a, b) => 'M' + [0, 1, 2, 3, 4, 5].map(i => { const [px, py] = pol(0, 0, 1, i * 60 + 30); return n(x + px * a) + ' ' + n(y + py * b); }).join('L') + 'Z';
  return R(0, 178, 480, 14, 'bd') + four(26, 34, 230, 144, t > .02 && t < .5) + R(40, 158, 202, 8, 'od') + G('translate(141 120)', D('M-74 38V-10Q-74 -22 -62 -22H62Q74 -22 74 -10V38H60V-8H-60V38Z', chaud(h)), h > .3 ? H(0, 0, 90, h * .5) : '') + (t > .5 && t < .94 ? onde(141, 60, 34, s) : '')
   + `<circle cx="${cx}" cy="${cy}" r="84" fill="${C.pd}"/>` + clip(`M${cx - 82} ${cy}a82 82 0 1 0 164 0a82 82 0 1 0 -164 0Z`, k < 1 ? op(1 - k, Array.from({ length: 48 }, (_, i) => E(cx - 90 + (i % 6) * 38 + (Math.floor(i / 6) % 2) * 19, cy - 80 + Math.floor(i / 6) * 23, 21, 11, ['p', '#6db8f2', '#3f96d8', '#58aef0'][(i * 7 + Math.floor(i / 6)) % 4])).join('')) : '', k > 0 ? Array.from({ length: 30 }, (_, i) => { const r = Math.floor(i / 5), x = cx - 84 + (i % 5) * 44 + (r % 2) * 22, y = cy - 84 + r * 38; return D(hexa(x, y, 25.4 * Math.min(1, k * 1.05 + rnd(i) * .2 * k), 25.4 * Math.min(1, k * 1.05 + rnd(i) * .2 * k)), ['p', 'pl', '#6db8f2', '#8ccaf8'][(i * 3 + r) % 4]); }).join('') : '', h > .25 ? R(cx - 84, cy - 84, 168, 168, 'h', 0, `stroke="none" opacity="${n(h * .42)}"`) : '') + `<circle cx="${cx}" cy="${cy}" r="83" fill="none" stroke="#fff" stroke-width="2.6"/>`
   + courbe(t, pts, [[.33, .45, 'maintien'], [.76, .9, 'refroidissement lent']]) + T(120, 22, t > .5 ? 'four éteint' : 'four') + T(424, 28, k < .5 ? 'grains écrasés' : 'grains neufs', cx + 40, cy - 46);
 } });

P({ id: 'cementation', n: 'Cémentation', a: 'carbonitruration, case hardening', k: 1,
 q: 'On fait entrer du carbone dans la peau d’un acier doux, puis on trempe : surface dure, cœur tenace.',
 d: 10, v: .45,
 s: [[0, 'La pièce est en acier pauvre en carbone : la trempe seule ne la durcirait pas.'], [.14, 'Dans un four plein de gaz riche en carbone, le carbone entre dans la peau, très lentement.'], [.6, 'On trempe : seule la peau enrichie devient très dure.'], [.8, 'La dent résiste à l’usure dehors et aux chocs dedans.']],
 ex: 'Engrenages, axes, cames, pignons de boîtes de vitesses',
 m: 'ac', fo: 'rev mas pro', qt: 'pmg', px: 1, ou: 0,
 c: [['Température', '815 à 980 °C', 'tm'], ['Profondeur durcie, toutes pièces', '0,075 à 1,5 mm', 'tm'], ['Profondeur sur une dent', 'environ 0,15 × le module', 'gear'], ['Dureté de la peau', '50 à 63 HRC', 'tm']],
 oui: ['Dents très résistantes à l’usure et à la fatigue', 'Cœur qui encaisse les chocs'], non: ['Des heures de four', 'Déforme : on rectifie ensuite'],
 be: ['Sur un engrenage, la profondeur suit la taille de la dent : 0,75 mm pour un module 5, 1,5 mm pour un module 10. La peau vise 58 à 62 HRC.', 'Écris la profondeur et la dureté, et indique les surfaces à protéger, comme les filetages.', 'Laisse une surépaisseur de rectification plus petite que la couche durcie.'],
 cf: [['nitruration', 'Moins chaude, sans trempe : presque pas de déformation.'], ['induction', 'L’induction n’ajoute rien : il faut déjà un acier assez riche en carbone.']],
 li: [['engrenages/index.html#choix-module', 'Quand une dent doit être durcie'], ['materiaux/index.html#surface', 'Les traitements de surface comparés']], src: 'tm gear wk:Case-hardening',
 dessin: (t, s) => scDent(t, s, { pts: [[0, 0], [.14, .9], [.6, .9], [.68, .06], [1, 0]], noms: [[.36, .5, 'des heures dans le gaz'], [.76, .5, 'trempe']], at: 'a', nom: 'carbone', k: U(t, .16, .6) * 15, dur: u(t, .62, .7), tr: 1 }) });

P({ id: 'nitruration', n: 'Nitruration', a: 'nitriding',
 q: 'On fait entrer de l’azote dans la peau de l’acier : elle devient très dure, sans trempe et presque sans déformation.',
 d: 9, v: .5,
 s: [[0, 'La pièce est finie, déjà trempée et revenue.'], [.16, 'On la chauffe modérément dans de l’ammoniac. L’azote entre dans la peau.'], [.8, 'Elle refroidit doucement. Pas de trempe : ses cotes n’ont presque pas bougé.']],
 ex: 'Vilebrequins, moules, vis d’extrudeuses, glissières, pignons de précision',
 m: 'ac ix', fo: 'rev mas pro', qt: 'pmg', px: 3, ou: 0,
 c: [['Température', '480 à 590 °C en gaz', 'tm'], ['Profondeur durcie', '0,012 à 0,75 mm', 'tm'], ['Dureté de la peau', '50 à 70 HRC', 'tm']],
 oui: ['Presque pas de déformation : on le fait en dernier', 'Très bonne tenue à l’usure et à la fatigue'], non: ['Couche mince', 'Très long', 'Aciers choisis pour cela'],
 be: ['Idéal pour une pièce précise et finie : aucune rectification derrière, ou presque.'],
 cf: [['cementation', 'Couche plus épaisse, mais il faut tremper et rectifier.'], ['pvd', 'Un dépôt posé dessus, beaucoup plus mince.']], src: 'tm wk:Nitriding',
 dessin: (t, s) => scDent(t, s, { pts: [[0, 0], [.16, .52], [.8, .52], [.98, .02], [1, 0]], noms: [[.48, .16, 'moins chaud, très longtemps']], at: 'e', nom: 'azote', k: U(t, .18, .8) * 8, dur: U(t, .18, .8), tr: 0 }) });
function scDent(t, s, { pts, noms, at, nom, k, dur, tr }) {
  const h = ht(pts, t), on = h > .4 && k > 0 && k < 14.99 && t < (tr ? .6 : .8), cy = 104, trempe = tr && t > .6 && t < .72; const col = chaud(h);
  return R(0, 178, 480, 14, 'bd') + four(22, 34, 220, 144, h > .4) + Q(36, 48, 192, 112, on ? 40 : 0, at, 2.4, Math.floor(s * 6) + 1) + R(40, 158, 184, 6, 'od') + G(`translate(132 ${n(cy)})`, h > .3 ? H(0, 0, 84, h * .6) : '', roue(0, 0, 52, col, 16), `<path d="${dents(0, 0, 52, 16, 10.4, 0, .5)}" fill="none" stroke="${at === 'a' ? C.a : C.e}" stroke-width="${n(k * .28)}"/>`) + (trempe ? Array.from({ length: 24 }, (_, i) => { const q = cyc(s * 2 + rnd(i), 1); return L(`M${n(40 + rnd(i * 3) * 186)} ${n(44 + q * 108)}v12`, 'ed', 3); }).join('') : '')
   + `<circle cx="396" cy="110" r="86" fill="${C.f}"/>` + clip('M311 110a85 85 0 1 0 170 0a85 85 0 1 0 -170 0Z', `<g transform="translate(0 -20)">` + dent(k, te(at === 'a' ? 'a' : 'e', '#ffffff', dur * .35), chaud(h)) + (on ? Array.from({ length: 26 }, (_, i) => { const q = cyc(s * .5 + rnd(i), 1), a = i / 26, Y = 90 + a * 100, cote = i % 2 ? 1 : -1, bx = 396 + cote * (30 + Math.max(0, (Y - 96)) * .14); return i < 6 ? O(376 + i * 8, mix(40, 84 + k * 1.2, q), 3.2, at) : O(bx + cote * (40 - q * (40 + k)), Y, 3.2, at); }).join('') : '') + '</g>') + `<circle cx="396" cy="110" r="86" fill="none" stroke="#fff" stroke-width="2.6"/>` + L('M178 90L312 96', 'm', 1.6)
   + courbe(t, pts, noms) + T(290, 26, nom, 362, 62) + (dur > .5 ? T(284, 172, 'peau dure', 361, 124) : '') + (t > .3 ? T(396, 186, 'cœur tenace') : '') + T(132, 24, trempe ? 'trempe' : 'four plein de gaz'); }

P({ id: 'induction', n: 'Trempe par induction', a: 'trempe superficielle, trempe à la flamme',
 q: 'Une bobine de cuivre chauffe seulement la peau, en quelques secondes ; une douche la refroidit aussitôt.',
 d: 8, v: .5,
 s: [[0, 'L’arbre tourne dans une bobine, sans la toucher.'], [.12, 'Le courant alternatif de la bobine crée un courant dans la peau de l’arbre : elle rougit en quelques secondes.'], [.35, 'Juste derrière, une douche d’eau trempe la zone chaude.'], [.88, 'La peau est dure, le cœur n’a pas eu le temps de chauffer.']],
 ex: 'Arbres, tiges de vérins, galets, dents de grandes couronnes, rails',
 m: 'ac fo', fo: 'rev pro', qt: 'pmg', px: 2, ou: 1,
 c: [['Fréquence du courant', '1 à 400 kHz en général', 'wk:Induction_hardening'], ['Profondeur durcie', 'jusqu’à 8 mm', 'wk:Induction_hardening']],
 oui: ['Rapide, propre, facile à automatiser', 'Seulement là où il faut'], non: ['Il faut un acier assez riche en carbone', 'Une bobine par forme'],
 be: ['Repère sur le plan la zone à durcir, avec un trait mixte fort et sa longueur.', 'Arrête la zone durcie avant un épaulement ou une gorge.'],
 cf: [['cementation', 'La cémentation durcit toute la surface d’un acier doux.']],
 li: [['engrenages/index.html#choix-module', 'Quand une dent doit être durcie']], src: 'wk:Induction_hardening',
 dessin(t, s) {
  const k = U(t, .12, .88), y = 150, r = 40, x = mix(96, 384, k), on = t > .1 && t < .9, tours = s * 1.2;
  const tr = q => D(rd(70, y + q * r - (q > 0 ? 8 : 0), Math.max(0, x - 26 - 70), 8), 'pl', NT) + D(rd(Math.max(70, x - 26), y + q * r - (q > 0 ? 8 : 0), Math.max(0, Math.min(x + 14, 420) - Math.max(70, x - 26)), 8), 'h', NT);
  return R(20, y - 24, 440, 48, 'pv') + R(66, y - r, 350, r * 2, 'pv') + Z(66, y - r, 350, r * 2, tours, 4) + (on || t >= .9 ? clip(rd(66, y - r, 350, r * 2), R(66, y - r, x - 26 - 66, r * 2, '#cfeaff', 0, 'stroke="none" opacity=".45"') + (on ? R(x - 30, y - r, 46, r * 2, 'h', 0, 'stroke="none" opacity=".8"') : '')) : '') + (on ? H(x - 4, y, 74, .75) : '')
   + [0, 1, 2].map(i => { const a = x - 22 + i * 17; return `<path d="M${n(a)} ${y - r - 12}Q${n(a + 24)} ${y} ${n(a)} ${y + r + 12}" fill="none" stroke="${C.n}" stroke-width="12" stroke-linecap="round"/><path d="M${n(a)} ${y - r - 12}Q${n(a + 24)} ${y} ${n(a)} ${y + r + 12}" fill="none" stroke="#d98b4a" stroke-width="9" stroke-linecap="round"/>`; }).join('') + L(`M${n(x - 22)} ${y - r - 12}V40M${n(x + 12)} ${y - r - 12}V40`, '#d98b4a', 9) + R(x - 34, 18, 60, 26, 'bh', 3)
   + G(`translate(${n(x - 62)} 0)`, [-1, 1].map(q => R(-14, q < 0 ? y - r - 40 : y + r + 18, 28, 22, 'od', 3) + (on && t > .14 ? [-8, 0, 8].map((d, i) => L(`M${d} ${n(y + q * (r + 18 - cyc(s * 3 + i * .3, 1) * 12))}v${-q * 5}`, 'e', 3)).join('') : '')).join('')) + W(446, y, 11, -120, 110, 'm', 40) + V(x + 40, 74, x + 84, 74)
   + `<circle cx="60" cy="246" r="44" fill="${C.p}" stroke="#fff" stroke-width="2.4"/><circle cx="60" cy="246" r="38" fill="none" stroke="${te('p', '#dff1ff', u(t, .2, .8))}" stroke-width="12"/>` + Hx('M18 246a42 42 0 1 0 84 0a42 42 0 1 0 -84 0Z') + T(190, 250, 'peau dure', 98, 232) + T(190, 282, 'cœur tenace', 68, 256) + T(x > 240 ? 120 : 400, 34, 'bobine de cuivre', x + (x > 240 ? -24 : 14), 60) + (t > .12 ? T(x > 200 ? 330 : 380, 246, 'douche', x - 48, y + r + 28) : '');
 } });
}
