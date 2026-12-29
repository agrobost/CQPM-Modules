/* images.js — les petites images du cours, dessinées en SVG dans une case de 64 × 64 : pic('camion') renvoie le code d'une image.
   Le trait suit le thème (--trait) ; les matières sont des dégradés communs (g-j jaune, g-m métal, g-n noir, g-b bleu…), posés une seule fois dans la page.
   Le jaune est la couleur du produit étudié, le vérin de portail et ses pièces. */
{
const G = { j: ['#ffdf7a', '#fcbf2b', '#d68f10'], m: ['#fbfcfe', '#c3cad5', '#7f8998'], n: ['#6a7384', '#363d4a', '#1c2129'], b: ['#9dc0ff', '#4a7be0', '#2450a6'], v: ['#a5e6c1', '#4bb07c', '#23784d'], w: ['#edc596', '#c88f55', '#9a6433'], k: ['#f2d3a8', '#d9ab74', '#b98750'], r: ['#ff9d8d', '#e25745', '#b23425'], x: ['#ffffff', '#f4f6fa', '#d3dae6'], s: ['#2a5299', '#16397a', '#0b2a5b'], p: ['#ffd9bd', '#eeb48f', '#c98a63'], q: ['#b57f5c', '#8f5b3c', '#6b4129'] };
const defs = Object.entries(G).map(([k, c]) => ['', 'h'].map(o => `<linearGradient id="g-${k}${o}" x1="0" y1="0" x2="${o ? 1 : 0}" y2="${o ? 0 : 1}"><stop offset="0" stop-color="${c[o ? 1 : 0]}"/><stop offset="${o ? .28 : .45}" stop-color="${c[o ? 0 : 1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient>`).join('')).join('') + '<linearGradient id="g-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".5" stop-color="#cfe6f7" stop-opacity=".7"/><stop offset="1" stop-color="#8fc0e6" stop-opacity=".75"/></linearGradient><radialGradient id="g-f"><stop offset="0" stop-color="#fff6c9"/><stop offset=".45" stop-color="#ffe07a" stop-opacity=".8"/><stop offset="1" stop-color="#ffd84f" stop-opacity="0"/></radialGradient>';
document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${defs}</defs></svg>`);

/* f(matière, tracé) : une forme pleine cernée ; t(tracé) : un trait sombre posé sur un objet ; l(tracé) : un trait nu, qui suit le thème ; z : une forme sans cerne */
const f = (m, d, a = '') => `<path d="${d}" fill="${m[0] === '#' ? m : `url(#g-${m})`}" ${a}/>`, z = (m, d, a = '') => f(m, d, 'class="z" ' + a), t = (d, a = '') => `<path d="${d}" class="t" ${a}/>`, l = (d, a = '') => `<path d="${d}" class="t l" ${a}/>`, c = (m, x, y, r, a = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${m[0] === '#' ? m : `url(#g-${m})`}" ${a}/>`, e = (m, x, y, rx, ry, a = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${m[0] === '#' ? m : `url(#g-${m})`}" ${a}/>`, b = (m, x, y, w, h, r = 2, a = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${m[0] === '#' ? m : `url(#g-${m})`}" ${a}/>`, tr = (T, ...k) => `<g transform="${T}">${k.join('')}</g>`;
/* un membre : un trait épais cerné */
const bras = (d, m, w = 6) => `<path d="${d}" class="m1" stroke-width="${w + 2.6}"/><path d="${d}" class="m2" stroke="${m}" stroke-width="${w}"/>`;
const halo = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#g-f)" class="z"/>`;
const buste = (peau, cheveux, haut, plus = '', avant = '') => avant + f(haut, 'M8 62c0-13 9-18.5 24-18.5S56 49 56 62z') + f(peau, 'M27 36h10v8.5q-5 5-10 0z') + e(peau, 32, 25, 11.5, 13.5) + cheveux + '<g class="z"><circle cx="27.6" cy="26" r="1.5" fill="#1b2230"/><circle cx="36.4" cy="26" r="1.5" fill="#1b2230"/></g>' + t('M28.5 32q3.5 2.6 7 0', 'style="stroke:#5b2f1b"') + plus;
const court = m => f(m, 'M20.3 24C18 11 26 8.5 33 9c8 0 13 5 10.7 15-2-1.5-2.7-4-3.2-6.5-6 1.5-12 .8-15.5-1.5-1 3.5-2.5 6-4.7 8z'), long = m => f(m, 'M19 38C15 20 21 9 32 9s17 11 13 29c-4 0-5-9-5.5-17-6-.5-10-2-12.5-4.5C25 21 24 36 19 38z');


window.PIC = {
  horloge: c('m', 32, 32, 27) + c('#fff', 32, 32, 21.5) + t('M32 13.5v3.5M32 47v3.5M13.5 32h3.5M47 32h3.5', 'style="stroke:#1b2230"') + t('M32 32V19.5M32 32l9 5.5', 'stroke-width="2.8" style="stroke:#1b2230"') + t('M32 36L30 17', 'style="stroke:#e25745"') + c('n', 32, 32, 2),
  personne: buste('p', long('#5a3822'), 'b'),
  client: buste('p', court('#7a4a22'), '#f4f6fa', f('v', 'M20 46l4 .3V54h16v-7.7l4-.3 2 16H18z') + b('#fff', 27, 55.5, 10, 4, 1)),
  utilisateur: buste('q', long('#241a14'), 'b', t('M32 44v18M25 45l7 5 7-5', 'opacity=".5"')),
  chef: buste('p', court('#2b2a33'), 'n', f('#fff', 'M27 43.7l5 7 5-7 1 1.6-6 9-6-9z') + z('#4a7be0', 'M32 50l2 3-2 8-2-8z') + '<g class="t"><circle cx="27.5" cy="26" r="4"/><circle cx="36.5" cy="26" r="4"/><path d="M31.5 26h1"/></g>'),
  operateur: buste('q', f('j', 'M18 22c0-9 6-14 14-14s14 5 14 14z') + f('j', 'M16 21.5h32v3H16z'), '#e2762d', z('#f3f6fb', 'M17 47l4-1.5V62h-4zM43 45.5l4 1.5v15h-4z')),
  equipe: tr('translate(-3 9) scale(.6)', buste('q', court('#241a14'), 'v')) + tr('translate(29 9) scale(.6)', buste('p', long('#8a4b1f'), 'r')) + tr('translate(12 21) scale(.68)', buste('p', court('#7d7f88'), 'b')),
  main: f('p', 'M22 34V15q0-3.5 3-3.5t3 3.5V10q0-3.5 3.2-3.5T34.5 10v3q0-3.5 3-3.5t3 3.5v6q0-3.2 2.7-3.2T46 19v23q0 17-15 17-9 0-13-8L9 37q-1.5-3 1-4.5t5 1l7 8z') + t('M28 15v15M34.5 13v17M40.5 19v12', 'opacity=".6"'),
  pluie: f('x', 'M17 38q-10 0-10-9 0-8 9-9Q19 8 31 8q11 0 14 10 12 0 12 10 0 10-11 10z') + ['M18 45l-3 9', 'M30 45l-3 9', 'M42 45l-3 9', 'M25 53l-2 7', 'M37 53l-2 7'].map(d => `<path d="${d}" class="m2" stroke="#4a7be0" stroke-width="3.2"/>`).join(''),
  budget: [0, 1, 2].map(i => f('m', `M6 ${52 - i * 7}v-6h26v6q-13 7-26 0z`) + e('x', 19, 46 - i * 7, 13, 4)).join('') + c('k', 43, 38, 17) + c('#f7dcae', 43, 38, 12.5) + t('M48.5 32.5q-9-5-11 5.5 2 10.5 11 5.5M34.5 36.5h9M34.5 40h8', 'style="stroke:#7a5120" stroke-width="2.6"'),
  securite: f('b', 'M32 4l22 7v18c0 15-9 25-22 31C19 54 10 44 10 29V11z') + z('#dbe7ff', 'M32 9.5V54C21 49 15 40 15 29V14.8z', 'opacity=".55"') + t('M22 31l8 8 13-15', 'style="stroke:#fff" stroke-width="5"'),
  atelier: f('x', 'M5 58V28l14-10v10l14-10v10l14-10v40z') + f('r', 'M47 58V8h9v50z') + b('#4a7be0', 11, 36, 8, 7, 1) + b('#4a7be0', 25, 36, 8, 7, 1) + b('n', 16, 48, 14, 10, 1) + l('M51.5 4q4-4 8-1', 'opacity=".6"'),
  loupe: c('g', 27, 26, 19) + '<circle cx="27" cy="26" r="19" class="m2" stroke="#7f8998" stroke-width="5"/><circle cx="27" cy="26" r="21.5" class="t"/><circle cx="27" cy="26" r="16.5" class="t"/>' + bras('M42 41L56 56', '#c88f55', 8) + z('#fff', 'M16 23c1-6 6-9 11-9-5 2-8 5-9 9z'),
  document: f('x', 'M13 4h27l12 12v44H13z') + f('#dbe2ee', 'M40 4v12h12z') + t('M20 22h20M20 29h25M20 36h25M20 43h16', 'opacity=".55"') + t('M35 53q3-6 5-2t6-3', 'style="stroke:#2450a6" stroke-width="2.2"'),
  calendrier: b('x', 7, 11, 50, 47, 4) + f('r', 'M11 11h42q4 0 4 4v9H7v-9q0-4 4-4z') + l('M19 6v10M45 6v10', 'stroke-width="3.4"') + [31, 39, 47].map(y => [15, 24, 33, 42].map(x => b(y === 39 && x === 33 ? '#ffd147' : '#cfd7e4', x, y, 6, 5, 1, 'class="z"')).join('')).join(''),
  ecran: b('n', 5, 8, 54, 38, 4) + b('#fff', 9, 12, 46, 30, 1, 'class="z"') + f('m', 'M26 46h12l3 10H23z') + b('m', 17, 55, 30, 4, 2) + b('#edf3ff', 14, 16, 28, 7, 3.5) + b('b', 44, 16, 7, 7, 2, 'class="z"') + t('M14 29h32M14 35h24', 'style="stroke:#8791a7"'),
  tampon: f('x', 'M12 4h40v44H12z') + t('M19 13h26M19 20h26M19 27h15', 'opacity=".5"') + tr('rotate(-10 40 44)', b('#e6f6ec', 20, 35, 42, 18, 3, 'stroke="#23784d"'), `<text x="41" y="48.5" class="z" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23784d">VALIDÉ</text>`),
  tournevis: tr('rotate(45 32 32)', b('r', 25, 2, 14, 26, 5), t('M29 6v18M35 6v18', 'opacity=".45"'), b('m', 30, 28, 4, 24, .5), f('m', 'M29 52h6l-1.5 8h-3z')),
  balance: b('m', 11, 18, 42, 5, 2) + b('m', 29, 22, 6, 8, 1) + f('b', 'M14 30h36l5 26q0 4-4 4H13q-4 0-4-4z') + c('#fff', 32, 45, 11.5) + t('M32 45l5-7', 'style="stroke:#e25745" stroke-width="2.6"') + t('M32 35.5v2M22.5 45h2M41.5 45h-2', 'style="stroke:#1b2230"') + b('j', 18, 8, 28, 10, 3) + b('m', 46, 11, 9, 4, 1),
  devis: f('x', 'M4 8h26v46H4zM34 8h26v46H34z') + t('M9 16h15M9 23h15M39 16h15M39 23h15', 'opacity=".5"') + `<g class="z" font-size="13" font-weight="700" text-anchor="middle" fill="#2450a6"><text x="17" y="45">€</text><text x="47" y="45">€</text></g>`,
  jury: tr('translate(-2 0) scale(.56)', buste('p', long('#5a3822'), 'b')) + tr('translate(30 0) scale(.56)', buste('q', court('#241a14'), 'v')) + b('w', 2, 34, 60, 8, 2) + b('w', 7, 42, 50, 18, 1) + b('#fff', 14, 30, 10, 5, .5) + b('#fff', 40, 30, 10, 5, .5),
  calcul: b('n', 13, 4, 38, 56, 6) + b('#d9f0e2', 18, 10, 28, 12, 2) + [28, 37, 46].map(y => [18, 28, 38].map(x => b(x === 38 ? 'j' : 'x', x, y, 8, 6.5, 1.5)).join('')).join(''),
  courant: b('x', 8, 6, 48, 52, 5) + c('m', 32, 32, 16) + c('n', 25.5, 32, 2.6) + c('n', 38.5, 32, 2.6) + c('m', 32, 23, 2) + l('M4 60L60 4', 'style="stroke:#e25745" stroke-width="4"'),
  /* les objets de ce cours */
  froid: b('x', 24, 5, 14, 38, 7) + c('x', 31, 48, 11) + c('b', 31, 48, 7.4, 'class="z"') + b('#4a7be0', 29, 34, 4, 12, 0, 'class="z"') + t('M38 14h6M38 21h4M38 28h6', 'stroke-width="2"') + ['M53 38v18M45.200 42.500l15.600 9M45.200 51.500l15.600-9'].map(d => `<path d="${d}" class="m2" stroke="#4a7be0" stroke-width="3"/>`).join(''),
  graisse: f('k', 'M14 22h36l-3 34q-1 3-15 3t-15-3z') + e('n', 32, 21, 19, 6.5) + f('k', 'M20 20q1-7 8-8 1-8 8-6 7 2 5 9 5 1 4 6-6 3-13 3t-12-4z') + t('M27 14q5 3 10-1', 'opacity=".45"') + b('#fff', 20, 33, 24, 13, 1.5) + t('M24 39.500h16', 'stroke-width="2"'),
  camion: b('x', 3, 14, 36, 30, 2) + f('v', 'M39 23h11l9 11v10H39z') + z('#dcebff', 'M43 27h5.500l5.500 7H43z') + b('n', 3, 43, 56, 4, 1) + c('n', 15, 48, 6.500) + c('m', 15, 48, 2.800) + c('n', 48, 48, 6.500) + c('m', 48, 48, 2.800) + t('M9 22h20M9 28h14', 'opacity=".4"'),
  voiture: f('v', 'M4 44q0-8 9-9l7-13q2-3 6-3h16q4 0 7 3l9 12q4 1 4 6v8q0 3-3 3H7q-3 0-3-3z') + z('#dcebff', 'M23 34l5-10h7v10zM38 24h4l7 10H38z') + c('n', 17, 51, 7) + c('m', 17, 51, 3) + c('n', 48, 51, 7) + c('m', 48, 51, 3),
  avion: tr('rotate(-24 32 32)', f('x', 'M2 32q0-5 9-5h13L16 8h7l15 19h14q9 0 9 5t-9 5H38L23 56h-7l8-19H11q-9 0-9-5z') + f('b', 'M5 28L1 17h6l7 10zM5 36L1 47h6l7-10z') + t('M44 32h8M34 32h4M26 32h3', 'stroke-width="2.400"')),
  bateau: [[12, '#c9583f'], [25, '#4a7be0'], [38, '#4bb07c']].map(([x, m]) => b(m, x, 24, 12, 8, .5) + b(m === '#4a7be0' ? '#e2a413' : '#4a7be0', x, 16, 12, 8, .5)).join('') + b('x', 50, 12, 9, 22, 1) + f('n', 'M2 33h60l-7 17q-1 3-4 3H13q-3 0-4-3z') + `<path d="M1 57q8-5 16 0t16 0 16 0 14 0" class="m2" stroke="#4a7be0" stroke-width="3.400"/>`,
  mine: f('w', 'M2 58L17 26h30l15 32z') + z('#9a6433', 'M20 26l4 9h16l4-9z') + z('#6b4129', 'M24 35l3 8h10l3-8z') + t('M12 37h9M43 37h9M8 47h16M40 47h16', 'opacity=".5"') + f('j', 'M30 20h13v7H30z') + c('n', 33, 28.500, 2.600) + c('n', 40, 28.500, 2.600) + bras('M42 21L51 10L58 17', '#d68f10', 3) + z('#5a4632', 'M55 16l7 1-3 7z'),
  lingot: f('a', 'M4 54l6-15h22l6 15zM26 54l6-15h22l6 15z') + f('a', 'M15 38l6-15h22l6 15z') + t('M21 23l3 6h16l3-6M10 39l3 6h16l3-6M32 39l3 6h16l3-6', 'opacity=".45"'),
  recycle: ['M24 13L32 4l9 14-6 3', 'M50 33l7 14-9 9H38', 'M20 56H10L5 45l9-14'].map((d, i) => bras(d, '#4bb07c', 6)).join('') + ['M29 25l14 1 0-14z', 'M42 47l-8 11 13 3z', 'M22 36L10 27l-5 13z'].map(d => f('v', d)).join(''),
  bac: f('n', 'M12 18h40l-4 40q0 3-3 3H19q-3 0-3-3z') + b('v', 8, 10, 48, 9, 3) + b('v', 25, 5, 14, 6, 2) + t('M23 26l2 27M32 26v27M41 26l-2 27', 'style="stroke:#7b879c" stroke-width="2.400"'),
  energie: b('x', 8, 6, 48, 52, 10) + f('j', 'M36 11L18 35h12l-4 18 20-25H34z'),
  cle: tr('rotate(-40 32 32)', f('m', 'M2 32a11 11 0 0 1 19.500-7H55a7 7 0 0 1 0 14H21.500A11 11 0 0 1 2 32z'), c('n', 12, 32, 5), t('M28 32h26', 'opacity=".45"')),
  maison: f('x', 'M10 28L32 9l22 19v31H10z') + f('r', 'M3 30L32 4l29 26-4 5L32 13 7 35z') + b('w', 26, 39, 12, 20, 1) + b('#dcebff', 41, 33, 8, 9, 1) + b('#dcebff', 15, 33, 8, 9, 1),
  arbre: b('w', 28, 38, 8, 22, 2) + c('v', 32, 21, 17) + c('v', 18, 31, 12) + c('v', 46, 31, 12) + z('#4bb07c', 'M18 21h28v18H18z') + t('M32 46v-16M32 36l7-6M32 40l-7-6', 'opacity=".45"'),
  air: f('x', 'M15 41q-11 0-11-10 0-9 10-10Q17 9 30 9q12 0 15 11 14 0 14 11 0 10-12 10z') + ['M12 49H44', 'M20 56H54'].map(d => `<path d="${d}" class="m2" stroke="#8fb3c9" stroke-width="4"/>`).join(''),
  eau: f('b', 'M32 4C46 23 51 31 51 40a19 19 0 0 1-38 0C13 31 18 23 32 4z') + `<path d="M21 41q1 10 11 11" class="m2" stroke="#dcebff" stroke-width="4"/>`,
  sol: f('v', 'M2 22q15-8 30-2t30-1v9H2z') + f('w', 'M2 27h60v13H2z') + f('q', 'M2 40h60v20H2z') + c('m', 14, 49, 4) + c('m', 41, 53, 3) + c('m', 51, 46, 4) + c('m', 27, 45, 2.500) + t('M20 27v8M20 31l-4 4M20 31l5 3', 'opacity=".5"'),
  bruit: f('m', 'M4 24h11L31 11v42L15 40H4z') + ['M39 23q6 9 0 18', 'M47 16q11 16 0 32', 'M55 9q16 23 0 46'].map(d => `<path d="${d}" class="m2" stroke="#4a7be0" stroke-width="4"/>`).join(''),
  telecommande: tr('rotate(18 32 34)', b('n', 19, 13, 26, 46, 9), c('m', 32, 27, 7), c('m', 32, 45, 5), t('M29 27h6', 'stroke-width="2.400"')) + ['M23 8q11-8 22 0', 'M28 13q6-4 12 0'].map(d => `<path d="${d}" class="m2" stroke="#4a7be0" stroke-width="3"/>`).join(''),
  cadenas: `<path d="M20 30V20a12 12 0 0 1 24 0v10" class="m1" stroke-width="8"/><path d="M20 30V20a12 12 0 0 1 24 0v10" class="m2" stroke="#c3cad5" stroke-width="5.400"/>` + b('j', 12, 29, 40, 29, 5) + c('n', 32, 41, 4) + b('n', 30, 42, 4, 9, 1, 'class="z"'),
  carton: f('k', 'M5 20l27-12 27 12v28L32 60 5 48z') + t('M5 20l27 12 27-12M32 32v28') + z('#f7dcae', 'M17 14.700l27 12v8l-6 2.600v-8L11 17.300z'),
  avertir: f('j', 'M32 5L62 57H2z') + t('M32 23v16', 'stroke-width="5"') + c('#273043', 32, 48, 3, 'class="z"'),
  classeur: b('b', 10, 5, 34, 54, 3) + b('#fff', 16, 12, 22, 16, 1.500) + t('M20 18h14M20 23h9', 'stroke-width="2"') + c('m', 27, 45, 5) + c('n', 27, 45, 2.200) + b('v', 45, 9, 9, 50, 2) + t('M49.500 15v20', 'style="stroke:#fff" opacity=".7"'),
  cristal: f('g', 'M14 10h36l10 14-28 34L4 24z') + t('M4 24h56M14 10l8 14 10 34 10-34 8-14M22 24l10-14 10 14', 'opacity=".5"'),
  camera: b('n', 6, 16, 52, 34, 5) + c('m', 32, 33, 13) + c('#39434f', 32, 33, 8.500) + c('b', 32, 33, 5) + b('#d0402f', 45, 21, 7, 4, 1) + b('n', 20, 11, 16, 6, 2),
  journal: f('x', 'M8 6h48v52H8z') + b('b', 13, 12, 38, 8, 1) + t('M13 27h16M13 34h16M13 41h16M13 48h16M35 27h16M35 34h16M35 41h16M35 48h10', 'opacity=".5"')
};
window.pic = (n, k = '') => PIC[n] ? `<svg class="pic ${k}" viewBox="0 0 64 64" aria-hidden="true">${PIC[n]}</svg>` : '';
window.DESSIN = { f, z, t, l, c, e, b, tr, bras, halo };
}
