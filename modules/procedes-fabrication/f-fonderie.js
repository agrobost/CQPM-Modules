/* f-fonderie.js — verser un métal liquide dans une forme creuse et attendre qu’il durcisse. */
{ const { C, n, R, O, E, D, L, G, NT, op, Hx, DC, RC, rd, U, u, mix, cyc, va, rnd, PI, pol, V, W, T, Z, Zv, H, X, Q, cop, dents, fla, onde, te, froid, vis, boulon, sol, clip, louche } = window.K;
const P = o => window.PROCEDES.push(Object.assign({ f: 'fonderie' }, o));
/* remplir une forme de bas en haut : k = 0 vide, 1 pleine ; c = froid (0 chaud, 1 froid) */
const plein = (d, yb, yh, k, c = 0) => k <= 0 ? '' : clip(d, D(rd(0, yb + (yh - yb) * k, 480, 400), c > 0 ? froid(c) : 'h', NT), c < .3 && k < 1 ? D(rd(0, yb + (yh - yb) * k, 480, 4), 'hl', NT) : '');

P({ id: 'sable', n: 'Moulage en sable', a: 'sand casting', k: 1,
 q: 'On imprime la forme d’un modèle dans du sable tassé, on y verse le métal, puis on casse le moule.',
 d: 14, v: .56,
 s: [[0, 'Un modèle en bois ou en résine, un peu plus grand que la pièce, est placé dans un cadre. On tasse le sable autour.'], [.12, 'On ouvre le moule et on retire le modèle. Ses côtés sont légèrement inclinés, sinon il arracherait le sable.'], [.28, 'On pose un noyau en sable durci : il fera le trou de la pièce.'], [.38, 'On referme et on verse le métal liquide. Il descend par le canal de coulée et remonte dans la masselotte.'], [.62, 'Le métal durcit en se rétractant. La masselotte, encore liquide, compense le creux qui se forme.'], [.8, 'On casse le moule. Le sable sera réutilisé, le moule jamais.'], [.9, 'On coupe le canal et la masselotte. La pièce est brute, à usiner là où il faut.']],
 ex: 'Blocs-moteurs, corps de pompes, bâtis de machines, volants, cloches',
 m: 'fo ac ix al cu', fo: 'mas cre int', qt: 'upmg', px: 1, ra: [5, 25], ou: 1,
 c: [['Masse', '10 g à plusieurs dizaines de tonnes', 'kalp'], ['Paroi la plus mince', '3 mm', 'kalp'], ['Cadence', '1 à 20 pièces par heure et par moule', 'kalp'], ['Dépouille', '2 à 3° pour une petite hauteur moulée à la main', 'iso8062']],
 oui: ['Presque tous les métaux et toutes les tailles', 'Outillage peu cher : rentable dès une pièce', 'Formes creuses, grâce aux noyaux'], non: ['Surface rugueuse, cotes au millimètre', 'Un moule à refaire pour chaque pièce'],
 be: ['Donne une dépouille à toutes les faces dans le sens du démoulage.', 'Garde des épaisseurs régulières et arrondis les angles : un gros nœud de métal refroidit en dernier et laisse un trou, la retassure.', 'Ajoute 2 à 5 mm de surépaisseur sur les faces à usiner, et indique le plan de joint.'],
 cf: [['coquille', 'En coquille, le moule est en métal et resert des milliers de fois.'], ['cire-perdue', 'La cire perdue est bien plus fine, et sans dépouille.']], src: 'kalp iso8062 cam',
 dessin(t, s) {
  const HB = 'M200 176V226H280V176Z', HH = 'M136 176V150H152V94H172V150H200V118H280V150H346V94H362V176Z', tout = 'M136 176V150H152V94H172V150H200V118H280V150H346V94H362V176H280V226H200V176Z', piece = 'M136 176V150H200V118H280V150H346V176H280V226H200V176Z';
  const ouv = u(t, .12, .17) * (1 - u(t, .36, .41)), mod = u(t, .19, .27), noy = u(t, .29, .35), ver = U(t, .45, .6), fr = U(t, .64, .8), cas = u(t, .8, .87), net = u(t, .91, .96), dy = -ouv * 78, bois = '#c08d55', vide = t > .19 ? 'f' : bois;
  const chass = (y, h) => R(56, y, 14, h, 'o', 2) + R(410, y, 14, h, 'o', 2), sab = 1 - cas, nyo = mix(-150, 0, noy);
  return sol() + op(sab, chass(178, 82), R(70, 178, 340, 82, 'qs'), D(HB, 'f')) + (t < .27 ? op(1 - U(t, .25, .27), G(`translate(0 ${n(-mod * 130)})`, D(HB, bois))) : '')
   + (t > .28 ? op(sab * (noy > 0 ? 1 : 0), G(`translate(0 ${n(nyo)})`, R(222, 106, 36, 132, 's', 2), R(222, 106, 36, 132, 'qs', 2, 'opacity=".6"'))) : '')
   + op(sab, G(`translate(0 ${n(dy)})`, chass(94, 82), D(`M70 94H410V176H70Z${HH}`, 'qs', `fill-rule="evenodd" stroke="${C.n}" stroke-width="1.4"`), t < .19 ? D(HH, bois) : '', t > .19 && t < .27 ? op(1 - U(t, .25, .27), G(`translate(0 ${n(mod * 70)})`, D(piece.replace('V226H200V176Z', 'H200Z').replace('H280H200Z', 'Z'), bois))) : ''))
   + (ver > 0 ? plein(cas > 0 && net >= 1 ? piece : tout, 226, 94, ver, fr) + (cas < 1 ? op(sab, R(222, 106, 36, 132, 's', 2)) : '') : '')
   + (cas > 0 ? D(piece, 'p') + G(`translate(${n(net * 30)} ${n(net * 60)})`, op(1 - net, D('M346 176V94H362V176Z', 'p'))) + G(`translate(${n(-net * 30)} ${n(net * 60)})`, op(1 - net, D('M152 150V94H172V150Z', 'p'))) + R(222, 118, 36, 108, 'f') + Hx('M136 176V150H200V118H222V226H200V176ZM346 176V150H280V118H258V226H280V176Z') + (cas < 1 ? Array.from({ length: 60 }, (_, i) => { const x = 72 + rnd(i) * 336, y = 98 + rnd(i + 80) * 150; return O(x + (x - 240) * cas * .2, y + cas * cas * (170 + rnd(i) * 80), 3.4, i % 2 ? 's' : 'sd', NT); }).join('') : '') : '')
   + (t > .41 && t < .64 ? louche(354, 62, -62 * u(t, .42, .46) * (1 - u(t, .6, .63)), 100 + (1 - ver) * 70, t > .45 && t < .605) : '')
   + (t < .12 ? T(240, 60, 'modèle', 240, 126) + T(430, 60, 'sable tassé', 396, 110, 'm') : t < .28 ? T(240, 288, 'moule ouvert') + T(110, 28, 'moitié haute', 110, 40) : t < .41 ? T(330, 262, 'noyau', 250, 214 + nyo * .4) : t < .8 ? T(110, 60, 'masselotte', 160, 104) + T(240, 60, 'cavité', 240, 122) + T(330, 246, 'noyau', 252, 210) : t < .9 ? T(420, 60, 'canal de coulée', 354, 104) + T(100, 60, 'masselotte', 160, 104) : T(240, 74, 'pièce brute', 210, 130)) + (t > .12 && t < .27 ? V(306, 150, 306, 108) : '');
 } });

P({ id: 'carapace', n: 'Moulage en carapace', a: 'shell molding, procédé Croning',
 q: 'Un sable mêlé de résine durcit au contact d’une plaque chaude : le moule n’est plus qu’une croûte mince et précise.',
 d: 11, v: .34,
 s: [[0, 'Le modèle est une plaque de métal chaude, qui porte la forme de la pièce.'], [.1, 'On verse dessus du sable enrobé de résine. La chaleur colle les grains les plus proches.'], [.36, 'On retourne : le sable libre tombe, il reste une croûte de quelques millimètres.'], [.52, 'On cuit, on détache la croûte et on assemble deux moitiés.'], [.66, 'On verse le métal. Après refroidissement, la croûte se casse facilement.']],
 ex: 'Vilebrequins, culbuteurs, collecteurs, corps de vannes',
 m: 'fo ac ix al cu', fo: 'mas cre', qt: 'mg', px: 2, ra: [1, 3], ou: 2,
 c: [['Paroi la plus mince', '2 mm', 'kalp'], ['Quantité minimale', 'Environ 100 pièces', 'kalp'], ['Masse', '10 g à 100 kg et plus', 'kalp']],
 oui: ['Plus précis et plus lisse que le sable ordinaire', 'Peu de sable à manipuler, facile à automatiser'], non: ['Modèle en métal obligatoire', 'Résine chère'],
 be: ['Compte moins de surépaisseur qu’en sable, mais garde de la dépouille.'],
 cf: [['sable', 'Le sable ordinaire est tassé dans un cadre et n’est pas cuit.']], src: 'kalp wk:Shell_molding',
 dessin(t, s) {
  const mod = 'M150 190V168L176 160L186 118H294L304 160L330 168V190Z', cr = 'M100 190V170H138L142 158L166 150L178 106H302L314 150L338 158L342 170H380V190H330V168L304 160L294 118H186L176 160L150 168V190Z';
  if (t < .5) { const re = u(t, .36, .44), ch = U(t, .1, .18), ep = U(t, .14, .34), ang = re * 180, tombe = U(t, .4, .5);
   return sol() + G(`rotate(${n(ang)} 240 172)`, R(84, 190, 312, 18, 'o', 2), D(mod, 'o'), clip('M0 0H480V190H0Z', op(ep, L(mod.replace('Z', ''), 's', n(2 + ep * 26)), D(rd(100, 176, 50, 14), 's', NT) + D(rd(330, 176, 50, 14), 's', NT))), D(mod, 'o'), R(84, 60, 14, 148, 'b'), R(382, 60, 14, 148, 'b'), ch > 0 && t < .4 ? clip('M98 60H382V190H98Z' + mod, D(rd(98, 190 - ch * 116, 284, ch * 116), 'qs', 'opacity=".75"')) + D(mod, 'o') + op(ep, L('M150 178V168L176 160L186 118H294L304 160L330 168V178', 's', n(ep * 12))) : '')
    + (t > .39 ? Array.from({ length: 70 }, (_, i) => O(110 + rnd(i) * 260, 210 + rnd(i + 9) * 40 + tombe * tombe * 150, 3, i % 2 ? 's' : 'sd', NT)).join('') : '') + (t < .1 ? onde(240, 112, 40, s) : '') + (t > .08 && t < .18 ? Array.from({ length: 40 }, (_, i) => O(120 + rnd(i) * 240, cyc(s * 1.2 + rnd(i + 4), 1) * 120, 3, i % 2 ? 's' : 'sd', NT)).join('') : '')
    + (t < .36 ? T(240, 180, 'plaque modèle chaude') + (t > .14 ? T(420, 40, 'sable et résine', 360, 104, 'm') : '') + (t > .24 ? T(86, 40, 'croûte durcie', 184, 124) : '') : t > .45 ? T(240, 284, 'le sable libre tombe') + W(240, 172, 128, -60, 40) : W(240, 172, 128, -60, 40)); }
  const j = u(t, .54, .64), ver = U(t, .69, .8), fr = U(t, .8, .9), cas = u(t, .91, .99), dx = (1 - j) * 60, cav = 'M218 242L210 216L168 206V98L210 88L218 62H228V34H252V62H262L270 88L312 98V206L270 216L262 242Z', pie = 'M218 242L210 216L168 206V98L210 88L218 62H262L270 88L312 98V206L270 216L262 242Z', croute = L(cav, C.n, 43) + L(cav, 's', 40) + L(cav, 'sd', 36, 'stroke-dasharray="2 7" opacity=".6"') + R(229, 8, 22, 32, 'f', 0, NT) + D(cav, 'f');
  return sol() + op(1 - cas, G(`translate(${n(-dx - cas * 40)} ${n(cas * 30)})`, clip('M0 0H240V300H0Z', croute)), G(`translate(${n(dx + cas * 40)} ${n(cas * 30)})`, clip('M240 0H480V300H240Z', croute)))
   + (ver > 0 ? plein(cas > .4 ? pie : cav, 242, 46, ver, fr) + (fr >= 1 ? L(cas > .4 ? pie : cav, C.n, 1.4) + Hx(cas > .4 ? pie : cav) : '') : '') + (t > .65 && t < .82 ? louche(240, 22, -62 * u(t, .66, .69) * (1 - u(t, .795, .815)), 56 + (1 - ver) * 100, t > .69 && t < .8) : '')
   + (t < .66 ? T(110, 40, 'deux demi-croûtes', 158 - dx, 104) + V(30, 170, 66, 170) + V(450, 170, 414, 170) : t < .9 ? T(80, 130, 'croûte mince', 154, 150) + T(400, 180, 'métal', 290, 180) : T(400, 130, 'pièce', 300, 150));
 } });

P({ id: 'cire-perdue', n: 'Moulage à la cire perdue', a: 'investment casting, moulage de précision', k: 1,
 q: 'On fabrique la pièce en cire, on l’enrobe de céramique, on fait fondre la cire : le vide exact attend le métal.',
 d: 15, v: .3,
 s: [[0, 'On injecte des modèles en cire et on les colle sur un tronc : c’est une grappe.'], [.1, 'On trempe la grappe dans une boue céramique, puis dans du sable fin. On recommence jusqu’à avoir une coque solide.'], [.36, 'On chauffe à l’envers : la cire coule dehors. Elle est « perdue ».'], [.52, 'On retourne la coque encore chaude et on verse le métal. Il remplit les plus petits détails.'], [.74, 'Une fois froide, la coque est cassée au marteau ou au jet d’eau.'], [.88, 'On coupe les pièces du tronc.']],
 ex: 'Aubes de turbines, prothèses de hanche, bijoux, petites pièces inox compliquées',
 m: 'ac ix al cu ti', fo: 'int mas cre', qt: 'pmg', px: 2, ra: [.3, 2], ou: 2,
 c: [['Masse', '1 g à 100 kg', 'kalp'], ['Paroi la plus mince', '1 mm', 'kalp'], ['Coque', '5 à 15 mm d’épaisseur', 'wk:Investment_casting'], ['Précision', 'Environ 0,1 mm pour 25 mm', 'wk:Investment_casting']],
 oui: ['Formes très compliquées, sans dépouille ni plan de joint', 'Belle surface, peu d’usinage, tous les alliages'], non: ['Beaucoup d’étapes, donc cher et long', 'Pièces plutôt petites'],
 be: ['Profites-en pour réunir plusieurs pièces en une seule.', 'Une petite série peut partir de modèles imprimés en 3D, sans moule à cire.'],
 cf: [['mousse-perdue', 'Même idée avec de la mousse, que le métal brûle au passage.'], ['mim', 'Pour de très petites pièces en très grande série, vois l’injection de poudre métallique.']],
 li: [['filaments/index.html', 'Imprimer un modèle à couler']], src: 'kalp wk:Investment_casting',
 dessin(t, s) {
  const br = (y, q) => `M${240 + q * 10} ${y - 5}H${240 + q * 30}V${y - 20}H${240 + q * 46}V${y - 9}H${240 + q * 66}V${y - 20}H${240 + q * 82}V${y + 14}H${240 + q * 30}V${y + 5}H${240 + q * 10}Z`, tronc = 'M214 50H266L250 72V222H230V72Z', ps = [100, 150, 200].flatMap(y => [br(y, 1), br(y, -1)]), A = [tronc, ...ps], ar = A.join('');
  const tr = t < .1 ? 0 : t < .34 ? (t - .1) / .24 * 3 : 3, i = Math.min(2, Math.floor(tr)), q = tr - i, pl = t > .1 && t < .34 ? Math.sin(Math.min(1, q * 1.2) * PI) : 0, ep = t < .1 ? 0 : Math.min(3, i + (q > .5 ? 1 : 0)) * 4.4, dy = -8, cy = mix(130, 0, pl), ret = u(t, .36, .4) - u(t, .5, .54), fonte = U(t, .41, .5), ver = U(t, .58, .69), fr = U(t, .69, .77), cas = u(t, .79, .87), cp = u(t, .89, .97);
  const coque = o => ep > 0 && o > 0 ? op(o, L(ar, C.n, ep * 2 + 2.6), L(ar, 's', ep * 2), L(ar, 'sd', ep * 2, 'stroke-dasharray="2 9" opacity=".7"')) : '', y0 = t < .36 ? dy : -8 + 0;
  let dans = ''; if (t < .41) dans = A.map(d => D(d, 'a')).join(''); else if (t < .5) dans = A.map(d => D(d, 'f', NT)).join('') + clip(ar, D(rd(100, 0, 280, 40 + (1 - fonte) * 190), 'a', NT)); else if (t < .79) dans = A.map(d => D(d, 'f', NT)).join('') + plein(ar, 224, 52, ver, fr); else dans = D(tronc, 'p') + ps.map((d, j) => { const g = j % 2 ? -1 : 1; return G(`translate(${n(g * cp * 34)} ${n(cp * 26)})`, D(d, 'p')); }).join('');
  return sol() + '' + G(`translate(0 ${n(y0)}) rotate(${n(ret * 180)} 240 138)`, coque(1 - cas), dans) + (t > .06 && t < .38 ? G(`translate(0 ${n(cy + 170 * (1 - U(t, .06, .1) + U(t, .34, .38)))})`, D(rd(110, 62, 260, 190), 's', 'stroke="none" opacity=".82"'), L('M108 40V254H372V40', 'o', 6)) : '')
   + (cas > 0 && cas < 1 ? Array.from({ length: 26 }, (_, j) => { const x = 150 + rnd(j) * 180, y = 60 + rnd(j + 5) * 160; return G(`translate(${n(x + (x - 240) * cas * .5)} ${n(y + cas * cas * 170)}) rotate(${n(cas * 200 + j * 30)})`, D('M-8 -6L6 -8L10 4L-3 8Z', 's')); }).join('') : '')
   + (t > .4 && t < .52 ? [0, 1, 2].map(j => { const q2 = cyc(s * 1.1 + j / 3, 1); return O(240, 226 + q2 * 44, 5 - q2, 'a'); }).join('') + onde(120, 170, 60, s) + onde(360, 170, 60, s) : '') + (t > .55 && t < .71 ? louche(240, 26, -62 * u(t, .55, .58) * (1 - u(t, .69, .71)), 46 + (1 - ver) * 40, t > .58 && t < .69) : '')
   + (t < .1 ? T(76, 76, 'modèle en cire', 170, 76) + T(400, 40, 'grappe', 268, 40) : t < .36 ? T(14, 262, 'boue', undefined, undefined, 's') + T(14, 282, 'céramique', undefined, undefined, 's') + (ep > 0 ? T(420, 100, 'coque', 326, 100) : '') : t < .52 ? T(400, 252, 'la cire coule', 252, 250) : t < .78 ? T(72, 60, 'coque chaude', 214, 74) + T(410, 236, 'métal', 318, 200) : t < .88 ? T(400, 60, 'coque cassée') : T(400, 60, 'pièces', 340 + cp * 20, 120));
 } });

P({ id: 'mousse-perdue', n: 'Moulage à mousse perdue', a: 'lost foam casting',
 q: 'Le modèle est en mousse et reste dans le sable : le métal liquide le brûle et prend sa place.',
 d: 10, v: .52,
 s: [[0, 'On découpe ou on injecte un modèle en polystyrène, avec son canal de coulée. On le couvre d’un enduit poreux.'], [.12, 'On le noie dans du sable sec, sans liant, que l’on fait vibrer pour le tasser.'], [.34, 'On verse directement. La mousse se vaporise devant le métal, et le gaz s’échappe à travers le sable.'], [.72, 'On bascule la caisse : le sable s’écoule. La pièce est là, sans plan de joint.']],
 ex: 'Culasses, blocs-moteurs, sculptures, grandes pièces uniques',
 m: 'fo ac al', fo: 'int cre mas', qt: 'upmg', px: 2, ra: [2.5, 25], ou: 1,
 c: [['Paroi la plus mince', '2,5 mm', 'wk:Lost-foam_casting'], ['Précision', '±0,5 % environ', 'wk:Lost-foam_casting'], ['Masse', '0,5 kg à plusieurs tonnes', 'wk:Lost-foam_casting']],
 oui: ['Pas de noyau, pas de plan de joint, pas de dépouille', 'Un modèle unique se taille au fil chaud'], non: ['Un modèle détruit à chaque pièce', 'Le modèle est fragile, le gaz peut laisser des défauts'],
 be: ['Assemble la mousse par collage pour faire des cavités fermées.'],
 cf: [['cire-perdue', 'La cire est retirée avant la coulée, la mousse pendant.'], ['fil-chaud', 'Le fil chaud sert à tailler le modèle.']], src: 'wk:Lost-foam_casting kalp',
 dessin(t, s) {
  const F = 'M228 84H252V126H330V166H306V148H270V206H330V234H150V206H210V148H174V166H150V126H228Z', sa = U(t, .12, .32), ver = U(t, .38, .66), fr = U(t, .68, .76), vid = u(t, .78, .94), ys = mix(262, 92, sa) + vid * 170, yf = mix(84, 234, ver);
  return sol() + R(84, 262, 312, 12, 'o', 2) + D(rd(98, ys, 284, 262 - ys), 'qs') + (t < .72 ? D(F, 'qm', `stroke="${C.ol}" stroke-width="3"`) : '') + (ver > 0 ? clip(F, D(rd(120, 60, 240, yf - 60), t > .68 ? froid(fr) : 'h', NT), ver < 1 ? D(rd(120, yf - 6, 240, 6), 'hl', NT) : '') + L(F, t > .72 ? C.n : 'ol', t > .72 ? 1.6 : 3) + (fr >= 1 ? Hx(F) : '') : '') + R(84, 70, 14, 204, 'o', 2) + R(382, 70, 14, 204, 'o', 2)
   + (sa > 0 && sa < 1 ? Array.from({ length: 40 }, (_, i) => O(104 + rnd(i) * 272, mix(20, ys, cyc(s * 1.3 + rnd(i + 4), 1)), 3, i % 2 ? 's' : 'sd', NT)).join('') : '')
   + (ver > 0 && ver < 1 ? Array.from({ length: 16 }, (_, i) => { const q = cyc(s * .8 + i / 16, 1), g = i % 2 ? 1 : -1; return O(240 + g * (40 + q * 90), yf - 10 - q * 60 + rnd(i) * 30, 2.4 + q * 2.4, 'e', `stroke="none" opacity="${n(.9 * (1 - q))}"`); }).join('') : '')
   + (t > .34 && t < .68 ? louche(240, 46, -62 * u(t, .34, .38) * (1 - u(t, .655, .675)), 84, t > .38 && t < .66) : '')
   + (t < .34 ? T(66, 40, 'mousse', 170, 134) + T(412, 40, 'sable sec', 368, Math.min(230, ys + 12)) : t < .72 ? T(66, 40, 'gaz', 150, 116) + T(420, 250, 'mousse', 320, 222) : T(400, 60, 'pièce', 320, 134));
 } });

P({ id: 'coquille', n: 'Moulage en coquille', a: 'permanent mold casting, par gravité', k: 1,
 q: 'Le moule est en métal, en deux moitiés. On verse, on ouvre, on recommence des milliers de fois.',
 d: 10, v: .45,
 s: [[0, 'La coquille, en fonte ou en acier, est chauffée et couverte d’un enduit protecteur.'], [.1, 'On ferme et on verse : le métal remplit la forme par son seul poids.'], [.42, 'Le métal du moule refroidit la pièce bien plus vite que du sable : le grain est plus fin, la pièce plus solide.'], [.6, 'On ouvre, et des éjecteurs poussent la pièce.'], [.82, 'La coquille se referme pour la pièce suivante.']],
 ex: 'Culasses, jantes, pistons, poignées, carters en aluminium',
 m: 'al cu fo', fo: 'mas cre', qt: 'mg', px: 2, ra: [2, 6], ou: 2,
 c: [['Masse', '100 g à 300 kg', 'kalp'], ['Épaisseur', '2 à 50 mm', 'kalp'], ['Quantité minimale', 'Environ 1 000 pièces', 'kalp'], ['Dépouille', 'Environ 2,5° dehors et 3,5° dedans, pour une petite hauteur', 'iso8062']],
 oui: ['Moule réutilisable, pièces régulières et saines', 'Plus précis et plus lisse que le sable'], non: ['Moule cher', 'Surtout l’aluminium et le cuivre : l’acier est trop chaud', 'Contre-dépouilles difficiles'],
 be: ['Place le plan de joint sur la plus grande section, et donne de la dépouille de chaque côté.', 'Évite les contre-dépouilles : sinon il faut un tiroir ou un noyau en sable.'],
 cf: [['sous-pression', 'Sous pression, un piston pousse le métal : parois plus fines, cadence bien plus haute.'], ['sable', 'Le sable coûte moins cher pour une petite quantité.']], src: 'kalp iso8062',
 dessin(t, s) {
  const cav = 'M240 34L262 34V92L300 100V126H270V178H312V214L240 220Z', cavG = 'M240 34H218V92L180 100V126H210V178H168V214L240 220Z', pi = 'M210 126H180V100L218 92H262L300 100V126H270V178H312V214L240 220L168 214V178H210Z', ouv = t < .1 ? 1 - u(t, .02, .1) : u(t, .6, .72) * (1 - u(t, .86, .97)), ver = U(t, .16, .4), fr = U(t, .42, .58), dx = ouv * 74, ej = u(t, .72, .84), P2 = t < .86;
  const demi = (g, c) => D(`M240 34V240H${240 + g * 130}V34Z`, 'o') + D(c, 'f') + [70, 130, 190, 226].map(y => O(240 + g * 104, y, 5.5, y % 20 ? 'e' : 'e')).join('');
  return sol() + R(40, 244, 400, 20, 'b', 3) + G(`translate(${n(-dx)} 0)`, demi(-1, cavG), R(80, 110, 30, 60, 'ov'), R(40, 126, 40, 28, 'bv')) + G(`translate(${n(dx)} 0)`, demi(1, cav), R(370, 110, 30, 60, 'ov'), R(400, 126, 40, 28, 'bv'))
   + (ver > 0 && P2 ? (t < .6 ? plein('M218 34H262V92L300 100V126H270V178H312V214L240 220L168 214V178H210V126H180V100L218 92Z', 222, 40, ver, fr) : G(`translate(0 ${n(ej * ej * 150)})`, op(1 - U(t, .82, .86), D('M218 40H262V92L300 100V126H270V178H312V214L240 220L168 214V178H210V126H180V100L218 92Z', 'p')))) : '')
   + (t > .1 && t < .43 ? louche(240, 26, -62 * u(t, .11, .15) * (1 - u(t, .4, .43)), 40 + (1 - ver) * 100, t > .155 && t < .405) : '')
   + (ouv > .1 && ouv < .95 ? (t < .1 || t > .85 ? V(70, 200, 104, 200) + V(410, 200, 376, 200) : V(104, 200, 70, 200) + V(376, 200, 410, 200)) : '')
   + T(84, 72, 'coquille en acier', 140 - dx * .4, 90) + (ouv < .3 ? T(404, 72, 'canal d’eau', 344, 70) : '') + (t > .74 && t < .84 ? T(400, 280, 'pièce') : '');
 } });

P({ id: 'basse-pression', n: 'Moulage basse pression', a: 'low pressure casting',
 q: 'Un peu d’air pousse doucement le métal vers le haut, dans le moule placé au-dessus du four.',
 d: 9, v: .45,
 s: [[0, 'Le moule est posé sur un four étanche. Un tube plonge dans l’aluminium liquide.'], [.1, 'De l’air à faible pression appuie sur le bain : le métal monte sans éclabousser.'], [.45, 'On garde la pression pendant que la pièce durcit : le tube la nourrit en métal.'], [.68, 'On coupe l’air. Le métal du tube redescend : presque rien n’est perdu.'], [.78, 'On ouvre et on sort la pièce.']],
 ex: 'Jantes de voiture, culasses, carters',
 m: 'al cu', fo: 'mas cre rev', qt: 'mg', px: 2, ou: 2,
 oui: ['Remplissage calme : peu de bulles et d’oxydes', 'Très peu de chutes'], non: ['Cadence plus lente que sous pression', 'Surtout l’aluminium'],
 be: ['Place les fortes épaisseurs près du tube, en bas : elles seront nourries en dernier.'],
 cf: [['sous-pression', 'Sous pression : très vite et très fort. Ici : lentement, avec un peu d’air.'], ['coquille', 'En coquille simple, on verse par le haut.']], src: 'gen',
 dessin(t, s) {
  const cav = 'M228 150H252V120H330V96H300V84H252V62H228V84H180V96H150V120H228Z', mo = U(t, .12, .42), fr = U(t, .46, .68), red = U(t, .69, .76), ouv = u(t, .79, .9), yn = mix(238, 208, 1 - mo * .6), pr = t > .1 && t < .69, tete = t < .69 ? mix(yn, 62, mo) : mix(150, yn, red), sort = u(t, .9, .99);
  return sol() + R(90, 168, 300, 104, 'b', 6) + R(110, 184, 260, 78, 'f', 3) + D(rd(111, yn, 258, 261 - yn), 'h', NT) + D(rd(111, yn, 258, 3), 'hl', NT) + R(80, 158, 320, 12, 'od', 2)
   + G(`translate(0 ${n(-ouv * 76)})`, D('M126 40H354V108H126Z M228 108H330V96H300V84H252V62H228V84H180V96H150V108Z', 'o', `fill-rule="evenodd" stroke="${C.n}" stroke-width="1.4"`)) + D('M126 108H354V158H254V120H330V108H150V120H226V158H126Z', 'o') + D(rd(226, 108, 28, 50), 'f', NT)
   + R(222, 158, 36, 96, 's', 2) + R(230, 150, 20, 104, 'f', 0, NT) + (mo > 0 ? clip('M230 256V150H228V120H150V96H180V84H228V62H252V84H300V96H330V120H252V150H250V256Z', D(rd(140, tete, 200, 200), 'h', NT), t > .46 ? D(rd(140, 60, 200, 72), froid(fr), NT) : '') : D(rd(230, yn, 20, 254 - yn), 'h', NT))
   + (t > .78 ? G(`translate(0 ${n(-sort * 36)})`, D('M150 120V96H180V84H228V62H252V84H300V96H330V120H252V132H228V120Z', 'p'), Hx('M150 120V96H180V84H228V62H252V84H300V96H330V120H252V132H228V120Z')) : '')
   + L('M390 200H440V150', 'od', 9) + (pr ? [150, 190, 290, 330].map((x, i) => V(x, 190 + va(s + i * .2, 1) * 3, x, yn - 2, 'e', 3)).join('') + [0, 1, 2].map(i => O(mix(440, 384, cyc(s + i / 3, 1)), 200, 3, 'e', NT)).join('') : '')
   + T(430, 138, 'air', 440, 152) + T(60, 146, 'four fermé', 96, 180) + T(76, 50, 'moule', 130, 60) + T(400, 246, 'aluminium liquide', 340, 250, 'm');
 } });

P({ id: 'sous-pression', n: 'Fonderie sous pression', a: 'die casting, HPDC', k: 1,
 q: 'Un piston injecte le métal liquide dans un moule en acier, en une fraction de seconde.',
 d: 10, v: .4,
 s: [[0, 'Le moule est fermé et serré par une presse très puissante. On verse une dose de métal dans le conteneur.'], [.2, 'Le piston avance, puis accélère d’un coup : le métal remplit la forme avant de refroidir.'], [.36, 'Le piston garde la pression pendant que la pièce durcit, contre un moule refroidi à l’eau.'], [.58, 'Le moule s’ouvre, des éjecteurs poussent la pièce.'], [.8, 'On pulvérise un produit de démoulage et on referme : la pièce suivante commence.']],
 ex: 'Carters de réducteurs, boîtiers, radiateurs, pièces de portières, corps de perceuses',
 m: 'al cu', fo: 'cre int mas', qt: 'g', px: 2, ra: [1, 2.8], ou: 3,
 c: [['Quantité minimale', 'Environ 10 000 pièces', 'kalp'], ['Épaisseur', '0,5 à 12 mm', 'kalp'], ['Pression', '10 à 175 MPa', 'wk:Die_casting'], ['Métaux', 'Zinc (vers 400 °C), aluminium (vers 660 °C), magnésium', 'wk:Die_casting']],
 oui: ['Parois fines, détails, belle surface', 'Très rapide : la pièce est presque finie'], non: ['Moule très cher', 'De l’air reste piégé : la pièce supporte mal le soudage et la trempe', 'Pas pour l’acier ni la fonte'],
 be: ['Vise une paroi régulière et raidis avec des nervures plutôt qu’en épaississant.', 'Dépouille sur toutes les faces, congés partout, plan de joint simple.', 'Prévois où appuieront les éjecteurs : ils laissent une marque ronde.'],
 cf: [['coquille', 'En coquille, le métal descend par son poids : moule moins cher, parois plus épaisses.'], ['injection', 'La même idée avec du plastique, bien moins chaud.']],
 li: [['materiaux/index.html', 'Alliages d’aluminium de fonderie']], src: 'kalp wk:Die_casting cam etb',
 dessin(t, s) {
  const cav = 'M206 70H222V108H250V122H222V168H250V182H222V214H206Z', ferm = t < .58 ? 0 : t < .8 ? u(t, .58, .68) : 1 - u(t, .88, .97), dx = -ferm * 104, lent = U(t, .2, .3), vite = U(t, .3, .345), xp = t < .2 ? 442 : t < .88 ? mix(mix(442, 372, lent), 272, vite) : mix(272, 442, u(t, .88, .96)), dose = U(t, .06, .18), fr = U(t, .36, .56), ej = u(t, .68, .77), yn = 218, rempl = vite;
  const mo = D(`M92 48H222V108H222V122V168V182V234H92Z M206 70V214H222V70Z`, 'o', `fill-rule="evenodd" stroke="${C.n}" stroke-width="1.4"`);
  const chute = u(t, .77, .84);
  return sol() + R(20, 244, 440, 22, 'b', 3) + R(264, 48, 64, 186, 'od') + D('M222 48H264V234H222V214V182H250V168H222V122H250V108H222Z', 'o') + [66, 90, 146, 204].map(y => O(244, y - 4, 4.6, 'e')).join('')
   + D(rd(222, 190, 42, 24), 'f', NT) + R(258, 186, 178, 34, 'ov') + R(258, 192, 184, 22, 'f', 0, NT) + R(330, 184, 22, 10, 'f', 0, NT) + (t < .36 && dose > 0 ? D(rd(t < .3 ? 259 : 259, mix(214, t < .2 ? 206 : mix(206, 192, lent), dose), Math.max(0, xp - 259), 214 - mix(214, t < .2 ? 206 : mix(206, 192, lent), dose)), 'h', NT) + D(rd(258, 214, 184, 10), 'o', NT) + L('M258 214H436', C.n, 1.4) : '')
   + G(`translate(${n(dx)} 0)`, mo, [66, 90, 146, 196].map(y => O(170, y, 4.6, 'e')).join(''), R(40, 60, 52, 160, 'bv', 3), R(-140, 118, 180, 44, 'ov'), R(62, 90, 8, 100, 'od'), [88, 194].map(y => R(70, y - 4, 136 + ej * 34, 8, 'ol')).join(''))
   + (t < .5 && ferm === 0 ? '' : '') + (rempl > 0 && t < .86 ? G(`translate(${n(dx + ej * 34 + (t > .77 ? 0 : 0))} ${n(chute * chute * 170)})`, op(1 - U(t, .83, .86), clip(cav + 'M206 190H272V214H206Z', D(rd(200, 214 - rempl * 150, 80, 160), t > .36 ? froid(fr) : 'h', NT)), fr >= 1 ? L('M206 70H222V108H250V122H222V168H250V182H222V190H272V214H206Z', C.n, 1.4) + Hx('M206 70H222V108H250V122H222V168H250V182H222V190H272V214H206Z') : '')) : '')
   + R(xp, 193, 20, 20, 'od') + R(xp + 20, 197, 120, 12, 'ov') + (t > .02 && t < .19 ? louche(341, 150, -58 * u(t, .03, .06) * (1 - u(t, .165, .185)), 196, t > .06 && t < .17) : '')
   + (t > .2 && t < .5 ? V(470, 176, 424, 176) : '') + (ferm > .05 && ferm < .98 ? (t < .75 ? V(150, 30, 100, 30) : V(100, 30, 150, 30)) : '')
   + (t > .8 && t < .88 ? Array.from({ length: 24 }, (_, i) => { const q = cyc(s * 2 + i / 24, 1); return O(mix(170, 214, q) , 60 + rnd(i) * 150, 2, 'e', NT); }).join('') : '')
   + (ferm > .05 && ferm < .98 ? '' : T(100, 28, 'moitié mobile', 140 + dx, 60)) + T(292, 34, 'moitié fixe', 292, 52) + T(420, 252, 'piston', Math.min(460, xp + 10), 206) + (ej > .3 && t < .84 ? T(130, 288, 'éjecteurs', 150 + dx * .5, 200) : '');
 } });

P({ id: 'centrifuge', n: 'Coulée centrifuge', a: 'centrifugal casting',
 q: 'Le moule tourne vite : le métal liquide se plaque contre la paroi et forme un tube, sans noyau.',
 d: 9, v: .45,
 s: [[0, 'Un moule cylindrique est lancé à grande vitesse sur des galets.'], [.12, 'On verse le métal à l’intérieur. La force centrifuge l’étale en couche régulière.'], [.5, 'Les impuretés, plus légères, restent vers le centre. L’extérieur est très sain.'], [.72, 'On arrête et on tire le tube. Le trou s’est formé tout seul.']],
 ex: 'Tuyaux en fonte, chemises de moteurs, couronnes en bronze, rouleaux',
 m: 'fo ac ix al cu', fo: 'rev cre', qt: 'pmg', px: 1, ra: [2, 10], ou: 2,
 c: [['Vitesse', '300 à 3 000 tr/min', 'wk:Centrifugal_casting_(industrial)'], ['Paroi', '2,5 à 125 mm', 'wk:Centrifugal_casting_(industrial)'], ['Quantité', '10 à 10 000 pièces', 'kalp']],
 oui: ['Métal très sain, sans noyau ni masselotte'], non: ['Seulement des formes rondes et creuses', 'Le trou n’est pas précis : à usiner'],
 be: ['Commande un tube centrifugé pour une grande bague en bronze : moins de copeaux que dans une barre pleine.'],
 cf: [['rotomoulage', 'Le rotomoulage tourne lentement : c’est la gravité qui étale le plastique, pas la force centrifuge.']], src: 'wk:Centrifugal_casting_(industrial) kalp',
 dessin(t, s) {
  const a = s * 3.2 * (t < .7 ? 1 : 1 - U(t, .7, .78)), k = U(t, .14, .46), e = k * 22, fr = U(t, .5, .7), so = u(t, .8, .98), f = t > .5 ? froid(fr) : 'h', tour = t < .74, y1 = 100, y2 = 206, xg = 110, xd = 384;
  const tube = R(xg, y1 + 16 + e, xd - xg, y2 - y1 - 32 - 2 * e, t > .5 ? te('#7a2f14', 'pf', fr) : '#7a2f14', 0, NT) + R(xg, y1 + 16, xd - xg, e, f, 0, fr >= 1 ? undefined : NT) + R(xg, y2 - 16 - e, xd - xg, e, f, 0, fr >= 1 ? undefined : NT) + (fr >= 1 ? Hx(rd(xg, y1 + 16, xd - xg, e) + rd(xg, y2 - 16 - e, xd - xg, e)) : D(rd(xg, y1 + 14 + e, xd - xg, 3) + rd(xg, y2 - 17 - e, xd - xg, 3), 'hl', NT));
  return sol() + R(xg, y1 + 16, xd - xg, y2 - y1 - 32, 'f', 0, NT) + Z(xg, y1 + 16, xd - xg, y2 - y1 - 32, -a, 6, C.b, 2) + (k > 0 && so <= 0 ? tube : '') + (so > 0 ? G(`translate(${n(so * 86)} 0)`, tube) : '')
   + RC(xg - 8, y1, xd - xg + 16, 16, 'o') + RC(xg - 8, y2 - 16, xd - xg + 16, 16, 'o') + [150, 344].map(x => R(x - 16, y2, 32, 34, 'ov', 2) + Z(x - 16, y2, 32, 34, -a * 3, 5) + R(x - 5, y2 + 34, 10, 34, 'b')).join('')
   + (t > .08 && t < .5 ? D('M20 128H46L50 140H170V150H44L20 142Z', 'od') + (k > 0 && k < 1 ? L('M34 60V136', 'h', 8) + L('M44 142H172Q190 142 192 170', 'h', 6) + H(192, 176, 18) : '') : '')
   + (tour ? W(248, y1 - 18, 46, 200, 350, 'm', 13) : V(400, 153, 452, 153)) + T(472, 82, 'moule qui tourne', 370, y1 + 6, 'e') + (t > .08 && t < .5 ? T(76, 116, 'goulotte', 110, 144) : '') + (t > .46 ? T(248, 156, so > 0 ? '' : 'le trou se fait tout seul') : '') + (so > .3 ? T(240, 250, 'tube', 240 + so * 40, y2 - 26) : '');
 } });

P({ id: 'coulee-continue', n: 'Coulée continue', a: 'continuous casting',
 q: 'L’acier liquide entre par le haut et ressort en barre sans fin par le bas : c’est la naissance de presque tous nos profilés.',
 d: 9, v: .5,
 s: [[0, 'La poche d’acier liquide alimente un bac, le répartiteur, qui règle le débit.'], [.12, 'Dans un moule en cuivre refroidi à l’eau, une peau solide se forme en quelques secondes.'], [.35, 'Des rouleaux tirent la barre et la courbent. Des jets d’eau finissent de la durcir jusqu’au cœur.'], [.7, 'Un chalumeau coupe la barre à longueur sans l’arrêter. Elle partira au laminoir.']],
 ex: 'Brames, billettes et blooms : la matière première des tôles, poutres et barres',
 m: 'ac ix al cu', fo: 'pro', qt: 'g', px: 1, ou: 3,
 c: [['Brame courante', '180 à 250 mm d’épaisseur, jusqu’à 12 m de long', 'wk:Continuous_casting'], ['Vitesse', 'Jusqu’à 1,4 m/min', 'wk:Continuous_casting']],
 oui: ['Production énorme, matière régulière, peu de chutes'], non: ['Réservé aux aciéries et aux fonderies de métal'],
 be: ['Tu ne dessineras pas pour ce procédé, mais tes tôles et tes barres en viennent.'],
 cf: [['laminage', 'La barre coulée est ensuite amincie au laminoir.'], ['extrusion', 'L’extrusion pousse une matière pâteuse, la coulée part du liquide.']], src: 'wk:Continuous_casting',
 dessin(t, s) {
  const k = U(t, .1, .62), a = s * 26, Rr = 132, cx = 300, cy = 112, lon = Rr * PI / 2, tot = 26 + lon + 190, av = k * tot, seg = [];
  const pos = d => { if (d < 26) return [cx - Rr, 86 + d, 90]; d -= 26; if (d < lon) { const b = d / Rr; return [cx - Rr * Math.cos(b), cy + Rr * Math.sin(b), 90 - b * 180 / PI]; } return [cx + d - lon, cy + Rr, 0]; };
  for (let d = 0; d < av; d += 9) { const [x, y] = pos(d), [x2, y2] = pos(Math.min(av, d + 10)); seg.push(`<path d="M${n(x)} ${n(y)}L${n(x2)} ${n(y2)}" stroke="${froid(Math.min(1, d / 330))}" stroke-width="26"/>`); if (d < 210) seg.push(`<path d="M${n(x)} ${n(y)}L${n(x2)} ${n(y2)}" stroke="${C.hl}" stroke-width="${n(20 * (1 - d / 210))}"/>`); }
  const co = t > .7 ? cyc((t - .7) / .3 * 2, 1) : 0, xt = 366 + co * 54;
  return sol(286) + seg.join('') + D('M96 6H240V36L226 46H182L176 62H160L154 46H110L96 36Z', 'b') + D('M106 8H230V32L220 38H116L106 32Z', 'h', NT) + D('M118 58H218V80H178V88H158V80H118Z', 'b') + D('M124 62H212V74H124Z', 'h', NT) + L('M168 40V92', 'h', 6)
   + R(142, 84, 12, 46, '#d98b4a') + R(182, 84, 12, 46, '#d98b4a') + [92, 104, 116].map(y => O(137, y, 3.4, 'e') + O(199, y, 3.4, 'e')).join('')
   + [15, 32, 49, 66, 82].map(b => [Rr - 24, Rr + 24].map(r => { const x = cx - r * Math.cos(b * PI / 180), y = cy + r * Math.sin(b * PI / 180); return O(x, y, 9.5, 'o') + G(`translate(${n(x)} ${n(y)}) rotate(${n((r > Rr ? 1 : -1) * a * 6)})`, L('M-7 0H7', 'od', 2.4)); }).join('')).join('') + [320, 348, 412, 444, 472].map(x => O(x, 268, 9.5, 'o') + G(`translate(${x} 268) rotate(${n(a * 6)})`, L('M-7 0H7', 'od', 2.4))).join('') + O(330, 220, 9.5, 'o')
   + [24, 41, 58].map(b => { const x = cx - (Rr - 36) * Math.cos(b * PI / 180), y = cy + (Rr - 36) * Math.sin(b * PI / 180), q = cyc(s * 2 + b, 1); return k > .3 ? L(`M${n(x)} ${n(y)}L${n(x - 14 * Math.cos(b * PI / 180) * (.5 + q / 2))} ${n(y + 14 * Math.sin(b * PI / 180) * (.5 + q / 2))}`, 'e', 3) : ''; }).join('')
   + (t > .66 ? R(xt - 6, 176, 12, 34, 'b', 2) + D(`M${n(xt - 6)} 210h12l-4 12h-4Z`, 'o') + (co < .8 ? L(`M${n(xt)} 222V${n(231 + co * 30)}`, 'hl', 3) + X(xt, 240, s, { k: 10, dir: 90, ouv: 70, l: 24, g: 10 }) : '') + L(`M${n(xt)} 231v${n(26 * co)}`, 'f', 2.4) : '')
   + V(420, 200, 456, 200) + T(352, 28, 'poche d’acier liquide', 224, 22) + T(292, 76, 'répartiteur', 212, 68) + T(66, 112, 'moule en cuivre', 144, 112) + T(70, 220, 'rouleaux', 176, 214) + (t > .66 ? T(414, 160, 'chalumeau', xt, 180) : '');
 } });

P({ id: 'thixomoulage', n: 'Moulage à l’état pâteux et forgeage liquide', a: 'thixomoulage, squeeze casting',
 q: 'On presse un métal à moitié fondu, mou comme du beurre : la pièce est plus dense qu’une pièce coulée.',
 d: 8, v: .5,
 s: [[0, 'Un lopin est chauffé juste ce qu’il faut : des grains encore solides nagent dans du métal liquide.'], [.25, 'Au repos il tient debout ; dès qu’on le pousse, il coule. C’est la thixotropie, comme pour le ketchup.'], [.4, 'Une presse l’écrase dans la forme, calmement, sans enfermer d’air.'], [.8, 'La pièce est dense : on peut la tremper ou la souder, ce que la fonderie sous pression permet mal.']],
 ex: 'Bras de suspension, étriers de frein, boîtiers en magnésium',
 m: 'al cu', fo: 'mas cre', qt: 'g', px: 2, ou: 3,
 c: [['Part solide', '30 à 65 %', 'wk:Semi-solid_metal_casting']],
 oui: ['Pièces solides et étanches, moule moins chaud donc plus durable'], non: ['Température à tenir très finement', 'Peu d’alliages conviennent'],
 be: ['Une alternative à la forge quand la forme est trop compliquée pour elle.'],
 cf: [['sous-pression', 'Sous pression, le métal est entièrement liquide.'], ['estampage', 'À la forge, il est entièrement solide.']], src: 'wk:Semi-solid_metal_casting',
 dessin(t, s) {
  const ch = u(t, .02, .22), tr = u(t, .25, .36), k = u(t, .42, .62), fr = U(t, .64, .78), ouv = u(t, .82, .96), yp = t < .42 ? 40 : mix(mix(40, 150, k), 40, ouv), h = 62;
  const cavB = 'M170 262V236H140V200H188V218H292V200H340V236H310V262Z', cx = mix(74, 240, tr), cy = mix(200, 218, tr) - Math.sin(tr * PI) * 90, etale = U(t, .5, .62);
  const pi = 'M140 236V178H188V196H292V178H340V236H310V250H170V236Z';
  return sol() + R(30, 232, 88, 40, 'b', 3) + (tr < 1 ? [150, 172, 194, 216].map(y => O(44, y, 6, 'h') + O(104, y, 6, 'h')).join('') : [150, 172, 194, 216].map(y => O(44, y, 6, '#8a5a34') + O(104, y, 6, '#8a5a34')).join(''))
   + D('M120 178H140V236H170V250H310V236H340V178H360V270H120Z', 'o') + (t < .5 ? R(cx - 22, cy - h + (t > .42 ? U(t, .42, .5) * 24 : 0), 44 + (t > .42 ? U(t, .42, .5) * 60 : 0), h - (t > .42 ? U(t, .42, .5) * 24 : 0), te('p', 'h', ch), 6, t > .42 ? `stroke="${C.n}" transform="translate(${n(-U(t, .42, .5) * 30)} ${tr >= 1 ? 32 : 0})"` : `stroke="${C.n}" ${tr > 0 ? `transform="translate(0 ${n(tr * 32)})"` : ''}`) : plein(pi, 250, 178, .45 + .55 * etale, fr)) + (fr >= 1 ? L(pi, C.n, 1.4) + Hx(pi) : '')
   + R(190, yp - 150, 100, 96, 'bh', 3) + D(`M150 ${n(yp - 54)}H330V${n(yp + 28)}H292V${n(yp + 46)}H188V${n(yp + 28)}H150Z`, 'o')
   + (t > .4 && t < .64 ? V(400, 50, 400, 110) : '')
   + `<circle cx="410" cy="196" r="50" fill="${C.h}" stroke="#fff" stroke-width="2.4"/>` + clip('M362 196a48 48 0 1 0 96 0a48 48 0 1 0 -96 0Z', Array.from({ length: 22 }, (_, i) => { const x = 366 + (i % 5) * 22 + rnd(i) * 8 + Math.sin(s + i) * 2, y = 152 + Math.floor(i / 5) * 22 + rnd(i + 5) * 8; return E(x, y, 9 + rnd(i) * 3, 8 + rnd(i + 2) * 3, '#b0584a'); }).join(''))
   + T(410, 268, 'grains solides', 410, 214) + (t < .3 ? T(74, 128, 'lopin chauffé', 74, 146) : '') + T(240, 292, 'moule') ;
 } });
}
