/* diagrammes.js — les trois diagrammes de la méthode, et la lampe éclatée qui les accompagne (DIA).
   Le besoin se dessine au trait de croquis : on cherche encore. La solution se dessine au trait net, avec de vraies pièces.
   Jaune = le produit et ses pièces ; bleu = les fonctions, et les milieux qu'elles relient ; gris = les contraintes ; vert = le but.
   Chaque fonction reçoit une boîte et renvoie de quoi changer l'état affiché : { montre(…), stop() }. */
{
const { S, $f, alea, larg, texte, traitMain, ovaleMain, cadreMain, toile, image } = DES;
const marque = (s, a, f) => s.querySelectorAll(`[${a}]`).forEach(e => f(e, e.getAttribute(a)));
/* deux formes superposées : la couleur, puis le contour */
const boite = (x, y, w, h, c, l = 1.6, rx = 9) => [S('rect', { x: $f(x), y: $f(y), width: $f(w), height: $f(h), rx, class: 'f net ' + c }), S('rect', { x: $f(x), y: $f(y), width: $f(w), height: $f(h), rx, class: 'l ' + c, 'stroke-width': l })];
const oval = (x, y, rx, ry, c, l = 2) => [S('ellipse', { cx: $f(x), cy: $f(y), rx: $f(rx), ry: $f(ry), class: 'f net ' + c }), S('ellipse', { cx: $f(x), cy: $f(y), rx: $f(rx), ry: $f(ry), class: 'l ' + c, 'stroke-width': l })];

window.DIA = {
/* ---- 1. la bête à cornes, au trait de croquis. o = { produit, qui: [titre, détail, image], quoi: […], but: [titre, image] } ---- */
bete(b, o) {
  return toile(b, `Bête à cornes : ${o.produit}. À qui rend-il service ? ${o.qui[0]}, ${o.qui[1]}. Sur quoi agit-il ? ${o.quoi[0]}, ${o.quoi[1]}. Dans quel but ? ${o.but[0]}.`, W => {
    const R = alea(7), p = W < 540, f = p ? 16 : 18, fd = p ? 14 : 15.5, rx = p ? W * .238 : Math.min(150, W * .21), ry = p ? 78 : 80, x0 = rx + 5, x1 = W - rx - 5, y0 = 30 + ry + 6, xc = W / 2, prx = p ? 72 : 96, pry = p ? 48 : 54, yp = y0 + ry + (p ? 66 : 48), bw = p ? W - 14 : Math.min(500, W * .8), bh = p ? 92 : 88, yb = yp + pry + 62, im = p ? 42 : 50, k = [];
    [[x0, 'À qui rend-il service ?', o.qui], [x1, 'Sur quoi agit-il ?', o.quoi]].forEach(([x, q, r]) => k.push(...[texte(x, 13, rx * 2.2, q, { f: p ? 14.5 : 16.5, c: 'q' }), ovaleMain(x, y0, rx, ry, R, 'blu', 2.2), (() => { const o = { f, d: r[1], fd }, h = texte(x, 0, rx * 1.62, r[0], o).H, a = y0 - (im + 5 + h) / 2 - 3; return [image(r[2], x - im / 2, a, im), texte(x, a + im + 5 + h / 2, rx * 1.62, r[0], o)]; })()].flat()));
    /* les cornes : elles partent des réponses et se rejoignent sur le produit */
    const corne = (x2, s) => { const xb = xc + s * prx, dx = p ? .42 : 0, x = x2 + s * rx * dx, ya = y0 + ry * Math.sqrt(1 - dx * dx), P = []; for (let i = 0; i <= 8; i++) { const t = i / 8, u = 1 - t; P.push([u * u * u * x + 3 * u * u * t * (x + s * 3) + 3 * u * t * t * (x + (xb - x) * .3) + t * t * t * xb, u * u * u * ya + 3 * u * u * t * (ya + (yp - ya) * .8) + 3 * u * t * t * yp + t * t * t * yp]); } return traitMain(P, R, 'lien', 2.6, .8); };
    k.push(...corne(x0, -1), ...corne(x1, 1), ovaleMain(xc, yp, prx, pry, R, 'amb', 2.4), image('mystere', xc - (p ? 18 : 21), yp - pry + (p ? 7 : 9), p ? 36 : 42), texte(xc, yp + (p ? 20 : 22), prx * 1.6, o.produit, { f: f + 1, g: 700 }));
    k.push(...traitMain([[xc, yp + pry + 3], [xc + 1, yp + pry + 28], [xc, yb - 11]], R, 'lien', 2.6, 1.2), S('path', { d: `M${xc - 7} ${yb - 13}L${xc + 7} ${yb - 12.4}L${xc} ${yb - 1}Z`, class: 'fleche' }), texte(xc + 14, yp + pry + 27, 200, 'Dans quel but ?', { f: p ? 14.5 : 16.5, c: 'q', a: 'start' }));
    const ib = p ? 58 : 62; k.push(cadreMain(xc - bw / 2, yb, bw, bh, R, 'ver', 2.2), image(o.but[1], xc - bw / 2 + 18, yb + (bh - ib) / 2, ib), texte(xc + (ib + 14) / 2, yb + bh / 2, bw - ib - 54, o.but[0], { f })); return { h: yb + bh + 8, k };
  });
},

/* ---- 2. la pieuvre, au trait net. o = { produit, milieux: { clé: [nom, [colonne, rangée], image] }, fonctions: [{ c, t, m }] }
        montre({ vus: codes tracés, sel: code mis en avant, neufs: codes qui se tracent maintenant, milieux: les montrer ou non }) ---- */
pieuvre(b, o) {
  let E = { vus: null, sel: null, neufs: [], milieux: true };
  const poser = s => { s.dataset.sel = E.sel || ''; const f = o.fonctions.find(q => q.c === E.sel);
    marque(s, 'data-f', (e, c) => { e.classList.toggle('absent', !!E.vus && !E.vus.includes(c)); e.classList.toggle('pale', !!E.sel && c !== E.sel); e.classList.toggle('neuf', E.neufs.includes(c)); });
    marque(s, 'data-m', (e, m) => { e.classList.toggle('absent', !E.milieux); e.classList.toggle('pale', !!f && !f.m.includes(m)); }); };
  const T = toile(b, `Diagramme pieuvre : ${o.produit}. ` + o.fonctions.map(f => f.c + ' ' + f.t).join('. ') + '.', W => {
    const p = W < 520, f = p ? 14.5 : 16, L3 = Object.keys(o.milieux).some(n => o.milieux[n][1][1] !== 1), erx = p ? W * .147 : Math.min(92, W * .135), ery = p ? 42 : 47, prx = p ? W * .175 : Math.min(120, W * .185), pry = p ? 88 : 92, H = L3 ? (p ? 452 : 470) : pry * 2 + 8, k = [], X = [erx + 2, W / 2, W - erx - 2], Y = [ery + 3, H / 2, H - ery - 3], xc = W / 2, yc = Y[1];
    const pos = n => { const [c, l] = o.milieux[n][1]; return [X[c], Y[l]]; }, bord = (x, y, cx, cy, rx, ry) => { const a = Math.atan2((y - cy) / ry, (x - cx) / rx); return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; };
    /* contraintes : un trait simple, du produit au milieu ; le code coupe le trait */
    o.fonctions.filter(q => q.c[1] === 'C').forEach(q => { const [x, y] = pos(q.m[0]), cx = xc + (x - xc) * .3, A = bord(cx, y, xc, yc, prx, pry), B = bord(A[0], A[1], x, y, erx, ery), mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, w = larg(q.c, f - .5, 700) + 10, d = `M${$f(A[0])} ${$f(A[1])}L${$f(B[0])} ${$f(B[1])}`;
      k.push(S('g', { 'data-f': q.c, class: 'fo' }, S('path', { d, class: 'hit' }), S('path', { d, class: 'l lien tr', 'stroke-width': 1.8, pathLength: 1 }), S('rect', { x: $f(mx - w / 2), y: $f(my - 11), width: $f(w), height: 22, class: 'fondp' }), texte(mx, my, 80, q.c, { f: f - .5, g: 700, c: 'fc' }))); });
    { const n = texte(xc, yc - pry * .29, prx * 1.5, o.produit, { f: f + 3, g: 700 }), L2 = n.H > f * 1.9; k.push(...oval(xc, yc, prx, pry, 'amb', 2.4), image('mystere', xc - (L2 ? 14 : 19), yc - pry + (L2 ? 7 : 12), L2 ? 28 : 38), L2 ? texte(xc, yc - pry * .3, prx * 1.5, o.produit, { f: f + 1.5, g: 700 }) : n); }
    /* fonctions principales : un trait épais qui traverse le produit, d'un milieu à l'autre */
    o.fonctions.filter(q => q.c[1] === 'P').forEach((q, i) => { const [A, B] = q.m.map(pos).sort((a, c) => a[0] - c[0]), y = yc + pry * (i ? .55 : .1); let d; if (!i) d = `M${$f(A[0] + erx * .97)} ${$f(y)}H${$f(B[0] - erx * .97)}`; else { const xa = A[0] + erx * .66, ya = A[1] + ery * .76, xb = B[0] - erx * .6, yb = B[1] - ery * .8; d = `M${$f(xa)} ${$f(ya)}C${$f(xa + (xc - xa) * .3)} ${$f(y)} ${$f(xc - prx * .8)} ${$f(y)} ${$f(xc)} ${$f(y)}S${$f(xb - (xb - xc) * .28)} ${$f(y + (yb - y) * .3)} ${$f(xb)} ${$f(yb)}`; }
      k.push(S('g', { 'data-f': q.c, class: 'fo' }, S('path', { d, class: 'hit' }), S('path', { d, class: 'l fp tr', 'stroke-width': p ? 3.6 : 4.2, pathLength: 1 }), S('rect', { x: $f(xc - 27), y: $f(y - 13), width: 54, height: 26, rx: 13, class: 'pil' }), texte(xc, y, 60, q.c, { f: 15, g: 700, c: 'blanc' }))); });
    const lies = new Set(o.fonctions.filter(q => q.c[1] === 'P').flatMap(q => q.m)), im = p ? 32 : 38;
    for (const n in o.milieux) { const [x, y] = pos(n), [nom, , i] = o.milieux[n], t = texte(x, y, erx * 1.52, nom, { f }), h = t.H + im + 1, dy = y - h / 2 + im + 1 + t.H / 2; k.push(S('g', { 'data-m': n, class: 'mi' }, oval(x, y, erx, ery, lies.has(n) ? 'blu' : 'gri'), image(i, x - im / 2, y - h / 2, im), texte(x, dy, erx * 1.52, nom, { f }))); }
    return { h: H, k };
  }, poser);
  return { montre: e => { Object.assign(E, e); const s = b.querySelector(':scope>svg'); if (s) poser(s); }, stop: T.stop };
},

/* ---- 3. le FAST : la fonction de service, les fonctions techniques, les solutions, et la lampe éclatée au bout.
        o = { fp, groupes: [[titre, nombre de lignes]], lignes: [[fonction, solution, pièce]] } ; montre(ligne) met une ligne et sa pièce en avant ---- */
fast(b, o) {
  let n = -1; const poser = s => { marque(s, 'data-i', (e, i) => e.classList.toggle('pale', n >= 0 && +i !== n)); marque(s, 'data-pc', (e, p) => e.classList.toggle('pale', n >= 0 && o.lignes[n][2] !== p)); };
  const T = toile(b, `Diagramme FAST. ${o.fp}. ` + o.lignes.map(l => l[0] + ' : ' + l[1]).join('. ') + '.', W => {
    const p = W < 640, N = o.lignes.length, rh = p ? 66 : 68, gv = 8, y0 = 66, gt = p ? 10 : 24, bw = p ? 36 : 48, lw = p ? Math.min(100, W * .195) : 128, gw = p ? 0 : W * .2, sw = p ? Math.max(82, W * .2) : W * .19, fw = W - bw - lw - gw - sw - gt * (p ? 3 : 4), H = N * rh + (N - 1) * gv, k = [], f = p ? 14.5 : 16.5;
    const xf0 = bw + gt + (p ? 0 : gw + gt), xs = xf0 + fw + gt, xl = xs + sw + gt, ym = i => y0 + i * (rh + gv) + rh / 2, coude = (x, y, X, Y) => S('path', { d: `M${$f(x)} ${$f(y)}H${$f((x + X) / 2)}V${$f(Y)}H${$f(X)}`, class: 'l lien', 'stroke-width': 1.7 });
    k.push(texte(1, 11, 200, 'Pourquoi ?', { f: p ? 15 : 17, g: 700, c: 'axe', a: 'start' }), texte(xs + sw, 11, 200, 'Comment ?', { f: p ? 15 : 17, g: 700, c: 'axe', a: 'end' }), S('path', { d: `M9 28H${$f(xs + sw - 9)}`, class: 'l fp', 'stroke-width': 2 }), S('path', { d: `M0 28l11-5.5v11zM${$f(xs + sw)} 28l-11-5.5v11z`, class: 'pil' }));
    k.push(texte(xf0 + fw / 2, 51, fw + 10, p ? 'Fonctions techniques' : 'Sous-fonctions', { f: f - 1, c: 'q' }), texte(xs + sw / 2, 51, sw + 20, 'Solutions', { f: f - 1, c: 'q' }), p ? null : texte(bw + gt + gw / 2, 51, gw, 'Fonctions techniques', { f: f - 1, c: 'q' }));
    k.push(S('rect', { x: 0, y: y0, width: bw, height: H, rx: 9, class: 'pil' })); { const t = S('text', { transform: `translate(${bw / 2 + 6} ${y0 + H / 2}) rotate(-90)`, 'text-anchor': 'middle', class: 't blanc', 'font-size': p ? 16.5 : 18, 'font-weight': 700 }); t.textContent = o.fp; k.push(t); }
    if (!p) { let i = 0; o.groupes.forEach(([t, m]) => { const a = y0 + i * (rh + gv), h = m * rh + (m - 1) * gv, yc = a + h / 2; k.push(coude(bw, yc, bw + gt, yc), ...boite(bw + gt, a, gw, h, 'blu', 1.6, 12), texte(bw + gt + gw / 2, yc, gw - 24, t, { f: f + 1, g: 700 })); for (let j = 0; j < m; j++) k.push(coude(bw + gt + gw, yc, xf0, ym(i + j))); i += m; }); }
    /* la lampe éclatée, tête en bas : chaque solution rejoint sa pièce */
    const yl = y0 - 10, Hl = H + 46, L = LampeSVG.eclatee(lw, Hl); k.push(S('g', { transform: `translate(${$f(xl + lw / 2)} ${yl})` }, L.k));
    o.lignes.forEach(([t, s, pc], i) => { const y = ym(i), cl = p ? 'blu' : 'gri', [px, py] = L.pt[pc], X = xl + lw / 2 + px, Y = yl + py, x = xs + sw; if (p) k.push(coude(bw, y, xf0, y));
      k.push(S('g', { 'data-i': i, class: 'fo' }, coude(xf0 + fw, y, xs, y), boite(xf0, y - rh / 2, fw, rh, cl), texte(xf0 + fw / 2, y, fw - (p ? 14 : 24), t, { f, g: 400 }), boite(xs, y - rh / 2, sw, rh, 'amb', 1.8), texte(xs + sw / 2, y, sw - 8, s, { f, g: 600 }),
        S('path', { d: `M${$f(x)} ${$f(y)}C${$f(x + (X - x) * .5)} ${$f(y)} ${$f(x + (X - x) * .5)} ${$f(Y)} ${$f(X)} ${$f(Y)}`, class: 'l lien', 'stroke-width': 1.7 }), S('circle', { cx: $f(X), cy: $f(Y), r: 3.4, class: 'pt' }))); });
    return { h: yl + Hl, k };
  }, poser);
  return { montre: i => { n = i; const s = b.querySelector(':scope>svg'); if (s) poser(s); }, stop: T.stop };
},

/* ---- la lampe éclatée seule. o = { reperes: [[numéro, pièce]], h: hauteur } ; montre(pièces) met des pièces en avant ---- */
lampe(b, o) {
  let L = []; const poser = s => { marque(s, 'data-pc', (e, p) => e.classList.toggle('pale', !!L.length && !L.includes(p))); marque(s, 'data-r', (e, p) => e.classList.toggle('pale', !!L.length && !L.includes(p))); };
  const T = toile(b, 'Lampe de poche en vue éclatée, de haut en bas : bouchon, ressort, pile, corps et bouton, LED, réflecteur, joint, vitre, bague.', W => {
    const H = o.h(W), R = o.reperes || [], g = R.length ? 34 : 0, w = Math.min(W - g, 170), E = LampeSVG.eclatee(w, H), xc = g + (W - g) / 2, k = [S('g', { transform: `translate(${$f(xc)} 0)` }, E.k)]; let bas = -99;
    [...R].sort((a, b) => E.pt[a[1]][1] - E.pt[b[1]][1]).forEach(([n, p]) => { const [x, y] = E.pt[p], Y = Math.max(y, bas + 30); bas = Y; k.push(S('g', { 'data-r': p, class: 'fo' }, S('path', { d: `M27 ${$f(Y)}H${$f(33 + (x + xc - 33) * .25)}L${$f(xc + x)} ${$f(y)}`, class: 'l lien', 'stroke-width': 1.5 }), S('circle', { cx: $f(xc + x), cy: $f(y), r: 3, class: 'pt' }), S('circle', { cx: 14, cy: $f(Y), r: 13, class: 'bulle' }), texte(14, Y, 30, String(n), { f: 15, g: 700 }))); });
    return { h: H, k };
  }, poser);
  return { montre: l => { L = l; const s = b.querySelector(':scope>svg'); if (s) poser(s); }, stop: T.stop };
}
};
}
