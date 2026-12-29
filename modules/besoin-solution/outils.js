/* outils.js — outils réutilisables, sans rien de propre à ce module : à recopier tels quels dans un nouveau module.
   Un outil est une fonction OUTILS.nom(boite, s) : elle remplit la boîte avec l'état s écrit dans cours.js. Elle peut renvoyer une fonction d'arrêt.
   Règle du module : un outil MONTRE et EXPLIQUE. Il ne pose pas de question au lecteur, ne note rien, et tout se lit sans cliquer ou presque. */
{
const el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const nb = '\u00a0', fin = '\u202f';
/* coupures interdites : ponctuation haute, guillemets, unités, normes, « peut-on » */
const txt = h => h.replace(/ ([:;?!»%€])/g, nb + '$1').replace(/« /g, '«' + nb).replace(/([a-zé])-(t-)?(il|elle|on|ce|tu|je|moi|toi|le|la|les|y)(?![a-zé-])/g, (m, a, t, c) => a + '-\u2060' + (t ? 't-\u2060' : '') + c).replace(/(\d) (?=\d{3}(?!\d))/g, '$1' + fin).replace(/Tr (\d+) × (\d)/g, `Tr${nb}$1${nb}×${nb}$2`).replace(/\b(NF|FD|XP|EN|IEC) (?=[A-Z0-9])/g, '$1' + nb).replace(/(\d) (mm|µm|cm³|g|kg|N|min|s|ans|mois|semaines|pièces|vérins|pages|h|m|W|V|km|tr|points?)(?![a-zéè’])/g, '$1' + nb + '$2');
const num = (x, d = 0) => { const [a, b] = Math.abs(x).toFixed(d).split('.'); return (x < 0 && +x.toFixed(d) !== 0 ? '−' : '') + a.replace(/\B(?=(\d{3})+$)/g, fin) + (b ? ',' + b : ''); };
const ic = (c, n, d) => `<svg class="ic ${c}" viewBox="0 0 18 18" role="img" aria-label="${n}"><path d="${d}"/></svg>`, oui = ic('ok', 'Oui', 'M3.5 9.5 7.5 13.5 14.5 5'), non = ic('no', 'Non', 'M4.5 4.5l9 9M13.5 4.5l-9 9'), reste = ic('mi', 'À prouver', 'M9 3v7M9 14.5v.1');
/* une image par son nom : 'vent' est une petite image carrée, '3:visTr' un dessin de pièce plus large (pic3, dans pieces.js) ; img la pose dans une case */
const im = n => (n.startsWith('3:') ? pic3(n.slice(2)) : pic(n)), img = n => (n ? `<span class="img${n.startsWith('3:') ? ' img3' : ''}">${im(n)}</span>` : '');
/* réglages : un curseur, des boutons dont un seul est enfoncé, et le clavier qui revient au même endroit quand la boîte est redessinée */
const curseur = (id, nom, min, max, pas, v, sort) => `<div class="reg"><label for="${id}">${nom}</label><output for="${id}" id="${id}-o">${sort(v)}</output><input type="range" id="${id}" min="${min}" max="${max}" step="${pas}" value="${v}"></div>`;
const bascule = (L, on, nom) => `<div class="seg" role="group" aria-label="${nom}">${L.map(([k, t]) => `<button data-s="${k}" aria-pressed="${k === on}">${txt(t)}</button>`).join('')}</div>`;
const presse = (r, a, v) => $$(`[${a}]`, r).forEach(x => x.setAttribute('aria-pressed', x.getAttribute(a) === String(v))), foyer = (b, s) => { const t = $(s, b); if (t) t.focus({ preventScroll: true }); };
const code = c => `<b class="code ${c[1] === 'P' ? 'fp' : 'fc'}">${c}</b>`, vers = (d = 'M3 10h20M17 4l7 6-7 6') => `<svg class="vers" viewBox="0 0 26 20" aria-hidden="true"><path d="${d}"/></svg>`;
const INV = '<p class="tag">Chiffres inventés pour le cours</p>', calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
/* dans un dessin SVG : une flèche pleine de (x, y) sur (dx, dy), et un mot cerné de la couleur du fond pour rester lisible */
const n1 = x => Math.round(x * 10) / 10;
const fle = (x, y, dx, dy, m, w = 3) => { const L = Math.hypot(dx, dy); if (L < 3) return ''; const u = dx / L, v = dy / L, h = Math.min(w * 3.2, L * .6), X2 = x + dx, Y2 = y + dy; return `<path d="M${n1(x)} ${n1(y)}L${n1(X2 - u * h * .8)} ${n1(Y2 - v * h * .8)}" fill="none" stroke="${m}" stroke-width="${w}"/><path d="M${n1(X2)} ${n1(Y2)}L${n1(X2 - u * h - v * h * .55)} ${n1(Y2 - v * h + u * h * .55)}L${n1(X2 - u * h + v * h * .55)} ${n1(Y2 - v * h - u * h * .55)}Z" fill="${m}"/>`; };
const mot = (x, y, s, o = {}) => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${o.a || 'middle'}" font-size="${o.f || 15}" font-weight="${o.g || 600}" class="mo ${o.c || ''}">${s}</text>`;
/* un graphique à un seul axe vertical, redessiné quand la largeur change. o = { x: [min, max, graduations, titre], y: [min, max, graduations, titre], h: hauteur, d: marge à droite, trace(c) }
   c = { S, X, Y (valeur vers pixels), x0, x1, y0, y1, tel, mot, ligne(points, classe) } ; trace renvoie les éléments à ajouter */
const graphe = (b, label, o) => { const { S, $f, texte, toile } = DES;
  return toile(b, label, W => {
    const tel = W < 520, f = tel ? 14 : 15, x0 = tel ? 46 : 58, x1 = W - (o.d || 12), y0 = 34, y1 = o.h || (tel ? 250 : 290), q = o.x, r = o.y, k = [];
    const X = v => x0 + (v - q[0]) / (q[1] - q[0]) * (x1 - x0), Y = v => y1 - (v - r[0]) / (r[1] - r[0]) * (y1 - y0);
    const ecrit = (x, y, s, p = {}) => texte(x, y, p.w || 400, s, { f, g: 600, a: 'start', ...p }), ligne = (P, c) => S('path', { d: 'M' + P.map(([x, y]) => `${$f(X(x))} ${$f(Y(y))}`).join('L'), class: 'g-l ' + c });
    r[2].forEach(v => k.push(S('path', { d: `M${x0} ${$f(Y(v))}H${$f(x1)}`, class: v === r[0] ? 'g-a' : 'g-g' }), ecrit(x0 - 8, Y(v), num(v), { g: 400, a: 'end', c: 'q' })));
    q[2].forEach(v => k.push(S('path', { d: `M${$f(X(v))} ${y1}v5`, class: 'g-a' }), ecrit(X(v), y1 + 17, num(v), { g: 400, a: 'middle', c: 'q' })));
    k.push(ecrit(0, 9, r[3], { c: 'q' }), ecrit(x1, y1 + 38, q[3], { c: 'q', a: 'end' }), ...o.trace({ S, X, Y, x0, x1, y0, y1, tel, mot: ecrit, ligne }).flat());
    return { h: y1 + 48, k };
  });
};
window.K = { el, $, $$, txt, num, oui, non, reste, im, img, curseur, bascule, presse, foyer, code, vers, INV, calme, n1, fle, mot, graphe };
const O = window.OUTILS = {};

/* comparer : deux ou trois colonnes côte à côte. s = { L: [[titre, [[exemple, pourquoi, image]]]], pied: conclusion } */
O.comparer = (b, s) => { b.innerHTML = `<div class="comp" style="--n:${s.L.length}">${s.L.map(c => `<section><h3>${txt(c[0])}</h3><ul>${c[1].map(x => `<li>${img(x[2])}<div><b>${txt(x[0])}</b><span>${txt(x[1])}</span></div></li>`).join('')}</ul></section>`).join('')}</div>${s.pied ? `<p class="pied">${txt(s.pied)}</p>` : ''}`; };

/* blocs : de petits textes titrés, avec une image. s = { L: [[titre, texte, image]], fil: vrai pour les numéroter } */
O.blocs = (b, s) => { b.innerHTML = `<ol class="blocs${s.fil ? ' fil-n' : ''}">${s.L.map(c => `<li>${img(c[2])}<div><h3>${txt(c[0])}</h3><p>${txt(c[1])}</p></div></li>`).join('')}</ol>`; };

/* reecrire : une phrase maladroite, son défaut, la phrase corrigée. s = { L: [[avant, défaut, après]] } */
O.reecrire = (b, s) => { b.innerHTML = `<ul class="cor">${s.L.map(x => `<li><div class="mv">${non}<b>${txt(x[0])}</b><span>${txt(x[1])}</span></div><div class="bn">${oui}${txt(x[2])}</div></li>`).join('')}</ul>`; };

/* tableau : s = { tete: [], lignes: [[]], note } ; sur téléphone, chaque ligne devient une petite fiche */
O.tableau = (b, s) => { b.innerHTML = `<table class="fiche"><thead><tr>${s.tete.map(t => `<th scope="col">${txt(t)}</th>`).join('')}</tr></thead><tbody>${s.lignes.map(l => `<tr>${l.map((c, i) => `<td data-l="${s.tete[i]}"><div>${txt(c)}</div></td>`).join('')}</tr>`).join('')}</tbody></table>${s.note ? `<p class="note">${txt(s.note)}</p>` : ''}`; };
}
