/* dessins.js — les outils de dessin des schémas, en SVG et sans bibliothèque. Tout est renvoyé en texte SVG (DES).
   texte mesuré et coupé, formes, liens à angles arrondis avec flèche, dessin refait quand la largeur change.
   Les couleurs viennent des classes d'index.html (.sv …). */
{
const n = x => Math.round(x * 10) / 10;
const mes = document.createElement('canvas').getContext('2d');
const larg = (t, f, g = 400, ti) => { mes.font = `${g} ${f}px ${ti ? '"Barlow Semi Condensed", "Arial Narrow", ' : ''}Barlow, "Segoe UI", sans-serif`; return mes.measureText(t).width; };
const couper1 = (t, w, f, g) => { const L = []; let l = ''; t.split(' ').forEach(m => { const e = l ? l + ' ' + m : m; if (l && larg(e, f, g) > w) { L.push(l); l = m; } else l = e; }); L.push(l); return L; };
/* lignes équilibrées : on resserre tant que le nombre de lignes ne change pas */
const couper = (t, w, f, g) => { let L = couper1(t, w, f, g); const k = L.length; if (k > 1) for (let v = w - 5; v > w * .45; v -= 5) { const M = couper1(t, v, f, g); if (M.length > k || M.some(l => larg(l, f, g) > w)) break; L = M; } return L; };
const ec = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
/* une ligne de texte : x, y = ligne de base ; c = classes ('md' centré, 'fi' à droite, 'f6' et 'f7' gras) */
const mot = (x, y, t, f = 15, c = '') => `<text x="${n(x)}" y="${n(y)}" font-size="${f}" class="${c}">${ec(t)}</text>`;
/* un paragraphe centré en hauteur sur y, coupé à la largeur w */
const bloc = (x, y, w, t, f = 15, c = 'md', h = 1.2) => { const g = /f7/.test(c) ? 700 : /f6/.test(c) ? 600 : 400, L = couper(t, w, f, g), y0 = y - (L.length - 1) * f * h / 2 + f * .35; return L.map((l, i) => mot(x, y0 + i * f * h, l, f, c)).join(''); };
const lignes = (t, w, f, c = '') => couper(t, w, f, /f7/.test(c) ? 700 : /f6/.test(c) ? 600 : 400).length;
const rect = (x, y, w, h, c = '', r = 4, a = '') => `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(h)}" rx="${r}" class="${c}" ${a}/>`;
const trait = (d, c = 'lg', a = '') => `<path d="${d}" class="${c}" ${a}/>`;
const losange = (x, y, r = 8, c = 'jn') => `<path d="M${n(x)} ${n(y - r)}L${n(x + r)} ${n(y)}L${n(x)} ${n(y + r)}L${n(x - r)} ${n(y)}Z" class="${c}"/>`;
/* un lien à angles droits arrondis, avec une pointe au bout. P = [[x, y], …] */
const lien = (P, c = '', r = 7, pointe = 8, a = '') => {
  P = P.filter((p, i) => !i || Math.abs(p[0] - P[i - 1][0]) + Math.abs(p[1] - P[i - 1][1]) > .5);
  if (P.length < 2) return '';
  const z = P[P.length - 1], y = P[P.length - 2], L = Math.hypot(z[0] - y[0], z[1] - y[1]) || 1, u = (z[0] - y[0]) / L, v = (z[1] - y[1]) / L, q = pointe * .52, fin = pointe ? [z[0] - u * pointe * .8, z[1] - v * pointe * .8] : z;
  let d = `M${n(P[0][0])} ${n(P[0][1])}`;
  for (let i = 1; i < P.length - 1; i++) {
    const [ax, ay] = P[i - 1], [bx, by] = P[i], [cx, cy] = P[i + 1], l1 = Math.hypot(bx - ax, by - ay), l2 = Math.hypot(cx - bx, cy - by), k = Math.min(r, l1 / 2, l2 / 2);
    d += `L${n(bx - (bx - ax) / l1 * k)} ${n(by - (by - ay) / l1 * k)}Q${n(bx)} ${n(by)} ${n(bx + (cx - bx) / l2 * k)} ${n(by + (cy - by) / l2 * k)}`;
  }
  d += `L${n(fin[0])} ${n(fin[1])}`;
  return `<path d="${d}" class="lg ${c}" ${a}/>` + (pointe ? `<path d="M${n(z[0])} ${n(z[1])}L${n(z[0] - u * pointe - v * q)} ${n(z[1] - v * pointe + u * q)}L${n(z[0] - u * pointe + v * q)} ${n(z[1] - v * pointe - u * q)}Z" class="pt ${c}" ${a}/>` : '');
};
/* une image d'images.js, dans un carré de côté c, coin en haut à gauche en (x, y) */
const image = (k, x, y, c, a = '') => `<g transform="translate(${n(x)} ${n(y)}) scale(${Math.round(c / 64 * 1000) / 1000})" class="pic" ${a}>${PIC[k] || ''}</g>`;
/* le code d'une tâche dans sa pastille */
const pastille = (x, y, c, cr, r = 13) => rect(x - r, y - r, 2 * r, 2 * r, cr ? 'bp cr' : 'bt', 6) + mot(x, y + r * .43, c, r * 1.22, 'md ti ' + (cr ? 'bl' : 'tl'));
const HACH = '<defs><pattern id="hach" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="var(--bg)"/><path d="M0 0V6" stroke="var(--mar-l)" stroke-width="1.700"/></pattern></defs>';
/* un dessin refait quand sa largeur change : f(largeur) → { h, k: texte SVG }. apres(svg) remet l'état choisi. */
const toile = (b, nom, f, apres) => {
  b.classList.add('dg'); let W = 0, vif = true;
  const va = () => {
    const w = Math.round(b.clientWidth); if (!vif || w < 50 || w === W) return; W = w;
    const R = f(w), t = document.createElement('div'); t.innerHTML = `<svg class="sv" viewBox="0 0 ${w} ${Math.ceil(R.h)}" width="${w}" height="${Math.ceil(R.h)}" role="${R.role || 'img'}" aria-label="${(R.nom || nom).replace(/"/g, '&quot;')}">${R.k}</svg>`;
    const s = t.firstChild, v = b.querySelector(':scope>svg'); v ? v.replaceWith(s) : b.prepend(s); if (apres) apres(s, w);
  };
  const ro = new ResizeObserver(va); ro.observe(b); va(); if (document.fonts) document.fonts.ready.then(() => { W = 0; va(); });
  return { refait: () => { W = 0; va(); }, stop: () => { vif = false; ro.disconnect(); } };
};
document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${HACH}</svg>`);
window.DES = { n, larg, couper, mot, bloc, lignes, rect, trait, losange, lien, image, pastille, toile };
}
