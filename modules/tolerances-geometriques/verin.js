/* verin.js : le vérin du moteur de portail, dessiné en coupe et à l'échelle.
   Cotes en mm. Palier de la vis : x = 0 sur la face de la collerette, x négatif vers le moteur.
   Roulement 6202 (15 × 35 × 11), butée 51102 (15 × 28 × 9), circlip DIN 471 15 × 1, bague ISO 4379 Ø30/Ø38. */
{
const T = TRAIT, V = window.VERIN = {};

/* ==================== le palier de la vis ==================== */
/* o.j = jeu montré entre le circlip et le flanc de la gorge, en mm du dessin */
V.palier = (r, o = {}) => {
 const j = o.j || 0, g = -26.1 - (o.g || 0);
 const carter = T.rev(r, [[-41, 17.5], [-14, 17.5], [-14, 14.1], [-13.3, 14.1], [-13.3, 10], [-9, 10], [-9, 14], [14, 14], [14, 25], [-41, 25]], 'm-alu', 'data-p="carter"');
 const vis = T.arbre(r, [[-49, 5], [-48, 6], [-30, 6], [-30, 6.5], [-29, 7.5], [g, 7.5], [g, 6.6], [-25, 6.6], [-25, 7.5], [-2, 7.5], [-1.4, 7.25], [0, 7.25], [0, 13], [6, 13], [6, 7.5], [12, 7.5]], 'data-p="vis"') + T.filet(r, 12, o.fin || 28, 10, 7.75, 4);
 const x0 = -25 + j * 0;
 const circ = T.rev(r, [[-26, 6.6], [-25, 6.6], [-25, 9.7], [-26, 9.7]], 'm-acier2', 'data-p="circlip"');
 /* roulement 6202 : bagues coupées, billes entières */
 const rl = T.rev(r, [[x0, 7.5], [-14, 7.5], [-14, 10.6], [-17.3, 10.6], { a: 2.95, s: 1, p: [-21.7, 10.6] }, [-25, 10.6]], 'm-acier2', 'data-p="roulement"') + T.rev(r, [[-25, 17.5], [-14, 17.5], [-14, 14.5], [-17.3, 14.5], { a: 2.95, s: 0, p: [-21.7, 14.5] }, [-25, 14.5]], 'm-acier2', 'data-p="roulement"') + [1, -1].map(s => T.bille(r, -19.5, s * 12.55, 5.7)).join('');
 /* butée 51102 : rondelle-logement contre l'âme, rondelle-arbre contre la collerette */
 const bt = T.rev(r, [[-9, 8], [-6.4, 8], [-6.4, 9.2], { a: 2.4, s: 0, p: [-6.4, 12.2] }, [-6.4, 14], [-9, 14]], 'm-acier', 'data-p="butee"') + T.rev(r, [[0, 7.5], [-2.6, 7.5], [-2.6, 9.2], { a: 2.4, s: 1, p: [-2.6, 12.2] }, [-2.6, 14], [0, 14]], 'm-acier', 'data-p="butee"') + [1, -1].map(s => T.bille(r, -4.5, s * 10.7, 4.6)).join('');
 return `<g class="pc-carter">${carter}</g><g class="pc-vis">${vis}</g><g class="pc-circ">${circ}</g><g class="pc-roul">${rl}</g><g class="pc-but">${bt}</g>` + T.axe(r, -53, (o.fin || 28) + 4);
};

/* ==================== le guidage de la tige ==================== */
/* x = 0 sur la face gauche de la bague, longueur 30 ; js = jeu et serrage exagérés */
V.guidage = (r, o = {}) => {
 const e = o.e || 0;
 return `<g class="pc-nez">${T.rev(r, [[-14, 21.5], [0, 21.5], [0, 19], [30, 19], [30, 17.4], [31.5, 17.4], [31.5, 21], [39.5, 21], [39.5, 18.5], [42, 18.5], [42, 25], [-14, 25]], 'm-alu')}</g>`
  + `<g class="pc-bague">${T.rev(r, [[.8, 15 + e], [29.2, 15 + e], [30, 15.8 + e], [30, 19], [1.2, 19], [0, 17.8], [0, 15.8 + e]], 'm-bronze')}</g>`
  + `<g class="pc-racleur">${T.rev(r, [[31.5, 21], [31.5, 16.6], [33, 16.6], [33, 19], [36, 19], [40.5, 15], [42.6, 16.6], [39.5, 19.4], [39.5, 21]], 'm-joint')}</g>`
  + `<g class="pc-tige">${T.rev(r, [[-26, 15], [58, 15], [58, 12.5], [-26, 12.5]], 'm-acier')}<path class="k-l" d="M${r.X(-26)} ${r.Y(12.5)}V${r.Y(-12.5)}"/></g>` + T.axe(r, -30, 62);
};

/* ==================== la chape et l'axe ==================== */
/* coupe par l'axe de la liaison (vertical). La chape est au bout de la tige, à gauche ; la patte du vantail arrive de la droite.
   y = 0 au milieu de la patte ; c.a = ouverture de la chape, c.b = patte, c.c = rondelle, c.t = épaisseur d'une branche */
V.chape = (r, c = {}) => {
 const a = c.a || 15.4, b = c.b || 12, w = c.c || 1.5, t = c.t || 9, xg = c.xg, xd = c.xd || 36, y1 = -b / 2 - w, y2 = y1 + a, h = y1 - t, H = y2 + t;
 const gche = xg ? [[xg, H]] : [[-46, y1 + a / 2 + 12], [-36, y1 + a / 2 + 12], [-28, H]], gfin = xg ? [[xg, h]] : [[-28, h], [-36, y1 + a / 2 - 12], [-46, y1 + a / 2 - 12]];
 return `<g class="pc-chape"><path class="k m-acier" d="${T.chem(r, [...gche, [12, H], { a: 4, s: 1, p: [14.5, H - 3] }, [14.5, y2 + .6], [13.9, y2], [6.1, y2], [6.1, H - 0], [-6.1, H - 0], [-6.1, y2], [-19, y2], [-19, y1], [-6.1, y1], [-6.1, h], [6.1, h], [6.1, y1], [13.9, y1], [14.5, y1 - .6], [14.5, h + 3], { a: 4, s: 1, p: [12, h] }, ...gfin], !xg)}${xg ? T.casse(r, xg, h, H) + 'Z' : ''}"/></g>`
  + `<g class="pc-patte"><path class="k m-alu" d="${T.chem(r, [[-15, b / 2], [-6.1, b / 2], [-6.1, -b / 2], [-15, -b / 2]])}"/><path class="k m-alu" d="M${r.X(6.1)} ${r.Y(b / 2)}H${r.X(xd)}${T.casse(r, xd, b / 2, -b / 2)}H${r.X(6.1)}Z"/></g>`
  + `<g class="pc-rond">${[[-11, -6.1], [6.1, 11]].map(([x1, x2]) => [[b / 2, b / 2 + w], [y1, -b / 2]].map(([u, v]) => T.piece(r, [[x1, u], [x2, u], [x2, v], [x1, v]], 'm-bronze')).join('')).join('')}</g>`
  + `<g class="pc-axe"><path class="k m-plein-v" d="${T.chem(r, [[-9.5, H + .2], [9.5, H + .2], [9.5, H + 5], [-9.5, H + 5]])}"/><path class="k m-plein-v" d="${T.chem(r, [[-6, H + .2], [6, H + .2], [6, h - 6], [5, h - 7], [-5, h - 7], [-6, h - 6]])}"/><path class="k m-acier2" d="${T.chem(r, [[-9, h - .6], [9, h - .6], [9, h - 1.8], [-9, h - 1.8]])}"/></g>`
  + `<path class="cl" d="M${r.X(0)} ${r.Y(H + 9)}V${r.Y(h - 11)}"/>${xg ? '' : `<path class="cl" d="M${r.X(-50)} ${r.Y(y1 + a / 2)}H${r.X(-21)}"/>`}`;
};

/* ==================== le vérin entier, raccourci ==================== */
/* deux pièces d'aluminium qui se touchent ont des hachures opposées : m-alur est m-alu retourné */
V.entier = r => {
 const k = r.k, tr = dx => T.repere(k, r.X(dx), r.Y(0)), p = tr(0), g = tr(92), box = (x, y, w, h, c, rx = 0) => `<rect class="k ${c}" x="${r.X(x)}" y="${r.Y(y)}" width="${T.n(w * k)}" height="${T.n(h * k)}" rx="${T.n(rx * k)}"/>`;
 let s = '';
 /* chambre du moteur : tube, moteur et réducteur montrés sans détail */
 s += `<path class="m-vide" d="M${r.X(-111.8)} ${r.Y(23)}H${r.X(120)}V${r.Y(-23)}H${r.X(-111.8)}ZM${r.X(120)} ${r.Y(14)}H${r.X(162)}V${r.Y(-14)}H${r.X(120)}Z"/>`;
 s += T.rev(r, [[-112, 9], [-104, 9], [-104, 21.5], [-41, 21.5], [-41, 25], [-112, 25]], 'm-alur', 'data-p="boitier"');
 s += `<g data-p="attache"><path class="k m-plein" d="M${r.X(-112)} ${r.Y(8)}H${r.X(-121)}A${T.n(11 * k)} ${T.n(11 * k)} 0 1 0 ${r.X(-121)} ${r.Y(-8)}H${r.X(-112)}Z"/><circle class="k m-vide" cx="${r.X(-128.5)}" cy="${r.Y(0)}" r="${T.n(5 * k)}"/></g>`;
 s += '<g data-p="reducteur">' + box(-68, 19.5, 14, 39, 'm-plein', 1) + `<path class="k-l" d="M${r.X(-61)} ${r.Y(19.5)}V${r.Y(-19.5)}"/></g><g data-p="accouplement">` + box(-54, 7.5, 10, 15, 'm-plein', .5) + '</g>';
 s += '<g data-p="moteur">' + box(-101, 19.5, 31, 39, 'm-moteur', 2) + `<path d="M${r.X(-95)} ${r.Y(19.5)}V${r.Y(-19.5)}M${r.X(-76)} ${r.Y(19.5)}V${r.Y(-19.5)}M${r.X(-95)} ${r.Y(12)}H${r.X(-76)}M${r.X(-95)} ${r.Y(-12)}H${r.X(-76)}" fill="none" stroke="#fff" stroke-opacity=".35"/></g>`;
 s += V.palier(p, { fin: 84 }).replace(/<path class="cl"[^>]*>/g, '');
 /* tube extérieur, écrou bronze, tige */
 s += T.rev(r, [[14, 21.5], [78, 21.5], [78, 25], [14, 25]], 'm-alur', 'data-p="tube"');
 s += T.rev(r, [[34, 10], [62, 10], [62, 12.5], [54, 12.5], [54, 18], [34, 18]], 'm-bronze', 'data-p="ecrou"');
 s += V.guidage(g, {}).replace(/<path class="cl"[^>]*>/g, '').replace(/<g class="pc-tige">.*?<\/g>/, '');
 s += T.rev(r, [[54, 15], [160, 15], [160, 12.5], [54, 12.5]], 'm-acier', 'data-p="tige"');
 /* chape vue de face : l'œil et l'axe */
 s += `<path class="k m-plein" data-p="chape" d="M${r.X(160)} ${r.Y(15)}H${r.X(166)}L${r.X(170)} ${r.Y(9)}H${r.X(176)}A${T.n(12 * k)} ${T.n(12 * k)} 0 1 1 ${r.X(176)} ${r.Y(-9)}H${r.X(170)}L${r.X(166)} ${r.Y(-15)}H${r.X(160)}Z"/><circle class="k m-axe" data-p="axe" cx="${r.X(184)}" cy="${r.Y(0)}" r="${T.n(6 * k)}"/><path class="cl" d="M${r.X(184)} ${r.Y(15)}V${r.Y(-15)}"/>`;
 return s + T.axe(r, -143, 200);
};
}
