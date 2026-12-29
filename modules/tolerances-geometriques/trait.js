/* trait.js : le trait du dessin technique, partagé par les nouveaux chapitres du module.
   Conventions : ISO 128 (trait fort, trait fin, axe, hachures à 45° de sens opposé entre deux pièces qui se touchent),
   ISO 129-1 (texte au-dessus de la ligne de cote, lisible du bas ou de la droite), ISO 21920-1 (symbole d'état de surface avec sa barre),
   ISO 1101 (cadres de tolérance). Un arbre plein, une bille et un goujon ne sont jamais coupés.
   Les fonctions rendent du SVG en texte. Un repère r place les millimètres : r.X(x), r.Y(y), avec y vers le haut. */
{
const n = v => Math.round(v * 100) / 100, T = window.TRAIT = {};
T.n = n;
T.fr = (v, d = 2) => v.toFixed(d).replace('.', ',').replace('-', '−');
T.sig = v => (v > 0 ? '+' : v < 0 ? '−' : '') + String(Math.abs(n(v))).replace('.', ',');
T.repere = (k, ox, oy) => ({ k, X: x => n(ox + k * x), Y: y => n(oy - k * y) });

/* chemin fermé en mm ; un point {a:r, s:sens, p:[x, y]} arrive en p par un arc de rayon r */
T.chem = (r, pts, ferme = 1, mir = 1) => pts.map((q, i) => q.a ? `A${n(q.a * r.k)} ${n(q.a * r.k)} 0 0 ${mir > 0 ? q.s : 1 - q.s} ${r.X(q.p[0])} ${r.Y(mir * q.p[1])}` : `${i ? 'L' : 'M'}${r.X(q[0])} ${r.Y(mir * q[1])}`).join('') + (ferme ? 'Z' : '');
T.piece = (r, pts, cl, at = '') => `<path class="k ${cl}" d="${T.chem(r, pts)}" ${at}/>`;
/* une pièce de révolution coupée : les deux moitiés, avec des hachures de même sens */
T.rev = (r, pts, cl, at = '') => `<path class="k ${cl}" d="${T.chem(r, pts)}${T.chem(r, pts, 1, -1)}" ${at}/>`;
/* un arbre plein vu de l'extérieur : profil [x, rayon] de gauche à droite */
T.arbre = (r, pts, at = '') => {
 const h = T.chem(r, [...pts, ...pts.slice().reverse().map(([x, y]) => [x, -y])]);
 const v = pts.filter((q, i) => i && i < pts.length - 1 && (pts[i - 1][0] === q[0] || pts[i + 1][0] === q[0])).map(q => `M${r.X(q[0])} ${r.Y(q[1])}V${r.Y(-q[1])}`).join('');
 return `<path class="k m-plein" d="${h}" ${at}/><path class="k-l" d="${v}"/>`;
};
T.axe = (r, x1, x2, y = 0) => `<path class="cl" d="M${r.X(x1)} ${r.Y(y)}H${r.X(x2)}"/>`;
T.bille = (r, x, y, d) => `<circle class="k m-bille" cx="${r.X(x)}" cy="${r.Y(y)}" r="${n(d * r.k / 2)}"/>`;
/* bord cassé à main levée, à l'abscisse x, entre les rayons y1 et y2 */
T.casse = (r, x, y1, y2) => { const a = r.Y(y1), b = r.Y(y2), h = b - a, X = r.X(x); return `C${n(X + 3)} ${n(a + h * .2)} ${n(X - 4)} ${n(a + h * .35)} ${n(X)} ${n(a + h * .5)}S${n(X + 4)} ${n(a + h * .8)} ${X} ${b}`; };
/* filetage extérieur trapézoïdal vu de côté : sommets au rayon ra, fonds au rayon rf */
T.filet = (r, x1, x2, ra, rf, p) => {
 let h = '', b = '', t = ''; const N = Math.round((x2 - x1) / p);
 for (let i = 0; i < N; i++) { const x = x1 + i * p, q = [[x + .1 * p, rf], [x + .24 * p, ra], [x + .6 * p, ra], [x + .74 * p, rf]]; h += q.map(([u, v]) => `L${r.X(u)} ${r.Y(v)}`).join(''); b = q.map(([u, v]) => `L${r.X(u + p / 2 > x2 ? x2 : u + p / 2)} ${r.Y(-v)}`).reverse().join('') + b; t += `M${r.X(x + .24 * p)} ${r.Y(ra)}L${r.X(Math.min(x2, x + .74 * p))} ${r.Y(-ra)}M${r.X(x + .6 * p)} ${r.Y(ra)}L${r.X(Math.min(x2, x + 1.1 * p))} ${r.Y(-ra)}`; }
 return `<path class="k m-plein" d="M${r.X(x1)} ${r.Y(rf)}${h}L${r.X(x2)} ${r.Y(rf)}V${r.Y(-rf)}${b}L${r.X(x1)} ${r.Y(-rf)}Z"/><path class="k-l" d="${t}"/>`;
};

/* textes et cotes, en unités du dessin */
T.txt = (x, y, s, cl = 'ft', at = '') => `<text class="${cl}" x="${n(x)}" y="${n(y)}" ${at}>${s}</text>`;
T.ecarts = (s, h, b) => `${s}<tspan class="ec" dx="2" dy="-5.500">${h}</tspan><tspan class="ec" dx="${n(-h.length * 4.9)}" dy="10">${b}</tspan>`;
const fl = 'marker-start="url(#ah)" marker-end="url(#ah)"';
/* cote horizontale : y de la ligne, a et b = ordonnées d'où partent les lignes d'attache */
T.coteH = (x1, x2, y, s, a, b, o = {}) => {
 const c = o.cl || '', d = Math.sign(y - (a ?? y - 1)) || 1, court = Math.abs(x2 - x1) < (o.min || 17);
 const at = [[x1, a], [x2, b]].filter(q => q[1] != null).map(([x, q]) => `M${n(x)} ${n(q + Math.sign(y - q) * 1.5)}V${n(y + Math.sign(y - q) * 4)}`).join('');
 const L = court ? `<path class="tn ${c}" d="M${n(x1 - 13)} ${y}H${n(x1)}" marker-end="url(#ah)"/><path class="tn ${c}" d="M${n(x2 + 13)} ${y}H${n(x2)}" marker-end="url(#ah)"/><path class="tn ${c}" d="M${n(x1)} ${y}H${n(x2)}"/>` : `<path class="tn ${c}" d="M${n(x1)} ${y}H${n(x2)}" ${fl}/>`;
 return `<path class="tn ${c}" d="${at}"/>${L}` + T.txt(o.x ?? (x1 + x2) / 2, y - 4 + (o.dy || 0), s, 'ft ' + (o.tc || ''), `text-anchor="${o.an || 'middle'}"`);
};
/* cote verticale, texte lisible de la droite */
T.coteV = (x, y1, y2, s, a, b, o = {}) => {
 const c = o.cl || '', at = [[y1, a], [y2, b]].filter(q => q[1] != null).map(([y, q]) => `M${n(q + Math.sign(x - q) * 1.5)} ${n(y)}H${n(x + Math.sign(x - q) * 4)}`).join(''), court = Math.abs(y2 - y1) < 17;
 const L = court ? `<path class="tn ${c}" d="M${x} ${n(y1 - 13)}V${n(y1)}" marker-end="url(#ah)"/><path class="tn ${c}" d="M${x} ${n(y2 + 13)}V${n(y2)}" marker-end="url(#ah)"/>` : `<path class="tn ${c}" d="M${x} ${n(y1)}V${n(y2)}" ${fl}/>`;
 const ty = o.y ?? (y1 + y2) / 2;
 return `<path class="tn ${c}" d="${at}"/>${L}<text class="ft ${o.tc || ''}" transform="translate(${n(x - 4)} ${n(ty)}) rotate(-90)" text-anchor="${o.an || 'middle'}">${s}</text>`;
};
/* cadre de tolérance : symbole, valeur, références */
T.larg = s => Math.max(18, 7 + s.replace(/&[a-z]+;/g, 'x').length * 6.1);
T.cadre = (x, y, sy, val, refs = [], o = {}) => {
 let X = x + 20, s = `<rect class="box" x="${n(x)}" y="${n(y)}" width="20" height="18"/><use href="#${sy}" x="${n(x + 3)}" y="${n(y + 2)}" width="14" height="14"/>`;
 [val, ...refs].forEach(v => { const w = T.larg(v); s += `<rect class="box" x="${n(X)}" y="${n(y)}" width="${n(w)}" height="18"/>` + T.txt(X + w / 2, y + 13.5, v, 'ft', 'text-anchor="middle"'); X += w; });
 return { s: `<g class="fr ${o.cl || ''}">${s}</g>`, x2: X, y: y + 9 };
};
/* élément de référence : triangle plein posé en (x, y), hampe vers (x2, y2), lettre encadrée */
T.reference = (x, y, x2, y2, l) => {
 const a = Math.atan2(y2 - y, x2 - x), c = Math.cos(a), s = Math.sin(a), p = (u, v) => `${n(x + u * c - v * s)} ${n(y + u * s + v * c)}`;
 return `<path class="tri" d="M${p(0, -4.6)}L${p(0, 4.6)}L${p(7.5, 0)}Z"/><path class="tn" d="M${p(7, 0)}L${n(x2)} ${n(y2)}"/><rect class="box" x="${n(x2 - 8 + c * 8)}" y="${n(y2 - 8 + s * 8)}" width="16" height="16"/>` + T.txt(x2 + c * 8, y2 + 4.4 + s * 8, l, 'ft', 'text-anchor="middle"');
};
/* symbole d'état de surface ISO 21920-1 : pointe en (x, y). type : 'enl' enlèvement de matière exigé, 'tout' tout procédé, 'sans' enlèvement interdit */
T.rugo = (x, y, s, o = {}) => {
 const h = o.h || 10, q = h * .577, H = h * 2.2, L = o.L ?? (s ? s.length * h * .54 + 5 : h), t = o.type || 'enl', w = h * .1;
 const g = `<path d="M${n(-q)} ${-h}L0 0L${n(H * .577)} ${n(-H)}H${n(H * .577 + L)}${t === 'enl' ? `M${n(-q)} ${-h}H${n(q)}` : ''}${o.vieux ? '' : `M${n(-.37 * h)} ${n(-1.52 * h)}H${n(.5 * h)}`}" fill="none" stroke="currentColor" stroke-width="${n(o.w || Math.max(.9, w))}" stroke-linecap="round" stroke-linejoin="round"/>` + (t === 'sans' ? `<circle cy="${n(-h * .667)}" r="${n(h * .333)}" fill="none" stroke="currentColor" stroke-width="${n(o.w || Math.max(.9, w))}"/>` : '');
 return `<g class="fr rg ${o.cl || ''}" transform="translate(${n(x)} ${n(y)})${o.rot ? ` rotate(${o.rot})` : ''}">${g}${s ? `<text class="ft" x="${n(H * .577 + 3)}" y="${n(-H + h * 1.12)}" style="font-size:${n(o.f || h * 1.18)}px">${s}</text>` : ''}</g>`;
};
/* repère rond avec sa ligne de rappel */
T.bulle = (x, y, l, xp, yp, o = {}) => `${xp != null ? `<path class="tn ${o.cl || ''}" d="M${n(x)} ${n(y)}L${n(xp)} ${n(yp)}"/><circle class="pt ${o.cl || ''}" cx="${n(xp)}" cy="${n(yp)}" r="2"/>` : ''}<circle class="bu ${o.cl || ''}" cx="${n(x)}" cy="${n(y)}" r="${o.r || 10}"/><text class="bt" x="${n(x)}" y="${n(y + (o.r || 10) * .44)}" text-anchor="middle">${l}</text>`;
/* vecteur d'une chaîne de cotes ; dbl = la cote condition, tracée en double trait */
T.vect = (x1, x2, y, s, o = {}) => {
 const d = Math.sign(x2 - x1), c = o.cl || 'vc', xt = o.x ?? (x1 + x2) / 2, m = Math.min(7, Math.abs(x2 - x1) * .75);
 const f = `<path class="${c}f" d="M${n(x2)} ${y}L${n(x2 - d * m)} ${n(y - m * .52)}V${n(y + m * .52)}Z"/>`;
 const l = o.dbl ? `<path class="${c}" d="M${n(x1)} ${n(y - 1.7)}H${n(x2 - d * m * .8)}M${n(x1)} ${n(y + 1.7)}H${n(x2 - d * m * .8)}"/>` : `<path class="${c}" d="M${n(x1)} ${y}H${n(x2 - d * m * .8)}"/>`;
 return `<g data-v="${o.id || ''}">${l}${f}<circle class="${c}f" cx="${n(x1)}" cy="${y}" r="2.1"/>${s ? T.txt(xt, y - 6, s, 'lab ' + (o.tc || ''), 'text-anchor="middle"') : ''}</g>`;
};
T.vectV = (x, y1, y2, s, o = {}) => {
 const d = Math.sign(y2 - y1), c = o.cl || 'vc', yt = o.y ?? (y1 + y2) / 2 + 5;
 return `<g>${o.dbl ? `<path class="${c}" d="M${n(x - 1.7)} ${n(y1)}V${n(y2 - d * 6)}M${n(x + 1.7)} ${n(y1)}V${n(y2 - d * 6)}"/>` : `<path class="${c}" d="M${x} ${n(y1)}V${n(y2 - d * 6)}"/>`}<path class="${c}f" d="M${x} ${n(y2)}L${n(x - 3.6)} ${n(y2 - d * 7)}H${n(x + 3.6)}Z"/><circle class="${c}f" cx="${x}" cy="${n(y1)}" r="2.1"/>${s ? T.txt(x + (o.dx ?? 9), yt, s, 'lab ' + (o.tc || ''), `text-anchor="${o.an || 'start'}"`) : ''}</g>`;
};
/* flèche d'effort, pleine et large */
T.effort = (x, y, dx, cl = 'ef') => { const d = Math.sign(dx), X = x + dx; return `<path class="${cl}" d="M${n(x)} ${n(y - 3.5)}H${n(X - d * 11)}V${n(y - 8)}L${n(X)} ${y}L${n(X - d * 11)} ${n(y + 8)}V${n(y + 3.5)}H${n(x)}Z"/>`; };
T.svg = (w, h, s, lab, at = '') => `<svg class="sc" viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab}" ${at}>${s}</svg>`;
}
