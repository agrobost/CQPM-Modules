/* dessins.js — les outils de dessin des schémas, en SVG et sans bibliothèque : texte mesuré, trait de croquis, dessin qui suit la largeur (DES).
   Les couleurs viennent des variables d'index.html. */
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
}
