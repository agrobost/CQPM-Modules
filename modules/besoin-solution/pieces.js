/* pieces.js — les dessins du moteur de portail : les solutions en petites images de 120 × 80 (pic3), le vérin en coupe (VERIN.coupe),
   et le portail vu de dessus (VERIN.plan). Le trait et les matières viennent d'images.js ; ici s'ajoutent le bronze, le cuivre, l'aluminium et le polymère.
   Conventions du dessin technique : ce qui est coupé est hachuré ; les axes, les vis et les billes ne sont jamais coupés. */
{
const { f, z, t, l, c, e, b, tr } = DESSIN, n1 = x => Math.round(x * 10) / 10;
const G = { o: ['#f7d9a0', '#d79a4a', '#8f5a1c'], u: ['#ffc7a3', '#d8743c', '#8f3f17'], a: ['#ffffff', '#dfe4ec', '#a3adbd'], i: ['#ffffff', '#b8c1cf', '#667082'] };
document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(G).map(([k, q]) => ['', 'h'].map(o => `<linearGradient id="g-${k}${o}" x1="0" y1="0" x2="${o ? 1 : 0}" y2="${o ? 0 : 1}"><stop offset="0" stop-color="${q[1]}"/><stop offset=".26" stop-color="${q[0]}"/><stop offset=".55" stop-color="${q[1]}"/><stop offset="1" stop-color="${q[2]}"/></linearGradient>`).join('')).join('')}
<linearGradient id="g-y" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#59626f"/><stop offset=".25" stop-color="#eef1f6"/><stop offset=".5" stop-color="#a5aebc"/><stop offset="1" stop-color="#4c5563"/></linearGradient>
${[['hj', '#ffd35c', '#8a5b06'], ['hm', '#cdd4de', '#4c5766'], ['ho', '#e8b46a', '#7a4a12'], ['ha', '#e4e8ef', '#6c778a']].map(([k, q, w], i) => `<pattern id="${k}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(${i % 2 ? -45 : 45})"><rect width="5" height="5" fill="${q}"/><path d="M0 0V5" stroke="${w}" stroke-width="1.1"/></pattern>`).join('')}</defs></svg>`);

/* une roue dentée : centre, rayon de tête, rayon de pied, nombre de dents, décalage en dents ; int = denture intérieure */
const dents = (x, y, ra, rf, n, d = 0) => { let p = ''; for (let i = 0; i < n; i++) [[-.27, rf], [-.13, ra], [.13, ra], [.27, rf]].forEach(([u, r]) => { const a = (i + u + d) / n * 2 * Math.PI; p += (p ? 'L' : 'M') + n1(x + Math.cos(a) * r) + ' ' + n1(y + Math.sin(a) * r); }); return p + 'Z'; };
const roue = (m, x, y, ra, rf, n, d, al = 5) => f(m, dents(x, y, ra, rf, n, d)) + c(m, x, y, rf * .72, 'style="stroke-opacity:.35"') + c('#39434f', x, y, al);
/* un filet trapézoïdal vu de côté, axe horizontal */
const filet = (m, x0, x1, y, r, h, p) => { let u = `M${x0} ${y - r + h}`, d = ''; const N = Math.round((x1 - x0) / p); for (let i = 0; i < N; i++) { const x = x0 + i * p; u += `L${n1(x + p * .12)} ${y - r + h}L${n1(x + p * .3)} ${y - r}L${n1(x + p * .58)} ${y - r}L${n1(x + p * .76)} ${y - r + h}`; } u += `L${x1} ${y - r + h}V${y + r - h}`; for (let i = N - 1; i >= 0; i--) { const x = x0 + i * p + p / 2; u += `L${n1(Math.min(x1, x + p * .76))} ${y + r - h}L${n1(Math.min(x1, x + p * .58))} ${y + r}L${n1(x + p * .3)} ${y + r}L${n1(x + p * .12)} ${y + r - h}`; } for (let i = 0; i < N; i++) { const x = x0 + i * p; d += `M${n1(x + p * .3)} ${y - r}L${n1(Math.min(x1, x + p * .8))} ${y + r}M${n1(x + p * .58)} ${y - r}L${n1(Math.min(x1, x + p * 1.08))} ${y + r}`; } return f(m, u + `L${x0} ${y + r - h}Z`) + t(d, 'stroke-width=".9" opacity=".55"'); };
const billes = (L, r) => L.map(([x, y]) => c('x', x, y, r)).join('');
const fl = (x, y, dx, dy, m = 'var(--fp)') => { const L = Math.hypot(dx, dy), u = dx / L, v = dy / L, X = x + dx, Y = y + dy; return `<path d="M${x} ${y}L${n1(X - u * 6)} ${n1(Y - v * 6)}" class="m2" stroke="${m}" stroke-width="3"/><path d="M${n1(X)} ${n1(Y)}l${n1(-u * 9 - v * 4.6)} ${n1(-v * 9 + u * 4.6)}l${n1(v * 9.2)} ${n1(-u * 9.2)}z" class="z" fill="${m}"/>`; };
const mot = (x, y, s, q = 11, m = '#fff', a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" class="z" font-size="${q}" font-weight="700" fill="${m}">${s}</text>`;
const goutte = (x, y, s = 1) => tr(`translate(${x} ${y}) scale(${s})`, '<path d="M0-7C4-1 5 1 5 4a5 5 0 0 1-10 0c0-3 1-5 5-11z" fill="#5b9bff" stroke="#1f4fae" stroke-width="1.2" class="z"/>');

const P3 = {
  moteurCC: l('M30 32H16V14M30 48H16V66', 'stroke-width="2.6"') + mot(8, 18, '+', 13, 'var(--no)') + mot(8, 70, '−', 13, 'var(--fp)') + b('m', 86, 36, 24, 8, 1.5) + b('m', 78, 28, 9, 24, 2) + b('n', 28, 17, 52, 46, 7) + b('nh', 24, 23, 8, 34, 2) + mot(55, 45, '24 V', 14),
  moteurAC: b('m', 92, 36, 20, 8, 1.5) + b('a', 22, 18, 66, 46, 6) + t('M30 18V64M37 18V64M44 18V64M51 18V64M58 18V64M65 18V64M72 18V64M79 18V64', 'opacity=".55"') + b('m', 86, 24, 8, 34, 2) + b('n', 14, 22, 9, 38, 2) + f('m', 'M30 64h12v8H26zM68 64h12l4 8H68z') + b('n', 40, 5, 32, 17, 3) + mot(56, 17.5, '230 V', 10.5),
  epicyclo: c('m', 60, 40, 37) + `<path d="${dents(60, 40, 25.6, 28.8, 36)}" fill="var(--cav)" stroke="var(--trait)" stroke-width="1.2"/>` + [-90, 30, 150].map(a => { const x = 60 + Math.cos(a * Math.PI / 180) * 18, y = 40 + Math.sin(a * Math.PI / 180) * 18; return f('i', dents(x, y, 10.4, 7.4, 12, .5)) + c('#39434f', x, y, 3); }).join('') + f('o', dents(60, 40, 10.4, 7.4, 12)) + c('#39434f', 60, 40, 3) + [[60, 7], [92, 40], [28, 40], [60, 73]].map(([x, y]) => c('#39434f', x, y, 1.7, 'class="z"')).join(''),
  roueVis: roue('o', 60, 29, 27, 22.5, 24, 0, 5.5) + tr('translate(0 62)', b('m', 8, -4.5, 104, 9, 2), filet('i', 32, 88, 0, 10.5, 4, 8)),
  paralleles: roue('i', 34, 48, 16.5, 12, 11, .5) + roue('m', 78, 38, 32.5, 28, 26, .5, 6.5) + [0, 72, 144, 216, 288].map(a => c('var(--cav)', 78 + Math.cos(a * Math.PI / 180) * 15, 38 + Math.sin(a * Math.PI / 180) * 15, 4.4)).join(''),
  visTr: filet('i', 4, 116, 40, 13, 5, 12) + f('ho!', 'M40 8H80V27L77 27L74.500 32H70L67.500 27H65L62.500 32H58L55.500 27H53L50.500 32H46L43.500 27H40Z') + f('ho!', 'M40 53H80V72H40Z'),
  visBilles: b('i', 4, 29, 112, 22, 2) + t('M8 29l5 22M20 29l5 22M32 29l5 22M44 29l5 22M56 29l5 22M68 29l5 22M80 29l5 22M92 29l5 22M104 29l5 22', 'stroke-width="3" opacity=".45"') + f('hm!', 'M38 6H82V24H38Z') + f('hm!', 'M38 56H82V74H38Z') + billes([[44, 27], [56, 27], [68, 27], [80 - 4, 27], [48, 53], [60, 53], [72, 53]], 4.6),
  cremaillere: f('m', (() => { let d = 'M4 74V58'; for (let i = 0; i < 9; i++) { const x = 4 + i * 12.5; d += `L${x + 2} 58L${x + 4.4} 49H${x + 8.4}L${x + 10.8} 58`; } return d + 'L116 58V74Z'; })()) + roue('i', 60, 29, 25.5, 17.5, 13, .25, 6),
  roulement: c('m', 60, 40, 36) + c('var(--cav)', 60, 40, 29) + billes([0, 45, 90, 135, 180, 225, 270, 315].map(a => [60 + Math.cos(a * Math.PI / 180) * 23.6, 40 + Math.sin(a * Math.PI / 180) * 23.6]), 6.2) + c('m', 60, 40, 18) + c('var(--cav)', 60, 40, 11.5),
  butee: [[34, 0], [78, 1]].map(([x]) => f('hm!', `M${x} 6H${x + 8}V24H${x}ZM${x} 56H${x + 8}V74H${x}Z`)).join('') + billes([[60, 15], [60, 65]], 9.4) + f('m', 'M42 24V56M78 24V56') + b('i', 6, 30, 30, 20, 2) + b('i', 84, 30, 30, 20, 2) + b('i', 34, 24, 52, 32, 1) + fl(4, 40, 26, 0) + fl(116, 40, -26, 0),
  obliques: [[22, 1], [64, -1]].map(([x, s]) => f('hm!', `M${x} 4H${x + 34}V${s > 0 ? 13 : 20}L${x} ${s > 0 ? 20 : 13}Z`) + f('hm!', `M${x} 76H${x + 34}V${s > 0 ? 67 : 60}L${x} ${s > 0 ? 60 : 67}Z`) + b('i', x, 30, 34, 20, 0) + billes([[x + 17, 22], [x + 17, 58]], 7) + `<path d="M${x + 17 - 9 * s} 6L${x + 17 + 9 * s} 38M${x + 17 - 9 * s} 74L${x + 17 + 9 * s} 42" class="m2" stroke="var(--fp)" stroke-width="1.8" stroke-dasharray="4 3"/>`).join('') + l('M8 40H112', 'stroke-width="1.2" stroke-dasharray="9 4 2 4"'),
  bague: b('i', 4, 27, 112, 26, 2) + f('ho!', 'M34 6H42V13H84V27H34Z') + f('ho!', 'M34 53H84V67H42V74H34Z') + l('M4 40H116', 'stroke-width="1.1" stroke-dasharray="9 4 2 4"'),
  douille: b('i', 4, 29, 112, 22, 2) + f('hm!', 'M30 6H90V20H30Z') + f('hm!', 'M30 60H90V74H30Z') + b('#cfd8e6', 30, 20, 60, 9, 0) + b('#cfd8e6', 30, 51, 60, 9, 0) + billes([36, 46, 56, 66, 76, 84].flatMap(x => [[x, 24.5], [x, 55.5]]), 4.3) + l('M4 40H116', 'stroke-width="1.1" stroke-dasharray="9 4 2 4"'),
  chape: b('i', 2, 30, 46, 20, 2) + f('m', 'M40 24H54V8H92Q104 8 104 16T92 24H66V56H92Q104 56 104 64T92 72H54V56H40Z') + b('a', 74, 26.5, 42, 27, 2) + b('j', 80, 2, 11, 76, 2.5) + b('n', 77, 1, 17, 5, 2) + t('M80 74h11'),
  rotule: b('i', 2, 30, 34, 20, 2) + c('m', 66, 40, 34) + c('#39434f', 66, 40, 25) + `<g transform="rotate(-14 66 40)">${c('i', 66, 40, 22.5)}${c('var(--cav)', 66, 40, 10)}</g>` + t('M52 24q14-9 28 0', 'opacity=".4"') + `<path d="M104 18A44 44 0 0 1 104 62" class="m2" stroke="var(--fp)" stroke-width="3"/><path d="M99.500 21l1-10 8.500 6zM99.500 59l1 10 8.500-6z" class="z" fill="var(--fp)"/>`,
  codeur: b('m', 4, 35, 34, 10, 2) + b('n', 30, 16, 12, 48, 4) + `<g>${c('#d0402f', 56, 40, 20)}<path d="M56 20A20 20 0 0 1 56 60Z" fill="#3f6fce" class="z"/>${c('var(--cav)', 56, 40, 5)}</g>` + mot(46, 45, 'N') + mot(67.5, 45, 'S') + b('v', 84, 14, 8, 52, 1.5) + b('n', 79, 32, 7, 16, 1) + l('M92 24h20M92 40h20M92 56h20', 'stroke-width="2"') + `<path d="M50 11A30 30 0 0 1 76 20" class="m2" stroke="var(--fp)" stroke-width="2.6"/><path d="M80 25l-9-2.500 7-6z" class="z" fill="var(--fp)"/>`,
  butoir: z('light-dark(#d5dbe6,#2b3850)', 'M0 60H120V80H0z') + l('M0 60H120') + b('w', 4, 6, 50, 46, 2) + t('M14 6V52M24 6V52M34 6V52M44 6V52', 'opacity=".45"') + f('m', 'M66 60V26q0-5 5-5h16q5 0 9 6l12 33z') + b('n', 58, 27, 9, 18, 2.5) + c('#39434f', 80, 52, 2.6) + c('#39434f', 97, 52, 2.6),
  finCourse: b('n', 16, 34, 62, 38, 4) + c('m', 28, 62, 4) + c('m', 66, 44, 4) + l('M30 34L30 28L84 14', 'stroke-width="4"') + c('i', 88, 14, 7.5) + b('m', 44, 24, 8, 11, 1.5) + l('M78 46h24M78 56h24M78 66h24', 'stroke-width="2"'),
  axeCle: b('i', 2, 42, 40, 18, 2) + f('m', 'M34 38H48V28H78Q88 28 88 34T78 40H60V62H78Q88 62 88 68T78 74H48V64H34Z') + b('a', 66, 42, 34, 18, 2) + b('j', 70, 14, 10, 64, 2.5) + b('j', 63, 6, 24, 15, 3) + c('#0b0e14', 75, 12, 2.6, 'class="z"') + b('#0b0e14', 73.8, 12, 2.4, 6, 0, 'class="z"') + `<path d="M106 34V14" class="m2" stroke="var(--fp)" stroke-width="2.8"/><path d="M100.500 15.500L106 5l5.500 10.500z" class="z" fill="var(--fp)"/>`,
  cmdFrein: b('v', 8, 12, 62, 56, 4) + b('n', 20, 22, 24, 18, 2) + t('M20 27h-5M20 33h-5M44 27h5M44 33h5') + b('m', 54, 50, 24, 12, 2) + c('#39434f', 60, 56, 2.2) + c('#39434f', 71, 56, 2.2) + l('M78 53C92 53 88 40 102 40M78 59C96 59 94 46 104 46', 'stroke-width="2.4"') + b('u', 100, 32, 16, 22, 2) + `<path d="M31 45l-8 12h7l-3 10 11-14h-7l4-8z" fill="#ffc93c"/>`,
  crabots: b('i', 0, 33, 26, 14, 1) + b('i', 94, 33, 26, 14, 1) + f('m', 'M22 12H42V22H54V34H42V46H54V58H42V68H22Z') + f('o', 'M98 12H78V10H66V22H78V34H66V46H78V58H66V70H78V68H98Z') + `<path d="M48 76H72" class="m2" stroke="var(--fp)" stroke-width="2.6"/><path d="M43 76l8-4.500v9zM77 76l-8-4.500v9z" class="z" fill="var(--fp)"/>`,
  cle: c('m', 34, 40, 29) + c('n', 34, 40, 20) + b('#0b0e14', 31, 27, 6, 26, 1.5, 'class="z"') + tr('translate(0 0)', b('j', 54, 36, 34, 8, 1.5), f('j', 'M58 44h6v6h-6zM69 44h5v4h-5z'), c('j', 100, 40, 15), c('var(--cav)', 104, 40, 4.4)) + `<path d="M14 11A36 36 0 0 1 50 9" class="m2" stroke="var(--fp)" stroke-width="2.6"/><path d="M56 13l-9.500.5 4.500-8z" class="z" fill="var(--fp)"/>`,
  batterie: b('n', 24, 20, 72, 50, 5) + b('m', 34, 11, 12, 10, 2) + b('m', 74, 11, 12, 10, 2) + mot(40, 38, '+', 15, '#ff9d8d') + mot(80, 37, '−', 15, '#9dc0ff') + b('v', 32, 46, 56, 15, 3) + mot(60, 58, '24 V', 12),
  frein: b('i', 2, 34, 116, 12, 1) + b('m', 52, 8, 9, 64, 1.5) + b('o', 43, 12, 9, 16, 1) + b('o', 43, 52, 9, 16, 1) + f('hm!', 'M14 6H42V28H14Z') + f('hm!', 'M14 52H42V74H14Z') + b('u', 20, 11, 15, 12, 2) + b('u', 20, 57, 15, 12, 2) + ['M62 14h5l3 8 6-16 6 16 6-16 6 16 3-8h8', 'M62 66h5l3 8 6-16 6 16 6-16 6 16 3-8h8'].map(d => l(d.replace(/(\d+) 66h5/, '$1 66h5'), 'stroke-width="2.4"')).join(''),
  serrure: z('light-dark(#d5dbe6,#2b3850)', 'M0 62H46V80H0zM74 62H120V80H74z') + l('M0 62H46V76H74V62H120') + b('n', 34, 4, 52, 36, 5) + b('v', 42, 11, 14, 10, 2) + b('m', 52, 40, 16, 32, 2) + fl(98, 24, 0, 28),
  visGrosse: filet('i', 6, 114, 25, 17, 6, 14) + filet('i', 6, 114, 65, 10, 4.500, 9) + mot(60, 80.500, '', 1),
  visFine: filet('i', 6, 114, 40, 10, 4.500, 9),
  goupille: b('i', 6, 30, 108, 20, 3) + c('#0b0e14', 78, 40, 4.5) + `<path d="M78 74V12Q78 4 86 4T94 12V26Q94 34 88 38T94 52V70" class="m1" stroke-width="7"/><path d="M78 74V12Q78 4 86 4T94 12V26Q94 34 88 38T94 52V70" class="m2" stroke="#cfd6e2" stroke-width="4"/>` + b('i', 70, 30, 16, 5, 0) + fl(34, 24, 0, -18),
  soufflet: b('i', 2, 32, 116, 16, 2) + f('hj!', 'M4 14H22V32H4ZM4 48H22V66H4Z') + f('n', 'M22 18L31 10L40 22L49 10L58 22L67 10L76 22L85 10L94 22L104 24V56L94 58L85 70L76 58L67 70L58 58L49 70L40 58L31 70L22 62Z') + t('M31 10V70M49 10V70M67 10V70M85 10V70M40 22V58M58 22V58M76 22V58M94 22V58', 'style="stroke:#7b879c" stroke-width="1"'),
  pate: b('hj!', 4, 56, 112, 16, 0) + `<path d="M10 53Q18 47 26 53T42 53T58 53T70 51" class="m1" stroke-width="10"/><path d="M10 53Q18 47 26 53T42 53T58 53T70 51" class="m2" stroke="#d0402f" stroke-width="7"/>` + tr('rotate(-32 74 46)', f('n', 'M70 42H80L84 34H66Z') + b('b', 58, 2, 34, 33, 3) + b('m', 56, -3, 38, 6, 1)),
  passeFil: f('hj!', 'M52 4H66V24H52ZM52 56H66V76H52Z') + b('nh', 0, 33, 120, 14, 3) + f('n', 'M44 18H52V26H66V18H74V32H44ZM44 62H52V54H66V62H74V48H44Z') + goutte(88, 24, .9) + goutte(98, 16, .7) + goutte(84, 62, .8),
  etanche: f('hj!', 'M14 10H106V70H14Z') + b('var(--cav)', 26, 22, 68, 36, 0) + z('#8fbcff', 'M27 51H93V57H27z', 'opacity=".9"') + goutte(44, 36, .8) + goutte(76, 34, .8) + b('#0b0e14', 94, 38, 12, 3, 0, 'class="z"') + goutte(114, 46, .8) + fl(118, 32, -20, 0, 'var(--no)'),
  feu: b('n', 38, 60, 44, 12, 3) + f('#ff9b2f', 'M42 60V38Q42 18 60 18T78 38V60Z') + t('M50 56V38Q50 26 60 26', 'style="stroke:#fff" stroke-width="2.6" opacity=".75"') + `<path d="M60 3v8M30 14l6 6M90 14l-6 6M20 40h9M91 40h9" class="m2" stroke="var(--so)" stroke-width="3.2"/>`,
  solaire: f('b', 'M26 14H102L116 60H12Z') + t('M46 14L39 60M64 14V60M82 14L89 60M21 30H107M17 45H111', 'style="stroke:#dbe7ff" stroke-width="1.6" opacity=".9"') + b('m', 58, 60, 12, 12, 0) + b('m', 44, 71, 40, 6, 2),
  racleur: b('i', 4, 46, 112, 28, 0) + f('hj!', 'M30 4H92V40H84V22H42V40H30Z') + f('n', 'M44 24H80V32L96 45L90 47L74 38H44Z') + goutte(102, 38) + goutte(111, 26, .8) + goutte(110, 43, .7) + fl(36, 60, -28, 0),
  torique: e('n', 60, 40, 46, 30) + e('var(--cav)', 60, 38, 31, 17) + t('M24 27Q60 2 96 27', 'style="stroke:#8a95a8" stroke-width="2.4"') + t('M30 46Q60 68 90 46', 'style="stroke:#0b0e14" opacity=".5"'),
  presse: b('nh', 0, 34, 120, 12, 3) + f('m', 'M34 20H44V60H34Z') + b('a', 44, 24, 18, 32, 1) + t('M48 24V56M52 24V56M56 24V56', 'opacity=".5"') + f('n', 'M62 18H86L98 28V52L86 62H62Z') + t('M70 18V62M78 18V62', 'style="stroke:#7b879c"'),
  purge: z('#8fbcff', 'M16 50H104V57H16z', 'opacity=".9"') + f('hj!', 'M6 10H114V66H68V56H104V20H16V56H52V66H6Z') + goutte(60, 68, 1.1) + goutte(34, 32, .7) + goutte(62, 28, .7) + goutte(86, 36, .7),
  courant: z('var(--cav)', 'M16 6H114V68H16z') + l('M16 6V68H114', 'stroke-width="2.4"') + `<path d="M16 24H114" class="m2" stroke="var(--no)" stroke-width="2" stroke-dasharray="6 4"/>` + `<path d="M16 50C30 46 40 52 52 48S66 48 74 24V66H88" class="m2" stroke="var(--fp)" stroke-width="3.4"/>` + c('var(--no)', 74, 24, 4.500, 'class="z"') + mot(112, 19, 'seuil', 11, 'var(--no)', 'end'),
  cellules: [[8, 1], [98, -1]].map(([x]) => b('n', x, 12, 14, 60, 3) + b('#d0402f', x + (x < 50 ? 9 : -1), 34, 6, 10, 1.5)).join('') + `<path d="M24 39H46M74 39H96" class="m2" stroke="var(--no)" stroke-width="2.4" stroke-dasharray="5 4"/>` + c('p', 60, 18, 9) + f('b', 'M46 72V44q0-14 14-14t14 14V72Z'),
  bord: b('w', 4, 6, 44, 68, 2) + t('M14 6V74M26 6V74M38 6V74', 'opacity=".4"') + b('m', 48, 12, 7, 56, 1) + f('n', 'M55 14H64Q88 16 88 40T64 66H55Z') + f('var(--cav)', 'M61 22Q78 24 78 40T61 58Z') + l('M62 40h14', 'stroke-width="2"') + fl(116, 40, -22, 0, 'var(--no)'),
  limiteur: b('i', 2, 34, 116, 12, 1) + b('m', 40, 8, 10, 64, 1.5) + b('o', 50, 10, 6, 60, 1) + b('m', 56, 8, 10, 64, 1.5) + b('n', 100, 26, 7, 28, 1.5) + l('M66 22l6-5 5 10 5-10 5 10 5-10 5 10 3-5', 'stroke-width="2.4"') + l('M66 58l6-5 5 10 5-10 5 10 5-10 5 10 3-5', 'stroke-width="2.4"'),
  platine: b('m', 18, 6, 84, 68, 4) + [[28, 14], [70, 14], [28, 56], [70, 56]].map(([x, y]) => b('#39434f', x, y, 22, 10, 5) + c('i', x + 14, y + 5, 6.6) + t(`M${x + 11} ${y + 5}h6`, 'stroke-width="1.8"')).join('') + f('a', 'M48 34H72V46H48Z') + c('#39434f', 60, 40, 4) + `<path d="M36 40H42M78 40H84" class="m2" stroke="var(--fp)" stroke-width="2.6"/><path d="M29 40l8-4.500v9zM91 40l-8-4.500v9z" class="z" fill="var(--fp)"/>`,
  souder: b('m', 4, 4, 40, 72, 1) + f('m', 'M44 30H88Q100 30 100 40T88 50H44Z') + c('var(--cav)', 86, 40, 5) + f('o', 'M44 18L58 30H44ZM44 62L58 50H44Z')
};
/* les hachures : f('hm!', …) remplit avec le motif hm */
const mat = s => s.replace(/url\(#g-(h[jmoa])!\)/g, 'url(#$1)').replace(/url\(#g-var\((--[a-z]+)\)\)/g, 'var($1)').replace(/url\(#g-light-dark\(([^)]*)\)\)/g, 'light-dark($1)');
window.pic3 = n => `<svg class="pic pc3" viewBox="0 0 120 80" aria-hidden="true">${mat(P3[n] || '')}</svg>`;
window.P3 = P3; for (const k in P3) P3[k] = mat(P3[k]);

/* les milieux du portail, en 64 × 64 comme les autres petites images */
Object.assign(PIC, Object.fromEntries(Object.entries({
  vent: ['M6 22H38a8 8 0 1 0-8-8', 'M6 34H50a8.500 8.500 0 1 1-8 11', 'M6 46H28a7 7 0 1 1-6 10'].map(d => `<path d="${d}" class="m2" stroke="#4a7be0" stroke-width="4.4"/>`).join(''),
  conducteur: f('b', 'M4 44q0-8 9-9l7-13q2-3 6-3h16q4 0 7 3l9 12q4 1 4 6v8q0 3-3 3H7q-3 0-3-3z') + z('#dcebff', 'M23 34l5-10h7v10zM38 24h4l7 10H38z') + c('n', 17, 51, 7) + c('m', 17, 51, 3) + c('n', 48, 51, 7) + c('m', 48, 51, 3) + c('#ffe27a', 60, 41, 2.600),
  vantail: b('m', 3, 6, 7, 54, 1.5) + b('w', 13, 12, 46, 44, 2) + t('M22 12V56M31 12V56M40 12V56M50 12V56', 'opacity=".5"') + t('M13 22H59M13 46H59', 'stroke-width="3" opacity=".55"') + b('m', 8, 18, 7, 5, 1) + b('m', 8, 44, 7, 5, 1),
  pilier: b('#dcd3c4', 16, 14, 32, 48, 1) + t('M16 24H48M16 36H48M16 48H48M32 14V24M24 24V36M40 24V36M32 36V48M24 48V62M40 48V62', 'opacity=".55"') + b('#b9ad9a', 11, 6, 42, 9, 2),
  prise: b('x', 9, 9, 46, 46, 8) + c('#dfe5ee', 32, 32, 16) + c('#273043', 26, 34, 2.600, 'class="z"') + c('#273043', 38, 34, 2.600, 'class="z"') + b('m', 30, 21, 4, 7, 1)
}).map(([k, v]) => [k, mat(v)])));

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
    const D = PORTAIL.D, { p, q, l } = D.geo(a), an = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI, corps = 650, L = D.larg;
    const verin = `<g transform="translate(${n1(p[0])} ${n1(p[1])}) rotate(${n1(an)})"><g class="gros">${b('i', 560, -13, l - 560, 26, 0)}${b('j', 0, -22, 60, 44, 8)}${b('j', 40, -38, corps - 90, 76, 12)}${b('n', 590, -28, 38, 56, 6)}${c('m', 0, 0, 30)}${c('n', 0, 0, 13)}${c('m', l, 0, 30)}${c('j', l, 0, 17)}</g></g>`;
    const vantail = `<g class="gros">${b('w', 0, -27, L, 54, 4)}${[250, 500, 750, 1000, 1250, 1500, 1750].map(x => t(`M${x}-27V27`, 'opacity=".45"')).join('')}${b('m', D.D - 70, 20, 140, 44, 4)}</g>`;
    return mat(`${o.fantome ? `<g class="gros"><path d="M${L} 0A${L} ${L} 0 0 1 0 ${L}" fill="none" style="stroke:var(--mute);stroke-width:1.2" stroke-dasharray="6 5"/></g><g transform="rotate(${o.fantome})" opacity=".42">${vantail}</g>` : ''}<g class="gros">${b('light-dark(#ddd4c5,#8f8778)', -400, -170, 360, 340, 0)}${t('M-280-170V170M-160-170V170M-400 0H-40', 'opacity=".28"')}${b('light-dark(#ddd4c5,#8f8778)', -530, -90, 130, 180, 0)}${f('m', `M-160 170H${p[0] + 46}V${p[1] + 24}H${p[0] - 46}V200H-160Z`)}</g><g transform="rotate(${n1(a)})">${vantail}</g><g class="gros">${c('m', 0, 0, 36)}${c('n', 0, 0, 14)}</g>${verin}`);
  }
};
}
