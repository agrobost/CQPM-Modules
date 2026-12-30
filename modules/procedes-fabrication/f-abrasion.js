/* f-abrasion.js — user la surface avec des grains durs : les procédés de finition de précision. */
{ const { C, n, R, O, E, D, L, G, NT, op, Hx, DC, RC, rd, U, u, mix, cyc, va, rnd, PI, pol, V, W, T, Z, Zv, H, X, Q, cop, dents, vis, boulon, sol } = window.K;
const P = o => window.PROCEDES.push(Object.assign({ f: 'abrasion' }, o));
/* une meule vue de face : grains semés, qui tournent */
const meule = (x, y, r, a, r0 = 22) => O(x, y, r, 'o') + G(`translate(${n(x)} ${n(y)}) rotate(${n(a)})`, Array.from({ length: 70 }, (_, i) => { const q = rnd(i) * 360, z = r0 + 8 + (r - r0 - 11) * Math.sqrt(rnd(i + 90)), [px, py] = pol(0, 0, z, q); return `<circle cx="${n(px)}" cy="${n(py)}" r="${n(1.6 + rnd(i + 5) * 1.6)}" fill="${i % 3 ? C.od : C.ol}"/>`; }).join('')) + `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r - 1.5)}" fill="none" stroke="${C.ol}" stroke-width="3" stroke-dasharray="3 4" stroke-dashoffset="${n(-a * r * PI / 180)}"/>` + O(x, y, r0, 'b') + O(x, y, r0 * .4, 'ol');

P({ id: 'rectification', n: 'Rectification', a: 'grinding', k: 1,
 q: 'Une meule enlève quelques centièmes de millimètre : on gagne la cote exacte et une surface lisse, même sur de l’acier trempé.',
 d: 8, v: .45,
 s: [[0, 'La pièce est déjà usinée, et souvent trempée. Il lui reste une petite surépaisseur.'], [.06, 'La meule tourne très vite. Chacun de ses grains est un outil minuscule, qui arrache un copeau très fin.'], [.3, 'La table va et vient dessous. L’arrosage empêche la surface de chauffer et de se détremper.'], [.9, 'À la fin, on repasse sans descendre : les étincelles s’éteignent, la surface est plane et lisse.']],
 ex: 'Portées de roulements, glissières, outils, arbres trempés, cales',
 m: 'ac ix fo du ce ti', fo: 'mas rev', qt: 'upmg', px: 4, ra: [.13, 1.7], ou: 0,
 c: [['Précision', 'IT 5 à 7', 'tol'], ['Trois variantes', 'Plane, cylindrique, ou sans centre pour des petits axes en série']],
 oui: ['Très précis, sur des matières trop dures pour une fraise', 'Surface lisse, prête pour un roulement ou un joint'], non: ['Lent : on n’enlève que quelques centièmes à la fois', 'Trop chaude, la surface se détrempe ou se fissure'],
 be: ['Prévois une gorge au pied d’un épaulement : la meule a un bord arrondi et doit pouvoir sortir.', 'Ne rectifie que les surfaces qui servent : écris-le sur elles seulement.', 'Laisse une surépaisseur avant traitement thermique : la pièce se déforme un peu à la trempe.'],
 cf: [['tournage', 'Le tournage dur atteint parfois la même cote, sans meule.'], ['pierrage', 'Pour l’intérieur d’un cylindre long, on finit par pierrage.']],
 li: [['tolerances-geometriques/index.html#etats-choisir', 'Choisir un état de surface']], src: 'etb tol',
 dessin(t, s) {
  const N = 6, k = U(t, .04, .94) * N, dir = Math.floor(k) % 2, q = k % 1, x = dir ? mix(150, -150, u(q, 0, 1)) : mix(-150, 150, u(q, 0, 1)), nb = Math.min(5, Math.floor(k)), h = 200 - 9 + 0, yT = 176 + nb * 1.8, r = 74, cy = yT - r, xm = 240, act = t > .04 && t < .94, X0 = 240 + x - 130, X1 = 240 + x + 130;
  const cp = Math.max(X0, Math.min(X1, xm)), haut = yT - 1.8, sur = xm > X0 && xm < X1;
  const top = !act ? `M${X0} ${n(t < .5 ? 176 : yT)}H${X1}` : dir ? `M${n(X0)} ${n(haut)}H${n(cp)}V${n(yT)}H${n(X1)}` : `M${n(X0)} ${n(yT)}H${n(cp)}V${n(haut)}H${n(X1)}`;
  return sol() + R(30, 242, 420, 30, 'b', 3) + R(240 + x * .92 - 190, 222, 380, 20, 'o', 3) + D(top + 'V222H' + n(X0) + 'Z', 'p') + Hx(top + 'V222H' + n(X0) + 'Z')
   + R(204, 0, 72, cy - 40 > 0 ? cy : 10, 'b', 4) + meule(xm, cy, r, s * 520)
   + G(`translate(${xm + 82} ${n(cy + 14)}) rotate(38)`, R(-9, -52, 18, 44, 'od', 2), D('M-9 -8L-5 6H5L9 -8Z', 'o')) + (act ? Array.from({ length: 10 }, (_, i) => { const z = cyc(s * 2 + i / 10, 1), xx = mix(xm + 76, xm + 6, z) + (rnd(i) - .5) * 10, yy = mix(cy + 26, yT - 4, z); return O(xx, yy, 2.6 - z, 'e', NT); }).join('') : '')
   + (act && sur ? H(xm, yT, 16, .8) + X(xm, yT - 2, s, { k: 16, dir: 172, ouv: 26, l: 120, g: 10, v: 3 }) : '')
   + W(xm, cy, r + 13, -150, -60) + V(240 + (dir ? 40 : -40), 258, 240 + (dir ? -40 : 40), 258)
   + T(120, 60, 'meule', xm - 52, cy - 30) + T(392, 74, 'arrosage', xm + 100, cy - 18) + T(Math.max(70, X0 + 44), 206, 'pièce') ;
 } });

P({ id: 'pierrage', n: 'Pierrage', a: 'honing, honage',
 q: 'Des pierres fines tournent et montent dans un trou : il devient parfaitement cylindrique, avec des rayures croisées qui retiennent l’huile.',
 d: 8, v: .5,
 s: [[0, 'L’alésage est déjà presque à la cote. Il reste des bosses et des stries du passage précédent.'], [.08, 'Le rodoir s’ouvre et plaque ses pierres contre la paroi. Il tourne et monte en même temps.'], [.45, 'Les rayures se croisent : ce quadrillage garde un film d’huile sous les segments d’un piston.'], [.92, 'Le trou est rond et droit sur toute sa longueur.']],
 ex: 'Cylindres de moteurs, corps de vérins, tubes hydrauliques',
 m: 'ac fo al du', fo: 'mas', qt: 'upmg', px: 4, ra: [.13, .9], ou: 1,
 c: [['Matière enlevée', 'Quelques centièmes à un dixième de millimètre par opération', 'sme'], ['Précision de forme', 'Mieux que 1 µm sur une machine bien réglée', 'sme']],
 oui: ['Corrige la rondeur et la rectitude', 'Quadrillage qui garde l’huile'], non: ['Ne corrige pas la position du trou : l’outil suit le trou existant'],
 be: ['Fais déboucher l’alésage, ou laisse une gorge au fond : les pierres doivent dépasser un peu à chaque bout.', 'Tiens la position du trou avant : le pierrage ne la rattrape pas.'],
 cf: [['rectification', 'La rectification corrige aussi la position du trou.'], ['rodage', 'Le rodage se fait surface contre surface, avec une pâte.']], src: 'sme etb',
 dessin(t, s) {
  const k = U(t, .08, .92), am = va(s, 2.2), y = t < .08 ? mix(-90, 10, u(t, 0, .08)) : t > .92 ? mix(10 + am * 60, -100, u(t, .92, 1)) : 10 + am * 60, ouv = t > .08 && t < .92 ? 6 : 0, xg = 164, xd = 316, a = s * 1.1, nr = Math.floor(k * 22);
  let ray = ''; for (let i = 0; i < nr; i++) { const y0 = 84 + (i * 37) % 170, m = i % 2 ? 1 : -1; ray += `M${xg} ${y0}L${xd} ${y0 + m * 58}`; }
  return R(xg, 80, xd - xg, 192, 'pf') + `<clipPath id="k-pier"><rect x="${xg}" y="80" width="${xd - xg}" height="192"/></clipPath><g clip-path="url(#k-pier)">${L(ray, 'pl', 1.4, 'opacity=".75"')}${k < .4 ? Array.from({ length: 9 }, (_, i) => L(`M${xg} ${92 + i * 21}H${xd}`, 'p', 3, `opacity="${n(.6 * (1 - k / .4))}"`)).join('') : ''}</g>` + RC(84, 80, 80, 192, 'p') + RC(316, 80, 80, 192, 'p')
   + G(`translate(240 ${n(y)})`, R(-9, -40, 18, 110, 'oh'), R(-46, 62, 92, 132, 'bh', 10), Zv(-46, 62, 92, 132, a, 3, C.od, 3), [-1, 1].map(q => { const xx = q > 0 ? 46 + ouv + 8 : -46 - ouv - 24; return R(xx, 72, 16, 112, 's', 3) + Array.from({ length: 16 }, (_, i) => `<circle cx="${n(xx + 3 + rnd(i) * 10)}" cy="${n(76 + rnd(i + 30) * 104)}" r="1.5" fill="${C.ol}"/>`).join('') + (ouv ? R(q > 0 ? 44 : -44 - ouv - 10, 88, ouv + 10, 8, 'o') + R(q > 0 ? 44 : -44 - ouv - 10, 156, ouv + 10, 8, 'o') : ''); }).join(''))
   + W(240, 40, 36, 160, 20, 'm', 10) + V(424, am > .5 ? 100 : 170, 424, am > .5 ? 170 : 100)
   + T(96, 60, 'pierre abrasive', xg + 14, Math.max(y + 100, 84)) + T(410, 236, 'cylindre', 380, 220) + (k > .3 ? T(240, 290, 'rayures croisées', 290, 258) : '');
 } });

P({ id: 'rodage', n: 'Rodage et superfinition', a: 'lapping, superfinishing',
 q: 'La pièce glisse sur un plateau couvert de pâte abrasive : plus aucune bosse, un plan presque parfait.',
 d: 8, v: .5,
 s: [[0, 'Entre la pièce et le plateau, on étale une pâte : de l’huile et des grains très fins, qui roulent.'], [.1, 'La pièce tourne sur le plateau qui tourne aussi. Le trajet ne se répète jamais : les défauts s’usent partout également.'], [.55, 'Les sommets disparaissent les premiers. La surface devient plane, puis brillante.'], [.9, 'Deux faces ainsi rodées sont étanches sans joint, et collent presque l’une à l’autre.']],
 ex: 'Faces de garnitures étanches, sièges de soupapes, cales étalons, billes de roulements',
 m: 'ac ix du ce ve', fo: 'mas', qt: 'upmg', px: 4, ra: [.04, .45], ou: 1,
 c: [['Précision', 'IT 4 à 7', 'tol'], ['Superfinition', 'Une pierre très fine oscille sur un arbre qui tourne : Ra autour de 0,04 à 0,2 µm', 'etb']],
 oui: ['Les surfaces les plus planes et les plus lisses de la mécanique'], non: ['Très lent, réservé aux petites surfaces qui en ont besoin'],
 be: ['Demande une planéité et un Ra, avec le sens de la fonction : étanchéité ou glissement.', 'Garde la surface à roder en saillie : elle doit toucher le plateau en premier.'],
 cf: [['polissage', 'Le polissage fait briller, sans corriger la forme.']], src: 'tol etb',
 dessin(t, s) {
  const k = U(t, .1, .9), a = s * 55, ax = 158 + 12 * Math.sin(s * 1.2), h = 15 * (1 - k) ** 1.4; let d = 'M300 118H456V208'; for (let i = 0; i <= 26; i++) { const x = 456 - i * 6, b = (.35 + .65 * rnd(i + 4)) * h * (i % 2 ? 1 : .2); d += `L${x} ${n(206 - h + b)}`; } d += 'Z';
  return O(150, 156, 118, 'o') + [40, 62, 84, 106].map(r => `<circle cx="150" cy="156" r="${r}" fill="none" stroke="${C.od}" stroke-width="1.6"/>`).join('') + G(`translate(150 156) rotate(${n(a)})`, [0, 1, 2, 3, 4, 5].map(i => { const [x, y] = pol(0, 0, 112, i * 60), [z, w] = pol(0, 0, 26, i * 60); return L(`M${n(z)} ${n(w)}L${n(x)} ${n(y)}`, 'od', 1.6); }).join('')) + O(150, 156, 20, 'b')
   + G(`rotate(${n(a * .1)} 150 156)`, O(ax - 158 + 150, 86, 42, 'p'), G(`translate(${n(ax - 8)} 86) rotate(${n(-a * 2.1)})`, O(0, 0, 42, 'p'), O(0, 0, 14, 'pf'), O(26, 0, 6, 'pf'), O(-13, 22, 6, 'pf'), O(-13, -22, 6, 'pf')))
   + R(288, 34, 180, 246, 'f', 12, `stroke="${C.m}" stroke-width="2.4"`) + DC(d, 'p') + Array.from({ length: 15 }, (_, i) => { const x = 294 + ((i * 23 + s * 26) % 168), y = 211 + rnd(i) * 5; return G(`translate(${n(x)} ${n(y)}) rotate(${n(s * 200 + i * 40)})`, D('M-5 -3L1 -6L6 0L2 5L-5 4Z', 'ol')); }).join('') + R(290, 222, 176, 56, 'o', 0) + L('M288 34H468', 'f', 0)
   + L('M212 108L288 60', 'm', 1.6, 'stroke-dasharray="5 5" opacity=".7"') + `<circle cx="206" cy="112" r="9" fill="none" stroke="#fff" stroke-width="2"/>` + W(150, 156, 126, 100, 150) + V(330, 134, 390, 134)
   + T(378, 58, 'vu de très près') + T(378, 172, 'pièce') + T(378, 256, 'plateau') + T(70, 290, 'plateau', 92, 250) + T(56, 32, 'pièce', 116, 74);
 } });

P({ id: 'polissage', n: 'Polissage', a: 'polishing, électropolissage', k: 1,
 q: 'Un disque souple et une pâte de plus en plus fine font briller la surface.',
 d: 8, v: .55,
 s: [[0, 'On part d’une surface régulière. Un polissage n’efface pas un coup d’outil profond.'], [.1, 'Une bande ou un disque de tissu, chargé de pâte, frotte la surface. On passe d’un grain grossier à un grain fin.'], [.5, 'Chaque grain efface les rayures du précédent. Sauter une étape laisse des traces visibles.'], [.9, 'La surface réfléchit comme un miroir. La cote, elle, n’est pas maîtrisée au centième.']],
 ex: 'Moules à plastique, robinetterie, inox alimentaire, bijoux, prothèses',
 m: 'ac ix al cu ti du', fo: 'mas coq tol', qt: 'upmg', px: 2, ra: [.1, .5], ou: 0,
 c: [['Électropolissage', 'La pièce est plongée dans un acide et parcourue par un courant : les pics se dissolvent en premier. Ra 0,1 à 0,9 µm', 'etb']],
 oui: ['Aspect, nettoyage facile, moins d’amorces de fissures'], non: ['Souvent à la main, donc cher', 'Arrondit les arêtes et mange un peu de cote'],
 be: ['Précise où polir. Une face cachée n’en a pas besoin.', 'Évite les angles rentrants : le disque n’y entre pas.', 'Donne un Ra, pas seulement « poli miroir ».'],
 cf: [['rodage', 'Le rodage corrige la forme, le polissage seulement l’aspect.'], ['tribofinition', 'En série, on peut polir toutes les pièces ensemble dans une cuve.']], src: 'etb',
 dessin(t, s) {
  const k = U(t, .08, .9), x = 90 + 300 * k, r = 66, y = 214; const rayures = Array.from({ length: 34 }, (_, i) => { const a = 62 + i * 10.5; return a > x - 4 ? L(`M${n(a)} ${y + 6}l${n(6 + rnd(i) * 7)} ${n(20 + rnd(i + 9) * 24)}`, 'pd', 1.8, 'opacity=".9"') : ''; }).join('');
  return sol() + R(40, 262, 400, 10, 'b') + D(`M50 ${y}H430V262H50Z`, 'p') + rayures + (k > 0 ? D(`M50 ${y}H${n(x)}V262H50Z`, 'pl') + [0, 1, 2].map(i => { const a = 90 + i * 84 + 8 * Math.sin(s); return a < x - 24 ? D(`M${n(a)} ${y + 3}h14l-22 42h-14Z`, 'm', 'stroke="none" opacity=".75"') : ''; }).join('') : '')
   + (t < .95 ? G(`translate(${n(x)} ${y - r + 3})`, O(0, 0, r, 's'), G(`rotate(${n(s * 460)})`, Array.from({ length: 28 }, (_, i) => { const [a, b] = pol(0, 0, r - 2, i * 360 / 28), [c, d] = pol(0, 0, 26, i * 360 / 28 + 14); return L(`M${n(a)} ${n(b)}Q${n(a * .6 + 6)} ${n(b * .6)} ${n(c)} ${n(d)}`, '#d9cfb8', 2.2, 'opacity=".8"'); }).join('')), O(0, 0, 22, 'b'), O(0, 0, 8, 'ol')) : '')
   + (t < .95 ? W(x, y - r, r + 13, -140, -50) + V(x - 27, 34, x + 27, 34) + T(x > 250 ? x - 150 : x + 150, 98, 'disque en tissu', x + (x > 250 ? -48 : 48), 130) : '') + (k > .3 ? T(120, 200, 'poli', 120, y + 14) : '') + (k < .75 ? T(396, 200, 'rayé', 396, y + 14) : '');
 } });

P({ id: 'tribofinition', n: 'Tribofinition et ébavurage', a: 'mass finishing, tonnelage, vibro-abrasion',
 q: 'Des centaines de pièces vibrent dans une cuve pleine de petits galets : bavures et arêtes vives disparaissent toutes seules.',
 d: 7, v: .5,
 s: [[0, 'On verse les pièces, des galets abrasifs et un peu d’eau dans une cuve.'], [.08, 'La cuve vibre. Tout se met à tourner lentement, comme une soupe, et les galets frottent partout.'], [.55, 'Les bavures cassent, les arêtes s’arrondissent. Personne n’a touché une pièce.'], [.92, 'Un tamis sépare les pièces des galets.']],
 ex: 'Pièces découpées, frittées ou décolletées, avant montage ou peinture',
 m: 'ac ix al cu ti', fo: 'mas pla rev', qt: 'mg', px: 2, ra: [.25, 1], ou: 1,
 c: [['Autres ébavurages', 'À la main, à la brosse, thermique (un gaz explose dans la chambre et brûle les bavures)']],
 oui: ['Peu de main-d’œuvre, tout le lot en une fois'], non: ['Agit partout, même où tu ne veux pas', 'Une pièce fragile ou très grande ne passe pas'],
 be: ['Écris « arêtes cassées » avec une valeur : sans elle, chacun fait à son idée.', 'Un galet peut se coincer dans un trou de sa taille : donne le diamètre des trous à l’atelier.'],
 cf: [['polissage', 'Le polissage au disque agit seulement où on le passe.'], ['grenaillage', 'Le grenaillage projette des billes au lieu de frotter.']], src: 'etb',
 dessin(t, s) {
  const k = U(t, .08, .92), vb = t > .06 && t < .93 ? Math.sin(s * 60) * 1.6 : 0, w = k * 1.5; let g = '';
  for (let i = 0; i < 64; i++) { const ring = Math.sqrt((i + .5) / 64), a = i * 137.5 + w * 360 * (.6 + .5 * (1 - ring)) * -1, x = 200 + Math.cos(a * PI / 180) * ring * 128, y = 172 + Math.sin(a * PI / 180) * ring * 76; const ro = a * 1.4 + i * 30; g += i % 7 === 0 ? G(`translate(${n(x)} ${n(y)}) rotate(${n(ro)})`, D('M-13 -9H9L13 -3V9H-13Z', 'p'), O(-3, 0, 3.6, 'f')) : G(`translate(${n(x)} ${n(y)}) rotate(${n(ro)})`, D(i % 3 ? 'M0 -8L8 6H-8Z' : 'M-6 -6H6V6H-6Z', i % 2 ? 's' : 'sd')); }
  const b = 12 * (1 - U(k, .1, .8)), r = 12 * U(k, .1, .8);
  return sol() + G(`translate(${n(vb)} ${n(vb * .6)})`, D('M44 92H356L334 214Q200 292 66 214Z', 'b'), D('M60 100H340L320 204Q200 270 80 204Z', 'f'), `<clipPath id="k-cuv"><path d="M60 88H340L320 204Q200 270 80 204Z"/></clipPath><g clip-path="url(#k-cuv)">${g}</g>`, R(40, 84, 320, 12, 'o', 5)) + [76, 324].map(x => L(`M${x} 226l-9 7l18 7l-18 7l18 7l-18 7l9 6`, 'o', 4)).join('')
   + W(200, 170, 62, 30, -230) + R(372, 40, 100, 116, 'f', 10, `stroke="#fff" stroke-width="2.2"`) + DC(`M386 146V${n(74 + r)}Q386 74 ${n(386 + r)} 74H${n(446 - r)}Q446 74 446 ${n(74 + r)}V146Z`, 'p') + (b > .5 ? D(`M444 74l${n(b * .9)} ${n(-b)}l-2 ${n(b + 4)}Z`, 'pl') + D(`M388 74l${n(-b * .8)} ${n(-b * .8)}l4 ${n(b * .8 + 4)}Z`, 'pl') : '')
   + T(424, 176, k < .5 ? 'avec bavures' : 'arêtes douces') + T(104, 62, 'galets', 120, 130) + T(236, 62, 'pièces', 226, 128);
 } });
}
