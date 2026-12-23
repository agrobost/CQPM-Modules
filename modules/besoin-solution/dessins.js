/* dessins.js — les outils de dessin des schémas, en SVG et sans bibliothèque : texte mesuré, trait de croquis, dessin qui suit la largeur (DES),
   et la lampe de poche en pièces (LampeSVG). Les couleurs viennent des variables d'index.html. */
{
const NS = 'http://www.w3.org/2000/svg', $f = n => Math.round(n * 10) / 10;
const S = (n, a = {}, ...k) => { const e = document.createElementNS(NS, n); for (const c in a) if (a[c] !== undefined && a[c] !== null) e.setAttribute(c, a[c]); k.flat().forEach(c => c && e.append(c)); return e; };
/* hasard fixe : le croquis est le même à chaque affichage */
const alea = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const mes = document.createElement('canvas').getContext('2d');
const larg = (t, f, g) => { mes.font = `${g} ${f}px Barlow, "Segoe UI", sans-serif`; return mes.measureText(t).width; };
const couper1 = (t, w, f, g) => { const L = []; let l = ''; t.split(' ').forEach(m => { const e = l ? l + ' ' + m : m; if (l && larg(e, f, g) > w) { L.push(l); l = m; } else l = e; }); L.push(l); return L; };
/* lignes équilibrées : on resserre tant que le nombre de lignes ne change pas */
const couper = (t, w, f, g) => { let L = couper1(t, w, f, g); const n = L.length; if (n > 1) for (let v = w - 6; v > w * .45; v -= 6) { const M = couper1(t, v, f, g); if (M.length > n || M.some(l => larg(l, f, g) > w)) break; L = M; } return L; };
/* un bloc de texte centré en (x, y) : titre gras, puis détail plus petit */
const texte = (x, y, w, T, { f = 16, g = 600, c = 'ink', d, fd = f - 2, a = 'middle', dy = 0 } = {}) => {
  const A = couper(T, w, f, g), B = d ? couper(d, w, fd, 400) : [], h1 = f * 1.18, h2 = fd * 1.24, H = A.length * h1 + (B.length ? 2 + B.length * h2 : 0); let yy = y - H / 2 + f * .92 + dy;
  const e = S('text', { x: $f(x), 'text-anchor': a, class: 't ' + c, 'font-size': f, 'font-weight': g });
  A.forEach((l, i) => { const s = S('tspan', { x: $f(x), y: $f(yy + i * h1) }); s.textContent = l; e.append(s); }); yy += A.length * h1 + 1 - (f - fd) * .6;
  B.forEach((l, i) => { const s = S('tspan', { x: $f(x), y: $f(yy + i * h2), 'font-size': fd, 'font-weight': 400, class: 'det' }); s.textContent = l; e.append(s); }); e.H = H; return e;
};
/* ---- trait de croquis : chaque contour est passé deux fois, avec un léger tremblé ---- */
const lisse = P => { let d = `M${$f(P[0][0])} ${$f(P[0][1])}`; for (let i = 0; i < P.length - 1; i++) { const p = P[Math.max(0, i - 1)], q = P[i], r = P[i + 1], s = P[Math.min(P.length - 1, i + 2)]; d += `C${$f(q[0] + (r[0] - p[0]) / 6)} ${$f(q[1] + (r[1] - p[1]) / 6)} ${$f(r[0] - (s[0] - q[0]) / 6)} ${$f(r[1] - (s[1] - q[1]) / 6)} ${$f(r[0])} ${$f(r[1])}`; } return d; };
const traitMain = (P, R, c, w = 2, k = 1.6) => [0, 1].map(j => S('path', { d: lisse(P.map((p, i) => [p[0] + (R() - .5) * k * (i && i < P.length - 1 ? 1.6 : .8), p[1] + (R() - .5) * k * (i && i < P.length - 1 ? 1.6 : .8)])), class: 'l ' + c, 'stroke-width': j ? w * .7 : w }));
let nid = 0;
const hachures = (forme, x, y, w, h, R, c) => { const id = 'h' + ++nid, G = S('g', { 'clip-path': `url(#${id})` }); for (let u = x - h; u < x + w; u += 7.5) { const a = u + (R() - .5) * 3, b = u + h + (R() - .5) * 3; G.append(S('path', { d: `M${$f(a)} ${$f(y + h)}Q${$f((a + b) / 2 + (R() - .5) * 4)} ${$f(y + h / 2)} ${$f(b)} ${$f(y)}`, class: 'ha ' + c })); } return [S('clipPath', { id }, forme), G]; };
const ovaleMain = (x, y, rx, ry, R, c, w = 2) => {
  const fond = () => S('ellipse', { cx: x, cy: y, rx, ry }), g = S('g'); const e = fond(); e.setAttribute('class', 'f ' + c); g.append(e, ...hachures(fond(), x - rx, y - ry, rx * 2, ry * 2, R, c));
  for (const [j, a0] of [[0, -2.2], [1, -1.75]]) { const P = [], N = 13; for (let i = 0; i <= N; i++) { const a = a0 + i / N * (Math.PI * 2 + .22), k = 1 + (R() - .5) * .028 + (i / N - .5) * .012 * (j ? 1 : -1); P.push([x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * (k + (R() - .5) * .03)]); } g.append(S('path', { d: lisse(P), class: 'l ' + c, 'stroke-width': j ? w * .75 : w })); } return g;
};
const cadreMain = (x, y, w, h, R, c, l = 2) => {
  const r = 10, fond = () => S('rect', { x, y, width: w, height: h, rx: r }), g = S('g'), e = fond(); e.setAttribute('class', 'f ' + c); g.append(e, ...hachures(fond(), x, y, w, h, R, c));
  for (const j of [0, 1]) { const J = k => (R() - .5) * k, d = `M${$f(x + r + J(5))} ${$f(y + J(2.4))}Q${$f(x + w / 2)} ${$f(y + J(4))} ${$f(x + w - r)} ${$f(y + J(2))}Q${$f(x + w + J(2))} ${$f(y + J(2))} ${$f(x + w + J(2))} ${$f(y + r)}Q${$f(x + w + J(3))} ${$f(y + h / 2)} ${$f(x + w + J(2))} ${$f(y + h - r)}Q${$f(x + w)} ${$f(y + h + J(2))} ${$f(x + w - r)} ${$f(y + h + J(2))}Q${$f(x + w / 2)} ${$f(y + h + J(4))} ${$f(x + r)} ${$f(y + h + J(2))}Q${$f(x + J(2))} ${$f(y + h)} ${$f(x + J(2))} ${$f(y + h - r)}Q${$f(x + J(3))} ${$f(y + h / 2)} ${$f(x + J(2))} ${$f(y + r)}Q${$f(x + J(1))} ${$f(y + J(2))} ${$f(x + r + 6 + J(6))} ${$f(y + J(2.4))}`; g.append(S('path', { d, class: 'l ' + c, 'stroke-width': j ? l * .7 : l })); } return g;
};
/* une boîte SVG redessinée quand sa largeur change. f(largeur) → { h, k } ; apres(svg) remet l'état choisi. Renvoie { refait, stop }. */
const toile = (b, label, f, apres) => {
  b.classList.add('dg'); let W = 0, vif = true;
  const go = () => { const w = Math.round(b.clientWidth); if (!vif || w < 50 || w === W) return; W = w; const R = f(w), s = S('svg', { viewBox: `0 0 ${w} ${Math.ceil(R.h)}`, width: w, height: Math.ceil(R.h), role: 'img', 'aria-label': label }, R.k), v = b.querySelector(':scope>svg'); v ? v.replaceWith(s) : b.prepend(s); if (apres) apres(s); };
  const ro = new ResizeObserver(go); ro.observe(b); go(); if (document.fonts) document.fonts.ready.then(() => { W = 0; go(); });
  return { refait: () => { W = 0; go(); }, stop: () => { vif = false; ro.disconnect(); } };
};
/* une image d'images.js posée dans un schéma, dans un carré de côté c, coin en haut à gauche en (x, y) */
const image = (n, x, y, c, k = '') => { const g = S('g', { transform: `translate(${$f(x)} ${$f(y)}) scale(${Math.round(c / 64 * 1000) / 1000})`, class: 'pic ' + k }); g.innerHTML = PIC[n]; return g; };
window.DES = { S, $f, alea, larg, texte, lisse, traitMain, ovaleMain, cadreMain, toile, image };

/* ---- la lampe, en pièces de révolution : axe vertical, tête en bas, vue légèrement par-dessous ---- */
const RY = .26;
const LampeSVG = window.LampeSVG = {
  defs(u) { const G = (n, L) => S('linearGradient', { id: u + n, x1: 0, x2: 1, y1: 0, y2: 0 }, L.map(([o, c]) => S('stop', { offset: o, 'stop-color': c })));
    return S('defs', {}, G('jaune', [[0, '#a8690a'], [.1, '#d9930f'], [.27, '#ffd862'], [.36, '#fdc22e'], [.7, '#e79f12'], [.93, '#a4660a'], [1, '#c4841a']]), G('metal', [[0, '#69727f'], [.12, '#a9b1bd'], [.28, '#fbfcfe'], [.4, '#d5dae2'], [.72, '#9aa3b1'], [.94, '#5f6875'], [1, '#8a93a0']]), G('noir', [[0, '#14171d'], [.26, '#5d6675'], [.42, '#343a46'], [.8, '#1b1f27'], [1, '#2b303a']]), G('caou', [['#14171d', '#3b4455'], ['#5d6675', '#a3aec2'], ['#343a46', '#6c778d'], ['#1b1f27', '#454f62'], ['#2b303a', '#5a657a']].map(([a, b], i) => [[0, .26, .42, .8, 1][i], `light-dark(${a},${b})`])), G('pile', [[0, '#1c3a78'], [.27, '#86aef5'], [.42, '#3f6fce'], [.8, '#21448c'], [1, '#2e569f']]), G('vert', [[0, '#14563a'], [.27, '#7ad7a4'], [.42, '#2f9c69'], [.8, '#1a6b46'], [1, '#248457']]),
      S('radialGradient', { id: u + 'bol', cx: .42, cy: .3, r: .8 }, [[0, '#ffffff'], [.35, '#dfe5ee'], [.7, '#8d97a6'], [1, '#c9d0db']].map(([o, c]) => S('stop', { offset: o, 'stop-color': c }))),
      S('linearGradient', { id: u + 'verre', x1: 0, x2: 1, y1: 0, y2: 1 }, [[0, '#ffffff', .95], [.35, '#cfe6f7', .75], [1, '#8fc0e6', .75]].map(([o, c, a]) => S('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }))),
      S('linearGradient', { id: u + 'feu', x1: 0, x2: 0, y1: 0, y2: 1 }, [[0, '#ffe27a', .95], [.5, '#ffe680', .4], [1, '#ffe680', 0]].map(([o, c, a]) => S('stop', { offset: o, 'stop-color': c, 'stop-opacity': a })))); },
  /* P = [[y, r], …] de haut en bas ; face = remplissage du dessous */
  rev(u, s, P, m, face) { const a = P[0], z = P[P.length - 1], x = r => $f(r * s), y = v => $f(v * s); let d = `M${-x(a[1])} ${y(a[0])}A${x(a[1])} ${$f(a[1] * s * RY)} 0 0 1 ${x(a[1])} ${y(a[0])}`; P.slice(1).forEach(q => { d += `L${x(q[1])} ${y(q[0])}`; }); d += `A${x(z[1])} ${$f(z[1] * s * RY)} 0 0 1 ${-x(z[1])} ${y(z[0])}`; P.slice(0, -1).reverse().forEach(q => { d += `L${-x(q[1])} ${y(q[0])}`; });
    return [S('path', { d: d + 'Z', fill: `url(#${u}${m})`, class: 'ct' }), S('ellipse', { cx: 0, cy: y(z[0]), rx: x(z[1]), ry: $f(z[1] * s * RY), fill: face || `url(#${u}${m})`, class: 'ct' })]; },
  anneaux(s, y0, y1, pas, r) { const L = []; for (let y = y0; y <= y1; y += pas) L.push(S('path', { d: `M${$f(-r * s)} ${$f(y * s)}A${$f(r * s)} ${$f(r * s * RY)} 0 0 1 ${$f(r * s)} ${$f(y * s)}`, class: 'an' })); return L; },
  pieces(u, s) { const t = this, R = (P, m, f) => t.rev(u, s, P, m, f), an = (...a) => t.anneaux(s, ...a);
    return {
      bouchon: { h: 18, k: () => [...R([[0, 8.4], [1.4, 9.8], [11, 9.8]], 'jaune', '#8a5708'), ...an(3.2, 9.6, 2.1, 9.8), ...R([[11, 7.6], [18, 7.6]], 'metal', '#3b424e')] },
      ressort: { h: 13, k: () => { let a = '', N = 90, tours = 4; for (let i = 0; i <= N; i++) { const w = i / N * tours * 2 * Math.PI; a += (i ? 'L' : 'M') + $f(Math.cos(w) * 5.2 * s) + ' ' + $f((i / N * 13 - Math.sin(w) * 5.2 * RY) * s); } return [S('path', { d: a, class: 'rs1', 'stroke-width': $f(1.9 * s) }), S('path', { d: a, class: 'rs2', 'stroke-width': $f(1.05 * s) })]; } },
      pile: { h: 50.5, k: () => [...R([[0, 7.25], [35, 7.25]], 'pile'), ...R([[35, 7.25], [48.5, 7.25]], 'metal', '#c7cdd7'), ...R([[48.6, 2.6], [50.5, 2.6]], 'metal', '#eef1f5'), (() => { const e = S('text', { transform: `translate(${$f(.6 * s)} ${$f(18 * s)})`, 'text-anchor': 'middle', 'font-size': $f(7 * s), 'font-weight': 700, fill: '#fff', class: 't2' }); e.textContent = 'AA'; return e; })(), (() => { const e = S('text', { x: 0, y: $f(43 * s), 'text-anchor': 'middle', 'font-size': $f(8 * s), 'font-weight': 700, fill: '#2b323e', class: 't2' }); e.textContent = '+'; return e; })()] },
      corps: { h: 78, k: () => [...R([[0, 9.5], [58, 9.5], [66, 14], [78, 14]], 'jaune', '#2a2210'), S('ellipse', { cx: 0, cy: $f(78 * s), rx: $f(12.2 * s), ry: $f(12.2 * s * RY), fill: '#4b3a12' }), ...an(4, 15, 2.2, 9.5), ...an(39, 54, 2.2, 9.5), ...an(70, 74, 4, 14)] },
      bouton: { h: 0, k: () => [S('rect', { x: $f(-4.6 * s), y: $f(-7.6 * s), width: $f(9.2 * s), height: $f(15.2 * s), rx: $f(4.6 * s), fill: '#8f5b08' }), S('rect', { x: $f(-3.7 * s), y: $f(-6.6 * s), width: $f(7.4 * s), height: $f(13 * s), rx: $f(3.7 * s), fill: `url(#${u}noir)`, class: 'ct' })] },
      led: { h: 5, k: () => [...R([[0, 10.5], [3, 10.5]], 'vert', '#3fb27c'), ...R([[3, 3.6], [4.4, 3.4]], 'metal', '#ffe46b')] },
      reflecteur: { h: 12, k: () => [...R([[0, 4.4], [12, 12]], 'metal', '#d5dbe4'), S('ellipse', { cx: 0, cy: $f(12 * s), rx: $f(11 * s), ry: $f(11 * s * RY), fill: `url(#${u}bol)` }), S('ellipse', { cx: 0, cy: $f(11.6 * s), rx: $f(3.2 * s), ry: $f(3.2 * s * RY), fill: '#4d5665' })] },
      joint: { h: 1.6, k: () => [...R([[0, 12.2], [1.6, 12.2]], 'caou', 'light-dark(#2b303a,#7d89a0)'), S('ellipse', { cx: 0, cy: $f(1.6 * s), rx: $f(10.2 * s), ry: $f(10.2 * s * RY), class: 'trou' })] },
      vitre: { h: 2, k: () => R([[0, 12.5], [2, 12.5]], 'verre', `url(#${u}verre)`) },
      bague: { h: 13, k: () => [...R([[0, 15], [13, 15]], 'jaune', '#e9a51a'), S('ellipse', { cx: 0, cy: $f(13 * s), rx: $f(11.8 * s), ry: $f(11.8 * s * RY), fill: '#fff3bf', class: 'ct' }), ...an(3, 10.5, 2.4, 15)] }
    }; },
  /* vue éclatée dans une colonne de largeur w et de hauteur H, axe en x = 0. pt : le point de chaque pièce où s'arrête un repère, bord gauche */
  eclatee(w, H) {
    const u = 'l' + ++nid + '-', O = ['bouchon', 'ressort', 'pile', 'corps', 'led', 'reflecteur', 'joint', 'vitre', 'bague'], feu = 40, un = this.pieces(u, 1), long = O.reduce((a, p) => a + un[p].h, 0), N = O.length - 2, mini = 11;
    let s = Math.min((w - 8) / 30, 2.1), V = (H - 14 - feu - long * s) / N; if (V < mini) { s = (H - 14 - feu - mini * N) / long; V = mini; }
    const P = this.pieces(u, s), k = [this.defs(u)], pt = {}, Y = {}; let y = 12; O.forEach((p, i) => { if (i) y += p === 'ressort' ? 0 : V; Y[p] = y; y += P[p].h * s; });
    k.push(S('path', { d: `M0 0V${$f(Y.bague + 13 * s)}`, class: 'mix' }), S('path', { d: `M${$f(-11.8 * s)} ${$f(Y.bague + 13 * s)}L${$f(-19 * s)} ${$f(H)}H${$f(19 * s)}L${$f(11.8 * s)} ${$f(Y.bague + 13 * s)}Z`, fill: `url(#${u}feu)`, class: 'fe' }));
    O.forEach(p => k.push(S('g', { transform: `translate(0 ${$f(Y[p])})`, class: 'pc', 'data-pc': p }, P[p].k()))); k.push(S('g', { transform: `translate(0 ${$f(Y.corps + 26 * s)})`, class: 'pc', 'data-pc': 'bouton' }, P.bouton.k()));
    const c = (p, r, h) => [-r * s, Y[p] + h * s]; Object.assign(pt, { bouchon: c('bouchon', 9.8, 6), ressort: c('ressort', 5, 7), pile: c('pile', 7.25, 20), bouton: [-3 * s, Y.corps + 26 * s], corps: c('corps', 9.5, 48), led: c('led', 10.5, 1.8), reflecteur: c('reflecteur', 8.6, 7), joint: c('joint', 12.2, .9), vitre: c('vitre', 12.5, 1), bague: c('bague', 15, 6) }); return { k, pt, s };
  },
  /* assemblée, tête en bas, pointe de l'axe en (0, 0) ; L = longueur voulue */
  assemblee(L) { const u = 'l' + ++nid + '-', s = L / 98, P = this.pieces(u, s), g = (p, y) => S('g', { transform: `translate(0 ${$f(y * s)})` }, P[p].k()); return [this.defs(u), g('bouchon', 0), g('corps', 12), g('bouton', 38), g('bague', 85)]; }
};
}
