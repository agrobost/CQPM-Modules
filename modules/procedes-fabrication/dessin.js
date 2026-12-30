/* dessin.js — la boîte à dessiner des animations (window.K).
   Une animation est une fonction f(t, s) qui renvoie le dessin SVG de l'instant t (0 au début, 1 à la fin ; s = le même instant en secondes).
   Rien n'est enregistré d'une image à l'autre : on peut donc avancer, reculer ou s'arrêter où on veut. Cadre de 480 × 300.
   LES COULEURS ONT UN SENS, le même dans tous les dessins :
     p  bleu    la pièce, la matière solide            pl clair, pd foncé, pf fond d'un trou, dans l'ombre
     h  orange  ce qui est chaud, fondu ou encore mou, et l'énergie (étincelle, laser, arc, flamme)
     o  gris    l'outil, le moule                      ol clair, od foncé ; b bâti de la machine
     a  rose    ce qu'on ajoute : colle, liant, cire, métal d'apport, couche de protection
     e  cyan    l'eau, l'air, le gaz
     m  blanc   les flèches : le mouvement, l'effort */
window.K = (() => {
const C = { p: '#4fa9ee', pl: '#a9dbff', pd: '#1f6ba8', pf: '#17405f', o: '#aeb9c2', ol: '#e4eaee', od: '#6b7883', b: '#46545a', bd: '#2c383c', h: '#ff8a2a', hl: '#ffdc6b', hr: '#e8432a', a: '#ea8ad3', ad: '#a9478f', e: '#a5e4f0', ed: '#4fa3b8', m: '#ffffff', n: '#121a1a', s: '#a39a86', sd: '#746c5b', f: '#1c2624' };
const n = v => Math.round(v * 100) / 100, co = f => C[f] || (f.startsWith('#') || f.includes('(') || f === 'none' ? f : `url(#k-${f})`);
const TR = `stroke="${C.n}" stroke-width="1.4" stroke-linejoin="round"`;
/* formes : couleur = une lettre du tableau, ou un dégradé : pv, ov, bv, hv, av (cylindre couché), ph, oh, bh, hh, ah (cylindre debout), ou un motif : q poudre, qs sable, qm mousse */
const R = (x, y, w, h, f = 'p', r = 0, x2 = '') => w > 0 && h > 0 ? `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${r ? ` rx="${r}"` : ''} fill="${co(f)}" ${x2 || TR}/>` : '';
const O = (x, y, r, f = 'p', x2 = '') => r > 0 ? `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${co(f)}" ${x2 || TR}/>` : '';
const E = (x, y, a, b, f = 'p', x2 = '') => a > 0 && b > 0 ? `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}" fill="${co(f)}" ${x2 || TR}/>` : '';
const D = (d, f = 'p', x2 = '') => `<path d="${d}" fill="${co(f)}" ${x2 || TR}/>`;
const L = (d, f = 'm', w = 2, x2 = '') => `<path d="${d}" fill="none" stroke="${co(f)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x2}/>`;
const G = (tr, ...k) => `<g transform="${tr}">${k.flat().join('')}</g>`;
const NT = 'stroke="none"';
const op = (o, ...k) => o <= 0 ? '' : o >= 1 ? k.join('') : `<g opacity="${n(o)}">${k.join('')}</g>`;
/* hachures d'une pièce coupée, posées par-dessus la même forme */
const Hx = d => `<path d="${d}" fill="url(#k-hac)" stroke="none"/>`;
const DC = (d, f) => D(d, f) + Hx(d), rd = (x, y, w, h) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`, RC = (x, y, w, h, f) => w > 0 && h > 0 ? DC(rd(x, y, w, h), f) : '';
/* temps */
const U = (t, a, b) => t <= a ? 0 : t >= b ? 1 : (t - a) / (b - a), u = (t, a, b) => { const k = U(t, a, b); return k * k * (3 - 2 * k); };
const mix = (a, b, k) => a + (b - a) * k, cyc = (s, d) => (s / d) % 1, va = (s, d) => { const k = cyc(s, d); return k < .5 ? u(k, 0, .5) : 1 - u(k, .5, 1); };
const rnd = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const PI = Math.PI, pol = (x, y, r, a) => [x + r * Math.cos(a * PI / 180), y + r * Math.sin(a * PI / 180)];
/* flèches : V droite, W tournante (angles en degrés, sens des aiguilles quand a1 > a0), ry pour une rotation vue de côté */
const tete = (x, y, a, k, f) => `<path d="M0 0L${-9 * k} ${-5.6 * k}L${-6.5 * k} 0L${-9 * k} ${5.6 * k}Z" transform="translate(${n(x)} ${n(y)}) rotate(${n(a)})" fill="${co(f)}" stroke="${C.f}" stroke-width="1"/>`;
const V = (x1, y1, x2, y2, f = 'm', w = 3.4) => { const a = Math.atan2(y2 - y1, x2 - x1), k = w / 2.6, q = 6 * k; return Math.hypot(x2 - x1, y2 - y1) < q ? '' : L(`M${n(x1)} ${n(y1)}L${n(x2 - q * Math.cos(a))} ${n(y2 - q * Math.sin(a))}`, f, w) + tete(x2, y2, a * 180 / PI, k, f); };
const W = (x, y, r, a0, a1, f = 'm', ry = r, w = 3.4) => { const P = a => [x + r * Math.cos(a * PI / 180), y + ry * Math.sin(a * PI / 180)], q = a1 > a0 ? 1 : -1, k = w / 2.6, da = Math.min(Math.abs(a1 - a0) / 3, 340 * k / Math.max(r, ry) / PI * 1.0), ab = a1 - q * da, [xa, ya] = P(a0), [xb, yb] = P(ab), [xc, yc] = P(a1); return L(`M${n(xa)} ${n(ya)}A${r} ${ry} 0 ${Math.abs(ab - a0) > 180 ? 1 : 0} ${q > 0 ? 1 : 0} ${n(xb)} ${n(yb)}`, f, w) + tete(xc, yc, Math.atan2(yc - yb, xc - xb) * 180 / PI, k, f); };
/* texte et repère : T(x, y, texte, px, py) trace un trait jusqu'au point (px, py) ; ancre s, m ou e */
const T = (x, y, s, px, py, a = 'm') => { let l = ''; const w = s.length * 8.1, g = a === 'm' ? x - w / 2 : a === 'e' ? x - w : x; x += g < 5 ? 5 - g : g + w > 475 ? 475 - g - w : 0; const x0 = a === 'm' ? x - w / 2 : a === 'e' ? x - w : x, x1 = x0 + w; if (px !== undefined) { const sx = Math.max(x0 - 4, Math.min(x1 + 4, px)), sy = Math.max(y - 15, Math.min(y + 7, py)); l = `<path d="M${n(sx)} ${n(sy)}L${n(px)} ${n(py)}" class="rp"/><circle cx="${n(px)}" cy="${n(py)}" r="2.6" class="rt"/>`; } return `<g class="et">${l}<text x="${n(x)}" y="${n(y)}" text-anchor="${a === 'm' ? 'middle' : a === 'e' ? 'end' : 'start'}">${s}</text></g>`; };
/* un cylindre qui tourne, vu de côté : des génératrices qui défilent. a en tours */
const Z = (x, y, w, h, a, k = 5, f = C.n, sw = 1.6) => { let s = ''; for (let i = 0; i < k; i++) { const b = (a + i / k) * 2 * PI, c = Math.cos(b); if (c > .05) s += `<path d="M${n(x)} ${n(y + h / 2 + Math.sin(b) * h / 2)}h${n(w)}" stroke="${f}" stroke-width="${n(sw * c + .3)}" opacity="${n(.55 * c)}"/>`; } return s; };
const Zv = (x, y, w, h, a, k = 5, f = C.n, sw = 1.6) => { let s = ''; for (let i = 0; i < k; i++) { const b = (a + i / k) * 2 * PI, c = Math.cos(b); if (c > .05) s += `<path d="M${n(x + w / 2 - Math.sin(b) * w / 2)} ${n(y)}v${n(h)}" stroke="${f}" stroke-width="${n(sw * c + .3)}" opacity="${n(.55 * c)}"/>`; } return s; };
/* lueur, étincelles, gouttes : dir et ouv en degrés */
const H = (x, y, r, o = 1) => r <= 0 || o <= 0 ? '' : `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="url(#k-lu)" opacity="${n(o)}"/>`;
const X = (x, y, s, { k = 14, dir = -90, ouv = 90, l = 60, v = 1.6, g = 40, f = 'hl', w = 1.8 } = {}) => { let r = ''; for (let i = 0; i < k; i++) { const c = s * v * (.7 + rnd(i + 3) * .6) + rnd(i), q = c % 1, z = Math.floor(c) * 31 + i, a = (dir + (rnd(z) - .5) * ouv) * PI / 180, d = l * (.45 + .55 * rnd(z + 7)), P = b => [x + Math.cos(a) * d * b, y + Math.sin(a) * d * b + g * b * b], A = P(q), B = P(Math.max(0, q - .14)); r += `<path d="M${n(B[0])} ${n(B[1])}L${n(A[0])} ${n(A[1])}" stroke="${co(f)}" stroke-width="${w}" stroke-linecap="round" opacity="${n(1 - q * q)}"/>`; } return r; };
/* grains semés dans une boîte */
const Q = (x, y, w, h, k, f = 'p', r = 2, g = 1) => { let s = ''; for (let i = 0; i < k; i++) s += `<circle cx="${n(x + rnd(i * 3 + g) * w)}" cy="${n(y + rnd(i * 5 + g * 2) * h)}" r="${n(r * (.6 + .7 * rnd(i + g)))}" fill="${co(f)}"/>`; return s; };
/* copeau enroulé, qui part de (x, y) */
const cop = (x, y, r, tours, a = 0, sens = 1, f = 'pl', w = 3.2) => { if (tours <= 0) return ''; let d = ''; const N = Math.max(4, Math.ceil(tours * 14)); for (let i = 0; i <= N; i++) { const b = i / N * tours, R1 = r * (1 - .62 * b / Math.max(tours, 1.4)), q = (a + sens * b * 360) * PI / 180, X1 = x - Math.cos(a * PI / 180) * r + Math.cos(q) * R1, Y1 = y - Math.sin(a * PI / 180) * r + Math.sin(q) * R1; d += (i ? 'L' : 'M') + n(X1) + ' ' + n(Y1); } return L(d, C.n, w + 2) + L(d, f, w); };
/* roue dentée */
const dents = (x, y, r, z, h, a = 0, k = .5) => { let d = ''; const p = 360 / z; for (let i = 0; i < z; i++) { const b = a + i * p, q = [[r - h, 0], [r - h, p * (1 - k) * .62], [r, p * (1 - k)], [r, p * (1 - k * .38)]]; q.forEach(([ra, da], j) => { const [px, py] = pol(x, y, ra, b + da); d += (i || j ? 'L' : 'M') + n(px) + ' ' + n(py); }); } return d + 'Z'; };
/* flamme et chaleur qui monte */
const fla = (x, y, h, s, w = h * .42) => { const k = 1 + .1 * Math.sin(s * 23) + .06 * Math.sin(s * 37 + x), q = 3 * Math.sin(s * 13 + x), f = (a, b, c) => `<path d="M${n(x - b / 2)} ${n(y)}Q${n(x - b * .62)} ${n(y - a * .45)} ${n(x + q)} ${n(y - a)}Q${n(x + b * .62)} ${n(y - a * .45)} ${n(x + b / 2)} ${n(y)}Q${n(x)} ${n(y + b * .3)} ${n(x - b / 2)} ${n(y)}Z" fill="${c}"/>`; return f(h * k, w, C.hr) + f(h * k * .7, w * .72, C.h) + f(h * k * .4, w * .42, C.hl); };
const onde = (x, y, h, s, f = 'h') => [0, 1, 2].map(i => { const q = i * 11 - 11, d = Math.sin(s * 5 + i) * 3; return L(`M${x + q} ${y}q${n(5 + d)} ${n(-h / 4)} 0 ${n(-h / 2)}t0 ${n(-h / 2)}`, f, 2.4, 'opacity=".85"'); }).join('');
/* couleur entre chaud et froid : k = 0 chaud, 1 froid */
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), te = (a, b, k) => { const A = hex(C[a] || a), B = hex(C[b] || b); k = Math.max(0, Math.min(1, k)); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); }, froid = k => k < .5 ? te('h', '#b0584a', k * 2) : te('#b0584a', 'p', k * 2 - 1);
/* vis à filets, vue de côté : a en tours */
const vis = (x, y, w, h, pas, a, f = 'ov') => { let s = R(x, y + h * .18, w, h * .64, f); for (let i = -1; i * pas < w + pas; i++) { const q = x + i * pas + (a % 1) * pas; if (q > x - pas * .2 && q < x + w - pas * .3) s += D(`M${n(Math.max(x, q))} ${n(y)}h${n(pas * .22)}l${n(pas * .4)} ${n(h)}h${n(-pas * .22)}Z`, 'ol'); } return s; };
/* visserie du bâti */
const boulon = (x, y, r = 5) => O(x, y, r, 'od') + L(`M${x - r * .5} ${y}h${r}`, C.n, 1.4);
const sol = (y = 272) => `<path d="M0 ${y}H480V300H0Z" fill="${C.bd}"/>`;
/* ne garder que ce qui est dans la forme d (chaque appel a son propre nom) */
let nc = 0; const clip = (d, ...k) => { const i = 'k-c' + (nc = (nc + 1) % 90000); return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${k.flat().join('')}</g>`; };
/* louche qui verse à gauche : le bec est en (x, y), a = angle, le filet descend jusqu'à y2 */
const louche = (x, y, a, y2, on, f = 'h') => (on ? L(`M${n(x)} ${n(y)}V${n(y2)}`, f, 7) + L(`M${n(x)} ${n(y)}V${n(y2)}`, 'hl', 2.4) + H(x, y2, 16, .7) : '') + G(`translate(${n(x)} ${n(y)}) rotate(${n(a)}) translate(30 20)`, D('M-24 -14L-20 22Q0 28 20 22L24 -14Z', f, NT), D('M-32 -21L-24 -14L-19 21H19L25 -20H32L25 28H-25L-30 -16Z', 'b'), R(26, -10, 60, 7, 'od', 3));
const DEFS = (() => { const gr = (id, v, c, d, l) => `<linearGradient id="k-${id}" x1="0" y1="0" x2="${v ? 0 : 1}" y2="${v ? 1 : 0}"><stop offset="0" stop-color="${d}"/><stop offset=".3" stop-color="${l}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient>`; return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${[['p', C.p, C.pd, C.pl], ['o', C.o, C.od, C.ol], ['b', C.b, C.bd, '#70828a'], ['h', C.h, '#b8381b', C.hl], ['a', C.a, C.ad, '#ffd3f2'], ['e', C.e, C.ed, '#e8fbff']].map(([k, c, d, l]) => gr(k + 'v', 1, c, d, l) + gr(k + 'h', 0, c, d, l)).join('')}
<radialGradient id="k-lu"><stop offset="0" stop-color="#fffbe6"/><stop offset=".22" stop-color="#ffd968" stop-opacity=".9"/><stop offset=".55" stop-color="#ff7a1f" stop-opacity=".38"/><stop offset="1" stop-color="#ff5a1f" stop-opacity="0"/></radialGradient>
<pattern id="k-hac" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V9" stroke="#0c1414" stroke-width="1.6" opacity=".42"/></pattern>
<pattern id="k-q" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="${C.pd}"/>${[[2, 3], [7, 1.5], [10.5, 5], [5, 7], [1.5, 10], [9, 10.5], [6, 11.5], [11.5, 0]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="${1.7 + i % 3 * .3}" fill="${i % 2 ? C.p : C.pl}"/>`).join('')}</pattern>
<pattern id="k-qs" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="${C.sd}"/>${[[2, 3], [8, 2], [12, 6], [5, 8], [2, 12], [9, 11], [13, 13]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="${1.3 + i % 3 * .4}" fill="${i % 2 ? C.s : '#c2b9a3'}"/>`).join('')}</pattern>
<pattern id="k-qm" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="${C.p}"/>${[[4, 4, 3], [12, 3, 2.2], [9, 10, 3.2], [2, 12, 2.4], [14, 14, 2.4]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="${C.pl}" stroke="${C.pd}" stroke-width=".8"/>`).join('')}</pattern>
<pattern id="k-tis" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="${C.pd}"/><path d="M0 0h8v8H0zM8 8h8v8H8z" fill="${C.p}"/><path d="M2 0v8M5 0v8M10 8v8M13 8v8" stroke="${C.pl}" stroke-width=".9" opacity=".7"/><path d="M8 2h8M8 5h8M0 10h8M0 13h8" stroke="${C.p}" stroke-width=".9"/></pattern>
</defs></svg>`; })();
return { C, n, R, O, E, D, L, G, NT, op, Hx, DC, RC, rd, U, u, mix, cyc, va, rnd, PI, pol, V, W, T, Z, Zv, H, X, Q, cop, dents, fla, onde, te, froid, vis, boulon, sol, DEFS, co, clip, louche };
})();
/* Les fiches des procédés s'ajoutent ici, famille par famille (fichiers f-*.js). */
window.PROCEDES = [];
