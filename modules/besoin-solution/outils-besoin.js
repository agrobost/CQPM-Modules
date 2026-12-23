/* outils-besoin.js — les schémas propres à ce module. Même contrat que dans outils.js : OUTILS.nom(boite, s) remplit la boîte et peut renvoyer une fonction d'arrêt.
   Les trois diagrammes de la méthode et la lampe éclatée sont dans diagrammes.js, les images dans images.js. */
{
const { el, $, $$, txt, num, oui, non, reste, img } = K, { S, toile } = DES, O = OUTILS, X = EXEMPLE, coul = c => (c[1] === 'P' ? 'fp' : 'fc');
const code = c => `<b class="code ${coul(c)}">${c}</b>`, INV = '<span class="tag">Chiffres inventés pour le cours</span>', foyer = (b, s) => { const t = $(s, b); if (t) t.focus({ preventScroll: true }); };
const curseur = (id, nom, min, max, pas, v, sort) => `<div class="reg"><label for="${id}">${nom}</label><output for="${id}" id="${id}-o">${sort(v)}</output><input type="range" id="${id}" min="${min}" max="${max}" step="${pas}" value="${v}"></div>`;
const bascule = (L, on, nom) => `<div class="seg" role="group" aria-label="${nom}">${L.map(([k, t]) => `<button data-s="${k}" aria-pressed="${k === on}">${txt(t)}</button>`).join('')}</div>`;
const presse = (r, a, v) => $$(`[${a}]`, r).forEach(x => x.setAttribute('aria-pressed', x.getAttribute(a) === String(v))), fleche = (d = 'M3 10h20M17 4l7 6-7 6') => `<svg class="vers" viewBox="0 0 26 20" aria-hidden="true"><path d="${d}"/></svg>`;
const phrase = f => f.m.length > 1 ? `Principale : elle relie <b>${X.milieux[f.m[0]][0].toLowerCase()}</b> et <b>${X.milieux[f.m[1]][0].toLowerCase()}</b> à travers le produit.` : `Contrainte : elle relie le produit à un seul milieu, <b>${X.milieux[f.m[0]][0].toLowerCase()}</b>.`;

/* de ce que dit le client au besoin caché derrière. s = { L: [[phrase, image, besoin, image, autres réponses]] } */
O.traduire = (b, s) => { b.innerHTML = `<div class="trad"><p class="tr-t" aria-hidden="true"><span>Ce que dit le client</span><span>Le besoin derrière</span></p><ul>${s.L.map(x => `<li><figure class="dit">${pic(x[1])}<figcaption>${txt(x[0])}</figcaption></figure>${fleche()}<figure class="cache-b">${pic(x[3])}<figcaption>${txt(x[2])}</figcaption></figure><p>${txt('Autres réponses possibles : ' + x[4] + '.')}</p></li>`).join('')}</ul></div>`; };

/* l'escalier des « pourquoi » : on descend de la solution au besoin */
O.pourquoi = b => {
  const L = [['« Il me faut une lampe de poche puissante. »', 'Une solution', 'amb', 'lampe'], ['« Pour éclairer le couloir et l’escalier. »', 'Une fonction', 'blu', 'zone'], ['« Pour aller jusqu’au tableau électrique sans tomber. »', 'Une fonction', 'blu', 'disjoncteur'], ['« Parce que, quand le courant est coupé la nuit, je ne vois plus rien chez moi. »', 'Le besoin', 'ver', 'noir']];
  b.innerHTML = `<ol class="marches">${L.map((x, i) => `<li class="${x[2]}" style="--i:${i}">${pic(x[3])}<div><small>${x[1]}</small>${txt(x[0])}</div>${i < 3 ? '<span class="pq">Pourquoi ?</span>' : ''}</li>`).join('')}</ol><p class="phrase">${txt('En bas, il n’y a plus d’objet : seulement un problème. Une lampe frontale, une bougie ou un éclairage de secours pourraient aussi y répondre.')}</p>`;
};

O.bete = b => { const d = el('<div></div>'); b.append(d); const D = DIA.bete(d, X.bete); b.append(el(`<p class="phrase">${txt('Le produit rend service <b>à une personne chez elle</b>, en agissant sur <b>la zone sombre</b>, pour <b>se déplacer sans danger pendant une coupure de courant</b>.')}</p>`)); return () => D.stop(); };

/* des objets du quotidien passés aux trois questions. s = { L: [[objet, image, à qui, sur quoi, but]] } */
O.objets = (b, s) => { b.innerHTML = `<ul class="objets">${s.L.map(x => `<li>${img(x[1])}<div><h3>${x[0]}</h3><dl><div><dt>À qui${'\u00a0'}?</dt><dd>${txt(x[2])}</dd></div><div><dt>Sur quoi${'\u00a0'}?</dt><dd>${txt(x[3])}</dd></div><div><dt>But</dt><dd>${txt(x[4])}</dd></div></dl></div></li>`).join('')}</ul>`; };

/* dedans, les pièces du produit ; dehors, les milieux extérieurs */
O.frontiere = b => {
  const M = [['La personne', 'Elle utilise le produit.', 'personne'], ['La zone sombre', 'Le produit l’éclaire.', 'zone'], ['La main', 'Elle le tient.', 'main'], ['La pluie', 'Elle peut l’abîmer.', 'pluie'], ['Le budget', 'Il limite le coût.', 'budget'], ['La sécurité', 'Elle interdit des formes.', 'securite']], P = [['Le bouton', 'bouton'], ['La LED', 'led'], ['Le corps', 'corps']];
  const c = x => `<li>${pic(x[2])}<b>${txt(x[0])}</b><span>${txt(x[1])}</span></li>`;
  b.innerHTML = `<div class="front"><p>Dehors : les milieux extérieurs</p><ul>${M.slice(0, 3).map(c).join('')}</ul><section><p>Dedans : les pièces du produit</p><ul>${P.map(x => `<li>${pic(x[1])}<b>${x[0]}</b></li>`).join('')}</ul><p class="note">${txt('Chaque pièce est déjà une réponse à « comment ? ». Elle n’a pas sa place autour du produit.')}</p></section><ul>${M.slice(3).map(c).join('')}</ul></div>`;
};

/* pieuvre. s.mode : 'lire', 'pas' (construction pas à pas) ou 'vie' (les autres moments) */
O.pieuvre = (b, s) => {
  const PH = {
    fabriquer: ['Fabriquer', [{ c: 'FP1', t: 'Permettre à l’opérateur d’assembler le produit dans l’atelier', m: ['operateur', 'atelier'] }, { c: 'FC1', t: 'Respecter le budget', m: ['budget'] }, { c: 'FC2', t: 'Ne pas blesser l’opérateur', m: ['securite'] }], 'L’opérateur et l’atelier remplacent la personne et la zone sombre. On pense aux gestes du montage.'],
    ranger: ['Ranger', [{ c: 'FP1', t: 'Permettre à la personne de le retrouver vite dans un tiroir', m: ['personne', 'tiroir'] }, { c: 'FC1', t: 'Garder son énergie pendant des mois sans servir', m: ['pile'] }], 'Une lampe de secours passe presque toute sa vie dans un tiroir. L’exigence sur l’énergie ne se voyait pas dans la première pieuvre.'],
    jeter: ['Fin de vie', [{ c: 'FP1', t: 'Permettre à la personne de confier chaque matière à la bonne filière', m: ['personne', 'filiere'] }, { c: 'FC1', t: 'Se séparer de sa réserve d’énergie sans outil', m: ['pile'] }, { c: 'FC2', t: 'Se démonter sans danger', m: ['securite'] }], 'Une pile et du métal ne vont pas au même endroit. Il faut pouvoir les séparer.']
  };
  const PAS = [
    ['On pose le produit au centre.', 'On écrit « produit », et pas « lampe » : la solution n’est pas encore choisie. C’est une boîte encore fermée.', 0, []],
    ['On note tout ce qui l’entoure.', 'Pendant qu’on s’en sert, il touche une personne, une main, la pluie… On ajoute ce qui le limite : le budget et la sécurité.', 1, []],
    ['On cherche d’abord les fonctions principales.', 'La personne veut voir la zone sombre. Le produit met ces <b>deux</b> milieux en relation : c’est FP1, sa raison d’être.', 1, ['FP1']],
    ['On continue avec les autres paires.', 'Le produit aura besoin d’énergie, et c’est la personne qui la redonne. Encore deux milieux : c’est FP2.', 1, ['FP2']],
    ['On passe aux contraintes.', 'Chaque milieu qui reste impose une condition au produit. Un seul milieu à la fois : la main, puis la pluie.', 1, ['FC1', 'FC2']],
    ['On finit par les règles et l’argent.', 'La sécurité et le budget ne sont pas des objets, mais ils imposent aussi leur condition.', 1, ['FC3', 'FC4']],
    ['On relit.', 'Chaque milieu est relié au moins une fois. Un milieu sans trait veut dire deux choses : une fonction manque, ou ce milieu est inutile.', 1, []]
  ];
  let ph = 'fabriquer', D = null, sel = null, n = 0; const vie = s.mode === 'vie', pas = s.mode === 'pas', F = () => (vie ? PH[ph][1] : X.fonctions);
  b.innerHTML = (vie ? bascule(Object.entries(PH).map(([k, v]) => [k, v[0]]), ph, 'Moment de la vie du produit') : '') + (pas ? '<div class="pas" role="status"></div>' : '') + '<div class="pv"></div><ul class="liste-t"></ul>' + (vie ? '<p class="note"></p>' : '');
  const liste = () => { const vus = PAS.slice(0, n + 1).flatMap(x => x[3]); $('.liste-t', b).innerHTML = F().map(f => pas ? `<li class="${vus.includes(f.c) ? '' : 'absent'}"><div>${code(f.c)}<span>${txt(f.t)}</span></div></li>` : `<li><button data-f="${f.c}" aria-pressed="${f.c === sel}">${code(f.c)}<span>${txt(f.t)}${f.c === sel ? `<small>${txt(phrase(f))}</small>` : ''}</span></button></li>`).join(''); };
  const dessine = () => { if (D) D.stop(); const d = $('.pv', b); d.innerHTML = ''; const M = {}; F().forEach(f => f.m.forEach(m => { M[m] = X.milieux[m]; })); D = DIA.pieuvre(d, { produit: 'Produit', milieux: M, fonctions: F() }); };
  const etape = neuf => { const p = PAS[n]; $('.pas', b).innerHTML = `<p><b>${n + 1}. ${txt(p[0])}</b><br>${txt(p[1])}</p><div class="btns"><button class="btn" data-p="-1"${n ? '' : ' disabled'}>Précédent</button><button class="btn plein" data-p="1">${n < PAS.length - 1 ? 'Suivant' : 'Revoir'}</button></div>`; D.montre({ vus: PAS.slice(0, n + 1).flatMap(x => x[3]), milieux: !!p[2], neufs: neuf ? p[3] : [] }); liste(); };
  dessine(); if (pas) etape(0); else liste(); if (vie) $('.note', b).innerHTML = txt(PH[ph][2]);
  b.onclick = e => {
    const seg = e.target.closest('[data-s]'), f = e.target.closest('[data-f]'), p = e.target.closest('[data-p]');
    if (seg) { ph = seg.dataset.s; sel = null; presse(b, 'data-s', ph); dessine(); liste(); $('.note', b).innerHTML = txt(PH[ph][2]); }
    else if (p) { const v = n; n = (n + +p.dataset.p + PAS.length) % PAS.length; etape(n > v); const t = $(`[data-p="${p.dataset.p}"]`, b); (t.disabled ? $('.plein', b) : t).focus({ preventScroll: true }); }
    else if (f && !pas) { sel = sel === f.dataset.f ? null : f.dataset.f; D.montre({ sel }); liste(); if (f.tagName === 'BUTTON') foyer(b, `button[data-f="${f.dataset.f}"]`); }
  };
  return () => D.stop();
};

/* une fonction, son critère, son niveau, sa limite, sa flexibilité, et l'image de la mesure */
O.fonctions = b => {
  let i = 0, j = 0; const d = () => {
    const f = X.fonctions[i], k = f.k[Math.min(j, f.k.length - 1)], cl = { F0: 'Nulle : ce niveau ne se discute pas.', F1: 'Faible : on négocie un peu, jusqu’à la limite.', F2: 'Moyenne : le client accepte d’en parler, surtout si le prix baisse.' }[k[3]];
    b.innerHTML = `<div class="onglets" role="group" aria-label="Fonction">${X.fonctions.map((g, n) => `<button data-i="${n}" aria-pressed="${n === i}">${code(g.c)}</button>`).join('')}</div><div class="mesure">${img(k[4])}<p class="ft">${txt(f.t)}</p></div>${f.k.length > 1 ? bascule(f.k.map((x, n) => [String(n), `Critère ${n + 1}`]), String(Math.min(j, f.k.length - 1)), 'Critère') : ''}<dl class="quatre"><div><dt>Critère</dt><dd>${txt(k[0])}</dd><dd class="d">Ce qu’on mesure ou qu’on observe.</dd></div><div><dt>Niveau</dt><dd>${txt(k[1])}</dd><dd class="d">La valeur attendue.</dd></div><div><dt>Limite d’acceptation</dt><dd>${txt(k[2])}</dd><dd class="d">${/aucune$/.test(k[2]) ? 'On ne descend pas sous le niveau.' : 'Passé cette limite, le client refuse.'}</dd></div><div><dt>Flexibilité</dt><dd>${k[3]}</dd><dd class="d">${cl}</dd></div></dl>${INV}`;
  }; d();
  b.onclick = e => { const a = e.target.closest('[data-i]'), c = e.target.closest('[data-s]'); if (a) { i = +a.dataset.i; j = 0; d(); foyer(b, `[data-i="${i}"]`); } else if (c) { j = +c.dataset.s; d(); foyer(b, `[data-s="${j}"]`); } };
};

/* la flexibilité : la lampe est posée sur une balance, et le cadran montre ce que le client accepte */
O.jauge = b => {
  const N = 100, m0 = 60, m1 = 180, tx = .02, C = { F0: [100, 'nulle', 'Le niveau est impératif : 100 g, et pas un de plus.'], F1: [105, 'faible', 'On peut négocier un peu, jusqu’à 105 g.'], F2: [130, 'moyenne', 'On peut négocier jusqu’à 130 g, contre une baisse du prix.'], F3: [180, 'forte', 'Le client écoute toute proposition.'] }; let h = 115, c = 'F2';
  const ang = v => -130 + (v - m0) / (m1 - m0) * 260, pt = (v, r) => { const a = (ang(v) - 90) * Math.PI / 180; return `${(160 + Math.cos(a) * r).toFixed(1)} ${(178 + Math.sin(a) * r).toFixed(1)}`; }, arc = (u, v, k) => v > u ? `<path class="${k}" d="M${pt(u, 51)}A51 51 0 ${ang(v) - ang(u) > 180 ? 1 : 0} 1 ${pt(v, 51)}"/>` : '';
  const { tr, lampe, f, b: rect, c: rond, t } = DESSIN, grad = [60, 80, 100, 120, 140, 160, 180].map(v => `<path class="t" d="M${pt(v, 59)}L${pt(v, 62.5)}" stroke-width="1.6"/><text x="${pt(v, 72.5).split(' ')[0]}" y="${+pt(v, 72.5).split(' ')[1] + 4.2}" class="z" text-anchor="middle" font-size="12.5" font-weight="600" fill="#4f5a70">${v}</text>`).join('');
  b.innerHTML = `${bascule(Object.keys(C).map(k => [k, k]), c, 'Classe de flexibilité')}<p class="lg" id="j-c"></p><svg class="pic cadran" viewBox="38 -4 244 290" aria-hidden="true">${tr('translate(85 -32) scale(2.35)', lampe())}${rect('m', 62, 72, 196, 9, 3)}${rect('m', 146, 81, 28, 12, 1)}${f('b', 'M76 92h168q6 0 7 6l18 178q0 8-8 8H59q-8 0-8-8L69 98q1-6 7-6z')}${rond('#fff', 160, 178, 85.5)}<g id="j-z" class="z"></g>${grad}<g id="j-a" class="aiguille"><path d="M156 178l4-48 4 48z" fill="#141c2b" class="z"/></g>${rond('j', 160, 178, 8)}<text id="j-m" x="160" y="225" class="z" text-anchor="middle" font-size="21" font-weight="700" fill="#141c2b"></text></svg><ul class="legende"><li class="l-ok">accepté</li><li class="l-mi">à négocier</li><li class="l-no">refusé</li></ul>${curseur('j-h', 'Masse de la lampe', m0, m1, 1, h, v => v + ' g')}<p class="verdict" role="status"></p>${INV}`;
  const d = () => {
    const [l, n, t] = C[c]; $('#j-c', b).innerHTML = txt(`<b>Flexibilité ${n}.</b> ${t}`); $('#j-z', b).innerHTML = arc(m0, N, 'a-ok') + arc(N, l, 'a-mi0') + arc(N, l, 'a-mi') + arc(l, m1, 'a-no'); $('#j-a', b).style.transform = `rotate(${ang(h)}deg)`; $('#j-m', b).textContent = $('#j-h-o', b).textContent = h + '\u00a0g';
    const v = $('.verdict', b); v.innerHTML = h <= N ? oui + '<b>Accepté.</b> Le niveau demandé est tenu.' : h <= l ? reste + txt(`<b>À négocier.</b> Il y a ${h - N} g de trop. ${c === 'F2' ? `Avec un taux d’échange de 0,02 € par gramme, le prix accepté baisse de ${num((h - N) * tx, 2)} €.` : c === 'F3' ? 'On explique au client ce qu’il y gagne.' : 'On demande l’accord du client par écrit.'}`) : non + txt(`<b>Refusé.</b> La limite est ${l} g : au-delà, le besoin n’est plus satisfait.`);
  }; d();
  b.oninput = e => { h = +e.target.value; d(); }; b.onclick = e => { const t = e.target.closest('[data-s]'); if (t) { c = t.dataset.s; presse(b, 'data-s', c); d(); } };
};

/* FAST : toucher une ligne met en avant la fonction, sa solution et sa pièce, et la lit dans les deux sens */
O.fast = b => {
  const L = X.fast.lignes; let i = -1; b.innerHTML = '<div class="fa"></div><div class="lu" role="status"></div><div class="btns"><button class="btn" data-p="-1">Ligne précédente</button><button class="btn plein" data-p="1">Ligne suivante</button></div>'; const D = DIA.fast($('.fa', b), X.fast);
  const d = () => { D.montre(i); const l = L[i], bas = l && l[0][0].toLowerCase() + l[0].slice(1); $('.lu', b).innerHTML = l ? `<p><b class="fp">Comment</b> ${txt(`${bas} ? Avec ${l[3]}.`)}</p><p><b class="fp">Pourquoi</b> ${txt(`${l[3]} ? Pour ${bas}.`)}</p>` : `<p>${txt('Touche une ligne du schéma : elle se lit dans les deux sens, et sa pièce ressort sur la lampe.')}</p>`; }; d();
  b.onclick = e => { const p = e.target.closest('[data-p]'), a = e.target.closest('[data-i]'); if (p) { i = i < 0 ? (p.dataset.p > 0 ? 0 : L.length - 1) : (i + +p.dataset.p + L.length) % L.length; d(); } else if (a) { i = i === +a.dataset.i ? -1 : +a.dataset.i; d(); } }; return () => D.stop();
};

/* construire un FAST : le même petit schéma, un peu plus complet à chaque temps */
O.quatreTemps = (b, s) => {
  const bl = (x, y, w, k, on = 1) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="6" class="${k}${on ? '' : ' vague'}"/>`, li = (d, k = 'fil') => `<path d="${d}" class="${k}"/>`, Y = [6, 42, 78], im = (n, y) => `<g transform="translate(176 ${y - 1}) scale(.44)" class="pic">${PIC[n]}</g>`;
  const mini = n => `<svg class="mini" viewBox="0 0 220 112" aria-hidden="true"><g class="dg">${n > 0 ? li('M28 55H44M44 19V91M44 19H56M44 55H56M44 91H56') + Y.map(y => bl(56, y, 78, 'm-blu')).join('') + li(Y.map(y => `M68 ${y + 10}h52M68 ${y + 17}h32`).join(''), 'm-txt') : ''}${n > 1 ? li('M134 19h26M134 55h26M134 91h26') + Y.map(y => bl(160, y, 60, 'm-amb')).join('') + ['pile', 'led', 'reflecteur'].map((p, i) => im(p, Y[i])).join('') : ''}<rect x="2" y="6" width="26" height="98" rx="6" class="pil"/><text transform="translate(20 55) rotate(-90)" text-anchor="middle" class="t blanc" font-size="14" font-weight="700">FP1</text></g></svg>`;
  b.innerHTML = `<ol class="temps">${s.L.map((x, i) => `<li><div>${mini(Math.min(i, 2))}<p class="sens">${['', 'Comment ?', 'Comment ?', 'Pourquoi ?'][i] ? txt(['', 'Comment ?', 'Comment ?', 'Pourquoi ?'][i]) + fleche(i === 3 ? 'M23 10H3M9 4l-7 6 7 6' : undefined) : ''}</p></div><div><h3>${i + 1}. ${txt(x[0])}</h3><p>${txt(x[1])}</p></div></li>`).join('')}</ol>`;
};

/* AMDEC : de la cause à l'effet, pièce par pièce. s = { L: [[pièce, image, cause, panne, effet]] } */
O.pannes = (b, s) => { b.innerHTML = `<ul class="pannes">${s.L.map(x => `<li>${img(x[1])}<div><h3>${x[0]}</h3><ol>${['Cause', 'Panne', 'Effet'].map((t, i) => `<li><small>${t}</small>${txt(x[2 + i])}</li>`).join('')}</ol></div></li>`).join('')}</ul>`; };

/* le cahier des charges, rubrique par rubrique. s = { L: [[rubrique, exemple, à y mettre, image]] } */
O.document = (b, s) => {
  let i = 0; const d = () => { const x = s.L[i]; b.innerHTML = `<div class="doc"><ol>${s.L.map((y, n) => `<li><button data-i="${n}" aria-pressed="${n === i}">${y[0]}</button></li>`).join('')}</ol><article role="status"><header><small>Cahier des charges fonctionnel</small><small>${i + 1}/${s.L.length}</small></header><div class="corps">${pic(x[3])}<div><h3>${x[0]}</h3><p>${txt(x[1])}</p></div></div><p class="mettre"><b>À y mettre</b>${txt(x[2])}</p></article></div>${INV}`; }; d();
  b.onclick = e => { const t = e.target.closest('[data-i]'); if (t) { i = +t.dataset.i; d(); foyer(b, `[data-i="${i}"]`); } };
};

/* tri croisé : dix comparaisons, des points, des pourcentages */
const TC = ['FP1', 'FP2', 'FC1', 'FC2', 'FC4'], paires = TC.flatMap((a, i) => TC.slice(i + 1).map(c => [a, c]));
const poids = D => { const P = Object.fromEntries(TC.map(c => [c, 0])); Object.values(D).forEach(([g, n]) => { P[g] += n; }); return [P, Object.values(P).reduce((a, x) => a + x, 0)]; };
O.triCroise = b => {
  let D = { ...X.duels }, i = 0; const nom = c => X.fonctions.find(f => f.c === c).t, pt = n => `${n} point${n > 1 ? 's' : ''}`;
  const d = () => {
    const [a, c] = paires[i], k = a + '-' + c, r = D[k], [P, T] = poids(D), neuf = r === X.duels[k], change = paires.some(p => D[p.join('-')] !== X.duels[p.join('-')]);
    b.innerHTML = `<div class="deux"><table class="tc"><caption class="cache">Tri croisé : fonction gagnante et points de chaque comparaison</caption><tr><td></td>${TC.slice(1).map(x => `<th scope="col">${x}</th>`).join('')}</tr>${TC.slice(0, -1).map((x, l) => `<tr><th scope="row">${x}</th>${TC.slice(1).map((y, q) => { if (q < l) return '<td></td>'; const m = paires.findIndex(p => p[0] === x && p[1] === y), g = D[x + '-' + y]; return `<td><button data-d="${m}" aria-pressed="${m === i}" class="${coul(g[0])}" aria-label="${x} contre ${y} : ${g[0]}, ${pt(g[1])}"><b>${g[0]}</b><span>${'●'.repeat(g[1])}</span></button></td>`; }).join('')}</tr>`).join('')}</table>
    <ul class="barres" aria-label="Poids de chaque fonction">${TC.map(x => { const v = P[x] / T * 100; return `<li>${code(x)}<i><s class="${coul(x)}" style="width:${v}%"></s></i><b>${num(v, v % 1 ? 1 : 0)}${'\u00a0'}%</b><small>${P[x]}${'\u00a0'}pt${P[x] > 1 ? 's' : ''}</small></li>`; }).join('')}</ul></div>
    <div class="duel" role="status"><p>${code(a)}<span>contre</span>${code(c)}</p><p><b>${r[0]} gagne, ${pt(r[1])}.</b> ${neuf ? txt(r[2]) : 'Vote modifié : les poids ont été recalculés.'}</p></div>
    <details class="regl"${change ? ' open' : ''}><summary>Modifier ce vote pour voir les poids bouger</summary><div class="cote">${[a, c].map(x => `<div>${code(x)}<p>${txt(nom(x))}</p><div class="pts" role="group" aria-label="Points pour ${x}">${[1, 2, 3].map(v => `<button data-g="${x}" data-n="${v}" aria-pressed="${r[0] === x && r[1] === v}">${v}</button>`).join('')}</div></div>`).join('')}</div>${change ? '<div class="btns"><button class="btn" data-z>Remettre les votes du groupe</button></div>' : ''}</details>${INV}`;
  }; d();
  b.onclick = e => { const g = e.target.closest('[data-g]'), q = e.target.closest('[data-d]'), z = e.target.closest('[data-z]'), ouvert = $('.regl', b).open; if (g) { const k = paires[i].join('-'), o = X.duels[k]; D[k] = o[0] === g.dataset.g && o[1] === +g.dataset.n ? o : [g.dataset.g, +g.dataset.n]; d(); $('.regl', b).open = true; foyer(b, `[data-g="${g.dataset.g}"][data-n="${g.dataset.n}"]`); } else if (q) { i = +q.dataset.d; d(); $('.regl', b).open = ouvert; foyer(b, `[data-d="${i}"]`); } else if (z) { D = { ...X.duels }; d(); $('.regl', b).open = true; foyer(b, '.regl summary'); } };
};

/* remue-méninges : les mêmes papiers, d'abord en vrac, ensuite triés ; ils se déplacent d'un rangement à l'autre. s = { L: [[idée, groupe, raison, image]], G: [noms des groupes] } */
O.idees = (b, s) => {
  let v = 'vrac'; const R = [-3, 2, -1.5, 3, -2, 1.5, 2.5, -2.5, 1, -1, 2], papier = (x, i) => `<li data-k="${i}" style="--r:${v === 'vrac' ? R[i % R.length] : 0}deg">${pic(x[3])}<b>${txt(x[0])}</b>${v === 'vrac' ? '' : `<span>${txt(x[2])}</span>`}</li>`;
  const d = () => { b.innerHTML = bascule([['vrac', '1. On produit'], ['tri', '2. On juge']], v, 'Temps du remue-méninges') + (v === 'vrac' ? `<ul class="idees">${s.L.map(papier).join('')}</ul><p class="note">${txt(`${s.L.length} idées en vrac. Personne ne dit encore si elles sont bonnes. Les plus folles restent dans la liste.`)}</p>` : `<div class="tas">${s.G.map((g, k) => `<section><h3>${txt(g)}</h3><ul class="idees tri">${s.L.map((x, i) => (x[1] === k ? papier(x, i) : '')).join('')}</ul></section>`).join('')}</div>`); }; d();
  const places = () => Object.fromEntries($$('[data-k]', b).map(e => { const r = e.getBoundingClientRect(); return [e.dataset.k, [r.left, r.top]]; }));
  b.onclick = e => { const t = e.target.closest('[data-s]'); if (!t || t.dataset.s === v) return; const A = places(); v = t.dataset.s; d(); foyer(b, `[data-s="${v}"]`); if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const Z = places(); $$('[data-k]', b).forEach((p, i) => { const k = p.dataset.k; p.animate([{ transform: `translate(${A[k][0] - Z[k][0]}px,${A[k][1] - Z[k][1]}px)` }, { transform: 'none' }], { duration: 650, delay: i * 25, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'backwards' }); }); };
};

/* tableau morphologique : une réponse par ligne ; un trait relie les choix et dessine l'architecture */
O.morpho = b => {
  const L = [
    ['Garder l’énergie', [['Pile', '', 'pile'], ['Batterie USB', 'FP2 : pendant une coupure, il faut une batterie externe déjà chargée.', 'batterie'], ['Manivelle', 'FC4 : des engrenages en plus, donc un coût plus élevé.', 'tourne'], ['Panneau solaire', 'FP2 : la nuit, on ne peut pas la recharger. Cette exigence est à F0.', 'panneau']]],
    ['Faire la lumière', [['LED', '', 'led'], ['Ampoule à filament', 'FP1 : elle change surtout le courant en chaleur. L’énergie part beaucoup plus vite.', 'ampoule'], ['Bâton lumineux', 'FP1 : une fois lancé, il ne s’éteint plus et ne sert qu’une fois.', 'baton']]],
    ['Diriger la lumière', [['Réflecteur', '', 'reflecteur'], ['Lentille', '', 'lentille'], ['Globe', 'FP1 : la lumière part dans tous les sens, donc il en arrive moins à 2 m.', 'globe']]],
    ['La tenir', [['Tube dans la main', '', 'tube'], ['Bandeau sur la tête', 'FC1 : elle ne se tient plus dans la main. À proposer au client comme variante.', 'frontale'], ['Crochet', '', 'crochet']]]
  ], c = [0, 0, 0, 0], total = L.reduce((a, l) => a * l[1].length, 1), idees = L.reduce((a, l) => a + l[1].length, 0);
  b.innerHTML = `<div class="morpho"><svg aria-hidden="true"><path/></svg>${L.map((l, i) => `<div role="group" aria-label="${l[0]}"><b>${l[0]}</b>${l[1].map((o, j) => `<button data-i="${i}" data-j="${j}">${pic(o[2])}<span>${o[0]}</span></button>`).join('')}</div>`).join('')}</div><p class="note">${txt(`${L.map(l => l[1].length).join(' × ')} = <b>${total} combinaisons</b> avec seulement ${idees} idées.`)}</p><div class="dessous" role="status"></div>`;
  const trait = () => { const m = $('.morpho', b), o = m.getBoundingClientRect(), P = c.map((v, i) => { const r = $(`[data-i="${i}"][data-j="${v}"]`, b).getBoundingClientRect(); return [r.left - o.left + r.width / 2, r.top - o.top, r.bottom - o.top]; }); $('svg path', m).setAttribute('d', P.slice(1).map((q, i) => `M${P[i][0]} ${P[i][2]}C${P[i][0]} ${(P[i][2] + q[1]) / 2 + 8} ${q[0]} ${(P[i][2] + q[1]) / 2 - 8} ${q[0]} ${q[1]}`).join('')); };
  const d = () => { const w = c.map((v, i) => L[i][1][v][1]).filter(Boolean); $$('[data-j]', b).forEach(t => t.setAttribute('aria-pressed', c[t.dataset.i] === +t.dataset.j)); $('.dessous', b).innerHTML = `<p><b>${c.map((v, i) => (i ? L[i][1][v][0].replace(/^(?!LED)./, m => m.toLowerCase()) : L[i][1][v][0])).join(' + ')}</b></p>${w.length ? `<ul>${w.map(x => `<li>${txt(x.replace(/F[PC]\d/g, m => code(m)))}</li>`).join('')}</ul>` : `<p>${oui}Aucune fonction n’est mise en difficulté : cette combinaison mérite une esquisse.</p>`}`; trait(); }; d();
  b.onclick = e => { const t = e.target.closest('[data-j]'); if (t) { c[t.dataset.i] = +t.dataset.j; d(); } }; const ro = new ResizeObserver(trait); ro.observe($('.morpho', b)); return () => ro.disconnect();
};

/* TRIZ : la contradiction entre la lumière et la durée. E : énergie utile d'une pile AA, hypothèse du cours */
O.contradiction = b => {
  const E = 2, { tr, lampe, b: rect } = DESSIN; let P = .4;
  b.innerHTML = `<svg class="pic scene-n" viewBox="0 0 400 190" aria-hidden="true"><rect width="400" height="190" rx="16" fill="#0b2a5b" class="z"/><path d="M0 178H400" class="z" style="stroke:#1c4b94;stroke-width:24" transform="translate(0 12)"/><path id="tz-r" d="M150 74L400 0V178H376L150 116z" class="z" fill="url(#tz-g)"/><path d="M276 178v-36h30v-36h30V70h30V34h34v144z" class="z" fill="#1c4b94"/><g class="z" id="tz-e"><path d="M276 178v-36h30v-36h30V70h30V34h34v144z" fill="#ffe27a" opacity=".55"/><path d="M276 178v-36h30v-36h30V70h30V34h34" fill="none" class="arete"/></g><defs><linearGradient id="tz-g"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#ffe27a" stop-opacity=".45"/></linearGradient></defs>${tr('translate(12 15) scale(2.5)', lampe())}<g transform="translate(24 146)">${rect('#0a1f45', 0, 0, 96, 30, 5, 'style="stroke:#cfd8e6"')}${rect('#cfd8e6', 97, 9, 6, 12, 1, 'class="z"')}<rect id="tz-p" x="4" y="4" height="22" rx="2" class="z"/></g></svg><div class="cad"><div><span>Lumière</span><i><s id="tz-a"></s></i></div><div><span>Durée</span><i><s id="tz-b"></s></i></div></div>${curseur('tz', 'Puissance de la lampe', .1, 1, .05, P, () => '')}<p class="dessous" role="status" id="tz-v"></p><p class="note">${txt('Hypothèse : une pile AA donne environ 2 Wh utiles. Durée = énergie ÷ puissance. On suppose aussi que la lumière augmente comme la puissance.')}</p>`;
  const d = () => { const h = E / P, q = Math.min(1, h / 20); $('#tz-r', b).style.opacity = .08 + P * .86; $('#tz-e', b).style.opacity = .06 + P * .94; $('#tz-p', b).setAttribute('width', 8 + q * 80); $('#tz-p', b).setAttribute('fill', h < 3 ? '#ff6b57' : h < 4.95 ? '#ffc53d' : '#57b37f'); $('#tz-a', b).style.width = P * 100 + '%'; $('#tz-b', b).style.width = q * 100 + '%'; $('#tz-o', b).textContent = num(P, 2) + '\u00a0W'; $('#tz-v', b).innerHTML = txt(`2 Wh ÷ ${num(P, 2)} W = <b>${num(h, 1)} h</b>. ${h < 3 ? 'Beaucoup de lumière, mais la lampe tombe sous la limite de 3 h.' : h < 4.95 ? 'La lumière augmente, mais on passe sous les 5 h demandées.' : h < 8 ? 'Les 5 h sont tenues. On aimerait plus de lumière sans les perdre.' : 'La lampe dure longtemps, mais elle éclaire peu.'}`); }; d();
  b.oninput = e => { P = +e.target.value; d(); };
};

/* une liste à gauche, la lampe éclatée à droite : les pièces concernées restent, les autres s'effacent. s = { L: [[titre, texte, pièces]] } ou { nom: 1 } pour la nomenclature */
O.pieces = (b, s) => {
  let i = -1; const L = s.nom ? X.nomenclature.map(x => [x[1], `${x[3]}, ${x[4]} g`, x[2], x[0]]) : s.L;
  b.innerHTML = `<div class="cote-lampe${s.nom ? ' nom' : ''}"><ol>${L.map((x, n) => `<li><button data-i="${n}" aria-pressed="false">${x[3] ? `<i>${x[3]}</i>` : ''}<span><b>${txt(x[0])}</b><small>${txt(x[1])}</small></span></button></li>`).join('')}</ol><div class="ec"></div></div>${s.pied ? `<p class="note">${txt(s.pied)}</p>` : ''}${s.nom ? INV : ''}`;
  const D = DIA.lampe($('.ec', b), { h: () => Math.max(460, $('ol', b).offsetHeight + 24), reperes: s.nom ? X.nomenclature.map(x => [x[0], x[2][0]]) : [] });
  b.onclick = e => { const t = e.target.closest('[data-i]'), p = e.target.closest('[data-pc],[data-r]'); if (!t && !p) return; const n = t ? +t.dataset.i : L.findIndex(x => x[2].includes(p.dataset.pc || p.dataset.r)); i = n === i ? -1 : n; $$('button[data-i]', b).forEach((q, k) => q.setAttribute('aria-pressed', k === i)); D.montre(i < 0 ? [] : L[i][2]); };
  return () => D.stop();
};

/* la lampe en coupe : cinq endroits où deux pièces se touchent, et une loupe sur l'endroit choisi. Cotes en mm, axe horizontal, tête à droite */
O.coupe = b => {
  let i = 2; const J = X.jeux, Z = [[15, -7.4], [23, -4.6], [62, -7.35], [91.4, -11.4], [92.6, -12.55]], G = [7.5, 7, 11, 11, 11];
  const deux = d => d + ' ' + d.replace(/([MLHVA ])(-?[\d.]+) (-?[\d.]+)/g, (m, a, x, y) => `${a}${x} ${-y}`), P = (k, ...pts) => pts.map(s => [s, s.map(([x, y]) => [x, -y])]).flat().map(s => `<path class="${k}" d="M${s.map(q => q.join(' ')).join('L')}Z"/>`).join('');
  const filet = Array.from({ length: 7 }, (_, n) => [12 + n * .86, n % 2 ? 7.1 : 7.9]);
  const dessin = [
    P('cp h1', [[12, 9.5], [70, 9.5], [78, 14], [90, 14], [90, 12.3], [78, 12.3], [78, 10.7], [73.5, 10.7], [73.5, 7.5], [18, 7.5], ...filet.slice().reverse()]),
    P('cp h2', [[0, 9.2], [.8, 10], [12, 10], ...filet, [18, 7.1], [18, 5.9], [14, 5.9], [14, 0], [0, 0]]),
    '<rect class="cp pi" x="23" y="-7" width="48.6" height="14.5" rx=".8"/><rect class="cp pm" x="62" y="-7" width="9.6" height="14.5" rx=".8"/><rect class="cp pm" x="71.6" y="-2.4" width="1.9" height="5.3" rx=".4"/><text x="43" y="3" class="aa">AA</text>',
    '<path class="cr1" d="M14.4-5l2.1 10.2 2.1-10.2 2.1 10.2 2-10.2"/><path class="cr2" d="M14.4-5l2.1 10.2 2.1-10.2 2.1 10.2 2-10.2"/>',
    '<rect class="cp ve" x="73.5" y="-10.5" width="2.6" height="21" rx=".3"/><path class="cp lu" d="M76.1-3.2q2.9 0 2.9 3.2t-2.9 3.2z"/>', P('cp me', [[78.4, 4.4], [90, 12], [90, 11], [78.4, 3.4]]),
    P('cp ca', [[90, 12.2], [91.6, 12.2], [91.6, 10.6], [90, 10.6]]), '<rect class="cp gl" x="91.6" y="-12.25" width="2" height="25" rx=".2"/>', P('cp h2', [[85, 15], [98, 15], [98, 11.4], [93.7, 11.4], [93.7, 12.75], [90.2, 12.75], [90.2, 14.05], [85, 14.05]]),
    '<path class="cp ca" d="M43-9.5v-1.2q0-1 1-1h10q1 0 1 1v1.2z"/><path class="cp me" d="M46-9.5h6v2h-6z"/>'].join('');
  b.innerHTML = `<div class="cp-v"></div><div class="inter" role="group" aria-label="Interface">${J.map((x, n) => `<button data-i="${n}" aria-pressed="${n === i}">${n + 1}</button>`).join('')}</div><div class="loupe"><svg viewBox="-100 -100 200 200" aria-hidden="true"><defs><clipPath id="cp-c"><circle r="94"/></clipPath></defs><circle r="97" class="lo-f"/><g clip-path="url(#cp-c)"><g id="cp-z"></g></g><circle r="95" class="lo-c"/></svg><div role="status"></div></div>${INV}`;
  const motifs = '<defs><pattern id="cp-h1" width="1.7" height="1.7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="1.7" height="1.7" class="h-f"/><path d="M0 0V1.7" class="h-l"/></pattern><pattern id="cp-h2" width="1.4" height="1.4" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="1.4" height="1.4" class="h-f"/><path d="M0 0V1.4" class="h-l"/></pattern></defs>';
  const reperes = Z.map(([x, y], n) => { const X = [8, 27, 58, 82, 101][n], Y = -23; return `<g data-i="${n}" class="rp"><path d="M${X} ${Y + 3.4}L${x} ${y}"/><circle cx="${x}" cy="${y}" r=".9" class="p"/><circle cx="${X}" cy="${Y}" r="4.2"/><text x="${X}" y="${Y + 1.7}">${n + 1}</text></g>`; }).join('');
  $('.cp-v', b).innerHTML = `<svg viewBox="-4 -28.5 111 46" role="img" aria-label="Lampe de poche en coupe : bouchon, ressort, pile, corps, LED, réflecteur, joint, vitre et bague.">${motifs}<g id="cp-d">${dessin}</g><path d="M-3 0H37.5M48.5 0H103" class="axe"/>${reperes}</svg>`; $('#cp-z', b).innerHTML = dessin;
  const d = () => { const x = J[i]; $$('[data-i]', b).forEach(t => { const on = +t.dataset.i === i; t.tagName === 'BUTTON' ? t.setAttribute('aria-pressed', on) : t.classList.toggle('on', on); }); $('#cp-z', b).style.transform = `scale(${G[i]}) translate(${-Z[i][0]}px,${-Z[i][1]}px)`; $('.loupe [role]', b).innerHTML = `<h3>${x[0]}</h3><p class="cot">${txt(x[1])}</p><p>${txt(x[3])}</p>`; }; d();
  b.onclick = e => { const t = e.target.closest('[data-i]'); if (t) { i = +t.dataset.i; d(); } };
};

/* combien de temps dure une protection. s = { L: [[nom, ce qu'elle couvre, exemple, image, début ferme, fin possible, texte de durée]], note } */
O.durees = (b, s) => { b.innerHTML = `<ul class="durees">${s.L.map(x => `<li>${img(x[3])}<div><h3>${x[0]}</h3><p>${txt(x[1])}</p><p class="ex">${txt(x[2])}</p><div class="dur"><i style="width:${x[4] * 4}%"></i>${x[5] ? `<i class="plus-loin${x[5] > 25 ? ' inf' : ''}" style="width:${(Math.min(25, x[5]) - x[4]) * 4}%"></i>` : ''}</div><b>${txt(x[6])}</b></div></li>`).join('')}</ul><p class="note">${txt(s.note)}</p>`; };

/* durée d'un brevet : 20 ans après le dépôt, sous le dessin du brevet de 1899 */
O.brevet = b => {
  const an = new Date().getFullYear(), D = 1980, F = an + 20; let v = an - 8; const p = x => (x - D) / (F - D) * 100, { b: rect, f, t, c: rond, e } = DESSIN;
  const pile = x => rect('b', x, 41, 62, 38, 3) + rect('m', x + 62, 52, 5, 16, 1), mots = [[74, 'Piles bout à bout', 74], [178, 'Ampoule', 183], [258, 'Réflecteur', 224]];
  b.innerHTML = `<figure class="vieux"><svg class="pic" viewBox="0 0 300 146" role="img" aria-label="Schéma de la lampe du brevet de 1899 : un tube avec des piles bout à bout, une ampoule et un réflecteur.">${f('w', 'M10 34H190V86H10z')}${rect('#fff', 16, 40, 170, 40, 2)}${pile(20)}${pile(90)}${f('m', 'M190 34L236 20V100L190 86z')}${f('#fff', 'M192 44L230 31V89L192 76z')}${f('#fff6c9', 'M190 52q18-4 18 8t-18 8z')}${t('M190 56l8 3-8 3', 'style="stroke:#e2762d"')}${rect('m', 160, 52, 30, 16, 2)}${rect('m', 234, 18, 8, 84, 2)}<g class="z" fill="#ffe27a" opacity=".55"><path d="M242 26L300 6V114L242 94z"/></g>${mots.map(m => `<path class="t l" d="M${m[2]} ${m[0] === 178 ? 62 : 80}L${m[0]} 118" stroke-width="1.4"/><text x="${m[0]}" y="134" class="z mot" text-anchor="middle" font-size="14" font-weight="600">${m[1]}</text>`).join('')}</svg><figcaption>${txt('Schéma simplifié de la lampe décrite dans le brevet de 1899.')}</figcaption></figure><div class="frise" aria-hidden="true"><i class="prot"></i><u class="auj" style="left:${p(an)}%"><span>${an}</span></u><div>${[1980, 1990, 2000, 2010, 2020, 2030, 2040].filter(x => x <= F).map(x => `<small style="left:${p(x)}%">${x}</small>`).join('')}</div></div>${curseur('br', 'Année de dépôt', D, an, 1, v, x => x)}<p class="verdict" role="status"></p>`;
  const d = () => { const f = v + 20, q = $('.verdict', b), i = $('.prot', b); i.style.left = p(v) + '%'; i.style.width = 20 / (F - D) * 100 + '%'; i.textContent = `${v}–${f}`; i.classList.toggle('libre', f < an); $('#br-o', b).textContent = v; q.innerHTML = f < an ? oui + txt(`<b>Libre depuis ${f}</b> au plus tard. Tout le monde peut reprendre l’idée.`) : non + txt(`<b>Peut-être protégé jusqu’en ${f}.</b> On lit les revendications, et on vérifie si le brevet est encore en vigueur en France.`); }; d();
  b.oninput = e => { v = +e.target.value; d(); };
};

/* normes citées par le référentiel, avec leur état */
O.normes = (b, s) => { b.innerHTML = `<ul class="normes">${NORMES.filter(n => !s.court || n[5]).map(n => `<li class="${n[1]}"><b>${n[0]}</b><span class="etat">${n[1] === 'vig' ? oui : n[1] === 'ann' ? non : reste}${n[2]}</span><p>${txt(n[3])}</p><p class="cite">${txt(n[4])}</p></li>`).join('')}</ul><p class="note">${txt('États relevés le 23 décembre 2026 sur la boutique AFNOR et le site de l’ISO. Refais la vérification le jour où tu écris ton rapport.')}</p>`; };

/* valeur = service ÷ coût, sur quatre changements. s = { L: [[changement, image, service, coût, valeur (1 ou -1)]] } ; service et coût : [texte, sens] */
O.rapport = (b, s) => { const g = n => `<svg class="sens-${n > 0 ? 'h' : n < 0 ? 'b' : 'e'}" viewBox="0 0 24 24" aria-hidden="true"><path d="${n > 0 ? 'M12 20V4M5 11l7-7 7 7' : n < 0 ? 'M12 4v16M5 13l7 7 7-7' : 'M4 9h16M4 15h16'}"/></svg>`; b.innerHTML = `<ul class="rapport">${s.L.map(x => `<li>${img(x[1])}<h3>${txt(x[0])}</h3><dl><div><dt>Service</dt><dd>${g(x[2][1])}${x[2][0]}</dd></div><div><dt>Coût</dt><dd>${g(x[3][1])}${x[3][0]}</dd></div><div class="${x[4] > 0 ? 'haut-v' : 'bas-v'}"><dt>Valeur</dt><dd>${g(x[4])}${x[4] > 0 ? 'Elle augmente' : 'Elle baisse'}</dd></div></dl></li>`).join('')}</ul>`; };

/* analyse de la valeur : part du coût contre part de l'importance, et quatre idées d'économie à essayer */
O.valeur = b => {
  const N = X.nomenclature, [P, T] = poids(X.duels), ici = new Set(), I = [
    ['Supprimer le décor gravé', 'FC1', X.gravure, 1, 'Le décor n’aide ni à tenir la lampe, ni à éclairer. <b>La valeur augmente.</b>'], ['Faire le corps en plastique', 'FC1', .7, 0, 'Le service semble le même, mais il faut le prouver : la lampe est-elle encore solide ? <b>À vérifier avant d’adopter.</b>'],
    ['Retirer le réflecteur', 'FP1', .4, -1, 'La lumière part de tous les côtés. La fonction la plus importante est touchée. <b>La valeur baisse.</b>'], ['Retirer le joint', 'FC2', .2, -1, 'L’eau entre dans la lampe : FC2 n’est plus tenue. Même à 0 % d’importance, une fonction demandée doit être tenue. <b>La valeur baisse.</b>']];
  const base = { FP1: 0, FP2: 0, FC1: X.gravure, FC2: 0 }; N.forEach(x => { base[x[6]] += x[5]; }); const t0 = Object.values(base).reduce((a, x) => a + x, 0), NO = { FP1: ['Éclairer', 'led'], FP2: ['Redonner de l’énergie', 'pile'], FC1: ['Tenir dans une main', 'main'], FC2: ['Résister à la pluie', 'joint'] }; let dernier = null;
  b.innerHTML = `<div class="val">${Object.keys(base).map(c => `<div class="vl">${img(NO[c][1])}<div><p>${code(c)} ${NO[c][0]}</p><div><span>Importance</span><i><s data-v="${c}"></s></i><b></b></div><div><span>Coût</span><i><s data-c="${c}" class="amb"></s></i><b></b></div></div></div>`).join('')}</div><div class="chiffres"></div><fieldset class="econ"><legend>Quatre idées pour dépenser moins</legend>${I.map((x, n) => `<label><input type="checkbox" data-n="${n}"><span>${x[0]}</span><b>−${num(x[2], 2)}${'\u00a0'}€</b></label>`).join('')}</fieldset><div class="dessous" role="status"></div>${INV}`;
  const d = () => {
    const C = { ...base }; ici.forEach(n => { C[I[n][1]] -= I[n][2]; }); const t = Object.values(C).reduce((a, x) => a + x, 0), pose = (e, v) => { e.style.width = v + '%'; e.parentNode.nextElementSibling.textContent = num(v) + '\u00a0%'; };
    Object.keys(C).forEach(c => { pose($(`[data-v="${c}"]`, b), P[c] / T * 100); pose($(`[data-c="${c}"]`, b), C[c] / t * 100); });
    $('.chiffres', b).innerHTML = txt(`<b>${num(t, 2)} €</b><span>${ici.size ? `au lieu de ${num(t0, 2)} €` : 'FC1 pèse 10 % en importance et prend 34 % du coût : c’est là qu’il faut chercher.'}</span>`);
    $('.dessous', b).innerHTML = `<p>${txt(dernier === null ? 'Coche une idée : les barres se recalculent, et le texte dit ce qu’on gagne et ce qu’on perd.' : `<b>${I[dernier][0]}.</b> ${I[dernier][4]}`)}</p>`;
  }; d();
  b.onchange = e => { const n = +e.target.dataset.n; e.target.checked ? ici.add(n) : ici.delete(n); dernier = e.target.checked ? n : ici.size ? [...ici].pop() : null; d(); };
};

/* éliminer avant de noter. s = { L: [[solution, image, exigence du cahier des charges, gardée ou non, suite du verdict]] } */
O.filtre = (b, s) => { b.innerHTML = `<ul class="filtre">${s.L.map(x => `<li class="${x[3] ? 'garde' : 'sort'}">${img(x[1])}<div><h3>${txt(x[0])}</h3><p>${txt(x[2])}</p><p class="vd">${x[3] ? oui + 'Gardée' : non + 'Éliminée'}${txt(x[4] || '')}</p></div></li>`).join('')}</ul>`; };

/* matrice de choix : poids réglables, notes expliquées */
O.matrice = b => {
  const [P] = poids(X.duels), w = { ...P }, L = X.solutions; let ex = [0, 'FP1'];
  const J = { FP1: 10, FP2: 1, FC1: 5, FC2: 1, FC4: 1 };
  b.innerHTML = `${bascule([['groupe', 'Lampe de secours'], ['jour', 'Lampe de tous les jours']], 'groupe', 'Besoin étudié')}<div class="mat"></div><p class="dessous" role="status"></p><details class="regl"><summary>Régler chaque poids</summary><div class="petits">${TC.map(c => curseur('w-' + c, 'Poids de ' + code(c), 0, 10, 1, w[c], v => v)).join('')}</div></details>${INV}`;
  const score = s => { const T = TC.reduce((a, c) => a + w[c], 0); return T ? TC.reduce((a, c) => a + w[c] * s.n[c][0], 0) / T : 0; }, d = () => {
    const sc = L.map(score), M = Math.max(...sc), tri = [...sc].sort((a, c) => c - a), e = tri[0] - tri[1];
    $('.mat', b).innerHTML = `<table class="mx"><thead><tr><th scope="col"><span class="cache">Solution</span></th>${TC.map(c => `<th scope="col">${code(c)}<small>× ${w[c]}</small></th>`).join('')}<th scope="col">Note</th></tr></thead><tbody>${L.map((s, i) => `<tr class="${sc[i] === M && M ? 'gagne' : ''}"><th scope="row">${pic(s.i)}${s.t}</th>${TC.map(c => `<td><button data-i="${i}" data-c="${c}" aria-pressed="${ex[0] === i && ex[1] === c}" aria-label="${s.t}, ${c} : ${s.n[c][0]} sur 4">${s.n[c][0]}</button></td>`).join('')}<td class="tot">${num(sc[i], 2)}</td></tr>`).join('')}</tbody></table><p class="score">${txt(M ? `En tête : <b>${L[sc.indexOf(M)].t}</b>, avec ${num(e, 2)} point d’avance. ${e < .25 ? 'L’écart est trop faible pour décider sur la note seule.' : 'L’écart est net.'}` : 'Il faut au moins un poids au-dessus de zéro.')}</p>`;
    $('.dessous', b).innerHTML = txt(`<b>${L[ex[0]].t}</b>, ${code(ex[1])} : ${L[ex[0]].n[ex[1]][0]} sur 4. ${L[ex[0]].n[ex[1]][1]}`); TC.forEach(c => { $(`#w-${c}`, b).value = w[c]; $(`#w-${c}-o`, b).textContent = w[c]; }); presse(b, 'data-s', TC.every(c => w[c] === P[c]) ? 'groupe' : TC.every(c => w[c] === J[c]) ? 'jour' : '');
  }; d();
  b.oninput = e => { w[e.target.id.slice(2)] = +e.target.value; d(); };
  b.onclick = e => { const n = e.target.closest('[data-c]'), q = e.target.closest('[data-s]'); if (n) { ex = [+n.dataset.i, n.dataset.c]; d(); foyer(b, `[data-i="${ex[0]}"][data-c="${ex[1]}"]`); } else if (q) { Object.assign(w, q.dataset.s === 'groupe' ? P : J); d(); } };
};

/* retour au cahier des charges : tenu, ou pas encore prouvé. s = { L: [[fonction, exigence, résultat, prouvé]] } */
O.bilan = (b, s) => { b.innerHTML = `<ul class="constat">${s.L.map(x => `<li class="${x[3] ? 'tenu' : 'reste'}">${code(x[0])}<div><b>${txt(x[1])}</b><p>${txt(x[2])}</p></div><span class="etat">${x[3] ? oui + 'Prouvé' : reste + 'À prouver'}</span></li>`).join('')}</ul>${INV}`; };

/* à l'oral : le jury, puis une réponse par sujet. s = { L: [[sujet, réponse]] } */
O.bulles = (b, s) => { b.innerHTML = `<div class="oral">${pic('jury')}<ul>${s.L.map(x => `<li><h3>${txt(x[0])}</h3><blockquote>${txt(x[1])}</blockquote></li>`).join('')}</ul></div>`; };
}
