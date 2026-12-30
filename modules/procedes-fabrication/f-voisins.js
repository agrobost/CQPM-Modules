/* f-voisins.js — les métiers voisins de la mécanique : céramique, verre, bois, cartes électroniques, puces. */
{ const { C, n, R, O, E, D, L, G, NT, op, Hx, DC, RC, rd, U, u, mix, cyc, va, rnd, PI, pol, V, W, T, Z, Zv, H, X, Q, cop, dents, fla, onde, te, froid, vis, boulon, sol, clip, louche } = window.K;
const P = o => window.PROCEDES.push(Object.assign({ f: 'voisins' }, o));
const LOU = (x, y, r, ...k) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.f}"/>` + clip(`M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`, ...k) + `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="2.6"/>`;
const BO = '#d9b382', BF = '#a87c46';

P({ id: 'barbotine', n: 'Coulage en barbotine et cuisson des céramiques', a: 'slip casting, pressage, émaillage',
 q: 'On verse une boue d’argile dans un moule en plâtre qui boit l’eau : une paroi se forme, puis on la cuit.',
 d: 10, v: .5,
 s: [[0, 'Le moule est en plâtre sec, très absorbant.'], [.08, 'On le remplit de barbotine : de l’argile en poudre dans l’eau.'], [.26, 'Le plâtre boit l’eau. L’argile s’accumule contre lui en une paroi régulière.'], [.52, 'On retourne et on vide le surplus : la pièce est creuse.'], [.7, 'On démoule, on sèche, on cuit. La pièce rétrécit en cuisant.']],
 ex: 'Lavabos, théières, isolateurs électriques, creusets',
 m: 'ce', fo: 'coq rev', qt: 'upm', px: 1, ou: 1,
 oui: ['Formes creuses compliquées', 'Moule en plâtre bon marché'], non: ['Lent, moules à sécher', 'Retrait important, cotes peu précises'],
 be: ['Garde une paroi régulière et des arrondis partout.', 'Pour une céramique technique précise, on presse une poudre, on cuit, puis on rectifie au diamant.'],
 cf: [['frittage', 'La cuisson d’une céramique est un frittage.'], ['rotomoulage', 'Une peau plastique contre un moule chaud.']], src: 'wk:Slipcasting',
 dessin(t, s) {
  const rem = U(t, .08, .22), k = u(t, .24, .5) * 13, v = U(t, .54, .66), dem = u(t, .72, .8), cu = u(t, .84, .92), inc = u(t, .5, .54) * (1 - u(t, .67, .71)); const sh = 1 - cu * .1;
  const pr = o => `M${-34 + o} -92V-66Q${-34 + o} -50 ${-62 + o} -30Q${-84 + o} 10 ${-50 + o} ${56 - o}H${50 - o}Q${84 - o} 10 ${62 - o} -30Q${34 - o} -50 ${34 - o} -66V-92Z`, cx = 220, cy = 150;
  const moule = sg => D(sg < 0 ? 'M0 -92H-110V78H0Z' : 'M0 -92H110V78H0Z', '#d8d3c6'), niv = mix(56, -92, rem);
  return sol(270) + (cu > 0 ? op(cu, R(100, 34, 240, 220, '#5a2413', 8, 'stroke="#6b7883" stroke-width="7"')) : '') + G(`translate(${cx} ${cy}) rotate(${n(inc * 128)})`, op(1 - cu, G(`translate(${n(-dem * 150)} 0)`, moule(-1)), G(`translate(${n(dem * 150)} 0)`, moule(1))), dem < 1 ? op(1 - dem, D(pr(0), 'f', NT)) : '',
     k > 0 ? G(`scale(${n(sh)})`, `<path fill-rule="evenodd" d="${pr(0)}${pr(k).replace('-92V', '-93V').replace(/-92Z$/, '-93Z')}" fill="${cu > 0 ? froid(1 - u(t, .86, .92) * (1 - u(t, .95, 1))) : C.p}" stroke="${C.n}" stroke-width="1.4"/>`) : '', rem > 0 && v < 1 ? clip(pr(k), D(rd(-100, niv + (56 - niv) * v, 200, 200), '#8cc4ee', NT), Q(-80, niv + 6 + (60 - niv) * v, 160, 60, 24, 'pl', 2)) : '')
   + (rem > 0 && rem < 1 ? L(`M${cx} 0V${n(cy + Math.min(50, niv))}`, '#8cc4ee', 10) + louche(cx, 14, 0, 15, 0, 'p').slice(0, 0) : '') + (v > 0 && v < 1 ? L('M150 236Q140 250 138 292', '#8cc4ee', 12) : '') + (k > 0 && t < .5 ? Array.from({ length: 12 }, (_, i) => { const q = cyc(s * .7 + rnd(i), 1), g = i % 2 ? 1 : -1; return O(cx + g * mix(64, 104, q), 110 + i * 9, 3, 'e', `stroke="none" opacity="${n(1 - q * .6)}"`); }).join('') : '')
   + (dem < .6 && inc < .1 ? T(66, 60, 'plâtre', 120, 90) : '') + (rem > 0 && t < .24 ? T(330, 34, 'barbotine', cx + 6, 40) : '') + (k > 3 && t < .5 ? T(400, 130, 'l’eau s’en va', 316, 130) + T(400, 200, 'paroi', cx + 66, 180) : '') + (cu > .3 ? T(400, 60, 'four', 336, 70) + T(400, 180, 'elle rétrécit', cx + 60, 180) : '');
 } });

P({ id: 'verre-flotte', n: 'Verre plat flotté', a: 'float glass',
 q: 'Le verre fondu s’étale tout seul sur un bain d’étain liquide : il en sort parfaitement plat et lisse.',
 d: 8, v: .6,
 s: [[0, 'Du sable, de la soude et du verre recyclé fondent dans le four.'], [.2, 'Le verre coule sur un lac d’étain fondu. Plus léger, il flotte et s’étale.'], [.5, 'Il avance et refroidit peu à peu, sans rien toucher de dur.'], [.75, 'Il traverse un long tunnel qui le refroidit doucement, puis on le coupe.']],
 ex: 'Vitres, miroirs, pare-brise après cintrage, tables',
 m: 've', fo: 'tol', qt: 'g', px: 2, ou: 3,
 c: [['Four', 'Environ 1 500 °C', 'wk:Float_glass'], ['Sur l’étain', 'De 1 100 à 600 °C', 'wk:Float_glass']],
 oui: ['Deux faces parfaites, sans polissage'], non: ['Une usine qui ne s’arrête jamais'],
 be: ['Une vitre trempée ne se perce plus et ne se coupe plus : fais les trous avant la trempe.'],
 cf: [['calandrage', 'Des rouleaux donnent l’épaisseur du plastique, pas du verre plat.']], src: 'wk:Float_glass',
 dessin(t, s) {
  const y = 150, av = U(t, 0, .75), x = 96 + av * 420, off = s * 24, N = 40;
  return sol(284) + R(6, 84, 96, 110, 'b', 6) + R(18, 96, 84, 86, '#5a2413', 0, NT) + D(`M18 124H102V${y + 4}H112V${y - 8}L102 124`, 'h', NT) + D(rd(18, 124, 84, 58), 'h', NT) + H(60, 130, 60) + D('M20 40H76L58 84H38Z', 'b') + Q(30, 46, 38, 30, 26, 's', 3) + D('M104 146H112V194H290V146H298V204H104Z', 'b') + R(112, y + 8, 178, 36, '#aeb9c2', 0, NT) + L(`M112 ${y + 9}H290`, 'ol', 2) + D('M112 110H290V84H112Z', 'b') + [140, 180, 220, 260].map(q => R(q, 110, 6, 10, 'h', 0, 'stroke="none" opacity=".7"')).join('')
   + clip(rd(102, 100, Math.max(0, x - 102), 100), Array.from({ length: N }, (_, i) => { const a = 102 + i * 9.4, k = Math.min(1, i / 24); return R(a, i < 3 ? y - 12 + i * 2 : y - 5, 9.8, i < 3 ? 20 - i * 3 : 12, te('h', 'e', k), 0, NT); }).join('')) + R(306, 100, 96, 32, 'b', 4) + R(306, 172, 96, 32, 'b', 4) + [318, 342, 366, 390, 418, 444, 470].map(q => O(q, y + 15, 8, 'o') + L(`M${q} ${y + 15}l${n(Math.cos(off / 8) * 6)} ${n(Math.sin(off / 8) * 6)}`, C.n, 1.6)).join('')
   + (av > .84 ? G(`translate(428 ${n(y - 34 + (cyc(s, 1.6) < .2 ? 24 : 0))})`, D('M-4 0H4L0 10Z', 'ol'), R(-8, -30, 16, 30, 'od', 2)) : '') + T(60, 232, 'four', 60, 180) + T(196, 232, 'étain liquide', 200, y + 28) + T(354, 232, 'tunnel de refroidissement', 354, 190).replace('tunnel de refroidissement', 'refroidissement') + T(230, 60, 'verre qui flotte', 200, y) + (av > .84 ? T(430, 60, 'coupe', 428, 90) : '') + V(330, 262, 390, 262);
 } });

P({ id: 'verre-souffle', n: 'Soufflage du verre', a: 'soufflé-soufflé, pressé-soufflé',
 q: 'Une goutte de verre fondu est gonflée à l’air dans un moule : une bouteille en quelques secondes.',
 d: 8, v: .6,
 s: [[0, 'Une goutte de verre orange tombe dans un premier moule.'], [.16, 'On forme le goulot et une ébauche épaisse, avec un peu d’air.'], [.42, 'On retourne l’ébauche dans le moule final.'], [.56, 'L’air la gonfle contre la paroi. Le métal la refroidit.'], [.8, 'La bouteille sort, encore chaude, et passe au four pour se détendre.']],
 ex: 'Bouteilles, bocaux, flacons, ampoules',
 m: 've', fo: 'coq rev', qt: 'g', px: 1, ou: 3,
 c: [['Travail à la canne', 'Entre 870 et 1 040 °C', 'wk:Glass_blowing'], ['Recuit', 'Entre 371 et 482 °C', 'wk:Glass_blowing']],
 oui: ['Très rapide', 'Verre recyclable à l’infini'], non: ['Moules et machine chers', 'Épaisseur variable'],
 be: ['Des formes rondes et de grands rayons : un angle vif casse au choc.'],
 cf: [['extrusion-soufflage', 'La même idée pour un bidon en plastique.'], ['bi-etirage', 'La bouteille en plastique, étirée et soufflée.']], src: 'wk:Glass_blowing',
 dessin(t, s) {
  const to = u(t, .02, .12), eb = u(t, .16, .34), re = u(t, .42, .52), so = u(t, .56, .7), fr = U(t, .62, .95), ou = u(t, .76, .86); const c1 = 140, c2 = 330, y = 40;
  const col = te('h', '#7fc9b0', fr), bt = k => { const w = mix(22, 52, k), h1 = mix(100, 72, k); return `M-13 0V22Q-13 ${n(mix(36, 52, k))} ${n(-w)} ${n(h1)}V${n(mix(150, 196, k))}Q${n(-w)} ${n(mix(166, 206, k))} ${n(-w + 12)} ${n(mix(168, 206, k))}H${n(w - 12)}Q${n(w)} ${n(mix(166, 206, k))} ${n(w)} ${n(mix(150, 196, k))}V${n(h1)}Q13 ${n(mix(36, 52, k))} 13 22V0Z`; }, dd = k => { const w = mix(12, 46, k); return `M-6 0V24Q-6 ${n(mix(40, 56, k))} ${n(-w)} ${n(mix(100, 76, k))}V${n(mix(140, 190, k))}Q${n(-w)} ${n(mix(150, 198, k))} 0 ${n(mix(150, 198, k))}Q${n(w)} ${n(mix(150, 198, k))} ${n(w)} ${n(mix(140, 190, k))}V${n(mix(100, 76, k))}Q6 ${n(mix(40, 56, k))} 6 24V0Z`; };
  const m1 = q => D(`M0 0H${q * 13}V22Q${q * 13} 36 ${q * 22} 100V168H0V196H${q * 58}V-6H0Z`, 'o') + '', m2 = q => D(`M0 -8H${q * 13}V22Q${q * 13} 52 ${q * 52} 72V196Q${q * 52} 206 ${q * 40} 206H0V228H${q * 84}V-8Z`, 'o') + '';
  const dans2 = re >= 1, xb = mix(c1, c2, re);
  return sol(282) + G(`translate(${c1} 246) scale(1 -1)`, m1(-1), m1(1)) + (t < .42 ? (to < 1 ? E(c1, mix(-20, 200, to), 17, 26, 'h') : eb < 1 ? G(`translate(${c1} 246) scale(1 -1)`, clip(bt(0), D(rd(-60, -4, 120, mix(110, 180, eb)), 'h', NT), eb > .1 ? D(dd(0), 'f', `stroke="none" opacity="${n(eb)}"`) : '')) : G(`translate(${c1} 246) scale(1 -1)`, D(bt(0), 'h'), D(dd(0), 'f', NT))) : '')
   + G(`translate(${n(c2 - ou * 44)} ${y})`, m2(-1)) + G(`translate(${n(c2 + ou * 44)} ${y})`, m2(1)) + (t >= .42 ? (dans2 ? '' : '') + G(`translate(${n(xb)} ${n(mix(246, y, re) - Math.sin(re * PI) * 40)}) rotate(${n(180 * (1 - re) * 1)})`, re < 1 ? '' : D(bt(so), col, so > .9 && fr > .6 ? `stroke="${C.n}" stroke-width="1.4" opacity=".92"` : ''), re < 1 ? D(bt(0), 'h') : '', D(dd(so), 'f', 'stroke="none" opacity=".8"')) : '') + (fr < .8 && t > .5 ? H(c2, 150, 80, .5 * (1 - fr)) : t < .42 && t > .1 ? H(c1, 160, 60, .5) : '')
   + (t > .54 && t < .76 ? R(c2 - 10, 0, 20, 30, 'od') + V(c2, 34, c2, 84, 'e') + [-1, 1].map(q => V(c2 + q * 10, 170, c2 + q * 42, 170, 'e', 2.6)).join('') : '') + (eb > .1 && t < .4 ? V(c1, 274, c1, 226, 'e') : '') + T(c1, 40, t < .16 ? 'goutte de verre' : 'ébauche', c1, t < .16 ? Math.max(48, mix(-20, 200, to)) : 90) + T(436, 262, 'moule final', c2 + 70 + ou * 30, 236) + (ou > .5 ? T(c2, 24, 'bouteille') : '');
 } });

P({ id: 'lamelle', n: 'Lamellé-collé et contreplaqué moulé', a: 'glulam, bent plywood',
 q: 'De fines feuilles de bois encollées sont pressées dans un moule courbe : elles gardent la forme.',
 d: 8, v: .55,
 s: [[0, 'On déroule un tronc en feuilles minces, les placages.'], [.12, 'On les encolle et on les empile, en croisant le sens du fil.'], [.35, 'La presse les cintre. Chaque feuille glisse un peu sur la voisine.'], [.6, 'La colle durcit, souvent aidée par la chaleur.'], [.85, 'Collées, elles ne peuvent plus glisser : la courbe est figée. On détoure à la commande numérique.']],
 ex: 'Coques de chaises, skis, planches à roulettes, poutres de halls sportifs',
 m: 'bo', fo: 'coq tol pro', qt: 'pmg', px: 1, ou: 1,
 oui: ['Léger, solide et stable', 'Grandes poutres courbes'], non: ['Une seule courbure facile', 'Craint l’eau selon la colle'],
 be: ['Place le fil des feuilles extérieures dans le sens de l’effort.', 'Garde de grands rayons : une feuille épaisse casse.'],
 cf: [['cintrage-vapeur', 'Du bois massif courbé à la vapeur.'], ['autoclave', 'La même idée avec des plis de carbone.']], src: 'wk:Glued_laminated_timber',
 dessin(t, s) {
  const N = 5, pr = u(t, .36, .58), op2 = u(t, .84, .94), cx = 240, yb = 214, ch = u(t, .6, .66) * (1 - u(t, .8, .86)); const f = (x, k) => Math.exp(-Math.pow((x) / 74, 2)) * 70 * k;
  const nappe = (y0, k, e, x0 = -150) => { let a = '', b = ''; for (let x = x0; x <= -x0; x += 10) { const y = y0 + 34 - f(x, k); a += (a ? 'L' : 'M') + x + ' ' + n(y - e); b = 'L' + x + ' ' + n(y) + b; } return a + b + 'Z'; };
  const bas = () => { let a = 'M-170 0'; for (let x = -170; x <= 170; x += 10) a += `L${x} ${n(34 - f(x, 1))}`; return a.replace('M-170 0L', 'M') + 'L170 70H-170Z'; }, haut = () => { let a = ''; for (let x = -170; x <= 170; x += 10) a += (a ? 'L' : 'M') + x + ' ' + n(34 - f(x, 1)); return a + 'L170 -90H-170Z'; };
  const yh = mix(-150, -N * 9, pr) - op2 * 130;
  return sol(286) + G(`translate(${cx} ${yb - 0})`, DC(bas(), 'o'), Array.from({ length: N }, (_, i) => { const a = u(t, .04 + i * .055, .1 + i * .055); if (a <= 0) return ''; const y0 = -i * 9 - (1 - pr) * 71 - (1 - a) * 90; return (i ? D(nappe(y0 + 1.6, pr, 2.4), 'a', NT) : '') + D(nappe(y0, pr, 7.4), i % 2 ? BO : '#c89c66'); }).join(''), G(`translate(0 ${n(yh)})`, DC(haut(), 'o'), R(-24, -130, 48, 42, 'bh', 3)), ch > 0 ? H(0, -40, 120, ch * .5) : '') + (pr > 0 && pr < 1 ? V(430, 40, 430, 90) : op2 > 0 && op2 < 1 ? V(430, 90, 430, 40) : '')
   + (t < .34 ? T(80, 60, 'feuilles de bois', 120, 150) + (t > .12 ? T(420, 104, 'colle', 384, yb - 47) : '') : t < .84 ? T(56, 60, 'presse', 72, yb + yh - 70) : T(400, 120, 'coque courbe', 290, yb - 56));
 } });

P({ id: 'cintrage-vapeur', n: 'Cintrage du bois à la vapeur', a: 'steam bending',
 q: 'La vapeur ramollit le bois massif ; on le courbe tout de suite autour d’une forme, et il sèche ainsi.',
 d: 7, v: .6,
 s: [[0, 'La barre passe dans une étuve pleine de vapeur.'], [.3, 'On la sort vite et on la courbe autour du gabarit, avec un feuillard d’acier dehors.'], [.75, 'On la bride et on la laisse sécher : elle garde la courbe.']],
 ex: 'Chaises bistrot, manches d’outils, luges, membrures de bateaux',
 m: 'bo', fo: 'pro', qt: 'upm', px: 1, ou: 0,
 oui: ['Le fil du bois suit la courbe : très solide', 'Peu de matériel'], non: ['Un peu de retour en séchant', 'Hêtre, frêne, chêne : pas tous les bois'],
 be: ['Dessine un rayon d’autant plus grand que la barre est épaisse.', 'Choisis du bois à fil droit, sans nœud.'],
 cf: [['lamelle', 'Des feuilles collées : rayon plus serré, forme plus sûre.'], ['cintrage', 'Le tube en acier se courbe à froid.']], src: 'wk:Steam_bending',
 dessin(t, s) {
  const so = u(t, .24, .36), k = u(t, .38, .72), r = 78, cx = 330, cy = 168, e = 18, Lg = 250; const ang = k * 180, L0 = Lg - r * ang * PI / 180;
  const et = 1 - u(t, .3, .36);
  const X0 = mix(-250, 0, so), barre = (ri, re, f, l) => { const a0 = -90, a1 = -90 - 0; return ''; };
  const A = a => [cx + (r + e / 2) * Math.sin(a), cy - (r + e / 2) * Math.cos(a)], aa = ang * PI / 180, [xa, ya] = A(aa), long = Math.max(0, L0);
  const d = `M${n(cx - 30 + X0)} ${n(cy - r - e / 2)}H${n(cx + X0)}` + (k > 0 ? `A${r + e / 2} ${r + e / 2} 0 0 1 ${n(xa)} ${n(ya)}` : '') + `l${n(Math.cos(aa) * long)} ${n(Math.sin(aa) * long)}`;
  return sol(286) + op(et, R(-10, 52, 250, 52, 'b', 4) + R(0, 60, 236, 36, '#33454b', 0, NT)) + O(cx, cy, r, 'o') + Hx(`M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`) + [0, 120, 240].map(a => O(cx + 46 * Math.cos(a), cy + 46 * Math.sin(a), 7, 'f')).join('') + (so >= 1 || so > 0 ? `<g fill="none" stroke-linejoin="round"><path d="${d}" stroke="${C.n}" stroke-width="${e + 3}"/><path d="${d}" stroke="${BO}" stroke-width="${e}"/><path d="${d}" stroke="${BF}" stroke-width="1.4" stroke-dasharray="40 9" transform="translate(0 0)"/></g>` : '')
   + (so <= 0 ? L(`M6 ${78}H226`, C.n, 21) + L(`M6 78H226`, BO, 18, 'style="stroke-linecap:butt"') : '') + (t < .3 ? Array.from({ length: 16 }, (_, i) => { const q = cyc(s * .7 + rnd(i), 1); return O(10 + rnd(i * 3) * 220, 100 - q * 74, 5 + q * 8, 'e', `stroke="none" opacity="${n((1 - q) * .5)}"`); }).join('') : '') + (t > .3 && t < .7 ? onde(cx + 60, 60, 30, s, 'e') : '') + (t > .74 ? [[cx - 20, cy - r - e / 2], [xa + 8, ya]].map(([x, y]) => R(x - 9, y - 20, 18, 40, 'od', 3)).join('') : '') + (k > 0 && k < 1 ? W(cx, cy, r + 46, -70 + ang * .5, -30 + ang * .5) : '')
   + (t < .3 ? T(120, 36, 'étuve à vapeur') : T(110, 200, 'bois ramolli', cx - 26 + (k > .4 ? 0 : 0), cy - r - 4)) + T(cx, cy + 6, 'gabarit') + (t > .74 ? T(100, 262, 'serre-joint', xa, ya + 16) : '');
 } });

P({ id: 'circuit-imprime', n: 'Circuit imprimé', a: 'PCB, gravure du cuivre',
 q: 'On part d’une plaque couverte de cuivre et on enlève tout le cuivre qui n’est pas une piste.',
 d: 10, v: .55,
 s: [[0, 'La plaque est en fibre de verre, couverte de cuivre des deux côtés.'], [.1, 'On perce les trous, puis on y dépose du cuivre pour relier les deux faces.'], [.28, 'On pose un film sensible à la lumière, éclairé à travers le dessin des pistes.'], [.5, 'Un bain dissout le cuivre qui n’est pas protégé : les pistes restent.'], [.74, 'Un vernis isolant recouvre tout, sauf là où l’on va souder.']],
 ex: 'Toutes les cartes électroniques',
 m: 'cu co', fo: 'tol', qt: 'upmg', px: 4, ou: 0,
 c: [['Pistes les plus fines', '10 µm', 'wk:Printed_circuit_board_manufacturing']],
 oui: ['Des milliers de liaisons sans un seul fil', 'Un prototype en quelques jours'], non: ['Bains chimiques à traiter'],
 be: ['Donne à l’électronicien le contour, les trous de fixation et les hauteurs disponibles.', 'Garde une zone libre autour des vis et des bords.'],
 cf: [['cms', 'L’étape suivante : poser et braser les composants.'], ['gravure-chimique', 'Le même principe, pour des pièces en métal mince.']], src: 'wk:Printed_circuit_board_manufacturing',
 dessin(t, s) {
  const per = u(t, .1, .2), me = u(t, .2, .27), film = u(t, .28, .34), lu = t > .36 && t < .48, gr = U(t, .52, .7), fin = u(t, .7, .74), ver = u(t, .76, .86), y = 170, e = 60, x0 = 40, x1 = 440, cu = '#d98b4a';
  const pistes = [[40, 92], [140, 214], [262, 300], [330, 440]], tr = 178, w = 13, res = [], seg = (a, b) => a < tr + w && b > tr - w && per > 0 ? [[a, tr - w], [tr + w, b]] : [[a, b]];
  const face = q => { const yy = q < 0 ? y - 14 : y + e; if (gr <= 0) return seg(x0, x1).map(([p, r]) => R(p, yy, r - p, 14, cu)).join(''); let c = ''; pistes.forEach(([a, b]) => seg(a, b).forEach(([p, r]) => { c += R(p, yy, r - p, 14, cu); })); if (gr < 1) { const vide = []; let p = 40; pistes.forEach(([a, b]) => { if (a > p) vide.push([p, a]); p = b; }); vide.forEach(([a, b]) => { c += R(a, q < 0 ? yy + 14 * gr : yy, b - a, 14 * (1 - gr), cu); }); } return c; };
  return DC(rd(x0, y, 400, e), 'p') + face(-1) + face(1) + (per > 0 ? R(tr - w, y - 15, 2 * w, (e + 30) * per, 'f', 0, NT) : '') + (me > 0 ? op(me, R(tr - w, y - 14, 5, e + 28, cu) + R(tr + w - 5, y - 14, 5, e + 28, cu)) : '') + (t < .22 && t > .06 ? G(`translate(${tr} ${n(mix(20, y + e + 20, per) - u(t, .2, .22) * 200)})`, R(-10, -150, 20, 150, 'oh'), D('M-10 0H10L0 12Z', 'ol'), Zv(-10, -150, 20, 150, s * 3, 4)) : '')
   + (film > 0 && fin < 1 ? op(1 - fin, op(film, (t < .5 ? [[x0, x1]] : pistes).map(([a, b]) => R(a, y - 26, b - a, 11, 'a')).join('') + (t >= .5 ? '' : pistes.map(([a, b]) => lu || t > .4 ? R(a, y - 26, b - a, 11, 'ad') : '').join('')))) : '') + (t > .32 && t < .5 ? R(x0, 96, 400, 8, '#33454b') + pistes.map(([a, b]) => R(a, 95, b - a, 10, 'e')).join('') + (lu ? pistes.map(([a, b]) => D(`M${a} 30H${b}V${y - 26}H${a}Z`, 'hl', 'stroke="none" opacity=".34"')).join('') : '') + R(60, 14, 360, 16, 'hl', 8) : '')
   + (gr > 0 && gr < 1 ? Array.from({ length: 30 }, (_, i) => { const q = cyc(s * 1.4 + rnd(i), 1); return L(`M${n(50 + rnd(i * 3) * 380)} ${n(30 + q * 100)}v9`, 'e', 2.6); }).join('') : '') + (ver > 0 ? op(ver, D(`M40 ${y - 22}H132V${y - 22}H222V${y - 22}H254V${y - 8}H440V${y - 22}H308V${y}H40Z`.slice(0, 0) + pistes.map(([a, b], i) => i === 2 ? '' : rd(a - 6, y - 21, Math.min(b, 440) - a + 12, 8)).join('') + rd(92, y - 14, 48, 14) + rd(214, y - 14, 40, 14) + rd(308, y - 14, 22, 14), '#3f9e6b', NT)) : '')
   + T(100, 268, 'fibre de verre', 100, y + 40) + (t < .1 ? T(330, 120, 'cuivre', 330, y - 8) : t < .28 ? T(330, 100, 'trou relié au cuivre', tr + w, y + 6) : t < .34 ? T(330, 120, 'film sensible', 330, y - 22) : t < .5 ? T(400, 60, 'dessin des pistes', 380, 98) : t < .74 ? T(280, 24, 'bain qui dissout') : T(120, 120, 'vernis isolant', 112, y - 10) + T(330, 110, 'pastille à souder', 282, y - 8));
 } });

P({ id: 'cms', n: 'Pose et refusion des composants', a: 'CMS, SMT, brasage électronique',
 q: 'On dépose de la crème d’étain, une machine y pose les composants, et un four fait fondre l’étain.',
 d: 9, v: .55,
 s: [[0, 'Une raclette pousse la crème à braser à travers un pochoir.'], [.24, 'Un bras prend chaque composant par aspiration et le pose dans la crème.'], [.56, 'Au four, l’étain fond et remonte le long des pattes. Il recentre même le composant.'], [.86, 'On contrôle à la caméra ou aux rayons X.']],
 ex: 'Téléphones, cartes de commande, calculateurs de voitures',
 m: 'cu', fo: 'tol', qt: 'pmg', px: 4, ou: 1,
 c: [['Pointe du four', '20 à 40 °C au-dessus de la fusion de l’étain', 'wk:Reflow_soldering']],
 oui: ['Pose très rapide, composants minuscules', 'Aucun trou à percer pour les pattes'], non: ['Réparation délicate'],
 be: ['Ne laisse pas un effort mécanique sur une brasure : fixe les gros connecteurs avec des vis.'],
 cf: [['brasage', 'C’est un brasage tendre, fait en série.'], ['circuit-imprime', 'La fabrication de la carte nue.']], src: 'wk:Reflow_soldering',
 dessin(t, s) {
  const ra = u(t, .03, .2), le = u(t, .2, .25), y = 200, comps = [[110, 44, 24], [240, 92, 30], [370, 44, 24]], ch = u(t, .58, .66) * (1 - u(t, .78, .86)), fo = u(t, .52, .58), pads = comps.flatMap(([x, w]) => [x - w / 2 - 6, x + w / 2 + 6]);
  const pose = i => u(t, .26 + i * .09, .32 + i * .09), al = i => u(t, .25 + i * .09, .28 + i * .09); let bx = 240, by = 60, tient = -1; for (let i = 0; i < 3; i++) { const a = .24 + i * .1, k1 = U(t, a, a + .04), k2 = U(t, a + .04, a + .07); if (t >= a && t < a + .1) { bx = mix(i ? comps[i - 1][0] : 240, comps[i][0], u(k1, 0, 1)); by = k2 < 1 ? mix(50, y - 20 - comps[i][2], u(k2, 0, 1)) : mix(y - 20 - comps[i][2], 50, U(t, a + .07, a + .1)); tient = k2 < 1 ? i : -1; } } const posé = i => t >= .24 + i * .1 + .07;
  const cp = (x, yy, w, h, tilt = 0) => G(`translate(${n(x)} ${n(yy)}) rotate(${n(tilt)})`, R(-w / 2, -h, w, h, '#2b3a42', 3), O(-w / 2 + 8, -h + 8, 2.6, 'ol', NT), L(`M${-w / 2} ${-h * .5}h-6v${h * .5 - 2}h-6M${w / 2} ${-h * .5}h6v${h * .5 - 2}h6`, 'ol', 4));
  const crème = pads.map(p => { const k = p < mix(30, 460, ra) ? 1 : 0; return k ? ch > 0 || t > .78 ? D(`M${p - 13} ${y - 12}Q${p - 8} ${y - 12 - 12 * Math.max(ch, u(t, .6, .66))} ${p} ${y - 14 - 8 * Math.max(ch, u(t, .6, .66))}Q${p + 10} ${y - 14} ${p + 13} ${y - 12}Z`, ch > .2 ? te('a', 'h', ch) : 'ol') : D(`M${p - 11} ${y - 12}V${y - 20}Q${p} ${y - 23} ${p + 11} ${y - 20}V${y - 12}Z`, 'a') : ''; }).join('');
  return (fo > 0 && t < .88 ? op(fo * (1 - u(t, .82, .88)), R(20, 60, 440, 200, '#4a2015', 10, 'stroke="#6b7883" stroke-width="7"') + [70, 160, 250, 340].map(x => R(x, 74, 70, 6, 'h', 3, NT)).join('')) : '') + RC(30, y, 420, 34, '#3f9e6b') + pads.map(p => R(p - 13, y - 6, 26, 7, '#d98b4a')).join('') + crème + (t < .25 ? G(`translate(0 ${n(-le * 120)})`, pads.concat([466]).reduce((a, p, i) => { const g = i ? pads[i - 1] + 13 : 14; return a + (p - 13 > g ? R(g, y - 20, p - 13 - g, 8, 'o') : ''); }, ''), t < .22 ? D(`M${n(mix(40, 456, ra))} ${y - 21}Q${n(mix(40, 456, ra) + 24)} ${y - 21} ${n(mix(40, 456, ra) + 20)} ${y - 36}H${n(mix(40, 456, ra))}Z`, 'a') + G(`translate(${n(mix(34, 450, ra))} ${y - 22}) rotate(-24)`, R(-5, -60, 10, 60, 'od', 2)) : '') : '') + comps.map(([x, w, h], i) => posé(i) ? cp(x + (i === 1 ? (1 - u(t, .62, .68)) * 5 : 0), y - 12 - (t < .62 ? 5 : 0) + 0, w, h, i === 1 ? (1 - u(t, .62, .68)) * 2 : 0) : '').join('')
   + (t > .24 && t < .54 ? G(`translate(${n(bx)} ${n(by)})`, R(-5, -30, 10, 30, 'ol'), R(-16, -200, 32, 172, 'bh', 3)) + (tient >= 0 ? cp(bx, by + comps[tient][2], comps[tient][1], comps[tient][2]) : '') : '') + (ch > .2 ? onde(110, 130, 30, s) + onde(370, 130, 30, s) : '')
   + (t < .22 ? T(330, 100, 'crème d’étain', mix(40, 456, ra) + 14, y - 28) + T(100, 270, 'pochoir').slice(0, 0) : t < .54 ? T(bx > 240 ? 90 : 390, 60, 'ventouse', bx, by - 14) : t < .86 ? T(240, 40, 'four') : T(240, 110, 'brasé', 300, y - 16)) + T(240, 270, 'carte', 240, y + 24);
 } });

P({ id: 'photolithographie', n: 'Photolithographie', a: 'gravure des puces, MEMS',
 q: 'On projette l’image d’un masque, réduite par des lentilles, sur une plaquette de silicium couverte de résine.',
 d: 9, v: .55,
 s: [[0, 'Un disque de silicium très pur est couvert d’une résine sensible.'], [.14, 'Une lumière ultraviolette traverse le masque. Les lentilles réduisent l’image.'], [.45, 'On développe : la résine éclairée s’en va.'], [.58, 'On grave, on dope ou on dépose un métal là où le silicium est nu.'], [.82, 'On recommence des dizaines de fois, couche après couche.']],
 ex: 'Processeurs, mémoires, capteurs d’accélération, écrans',
 m: 've ce', fo: 'tol', qt: 'g', px: 4, ou: 3,
 c: [['Résine', 'Moins de 0,5 µm d’épaisseur pour les motifs les plus fins', 'wk:Photolithography']],
 oui: ['Des détails bien plus petits qu’un cheveu', 'Des millions d’éléments à la fois'], non: ['Usine à air filtré, extrêmement chère'],
 be: ['Un capteur se choisit dans un catalogue : ton travail est de bien le fixer et de le protéger.'],
 cf: [['circuit-imprime', 'Le même principe, mille fois plus grand.'], ['resine', 'La lumière durcit aussi une résine en impression 3D.']], src: 'wk:Photolithography',
 dessin(t, s) {
  const lu = t > .14 && t < .42, dev = u(t, .46, .54), gr = u(t, .6, .74), re = u(t, .8, .88), n1 = Math.floor(U(t, .14, .42) * 11.99), pal = [[-1, -2], [0, -2], [1, -2], [2, -1], [1, -1], [0, -1], [-1, -1], [-2, 0], [-1, 0], [0, 0], [1, 0], [2, 0]];
  const cx = 150, wy = 232, dx = lu ? pal[n1][0] * 24 : 0;
  return R(cx - 50, 6, 100, 22, 'hl', 8) + (lu ? D(`M${cx - 44} 28H${cx + 44}L${cx + 40} 80H${cx - 40}Z`, '#b58cff', 'stroke="none" opacity=".5"') + D(`M${cx - 40} 88H${cx + 40}L${cx + 30} 128H${cx - 30}ZM${cx - 30} 150H${cx + 30}L${cx + 11} ${wy - 6}H${cx - 11}Z`, '#b58cff', 'stroke="none" opacity=".5"') : '') + R(cx - 60, 80, 120, 8, 'e') + [-34, -14, 10, 30].map(x => R(cx + x - 5, 80, 10, 8, '#16323f', 0, NT)).join('') + E(cx, 128, 44, 9, 'e') + E(cx, 148, 38, 8, 'e') + D(`M${cx - 58} 116h12v44h-12zM${cx + 46} 116h12v44h-12z`, 'b')
   + G(`translate(${n(cx - dx)} ${wy + 8})`, E(0, 6, 112, 30, 'pd'), E(0, 0, 112, 30, te('p', '#c79be8', 1 - dev * .4)), pal.map(([a, b], i) => i <= (lu ? n1 : t >= .42 ? 99 : -1) ? D(`M${a * 24 - 10} ${b * 10 + 1}h20v8h-20z`, lu && i === n1 ? '#f1e6ff' : gr > .5 ? 'hl' : '#8a5fd0', 'stroke="#121a1a" stroke-width=".8"') : '').join('')) + R(20, 276, 260, 24, 'b', 3)
   + `<rect x="300" y="86" width="164" height="150" fill="${C.f}" stroke="#fff" stroke-width="2.4"/>` + clip(rd(301, 87, 162, 148), D(rd(300, 170, 170, 70), 'p', NT), Hx(rd(300, 170, 170, 70)), [0, 1, 2, 3].map(i => { const x = 316 + i * 40; return gr > 0 ? R(x, 169, 18, 24 * gr, re > 0 ? te('f', 'hl', re) : 'f', 0, NT) : ''; }).join(''), re < 1 ? op(1 - re, D(rd(300, 140, 170, 30), '#c79be8', NT), [0, 1, 2, 3].map(i => R(316 + i * 40, 140, 18, 30, t < .42 ? (lu ? '#8a5fd0' : '#c79be8') : dev < 1 ? '#8a5fd0' : 'f', 0, NT) + (dev > 0 ? R(316 + i * 40, 140, 18, 30 * dev, 'f', 0, NT) : '')).join('')) : '', lu ? [0, 1, 2, 3].map(i => R(318 + i * 40, 86, 14, 56, '#b58cff', 0, 'stroke="none" opacity=".55"')).join('') : '', gr > 0 && gr < 1 ? [0, 1, 2, 3].map(i => L(`M${325 + i * 40} ${n(96 + cyc(s * 2 + i * .3, 1) * 50)}v12`, 'e', 3)).join('') : '')
   + T(260, 62, 'masque', cx + 58, 84) + T(48, 120, 'lentilles', cx - 40, 130) + T(382, 74, 'loupe').slice(0, 0) + T(400, 258, 'silicium', 400, 220) + (re < .5 ? T(382, 74, 'résine', 440, 152) : T(382, 74, 'métal déposé', 365, 180));
 } });

P({ id: 'electroformage', n: 'Électroformage', a: 'electroforming',
 q: 'On dépose du métal sur un modèle, atome par atome, puis on retire le modèle : le dépôt est la pièce.',
 d: 8, v: .6,
 s: [[0, 'Le modèle a la forme de l’intérieur de la pièce, avec tous ses détails.'], [.12, 'Dans le bain, du nickel se dépose dessus pendant des heures.'], [.62, 'On retire le modèle : il ressort, ou on le fond.'], [.85, 'La pièce mince copie chaque détail de la surface.']],
 ex: 'Grilles de rasoirs, buses de fusées, moules de disques et d’hologrammes, soufflets',
 m: 'cu ix', fo: 'coq rev', qt: 'upm', px: 4, ou: 1,
 oui: ['Copie des détails microscopiques', 'Forme creuse mince et sans joint'], non: ['Très lent', 'Peu de métaux : nickel, cuivre'],
 be: ['Donne un peu de dépouille au modèle pour le ressortir, ou accepte de le perdre.'],
 cf: [['electrolytique', 'Même bain, mais la couche reste collée à la pièce.']], src: 'wk:Electroforming',
 dessin(t, s) {
  const k = U(t, .12, .58), on = t > .12 && t < .58, mo = u(t, .6, .68), re = u(t, .7, .86), e = 14 * k;
  const pr = o => { const p = []; const f = y => 20 + 34 * Math.pow(Math.abs(y - 10) / 90, 1.3) * (y > 10 ? 1 : .7); for (let y = -80; y <= 80; y += 8) p.push([f(y) + o, y]); return p; }, d = o => { const p = pr(o); return 'M' + p.map(([x, y]) => n(-x) + ' ' + y).join('L') + 'L' + p.slice().reverse().map(([x, y]) => n(x) + ' ' + y).join('L') + 'Z'; }, paroi = q => { const a = pr(0), b = pr(e); return 'M' + a.map(([x, y]) => n(q * x) + ' ' + y).join('L') + 'L' + b.slice().reverse().map(([x, y]) => n(q * x) + ' ' + y).join('L') + 'Z'; };
  const yy = 174 - mo * 30;
  return sol(286) + op(1 - mo * .75, bac(40, 78, 400, 198, 16, '#2f6673') + [92, 388].map(x => R(x - 14 + k * 4, 94, 28 - k * 8, 160, 'a', 3)).join('')) + G(`translate(240 ${n(yy)})`, L(`M0 ${n(-80 - re * 130)}V-190`, 'od', 5), re > 0 ? D('M0 0', 'f') : '', D(d(0), re > 0 ? 'pf' : 'f', NT), G(`translate(0 ${n(-re * 190)})`, D(d(0), 'ov')), e > 0 ? DC(paroi(-1), 'p') + DC(paroi(1), 'p') : '')
   + (on ? Array.from({ length: 22 }, (_, i) => { const q = cyc(s * .7 + rnd(i), 1), g = i % 2, y = 104 + rnd(i * 3) * 140; return G(`translate(${n(g ? mix(374, 296, q) : mix(106, 184, q))} ${n(y)})`, O(0, 0, 5, 'a'), L('M-2.6 0H2.6M0 -2.6V2.6', C.n, 1.3)); }).join('') : '') + (re > 0 && re < 1 ? V(330, 110, 330, 50) : '')
   + (re < .3 ? T(330, 44, 'modèle', 262, yy - 60) : T(90, 60, 'modèle retiré', 210, Math.max(20, yy - 190 * re + 30))) + T(92, 60, re < .3 ? 'nickel' : '', 92, 98).replace(/^.*$/, m => re < .3 ? m : '') + (k > .5 ? T(re < .3 ? 330 : 380, 270, 'la pièce', 240 + 40, yy + 60) : '');
 } });
const bac = (x, y, w, h, niv, f) => R(x + 7, y + niv, w - 14, h - niv - 7, f, 0, NT) + D(`M${x} ${y}H${x + 7}V${y + h - 7}H${x + w - 7}V${y}H${x + w}V${y + h}H${x}Z`, 'b');
}
