/* verin.js — le produit de l'étude, dessiné : le moteur de portail en coupe (VERIN.coupe) et le portail vu de dessus (VERIN.plan).
   Copie indépendante des dessins du module « Du besoin à la solution » : mêmes cotes, mêmes repères. Longueurs raccourcies sur la coupe.
   Conventions du dessin technique : ce qui est coupé est hachuré ; les axes, les vis et les billes ne sont jamais coupés. */
{
const { f, z, t, l, c, e, b, tr } = DESSIN, n1 = x => Math.round(x * 10) / 10;
const G = { o: ['#f7d9a0', '#d79a4a', '#8f5a1c'], u: ['#ffc7a3', '#d8743c', '#8f3f17'], a: ['#ffffff', '#dfe4ec', '#a3adbd'], i: ['#ffffff', '#b8c1cf', '#667082'] };
document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(G).map(([k, q]) => ['', 'h'].map(o => `<linearGradient id="g-${k}${o}" x1="0" y1="0" x2="${o ? 1 : 0}" y2="${o ? 0 : 1}"><stop offset="0" stop-color="${q[1]}"/><stop offset=".26" stop-color="${q[0]}"/><stop offset=".55" stop-color="${q[1]}"/><stop offset="1" stop-color="${q[2]}"/></linearGradient>`).join('')).join('')}
<linearGradient id="g-y" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#59626f"/><stop offset=".25" stop-color="#eef1f6"/><stop offset=".5" stop-color="#a5aebc"/><stop offset="1" stop-color="#4c5563"/></linearGradient>
${[['hj', '#ffd35c', '#8a5b06'], ['hm', '#cdd4de', '#4c5766'], ['ho', '#e8b46a', '#7a4a12'], ['ha', '#e4e8ef', '#6c778a']].map(([k, q, w], i) => `<pattern id="${k}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(${i % 2 ? -45 : 45})"><rect width="5" height="5" fill="${q}"/><path d="M0 0V5" stroke="${w}" stroke-width="1.1"/></pattern>`).join('')}</defs></svg>`);

/* un filet trapézoïdal vu de côté, axe horizontal */
const filet = (m, x0, x1, y, r, h, p) => { let u = `M${x0} ${y - r + h}`, d = ''; const N = Math.round((x1 - x0) / p); for (let i = 0; i < N; i++) { const x = x0 + i * p; u += `L${n1(x + p * .12)} ${y - r + h}L${n1(x + p * .3)} ${y - r}L${n1(x + p * .58)} ${y - r}L${n1(x + p * .76)} ${y - r + h}`; } u += `L${x1} ${y - r + h}V${y + r - h}`; for (let i = N - 1; i >= 0; i--) { const x = x0 + i * p + p / 2; u += `L${n1(Math.min(x1, x + p * .76))} ${y + r - h}L${n1(Math.min(x1, x + p * .58))} ${y + r}L${n1(x + p * .3)} ${y + r}L${n1(x + p * .12)} ${y + r - h}`; } for (let i = 0; i < N; i++) { const x = x0 + i * p; d += `M${n1(x + p * .3)} ${y - r}L${n1(Math.min(x1, x + p * .8))} ${y + r}M${n1(x + p * .58)} ${y - r}L${n1(Math.min(x1, x + p * 1.08))} ${y + r}`; } return f(m, u + `L${x0} ${y + r - h}Z`) + t(d, 'stroke-width=".9" opacity=".55"'); };
/* les hachures : f('hm!', …) remplit avec le motif hm */
const mat = s => s.replace(/url\(#g-(h[jmoa])!\)/g, 'url(#$1)').replace(/url\(#g-var\((--[a-z]+)\)\)/g, 'var($1)').replace(/url\(#g-light-dark\(([^)]*)\)\)/g, 'light-dark($1)');
/* implantation, en mm : gond en (0, 0) ; attache du pilier en (-100, 220) ; attache du vantail en (900, 60) quand il est fermé */
const D = { A: 220, B: 100, D: 900, c: 60, larg: 2000 };
D.geo = a => { const r = a * Math.PI / 180, q = [D.D * Math.cos(r) - D.c * Math.sin(r), D.D * Math.sin(r) + D.c * Math.cos(r)], p = [-D.B, D.A]; return { p, q, l: Math.hypot(q[0] - p[0], q[1] - p[1]) }; };
/* ==================== le vérin en coupe ====================
   Axe horizontal, attache du pilier en (0, 0), sortie s de 0 à 160. Longueurs raccourcies, diamètres vrais entre eux.
   Chaque pièce porte data-pc ; pt donne le point où s'arrête son repère, côté bas (y > 0). */
const pc = (n, ...k) => `<g class="pc" data-pc="${n}">${k.join('')}</g>`, dbl = (m, x, y0, y1, w) => b(m, x, y0, w, y1 - y0, 0) + b(m, x, -y1, w, y1 - y0, 0);
const VERIN = window.VERIN = {
  course: 160,
  pt: s => ({ chape: [478 + s, 13], tige: [456 + s * .55, 16], racleur: [450, 22], bague: [437, 19], ecrou: [250 + s, 20], vis: [s > 40 ? 232 + s * .25 : 402, 9], tube: [330, 30], palier: [214, 20], axe: [478 + s, 8], reducteur: [146, 31], moteur: [82, 28], codeur: [47, 12], presse: [58, 50], attache: [-4, 13], torique: [40, 34] }),
  coupe(s, sansCable) {
    const xn = 234 + s, xt = 478 + s;
    return mat([
      /* cavité */
      `<path d="M36 -33H204V-27H436V27H204V33H36Z" fill="var(--cav)" class="z"/>`,
      pc('attache', f('m', 'M24-9H10.700A14 14 0 1 0 10.700 9H24Z'), c('var(--cav)', 0, 0, 6)),
      pc('codeur', b('#d0402f', 44, -13, 5, 13, 0), b('#3f6fce', 44, 0, 5, 13, 0), b('v', 37.500, -20, 3, 40, 0), b('n', 40.500, -4, 2.500, 8, 0)),
      pc('moteur', b('i', 49, -3.500, 74, 7, 0), dbl('hm!', 52, 27, 31, 64), dbl('n', 62, 18, 27, 42), b('u', 58, -14, 50, 28, 5), b('y', 64, -14, 38, 28, 0), t('M69-14V14M74-14V14M79-14V14M84-14V14M89-14V14M94-14V14M99-14V14', 'stroke-width=".8" opacity=".5"'), b('hm!', 52, -31, 4, 62, 0), b('hm!', 112, -31, 4, 25, 0), b('hm!', 112, 6, 4, 25, 0), b('o', 108, -7, 4, 14, 0)),
      pc('reducteur', dbl('hm!', 120, 26, 32, 50),
        ...[[122, 1], [146, 0]].map(([x]) => b('o', x, -6.500, 18, 13, 0) + t(`M${x}-3.500h18M${x} 0h18M${x} 3.500h18`, 'stroke-width=".7" opacity=".6"') + [-1, 1].map(q => b('i', x + 1, q > 0 ? 6.500 : -26, 16, 19.500, 0) + t([10, 13.200, 19.200, 22.500].map(y => `M${x + 1} ${q * y}h16`).join(''), 'stroke-width=".7" opacity=".55"') + b('n', x - 1, q * 16.200 - 2.400, 24, 4.800, 1)).join('') + b('m', x + 19.500, -21, 4.500, 42, 1)).join(''), b('i', 169, -7, 36, 14, 0), dbl('m', 172, 6, 13, 29), b('n', 184.500, -13, 4, 26, 0)),
      pc('palier', dbl('ha!', 204, 20.500, 33, 25), b('i', 204, -7, 28, 14, 0), dbl('m', 206, 7, 10, 10), dbl('m', 206, 17.500, 20.500, 10), [-13.700, 13.700].map(y => c('x', 211, y, 3.900)).join(''), dbl('m', 218, 7, 20, 3), dbl('m', 226, 7, 20, 3), [-13.700, 13.700].map(y => c('x', 223.500, y, 3.200)).join('')),
      pc('tige', `<rect x="${xn + 28}" y="-12.5" width="${xt - 26 - xn - 28}" height="25" fill="var(--cav)" class="z"/>`, dbl('i', xn + 22, 12.500, 16.500, xt - xn - 38), b('i', xt - 26, -16.500, 14, 33, 1)),
      pc('vis', filet('y', 231, 439, 0, 9.500, 3.200, 8)),
      pc('ecrou', dbl('ho!', xn, 9.500, 20, 30), dbl('ho!', xn + 28, 9.500, 12.500, 8), dbl('n', xn + 5, 20, 26, 13)),
      pc('tube', dbl('hj!', 229, 26, 31, 197)),
      pc('carter', f('hj!', 'M24-37H204V-32H34V32H52V37H24Z'), f('hj!', 'M64 32H204V37H64Z'), f('hj!', 'M204-37H229V-31H204Z'), f('hj!', 'M204 31H229V37H204Z'), f('hj!', 'M20-22H34V22H20Z')),
      pc('nez', f('hj!', 'M426-31H458V-22H444V-20.500H430V-26H426Z'), f('hj!', 'M426 31H458V22H444V20.500H430V26H426Z')),
      pc('bague', dbl('ho!', 430, 16.500, 20.500, 14)),
      pc('racleur', f('n', 'M446-21.500H456V-19L462-16.500L455-17.500L446-18.500Z'), f('n', 'M446 21.500H456V19L462 16.500L455 17.500L446 18.500Z')),
      pc('torique', [-34.500, 34.500].map(y => c('n', 29, y, 2.600)).join(''), [-29, 29].map(y => c('n', 428, y, 2)).join('')),
      pc('presse', b('n', 52, 32, 12, 9, 1), b('m', 50, 40, 16, 5, 1), sansCable ? '' : `<path d="M58 45C58 62 40 60 22 60" class="m1" stroke-width="7.500"/><path d="M58 45C58 62 40 60 22 60" class="m2" stroke="#3b4455" stroke-width="5"/>`),
      pc('chape', f('m', `M${xt - 12}-9H${xt - 10.7}A14 14 0 1 1 ${xt - 10.7} 9H${xt - 12}Z`), c('var(--cav)', xt, 0, 6)),
      pc('axe', c('j', xt, 0, 9), c('#0b0e14', xt, -2, 2.6, 'class="z"'), b('#0b0e14', xt - 1.200, -2, 2.4, 7.500, 0, 'class="z"')),
      `<path d="M-22 0H${xt - 9}M${xt + 9} 0H${xt + 22}" class="mix"/>`].join(''));
  },
  /* ==================== le portail vu de dessus, en mm : la rue en haut, la cour en bas ==================== */
  plan(a, o = {}) {
    const { p, q, l } = D.geo(a), an = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI, corps = 650, L = D.larg;
    const verin = `<g transform="translate(${n1(p[0])} ${n1(p[1])}) rotate(${n1(an)})"><g class="gros">${b('i', 560, -13, l - 560, 26, 0)}${b('j', 0, -22, 60, 44, 8)}${b('j', 40, -38, corps - 90, 76, 12)}${b('n', 590, -28, 38, 56, 6)}${c('m', 0, 0, 30)}${c('n', 0, 0, 13)}${c('m', l, 0, 30)}${c('j', l, 0, 17)}</g></g>`;
    const vantail = `<g class="gros">${b('w', 0, -27, L, 54, 4)}${[250, 500, 750, 1000, 1250, 1500, 1750].map(x => t(`M${x}-27V27`, 'opacity=".45"')).join('')}${b('m', D.D - 70, 20, 140, 44, 4)}</g>`;
    return mat(`${o.fantome ? `<g class="gros"><path d="M${L} 0A${L} ${L} 0 0 1 0 ${L}" fill="none" style="stroke:var(--mute);stroke-width:1.2" stroke-dasharray="6 5"/></g><g transform="rotate(${o.fantome})" opacity=".42">${vantail}</g>` : ''}<g class="gros">${b('light-dark(#ddd4c5,#8f8778)', -400, -170, 360, 340, 0)}${t('M-280-170V170M-160-170V170M-400 0H-40', 'opacity=".28"')}${b('light-dark(#ddd4c5,#8f8778)', -530, -90, 130, 180, 0)}${f('m', `M-160 170H${p[0] + 46}V${p[1] + 24}H${p[0] - 46}V200H-160Z`)}</g><g transform="rotate(${n1(a)})">${vantail}</g><g class="gros">${c('m', 0, 0, 36)}${c('n', 0, 0, 14)}</g>${verin}`);
  }
};
}
