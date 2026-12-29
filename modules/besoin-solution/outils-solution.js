/* outils-solution.js — les schémas des chapitres 7 à 11 : des idées à l'avant-projet. Même contrat que dans outils.js : OUTILS.nom(boite, s) remplit la boîte et peut renvoyer une fonction d'arrêt.
   Les données de l'étude sont dans exemple.js, les calculs dans portail.js, les dessins de pièces dans pieces.js. */
{
const { el, $, $$, txt, num, oui, non, reste, im, img, curseur, bascule, presse, foyer, code, vers, INV, calme, n1, fle, mot, graphe } = K, O = OUTILS, X = EXEMPLE, D = PORTAIL.D, nb = '\u00a0', V20 = D.vis(20);
const { f, z, t, l, c, e, b: re, tr } = DESSIN, { S, $f, texte, toile } = DES, { mat } = VERIN, TC = X.vote;
const li = (a, m, r) => `<li><span>${a}</span><i>${m}</i><b>${r}</b></li>`;

/* ---------- chapitre 7 ---------- */

/* remue-méninges : les mêmes papiers, d'abord en vrac, ensuite triés ; ils se déplacent d'un rangement à l'autre. s = { L: [[idée, groupe, raison, image]], G: [noms des groupes] } */
O.idees = (b, s) => {
  let v = 'vrac'; const R = [-3, 2, -1.5, 3, -2, 1.5, 2.5, -2.5, 1, -1, 2], papier = (x, i) => `<li data-k="${i}" style="--r:${v === 'vrac' ? R[i % R.length] : 0}deg">${im(x[3])}<b>${txt(x[0])}</b>${v === 'vrac' ? '' : `<span>${txt(x[2])}</span>`}</li>`;
  const d = () => { b.innerHTML = bascule([['vrac', '1. On produit'], ['tri', '2. On juge']], v, 'Temps du remue-méninges') + (v === 'vrac' ? `<ul class="idees">${s.L.map(papier).join('')}</ul><p class="note">${txt(`${s.L.length} idées en vrac. Personne ne dit encore si elles sont bonnes. Les plus folles restent dans la liste.`)}</p>` : `<div class="tas">${s.G.map((g, k) => `<section><h3>${txt(g)}</h3><ul class="idees tri">${s.L.map((x, i) => (x[1] === k ? papier(x, i) : '')).join('')}</ul></section>`).join('')}</div>`); }; d();
  const places = () => Object.fromEntries($$('[data-k]', b).map(u => { const r = u.getBoundingClientRect(); return [u.dataset.k, [r.left, r.top]]; }));
  b.onclick = ev => { const u = ev.target.closest('[data-s]'); if (!u || u.dataset.s === v) return; const A = places(); v = u.dataset.s; d(); foyer(b, `[data-s="${v}"]`); if (calme()) return; const Z = places(); $$('[data-k]', b).forEach((p, i) => { const k = p.dataset.k; p.animate([{ transform: `translate(${A[k][0] - Z[k][0]}px,${A[k][1] - Z[k][1]}px)` }, { transform: 'none' }], { duration: 650, delay: i * 25, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'backwards' }); }); };
};

/* tableau morphologique : une réponse par ligne ; un trait relie les choix, et le calcul dit ce que donne l'ensemble */
O.morpho = b => {
  const L = [
    ['Réduire la vitesse', [['epicyclo', 'Train épicycloïdal'], ['roueVis', 'Roue et vis sans fin'], ['paralleles', 'Engrenages droits']]],
    ['Pousser la tige', [['visTr', 'Vis trapézoïdale'], ['visBilles', 'Vis à billes'], ['cremaillere', 'Crémaillère']]],
    ['Bloquer sans courant', [['rien', 'Rien de plus'], ['frein', 'Frein'], ['serrure', 'Serrure électrique']]],
    ['Ouvrir à la main', [['axeCle', 'Axe à clé'], ['crabots', 'Débrayage'], ['batterie', 'Batterie seule']]]
  ], ch = [0, 0, 0, 0], total = L.reduce((a, x) => a * x[1].length, 1), idees = L.reduce((a, x) => a + x[1].length, 0);
  const eR = { epicyclo: D.etaR, roueVis: .45, paralleles: .97 ** 3 }, eT = { visTr: V20.eta, visBilles: .9, cremaillere: .95 };
  const juge = ([r, p, q, m]) => { const W = V20.Pu / eR[r] / eT[p], bloque = p === 'visTr' || r === 'roueVis', P = [];
    if (!bloque && q === 'rien') P.push('FC1 : moteur arrêté, rien ne retient le vantail contre le vent.');
    if (bloque && q !== 'rien') P.push(`FC5 : ${p === 'visTr' ? 'la vis' : 'le réducteur'} bloque déjà. ${q === 'frein' ? 'Le frein' : 'La serrure'} coûte sans rien apporter ici.`);
    if (p === 'cremaillere') P.push('FC2 : les dents restent sous la pluie. Il faut un capot sur toute la longueur.');
    if (m === 'crabots' && p === 'visTr') P.push('FP2 : débrayer le moteur ne suffit pas. La vis bloque encore le vantail, toute seule.');
    if (m === 'batterie') P.push('FP2 : elle ouvre quelques fois, puis le portail reste fermé. La clé reste obligatoire.');
    if (r === 'roueVis') P.push(p === 'visTr' ? `FC5 : deux mécanismes qui frottent à la suite. Il faut un moteur de ${num(W)} W.` : 'FP1 : le moteur part sur le côté, et ne tient plus dans le tube.');
    if (r === 'paralleles') P.push('FP1 : trois étages décalés, le tube grossit.'); return [W, P]; };
  b.innerHTML = `<div class="morpho trois"><svg aria-hidden="true"><path/></svg>${L.map((x, i) => `<div role="group" aria-label="${x[0]}"><b>${x[0]}</b>${x[1].map((o, j) => `<button data-i="${i}" data-j="${j}">${pic3(o[0])}<span>${o[1]}</span></button>`).join('')}</div>`).join('')}</div><p class="note">${txt(`${L.map(x => x[1].length).join(' × ')} = <b>${total} combinaisons</b> avec seulement ${idees} idées.`)}</p><div class="dessous cartel" role="status"></div>`;
  const trait = () => { const m = $('.morpho', b), o = m.getBoundingClientRect(), P = ch.map((v, i) => { const r = $(`[data-i="${i}"][data-j="${v}"]`, b).getBoundingClientRect(); return [r.left - o.left + r.width / 2, r.top - o.top, r.bottom - o.top]; }); $('svg path', m).setAttribute('d', P.slice(1).map((q, i) => `M${P[i][0]} ${P[i][2]}C${P[i][0]} ${(P[i][2] + q[1]) / 2 + 8} ${q[0]} ${(P[i][2] + q[1]) / 2 - 8} ${q[0]} ${q[1]}`).join('')); };
  const d = () => { const N = ch.map((v, i) => L[i][1][v][0]), [W, P] = juge(N); $$('[data-j]', b).forEach(u => u.setAttribute('aria-pressed', ch[u.dataset.i] === +u.dataset.j));
    $('.dessous', b).innerHTML = `<p class="pw"><span>Moteur nécessaire</span><b>${num(W)}${nb}W</b></p>${P.length ? `<ul>${P.map(x => `<li>${txt(x.replace(/^(F[PC]\d) :/, (m, k) => code(k)))}</li>`).join('')}</ul>` : `<p>${oui}${txt('Aucune fonction n’est mise en difficulté : cette combinaison mérite une esquisse.')}</p>`}`; trait(); }; d();
  b.onclick = ev => { const u = ev.target.closest('[data-j]'); if (u) { ch[u.dataset.i] = +u.dataset.j; d(); } }; const ro = new ResizeObserver(trait); ro.observe($('.morpho', b)); return () => ro.disconnect();
};

/* TRIZ : la contradiction entre le rendement d'une vis et son pouvoir de blocage, selon son avance par tour */
O.contradiction = b => {
  const d2 = 18, ph = Math.atan(D.mu / Math.cos(15 * Math.PI / 180)), al = p => Math.atan(p / (Math.PI * d2)), eta = p => Math.tan(al(p)) / Math.tan(al(p) + ph) * 100, lim = Math.PI * d2 * Math.tan(ph); let p = 4; const d0 = el('<div></div>');
  b.append(d0, el(`<div>${curseur('tz', 'Avance de la tige à chaque tour', 2, 16, 1, p, v => v + nb + 'mm')}<dl class="deuxval trois" role="status"><div><dt>Tient sans courant</dt><dd id="tz-a"></dd></div><div><dt>Rendement</dt><dd id="tz-b"></dd></div><div><dt>Moteur</dt><dd id="tz-c"></dd></div></dl><p class="note">${txt('Diamètre moyen 18 mm, frottement 0,10, effort de 1 500 N à 18 mm/s, réducteur à 94 %. Au-delà de 5 mm, une telle vis se fait avec plusieurs filets.')}</p><h3 class="sst">La sortie : une pièce par fonction</h3><ul class="ajouts"><li><b>Pousser</b><i aria-hidden="true"></i><span>${pic3('visBilles')}Vis à billes, 90${nb}%</span></li><li><b>Bloquer</b><i aria-hidden="true"></i><span>${pic3('frein')}Frein</span></li></ul><p>${txt(`Le moteur tombe à <b>${num(V20.Pu / .9 / D.etaR)} W</b>, et le vantail reste bloqué. La contradiction a disparu, mais il faut une pièce de plus.`)}</p></div>`));
  const T = graphe(d0, `Rendement d’une vis selon son avance par tour. Il monte de 25 % à 71 %. Jusqu’à ${num(lim, 1)} mm la vis bloque toute seule, et son rendement reste sous 50 %.`, { x: [0, 16, [0, 4, 8, 12, 16], 'Avance par tour (mm)'], y: [0, 80, [0, 20, 40, 60, 80], 'Rendement de la vis (%)'], d: 14,
    trace: k => { const xl = k.X(lim); return [k.S('rect', { x: k.x0, y: k.y0, width: xl - k.x0, height: k.y1 - k.y0, class: 'g-z' }), k.mot((k.x0 + xl) / 2, k.y0 + (k.tel ? 22 : 18), 'Elle bloque', { a: 'middle', c: 'be', w: xl - k.x0 - 8 }), k.mot((k.x1 + xl) / 2, k.y1 - 20, 'Le vent la fait tourner', { a: 'middle', c: 'no', w: k.x1 - xl - 10 }), k.S('path', { d: `M${xl} ${k.y0}V${k.y1}`, class: 'g-r' }), k.ligne(Array.from({ length: 33 }, (_, i) => [Math.max(.05, i / 2), eta(Math.max(.05, i / 2))]), 'g-1'), k.S('circle', { cx: k.X(p), cy: k.Y(eta(p)), r: 7, class: 'g-p' }), k.mot(k.X(p) + (p > 13 ? -4 : p < 7 ? -11 : 12), k.Y(eta(p)) + (p > 13 ? -18 : p < 7 ? -12 : 14), num(eta(p)) + ' %', { a: p > 13 || p < 7 ? 'end' : 'start', g: 700, f: k.tel ? 16 : 18, c: 'fp' })]; } });
  const d = () => { $('#tz-o', b).textContent = p + nb + 'mm'; $('#tz-a', b).innerHTML = p < lim ? oui + 'Oui' : non + 'Non'; $('#tz-b', b).textContent = num(eta(p)) + nb + '%'; $('#tz-c', b).textContent = num(V20.Pu / eta(p) * 100 / D.etaR) + nb + 'W'; };
  d(); b.oninput = ev => { p = +ev.target.value; d(); T.refait(); }; return () => T.stop();
};

/* le vérin en coupe, avec des repères numérotés au-dessus et au-dessous. rep = [[numéro, pièce]] ; renvoie { montre(pièces), stop } */
const coupeRep = (b, rep, s = 100) => {
  let L = []; const poser = q => { $$('[data-pc]', q).forEach(u => u.classList.toggle('pale', !!L.length && !L.includes(u.dataset.pc))); $$('[data-r]', q).forEach(u => u.classList.toggle('pale', !!L.length && !L.includes(u.dataset.r))); };
  const T = toile(b, 'Vérin en coupe : attache, moteur, réducteur, palier, vis, écrou, tube, bague, tige, chape et axe.', W => {
    const xg = 26, ech = W / (478 + s + xg + 24), h = rep.length ? 34 : 4, r = W < 520 ? 12 : 13.5, yc = h + 46 * ech + (rep.length ? 6 : 0), g = S('g', { transform: `translate(${$f(xg * ech)} ${$f(yc)}) scale(${ech})`, class: 'pic' }), P = VERIN.pt(s), k = [g], bas = yc + 64 * ech + (rep.length ? 12 : 0); g.innerHTML = VERIN.coupe(s);
    const A = rep.map(([n, p]) => [n, p, (P[p][0] + xg) * ech, P[p][1] * ech]).sort((u, w) => u[2] - w[2]);
    [0, 1].forEach(q => { let x0 = -99; const R = A.filter((_, i) => i % 2 === q), X2 = R.map(u => (x0 = Math.max(u[2], x0 + r * 2 + 5, r + 2))); for (let i = X2.length - 1, m = W - r - 2; i >= 0; i--) { X2[i] = Math.min(X2[i], m); m = X2[i] - r * 2 - 5; }
      R.forEach(([n, p, x, y], i) => { const yb = q ? r + 2 : bas + r, Y = yc + (q ? -y : y); k.push(S('g', { 'data-r': p, class: 'fo' }, S('path', { d: `M${$f(x)} ${$f(Y)}L${$f(X2[i])} ${$f(yb)}`, class: 'l lien', 'stroke-width': 1.6 }), S('circle', { cx: $f(x), cy: $f(Y), r: 3.4, class: 'pt' }), S('circle', { cx: $f(X2[i]), cy: $f(yb), r, class: 'bulle' }), texte(X2[i], yb, 30, String(n), { f: r > 13 ? 15 : 14, g: 700 }))); }); });
    return { h: rep.length ? bas + 2 * r + 4 : bas + 4, k };
  }, poser);
  return { montre: q => { L = q; const u = b.querySelector(':scope>svg'); if (u) poser(u); }, stop: T.stop };
};

/* une liste et le vérin en coupe : les pièces concernées restent, les autres s'effacent. s = { L: [[titre, texte, pièces]], on: ligne ouverte } */
O.pieces = (b, s) => {
  let i = s.on ?? -1; b.innerHTML = `<div class="cpv"></div><ol class="lpc">${s.L.map((x, n) => `<li><button data-i="${n}" aria-pressed="false"><span><b>${txt(x[0])}</b><small>${txt(x[1])}</small></span></button></li>`).join('')}</ol>`;
  const T = coupeRep($('.cpv', b), []), d = () => { $$('button[data-i]', b).forEach((q, k) => q.setAttribute('aria-pressed', k === i)); T.montre(i < 0 ? [] : s.L[i][2]); }; d();
  b.onclick = ev => { const u = ev.target.closest('[data-i]'); if (u) { i = i === +u.dataset.i ? -1 : +u.dataset.i; d(); } }; return () => T.stop();
};

/* ---------- chapitre 8 ---------- */

/* combien de temps dure une protection. s = { L: [[nom, ce qu'elle couvre, exemple, image, début ferme, fin possible, texte de durée]], note } */
O.durees = (b, s) => { b.innerHTML = `<ul class="durees">${s.L.map(x => `<li>${img(x[3])}<div><h3>${x[0]}</h3><p>${txt(x[1])}</p><p class="ex">${txt(x[2])}</p><div class="dur"><i style="width:${x[4] * 4}%"></i>${x[5] ? `<i class="plus-loin${x[5] > 25 ? ' inf' : ''}" style="width:${(Math.min(25, x[5]) - x[4]) * 4}%"></i>` : ''}</div><b>${txt(x[6])}</b></div></li>`).join('')}</ul><p class="note">${txt(s.note)}</p>`; };

/* le vérin d'un vrai brevet, redessiné en schéma, et la durée d'un brevet : 20 ans après le dépôt */
O.brevet = b => {
  const an = new Date().getFullYear(), A0 = 1990, F = an + 20; let v = 2003; const p = x => (x - A0) / (F - A0) * 100;
  const mots = [[52, 'Motoréducteur', 62, 74], [152, 'Dents', 138, 66], [250, 'Vis et écrou', 212, 58], [332, 'Tige', 330, 56]];
  const des = re('x', 6, 20, 262, 64, 8) + re('var(--cav)', 12, 26, 250, 52, 4, 'class="z"') + re('n', 18, 32, 58, 40, 5) + mot(47, 57, 'M', { f: 17, g: 700 }).replace('class="mo "', 'class="z" fill="#fff"') + re('m', 76, 34, 34, 36, 2) + t('M84 34V70M92 34V70M100 34V70', 'opacity=".5"') + re('m', 110, 47, 10, 10, 0) + f('j', 'M118 38h10v6h8v6h-8v5h8v6h-8v6h-10z') + f('j', 'M154 38h-8v6h-8v6h8v5h-8v6h8v6h8z') + re('i', 152, 46, 116, 12, 1) + t(Array.from({ length: 17 }, (_, i) => `M${158 + i * 6.4} 46l3 12`).join(''), 'stroke-width="1.2" opacity=".7"') + f('o', 'M196 34h28v36h-28z') + re('i', 224, 38, 118, 28, 2) + re('m', 262, 30, 8, 44, 1) + c('m', 348, 52, 11) + c('var(--cav)', 348, 52, 4.500) + tr('translate(142 -4)', re('j', -4, 14, 8, 24, 1), c('j', 0, 9, 9), c('var(--cav)', 0, 9, 3.4));
  b.innerHTML = `<figure class="vieux"><svg class="pic" viewBox="0 -6 366 138" role="img" aria-label="Schéma simplifié du vérin du brevet : un motoréducteur, un accouplement à dents qu’une clé peut séparer, une vis, un écrou et une tige.">${mat(des)}${mots.map(m => `<path class="t l" d="M${m[2]} ${m[3]}L${m[0]} 106" stroke-width="1.4"/>${mot(m[0], 122, m[1], { f: 14.5 })}`).join('')}${mot(178, 6, 'Clé', { f: 14.5, a: 'start' })}<path class="t l" d="M174 2H156" stroke-width="1.4"/></svg><figcaption>${txt('Schéma simplifié, d’après le texte et les revendications du brevet EP 1 503 019.')}</figcaption></figure><div class="frise" aria-hidden="true"><i class="prot"></i><u class="auj" style="left:${p(an)}%"><span>${an}</span></u><div>${[1990, 2000, 2010, 2020, 2030, 2040].filter(x => x <= F).map(x => `<small style="left:${p(x)}%">${x}</small>`).join('')}</div></div>${curseur('br', 'Année de dépôt', A0, an, 1, v, x => x)}<p class="verdict" role="status"></p>`;
  const d = () => { const g = v + 20, q = $('.verdict', b), i = $('.prot', b); i.style.left = p(v) + '%'; i.style.width = 20 / (F - A0) * 100 + '%'; i.textContent = `${v}–${g}`; i.classList.toggle('libre', g < an); $('#br-o', b).textContent = v; q.innerHTML = g < an ? oui + txt(`<b>Fini depuis ${g}</b> au plus tard. Tout le monde peut reprendre l’idée${v === 2003 ? '. C’est le cas de ce brevet, déposé le 29 juillet 2003' : ''}.`) : non + txt(`<b>Peut-être protégé jusqu’en ${g}.</b> On lit les revendications, et on vérifie si le brevet est encore en vigueur en France.`); }; d();
  b.oninput = ev => { v = +ev.target.value; d(); };
};

/* lire une revendication : chaque élément du texte, en face de notre produit. s = { L: [[élément, notre vérin, présent ou non]], pied } */
O.revendication = (b, s) => { b.innerHTML = `<table class="revd"><thead><tr><th scope="col">Ce que dit la revendication</th><th scope="col">Notre vérin</th></tr></thead><tbody>${s.L.map(x => `<tr class="${x[2] ? 'a' : 'n'}"><th scope="row">${txt(x[0])}</th><td>${x[2] ? oui : non}<span>${txt(x[1])}</span></td></tr>`).join('')}</tbody></table><p class="phrase">${txt(s.pied)}</p>`; };

/* normes, avec leur état, rangées par groupe. s = { court: 1 : sans les autres normes utiles } */
O.normes = (b, s) => { b.innerHTML = [[1, 'Citées par le référentiel'], [2, 'Pour un moteur de portail'], ...(s.court ? [] : [[0, 'Utiles en plus']])].map(([g, t]) => `<h3 class="grn">${t}</h3><ul class="normes">${NORMES.filter(n => n[5] === g).map(n => `<li class="${n[1]}"><b>${n[0]}</b><span class="etat">${n[1] === 'vig' ? oui : n[1] === 'ann' ? non : reste}${n[2]}</span><p>${txt(n[3])}</p><p class="cite">${txt(n[4])}</p></li>`).join('')}</ul>`).join('') + `<p class="note">${txt('États relevés entre le 23 et le 29 décembre 2026 sur la boutique AFNOR et le site de l’ISO. Refais la vérification le jour où tu écris ton rapport.')}</p>`; };

/* ---------- chapitre 9 ---------- */

/* valeur = service ÷ coût, sur quatre changements. s = { L: [[changement, image, service, coût, valeur (1 ou -1)]] } ; service et coût : [texte, sens] */
O.rapport = (b, s) => { const g = n => `<svg class="sens" viewBox="0 0 24 24" aria-hidden="true"><path d="${n > 0 ? 'M12 20V4M5 11l7-7 7 7' : n < 0 ? 'M12 4v16M5 13l7 7 7-7' : 'M4 9h16M4 15h16'}"/></svg>`; b.innerHTML = `<ul class="rapport">${s.L.map(x => `<li>${img(x[1])}<h3>${txt(x[0])}</h3><dl><div><dt>Service</dt><dd>${g(x[2][1])}${txt(x[2][0])}</dd></div><div><dt>Coût</dt><dd>${g(x[3][1])}${txt(x[3][0])}</dd></div><div class="${x[4] > 0 ? 'haut-v' : 'bas-v'}"><dt>Valeur</dt><dd>${g(x[4])}${x[4] > 0 ? 'Elle augmente' : 'Elle baisse'}</dd></div></dl></li>`).join('')}</ul>`; };

/* le coût de chaque pièce réparti sur les fonctions qu'elle sert */
const FN = ['FP1', 'FP2', 'FC1', 'FC2', 'FC4'], coutF = () => { const C = Object.fromEntries(FN.map(k => [k, 0])); X.nomenclature.forEach(x => { for (const k in x[6]) C[k] += x[5] * x[6][k] / 100; }); return C; }, tot = C => Object.values(C).reduce((a, x) => a + x, 0), eu = x => num(x, Math.abs(x - Math.round(x)) < .005 ? 0 : 2);
O.ventile = b => {
  const C = coutF(), T = tot(C); b.innerHTML = `<table class="vent"><caption class="cache">Coût de chaque pièce, réparti par fonction, en euros</caption><thead><tr><th scope="col">Pièce</th>${FN.map(k => `<th scope="col">${code(k)}</th>`).join('')}<th scope="col">Coût</th></tr></thead><tbody>${X.nomenclature.map(x => `<tr><th scope="row">${txt(x[1].replace(/^Platine réglable et attache$/, 'Platine et attache').replace('Moteur 24 V et son capteur', 'Moteur et capteur').replace('Réducteur épicycloïdal', 'Réducteur').replace('Roulement et butée à billes', 'Roulement et butée').replace('Corps : carter, tube et nez', 'Corps'))}</th>${FN.map(k => `<td class="${x[6][k] ? 'on' : ''}">${x[6][k] ? eu(x[5] * x[6][k] / 100) : '<span class="cache">0</span>'}</td>`).join('')}<td class="tt">${x[5]}</td></tr>`).join('')}</tbody><tfoot><tr><th scope="row">Total en euros</th>${FN.map(k => `<td>${eu(C[k])}</td>`).join('')}<td class="tt">${num(T)}</td></tr><tr><th scope="row">Part du coût en %</th>${FN.map(k => `<td>${num(C[k] / T * 100)}</td>`).join('')}<td></td></tr></tfoot></table>${INV}`;
};

/* analyse de la valeur : part du coût contre part de l'importance, et quatre idées d'économie à essayer */
O.valeur = b => {
  const [P, Tp] = X.poids, ici = new Set(), I = [
    ['Un tube en profilé extrudé', { FP1: -1.125, FC2: -1.125 }, 'Même solidité, même étanchéité. La filière coûte 1 500 €, soit 0,75 € par pièce sur 2 000 pièces, et chaque tube coûte 3 € de moins. <b>La valeur augmente.</b>'],
    ['Un réducteur à un seul étage', { FP1: -4 }, `Le moteur doit alors donner ${num(V20.C / 8 / .97, 2)} N·m au lieu de ${num(V20.C / (D.nm / V20.n) / D.etaR, 2)} N·m. Il va chauffer davantage. <b>À vérifier avec le fabricant avant d’adopter.</b>`],
    ['Une vis Tr 16 × 4', { FP1: -1.2, FC1: -.8 }, `Trop fine : elle tient ${num(D.vis(16).s, 1)} fois l’effort du vent, au lieu des 6 fois demandées. FC1 n’est plus tenue. <b>La valeur baisse.</b>`],
    ['Un moteur plus petit, ouverture en 23 s', { FP1: -4 }, 'On gagne 4 €, mais le client paie 3 × 1,50 = 4,50 € de moins. <b>La valeur baisse.</b>']];
  const base = coutF(), t0 = tot(base), NO = { FP1: 'Déplacer le vantail', FP2: 'Ouvrir à la main', FC1: 'Rester fermé au vent', FC2: 'Résister à la pluie', FC4: 'Se fixer au pilier' }; let dernier = null;
  b.innerHTML = `<div class="val">${FN.map(k => `<div class="vl"><div><p>${code(k)} ${NO[k]}</p><div><span>Importance</span><i><s data-v="${k}"></s></i><b></b></div><div><span>Coût</span><i><s data-c="${k}" class="amb"></s></i><b></b></div></div></div>`).join('')}</div><div class="chiffres"></div><fieldset class="econ"><legend>Quatre idées pour dépenser moins</legend>${I.map((x, n) => `<label><input type="checkbox" data-n="${n}"><span>${txt(x[0])}</span><b>−${num(-tot(x[1]), 2)}${nb}€</b></label>`).join('')}</fieldset><div class="dessous" role="status"></div>${INV}`;
  const d = () => {
    const C = { ...base }; ici.forEach(n => { for (const k in I[n][1]) C[k] += I[n][1][k]; }); const T = tot(C), pose = (u, v) => { u.style.width = v / .7 + '%'; u.parentNode.nextElementSibling.textContent = num(v) + nb + '%'; };
    FN.forEach(k => { pose($(`[data-v="${k}"]`, b), P[k] / Tp * 100); pose($(`[data-c="${k}"]`, b), C[k] / T * 100); });
    $('.chiffres', b).innerHTML = txt(`<b>${num(T, 2)} €</b><span>${ici.size ? `au lieu de ${num(t0, 2)} €` : 'FP1 pèse 36 % et prend 69 % du coût : c’est là qu’il faut chercher.'}</span>`);
    $('.dessous', b).innerHTML = `<p>${txt(dernier === null ? 'Coche une idée : les barres se recalculent, et le texte dit ce qu’on gagne et ce qu’on perd.' : `<b>${I[dernier][0]}.</b> ${I[dernier][2]}`)}</p>`;
  }; d();
  b.onchange = ev => { const n = +ev.target.dataset.n; ev.target.checked ? ici.add(n) : ici.delete(n); dernier = ev.target.checked ? n : ici.size ? [...ici].pop() : null; d(); };
};

/* deux façons de fabriquer le même corps : à partir de combien de pièces l'outillage se rembourse */
O.corps = b => {
  const [A, Z] = X.corps, C = (x, q) => x[1] + x[2] * q, seuil = Z[1] / (A[2] - Z[2]); let q = 2000; const d0 = el('<div></div>');
  b.append(el(`<div class="deuxp">${[['tubeUsine', A, 'Un tube du commerce, coupé et percé. On commence demain.'], ['tubeProfil', Z, 'Une filière à payer d’abord. Ensuite, chaque pièce sort presque finie.']].map(([p, x, s]) => `<figure>${pic3(p)}<figcaption><b>${x[0]}</b>${txt(`${x[1] ? num(x[1]) + ' € au départ, puis ' : ''}${x[2]} € par pièce`)}<span>${txt(s)}</span></figcaption></figure>`).join('')}</div>`), d0, el(`<div>${curseur('co', 'Quantité à fabriquer', 0, 2000, 50, q, v => num(v))}<p class="verdict" role="status"></p>${INV}</div>`));
  const T = graphe(d0, 'Coût total du corps selon la quantité. Tube usiné : 12 € par pièce. Profilé extrudé : 1 500 € puis 9 € par pièce. Les deux droites se croisent à 500 pièces.', { x: [0, 2000, [0, 500, 1000, 1500, 2000], 'Pièces fabriquées'], y: [0, 25000, [0, 5000, 10000, 15000, 20000, 25000], 'Coût total (€)'], d: 16,
    trace: k => [k.ligne([[0, 0], [2000, C(A, 2000)]], 'g-2'), k.ligne([[0, Z[1]], [2000, C(Z, 2000)]], 'g-1'), k.mot(k.X(1500) - 8, k.Y(C(A, 1500)) - 14, A[0], { a: 'end', c: 'so' }), k.mot(k.X(1500) + 4, k.Y(C(Z, 1500)) + 34, Z[0], { a: 'middle', c: 'fp' }), k.S('path', { d: `M${k.X(seuil)} ${k.Y(C(A, seuil))}V${k.y1}`, class: 'g-r' }), k.S('circle', { cx: k.X(seuil), cy: k.Y(C(A, seuil)), r: 5, class: 'g-p0' }), k.S('path', { d: `M${k.X(q)} ${k.y0}V${k.y1}`, class: 'g-q' }), k.S('circle', { cx: k.X(q), cy: k.Y(C(A, q)), r: 6, class: 'g-p2' }), k.S('circle', { cx: k.X(q), cy: k.Y(C(Z, q)), r: 6, class: 'g-p' })] });
  const d = () => { $('#co-o', b).textContent = num(q); const a = C(A, q), x = C(Z, q), h = Math.abs(a - x); $('.verdict', b).innerHTML = txt(`Pour ${num(q)} pièces : ${num(a)} € en tube usiné, ${num(x)} € en profilé. ${q === seuil ? '<b>C’est le point d’égalité.</b> 1 500 ÷ (12 − 9) = 500 pièces.' : q < seuil ? `<b>Le tube usiné coûte ${num(h)} € de moins.</b> La filière n’est pas remboursée.` : `<b>Le profilé fait gagner ${num(h)} €</b>, soit ${num(h / q, 2)} € par pièce.`}`); };
  d(); b.oninput = ev => { q = +ev.target.value; d(); T.refait(); }; return () => T.stop();
};

/* ---------- chapitre 10 ---------- */

/* trois principes vus de dessus, sur le même curseur : vérin, bras articulé, moteur enterré */
O.archi = b => {
  let a = 35; const L = [['Vérin', 'Long et discret, contre le vantail. Il s’accroche tout près du gond : il lui faut un pilier étroit.'], ['Bras articulé', 'Un boîtier sur le pilier, et deux bras. Il accepte un pilier large, mais il se voit et prend de la place dans la cour.'], ['Moteur enterré', 'Un caisson dans le sol, sous le gond. Presque invisible, mais il faut creuser et évacuer l’eau.']];
  const rad = Math.PI / 180, bras = u => { const P = [-190, 260], q = u * rad, Q = [760 * Math.cos(q) - 60 * Math.sin(q), 760 * Math.sin(q) + 60 * Math.cos(q)], L1 = 520, L2 = 560, d = Math.hypot(Q[0] - P[0], Q[1] - P[1]), h = Math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)), g = Math.atan2(Q[1] - P[1], Q[0] - P[0]) + h, E = [P[0] + L1 * Math.cos(g), P[1] + L1 * Math.sin(g)];
    const barre = (A, B) => { const an = Math.atan2(B[1] - A[1], B[0] - A[0]) / rad; return `<g transform="translate(${n1(A[0])} ${n1(A[1])}) rotate(${n1(an)})">${re('m', 0, -26, n1(Math.hypot(B[0] - A[0], B[1] - A[1])), 52, 26)}</g>`; };
    return `<g transform="rotate(${n1(u)})"><g class="gros">${re('m', 690, 20, 140, 60, 6)}</g></g><g class="gros">${barre(P, E)}${barre(Q, E)}${re('j', P[0] - 120, P[1] - 100, 240, 330, 40)}${[P, E, Q].map(q => c('n', n1(q[0]), n1(q[1]), 20)).join('')}</g>`; };
  const sous = u => `<g class="gros"><rect x="-150" y="-150" width="470" height="300" rx="30" fill="none" style="stroke:var(--mute)" stroke-dasharray="8 6"/></g><g transform="rotate(${n1(u)})"><g class="gros">${re('j', -60, -52, 460, 104, 40)}</g></g><g class="gros">${c('m', 0, 0, 40)}${c('n', 0, 0, 15)}</g>`;
  const plan = [u => VERIN.plan(u, { fantome: 90 }), u => VERIN.plan(u, { nu: 1, fantome: 90 }) + bras(u), u => VERIN.plan(u, { nu: 1, fantome: 90 }) + sous(u)];
  b.innerHTML = `<div class="archi">${L.map((x, i) => `<figure><svg class="pic" viewBox="-560 -210 2640 2330" role="img" aria-label="${x[0]}, portail vu de dessus"><g data-p="${i}"></g></svg><figcaption><b>${x[0]}</b>${txt(x[1])}</figcaption></figure>`).join('')}</div>${curseur('ar', 'Ouverture du vantail', 0, 90, 1, a, v => v + '°')}`;
  const d = () => { $$('[data-p]', b).forEach((g, i) => { g.innerHTML = plan[i](a); }); $('#ar-o', b).textContent = a + '°'; }; d(); b.oninput = ev => { a = +ev.target.value; d(); };
};

/* éliminer avant de noter. s = { L: [[solution, image, exigence du cahier des charges, gardée ou non, suite du verdict]] } */
O.filtre = (b, s) => { b.innerHTML = `<ul class="filtre">${s.L.map(x => `<li class="${x[3] ? 'garde' : 'sort'}">${img(x[1])}<div><h3>${txt(x[0])}</h3><p>${txt(x[2])}</p><p class="vd">${x[3] ? oui + 'Gardée' : non + 'Éliminée'}${txt(x[4] || '')}</p></div></li>`).join('')}</ul>${INV}`; };

/* matrice de choix : poids réglables, notes expliquées */
O.matrice = b => {
  const P = X.poids[0], w = { ...P }, L = X.solutions, G = { ...P, FC4: 10 }; let ex = [0, 'FP1'];
  b.innerHTML = `${bascule([['groupe', 'Pilier étroit'], ['large', 'Pilier large']], 'groupe', 'Besoin étudié')}<div class="mat"></div><p class="dessous" role="status"></p><details class="regl"><summary>Régler chaque poids</summary><div class="petits">${TC.map(k => curseur('w-' + k, 'Poids de ' + code(k), 0, 10, 1, w[k], v => v)).join('')}</div></details>${INV}`;
  const T = () => TC.reduce((a, k) => a + w[k], 0), score = s => (T() ? TC.reduce((a, k) => a + w[k] * s.n[k][0], 0) / T() : 0), d = () => {
    const sc = L.map(score), M = Math.max(...sc), tri = [...sc].sort((a, k) => k - a), ec = tri[0] - tri[1];
    $('.mat', b).innerHTML = `<table class="mx"><thead><tr><th scope="col"><span class="cache">Solution</span></th>${TC.map(k => `<th scope="col">${code(k)}<small>× ${w[k]}</small></th>`).join('')}<th scope="col">Note</th></tr></thead><tbody>${L.map((s, i) => `<tr class="${M && M - sc[i] < .005 ? 'gagne' : ''}"><th scope="row" colspan="${TC.length + 2}"><div>${pic(s.i)}${s.t}</div></th></tr><tr class="${M && M - sc[i] < .005 ? 'gagne' : ''}"><td></td>${TC.map(k => `<td><button data-i="${i}" data-c="${k}" aria-pressed="${ex[0] === i && ex[1] === k}" aria-label="${s.t}, ${k} : ${s.n[k][0]} sur 4">${s.n[k][0]}</button></td>`).join('')}<td class="tot">${num(sc[i], 2)}</td></tr>`).join('')}</tbody></table><p class="score">${txt(M ? ec < .005 ? `Égalité : ${L.filter((_, i) => M - sc[i] < .005).map(z => `<b>${z.t.replace(/^./, m => m.toLowerCase())}</b>`).join(' et ')}. Il faut un autre critère pour décider.` : `En tête : <b>${L[sc.indexOf(M)].t.replace(/^./, m => m.toLowerCase())}</b>, avec ${num(ec, 2)} point d’avance. ${ec < .25 ? 'L’écart est trop faible pour décider sur la note seule.' : ec < .35 ? 'L’écart est faible : on vérifie avant de décider.' : 'L’écart est net.'}` : 'Il faut au moins un poids au-dessus de zéro.')}</p>`;
    $('.dessous', b).innerHTML = txt(`<b>${L[ex[0]].t}</b>, ${code(ex[1])} : ${L[ex[0]].n[ex[1]][0]} sur 4. ${L[ex[0]].n[ex[1]][1]}`); TC.forEach(k => { $(`#w-${k}`, b).value = w[k]; $(`#w-${k}-o`, b).textContent = w[k]; }); presse(b, 'data-s', TC.every(k => w[k] === P[k]) ? 'groupe' : TC.every(k => w[k] === G[k]) ? 'large' : '');
  }; d();
  b.oninput = ev => { w[ev.target.id.slice(2)] = +ev.target.value; d(); };
  b.onclick = ev => { const n = ev.target.closest('[data-c]'), q = ev.target.closest('[data-s]'); if (n) { ex = [+n.dataset.i, n.dataset.c]; d(); foyer(b, `[data-i="${ex[0]}"][data-c="${ex[1]}"]`); } else if (q) { Object.assign(w, q.dataset.s === 'groupe' ? P : G); if (q.dataset.s === 'large') ex = [2, 'FC4']; else ex = [0, 'FP1']; d(); } };
};

/* ---------- chapitre 11 ---------- */

/* la nomenclature : les mêmes numéros sur la liste et sur la coupe */
O.nomenclature = b => {
  let i = -1; const L = X.nomenclature; b.innerHTML = `<div class="cpv"></div><table class="nom"><thead><tr><th scope="col">Rep.</th><th scope="col">Pièce</th><th scope="col">Qté</th><th scope="col">Coût</th></tr></thead><tbody>${L.map((x, n) => `<tr data-i="${n}"><td><button data-b="${n}" aria-pressed="false" aria-label="Montrer ${x[1].toLowerCase()}">${x[0]}</button></td><th scope="row">${txt(x[1])}<small>${txt(x[3])}</small></th><td>${x[4]}</td><td>${x[5]}${nb}€</td></tr>`).join('')}</tbody><tfoot><tr><td></td><th scope="row">Total</th><td></td><td>${num(L.reduce((a, x) => a + x[5], 0))}${nb}€</td></tr></tfoot></table>${INV}`;
  const but = { 5: 'ecrou', 8: 'tube' }, T = coupeRep($('.cpv', b), L.map(x => [x[0], but[x[0]] || (x[0] === 2 ? 'moteur' : x[2][0])])), d = () => { $$('tbody tr', b).forEach((r, n) => { r.classList.toggle('on', n === i); $('button', r).setAttribute('aria-pressed', n === i); }); T.montre(i < 0 ? [] : L[i][2]); }; d();
  b.onclick = ev => { const r = ev.target.closest('tr[data-i]'), g = ev.target.closest('[data-r],[data-pc]'); if (!r && !g) return; const n = r ? +r.dataset.i : L.findIndex(x => x[2].includes(g.dataset.r || g.dataset.pc)); if (n >= 0) { i = n === i ? -1 : n; d(); } }; return () => T.stop();
};

/* placer l'attache sur le pilier : toutes les places essayées d'un coup, et celle qu'on choisit */
O.implanter = b => {
  const CM = 360, FM = D.Ff, VM = .35, juge = (A, B) => { const g0 = D.geo(0, A, B), g9 = D.geo(90, A, B); let bm = 1e9; for (let a = 0; a <= 90; a += 5) bm = Math.min(bm, D.geo(a, A, B).bras); const C = g0.l - g9.l, F = D.vent(D.ventF).M / g0.bras * 1000, v = D.vitesse / bm * D.larg / 1000; return { C, F, v, ok: [C <= CM, F <= FM, v <= VM] }; };
  let A = 170, B = 140; const vx = [-215, -25, 260, 330], tous = []; for (let y = 120; y <= 260; y += 10) for (let x = 60; x <= 180; x += 10) tous.push([y, x, juge(y, x).ok.every(Boolean)]);
  b.innerHTML = `<div class="impl"><figure><svg class="pic vuep" viewBox="-560 -240 2660 2370" role="img" aria-label="Portail vu de dessus, avec le vérin à la place choisie"><g id="im-p"></g></svg></figure><figure><svg class="pic" viewBox="${vx.join(' ')}" role="img" aria-label="Zoom sur le pilier : les places qui conviennent sont pleines, les autres sont vides"><g id="im-z"></g></svg><figcaption>Zoom sur le pilier</figcaption></figure></div><ul class="legende"><li class="p-ok">cette place convient</li><li class="p-no">elle ne convient pas</li></ul>${curseur('im-a', 'Distance A, vers la cour', 120, 260, 10, A, v => v + nb + 'mm')}${curseur('im-b', 'Distance B, vers le pilier', 60, 180, 10, B, v => v + nb + 'mm')}<ul class="jauges" role="status"></ul><div class="btns"><button class="btn" id="im-r">Aller à la place retenue</button></div>`;
  const d = () => { const r = juge(A, B); $('#im-p', b).innerHTML = VERIN.plan(0, { A, B, fantome: 90 }); $('#im-a', b).value = A; $('#im-b', b).value = B; $('#im-a-o', b).textContent = A + nb + 'mm'; $('#im-b-o', b).textContent = B + nb + 'mm';
    $('#im-z', b).innerHTML = mat(`<g class="gros">${re('light-dark(#ddd4c5,#8f8778)', -240, -60, 200, 230, 0)}${re('w', 0, -27, 90, 54, 3)}${c('m', 0, 0, 14)}${c('n', 0, 0, 5)}</g>${tous.map(([y, x, ok]) => `<circle cx="${-x}" cy="${y}" r="${ok ? 3.6 : 2.6}" class="${ok ? 'pl-ok' : 'pl-no'}"/>`).join('')}<path d="M0 0V${A}H${-B}" class="cot2 gr"/><g class="gros">${c('j', -B, A, 8.500)}</g>${mot(7, A * .62, 'A', { f: 19, g: 700, a: 'start' })}${mot(-B / 2 - 4, A + 20, 'B', { f: 19, g: 700 })}`);
    $('.jauges', b).innerHTML = [['Course de la tige', r.C, CM, num(r.C) + nb + 'mm', `${CM} mm au plus, sinon le vérin est trop long`], [`Effort, portail fermé à ${D.ventF} km/h`, r.F, FM, num(r.F) + nb + 'N', `${num(FM)} N au plus, l’effort retenu pour la vis`], ['Vitesse au bout du vantail', r.v, VM, num(r.v, 2) + nb + 'm/s', '0,35 m/s au plus, choix de l’étude']].map(([n, v, m, q, s], i) => `<li class="${r.ok[i] ? 'bon' : 'mal'}"><p>${r.ok[i] ? oui : non}<b>${txt(n)}</b><span>${q}</span></p><i><s style="width:${Math.min(100, v / m / 1.4 * 100)}%"></s><u style="left:${100 / 1.4}%"></u></i><small>${txt(s)}</small></li>`).join(''); }; d();
  b.oninput = ev => { if (ev.target.id === 'im-a') A = +ev.target.value; else B = +ev.target.value; d(); }; b.onclick = ev => { if (ev.target.closest('#im-r')) { A = D.A; B = D.B; d(); } };
};

/* le palier de la vis : ce qu'un roulement seul encaisse dans l'axe, et ce qu'une butée ajoute */
O.palier = b => {
  const C0 = 3750, Ca = 10500, C0a = 16800, tours = D.course / D.pas * 73000 / 1e6, vie = (Ca / D.Fm) ** 3, M = 18000, L = [['roulement', 'Un roulement 6202 seul', .5 * C0, 'Il est fait pour une charge de côté. Dans l’axe, le fabricant accepte la moitié de C0 : 0,5 × 3 750 N.', 0], ['butee', 'Une butée 51102 en plus', C0a, 'Elle est faite pour une charge dans l’axe : C0a = 16 800 N. Le roulement, lui, continue de centrer la vis.', 1]];
  b.innerHTML = `<ul class="palier">${L.map(x => `<li class="${x[4] ? 'bon' : 'mal'}">${img('3:' + x[0])}<div><h3>${x[1]}</h3><p>${txt(x[3])}</p><div class="bar"><s style="width:${x[2] / M * 100}%"></s><u style="left:${D.Ff / M * 100}%"><span>${num(D.Ff)}${nb}N à tenir</span></u><em style="left:calc(${D.Ff / M * 100}% + 10px)">${num(x[2])}${nb}N</em></div><p class="vd">${x[4] ? oui + txt(`Elle tient : ${num(x[2] / D.Ff, 1)} fois l’effort`) : non + txt(`Il ne tient pas : ${num(D.Ff - x[2])} N de trop`)}</p></div></li>`).join('')}</ul><h3 class="sst">Et combien de temps la butée dure-t-elle ?</h3><ol class="chaine">${li('Tours de vis à faire', txt(`${num(D.course, 1)} ÷ 4 × 73 000 manœuvres`), num(tours, 2) + nb + 'millions')}${li('Durée de vie calculée', txt(`(10 500 ÷ 1 500)³`), num(vie) + nb + 'millions')}</ol>`;
};

/* cinq endroits où deux pièces se touchent : la coupe, une loupe sur l'endroit choisi, et le jeu ou le serrage qu'on y trouve */
O.coupe = b => {
  let i = 3; const s = 60, J = X.interfaces, Z = J.map(x => [x[3][0] + (x[3][2] ? s : 0), x[3][1]]), G = [4.2, 6, 5.4, 4.6, 4.6], dessin = VERIN.coupe(s);
  b.innerHTML = `<div class="cp-v"><svg class="pic coupe" viewBox="-26 -106 590 174" role="img" aria-label="Vérin en coupe, avec cinq interfaces numérotées">${dessin}${Z.map(([x, y], n) => { const X2 = [190, 300, 405, 465, 538][n]; return `<g data-i="${n}" class="rpv"><path d="M${X2} -66L${x} ${-y}" class="m2"/><circle cx="${x}" cy="${-y}" r="3.4" class="p"/><circle cx="${X2}" cy="-84" r="18"/><text x="${X2}" y="-76.500" text-anchor="middle">${n + 1}</text></g>`; }).join('')}</svg></div><div class="inter" role="group" aria-label="Interface">${J.map((x, n) => `<button data-i="${n}" aria-pressed="false">${n + 1}</button>`).join('')}</div><div class="loupe"><svg class="pic" viewBox="-100 -100 200 200" aria-hidden="true"><defs><clipPath id="cp-c"><circle r="94"/></clipPath></defs><circle r="97" class="lo-f z"/><g clip-path="url(#cp-c)"><g id="cp-z" class="gros">${dessin}</g></g><circle r="95" class="lo-c m2"/></svg><div role="status"></div></div><div class="jeu"></div>`;
  /* deux intervalles de tolérance autour de la cote nominale, en µm */
  const it = x => { const { arbre: a, alesage: h } = x, m = Math.max(...a, ...h, 8), n = Math.min(...a, ...h, -8), H = 120, Y = v => 20 + (m - v) / (m - n) * H, jm = h[0] - a[1], jM = h[1] - a[0], bl = (u, X0, k, nom) => { const h2 = Math.max(3, Y(u[0]) - Y(u[1])); return `<rect x="${X0}" y="${n1(Y(u[1]))}" width="96" height="${n1(h2)}" class="${k} z"/>${mot(X0 + 48, h2 > 24 ? Y(u[1]) + h2 / 2 + 5 : Y(u[1]) - 7, nom, { f: 14 })}${[[u[1], Y(u[1]) + 5], [u[0], Math.max(Y(u[0]) + 5, Y(u[1]) + 19)]].map(([v, y]) => (v ? mot(X0 + 102, y, (v > 0 ? '+' : '') + num(v), { f: 14, g: 400, a: 'start' }) : '')).join('')}`; };
    const w = jm >= 0 ? `<b>Jeu de ${num(jm)} à ${num(jM)} µm.</b>` : jM <= 0 ? `<b>Serrage de ${num(-jM)} à ${num(-jm)} µm.</b>` : '';
    return `<svg class="pic itol" viewBox="0 0 330 ${H + 42}" role="img" aria-label="Intervalles de tolérance en micromètres">${`<path d="M0 ${n1(Y(0))}H330" class="t l" stroke-width="1.6"/>`}${bl(h, 26, 'it-h', x.nb)}${bl(a, 186, 'it-a', x.na)}${mot(0, Y(0) - 5, '0', { f: 14, g: 700, a: 'start' })}</svg><p>${txt(w)} ${txt('Écarts en micromètres, d’après l’ISO 286. 1 µm est un millième de millimètre.')}</p>`; };
  const filet = () => { const p = 74, X0 = 8, P = [0, 1, 2, 3].map(n => X0 + n * p); return `<svg class="pic itol" viewBox="0 0 312 124" role="img" aria-label="Filets de la vis et de l’écrou : ils se touchent d’un seul côté">${mat(f('ho!', `M0 4H312V${40}` + P.slice().reverse().map(x => `H${x + 62}L${x + 50} 80H${x + 26}L${x + 14} 40`).join('') + 'H0Z'))}${f('i', 'M0 120V88' + P.map(x => `H${x + 7}L${x + 7} 88`).join('') + 'H312V120Z')}${P.map(x => f('i', `M${x - 9} 90L${x + 2.500} 48H${x + 14}L${x + 25.500} 90Z`)).join('')}</svg>`; };
  const tore = x => { const [d1, g] = x.tore, k = 26; return `<svg class="pic itol" viewBox="0 0 312 118" role="img" aria-label="Joint torique : libre, puis écrasé dans sa gorge">${c('n', 62, 58, d1 / 2 * k)}${mot(62, 113, 'Libre : 3 mm', { f: 14 })}${mat(re('hj!', 150, 97, 156, 14, 0) + f('hj!', `M150 6H306V97H278V${97 - g * k}H178V97H150Z`))}${e('n', 228, 97 - g * k / 2, d1 / 2 * k * 1.16, g * k / 2)}${mot(228, 26, 'Monté : 2,40 mm', { f: 14 })}</svg><p>${txt(`<b>Écrasement : (3 − 2,40) ÷ 3 = ${num((d1 - g) / d1 * 100)} %.</b> Un fabricant de joints conseille 15 à 25 % quand rien ne bouge.`)}</p>`; };
  const d = () => { const x = J[i], q = x[4]; $$('[data-i]', b).forEach(u => { const on = +u.dataset.i === i; u.tagName === 'BUTTON' ? u.setAttribute('aria-pressed', on) : u.classList.toggle('on', on); }); $('#cp-z', b).style.transform = `scale(${G[i]}) translate(${-Z[i][0]}px,${Z[i][1]}px)`; $('.loupe [role]', b).innerHTML = `<h3>${x[0]}</h3><p class="cot">${txt(x[1])}</p><p>${txt(x[5])}</p>`; $('.jeu', b).innerHTML = q.tore ? tore(q) : q.filet ? filet() + `<p>${txt('<b>7H/7e</b> : l’écrou est au plus juste, la vis est un peu plus fine. Le jeu est voulu.')}</p>` : it(q); }; d();
  b.onclick = ev => { const u = ev.target.closest('[data-i]'); if (u) { i = +u.dataset.i; d(); } };
};

/* retour au cahier des charges : tenu, ou pas encore prouvé. s = { L: [[fonction, exigence, résultat, prouvé]] } */
O.bilan = (b, s) => { b.innerHTML = `<ul class="constat">${s.L.map(x => `<li class="${x[3] ? 'tenu' : 'reste'}">${code(x[0])}<div><b>${txt(x[1])}</b><p>${txt(x[2])}</p></div><span class="etat">${x[3] ? oui + 'Prouvé' : reste + 'À prouver'}</span></li>`).join('')}</ul>`; };

/* à l'oral : le jury, puis une réponse par sujet. s = { L: [[sujet, réponse]] } */
O.bulles = (b, s) => { b.innerHTML = `<div class="oral">${pic('jury')}<ul>${s.L.map(x => `<li><h3>${txt(x[0])}</h3><blockquote>${txt(x[1])}</blockquote></li>`).join('')}</ul></div>`; };
}
