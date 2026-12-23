/* outils-besoin.js — schémas propres à ce module : pieuvre, FAST, tri croisé, matrice de choix… Même contrat que dans outils.js. */
{
const { el, $, $$, txt, num, oui, non, reste } = K, O = OUTILS, X = EXEMPLE, coul = c => (c[1] === 'P' ? 'fp' : 'fc');
const code = c => `<b class="code ${coul(c)}">${c}</b>`, INV = '<span class="tag">Chiffres inventés pour le cours</span>';
const curseur = (id, nom, min, max, pas, v, sort) => `<div class="reg"><label for="${id}">${nom}</label><output for="${id}" id="${id}-o">${sort(v)}</output><input type="range" id="${id}" min="${min}" max="${max}" step="${pas}" value="${v}"></div>`;
const bascule = (L, on, nom) => `<div class="seg" role="group" aria-label="${nom}">${L.map(([k, t]) => `<button data-s="${k}" aria-pressed="${k === on}">${txt(t)}</button>`).join('')}</div>`;
const presse = (r, a, v) => $$(`[${a}]`, r).forEach(x => x.setAttribute('aria-pressed', x.getAttribute(a) === String(v)));

/* l'échelle des « pourquoi » : on remonte d'une solution au besoin */
O.pourquoi = b => {
  const L = [['« Il me faut une lampe de poche puissante. »', 'solution', 'so'], ['« Pour éclairer le couloir et l’escalier. »', 'fonction', 'fp'], ['« Pour aller jusqu’au tableau électrique sans tomber. »', 'fonction', 'fp'], ['« Parce que, quand le courant est coupé la nuit, je ne vois plus rien chez moi. »', 'besoin', 'be']];
  b.innerHTML = `<ol class="echelle">${L.map((x, i) => `<li style="--c:var(--${x[2]})"><small>${x[1]}</small>${txt(x[0])}</li>${i < L.length - 1 ? '<li class="pq" aria-hidden="true">Pourquoi ?</li>' : ''}`).join('')}</ol><p class="bilan">${txt('En bas, il n’y a plus d’objet : seulement un problème. Une lampe frontale, une bougie ou un éclairage de secours pourraient aussi y répondre.')}</p>`;
};

/* bête à cornes, remplie */
O.bete = b => {
  const Q = [['À qui rend-il service ?', 'À une personne chez elle'], ['Sur quoi agit-il ?', 'Sur la zone sombre'], ['Dans quel but ?', 'Se déplacer sans danger pendant une coupure de courant']];
  b.innerHTML = `<div class="bete"><svg viewBox="0 0 400 320" preserveAspectRatio="none" aria-hidden="true"><path d="M88 74C100 142 128 158 150 158M312 74C300 142 272 158 250 158M200 182V230"/><path class="fl" d="M193 221 200 232 207 221"/></svg>${Q.map((q, k) => `<div class="corne c${k}"><small>${txt(q[0])}</small><b>${q[1]}</b></div>`).join('')}<span class="prod">Produit</span></div><p class="phrase">${txt('Le produit rend service <b>à une personne chez elle</b>, en agissant sur <b>la zone sombre</b>, pour <b>se déplacer sans danger pendant une coupure de courant</b>.')}</p>`;
};

/* pieuvre. s.mode : 'lire', 'pas' (construction pas à pas) ou 'vie' (les autres moments) */
O.pieuvre = (b, s) => {
  const PH = {
    utiliser: ['Utiliser', X.fonctions],
    fabriquer: ['Fabriquer', [{ c: 'FP1', t: 'Permettre à l’opérateur d’assembler le produit dans l’atelier', m: ['operateur', 'atelier'] }, { c: 'FC1', t: 'Respecter le budget', m: ['budget'] }, { c: 'FC2', t: 'Ne pas blesser l’opérateur', m: ['securite'] }], 'L’opérateur et l’atelier remplacent la personne et la zone sombre. On pense aux gestes du montage.'],
    ranger: ['Ranger', [{ c: 'FP1', t: 'Permettre à la personne de le retrouver vite dans un tiroir', m: ['personne', 'tiroir'] }, { c: 'FC1', t: 'Garder son énergie pendant des mois sans servir', m: ['pile'] }], 'Une lampe de secours passe presque toute sa vie dans un tiroir. L’exigence sur l’énergie ne se voyait pas dans la première pieuvre.'],
    jeter: ['Fin de vie', [{ c: 'FP1', t: 'Permettre à la personne de confier chaque matière à la bonne filière', m: ['personne', 'filiere'] }, { c: 'FC1', t: 'Se séparer de sa réserve d’énergie sans outil', m: ['pile'] }, { c: 'FC2', t: 'Se démonter sans danger', m: ['securite'] }], 'Une pile et du métal ne vont pas au même endroit. Il faut pouvoir les séparer.']
  };
  const PAS = [
    ['On pose le produit au centre.', 'On écrit « produit », et pas « lampe » : la solution n’est pas encore choisie.', 0, []],
    ['On note tout ce qui l’entoure.', 'Pendant qu’on s’en sert, il touche une personne, une main, la pluie… On ajoute ce qui le limite : le budget et la sécurité.', 1, []],
    ['On cherche d’abord les fonctions principales.', 'La personne veut voir la zone sombre. Le produit met ces <b>deux</b> milieux en relation : c’est FP1, sa raison d’être.', 1, ['FP1']],
    ['On continue avec les autres paires.', 'Le produit aura besoin d’énergie, et c’est la personne qui la redonne. Encore deux milieux : c’est FP2.', 1, ['FP2']],
    ['On passe aux contraintes.', 'Chaque milieu qui reste impose une condition au produit. Un seul milieu à la fois : la main, puis la pluie.', 1, ['FC1', 'FC2']],
    ['On finit par les règles et l’argent.', 'La sécurité et le budget ne sont pas des objets, mais ils imposent aussi leur condition.', 1, ['FC3', 'FC4']],
    ['On relit.', 'Chaque milieu est relié au moins une fois. Un milieu sans trait veut dire deux choses : une fonction manque, ou ce milieu est inutile.', 1, []]
  ];
  let ph = s.mode === 'vie' ? 'fabriquer' : 'utiliser', n = 0, vu = s.mode === 'pas' ? [] : PH[ph][1].map(f => f.c), sel = s.mode === 'pas' ? [] : ['FP1'];
  const boite = el('<div class="pieuvre"></div>'); b.innerHTML = s.mode === 'vie' ? bascule(Object.entries(PH).map(([k, v]) => [k, v[0]]), ph, 'Moment de la vie du produit') : ''; b.append(boite); const bas = el('<div class="dessous" role="status"></div>'); b.append(bas);
  const d = () => {
    const F = PH[ph][1], W = boite.clientWidth; if (W < 50) return; const H = Math.max(330, Math.min(440, W * .72)); boite.style.height = H + 'px'; const ms = [...new Set(F.flatMap(f => f.m))], pale = s.mode === 'pas' && !PAS[n][2], pos = m => [X.milieux[m][1] / 100 * W, X.milieux[m][2] / 100 * H], cx = W * .5, cy = H * .5, rx = Math.min(78, W * .17), ry = 38; let sv = '', bt = '', nP = 0;
    F.filter(f => vu.includes(f.c)).forEach(f => {
      const on = sel.includes(f.c), A = pos(f.m[0]); let l;
      if (f.m.length > 1) { const B = pos(f.m[1]), cote = A[0] < cx && B[0] < cx ? -.45 : 0, T = [cx + rx * cote * 1.2, cy - 8 + nP++ * 14], C = [2 * T[0] - (A[0] + B[0]) / 2, 2 * T[1] - (A[1] + B[1]) / 2], q = t => [0, 1].map(k => (1 - t) ** 2 * A[k] + 2 * t * (1 - t) * C[k] + t * t * B[k]); sv += `<path class="fp${on ? ' on' : ''}" d="M${A}Q${C} ${B}"/>`; l = q(.27); }
      else { const dx = cx - A[0], dy = cy - A[1], k = 1 - 1 / Math.hypot(dx / rx, dy / ry), B = [A[0] + dx * k, A[1] + dy * k]; sv += `<path class="fc${on ? ' on' : ''}" d="M${A}L${B}"/><circle class="fc" cx="${B[0]}" cy="${B[1]}" r="4"/>`; l = W < 460 && Math.abs(dy) < 40 ? B : [A[0] + dx * k * .68, A[1] + dy * k * .68]; }
      bt += s.mode === 'pas' ? `<span class="code ${coul(f.c)}${on ? ' on' : ''}" style="left:${l[0]}px;top:${l[1]}px">${f.c}</span>` : `<button class="code ${coul(f.c)}" data-f="${f.c}" aria-pressed="${on}" style="left:${l[0]}px;top:${l[1]}px">${f.c}</button>`;
    });
    boite.innerHTML = `<svg width="${W}" height="${H}" aria-hidden="true"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>${sv}</svg><span class="prod" style="left:${cx}px;top:${cy}px">Produit</span>${ms.map(m => { const p = pos(m); return `<span class="mil${pale ? ' pale' : ''}" style="left:${p[0]}px;top:${p[1]}px">${X.milieux[m][0]}</span>`; }).join('')}${bt}`;
    const f = F.find(x => x.c === sel[0]);
    bas.innerHTML = s.mode === 'pas' ? `<p><b>${n + 1}. ${txt(PAS[n][0])}</b><br>${txt(PAS[n][1])}</p>${PAS[n][3].length ? `<p>${PAS[n][3].map(c => `${code(c)} ${txt(F.find(x => x.c === c).t)}`).join('<br>')}</p>` : ''}<div class="btns"><button class="btn" data-p="-1"${n ? '' : ' disabled'}>Précédent</button><button class="btn plein" data-p="1">${n < PAS.length - 1 ? 'Suivant' : 'Revoir'}</button></div>` : `<p>${code(f.c)} ${txt(f.t)}.</p><p class="note">${txt(f.m.length > 1 ? `Principale : elle relie <b>${X.milieux[f.m[0]][0]}</b> et <b>${X.milieux[f.m[1]][0]}</b> à travers le produit.` : `Contrainte : elle relie le produit à un seul milieu, <b>${X.milieux[f.m[0]][0]}</b>.`)}</p>${PH[ph][2] ? `<p>${txt(PH[ph][2])}</p>` : ''}`;
  };
  b.onclick = e => {
    const seg = e.target.closest('[data-s]'), f = e.target.closest('[data-f]'), p = e.target.closest('[data-p]');
    if (seg) { ph = seg.dataset.s; presse(b, 'data-s', ph); vu = PH[ph][1].map(x => x.c); sel = ['FP1']; d(); }
    else if (f) { sel = [f.dataset.f]; d(); $(`[data-f="${sel[0]}"]`, b).focus({ preventScroll: true }); }
    else if (p) { n = (n + +p.dataset.p + PAS.length) % PAS.length; vu = PAS.slice(0, n + 1).flatMap(x => x[3]); sel = PAS[n][3]; d(); const t = $(`[data-p="${p.dataset.p}"]`, b); (t.disabled ? $('.plein', bas) : t).focus({ preventScroll: true }); }
  };
  let large = 0; const ro = new ResizeObserver(() => { if (boite.clientWidth !== large) { large = boite.clientWidth; d(); } }); d(); large = boite.clientWidth; ro.observe(b); return () => ro.disconnect();  /* redessiner seulement si la largeur change, sinon le clavier perd son bouton */
};

/* tableau des fonctions : toucher un code montre ses critères */
O.fonctions = b => {
  let i = 0, j = 0; const d = () => {
    const f = X.fonctions[i], k = f.k[Math.min(j, f.k.length - 1)], cl = { F0: 'Nulle : ce niveau ne se discute pas.', F1: 'Faible : on négocie un peu, jusqu’à la limite.', F2: 'Moyenne : le client accepte d’en parler, surtout si le prix baisse.' }[k[3]];
    b.innerHTML = `<div class="onglets" role="group" aria-label="Fonction">${X.fonctions.map((g, n) => `<button class="code ${coul(g.c)}" data-i="${n}" aria-pressed="${n === i}">${g.c}</button>`).join('')}</div><p class="ft">${txt(f.t)}</p>${f.k.length > 1 ? bascule(f.k.map((x, n) => [String(n), `Critère ${n + 1}`]), String(Math.min(j, f.k.length - 1)), 'Critère') : ''}<dl class="quatre"><div><dt>Critère</dt><dd>${txt(k[0])}</dd><p>Ce qu’on mesure ou qu’on observe.</p></div><div><dt>Niveau</dt><dd>${txt(k[1])}</dd><p>La valeur attendue.</p></div><div><dt>Limite d’acceptation</dt><dd>${txt(k[2])}</dd><p>${/aucune$/.test(k[2]) ? 'On ne descend pas sous le niveau.' : 'Passé cette limite, le client refuse.'}</p></div><div><dt>Flexibilité</dt><dd>${k[3]}</dd><p>${cl}</p></div></dl>${INV}`;
  }; d();
  b.onclick = e => { const a = e.target.closest('[data-i]'), c = e.target.closest('[data-s]'); if (a) { i = +a.dataset.i; j = 0; d(); $(`[data-i="${i}"]`, b).focus({ preventScroll: true }); } else if (c) { j = +c.dataset.s; d(); $(`[data-s="${j}"]`, b).focus({ preventScroll: true }); } };
};

/* la flexibilité : une masse proposée, une classe, ce que le client répond */
O.jauge = b => {
  const N = 100, m0 = 60, m1 = 180, tx = .02, C = { F0: [100, 'nulle', 'Le niveau est impératif : 100 g, et pas un de plus.'], F1: [105, 'faible', 'On peut négocier un peu, jusqu’à 105 g.'], F2: [130, 'moyenne', 'On peut négocier jusqu’à 130 g, contre une baisse du prix.'], F3: [180, 'forte', 'Le client écoute toute proposition.'] }; let h = 115, c = 'F2';
  b.innerHTML = `${bascule(Object.keys(C).map(k => [k, k]), c, 'Classe de flexibilité')}<p class="lg" id="j-c"></p><div class="barre" aria-hidden="true"><i class="z1"></i><i class="z2"></i><b></b><span class="g1">niveau ${N}</span><span class="g2"></span></div>${curseur('j-h', 'Masse de la lampe', m0, m1, 1, h, v => v + ' g')}<p class="verdict" role="status"></p>${INV}`;
  const p = v => (v - m0) / (m1 - m0) * 100, d = () => {
    const [l, n, t] = C[c]; $('#j-c', b).innerHTML = txt(`Flexibilité <b>${n}</b>. ${t}`); $('.z1', b).style.width = p(N) + '%'; $('.z2', b).style.left = p(N) + '%'; $('.z2', b).style.width = p(l) - p(N) + '%'; $('.barre b', b).style.left = p(h) + '%'; $('.g1', b).style.left = p(N) + '%'; const g = $('.g2', b); g.hidden = c === 'F0' || c === 'F3'; g.textContent = 'limite ' + l; g.style.left = p(l) + '%'; g.classList.toggle('bas', l < 125); $('#j-h-o', b).textContent = h + ' g';
    const v = $('.verdict', b); v.className = 'verdict ' + (h <= N ? 'v-ok' : h <= l ? 'v-mi' : 'v-no'); v.innerHTML = h <= N ? oui + '<b>Accepté.</b> Le niveau demandé est tenu.' : h <= l ? txt(`<b>À négocier.</b> Il y a ${h - N} g de trop. ${c === 'F2' ? `Avec un taux d’échange de 0,02 € par gramme, le prix accepté baisse de ${num((h - N) * tx, 2)} €.` : c === 'F3' ? 'On explique au client ce qu’il y gagne.' : 'On demande l’accord du client par écrit.'}`) : non + txt(`<b>Refusé.</b> La limite est ${l} g : au-delà, le besoin n’est plus satisfait.`);
  }; d();
  b.oninput = e => { h = +e.target.value; d(); }; b.onclick = e => { const t = e.target.closest('[data-s]'); if (t) { c = t.dataset.s; presse(b, 'data-s', c); d(); } };
};

/* FAST : toucher une fonction technique colore sa pièce */
O.fast = b => {
  const F = X.fast; let i = 3; b.innerHTML = '<div class="fast"><div class="arbre"></div><div class="vue3"></div></div>'; const R = new Lampe($('.vue3', b), { eclat: 1, label: 'Lampe de poche en vue éclatée ; la pièce choisie est colorée.' });
  const d = () => { const f = F[i]; $('.arbre', b).innerHTML = `<p class="racine">${code('FP1')} ${txt('Éclairer une zone sombre')}</p><ol>${F.map((x, n) => `<li><button data-i="${n}" aria-pressed="${n === i}"><span>${x[0]}</span><em>${x[1]}</em></button></li>`).join('')}</ol>`; R.regle({ sur: Object.fromEntries(f[2].map(p => [p, 'so'])), noms: f[2] }); }; d();
  b.onclick = e => { const a = e.target.closest('[data-i]'); if (a) { i = +a.dataset.i; d(); $(`[data-i="${i}"]`, b).focus({ preventScroll: true }); } }; return () => R.stop();
};

/* le cahier des charges, rubrique par rubrique. s = { L: [[rubrique, texte]] } */
O.document = (b, s) => {
  let i = 0; const d = () => { b.innerHTML = `<div class="doc"><ol>${s.L.map((x, n) => `<li><button data-i="${n}" aria-pressed="${n === i}">${x[0]}</button></li>`).join('')}</ol><article role="status"><small>Cahier des charges fonctionnel, rubrique ${i + 1}</small><h3>${s.L[i][0]}</h3>${txt(s.L[i][1])}</article></div>${INV}`; }; d();
  b.onclick = e => { const t = e.target.closest('[data-i]'); if (t) { i = +t.dataset.i; d(); $(`[data-i="${i}"]`, b).focus({ preventScroll: true }); } };
};

/* tri croisé : dix comparaisons, des points, des pourcentages */
const TC = ['FP1', 'FP2', 'FC1', 'FC2', 'FC4'], paires = TC.flatMap((a, i) => TC.slice(i + 1).map(c => [a, c]));
const poids = D => { const P = Object.fromEntries(TC.map(c => [c, 0])); Object.values(D).forEach(([g, n]) => { P[g] += n; }); return [P, Object.values(P).reduce((a, x) => a + x, 0)]; };
O.triCroise = b => {
  let D = { ...X.duels }, i = 0; const nom = c => X.fonctions.find(f => f.c === c).t, pt = n => `${n} point${n > 1 ? 's' : ''}`;
  const d = () => {
    const [a, c] = paires[i], k = a + '-' + c, r = D[k], [P, T] = poids(D), neuf = r === X.duels[k], change = paires.some(p => D[p.join('-')] !== X.duels[p.join('-')]);
    b.innerHTML = `<div class="deux"><table class="tc"><caption class="cache">Tri croisé : fonction gagnante et points de chaque comparaison</caption><tr><td></td>${TC.slice(1).map(x => `<th scope="col">${x}</th>`).join('')}</tr>${TC.slice(0, -1).map((x, l) => `<tr><th scope="row">${x}</th>${TC.slice(1).map((y, q) => { if (q < l) return '<td></td>'; const m = paires.findIndex(p => p[0] === x && p[1] === y), g = D[x + '-' + y]; return `<td><button data-d="${m}" aria-pressed="${m === i}" class="${coul(g[0])}" aria-label="${x} contre ${y} : ${g[0]}, ${pt(g[1])}">${g[0]}<br>${g[1]}</button></td>`; }).join('')}</tr>`).join('')}</table>
    <ul class="barres" aria-label="Poids de chaque fonction">${TC.map(x => { const v = P[x] / T * 100; return `<li>${code(x)}<i><s style="width:${v}%;background:var(--${coul(x)})"></s></i><b>${num(v, v % 1 ? 1 : 0)} %</b><small>${P[x]} pt${P[x] > 1 ? 's' : ''}</small></li>`; }).join('')}</ul></div>
    <div class="dessous" role="status"><p><b>${a} contre ${c} : ${r[0]} gagne, ${pt(r[1])}.</b><br>${neuf ? txt(r[2]) : 'Vote modifié : les poids ont été recalculés.'}</p></div>
    <details class="regl"${change ? ' open' : ''}><summary>Modifier ce vote pour voir les poids bouger</summary><div class="cote">${[a, c].map(x => `<div style="--c:var(--${coul(x)})">${code(x)}<p>${txt(nom(x))}</p><div class="pts" role="group" aria-label="Points pour ${x}">${[1, 2, 3].map(v => `<button data-g="${x}" data-n="${v}" aria-pressed="${r[0] === x && r[1] === v}">${v}</button>`).join('')}</div></div>`).join('')}</div>${change ? '<div class="btns"><button class="btn" data-z>Remettre les votes du groupe</button></div>' : ''}</details>${INV}`;
  }; d();
  b.onclick = e => { const g = e.target.closest('[data-g]'), q = e.target.closest('[data-d]'), z = e.target.closest('[data-z]'), ouvert = $('.regl', b).open, foyer = s => { const t = $(s, b); if (t) t.focus({ preventScroll: true }); }; if (g) { const k = paires[i].join('-'), o = X.duels[k]; D[k] = o[0] === g.dataset.g && o[1] === +g.dataset.n ? o : [g.dataset.g, +g.dataset.n]; d(); $('.regl', b).open = true; foyer(`[data-g="${g.dataset.g}"][data-n="${g.dataset.n}"]`); } else if (q) { i = +q.dataset.d; d(); $('.regl', b).open = ouvert; foyer(`[data-d="${i}"]`); } else if (z) { D = { ...X.duels }; d(); $('.regl', b).open = true; foyer('.regl summary'); } };
};

/* remue-méninges : la même liste, d'abord en vrac, ensuite triée. s = { L: [[idée, groupe, raison]], G: [noms des groupes] } */
O.idees = (b, s) => {
  let v = 'vrac'; const d = () => { b.innerHTML = bascule([['vrac', '1. On produit'], ['tri', '2. On juge']], v, 'Temps du remue-méninges') + (v === 'vrac' ? `<ul class="idees">${s.L.map(x => `<li>${txt(x[0])}</li>`).join('')}</ul><p class="note">${txt(`${s.L.length} idées en vrac. Personne ne dit encore si elles sont bonnes. Les plus folles restent dans la liste.`)}</p>` : s.G.map((g, k) => `<section class="tas"><h3>${txt(g)}</h3><dl>${s.L.filter(x => x[1] === k).map(x => `<div><dt>${txt(x[0])}</dt><dd>${txt(x[2])}</dd></div>`).join('')}</dl></section>`).join('')); }; d();
  b.onclick = e => { const t = e.target.closest('[data-s]'); if (t) { v = t.dataset.s; d(); $(`[data-s="${v}"]`, b).focus({ preventScroll: true }); } };
};

/* tableau morphologique : une réponse par ligne, et les fonctions réagissent à la combinaison */
O.morpho = b => {
  const L = [
    ['Garder l’énergie', [['Pile', ''], ['Batterie USB', 'FP2 : pendant une coupure, il faut une batterie externe déjà chargée.'], ['Manivelle', 'FC4 : des engrenages en plus, donc un coût plus élevé.'], ['Panneau solaire', 'FP2 : la nuit, on ne peut pas la recharger. Cette exigence est à F0.']]],
    ['Faire la lumière', [['LED', ''], ['Ampoule à filament', 'FP1 : elle change surtout le courant en chaleur. L’énergie part beaucoup plus vite.'], ['Bâton lumineux', 'FP1 : une fois lancé, il ne s’éteint plus et ne sert qu’une fois.']]],
    ['Diriger la lumière', [['Réflecteur', ''], ['Lentille', ''], ['Globe', 'FP1 : la lumière part dans tous les sens, donc il en arrive moins à 2 m.']]],
    ['La tenir', [['Tube dans la main', ''], ['Bandeau sur la tête', 'FC1 : elle ne se tient plus dans la main. À proposer au client comme variante.'], ['Crochet', '']]]
  ], c = [0, 0, 0, 0], total = L.reduce((a, l) => a * l[1].length, 1), idees = L.reduce((a, l) => a + l[1].length, 0);
  const d = () => {
    const w = c.map((v, i) => L[i][1][v][1]).filter(Boolean);
    b.innerHTML = `<div class="morpho">${L.map((l, i) => `<div role="group" aria-label="${l[0]}"><b>${l[0]}</b>${l[1].map((o, j) => `<button data-i="${i}" data-j="${j}" aria-pressed="${c[i] === j}">${o[0]}</button>`).join('')}</div>`).join('')}</div><p class="note">${txt(`${L.map(l => l[1].length).join(' × ')} = <b>${total} combinaisons</b> avec seulement ${idees} idées.`)}</p><div class="dessous" role="status"><p><b>${c.map((v, i) => (v === 0 && !i ? 'Pile' : i ? L[i][1][v][0].replace(/^(?!LED)./, m => m.toLowerCase()) : L[i][1][v][0])).join(' + ')}</b></p>${w.length ? `<ul>${w.map(x => `<li>${txt(x.replace(/F[PC]\d/g, m => code(m)))}</li>`).join('')}</ul>` : `<p>${oui}Aucune fonction n’est mise en difficulté : cette combinaison mérite une esquisse.</p>`}</div>`;
  }; d();
  b.onclick = e => { const t = e.target.closest('[data-j]'); if (t) { c[t.dataset.i] = +t.dataset.j; d(); $(`[data-i="${t.dataset.i}"][data-j="${t.dataset.j}"]`, b).focus({ preventScroll: true }); } };
};

/* TRIZ : la contradiction entre la lumière et la durée. E : énergie utile d'une pile AA, hypothèse du cours */
O.contradiction = b => {
  const E = 2; let P = .4;
  b.innerHTML = `<div class="cad"><div><span>Lumière</span><i><s id="tz-a"></s></i></div><div><span>Durée</span><i><s id="tz-b"></s></i></div></div>${curseur('tz', 'Puissance de la lampe', .1, 1, .05, P, () => '')}<p class="dessous" role="status" id="tz-v"></p><p class="note">${txt('Hypothèse : une pile AA donne environ 2 Wh utiles. Durée = énergie ÷ puissance. On suppose aussi que la lumière augmente comme la puissance.')}</p>`;
  const d = () => { const h = E / P; $('#tz-a', b).style.width = P * 100 + '%'; $('#tz-b', b).style.width = Math.min(100, h / 20 * 100) + '%'; $('#tz-o', b).textContent = num(P, 2) + ' W'; $('#tz-v', b).innerHTML = txt(`2 Wh ÷ ${num(P, 2)} W = <b>${num(h, 1)} h</b>. ${h < 3 ? 'Beaucoup de lumière, mais la lampe tombe sous la limite de 3 h.' : h < 4.95 ? 'La lumière augmente, mais on passe sous les 5 h demandées.' : h < 8 ? 'Les 5 h sont tenues. On aimerait plus de lumière sans les perdre.' : 'La lampe dure longtemps, mais elle éclaire peu.'}`); }; d();
  b.oninput = e => { P = +e.target.value; d(); };
};

/* principes, nomenclature, interfaces : une liste à gauche, les pièces concernées colorées à droite. s = { L: [[titre, texte, pièces]], c: couleur } */
O.pieces = (b, s) => {
  let i = 0; const L = s.nom ? X.nomenclature.map(x => [`<b class="rep-n">${x[0]}</b>${x[1]}`, `${x[3]}. Quantité : 1. Masse : ${x[4]} g.`, x[2]]) : s.jeux ? X.jeux.map(x => [`${x[0]}<em>${x[1]}</em>`, x[3], x[2]]) : s.L;
  b.innerHTML = `<div class="fast"><div><ol class="choix">${L.map((x, n) => `<li><button data-i="${n}">${txt(x[0])}</button></li>`).join('')}</ol><div class="dessous" role="status"></div></div><div class="vue3"></div></div>${s.pied ? `<p class="note">${txt(s.pied)}</p>` : ''}${s.nom || s.jeux ? INV : ''}`; const R = new Lampe($('.vue3', b), { eclat: 1, label: 'Lampe de poche en vue éclatée ; les pièces concernées sont colorées.' });
  const d = () => { $$('[data-i]', b).forEach((t, n) => t.setAttribute('aria-pressed', n === i)); $('.dessous', b).innerHTML = `<p>${txt(L[i][1])}</p>`; R.regle({ sur: Object.fromEntries(L[i][2].map(p => [p, s.c || 'so'])), noms: L[i][2] }); }; d();
  b.onclick = e => { const t = e.target.closest('[data-i]'); if (t) { i = +t.dataset.i; d(); } }; return () => R.stop();
};

/* durée d'un brevet : 20 ans après le dépôt */
O.brevet = b => {
  const an = new Date().getFullYear(), D = 1980, F = an + 20; let v = an - 8; const p = x => (x - D) / (F - D) * 100;
  b.innerHTML = `<div class="frise" aria-hidden="true"><i class="prot"></i><u class="auj" style="left:${p(an)}%"><span>${an}</span></u><span class="d1"></span></div>${curseur('br', 'Année de dépôt', D, an, 1, v, x => x)}<p class="verdict" role="status"></p>`;
  const d = () => { const f = v + 20, q = $('.verdict', b); $('.prot', b).style.cssText = `left:${p(v)}%;width:${20 / (F - D) * 100}%`; const e = $('.d1', b); e.style.left = Math.min(90, Math.max(10, (p(v) + p(f)) / 2)) + '%'; e.textContent = `${v}–${f}`; $('#br-o', b).textContent = v; q.className = 'verdict ' + (f < an ? 'v-ok' : 'v-no'); q.innerHTML = txt(f < an ? `<b>Libre depuis ${f}</b> au plus tard. Tout le monde peut reprendre l’idée.` : `<b>Peut-être protégé jusqu’en ${f}.</b> On lit les revendications, et on vérifie si le brevet est encore en vigueur en France.`); }; d();
  b.oninput = e => { v = +e.target.value; d(); };
};

/* normes citées par le référentiel, avec leur état */
O.normes = (b, s) => { b.innerHTML = `<ul class="normes">${NORMES.filter(n => !s.court || n[5]).map(n => `<li class="${n[1]}"><b>${n[0]}</b><span class="etat">${n[2]}</span><p>${txt(n[3])}</p><p class="cite">${txt(n[4])}</p></li>`).join('')}</ul><p class="note">${txt('États relevés le 23 décembre 2026 sur la boutique AFNOR et le site de l’ISO. Refais la vérification le jour où tu écris ton rapport.')}</p>`; };

/* analyse de la valeur : part du coût contre part de l'importance, et quatre idées d'économie à essayer */
O.valeur = b => {
  const N = X.nomenclature, [P, T] = poids(X.duels), ici = new Set(), I = [
    ['Supprimer le décor gravé', 'FC1', X.gravure, 1, 'Le décor n’aide ni à tenir la lampe, ni à éclairer. <b>La valeur augmente.</b>'], ['Faire le corps en plastique', 'FC1', .7, 0, 'Le service semble le même, mais il faut le prouver : la lampe est-elle encore solide ? <b>À vérifier avant d’adopter.</b>'],
    ['Retirer le réflecteur', 'FP1', .4, -1, 'La lumière part de tous les côtés. La fonction la plus importante est touchée. <b>La valeur baisse.</b>'], ['Retirer le joint', 'FC2', .2, -1, 'L’eau entre dans la lampe : FC2 n’est plus tenue. Même à 0 % d’importance, une fonction demandée doit être tenue. <b>La valeur baisse.</b>']];
  const base = { FP1: 0, FP2: 0, FC1: X.gravure, FC2: 0 }; N.forEach(x => { base[x[6]] += x[5]; }); const t0 = Object.values(base).reduce((a, x) => a + x, 0); let dernier = null;
  b.innerHTML = `<div class="val"></div><div class="chiffres"></div><fieldset class="econ"><legend>Quatre idées pour dépenser moins</legend>${I.map((x, n) => `<label><input type="checkbox" data-n="${n}"><span>${x[0]}</span><b>−${num(x[2], 2)} €</b></label>`).join('')}</fieldset><div class="dessous" role="status"></div>${INV}`;
  const d = () => {
    const C = { ...base }; ici.forEach(n => { C[I[n][1]] -= I[n][2]; }); const t = Object.values(C).reduce((a, x) => a + x, 0);
    $('.val', b).innerHTML = Object.keys(C).map(c => `<div class="vl"><p>${code(c)} ${{ FP1: 'Éclairer', FP2: 'Redonner de l’énergie', FC1: 'Tenir dans une main', FC2: 'Résister à la pluie' }[c]}</p><div><span>Importance</span><i><s style="width:${P[c] / T * 100}%;background:var(--${coul(c)})"></s></i><b>${num(P[c] / T * 100)} %</b></div><div><span>Coût</span><i><s class="hach" style="width:${C[c] / t * 100}%;--c:var(--${coul(c)})"></s></i><b>${num(C[c] / t * 100)} %</b></div></div>`).join('');
    $('.chiffres', b).innerHTML = txt(`<b>${num(t, 2)} €</b><span>${ici.size ? `au lieu de ${num(t0, 2)} €` : 'FC1 pèse 10 % en importance et prend 34 % du coût : c’est là qu’il faut chercher.'}</span>`);
    $('.dessous', b).innerHTML = `<p>${txt(dernier === null ? 'Coche une idée : les barres se recalculent, et le texte dit ce qu’on gagne et ce qu’on perd.' : `<b>${I[dernier][0]}.</b> ${I[dernier][4]}`)}</p>`;
  }; d();
  b.onchange = e => { const n = +e.target.dataset.n; e.target.checked ? ici.add(n) : ici.delete(n); dernier = e.target.checked ? n : ici.size ? [...ici].pop() : null; d(); };
};

/* matrice de choix : poids réglables, notes expliquées */
O.matrice = b => {
  const [P] = poids(X.duels), w = { ...P }, S = X.solutions; let ex = [0, 'FP1'];
  const J = { FP1: 10, FP2: 1, FC1: 5, FC2: 1, FC4: 1 };
  b.innerHTML = `${bascule([['groupe', 'Lampe de secours'], ['jour', 'Lampe de tous les jours']], 'groupe', 'Besoin étudié')}<div class="mat"></div><p class="dessous" role="status"></p><details class="regl"><summary>Régler chaque poids</summary><div class="petits">${TC.map(c => curseur('w-' + c, 'Poids de ' + code(c), 0, 10, 1, w[c], v => v)).join('')}</div></details>${INV}`;
  const score = s => { const T = TC.reduce((a, c) => a + w[c], 0); return T ? TC.reduce((a, c) => a + w[c] * s.n[c][0], 0) / T : 0; }, d = () => {
    const sc = S.map(score), M = Math.max(...sc), tri = [...sc].sort((a, c) => c - a), e = tri[0] - tri[1];
    $('.mat', b).innerHTML = `<table class="mx"><thead><tr><th scope="col">Solution</th>${TC.map(c => `<th scope="col">${code(c)}<small>× ${w[c]}</small></th>`).join('')}<th scope="col">Note</th></tr></thead><tbody>${S.map((s, i) => `<tr class="${sc[i] === M && M ? 'gagne' : ''}"><th scope="row">${s.t}</th>${TC.map(c => `<td><button data-i="${i}" data-c="${c}" aria-pressed="${ex[0] === i && ex[1] === c}" aria-label="${s.t}, ${c} : ${s.n[c][0]} sur 4">${s.n[c][0]}</button></td>`).join('')}<td class="tot">${num(sc[i], 2)}</td></tr>`).join('')}</tbody></table><p class="score">${txt(M ? `En tête : <b>${S[sc.indexOf(M)].t}</b>, avec ${num(e, 2)} point d’avance. ${e < .25 ? 'L’écart est trop faible pour décider sur la note seule.' : 'L’écart est net.'}` : 'Il faut au moins un poids au-dessus de zéro.')}</p>`;
    $('.dessous', b).innerHTML = txt(`<b>${S[ex[0]].t}</b>, ${code(ex[1])} : ${S[ex[0]].n[ex[1]][0]} sur 4. ${S[ex[0]].n[ex[1]][1]}`); TC.forEach(c => { $(`#w-${c}`, b).value = w[c]; $(`#w-${c}-o`, b).textContent = w[c]; }); presse(b, 'data-s', TC.every(c => w[c] === P[c]) ? 'groupe' : TC.every(c => w[c] === J[c]) ? 'jour' : '');
  }; d();
  b.oninput = e => { w[e.target.id.slice(2)] = +e.target.value; d(); };
  b.onclick = e => { const n = e.target.closest('[data-c]'), q = e.target.closest('[data-s]'); if (n) { ex = [+n.dataset.i, n.dataset.c]; d(); $(`[data-i="${ex[0]}"][data-c="${ex[1]}"]`, b).focus({ preventScroll: true }); } else if (q) { Object.assign(w, q.dataset.s === 'groupe' ? P : J); d(); } };
};

/* retour au cahier des charges : tenu, ou pas encore prouvé. s = { L: [[fonction, exigence, résultat, prouvé]] } */
O.bilan = (b, s) => { b.innerHTML = `<ul class="constat">${s.L.map(x => `<li class="${x[3] ? 'tenu' : 'reste'}"><div>${code(x[0])}<span>${txt(x[1])}</span></div><p>${x[3] ? oui : reste}${txt(x[2])}</p></li>`).join('')}</ul>${INV}`; };
}
