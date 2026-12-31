/* outils-2.js — les dessins et les réglages de la partie 2 (chapitres « stage », « photos » et « secret »). Même contrat que outils.js. */
{
const { $, $$, txt, img, oui, non, num, n1, INV, geste, gic, bascule, curseur, calme } = K, { f, z, t, l, c, e, b, tr } = DESSIN, { main, imp, gris } = SCENES, O = OUTILS, S = SCENES;
const svg = (vb, d, nom, k = '', plus = '') => `<svg class="pic ${k}" viewBox="${vb}" ${plus} ${nom ? `role="img" aria-label="${nom}"` : 'aria-hidden="true"'}>${d}</svg>`;
const qui = (n, x, y, k) => tr(`translate(${x} ${y}) scale(${k})`, PIC[n]);
const VIS = (x, y, L, r = 7) => `<g transform="translate(${x} ${y})"><rect x="0" y="${-r}" width="${L}" height="${2 * r}" rx="1.500" fill="url(#g-i)"/><path d="${Array.from({ length: Math.floor(L / 7) }, (_, j) => `M${3 + j * 7} ${-r}l4.500 ${2 * r}`).join('')}" class="m2" stroke="#4c5563" stroke-width="1.200"/></g>`;
/* une règle graduée : mm → px ; n millimètres dessinés à partir de x0 */
const regle = (x0, y, h, k, n, q = 12) => b('#eef1f5', x0 - 8, y, n * k + 16, h, 2) + `<path d="${Array.from({ length: n + 1 }, (_, i) => `M${n1(x0 + i * k)} ${y}v${i % 10 ? (i % 5 ? h * .22 : h * .34) : h * .48}`).join('')}" class="m2" stroke="#273043" stroke-width="${k > 2.600 ? 1.1 : .8}"/>` + Array.from({ length: Math.floor(n / 10) + 1 }, (_, i) => imp(n1(x0 + i * 10 * k), y + h * .86, i * 10, q, 600, '#273043', 'middle')).join('');

/* ---------- ce qui disparaît : l'atelier à trois moments. data-d = numéro de la ligne ; D = étape où la chose s'en va ---------- */
const DISP = [
  ['Les croquis du tableau', 'tableau', 1, 'Effacés', 'une photo avant d’effacer'],
  ['La première vis', 'solutions', 1, 'Jetée', 'une photo avec une règle, et la cause du changement'],
  ['Le banc d’essai', 'essai', 1, 'Rendu au laboratoire', 'le relevé des mesures, et une photo du montage'],
  ['Le prototype', 'verin', 2, 'Démonté', 'trois photos, sa masse et ses cotes mesurées'],
  ['Ton accès à la CAO', 'ecran', 2, 'Fermé', 'des captures, et les plans en PDF si c’est permis'],
  ['La personne qui a validé', 'chef', 2, 'Sur un autre projet', 'ses accords écrits, avec la date']
];
const croquis = `<path d="M44 58h46M44 66h46M48 58l5 8M56 58l5 8M64 58l5 8M72 58l5 8M80 58l5 8" class="m2" stroke="#2347b0" stroke-width="2"/><path d="M112 48v28M112 56l18 14 20-16M150 48v28" class="m2" stroke="#1d7046" stroke-width="2.200"/><path d="M44 92h38M44 100h38M52 92q4 4 0 8M60 92q4 4 0 8M68 92q4 4 0 8" class="m2" stroke="#b3261e" stroke-width="2"/>` + main(106, 102, '3 300 N ?', 15);
O.disparait = b1 => {
  const banc = `${f('w', 'M12 236H470L486 262H-4z')}${b('#8a5a34', -4, 262, 490, 12, 1)}${z('#6e4526', 'M16 274h22v62H16zM444 274h22v62h-22z')}`;
  b1.innerHTML = `<div class="dsp">${bascule([['0', 'Pendant l’étude'], ['1', 'Le dernier jour'], ['2', 'Un mois après']], '0', 'Le moment')}
  ${svg('-6 0 646 336', `<rect x="-6" width="646" height="336" rx="14" class="z" fill="var(--fo)"/>${b('m', 24, 26, 168, 92, 4)}${b('#fff', 31, 33, 154, 78, 1, 'class="z"')}<g data-d="0">${croquis}</g>${banc}
    <g data-d="4">${b('n', 344, 118, 118, 84, 5)}${b('#f8fafd', 350, 124, 106, 72, 1, 'class="z"')}${b('#dfe5ee', 350, 124, 106, 9, 0, 'class="z"')}${tr('translate(360 166) scale(.166)', VERIN.coupe(40, 1))}${b('m', 394, 202, 18, 34, 1)}${b('m', 374, 234, 58, 7, 3)}</g>
    <g data-d="2">${b('n', 22, 168, 12, 70, 2)}${b('n', 254, 168, 12, 70, 2)}${b('m', 14, 232, 264, 8, 2)}${c('m', 260, 146, 25)}${c('#fff', 260, 146, 19.500)}<path d="M247 153A15 15 0 1 1 273 153" class="m2" stroke="#8b96a6" stroke-width="2.400"/><path d="M260 146l8-11" class="m2" stroke="#b3261e" stroke-width="2.600"/></g>
    <g data-d="3" transform="translate(30 192) scale(.415)">${S.verin(20, { nu: 1 })}</g>
    <g data-d="1">${VIS(290, 252, 84, 6)}</g><g data-d="5">${qui('chef', 476, 160, 2.460)}</g>`, 'Un atelier : un tableau blanc, un prototype sur un banc d’essai, un écran de CAO et le chef de projet')}
  <ul class="dsp-l">${DISP.map(([n, i, , , g], k) => `<li data-d="${k}">${img(i)}<div><b>${txt(n)}</b><em></em><span>${txt('À garder : ' + g + '.')}</span></div></li>`).join('')}</ul></div>`;
  const va = m => { $$('[data-s]', b1).forEach(x => x.setAttribute('aria-pressed', x.dataset.s === String(m))); $$('[data-d]', b1).forEach(x => { const d = DISP[+x.dataset.d], p = m >= d[2]; x.classList.toggle('parti', p); if (x.tagName === 'LI') $('em', x).textContent = p ? d[3] : 'Encore là'; }); };
  $('.seg', b1).onclick = q => { const x = q.target.closest('button'); if (x) va(+x.dataset.s); }; va(0);
};

/* ---------- quatre gestes : un dessin et un exemple par geste ---------- */
const bulle = (x, y, w, h, m, q) => `<path d="M${x + 8} ${y}h${w - 16}q8 0 8 8v${h - 16}q0 8-8 8H${q === 'g' ? `${x + 26}l-8 10v-10` : `${x + w - 18}v10l-8-10`}H${x + 8}q-8 0-8-8V${y + 8}q0-8 8-8z" fill="${m}"/>`;
S.telephone = (d, x = 0, y = 0, w = 200, h = 110) => `<g transform="translate(${x} ${y})">${b('n', 0, 0, w, h, 13)}<svg x="8" y="7" width="${w - 30}" height="${h - 14}" viewBox="0 0 ${w - 30} ${h - 14}">${d}</svg>${b('none', 8, 7, w - 30, h - 14, 3, 'class="z"')}<circle cx="${w - 11}" cy="${h / 2}" r="6.500" class="z" fill="#fff"/><circle cx="${w - 11}" cy="${h / 2}" r="4.800" class="z" fill="#d9dee7"/></g>`;
const etabli = (w, h) => `<rect width="${w}" height="${h}" class="z" fill="#d9c4a5"/><path d="M0 ${h * .18}H${w}M0 ${h * .43}H${w}M0 ${h * .7}H${w}M0 ${h * .9}H${w}" class="m2" stroke="#b99b72" stroke-width=".9" opacity=".7"/>`;
const GS = {
  n: () => b('#fffefb', 2, 4, 196, 102, 4) + `<path d="M2 26H198M2 44H198M2 62H198M2 80H198M2 98H198" class="m2" stroke="#d3e2f4" stroke-width="1"/><path d="M28 4V106" class="m2" stroke="#eca6ad" stroke-width="1.300"/>` + main(36, 40, 'Vent : 40 km/h', 19) + main(36, 60, 'le client, par téléphone', 16) + main(36, 78, 'mercredi 6 janvier', 16) + tr('translate(158 99) rotate(38)', b('#ffcf48', -4.500, -48, 9, 40, 1) + f('#f3d2ae', 'M-4.500-8h9L0 3z') + z('#2b2227', 'M-1.600-1h3.200L0 3z') + b('#e58a94', -4.500, -56, 9, 8, 2)),
  p: () => S.telephone(etabli(170, 96) + tr('translate(12 40) scale(.29)', S.verin(10, { nu: 1 })) + regle(16, 66, 18, 1.4, 90, 7), 0, 0),
  d: () => qui('concepteur', 4, 56, .84) + qui('technicien', 142, 56, .84) + bulle(2, 4, 112, 40, 'light-dark(#fff3df,#5a4218)', 'g') + `<text x="12" y="21" class="z" font-size="11.500" font-weight="600" fill="var(--ink)">Combien de temps</text><text x="12" y="36" class="z" font-size="11.500" font-weight="600" fill="var(--ink)">pour cette vis ?</text>` + bulle(122, 10, 76, 34, 'light-dark(#fff,#3b2c32)', 'd') + `<text x="160" y="25" class="z" font-size="11.500" font-weight="600" text-anchor="middle" fill="var(--ink)">Deux heures</text><text x="160" y="38" class="z" font-size="11.500" font-weight="600" text-anchor="middle" fill="var(--ink)">au tour.</text>`,
  v: () => tr('rotate(-2 100 55)', b('#fff', 26, 3, 148, 104, 3) + imp(38, 22, 'Cahier des charges', 12, 700, '#5b1a2c') + gris(38, 31, [124, 116, 124, 60], 9, 3.400)) + tr('translate(118 82) rotate(-7)', `<rect x="-52" y="-18" width="104" height="36" rx="5" fill="#fff" fill-opacity=".82" style="stroke:#1d7046;stroke-width:3"/>` + imp(0, 0, 'VALIDÉ', 18, 700, '#1d7046', 'middle') + imp(0, 12, 'le 14 janvier 2027', 9.5, 600, '#1d7046', 'middle'))
};
O.gestes = (b1, s) => { b1.innerHTML = `<ul class="gst">${s.L.map(([g, d, x]) => `<li class="g-${g}">${svg('0 0 200 110', GS[g]())}${geste(g)}<p>${txt(d)}</p><p class="gst-x">${txt(x)}</p></li>`).join('')}</ul>`; };

/* ---------- une page de carnet, avec six repères ; s = { L: [[nom, explication]] } ---------- */
const rep = (x, y, n) => `<circle cx="${x}" cy="${y}" r="14" class="z" fill="#5b1a2c"/>${imp(x, y + 6, n, 17, 700, '#fff', 'middle')}`;
O.carnet = (b1, s) => {
  const P = `<rect x="5" y="8" width="352" height="470" rx="6" class="z" fill="#000" opacity=".12"/><rect x="0" y="0" width="352" height="470" rx="6" fill="#fffefb" style="stroke:#cbbcc1;stroke-width:1.200"/><path d="${Array.from({ length: 32 }, (_, i) => `M0 ${20 + i * 14.400}H352`).join('')}${Array.from({ length: 24 }, (_, i) => `M${10 + i * 14.400} 0V470`).join('')}" class="m2" stroke="#dbe7f6" stroke-width=".9"/><path d="M52 0V470" class="m2" stroke="#eca6ad" stroke-width="1.300"/>${Array.from({ length: 15 }, (_, i) => `<circle cx="11" cy="${26 + i * 30}" r="5" class="z" fill="#d8cdd0"/>`).join('')}`;
  const B = (d, k = 1.600, m = '#2347b0') => `<path d="${d}" class="m2" stroke="${m}" stroke-width="${k}"/>`;
  b1.innerHTML = `<div class="car">${svg('-6 -8 372 490', P + main(62, 38, 'Mardi 19 janvier', 27) + B('M62 45q70 5 162-1', 2) + main(62, 76, 'Quelle vis pour 3 300 N ?', 23)
    + S.croquisVis(84, 118, 176, 17) + B('M84 96V84M260 96V84M84 88H260M84 88l8-3M84 88l8 3M260 88l-8-3M260 88l-8 3', 1.200) + `<rect x="142" y="78" width="66" height="18" class="z" fill="#fffefb"/>` + main(175, 94, '400 mm', 17, '#2347b0', 'middle') + B('M276 112V148M272 112h8M272 148h8', 1.200) + main(284, 136, 'Ø 20', 18)
    + main(62, 184, '3 300 N = vent de 60 km/h, arrondi', 18) + main(62, 204, '(note de calcul du 18)', 16)
    + main(62, 238, 'vis de 16 : 3,4 fois', 21) + B('M58 232q70-6 166 1', 2.400, '#c0392b') + main(236, 238, 'plie trop tôt', 16, '#c0392b') + main(62, 268, 'vis de 20 : 11 fois', 21) + B('M224 260l6 7 14-17', 3.200, '#1d7046') + main(62, 294, 'demandé : 6 fois (notice du fabricant)', 17)
    + main(62, 330, 'Atelier : « On sait la faire,', 19) + main(62, 352, '2 heures de tour par vis. »', 19) + main(62, 372, 'M. le responsable, au téléphone', 16) + B('M58 316q-7 0-7 8v44q0 8 7 8', 1.400)
    + main(62, 412, 'Demain : dessiner l’écrou,', 20) + main(62, 434, 'demander un prix pour les deux', 20) + B('M44 405l6 0M47 402v6', 0)
    + rep(332, 30, 1) + rep(332, 92, 2) + rep(332, 196, 3) + rep(332, 262, 4) + rep(332, 346, 5) + rep(332, 420, 6), 'Une page de carnet écrite à la main : la date, un croquis coté, des chiffres et un avis')}
  <ol>${s.L.map(([n, d]) => `<li><b>${txt(n)}</b><span>${txt(d)}</span></li>`).join('')}</ol></div>`;
};

/* fichier : un bon nom, découpé ; trois mauvais ; les huit dossiers. s = { P: [[morceau, nom]], M: [mauvais noms], D: [[dossier, ce qu'on y met, pages]] } */
O.fichier = (b1, s) => { b1.innerHTML = `<div class="fic"><ul class="fic-m">${s.M.map(x => `<li>${non}<s>${x}</s></li>`).join('')}</ul><p class="fic-n">${s.P.map(([m, n]) => `<span><b>${m}</b><small>${txt(n)}</small></span>`).join('')}</p><ul class="fic-d">${s.D.map(([n, d, p]) => `<li>${svg('2 8 60 48', PIC.dossier)}<b>${n}</b><span>${txt(d)}</span><small>${txt(p)}</small></li>`).join('')}</ul></div>`; };

/* semaine : cinq jours à l'échelle, de 8 h à 17 h ; dix minutes quatre soirs, une heure le vendredi */
O.semaine = (b1, s) => { const H = 9 * 60, J = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi']; b1.innerHTML = `<div class="smn"><div class="smn-g" role="img" aria-label="Une semaine de travail à l’échelle : dix minutes le soir du lundi au jeudi, une heure le vendredi après-midi">${J.map((j, i) => { const d = i < 4 ? 10 : 60, a = i < 4 ? 8 * 60 + 50 : 7 * 60; return `<div><b>${j}</b><i><u style="top:${n1(a / H * 100)}%;height:${n1(d / H * 100)}%"></u></i><small>${i < 4 ? '10 min' : '1 h'}</small></div>`; }).join('')}</div><div class="smn-l">${s.L.map(([n, L]) => `<section><h3>${txt(n)}</h3><ul>${L.map(([g, x]) => `<li class="g-${g}">${gic(g)}${txt(x)}</li>`).join('')}</ul></section>`).join('')}</div></div>`; };

/* ==================== les photos ==================== */
/* echelle : la pièce de 60 mm, photographiée de dessus à la distance D de sa face ; la règle est sur la table (30 mm plus bas) ou calée au niveau de la face */
O.echelle = b1 => {
  const L = 60, h = 30, K0 = 3.5, x0 = 66; let D = 300, cale = false;
  b1.innerHTML = `<div class="ech">${bascule([['0', 'Règle sur la table'], ['1', 'Règle calée']], '0', 'Où est la règle')}<div class="ech-v"></div>${curseur('ech-d', 'Distance du téléphone', 15, 100, 5, 30, v => v + ' cm')}<dl class="vals" style="--n:3"><div><dt>Tu lis</dt><dd id="ech-l"></dd></div><div><dt>La pièce mesure</dt><dd>60 mm</dd></div><div><dt>Erreur</dt><dd id="ech-e"></dd></div></dl></div>`;
  const cote = () => { const X = 100, y0 = 26, yf = 128, yt = 164, w = 42, r = (yt - y0) / (yf - y0); return svg('0 0 200 200', `<rect x="4" y="${yt}" width="192" height="9" class="z" fill="#c9ae86"/>${cale ? b('m', 148, yf + 6, 42, yt - yf - 6, 1) + b('#eef1f5', 146, yf, 46, 6, 1) : b('#eef1f5', X - w - 14, yt - 5, 2 * w + 66, 5, 1)}${b('i', X - w, yf, 2 * w, yt - yf - (cale ? 0 : 5), 1)}<path d="M${X} ${y0}L${n1(X - w * r)} ${yt}M${X} ${y0}L${n1(X + w * r)} ${yt}" class="m2" stroke="var(--pho)" stroke-width="2" stroke-dasharray="${cale ? '0' : '0'}"/>${cale ? '' : `<path d="M${X + w} ${yt + 16}H${n1(X + w * r)}M${X + w} ${yt + 11}v10M${n1(X + w * r)} ${yt + 11}v10" class="m2" stroke="var(--no)" stroke-width="2.600"/>`}${b('n', X - 32, 10, 64, 12, 3)}${c('#dcebff', X, 24, 5)}`, cale ? 'Vue de côté : la règle est à la hauteur de la face mesurée' : 'Vue de côté : le rayon qui rase la pièce touche la table plus loin'); };
  const vue = () => { const k = cale ? K0 : K0 * D / (D + h), lu = L * K0 / k, xf = x0 + L * K0; return svg('0 0 400 214', S.telephone(etabli(370, 200) + `<g transform="translate(-8 -7)"><rect x="${x0 + 5}" y="42" width="${L * K0}" height="86" rx="3" class="z" fill="#6e5637" opacity=".45"/>${b('i', x0, 36, L * K0, 84, 3)}${b('none', x0 + 5, 41, L * K0 - 10, 74, 2, 'class="z" style="stroke:#8a94a4;stroke-width:1"')}${[[38, 78], [172, 78]].map(([x, y]) => c('#39434f', x0 + x, y, 15) + c('#6d5a3e', x0 + x + 2, y + 2, 11, 'class="z"')).join('')}${b('#6d5a3e', x0 + 78, 64, 54, 28, 14)}<g${cale ? '' : ' opacity=".96"'}>${regle(x0, 142, 40, k, Math.min(94, Math.floor((372 - x0) / k)), 13)}</g><path d="M${xf} 116V160" class="m2" stroke="#b0308f" stroke-width="2.600" stroke-dasharray="6 4"/></g>`, 0, 0, 400, 214), 'La photo obtenue : la pièce, et la règle à côté') + cote(); };
  const refait = () => { $('.ech-v', b1).innerHTML = vue(); const lu = cale ? L : L * (D + h) / D; $('#ech-l', b1).textContent = num(lu, 0) + '\u00a0mm'; $('#ech-e', b1).textContent = num((lu / L - 1) * 100, 0) + '\u00a0%'; $('#ech-e', b1).style.color = lu / L > 1.01 ? 'var(--no)' : 'var(--ok)'; $('#ech-d-o', b1).textContent = D / 10 + '\u00a0cm'; $$('[data-s]', b1).forEach(x => x.setAttribute('aria-pressed', x.dataset.s === String(+cale))); };
  $('#ech-d', b1).oninput = q => { D = q.target.value * 10; refait(); }; $('.seg', b1).onclick = q => { const x = q.target.closest('button'); if (x) { cale = x.dataset.s === '1'; refait(); } }; refait();
};

/* recul : une chape à deux oreilles identiques, vue en perspective depuis la distance d ; le zoom garde l'oreille de devant à la même taille */
O.recul = b1 => {
  const R = 30, H = 34, r = 11, E = 12, Z = 50, N = 18; let d = 200;
  const lac = 26 * Math.PI / 180, tan = 15 * Math.PI / 180, V = ([x, y, z1]) => { const a = x * Math.cos(lac) + z1 * Math.sin(lac), q = -x * Math.sin(lac) + z1 * Math.cos(lac), y2 = y * Math.cos(tan) + q * Math.sin(tan), z2 = -y * Math.sin(tan) + q * Math.cos(tan); return [a, y2, z2]; };
  const lum = n => { const [a, q, w] = V(n), s = .52 + .48 * Math.max(0, (-.35 * a + .72 * q - .6 * w)); return s; };
  const teinte = (k, s) => `rgb(${k.map(v => Math.round(Math.min(255, v * s))).join(' ')})`, ACIER = [205, 213, 224];
  /* le contour d'une oreille : une base droite, un demi-cercle en haut */
  const contour = Array.from({ length: N + 1 }, (_, i) => { const a = Math.PI * i / N; return [R * Math.cos(a), H + R * Math.sin(a)]; }).concat([[-R, 0], [R, 0]]), trou = Array.from({ length: 24 }, (_, i) => { const a = 2 * Math.PI * i / 24; return [r * Math.cos(a), H + r * Math.sin(a)]; });
  b1.innerHTML = `<div class="rec"><div class="rec-v"></div>${curseur('rec-d', 'Distance du téléphone', 15, 150, 5, 20, v => v + ' cm')}<dl class="vals"><div><dt>L’oreille du fond paraît</dt><dd id="rec-p"></dd></div><div><dt>En vrai, les deux oreilles sont</dt><dd>identiques</dd></div></dl></div>`;
  const refait = () => {
    const ref = V([0, H, 0]), g = 2.35 * (d + ref[2]), P = p => { const [a, q, w] = V(p), k = g / (d + w); return [170 + a * k, 262 - q * k, w]; }, F = [];
    const face = (pts, n, m = ACIER, trous) => { const c1 = pts.reduce((s, p) => [s[0] + p[0], s[1] + p[1], s[2] + p[2]], [0, 0, 0]).map(v => v / pts.length), vc = V(c1), vn = V(n); /* la face regarde-t-elle l'œil, placé en (0, 0, −d) ? */ if (vn[0] * vc[0] + vn[1] * vc[1] + vn[2] * (vc[2] + d) >= 0) return; const D1 = q => 'M' + q.map(p => { const [x, y] = P(p); return n1(x) + ' ' + n1(y); }).join('L') + 'Z'; F.push([Math.hypot(vc[0], vc[1], vc[2] + d), `<path d="${D1(pts)}${trous ? D1(trous) : ''}" fill-rule="evenodd" fill="${teinte(m, lum(n))}" class="z"/>`, `<path d="${D1(pts)}${trous ? D1(trous) : ''}" class="m2" stroke="#273043" stroke-width="1.500"/>`, n]); };
    const bloc = (x0, x1, y0, y1, z0, z1) => { face([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1]); face([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0]); face([[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0]); face([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0]); };
    const dessine = () => { F.sort((a, q) => q[0] - a[0]); const s = F.map(x => x[1] + (Math.abs(x[3][2]) > .5 || x[4] || (x[3][1] > .99) || Math.abs(x[3][0]) > .99 ? x[2] : '')).join(''); F.length = 0; return s; };
    const oreille = z0 => { let s = ''; for (let i = 0; i < contour.length; i++) { const [xa, ya] = contour[i], [xb, yb] = contour[(i + 1) % contour.length]; const n = [yb - ya, xa - xb], m = Math.hypot(...n) || 1; if (ya === 0 && yb === 0) continue; const k = [n[0] / m, n[1] / m, 0]; const lisse = i < N; const a = [[xa, ya, z0], [xb, yb, z0], [xb, yb, z0 + E], [xa, ya, z0 + E]]; const c0 = F.length; face(a, k); if (F.length > c0 && lisse) F[F.length - 1][2] = `<path d="M${a.slice(2).map(p => { const [x, y] = P(p); return n1(x) + ' ' + n1(y); }).join('L')}" class="m2" stroke="#273043" stroke-width="1.500"/>`, F[F.length - 1][4] = 1; } s += dessine(); /* le fond du trou, puis la face avant */ for (let i = 0; i < 24; i++) { const [xa, ya] = trou[i], [xb, yb] = trou[(i + 1) % 24], m = Math.hypot(xa + xb, ya + yb - 2 * H); face([[xa, ya, z0], [xb, yb, z0], [xb, yb, z0 + E], [xa, ya, z0 + E]], [-(xa + xb) / m, -(ya + yb - 2 * H) / m, 0], [150, 158, 170]); } F.forEach(x => { x[2] = ''; }); s += dessine(); face(contour.map(([x, y]) => [x, y, z0]), [0, 0, -1], ACIER, trou.map(([x, y]) => [x, y, z0])); return s + dessine(); };
    const lg = (z0, m) => { const [xa, ya] = P([-R, H, z0]), [xb, yb] = P([R, H, z0]), h0 = P([0, H + R, z0])[1]; const y = h0 - 16, bas = z0 ? P([0, H + r, 0])[1] - 3 : 1e4; return `<path d="M${n1(xa)} ${n1(Math.min(ya, bas))}V${n1(y - 5)}M${n1(xb)} ${n1(Math.min(yb, bas))}V${n1(y - 5)}" class="m2" stroke="${m}" stroke-width="1.300" stroke-dasharray="4 3"/><path d="M${n1(xa)} ${n1(y)}H${n1(xb)}" class="m2" stroke="${m}" stroke-width="2.600"/>`; };
    let s = ''; s += oreille(Z + E); s = s; bloc(-42, 42, -12, 0, -10, Z + 2 * E + 10); s = dessine() + s; const avant = oreille(0);
    const k = (d + V([0, H, 0])[2]) / (d + V([0, H, Z + E])[2]);
    $('.rec-v', b1).innerHTML = svg('0 0 400 330', S.telephone(etabli(370, 316) + `<g transform="translate(-8 -7)">${s}${lg(Z + E, '#b3261e')}${avant}${lg(0, '#273043')}</g>`, 0, 0, 400, 330), 'Une chape à deux oreilles, vue en perspective');
    $('#rec-p', b1).textContent = num((1 - k) * 100, 0) + '\u00a0% plus petite'; $('#rec-p', b1).style.color = k < .9 ? 'var(--no)' : 'var(--ok)'; $('#rec-d-o', b1).textContent = d / 10 + '\u00a0cm';
  };
  $('#rec-d', b1).oninput = q => { d = q.target.value * 10; refait(); }; refait();
};

/* lumiere : une face tournée, marquée et rayée ; relief calculé, éclairé sous un angle réglable. Un appareil photo compense l'exposition : on divise par la lumière reçue à plat */
O.lumiere = b1 => {
  const W = 420, H = 260, RELIEF = .45; let a = 12;
  b1.innerHTML = `<div class="lum"><div class="lum-v"><canvas width="${W}" height="${H}" role="img" aria-label="Une surface usinée, éclairée sous l’angle choisi"></canvas><svg class="pic" viewBox="0 0 120 84" aria-hidden="true"></svg></div>${curseur('lum-a', 'Angle de la lampe', 6, 90, 2, 12, v => v + '°')}<p class="lum-p" role="status"></p></div>`;
  const cv = $('canvas', b1), g = cv.getContext('2d');
  /* la carte des hauteurs, une seule fois : stries de tournage, texte frappé, rayure et choc */
  const m = document.createElement('canvas'); m.width = W; m.height = H; const mg = m.getContext('2d', { willReadFrequently: true }); mg.fillStyle = '#fff'; mg.fillRect(0, 0, W, H); mg.fillStyle = '#000'; mg.filter = 'blur(1.2px)'; mg.font = '700 62px Barlow, sans-serif'; mg.textAlign = 'center'; mg.fillText('Tr 20 × 4', 214, 138); mg.lineWidth = 3.2; mg.strokeStyle = '#000'; mg.lineCap = 'round'; mg.beginPath(); mg.moveTo(116, 214); mg.quadraticCurveTo(230, 176, 356, 208); mg.stroke(); mg.filter = 'none';
  const dn = mg.getImageData(0, 0, W, H).data, z1 = new Float32Array(W * H); let s = 7; const al = () => (s = (s * 16807) % 2147483647) / 2147483647, P = Array.from({ length: 420 }, () => (al() - .5) * .5);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const R = Math.hypot(x + 60, y - H / 2 - 20), q = Math.hypot(x - 330, (y - 176) * 1.2); z1[y * W + x] = RELIEF * (-(1 - dn[(y * W + x) * 4] / 255) * 1.5 + Math.sin(R * 1.25) * .16 + P[Math.floor(R) % 420] * .16 - Math.max(0, 1 - q / 13) ** .7 * 2.6 + (q < 19 && q >= 13 ? Math.sin((q - 13) / 6 * Math.PI) * .5 : 0)); }
  const im = g.createImageData(W, H);
  const refait = () => {
    const t1 = a * Math.PI / 180, lx = -Math.cos(t1), lz = Math.sin(t1), dif = Math.max(.1, lz);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, dx = z1[i + (x < W - 1 ? 1 : 0)] - z1[i - (x ? 1 : 0)], dy = z1[i + (y < H - 1 ? W : 0)] - z1[i - (y ? W : 0)], q = 1 / Math.sqrt(dx * dx * .25 + dy * dy * .25 + 1), nx = -dx * .5 * q, ny = -dy * .5 * q; const k = Math.max(0, nx * lx + ny * lx * .22 + q * lz) / dif, hz = Math.max(0, (nx * lx + q * (lz + 1)) / Math.hypot(lx, lz + 1)) ** 60 * (a > 70 ? .5 : .16), v = Math.min(255, 30 + 150 * Math.min(1.7, k) + 90 * hz); const o = i * 4; im.data[o] = v * .97; im.data[o + 1] = v * .985; im.data[o + 2] = v; im.data[o + 3] = 255; }
    g.putImageData(im, 0, 0); const X = 60 - Math.cos(t1) * 48, Y = 72 - Math.sin(t1) * 48;
    $('.lum-v svg', b1).innerHTML = `<rect width="120" height="84" rx="8" class="z" fill="#1c1316" opacity=".82"/><path d="M12 72A48 48 0 0 1 60 24" class="m2" stroke="#8b7980" stroke-width="1.500" stroke-dasharray="3 4"/><rect x="34" y="72" width="52" height="6" class="z" fill="#c3cad5"/><path d="M${n1(X)} ${n1(Y)}L60 72" class="m2" stroke="#ffe27a" stroke-width="2.600"/><circle cx="${n1(X)}" cy="${n1(Y)}" r="7.500" class="z" fill="#ffe27a"/>`;
    $('#lum-a-o', b1).textContent = a + '°'; $('.lum-p', b1).innerHTML = txt(a > 60 ? 'Lampe de face, comme un flash : la surface paraît lisse.' : a > 25 ? 'Le marquage sort. Le choc se devine.' : 'Lampe rasante : les stries, le choc et la rayure se voient.');
  };
  $('#lum-a', b1).oninput = q => { a = +q.target.value; refait(); }; refait(); if (document.fonts && !document.fonts.check('700 62px Barlow')) document.fonts.load('700 62px Barlow').catch(() => {});
};

/* trois : trois tirages, de loin à près */
const tirage = (d, l1, w = 300, h = 196) => svg(`0 0 ${w + 20} ${h + 52}`, `<rect x="3" y="4" width="${w + 14}" height="${h + 46}" rx="3" class="z" fill="#000" opacity=".16"/><rect x=".6" y=".6" width="${w + 15}" height="${h + 46}" rx="3" fill="#fff" style="stroke:#d8cdd0;stroke-width:1"/><svg x="9" y="9" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${d}</svg>${main(13, h + 37, l1, 23, '#2b2227')}`, '', 'clair');
O.trois = b1 => {
  const loin = `<svg width="300" height="196" viewBox="10 4 300 196" preserveAspectRatio="xMidYMid slice">${S.portail({ id: 'ph' })}</svg>`;
  const pierre = (x, y, w, h1) => b('#cbbfab', x, y, w, h1, 1) + t(`M${x} ${y + 40}h${w}M${x} ${y + 82}h${w}M${x} ${y + 124}h${w}M${x + w * .5} ${y}v40M${x + w * .3} ${y + 40}v42M${x + w * .65} ${y + 82}v42M${x + w * .4} ${y + 124}v60`, 'opacity=".3"');
  const pres = `<rect width="300" height="196" class="z" fill="#46505f"/>${Array.from({ length: 6 }, (_, i) => b('w', 96, -8 + i * 36, 210, 32, 1)).join('')}${b('#46505f', 88, -4, 12, 204, 0)}${pierre(-4, -4, 76, 204)}${b('m', 14, 74, 34, 58, 2)}${c('#5a4a1c', 22, 84, 3.500)}${c('#5a4a1c', 22, 122, 3.500)}${tr('translate(44 104) scale(.47)', S.verin(0, { nu: 0 }))}${b('m', 256, 76, 36, 56, 2)}`;
  const macro = `<rect width="300" height="196" class="z" fill="#e8b92f"/><rect y="0" width="300" height="196" class="z" fill="url(#g-j)" opacity=".75"/><path d="M0 26H300" class="m2" stroke="#8a5b06" stroke-width="2" opacity=".5"/>${c('#8a5b06', 98, 82, 27)}${c('#1c1408', 100, 84, 22, 'class="z"')}<path d="M98 108q3 16-2 30t3 26" class="m2" stroke="#6d95c9" stroke-width="7" opacity=".55"/>${regle(75, 132, 48, 11.500, 19, 17)}`;
  b1.innerHTML = `<ol class="tro">${[[loin, 'La cour, portail fermé', 'Où ?', 'De loin, pour situer. On reconnaît le lieu.'], [pres, 'Le vérin sur son pilier', 'Quoi ?', 'La pièce entière, dans son montage.'], [macro, 'Le trou d’écoulement : 4 mm', 'Combien ?', 'De près, avec une règle posée au même niveau.']].map(([d, l1, q, x]) => `<li>${tirage(d, l1)}<h3>${txt(q)}</h3><p>${txt(x)}</p></li>`).join('')}</ol>`;
};

/* capture : la même pièce, avant et après réglage de la vue */
O.capture = b1 => {
  const av = `<rect width="300" height="190" class="z" fill="#9fb0c4"/><rect width="300" height="190" class="z" fill="url(#g-m)" opacity=".7"/><rect width="300" height="13" class="z" fill="#39434f"/><rect y="13" width="300" height="26" class="z" fill="#dfe4ec"/>${Array.from({ length: 19 }, (_, i) => b(['#c3cad5', '#a9c4f5', '#f0c674', '#b9d9c3'][i % 4], 6 + i * 15.400, 18, 11, 11, 2, 'class="z"')).join('')}${imp(6, 10, 'ASM_verin_v7_final2 (lecture seule)', 7, 400, '#dfe4ec')}<rect y="39" width="76" height="151" class="z" fill="#f4f6fa"/>${Array.from({ length: 15 }, (_, i) => b('#8b96a6', 6 + (i % 3) * 5, 46 + i * 9.400, 4.500, 4.500, 1, 'class="z"') + `<rect x="${14 + (i % 3) * 5}" y="${47 + i * 9.400}" width="${30 + (i * 13) % 24}" height="2.800" class="z" fill="#b9c2cf"/>`).join('')}${tr('translate(120 122) rotate(-14) scale(.22)', S.verin(60, { nu: 1 }))}<path d="M262 168V146M262 168H282M262 168L250 178" class="m2" stroke="#b3261e" stroke-width="1.600"/><rect y="181" width="300" height="9" class="z" fill="#dfe4ec"/>`;
  const ap = `<rect width="300" height="190" class="z" fill="#fff"/><g class="mono" transform="translate(-258 88) scale(1.220)">${VERIN.coupe(60, 1)}</g><path d="M122 116L122 146" class="m2" stroke="#231a1d" stroke-width="1.600"/><circle cx="122" cy="114" r="3" class="z" fill="#231a1d"/>${imp(122, 164, 'Écrou en bronze', 15, 700, '#231a1d', 'middle')}`;
  b1.innerHTML = `<div class="cap">${[[av, non, 'La capture faite à la hâte', 'Des menus, un arbre, un fond gris. La pièce tient dans un quart de l’image.'], [ap, oui, 'La même maquette, préparée', 'Fond blanc, coupe au bon endroit, une seule couleur sur la pièce dont on parle.']].map(([d, i, n, x]) => `<figure><svg class="pic clair" viewBox="0 0 300 190" role="img" aria-label="${n}">${d}</svg><figcaption>${i}<b>${txt(n)}</b><span>${txt(x)}</span></figcaption></figure>`).join('')}</div>`;
};

/* ==================== le secret ==================== */
/* tas : trois bannettes ; s = { L: [[classe, titre, phrase, [exemples]]] } */
const bannette = (m, m2, d) => svg('0 0 200 104', d + f(m, 'M10 58H190L196 98H4z') + f(m2, 'M10 58l8 8H182l8-8z'), '', 'clair');
const doc = (x, y, r, d) => tr(`translate(${x} ${y}) rotate(${r})`, b('#fff', 0, 0, 74, 66, 2), d);
const TAS = [
  bannette('#2c8658', '#1d5f3d', doc(22, 10, -5, b('#8c2743', 6, 6, 62, 14, 1, 'class="z"') + imp(37, 16, 'Catalogue', 9, 700, '#fff', 'middle') + tr('translate(7 34) scale(.112)', S.verin(40, { nu: 1 })) + gris(8, 48, [50], 6, 3)) + doc(104, 4, 4, imp(8, 15, 'NF EN 12453', 8.5, 700) + gris(8, 22, [54, 48, 56, 30], 8, 3))),
  bannette('#d99431', '#9d6413', doc(20, 6, -6, tr('translate(7 24) scale(.112)', VERIN.coupe(40, 1)) + t('M8 42h58M8 39v6M66 39v6', 'stroke-width=".9"') + gris(30, 50, [36], 6, 3)) + doc(100, 2, 5, imp(8, 15, 'Devis', 9.5, 700) + gris(8, 22, [32, 40, 28], 8, 3) + imp(66, 30, '85 €', 9, 700, '#231a1d', 'end') + imp(66, 41, '95 €', 9, 700, '#231a1d', 'end'))),
  bannette('#6a7384', '#363d4a', doc(24, 8, -4, imp(8, 15, 'Personnel', 9, 700) + tr('translate(6 18) scale(.42)', PIC.client) + gris(38, 24, [28, 24, 28], 8, 3)) + tr('translate(118 0) scale(.92)', PIC.cadenas))
];
O.tas = (b1, s) => { b1.innerHTML = `<ul class="tas">${s.L.map(([ic1, n, d, L], i) => `<li>${TAS[i]}<h3>${{ o: oui, n: non, d: gic('d') }[ic1]}${txt(n)}</h3><p>${txt(d)}</p><ul>${L.map(x => `<li>${txt(x)}</li>`).join('')}</ul></li>`).join('')}</ul>`; };

/* masquer : le même devis, avant et après */
O.masquer = b1 => {
  const L = [['Vérin, vis trapézoïdale', '85 €', '100'], ['Bras articulé', '95 €', '112'], ['Vérin, vis à billes', '98 €', '115']], feuille = '<rect x=".7" y=".7" width="298.600" height="226.600" rx="5" fill="#fff" style="stroke:#cbbcc1;stroke-width:1.300"/>', noir = (x, y, w, h = 13) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="z" fill="#1b1417"/>`;
  const page = m => svg('0 0 300 228', feuille + imp(18, 30, 'Comparaison des coûts', 16, 700, '#5b1a2c') + (m ? imp(18, 52, 'Fournisseur A', 12.5, 600) + noir(104, 41, 88) : imp(18, 52, 'Usinage Martin, Mme Leroy, 04 00 00 00', 12.5, 600)) + `<path d="M18 66H282M18 90H282M18 120H282M18 150H282M18 180H282" class="m2" stroke="#d8cdd0" stroke-width="1"/>` + imp(18, 82, 'Solution', 11.5, 600, '#65555b') + imp(282, 82, m ? 'Indice' : 'Prix', 11.5, 600, '#65555b', 'end') + L.map(([n, p, q], i) => imp(18, 110 + i * 30, n, 13.5, i ? 400 : 700) + (m ? `<rect x="${168}" y="${100 + i * 30}" width="${n1(+q * .55)}" height="12" rx="2" class="z" fill="${i ? '#d9c3c9' : '#8c2743'}"/>` : '') + imp(282, 110 + i * 30, m ? q : p, 15, 700, '#231a1d', 'end')).join('') + (m ? imp(18, 204, 'Base 100 : la solution retenue. Prix masqués à la', 11.5, 400, '#65555b') + imp(18, 218, 'demande de l’entreprise.', 11.5, 400, '#65555b') : imp(18, 204, 'Remise de 12 % réservée à notre client.', 11.5, 400, '#65555b')), m ? 'La version du rapport : des indices à la place des prix, le fournisseur masqué' : 'Le document d’origine : des prix, un nom et un téléphone', 'clair');
  b1.innerHTML = `<div class="msq"><figure>${page(0)}<figcaption>${non}Le document d’origine</figcaption></figure><figure>${page(1)}<figcaption>${oui}La version du rapport</figcaption></figure></div>${INV}`;
};

/* nouveaute : trois ordres possibles entre le dépôt du brevet et la soutenance */
O.nouveaute = (b1, s) => { b1.innerHTML = `<ol class="nvt">${s.L.map(([ok, E, r]) => `<li class="${ok ? 'bon' : 'mal'}"><div>${E.map(([i, n]) => `<span>${img(i)}${txt(n)}</span>`).join('<svg class="nvt-f" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17M14 6l6 6-6 6"/></svg>')}</div><p>${ok ? oui : non}${txt(r)}</p></li>`).join('')}</ol>`; };
}
