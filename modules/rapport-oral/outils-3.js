/* outils-3.js — les dessins et les réglages de la partie 3 (chapitres « plan », « page » et « preuves »). Même contrat que outils.js. */
{
const { $, $$, txt, img, oui, non, num, n1, INV, bascule, curseur } = K, { f, z, t, c, e, b, tr } = DESSIN, { main, imp, gris } = SCENES, O = OUTILS, S = SCENES, D = MOTEUR.D, F = RAPPORT.F;
const svg = (vb, d, nom, k = '') => `<svg class="pic ${k}" viewBox="${vb}" ${nom ? `role="img" aria-label="${nom}"` : 'aria-hidden="true"'}>${d}</svg>`;
const qui = (n, x, y, k) => tr(`translate(${x} ${y}) scale(${k})`, PIC[n]), cc = k => (k ? `<b class="cc">${k}</b>` : '');
const rep = (x, y, n, r = 8.500) => `<circle cx="${x}" cy="${y}" r="${r}" class="z" fill="#5b1a2c"/>${imp(x, y + r * .44, n, r * 1.25, 700, '#fff', 'middle')}`;

/* ==================== le plan du rapport ==================== */
/* parts : une petite feuille par page ; le curseur change le total et garde les proportions. [nom, pages, compétence, fixe] */
const PARTS = [['Couverture', 1, '', 1], ['Sommaire', 1, '', 1], ['Résumé et abstract', 1, '', 1], ['L’entreprise et mon rôle', 2, ''], ['Le besoin', 2, 'C1'], ['Les fonctions', 4, 'C1'], ['Le cahier des charges', 3, 'C2'], ['Les solutions', 4, 'C3'], ['La conception', 10, 'C4'], ['Qualité, coût, environnement', 3, 'C5'], ['Le planning', 2, 'C6'], ['Le bilan', 1, '', 1]];
/* quatre pages ne bougent pas ; les autres se partagent selon le rapport modèle, au plus fort reste */
const partage = n => { const L = PARTS.map(p => p[1]), V = PARTS.map((p, i) => i).filter(i => !PARTS[i][3]), tot = V.reduce((s, i) => s + L[i], 0), dispo = n - (PARTS.length - V.length), q = V.map(i => L[i] / tot * dispo); V.forEach((i, k) => { L[i] = Math.max(1, Math.floor(q[k] + 1e-9)); }); let r = dispo - V.reduce((s, i) => s + L[i], 0); V.map((i, k) => [q[k] - Math.floor(q[k] + 1e-9), L[i], i]).sort((a, d) => d[0] - a[0] || d[1] - a[1]).forEach(([, , i]) => { if (r > 0) { L[i]++; r--; } }); return L; };
O.parts = b1 => {
  b1.innerHTML = `<ol class="prt">${PARTS.map(([n, , k]) => `<li><b>${txt(n)}${cc(k)}</b><span aria-hidden="true"></span><small></small></li>`).join('')}</ol>${curseur('prt-n', 'Pages du rapport, sans les annexes', 20, 60, 1, 34, v => v)}`;
  const va = n => { partage(n).forEach((k, i) => { const x = $$('li', b1)[i]; $('span', x).innerHTML = '<i></i>'.repeat(k); $('small', x).textContent = k; }); $('#prt-n-o', b1).textContent = n; };
  $('#prt-n', b1).oninput = q => va(+q.target.value); va(34);
};

/* paires : la figure du rapport à gauche, la liasse de l'annexe à droite */
const liasse = (x, y, w, h, d) => tr(`translate(${x} ${y})`, [11, 7.500, 4].map((q, i) => `<rect x="${q}" y="${q * .85}" width="${w}" height="${h}" rx="1.500" fill="${['#e6dee0', '#efe9ea', '#f7f3f4'][i]}" style="stroke:#a5969b;stroke-width:.9"/>`).join(''), `<rect width="${w}" height="${h}" rx="1.500" fill="#fff" style="stroke:#8b7980;stroke-width:1"/>${d}`);
/* l'effort de choc mesuré, avant et après le ralentissement : le trait montre l'incertitude de 15 N */
F.Fchoc = () => { const X = v => n1(92 + (v - 340) * 2.450); return svg('0 0 300 136', [340, 360, 380, 400, 420].map(v => `<path d="M${X(v)} 18V104" class="m2" stroke="#efe7e9" stroke-width="1"/>${imp(X(v), 118, v, 9.500, 400, '#65555b', 'middle')}`).join('') + `<path d="M${X(400)} 12V104" class="m2" stroke="#b3261e" stroke-width="2"/>${imp(X(400) - 5, 11, 'limite', 10.500, 700, '#b3261e', 'end')}${imp(X(380), 132, 'Effort de choc (N)', 9.500, 600, '#65555b', 'middle')}` + [['Premier réglage', 392, '#b3261e'], ['Arrivée ralentie', 371, '#1d7046']].map(([n, v, m], i) => { const y = 42 + i * 38; return `${imp(0, y + 4, n, 10.500, 600)}<path d="M${X(v - 15)} ${y}H${X(v + 15)}M${X(v - 15)} ${y - 6}v12M${X(v + 15)} ${y - 6}v12" class="m2" stroke="${m}" stroke-width="2.200"/><circle cx="${X(v)}" cy="${y}" r="5" class="z" fill="${m}"/>${imp(X(v), y - 11, v + ' N', 11, 700, m, 'middle')}`; }).join('')); };
const ANX = [
  () => liasse(52, 4, 86, 114, imp(8, 13, 'Note de calcul 3', 8, 700, '#5b1a2c') + gris(8, 19, [68, 60], 5, 2) + imp(12, 40, 'p = ½ · ρ · v²', 7.500, 600) + gris(8, 45, [70, 52], 5, 2) + imp(12, 65, 'F = p · C · S', 7.500, 600) + gris(8, 70, [64, 70], 5, 2) + imp(12, 90, 'M = F · a', 7.500, 600) + gris(8, 95, [70, 58, 66], 5, 2)),
  () => liasse(18, 14, 152, 98, `<rect x="4" y="4" width="144" height="90" class="z" fill="none" style="stroke:#6f6267;stroke-width:.9"/><g transform="translate(14 38) scale(.21)">${VERIN.coupe(40, 1)}</g><path d="M14 53v11M123 53v11M14 61H123M52 24v-9M94 24v-9M52 18H94" class="m2" stroke="#2b2227" stroke-width=".8"/><path d="M14 61l5-1.600v3.200zM123 61l-5-1.600v3.200zM52 18l5-1.600v3.200zM94 18l-5-1.600v3.200z" class="z" fill="#2b2227"/><path d="M84 74H148M84 74V94M84 84H148M118 74V94" class="m2" stroke="#6f6267" stroke-width=".8"/>` + imp(68, 59, '518', 6.500, 600, '#2b2227', 'middle') + imp(73, 15.500, '200', 6.500, 600, '#2b2227', 'middle') + imp(87, 81.500, 'Ensemble', 6, 600) + imp(121, 81.500, 'Éch. 1:2', 5.500) + imp(87, 91.500, 'Rév. A', 5.500) + imp(121, 91.500, '1 / 9', 5.500)),
  () => liasse(52, 4, 86, 114, imp(8, 12, 'Relevé des essais', 8, 700, '#5b1a2c') + `<rect x="6" y="16" width="74" height="4.500" class="z" fill="#e3d3d8"/>` + Array.from({ length: 22 }, (_, i) => `<path d="M6 ${n1(24.600 + i * 4.050)}H80" class="m2" stroke="#e3d9dc" stroke-width=".5"/>` + [8, 24, 44, 63].map((x, j) => `<rect x="${x}" y="${n1(21.900 + i * 4.050)}" width="${[8, 12, 11, 13][j]}" height="1.500" class="z" fill="#a5969b"/>`).join('')).join('')),
  () => liasse(18, 14, 152, 98, imp(7, 12, 'AMDEC du vérin', 8, 700, '#5b1a2c') + `<rect x="6" y="17" width="140" height="7" class="z" fill="#e3d3d8"/>` + Array.from({ length: 9 }, (_, i) => { const y = 24 + i * 7.700; return `<path d="M6 ${n1(y + 7.700)}H146" class="m2" stroke="#e3d9dc" stroke-width=".6"/>` + [[9, 18], [34, 26], [68, 22], [98, 20]].map(([x, w], j) => `<rect x="${x}" y="${n1(y + 2.600)}" width="${w - (i * 7 + j * 5) % 9}" height="2.400" class="z" fill="#a5969b"/>`).join('') + `<rect x="126" y="${n1(y + 1.200)}" width="18" height="5.300" rx="1" class="z" fill="${i < 2 ? '#eba79f' : i < 5 ? '#f5d38f' : '#a9dcbd'}"/>`; }).join('') + `<path d="M31 17V93M65 17V93M95 17V93M124 17V93" class="m2" stroke="#cbbcc1" stroke-width=".6"/>`)
];
O.paires = (b1, s) => { b1.innerHTML = `<div class="prs"><p><b>Dans le rapport</b><b>En annexe</b></p><ul>${s.L.map(([a, d], i) => `<li><div><figure class="clair">${[F.F19, F.F23, F.Fchoc, F.F29][i]()}</figure><span>${txt(a)}</span></div><div>${svg('0 0 200 130', ANX[i](), '', 'clair')}<span>${txt(d)}</span></div></li>`).join('')}</ul></div>`; };

/* ordre : l'ordre du rapport à gauche, l'ordre où l'on écrit à droite ; un trait relie chaque partie à elle-même */
O.ordre = b1 => {
  const L = ['Résumé', 'Entreprise et rôle', 'Besoin et fonctions', 'Cahier des charges', 'Solutions', 'Conception', 'Qualité et coût', 'Planning', 'Bilan'], W = [5, 4, 2, 3, 6, 7, 1, 8, 0], h = 46, y = i => i * h + h / 2;
  b1.innerHTML = `<div class="ord"><p><b>Dans le rapport</b><span></span><b>Quand tu écris</b></p><div><ol>${L.map((n, i) => `<li class="${i ? '' : 'on'}">${n}</li>`).join('')}</ol><svg viewBox="0 0 100 ${h * L.length}" preserveAspectRatio="none" style="height:${h * L.length}px" aria-hidden="true">${W.map((i, j) => `<path d="M2 ${y(i)}C42 ${y(i)} 58 ${y(j)} 98 ${y(j)}" class="${i ? '' : 'on'}"/>`).join('')}</svg><ol class="ord-d">${W.map((i, j) => `<li class="${i ? '' : 'on'}"><i>${j + 1}</i>${L[i]}</li>`).join('')}</ol></div></div>`;
};

/* ==================== une page qui se lit vite ==================== */
/* avantapres : la même page, d'abord écrite au fil de la plume, puis remise au propre ; en dessous, les titres du rapport lus à la suite */
O.avantapres = b1 => {
  const v = D.vis(20), g = (l, q) => `<i class="gr" style="--l:${l};--f:${q}%"></i>`;
  const mal = `<div class="a4 vieux"><div><h4>6.3 Calcul de la vis</h4><p>${txt('Dans cette partie, nous allons présenter le calcul de la vis du vérin. Comme nous l’avons vu précédemment, la vis est soumise à un effort de compression dû à l’action du vent sur le vantail, et il convient donc de vérifier sa tenue au flambage, conformément à la théorie d’Euler vue en formation. La charge critique est donnée par la formule suivante, dans laquelle E est le module de Young, I le moment quadratique et L la longueur libre de flambage :')}</p><p class="for">Fc = π²EI / L² = ${num(v.Fc, 4)} N</p>${g(7, 62)}<p>${txt(`On obtient donc un coefficient de ${num(v.s, 4)} pour la vis de 20 et de ${num(D.vis(16).s, 4)} pour la vis de 16, ce qui est satisfaisant. La vis de 20 a par conséquent été retenue, car elle est plus solide.`)}</p>${g(8, 45)}</div><footer><span></span><span>21</span></footer></div>`;
  b1.innerHTML = `<div class="avp"><figure>${mal}<figcaption>${non}<b>${txt('Il faut tout lire')}</b><span>${txt('Le résultat se cache au milieu de la page.')}</span></figcaption></figure><figure>${RAPPORT.page(21)}<figcaption>${oui}<b>${txt('Le titre et la figure suffisent')}</b><span>${txt('Le texte explique, pour qui veut vérifier.')}</span></figcaption></figure></div><h3>${txt('Les titres du rapport, lus à la suite')}</h3><ol class="tit">${[6, 8, 12, 17, 19, 21, 29, 30, 32].map(n => { const p = RAPPORT.pages.find(x => x.n === n); return `<li><i>${n}</i>${txt(p.h().match(/<h4>(.*?)<\/h4>/)[1])}</li>`; }).join('')}</ol>`;
};

/* figure : le même calcul, tel que sort le tableur, puis remis au propre ; quatre repères */
O.figure = (b1, s) => {
  const V = v => D.vent(v).V, X = v => n1(40 + v / 70 * 244), Y = q => n1(176 - q / 4500 * 122);
  const bon = [0, 1000, 2000, 3000, 4000].map(q => `<path d="M40 ${Y(q)}H284" class="m2" stroke="${q ? '#efe7e9' : '#6f6267'}" stroke-width="1"/>${imp(35, +Y(q) + 3.200, num(q), 9, 400, '#65555b', 'end')}`).join('') + [0, 20, 40, 60].map(v => imp(X(v), 188, v, 9, 400, '#65555b', 'middle')).join('')
    + `<path d="M${X(40)} 176V${Y(V(40))}M${X(60)} 176V${Y(V(60))}" class="m2" stroke="#8c2743" stroke-width="1" stroke-dasharray="3 3"/><path d="${Array.from({ length: 36 }, (_, i) => `${i ? 'L' : 'M'}${X(i * 2)} ${Y(V(i * 2))}`).join('')}" class="m2" stroke="#8c2743" stroke-width="2.200"/>` + [40, 60].map(v => `<circle cx="${X(v)}" cy="${Y(V(v))}" r="4.600" fill="#8c2743" style="stroke:#fff;stroke-width:1.600"/>${imp(X(v) - 9, +Y(V(v)) - 4, num(V(v)) + ' N', 11.500, 700, '#5b1a2c', 'end')}`).join('')
    + imp(24, 14, 'À 60 km/h, le vent pousse plus de deux fois', 12, 700) + imp(24, 28, 'plus fort qu’à 40 km/h', 12, 700) + imp(24, 46, 'Effort dans le vérin (N)', 9.500, 600, '#65555b') + imp(284, 201, 'Vitesse du vent (km/h)', 9.500, 600, '#65555b', 'end') + imp(24, 222, 'Figure 12. Portail fermé, vantail de 2 m sur 1,50 m.', 9.500, 400, '#65555b') + imp(24, 234, 'Calcul en annexe A3.', 9.500, 400, '#65555b')
    + rep(9, 16, 1) + rep(9, 43, 2) + rep(161, 198, 2) + rep(X(60) - 64, Y(V(60)) - 8, 3) + rep(9, 222, 4);
  const Yb = q => n1(186 - q / 5000 * 150), Xb = i => n1(44 + i * 26);
  const mal = `${imp(150, 22, 'Graphique 1', 13, 400, '#6b6b6b', 'middle')}` + Array.from({ length: 11 }, (_, i) => `<path d="M40 ${Yb(i * 500)}H232" class="m2" stroke="#bdbdbd" stroke-width=".9"/>${imp(37, +Yb(i * 500) + 2, (i * 500) + ',00', 6, 400, '#6b6b6b', 'end')}`).join('') + Array.from({ length: 8 }, (_, i) => imp(Xb(i), 195, i + 1, 6, 400, '#6b6b6b', 'middle')).join('')
    + `<path d="${Array.from({ length: 8 }, (_, i) => `${i ? 'L' : 'M'}${Xb(i)} ${Yb(V(i * 10))}`).join('')}" class="m2" stroke="#4472c4" stroke-width="2"/>` + Array.from({ length: 8 }, (_, i) => { const x = Xb(i), y = Yb(V(i * 10)); return `<path d="M${x} ${y - 3.200}l3.200 3.200-3.200 3.200-3.200-3.200z" class="z" fill="#4472c4"/>`; }).join('') + `<path d="M242 112h14" class="m2" stroke="#4472c4" stroke-width="2"/>${imp(260, 114.500, 'Série1', 7, 400, '#6b6b6b')}`;
  b1.innerHTML = `<div class="fgr"><figure>${svg('0 0 300 247', mal, 'Un graphique sorti du tableur, sans grandeur, sans unité et sans titre utile', 'clair')}<figcaption>${non}<b>${txt('Tel que le tableur le donne')}</b></figcaption></figure><figure>${svg('-7 -4 298 246', bon, 'Le même graphique, avec un titre, des axes nommés, deux valeurs écrites et une légende', 'clair')}<figcaption>${oui}<b>${txt('Remis au propre')}</b></figcaption></figure></div><ol class="fgr-l">${s.L.map(([n, d]) => `<li><b>${txt(n)}</b><span>${txt(d)}</span></li>`).join('')}</ol>`;
};

/* precision : un produit n'est jamais plus précis que sa donnée la moins sûre ; les chiffres sans valeur passent en gris. s.L comme reecrire */
O.precision = (b1, s) => {
  const V = D.vent(40).V, X = v => n1(20 + (v - 1100) / 700 * 560);
  b1.innerHTML = `<div class="pre"><p class="pre-n"></p>${curseur('pre-p', 'Ta donnée la moins sûre est connue à', 1, 20, 1, 5, v => v + ' % près')}<div class="pre-a"></div><p class="pre-r" role="status"></p></div><div class="pre-l"></div>`; O.reecrire($('.pre-l', b1), s);
  const va = p => {
    const u = V * p / 100, m = 10 ** Math.floor(Math.log10(u)), u1 = Math.round(u / m) * m, pas = 10 ** Math.floor(Math.log10(u1)), v1 = Math.round(V / pas) * pas, [en, dc] = V.toFixed(3).split('.'), sur = [...en].map((d, i) => 10 ** (en.length - 1 - i) >= pas);
    $('.pre-n', b1).innerHTML = `<span class="cache">${num(V, 3)} N. ${sur.filter(Boolean).length} chiffres ont un sens.</span><span aria-hidden="true">${[...en].map((d, i) => `<span class="${sur[i] ? '' : 'nul'}">${d}</span>${i === 0 ? '\u202f' : ''}`).join('')}<span class="nul">,${dc}</span> N</span>`;
    $('.pre-a', b1).innerHTML = svg('0 0 600 76', `<rect x="${X(V - u)}" y="16" width="${n1(X(V + u) - X(V - u))}" height="26" rx="4" class="z" fill="var(--not-f)" style="stroke:var(--not);stroke-width:1.500"/><path d="M20 42H580" class="m2" stroke="var(--ink)" stroke-width="1.600"/>${[1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800].map(v => `<path d="M${X(v)} 42v7" class="m2" stroke="var(--ink)" stroke-width="1.600"/><text x="${X(v)}" y="66" text-anchor="middle" class="z" font-size="15" fill="var(--mute)">${num(v)}</text>`).join('')}<path d="M${X(V)} 10V42" class="m2" stroke="var(--not)" stroke-width="3"/>`, `Le résultat est entre ${num(V - u)} et ${num(V + u)} newtons`);
    $('.pre-r', b1).innerHTML = txt(`À écrire : <b>${num(v1)} N, à ${num(u1)} N près</b>`); $('#pre-p-o', b1).textContent = p + '\u00a0% près';
  };
  $('#pre-p', b1).oninput = q => va(+q.target.value); va(5);
};

/* roles : qui a fait quoi, en trois scènes. s = { L: [[début de phrase, ce que cela dit, exemple]], non: [phrase, défaut] } */
const RL = [
  () => b('n', 74, 14, 104, 70, 4) + b('#f8fafd', 79, 19, 94, 58, 1, 'class="z"') + tr('translate(86 48) scale(.151)', VERIN.coupe(40, 1)) + b('m', 118, 84, 18, 12, 1) + b('m', 100, 95, 54, 6, 2) + qui('concepteur', 2, 26, 1.330) + b('#8a5a34', 0, 100, 200, 10, 0),
  () => qui('reunion', 40, -4, 1.850),
  () => b('m', 6, 84, 188, 16, 2) + b('#5d6676', 14, 30, 42, 54, 3) + b('m', 56, 42, 14, 32, 2) + `<g transform="translate(70 58)"><rect y="-7" width="86" height="14" rx="1" fill="url(#g-i)"/><path d="${Array.from({ length: 12 }, (_, j) => `M${3 + j * 7}-7l4.500 14`).join('')}" class="m2" stroke="#4c5563" stroke-width="1.200"/></g>` + f('m', 'M156 58l10-6v12z') + b('#5d6676', 164, 44, 22, 40, 2) + f('#e2a13b', 'M104 66l7 6v12H97V72z') + `<path d="M108 66q10-2 8 7t7 5" class="m2" stroke="#8b96a6" stroke-width="2"/>` + `<circle cx="27" cy="44" r="4" fill="#e25745"/><circle cx="41" cy="44" r="4" fill="#4bb07c"/>` + tr('translate(140 -12) scale(.9)', PIC.technicien)
];
O.roles = (b1, s) => { b1.innerHTML = `<ul class="rol">${s.L.map(([d, q, x], i) => `<li>${svg('0 -6 200 118', RL[i]())}<h3>${txt(d)}</h3><p>${txt(q)}</p><blockquote>${txt(x)}</blockquote></li>`).join('')}</ul><p class="rol-n">${non}<b>${txt(s.non[0])}</b><span>${txt(s.non[1])}</span></p>`; };

/* relire : la même page quatre fois ; à chaque passage, une seule chose est éclairée. s = { L: [[titre, ce qu'on regarde]] } */
O.relire = (b1, s) => { b1.innerHTML = `<ol class="rel">${s.L.map(([n, d], i) => `<li class="r${i + 1}">${RAPPORT.page(21, 'mini').replace('class="a4', 'aria-hidden="true" inert class="a4')}<h3>${txt(n)}</h3><p>${txt(d)}</p></li>`).join('')}</ol>`; };

/* ==================== du besoin à la preuve ==================== */
/* fil : sept papiers épinglés, reliés par un fil rouge, pour une fonction au choix. s = { L: [[code, nom du bouton, [[étape, texte, image, page]]]] } */
O.fil = (b1, s) => {
  let on = 0; b1.innerHTML = `<div class="fpr">${bascule(s.L.map(([k, n], i) => [String(i), `${k} : ${n}`]), '0', 'La fonction suivie')}<div class="fpr-t"><svg aria-hidden="true"></svg><ol></ol></div></div>`;
  const T = $('.fpr-t', b1), trace = () => { const r = T.getBoundingClientRect(), P = $$('.fpr-e', T).map(x => { const q = x.getBoundingClientRect(); return [q.left - r.left + q.width / 2, q.top - r.top + q.height / 2]; }); if (!r.width || !P.length) return; const v = $('svg', T); v.setAttribute('viewBox', `0 0 ${Math.round(r.width)} ${Math.round(r.height)}`); let d = `M${n1(P[0][0])} ${n1(P[0][1])}`; for (let i = 1; i < P.length; i++) { const [x0, y0] = P[i - 1], [x1, y1] = P[i], ligne = Math.abs(y1 - y0) < 40; d += ligne ? `Q${n1((x0 + x1) / 2)} ${n1(Math.max(y0, y1) + 13)} ${n1(x1)} ${n1(y1)}` : x1 < x0 - 40 ? (X => `L${X - 8} ${n1(y0 + 5)}Q${X} ${n1(y0 + 6)} ${X} ${n1(y0 + 15)}V${n1(y1 - 34)}Q${X} ${n1(y1 - 26)} ${X - 8} ${n1(y1 - 26)}H${n1(x1 + 9)}Q${n1(x1)} ${n1(y1 - 26)} ${n1(x1)} ${n1(y1 - 17)}V${n1(y1)}`)(Math.round(r.width) - 5) : `L${n1(x1)} ${n1(y1)}`; } v.innerHTML = `<path d="${d}" class="om"/><path d="${d}"/>`; };
  const va = i => { on = i; $$('[data-s]', b1).forEach(x => x.setAttribute('aria-pressed', x.dataset.s === String(i))); $('ol', T).innerHTML = s.L[i][2].map(([n, x, im, p]) => `<li><i class="fpr-e"></i>${img(im)}<div><h3>${txt(n)}</h3><p>${txt(x)}</p>${p ? `<small>${p}</small>` : ''}</div></li>`).join(''); trace(); };
  $('.seg', b1).onclick = q => { const x = q.target.closest('button'); if (x) va(+x.dataset.s); }; const ro = new ResizeObserver(trace); va(0); ro.observe(T); if (document.fonts) document.fonts.ready.then(trace); return () => ro.disconnect();
};

/* matrice : les sept fonctions, sans case vide. s = { L: [[code, nom, niveau, image, preuve, résultat, page]] } */
O.matrice = (b1, s) => { b1.innerHTML = `<table class="mat"><thead><tr>${['Fonction', 'Niveau demandé', 'Preuve', 'Résultat', 'Page'].map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${s.L.map(([k, n, v, i, p, r, g]) => `<tr><th scope="row"><b>${k}</b> ${txt(n)}</th><td data-l="Demandé">${txt(v)}</td><td data-l="Preuve"><span class="mat-p">${pic(i)}${txt(p)}</span></td><td data-l="Résultat"><span class="mat-r">${oui}<b>${txt(r)}</b></span></td><td data-l="Page">${g}</td></tr>`).join('')}</tbody></table>${INV}`; };

/* froid : l'échelle des températures, ce qui est essayé et ce qui ne l'est pas ; puis la phrase à écrire. s = { L: comme reecrire } */
O.froid = (b1, s) => {
  const tel = b1.clientWidth < 520, W = tel ? 340 : 600, x0 = tel ? 22 : 36, x1 = W - (tel ? 18 : 30), X = v => n1(x0 + (v + 20) / 70 * (x1 - x0)), q = tel ? 13 : 15, Tx = (x, y, s1, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" class="z" font-size="${o.f || q}" font-weight="${o.g || 600}" fill="${o.m || 'var(--ink)'}">${s1}</text>`;
  const Y = 92, H = 24;
  b1.innerHTML = `<div class="fro">${svg(`0 0 ${W} 184`, `<defs><pattern id="fr-h" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" class="z" fill="var(--no-f)"/><path d="M0 0V9" class="m2" stroke="var(--no)" stroke-width="2" opacity=".55"/></pattern></defs>
    <path d="M${X(-20)} 34V24H${X(50)}V34" class="m2" stroke="var(--ink)" stroke-width="1.800"/>${Tx(n1((+X(-20) + +X(50)) / 2), 16, 'Demandé : de −20 à +50 °C')}
    <rect x="${X(-20)}" y="${Y - H / 2}" width="${n1(X(50) - X(-20))}" height="${H}" rx="${H / 2}" class="z" fill="url(#fr-h)" style="stroke:var(--no);stroke-width:1.500"/>
    <path d="M${X(20)} ${Y - 28}V${Y + 28}" class="m2" stroke="var(--val)" stroke-width="7"/><circle cx="${X(20)}" cy="${Y}" r="15" fill="var(--val)" style="stroke:var(--bg);stroke-width:3"/><path d="M${+X(20) - 6} ${Y}l4.500 4.500 8-9" class="m2" stroke="#fff" stroke-width="3"/>${Tx(X(20), Y - 36, tel ? 'Tous les essais, à 20 °C' : 'Tous les essais ont été faits à 20 °C', { m: 'var(--val-t)', g: 700 })}
    ${[-20, -10, 0, 10, 20, 30, 40, 50].filter(v => !tel || v % 20 === 0).map(v => Tx(X(v), Y + 48, (v < 0 ? '−' : '') + Math.abs(v), { g: 400, m: 'var(--mute)' })).join('')}
    <path d="M${X(-20)} ${Y + 62}v7H${X(-10)}v-7" class="m2" stroke="var(--no)" stroke-width="1.800"/>${Tx(X(-20), Y + 88, tel ? 'L’hiver suivant : 46 arrêts sous −10 °C' : 'L’hiver suivant : 46 vérins sur 1 200 s’arrêtent sous −10 °C', { a: 'start', m: 'var(--no)', g: 700 })}`, 'Une échelle de −20 à 50 degrés : un seul point essayé, à 20 degrés, et tout le reste hachuré')}</div><div class="fro-l"></div>`;
  O.reecrire($('.fro-l', b1), s);
};
}
