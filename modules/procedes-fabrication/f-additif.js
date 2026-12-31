/* f-additif.js — construire une pièce couche par couche, à partir d’un fichier 3D. */
{ const { C, n, R, O, E, D, L, G, NT, op, Hx, DC, RC, rd, U, u, mix, cyc, va, rnd, PI, pol, V, W, T, Z, Zv, H, X, Q, cop, dents, fla, onde, te, froid, vis, boulon, sol, clip, louche } = window.K;
const P = o => window.PROCEDES.push(Object.assign({ f: 'additif' }, o));
/* la même pièce pour tous : une équerre nervurée avec un trou, donnée ligne par ligne (y de 0 en bas à 1 en haut) */
const tr = q => q < .16 ? [[-70, 70]] : q < .58 ? (Math.abs(q - .37) < .11 ? [[-70 + (q - .16) * 46, -8 - Math.sqrt(Math.max(0, .0121 - (q - .37) ** 2)) * 150], [-8 + Math.sqrt(Math.max(0, .0121 - (q - .37) ** 2)) * 150, 42 - (q - .16) * 60]] : [[-70 + (q - .16) * 46, 42 - (q - .16) * 60]]) : [[-50, 16]];
const contour = 'M-70 0H70V-24H42L17 -87V-150H-50V-87L-70 -24Z', H0 = 150;
/* n couches sur N, dessinées en tranches ; f(i) donne la couleur */
const tranches = (N, nb, f, sty = `stroke="${C.n}" stroke-width=".7"`) => { let r = ''; const e = H0 / N; for (let i = 0; i < Math.min(N, Math.ceil(nb)); i++) tr((i + .5) / N).forEach(([a, b]) => { r += `<rect x="${n(a)}" y="${n(-(i + 1) * e)}" width="${n(b - a)}" height="${n(e + .3)}" fill="${window.K.co(f(i))}" ${sty}/>`; }); return r; };

P({ id: 'fdm', n: 'Dépôt de fil', a: 'FDM, FFF, impression 3D à filament', k: 1,
 q: 'Une buse chaude dépose un cordon de plastique, couche sur couche.',
 d: 9, v: .6,
 s: [[0, 'Le logiciel découpe la pièce en tranches et calcule le trajet de la buse.'], [.06, 'Le filament est poussé dans la buse chaude, fond et sort en cordon.'], [.4, 'Chaque cordon se soude au précédent en refroidissant. L’intérieur est souvent rempli en nid d’abeille.'], [.92, 'On détache la pièce et on casse les supports.']],
 ex: 'Prototypes, gabarits de montage, supports, petites séries, pièces de dépannage',
 m: 'th', fo: 'int mas coq cre', qt: 'up', px: 1, ou: 0,
 c: [['Précision', '±0,5 % (au mieux ±0,5 mm) sur une machine de bureau', 'hub3'], ['Épaisseur de couche', '0,05 à 0,4 mm', 'hub3']],
 oui: ['La machine la plus simple et la moins chère', 'Vraies matières plastiques'], non: ['Traces de couches', 'Moins solide entre les couches', 'Supports sous les porte-à-faux'],
 be: ['Oriente la pièce pour que l’effort ne tire pas sur les couches.', 'Le module sur l’impression 3D détaille les règles de dessin, les matières et les machines.'],
 cf: [['resine', 'La résine est plus fine et plus lisse.'], ['sls', 'La poudre n’a pas besoin de supports.'], ['extrusion', 'L’extrusion pousse aussi du plastique fondu, mais dans une filière fixe.']],
 li: [['filaments/index.html#dessiner', 'Dessiner une pièce qui s’imprime bien'], ['filaments/index.html', 'Tout le détail dans Impression 3D']], src: 'hub3 wk:Fused_filament_fabrication',
 dessin(t, s) {
  const N = 15, z = U(t, .06, .9) * N, i = Math.min(N - 1, Math.floor(z)), q = z - i, e = H0 / N, sg = tr((i + .5) / N), dr = i % 2, a0 = sg[0][0], b0 = sg[sg.length - 1][1], x = mix(dr ? b0 : a0, dr ? a0 : b0, Math.min(1, q * 1.1)), act = t > .06 && t < .9, yb = 238, yy = yb - (i + 1) * e, cx = 230, xb = act ? cx + x : 400, yn = act ? yy : 70;
  return sol() + R(90, yb, 290, 12, 'o', 2) + R(110, yb + 12, 250, 22, 'b', 3) + G(`translate(${cx} ${yb})`, tranches(N, act ? i : N, () => 'p'), act ? sg.map(([a, b]) => { const l = dr ? Math.max(a, x) : a, r = dr ? b : Math.min(b, x); return r > l ? `<rect x="${n(l)}" y="${n(-(i + 1) * e)}" width="${n(r - l)}" height="${n(e)}" fill="url(#k-hv)" rx="4"/>` : ''; }).join('') : '')
   + G(`translate(${n(xb)} ${n(yn)})`, D('M-14 -34H14V-20L4 0H-4L-14 -20Z', '#d9a441'), R(-18, -58, 36, 26, 'hh', 2), [0, 1, 2, 3].map(j => R(-22, -92 + j * 8, 44, 5, 'o', 1)).join(''), L('M0 -92V-150', 'p', 5)) + L(`M${n(xb)} ${n(yn - 148)}Q${n(xb)} -30 420 -10`, 'p', 5) + (act ? H(xb, yn, 14, .9) + V(xb + (dr ? -34 : 34), yn - 12, xb + (dr ? -72 : 72), yn - 12) : '')
   + (t > .3 ? T(80, 180, 'couches', cx - 60, 200) : '') + T(xb > 280 ? 110 : 400, 40, 'filament', xb, Math.max(12, yn - 120)) + T(xb > 280 ? 90 : 420, 92, 'buse chaude', xb + (xb > 280 ? -10 : 10), yn - 24) + T(424, 226, 'plateau', 372, 244);
 } });

P({ id: 'resine', n: 'Résine durcie à la lumière', a: 'SLA, DLP, stéréolithographie', k: 1,
 q: 'Une lumière dessine chaque tranche au fond d’un bac de résine liquide, qui durcit là où elle est éclairée.',
 d: 10, v: .55,
 s: [[0, 'Le plateau plonge dans la résine et s’arrête à une épaisseur de couche du fond transparent.'], [.06, 'Un laser ou un écran éclaire la forme de la tranche. La résine durcit en quelques secondes.'], [.4, 'Le plateau remonte un peu, la résine revient dessous, et on recommence. La pièce naît la tête en bas.'], [.92, 'On lave la pièce à l’alcool, puis on finit de la durcir sous une lampe.']],
 ex: 'Maquettes lisses, bijoux à couler, gouttières dentaires, petites pièces fines',
 m: 'td', fo: 'int mas coq cre', qt: 'up', px: 2, ou: 0,
 c: [['Précision', '±0,15 à ±0,5 %', 'hub3'], ['Épaisseur de couche', '25 à 100 µm', 'hub3']],
 oui: ['Détails très fins, surface lisse', 'Résines transparentes, souples ou calcinables'], non: ['Pièces souvent plus cassantes, qui vieillissent au soleil', 'Gants obligatoires : la résine liquide irrite', 'Supports à couper'],
 be: ['Perce un trou de vidange dans une pièce creuse, sinon la résine reste enfermée.'],
 cf: [['fdm', 'Le filament est plus solide et plus simple.'], ['projection-matiere', 'La projection de résine imprime plusieurs matières à la fois.']], src: 'hub3 wk:Stereolithography pl3',
 dessin(t, s) {
  const N = 14, z = U(t, .05, .9) * N, i = Math.min(N - 1, Math.floor(z)), q = z - i, act = t > .05 && t < .9, sc = .82, e = H0 * sc / N, yf = 214, leve = act ? Math.sin(Math.max(0, (q - .6) / .4) * PI) * 12 : t > .9 ? u(t, .9, .98) * 40 : 0, top = yf - (i + 1) * e - leve, cx = 240, ecl = act && q < .55, sg = tr((i + .5) / N).map(([a, b]) => [a * sc, b * sc]);
  return sol(290) + D('M98 130H382V214H98Z', 'h', 'stroke="none" opacity=".45"') + L('M94 112V214H386V112', 'o', 7) + R(96, 214, 288, 6, 'e') + R(140, top - 16, 200, 16, 'o', 2) + R(226, -20, 28, Math.max(0, top + 4), 'ov') + G(`translate(${cx} ${n(top)}) scale(${sc} ${-sc})`, tranches(N, act ? i + (q > .3 ? 1 : 0) : N, j => j === i && act && q < .6 ? 'pl' : 'p'))
   + D(rd(98, 130, 284, 84), 'h', 'stroke="none" opacity=".22"') + R(170, 252, 140, 34, 'b', 4) + R(182, 246, 116, 8, ecl ? 'hl' : 'od', 2) + (ecl ? sg.map(([a, b]) => D(`M${n(cx + a)} 220L${n(cx + a * .75)} 246H${n(cx + b * .75)}L${n(cx + b)} 220Z`, 'hl', 'stroke="none" opacity=".55"') + R(cx + a, 210, b - a, 5, 'hl', 0, NT)).join('') : '')
   + (leve > 2 ? V(410, 90, 410, 50) : '') + T(66, 60, 'plateau', 146, top - 8) + T(426, 180, 'résine', 366, 180) + T(400, 268, 'lumière', 304, 256) + T(10, 254, 'fond transparent', 130, 217, 's') + (t > .5 ? T(416, 30, 'pièce tête en bas') : '');
 } });

P({ id: 'sls', n: 'Frittage de poudre plastique', a: 'SLS, MJF', k: 1,
 q: 'Un laser soude les grains de plastique d’une couche de poudre. La poudre autour sert de support.',
 d: 10, v: .55,
 s: [[0, 'Un rouleau étale une couche mince de poudre, déjà tiède.'], [.05, 'Le laser suit la section de la pièce et fait fondre la surface des grains, qui se collent.'], [.35, 'Le plateau descend d’une couche, le rouleau repasse. La poudre libre tient la pièce : pas besoin de supports.'], [.9, 'On déterre les pièces et on souffle la poudre, qui resservira en partie.']],
 ex: 'Pièces fonctionnelles en nylon, clips, charnières, conduits, petites séries',
 m: 'th', fo: 'int mas coq cre', qt: 'up', px: 2, ou: 0,
 c: [['Précision', '±0,3 % (au mieux ±0,3 mm)', 'hub3'], ['Retrait', '2 à 3 %, compensé par le logiciel', 'hub3'], ['Variante MJF', 'Un liquide absorbe la chaleur là où la pièce doit fondre : plus rapide en série']],
 oui: ['Formes libres sans supports, même des mécanismes déjà assemblés', 'Solide dans tous les sens, ou presque', 'On remplit toute la cuve : bien pour quelques centaines de petites pièces'], non: ['Surface un peu granuleuse', 'Peu de matières : surtout le nylon (PA12)'],
 be: ['Laisse au moins un demi-millimètre de jeu entre deux pièces mobiles imprimées ensemble.', 'Prévois un trou pour vider la poudre d’une forme creuse.'],
 cf: [['frittage', 'Le frittage classique presse la poudre dans un moule, puis passe au four.'], ['fusion-laser', 'La même idée avec du métal, fondu complètement.']],
 li: [['filaments/index.html', 'Comparer avec une imprimante à filament']], src: 'hub3 pl3 wk:Selective_laser_sintering',
 dessin(t, s) { return lit(t, s, { plast: 1 }); } });
/* lit de poudre commun au plastique (sls), au métal (fusion-laser, faisceau) et au liant */
const lit = (t, s, { plast = 0, metal = 0, ebm = 0, liant = 0 }) => {
  const N = 11, z = U(t, .02, .88) * N, i = Math.min(N - 1, Math.floor(z)), q = z - i, act = t < .88, e = 116 / N, yT = 150, cx = 236, sc = 116 / H0, ras = act ? U(q, 0, .34) : 0, las = act && q > .4 && q < .92, desc = act ? u(q, .92, 1) : 0, bas = yT + (act ? i + desc : N - 1) * e + 10, sg = tr((i + .5) / N), a0 = sg[0][0] * sc, b0 = sg[sg.length - 1][1] * sc, ql = U(q, .4, .92), xl = cx + mix(a0, b0, ql), dans = sg.some(([a, b]) => xl - cx >= a * sc && xl - cx <= b * sc), sup = metal ? [-46, -30, 50] : [];
  const out = t > .9 ? u(t, .9, .98) : 0, niv = act ? yT + (i + desc) * e : yT + (N - 1) * e;
  const pie = G(`translate(${cx} ${n(yT + (act ? (i + desc) * e : (N - 1) * e) + 0)}) scale(${n(sc)})`, tranches(N, act ? i : N, j => 'p', `stroke="${C.n}" stroke-width=".5"`));
  const couche = act && q > .34 ? sg.map(([a, b]) => { const l = cx + a * sc, r = Math.min(cx + b * sc, xl); return r > l ? R(l, yT - .5, r - l, e, liant ? 'a' : te('h', 'p', ql * .3), 0, NT) : ''; }).join('') : '';
  return sol(292) + R(40, yT - 6, 56, 6, 'o', 1) + R(380, yT - 6, 60, 6, 'o', 1) + D(`M96 ${yT}V282H376V${yT}`, 'b') + R(102, yT, 268, 132, 'f', 0, NT) + clip(rd(102, yT, 268, 132), op(1 - out * .9, D(rd(102, yT, 268, Math.max(0, bas - yT)), 'q'))) + (metal ? G(`translate(0 ${n(niv - yT)})`, sup.map(x => L(`M${cx + x * .8} ${yT}V${yT + 10}`, 'pd', 3)).join('')) : '') + pie + couche + R(102, bas, 268, 14, 'o', 1) + R(222, bas + 14, 28, 200, 'ov')
   + (act ? (liant ? R(mix(396, 60, ras), yT - 24, 22, 24, 'ov', 11) : R(mix(390, 60, ras) - 2, yT - 22, 24, 22, 'ov', 11) + W(mix(390, 60, ras) + 10, yT - 11, 16, 250, 320, 'm', 16, 2.4)) + (ras > 0 && ras < 1 ? D(`M${n(mix(390, 60, ras) - 2)} ${yT}l-22 0l20 -13Z`, 'q', NT) : '') : '')
   + (liant ? G(`translate(${n(las ? xl : 420)} 0)`, R(-28, 70, 56, 40, 'bh', 4), [-18, -6, 6, 18].map(x => D(`M${x - 4} 110h8l-2 8h-4Z`, 'o')).join('')) + (las ? [-18, -6, 6, 18].map((x, j) => sg.some(([a, b]) => xl + x - cx >= a * sc && xl + x - cx <= b * sc) ? [0, 1].map(m => O(xl + x, mix(120, yT, cyc(s * 3 + m / 2 + j * .2, 1)), 2.4, 'a', NT)).join('') : '').join('') : '') : ebm ? R(cx - 24, 0, 48, 26, 'bh', 3) + [-1, 1].map(k => R(cx + k * 34 - 10, 34, 20, 26, '#d98b4a', 3)).join('') : R(cx - 26, 8, 52, 24, 'bh', 3) + G(`translate(${cx} 44) rotate(${n((las ? (xl - cx) * .22 : 0) + 45)})`, R(-20, -4, 40, 7, 'ol', 1)) + L(`M60 44H${cx}`, las ? 'hl' : 'od', las ? 3 : 1.6))
   + (las && !liant && dans ? L(`M${cx} ${ebm ? 26 : 44}L${n(xl)} ${yT}`, 'hl', ebm ? 5 : 3.4) + H(xl, yT, metal || ebm ? 24 : 17, 1) + (metal || ebm ? X(xl, yT, s, { k: 12, dir: -90, ouv: 120, l: 44, g: 30, v: 2.6 }) : '') : '') + (desc > 0 ? V(410, 200, 410, 236) : '')
   + (ebm ? T(330, 30, 'faisceau d’électrons', cx + 10, 30) + T(66, 100, 'vide') : liant ? T(100, 60, 'tête d’impression', las ? xl - 20 : 396, 90) : T(330, 26, 'laser', cx + 24, 20)) + T(424, 124, plast || ebm || metal ? 'rouleau' : 'racleur', act ? Math.min(410, mix(400, 70, ras)) : 416, yT - 10).replace(/^.*$/, m => act && ras < .5 ? m : '') + T(56, 200, 'poudre', 116, 196) + (t > .4 ? T(430, 262, liant ? 'pièce collée' : 'pièce', cx + 34, Math.min(270, niv - 16)) : '') + (metal && t > .5 ? '' : '');
};

P({ id: 'fusion-laser', n: 'Fusion laser sur lit de poudre', a: 'L-PBF, SLM, DMLS', k: 1,
 q: 'Un laser fait fondre une couche de poudre de métal, trait par trait : on imprime de l’acier, du titane ou de l’aluminium.',
 d: 11, v: .55,
 s: [[0, 'Dans une chambre remplie de gaz neutre, un racleur étale quelques centièmes de millimètre de poudre.'], [.05, 'Le laser fait fondre la poudre et la couche du dessous : tout se soude.'], [.4, 'Le plateau descend et on recommence, des milliers de fois. Des supports tiennent la pièce et évacuent la chaleur.'], [.9, 'On sort la pièce, on la détend au four, on coupe les supports et on usine les surfaces précises.']],
 ex: 'Injecteurs de fusées, implants, échangeurs, moules avec canaux de refroidissement courbes',
 m: 'ac ix al ti du', fo: 'int mas cre', qt: 'up', px: 2, ou: 0,
 c: [['Précision', '±0,1 mm', 'hub3'], ['Épaisseur de couche', '20 à 50 µm', 'hub3'], ['Volume courant', '250 × 150 × 150 mm', 'hub3']],
 oui: ['Formes impossibles autrement : canaux internes, treillis allégés', 'Métal plein, aussi solide qu’un brut'], non: ['Très cher et lent', 'Supports métalliques à enlever', 'Pièce déformée si on oublie le traitement de détente'],
 be: ['Ne l’utilise que si la forme apporte quelque chose : poids, canaux, pièces regroupées.', 'Oriente la pièce pour limiter les supports sous les surfaces importantes.', 'Laisse une surépaisseur sur les portées : elles seront usinées.'],
 cf: [['depot-laser', 'Le dépôt laser apporte la matière là où il faut : grandes pièces et réparation.'], ['projection-liant', 'Le jet de liant colle la poudre, puis un four la fritte.'], ['soudage-laser', 'Le même laser, pour assembler.']], src: 'hub3 pl3 wk:Selective_laser_melting',
 dessin(t, s) { return lit(t, s, { metal: 1 }); } });

P({ id: 'faisceau-electrons', n: 'Fusion par faisceau d’électrons', a: 'EBM, PBF-EB',
 q: 'Comme la fusion laser, mais avec un faisceau d’électrons, dans le vide et à chaud.',
 d: 9, v: .55,
 s: [[0, 'Tout se passe dans une chambre sous vide.'], [.05, 'Des bobines dévient le faisceau presque instantanément : il peut chauffer plusieurs points à la fois.'], [.4, 'La poudre est préchauffée très fort : la pièce a peu de contraintes internes.'], [.9, 'On récupère une pièce en titane, à la surface plus rugueuse qu’au laser.']],
 ex: 'Implants en titane poreux, aubes en aluminure de titane',
 m: 'ti du', fo: 'int mas', qt: 'up', px: 1, ou: 0,
 oui: ['Plus rapide et moins de déformations qu’au laser'], non: ['Peu de métaux possibles', 'Surface rugueuse, machine rare'],
 be: ['Intéressant pour des implants : la surface rugueuse aide l’os à s’accrocher.'],
 cf: [['fusion-laser', 'Le laser est plus fin et accepte plus de métaux.']], src: 'wk:Electron-beam_additive_manufacturing',
 dessin(t, s) { return lit(t, s, { ebm: 1 }); } });

P({ id: 'depot-laser', n: 'Dépôt de métal au laser', a: 'DED, LMD, rechargement laser, « extrusion laser »', k: 1,
 q: 'Une buse souffle de la poudre de métal, ou pousse un fil, dans le point chaud d’un laser : la matière s’ajoute là où il en manque.',
 d: 10, v: .5,
 s: [[0, 'On part souvent d’une pièce existante : un arbre usé, une aube abîmée.'], [.08, 'Le laser crée un petit bain de métal fondu à la surface.'], [.2, 'La poudre ou le fil arrive dans ce bain et fond. Le cordon se soude à la pièce.'], [.55, 'On superpose les cordons pour recharger ou construire un volume.'], [.9, 'On usine la surface à la cote : la pièce est réparée.']],
 ex: 'Réparation d’arbres, de moules et d’aubes, revêtements durs, ajout d’un bossage sur une pièce',
 m: 'ac ix ti du al cu', fo: 'mas rev', qt: 'up', px: 1, ou: 0,
 c: [['Poudre', 'Grains de 50 à 150 µm', 'wk:Directed_energy_deposition'], ['Fil', 'Ø 0,6 à 2,4 mm', 'wk:Directed_energy_deposition']],
 oui: ['Répare au lieu de jeter', 'Change de métal en cours de route : cœur souple, surface dure', 'Grandes pièces, sans cuve de poudre'], non: ['Forme grossière : il faut usiner après', 'Moins de détails que sur lit de poudre'],
 be: ['Prévois l’usinage final et l’accès de la tête tout autour.', 'Pense à la réparation dès le dessin d’une pièce chère.'],
 cf: [['fusion-laser', 'Sur lit de poudre : détails fins, petites pièces neuves.'], ['fil-arc', 'Avec un arc électrique à la place du laser : plus rapide et plus grossier.'], ['extrusion', 'L’extrusion pousse du plastique dans une filière ; ici rien n’est poussé dans un moule.'], ['projection-thermique', 'La projection thermique colle des gouttes sans faire fondre la pièce.']], src: 'wk:Directed_energy_deposition',
 dessin(t, s) {
  const N = 5, z = U(t, .1, .86) * N, i = Math.min(N - 1, Math.floor(z)), q = z - i, act = t > .1 && t < .86, dr = i % 2, L0 = [186, 184, 180, 178, 176], x0 = 240 - L0[i] / 2 + 0, x1 = 240 + L0[i] / 2, x = dr ? mix(x1, x0, q) : mix(x0, x1, q), yb = 208, e = 13, y = yb - i * e, xt = act ? x : 410, yt = act ? y - e : 120, us = u(t, .88, .98); let co = '';
  for (let j = 0; j <= i && t > .1; j++) { const a = 240 - L0[j] / 2, b = 240 + L0[j] / 2, l = j < i || !act ? a : dr ? x : a, r = j < i || !act ? b : dr ? b : x; if (r > l) co += `<rect x="${n(l)}" y="${n(yb - (j + 1) * e)}" width="${n(r - l)}" height="${e + 1}" rx="6" fill="${act && j === i ? 'url(#k-hv)' : j === i - 1 && act ? te('h', 'a', .7) : C.a}" stroke="${C.n}" stroke-width="1.2"/>`; }
  const usi = us > 0 ? clip(rd(130, yb - N * e + 7, 260, N * e), co) : co;
  return sol() + RC(60, yb, 360, 50, 'p') + R(40, 258, 400, 14, 'b', 3) + (us > 0 ? usi + L(`M148 ${yb - N * e + 7}H332`, 'pl', 2.4) : co)
   + G(`translate(${n(xt)} ${n(yt)})`, D('M-8 -14L-26 -52V-112H26V-52L8 -14H4L14 -54V-100H-14V-54L-4 -14Z', 'o'), D('M-14 -112H14V-54L3 -14H-3L-14 -54Z', '#33241a', NT), R(-18, -126, 36, 14, 'bh', 2), [-1, 1].map(k => L(`M${k * 34} -112L${k * 13} -18`, 'od', 7) + L(`M${k * 34} -112Q${k * 40} -150 ${k * 60} -160`, 'od', 6)).join(''), act ? D('M-9 -112H9L2 0H-2Z', 'hl', 'stroke="none" opacity=".9"') : '')
   + (act ? Array.from({ length: 16 }, (_, j) => { const k = j % 2 ? 1 : -1, q2 = cyc(s * 2.2 + j / 16, 1); return O(xt + mix(k * 34, k * 1, q2) + (rnd(j) - .5) * 4, yt + mix(-112, 2, q2), 2.3, 'a', NT); }).join('') + H(xt, yt + 4, 26) + X(xt, yt + 2, s, { k: 12, dir: -90, ouv: 130, l: 44, g: 40, v: 2.4 }) + V(xt + (dr ? -44 : 44), yt - 34, xt + (dr ? -84 : 84), yt - 34) : '') + (us > 0 && us < 1 ? R(mix(130, 340, us), yb - N * e - 50, 24, 57, 'oh', 2) : '')
   + T(xt > 250 ? 110 : 380, 40, 'poudre de métal', xt + (xt > 250 ? -30 : 30), Math.max(14, yt - 100)) + T(xt > 250 ? 90 : 410, 84, 'laser', xt, Math.max(30, yt - 70)) + T(124, 238, 'pièce à réparer') + (i > 1 ? T(424, 180, 'métal ajouté', 326, 196) : '');
 } });

P({ id: 'fil-arc', n: 'Fabrication arc-fil', a: 'WAAM',
 q: 'Un robot de soudage empile des cordons pour construire une grande pièce en métal.',
 d: 8, v: .55,
 s: [[0, 'On prend une torche de soudage à fil, montée sur un robot.'], [.08, 'L’arc fait fondre le fil, qui se dépose en cordon.'], [.4, 'Cordon sur cordon, la paroi monte, jusqu’à 30 g de métal par minute.'], [.9, 'La forme est brute, avec des vagues : on fraise les faces utiles.']],
 ex: 'Hélices de bateau, pièces de grandes dimensions, bruts proches de la forme finale',
 m: 'ac ix al ti', fo: 'mas coq', qt: 'u', px: 1, ou: 0,
 c: [['Parois', '4 à 15 mm d’épaisseur, 2 mm au minimum', 'waam'], ['Débit', 'Jusqu’à 30 g/min', 'waam']],
 oui: ['Matière et machine peu chères pour de l’impression métal', 'Pièces de plusieurs mètres'], non: ['Très grossier, à usiner partout où ça compte', 'Beaucoup de chaleur, donc de déformation'],
 be: ['À comparer avec un bloc massif taillé : on économise la matière, pas le fraisage final.'],
 cf: [['depot-laser', 'Le laser dépose plus finement.'], ['mig-mag', 'C’est la même torche que pour souder.']], src: 'waam',
 dessin(t, s) {
  const N = 9, z = U(t, .08, .9) * N, i = Math.min(N - 1, Math.floor(z)), q = z - i, act = t > .08 && t < .9, dr = i % 2, e = 13, yb = 236, f = j => [150 - 34 * Math.sin(j / N * 2.6), 326 + 26 * Math.sin(j / N * 2.6)], [x0, x1] = f(i), x = dr ? mix(x1, x0, q) : mix(x0, x1, q), y = yb - (i + 1) * e; let c = ''; for (let j = 0; j <= i && t > .08; j++) { const [a, b] = f(j), l = j < i || !act ? a : dr ? x : a, r = j < i || !act ? b : dr ? b : x; if (r > l) c += `<rect x="${n(l)}" y="${n(yb - (j + 1) * e)}" width="${n(r - l)}" height="${e + 1.5}" rx="7" fill="${act && j === i ? 'url(#k-hv)' : j % 2 ? C.p : '#469ce0'}" stroke="${C.n}" stroke-width="1.2"/>`; }
  const xt = act ? x : 380, yt = act ? y : 90;
  return sol() + R(80, yb, 320, 14, 'o', 2) + R(110, yb + 14, 260, 22, 'b') + c + G(`translate(${n(xt)} ${n(yt)})`, G('rotate(14)', D('M-9 -14V-46H9V-14L6 -10H-6Z', '#d9a441'), R(-6, -90, 12, 44, 'od'), L('M0 -10V-2', '#e9c46a', 3)), L('M22 -86Q40 -112 80 -110T200 -190', 'b', 15), L('M22 -86Q40 -112 80 -110T200 -190', 'o', 3, 'opacity=".5"')) + (act ? H(xt, yt, 32) + X(xt, yt, s, { k: 20, dir: -90, ouv: 170, l: 70, g: 60, v: 2 }) + V(60, 40, 110, 40).replace(/$/, '') : '')
   + T(xt > 250 ? 120 : 400, 60, 'torche de soudage', xt + 8, yt - 34) + (i > 0 ? T(474, 210, 'cordons empilés', x1 - 6, Math.min(yb - 8, y + 26), 'e') : '') + (i > 5 ? T(58, 170, 'paroi', x0 + 10, yb - 60) : '');
 } });

P({ id: 'projection-liant', n: 'Jet de liant', a: 'binder jetting',
 q: 'Une tête d’imprimante dépose de la colle sur un lit de poudre : on colle d’abord, on fritte ensuite.',
 d: 10, v: .55,
 s: [[0, 'Un racleur étale la poudre : métal, sable ou céramique.'], [.05, 'La tête passe et dépose des gouttes de liant là où il faut.'], [.4, 'Aucune chaleur, donc aucune déformation à cette étape. C’est rapide.'], [.9, 'Une pièce en métal part au four pour être frittée : elle rétrécit. Un moule en sable sert tout de suite.']],
 ex: 'Moules et noyaux de fonderie en sable, petites pièces inox en série, maquettes en couleur',
 m: 'ac ix ce', fo: 'int mas', qt: 'upm', px: 2, ou: 0,
 oui: ['Rapide, sans supports', 'Parfait pour couler une pièce sans fabriquer de modèle'], non: ['Pièce crue fragile', 'Retrait au frittage à prévoir'],
 be: ['Pour une pièce de fonderie unique, demande un moule en sable imprimé : le délai fond.'],
 cf: [['sls', 'Là, un laser soude les grains.'], ['mim', 'Même suite d’opérations : déliantage et frittage.'], ['sable', 'Le moule imprimé se coule comme un moule tassé.']], src: 'wk:Binder_jet_3D_printing',
 dessin(t, s) { return lit(t, s, { liant: 1 }); } });

P({ id: 'projection-matiere', n: 'Projection de résine', a: 'material jetting, PolyJet',
 q: 'Comme une imprimante à encre, mais l’encre est une résine qui durcit aussitôt sous une lampe.',
 d: 9, v: .55,
 s: [[0, 'La tête dépose des milliers de gouttes de résine.'], [.05, 'Une lampe ultraviolette passe juste derrière et les durcit.'], [.4, 'Plusieurs buses, plusieurs matières : rigide et souple, transparent et coloré dans la même pièce.'], [.92, 'Le support, soluble ou en gel, s’enlève à l’eau.']],
 ex: 'Prototypes réalistes, modèles anatomiques, joints surmoulés de démonstration',
 m: 'td', fo: 'int mas coq', qt: 'up', px: 2, ou: 0,
 c: [['Précision', '±0,1 % (au mieux ±0,05 mm)', 'hub3'], ['Épaisseur de couche', '16 à 32 µm', 'hub3']],
 oui: ['Très précis et lisse', 'Plusieurs matières et couleurs à la fois'], non: ['Cher', 'Pièces fragiles, sensibles à la lumière et à la chaleur'],
 be: ['Bien pour montrer ou vérifier une forme, pas pour un essai de résistance.'],
 cf: [['resine', 'La cuve de résine ne fait qu’une matière à la fois.']], src: 'hub3',
 dessin(t, s) {
  const N = 14, z = U(t, .05, .92) * N, i = Math.min(N - 1, Math.floor(z)), q = z - i, act = t > .05 && t < .92, dr = i % 2, x = act ? (dr ? mix(120, -120, q) : mix(-120, 120, q)) : 150, sc = 1, yb = 246, e = H0 / N, cx = 230, yy = act ? yb - (i + 1) * e : yb - H0 - 10, sg = tr((i + .5) / N), inside = xx => sg.some(([a, b]) => xx >= a && xx <= b), sx = dr ? 1 : -1;
  const sup = Array.from({ length: act ? i : N }, (_, j) => { const w = tr((j + .5) / N), mx = j / N > .56 ? -70 : 0; return ''; }).join('');
  return sol() + R(90, yb, 290, 10, 'o', 2) + R(120, yb + 10, 230, 16, 'b') + G(`translate(${cx} ${yb})`, tranches(N, act ? i : N, j => j / N > .58 ? 'a' : 'p'), act ? sg.map(([a, b]) => { const l = dr ? Math.max(a, x + 40) : a, r = dr ? b : Math.min(b, x - 40); return r > l ? R(l, -(i + 1) * e, r - l, e, i / N > .58 ? 'a' : 'p', 0, `stroke="${C.n}" stroke-width=".7"`) : ''; }).join('') : '')
   + L('M60 60H430', 'o', 6) + G(`translate(${n(cx + x)} ${n(yy)})`, L(`M0 -60V${n(60 - yy)}`, 'od', 8), R(-30, -74, 60, 44, 'bh', 4), [-20, -10, 0, 10, 20].map(q2 => D(`M${q2 - 3} -30h6l-1.500 6h-3Z`, 'o')).join(''), R(sx * 46 - 13, -66, 26, 34, '#5a4a8a', 3)) + (act ? D(`M${n(cx + x + sx * 46 - 10)} ${n(yy - 32)}h20l8 34h-36Z`, '#b9a5ff', 'stroke="none" opacity=".5"') + [-20, -10, 0, 10, 20].map((q2, j) => inside(x + q2) ? [0, 1].map(m => O(cx + x + q2, yy + mix(-24, 0, cyc(s * 3 + m / 2 + j * .17, 1)), 2.2, i / N > .58 ? 'a' : 'p', NT)).join('') : '').join('') + V(cx + x - sx * 44, yy - 52, cx + x - sx * 80, yy - 52) : '')
   + T(110, 30, 'tête à gouttes', cx + x - 20, yy - 70) + T(390, 30, 'lampe ultraviolette', cx + x + sx * 46, yy - 62) + T(410, 200, 'matière 1', cx + 40, 230) + (i / N > .62 ? T(410, 130, 'matière 2', cx + 14, 140) : '');
 } });

P({ id: 'stratification', n: 'Assemblage de feuilles', a: 'LOM, UAM, soudage par ultrasons de rubans',
 q: 'On empile des feuilles découpées, collées ou soudées entre elles, pour former un volume.',
 d: 8, v: .55,
 s: [[0, 'Une feuille de papier, de plastique ou un ruban d’aluminium est posé sur la pile.'], [.08, 'Un rouleau la colle, ou une roue vibrante la soude à froid au ruban du dessous.'], [.4, 'Une lame ou une fraise découpe le contour de la couche.'], [.9, 'On retire les chutes. On peut noyer un capteur ou un tube entre deux feuilles.']],
 ex: 'Modèles en papier, plaques d’aluminium avec capteurs ou canaux intégrés',
 m: 'al cu bo th', fo: 'mas int', qt: 'up', px: 1, ou: 0,
 oui: ['Matière simple et peu chère', 'Marie deux métaux sans les fondre'], non: ['Beaucoup de chutes', 'Machines devenues rares'],
 be: ['À retenir pour intégrer un capteur dans une plaque d’aluminium.'],
 cf: [['soudage-plastique', 'Le même principe d’ultrasons, sur du plastique.']], src: 'wk:Laminated_object_manufacturing wk:Ultrasonic_consolidation',
 dessin(t, s) {
  const N = 9, z = U(t, .04, .9) * N, i = Math.min(N - 1, Math.floor(z)), q = z - i, act = t > .04 && t < .9, e = 13, yb = 236, y = yb - (i + 1) * e, r1 = U(q, .05, .5), r2 = U(q, .55, .95), sg = j => tr((j + .5) / N), re = u(t, .91, .98), x = mix(110, 370, r1), x2 = mix(130, 350, r2);
  const f = (j, a, b) => R(a, yb - (j + 1) * e, b - a, e, 'pd', 0, `stroke="${C.n}" stroke-width=".8" opacity="${n((j % 2 ? .75 : .6) * (1 - re))}"`);
  return sol() + R(90, yb, 300, 14, 'o', 2) + R(120, yb + 14, 240, 22, 'b') + Array.from({ length: act ? i : N }, (_, j) => f(j, 120, 360)).join('') + G(`translate(240 ${yb}) scale(1.15 ${n(N * e / H0)})`, tranches(N, act ? i : N, j => j % 2 ? 'p' : '#469ce0')) + (act ? f(i, 120, Math.min(360, x)) + (q > .5 ? sg(i).map(([a, b]) => { const l = 240 + a * 1.15, rr = Math.min(240 + b * 1.15, x2); return rr > l ? R(l, y, rr - l, e, 'p') : ''; }).join('') : '') + (r1 < 1 ? O(x, y - 34, 34, 'o') + G(`translate(${n(x)} ${n(y - 34)}) rotate(${n(x * 1.7)})`, L('M-24 0H24M0 -24V24', 'od', 4), O(0, 0, 9, 'b')) + L(`M${n(x + 8)} ${n(y + 5)}Q${n(x + 60)} ${n(y - 20)} 470 ${n(y - 60)}`, 'pl', 4) + H(x, y + 2, 16, .8) + L(`M${n(x - 14)} ${n(y - 78)}q6 -5 0 -10M${n(x + 14)} ${n(y - 78)}q-6 -5 0 -10`, 'm', 2.4) : G(`translate(${n(x2)} ${n(y)})`, R(-6, -60, 12, 64, 'oh', 2), R(-16, -92, 32, 32, 'bh', 3), W(0, -40, 14, 200, 330, 'm', 5))) : '')
   + (act ? (r1 < 1 ? T(90, 60, 'roue vibrante', x - 14, y - 50) + T(420, 60, 'ruban', 440, y - 48) : T(100, 60, 'fraise', x2 - 4, y - 40)) : '') + T(56, 196, 'chutes', 126, 210) + (t > .5 ? T(430, 180, 'pièce', 262, 200) : '');
 } });
}
