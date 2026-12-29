/* outils-besoin.js — les schémas des chapitres 1 à 4 et 6 : du besoin au cahier des charges. Même contrat que dans outils.js : OUTILS.nom(boite, s) remplit la boîte et peut renvoyer une fonction d'arrêt.
   Les diagrammes de la méthode sont dans diagrammes.js, les données de l'étude dans exemple.js, les calculs dans portail.js. */
{
const { el, $, $$, txt, num, oui, non, reste, im, img, curseur, bascule, presse, foyer, code, vers, INV, graphe } = K, O = OUTILS, X = EXEMPLE, D = PORTAIL.D, nb = '\u00a0';
const coul = c => (c[1] === 'P' ? 'fp' : 'fc');
const phrase = f => f.m.length > 1 ? `Principale : elle relie <b>${X.milieux[f.m[0]][0].toLowerCase()}</b> et <b>${X.milieux[f.m[1]][0].replace(/^S/, 's').replace(/^V/, 'v')}</b> à travers le produit.` : `Contrainte : elle relie le produit à un seul milieu, <b>${X.milieux[f.m[0]][0].toLowerCase()}</b>.`;

/* ---------- chapitre 1 ---------- */

/* de ce que dit le client au besoin caché derrière. s = { L: [[phrase, image, besoin, image, autres réponses]] } */
O.traduire = (b, s) => { b.innerHTML = `<div class="trad"><p class="tr-t" aria-hidden="true"><span>Ce qu’on te demande</span><span>Le besoin derrière</span></p><ul>${s.L.map(x => `<li><figure class="dit">${im(x[1])}<figcaption>${txt(x[0])}</figcaption></figure>${vers()}<figure class="cache-b">${im(x[3])}<figcaption>${txt(x[2])}</figcaption></figure><p>${txt('Autres réponses possibles : ' + x[4] + '.')}</p></li>`).join('')}</ul></div>`; };

/* l'escalier des « pourquoi » : on descend de la solution au besoin. s = { L: [[phrase, étiquette, couleur, image]], pied } */
O.pourquoi = (b, s) => { b.innerHTML = `<ol class="marches">${s.L.map((x, i) => `<li class="${x[2]}" style="--i:${i}">${im(x[3])}<div><small>${x[1]}</small>${txt(x[0])}</div>${i < s.L.length - 1 ? '<span class="pq">Pourquoi ?</span>' : ''}</li>`).join('')}</ol><p class="phrase">${txt(s.pied)}</p>`; };

/* le relevé des gestes : deux frises à la même échelle de temps, puis le détail de chaque geste */
O.gestes = b => {
  const G = X.gestes, som = (L, f = () => 1) => L.filter(f).reduce((a, x) => a + x[1], 0), M = som(G.sans), bloc = x => x[3];
  const partie = (t, L) => `<section><h3>${t}<b>${som(L)}${nb}s</b></h3><div class="fr-g" aria-hidden="true">${L.map(x => `<i class="${x[3] ? 'rue' : ''}" style="width:${x[1] / M * 100}%">${x[1] >= 9 ? x[1] : ''}</i>`).join('')}</div><ol>${L.map(x => `<li class="${x[3] ? 'rue' : ''}">${im(x[2])}<span>${txt(x[0])}</span><b>${x[1]}${nb}s</b></li>`).join('')}</ol></section>`;
  b.innerHTML = `<div class="gestes">${partie('Aujourd’hui, à la main', G.sans)}${partie('Avec un vérin', G.avec)}</div><ul class="legende"><li class="l-rue">la voiture bloque la rue</li><li class="l-lib">la rue est libre</li></ul><p class="phrase">${txt(`La voiture bloque la rue pendant <b>${som(G.sans, bloc)} s</b>. Le client veut diviser ce temps par deux au moins : ${som(G.sans, bloc)} ÷ 2 = ${num(som(G.sans, bloc) / 2, 1)} s. Il demande donc une ouverture en <b>20 s</b>.`)}</p>${INV}`;
};

/* les personnes concernées, une phrase de chacune, et la fonction qu'elle fait naître. s = { L: [[qui, rôle, image, phrase, code ou texte]] } */
O.acteurs = (b, s) => { b.innerHTML = `<ul class="acteurs">${s.L.map(x => `<li>${img(x[2])}<div><h3>${txt(x[0])}</h3><p>${txt(x[1])}</p><blockquote>${txt(x[3])}</blockquote><p class="vf">${vers()}${/^F[PC]\d$/.test(x[4]) ? `${code(x[4])}${txt(X.fonctions.find(f => f.c === x[4]).n)}` : txt(x[4])}</p></div></li>`).join('')}</ul>${INV}`; };

/* ---------- chapitre 2 ---------- */

O.bete = b => { const d = el('<div></div>'); b.append(d); const T = DIA.bete(d, X.bete); b.append(el(`<p class="phrase">${txt('Le produit rend service <b>à une personne qui rentre en voiture</b>, en agissant sur <b>le vantail du portail</b>, pour <b>entrer et sortir de chez elle sans descendre de la voiture</b>.')}</p>`)); return () => T.stop(); };

/* la matière d'œuvre avant et après, de chaque côté de l'action : le cadre qu'on appelle actigramme */
O.matiere = b => { b.innerHTML = `<div class="acti"><ul class="a-haut">${[['Énergie', 'le secteur, 230 V'], ['Ordre', 'un appui sur la télécommande'], ['Réglages', 'la force, le point d’arrêt']].map(x => `<li><b>${x[0]}</b><span>${txt(x[1])}</span></li>`).join('')}</ul><div class="a-fil" aria-hidden="true"><svg viewBox="0 0 100 39" preserveAspectRatio="none"><path d="M16.700 0V16H42V39M50 0V39M83.300 0V16H58V39"/></svg>${[42, 50, 58].map(x => `<i style="left:${x}%"></i>`).join('')}</div><figure class="a-e">${pic('ferme')}<figcaption><b>Avant</b>Vantail fermé</figcaption></figure>${vers()}<div class="a-c"><b>Déplacer le vantail</b></div>${vers()}<figure class="a-s">${pic('ouvert')}<figcaption><b>Après</b>Vantail ouvert</figcaption></figure><div class="a-b"><i></i><div>${pic('verin')}<span><b>Le produit</b>Il fait l’action, il n’est pas transformé</span></div></div></div>`; };

/* des objets passés aux trois questions. s = { L: [[objet, image, à qui, sur quoi, avant, après, but]] } */
O.objets = (b, s) => { b.innerHTML = `<ul class="objets">${s.L.map(x => `<li>${img(x[1])}<div><h3>${x[0]}</h3><dl><div><dt>À qui${nb}?</dt><dd>${txt(x[2])}</dd></div><div><dt>Sur quoi${nb}?</dt><dd>${txt(x[3])}<span>${txt(x[4])}${vers()}${txt(x[5])}</span></dd></div><div><dt>But</dt><dd>${txt(x[6])}</dd></div></dl></div></li>`).join('')}</ul>`; };

/* ---------- chapitre 3 ---------- */

/* dedans, les pièces du produit ; dehors, les milieux extérieurs */
O.frontiere = b => {
  const M = [['La pluie', 'Elle peut entrer dedans.', 'pluie'], ['Le vent', 'Il pousse le vantail.', 'vent'], ['Les personnes autour', 'Un enfant peut passer.', 'enfant'], ['L’utilisateur', 'Il commande l’ouverture.', 'conducteur'], ['Le vantail', 'Le produit le déplace.', 'vantail'], ['Le pilier', 'Le produit s’y accroche.', 'pilier'], ['Le secteur 230 V', 'Il peut être coupé.', 'prise'], ['Le budget', 'Il limite le coût.', 'budget']], P = [['Le moteur', '3:moteurCC'], ['La vis', '3:visTr'], ['Le joint', '3:racleur']];
  const c = x => `<li>${im(x[2])}<div><b>${txt(x[0])}</b><span>${txt(x[1])}</span></div></li>`;
  b.innerHTML = `<div class="front"><p>Dehors : les milieux extérieurs</p><ul>${M.slice(0, 4).map(c).join('')}</ul><section><p>Dedans : les pièces du produit</p><ul>${P.map(x => `<li>${im(x[1])}<b>${x[0]}</b></li>`).join('')}</ul><p class="note">${txt('Chaque pièce répond déjà à « comment ? ». Elle n’a pas sa place autour du produit.')}</p></section><ul>${M.slice(4).map(c).join('')}</ul></div>`;
};

/* pieuvre. s.mode : 'lire', 'pas' (construction pas à pas) ou 'vie' (les autres moments) */
O.pieuvre = (b, s) => {
  const mi = (n, x, y) => [X.milieux[n][0], [x, y], X.milieux[n][2]];
  /* un moment de la vie : [nom, fonctions, milieux et leur place, image, ce que ça change sur le dessin] */
  const PH = {
    poser: ['Poser', [{ c: 'FP1', t: 'Permettre au poseur de fixer le vérin avec des outils courants', m: ['poseur', 'outils'] }, { c: 'FC1', t: 'Se fixer sur un pilier déjà en place', m: ['pilier'] }, { c: 'FC2', t: 'Se porter et se régler seul', m: ['aide'] }], { poseur: mi('poseur', 0, 1), outils: mi('outils', 2, 1), aide: mi('aide', 1, 0), pilier: mi('pilier', 1, 2) }, '3:platine', 'La platine se visse d’abord sur le pilier. On accroche ensuite le vérin dessus, et on règle. Une seule personne suffit.'],
    fabriquer: ['Fabriquer', [{ c: 'FP1', t: 'Permettre au monteur d’assembler le vérin à son poste', m: ['monteur', 'atelier'] }, { c: 'FC1', t: 'Ne pas blesser le monteur', m: ['securite'] }, { c: 'FC2', t: 'Respecter le budget', m: ['budget'] }], { monteur: mi('monteur', 0, 1), atelier: mi('atelier', 2, 1), securite: mi('securite', 1, 0), budget: mi('budget', 1, 2) }, '3:epicyclo', 'Toutes les pièces s’enfilent dans le tube, dans le même sens. Le monteur ne retourne pas le vérin, et rien n’est à régler.'],
    entretenir: ['Entretenir', [{ c: 'FP1', t: 'Permettre au réparateur de changer une pièce usée', m: ['reparateur', 'usure'] }, { c: 'FC1', t: 'Se démonter avec des outils courants', m: ['outils'] }], { reparateur: mi('reparateur', 0, 1), usure: mi('usure', 2, 1), outils: mi('outils', 1, 0) }, '3:racleur', 'Le joint racleur s’use le premier, car la tige frotte dessus. Il se change par l’avant, sans ouvrir le tube ni toucher à la vis.'],
    finir: ['Fin de vie', [{ c: 'FP1', t: 'Permettre au recycleur de séparer les matières', m: ['recycleur', 'filiere'] }, { c: 'FC1', t: 'Respecter les règles sur les déchets électriques', m: ['regle'] }], { recycleur: mi('recycleur', 0, 1), filiere: mi('filiere', 2, 1), regle: mi('regle', 1, 0) }, '3:moteurCC', 'Un moteur de portail est un déchet électrique : il a sa propre filière. On assemble donc avec des vis, jamais avec de la colle, pour séparer le moteur de l’aluminium.']
  };
  const PAS = [
    ['On pose le produit au centre.', 'On écrit « produit », et pas « vérin à vis » : la solution n’est pas encore choisie. C’est une boîte encore fermée.', 0, []],
    ['On note tout ce qui l’entoure.', 'Pendant qu’il sert, il touche un vantail, un pilier, une personne, la pluie, le vent. On ajoute ce qui le limite : le budget.', 1, []],
    ['On cherche la raison d’être.', 'L’utilisateur veut bouger le vantail. Le produit met ces <b>deux</b> milieux en relation : c’est FP1, la phrase de la bête à cornes.', 1, ['FP1']],
    ['On continue avec les autres paires.', 'Le secteur peut être coupé, et l’utilisateur veut quand même rentrer chez lui. Encore deux milieux : c’est FP2.', 1, ['FP2']],
    ['On passe aux contraintes du dehors.', 'Chaque milieu qui reste impose une condition. Un seul milieu à la fois : le vent, puis la pluie.', 1, ['FC1', 'FC2']],
    ['On pense aux personnes et au montage.', 'Les gens autour n’ont rien demandé, mais le vantail peut les toucher. Et le pilier, lui, est déjà là.', 1, ['FC3', 'FC4']],
    ['On finit par l’argent.', 'Le budget n’est pas un objet, mais il impose aussi sa condition.', 1, ['FC5']],
    ['On relit.', 'Chaque milieu est relié au moins une fois. Un milieu sans trait veut dire deux choses : une fonction manque, ou ce milieu est inutile.', 1, []]
  ];
  let ph = 'poser', T = null, sel = null, n = 0; const vie = s.mode === 'vie', pas = s.mode === 'pas', F = () => (vie ? PH[ph][1] : X.fonctions);
  b.innerHTML = (vie ? bascule(Object.entries(PH).map(([k, v]) => [k, v[0]]), ph, 'Moment de la vie du produit') : '') + (pas ? '<div class="pas" role="status"></div>' : '') + '<div class="pv"></div><ul class="liste-t"></ul>' + (vie ? '<div class="suitev" role="status"></div>' : '');
  const liste = () => { const vus = PAS.slice(0, n + 1).flatMap(x => x[3]); $('.liste-t', b).innerHTML = F().map(f => pas ? `<li class="${vus.includes(f.c) ? '' : 'absent'}"><div>${code(f.c)}<span>${txt(f.t)}</span></div></li>` : `<li><button data-f="${f.c}" aria-pressed="${f.c === sel}">${code(f.c)}<span>${txt(f.t)}${f.c === sel ? `<small>${txt(phrase(f))}</small>` : ''}</span></button></li>`).join(''); };
  const dessine = () => { if (T) T.stop(); const d = $('.pv', b); d.innerHTML = ''; T = DIA.pieuvre(d, { produit: 'Produit', milieux: vie ? PH[ph][2] : PORTAIL.milieux, fonctions: F() }); if (vie) $('.suitev', b).innerHTML = `${img(PH[ph][3])}<div><b>Ce que ça change sur le dessin</b><p>${txt(PH[ph][4])}</p></div>`; };
  const etape = neuf => { const p = PAS[n]; $('.pas', b).innerHTML = `<p><b>${n + 1}. ${txt(p[0])}</b><br>${txt(p[1])}</p><div class="btns"><button class="btn" data-p="-1"${n ? '' : ' disabled'}>Précédent</button><button class="btn plein" data-p="1">${n < PAS.length - 1 ? 'Suivant' : 'Revoir'}</button></div>`; T.montre({ vus: PAS.slice(0, n + 1).flatMap(x => x[3]), milieux: !!p[2], neufs: neuf ? p[3] : [] }); liste(); };
  dessine(); if (pas) etape(0); else liste();
  b.onclick = e => {
    const seg = e.target.closest('[data-s]'), f = e.target.closest('[data-f]'), p = e.target.closest('[data-p]');
    if (seg) { ph = seg.dataset.s; sel = null; presse(b, 'data-s', ph); dessine(); liste(); }
    else if (p) { const v = n; n = (n + +p.dataset.p + PAS.length) % PAS.length; etape(n > v); const t = $(`[data-p="${p.dataset.p}"]`, b); (t.disabled ? $('.plein', b) : t).focus({ preventScroll: true }); }
    else if (f && !pas) { sel = sel === f.dataset.f ? null : f.dataset.f; T.montre({ sel }); liste(); if (f.tagName === 'BUTTON') foyer(b, `button[data-f="${f.dataset.f}"]`); }
  };
  return () => T.stop();
};

/* ---------- chapitre 4 ---------- */

/* une fonction, son critère, son niveau, sa limite, sa flexibilité, d'où vient le niveau et comment on le contrôle */
O.fonctions = b => {
  let i = 0, j = 0; const FL = { F0: 'Nulle : ce niveau ne se discute pas.', F1: 'Faible : on négocie un peu, jusqu’à la limite.', F2: 'Moyenne : le client accepte d’en parler, surtout si le prix baisse.' }, li = (t, v, d) => `<div><dt>${t}</dt><dd>${txt(v)}</dd>${d ? `<dd class="d">${txt(d)}</dd>` : ''}</div>`;
  const d = () => { const f = X.fonctions[i], m = Math.min(j, f.k.length - 1), k = f.k[m];
    b.innerHTML = `<div class="onglets" role="group" aria-label="Fonction">${X.fonctions.map((g, n) => `<button data-i="${n}" aria-pressed="${n === i}">${code(g.c)}</button>`).join('')}</div><div class="mesure">${img(k[4])}<p class="ft">${txt(f.t)}</p></div>${f.k.length > 1 ? bascule(f.k.map((x, n) => [String(n), x[0].split(' ')[0]]), String(m), 'Critère') : ''}<dl class="quatre">${li('Critère', k[0])}${li('Niveau', k[1])}${li('Limite', k[2] === 'aucune' ? 'aucune' : k[2], k[2] === 'aucune' ? 'On ne descend pas sous le niveau.' : 'Passé cette limite, le client refuse.')}${li('Flexibilité', k[3], FL[k[3]])}${li('Source', '', k[5]).replace('<dd></dd>', '')}${li('Contrôle', '', k[6]).replace('<dd></dd>', '')}</dl>${INV}`; }; d();
  b.onclick = e => { const a = e.target.closest('[data-i]'), c = e.target.closest('[data-s]'); if (a) { i = +a.dataset.i; j = 0; d(); foyer(b, `[data-i="${i}"]`); } else if (c) { j = +c.dataset.s; d(); foyer(b, `[data-s="${j}"]`); } };
};

/* la flexibilité : un chronomètre, dont le cadran montre ce que le client accepte ; et ce que le temps change pour le moteur */
O.jauge = b => {
  const N = 20, m0 = 10, m1 = 45, tx = X.tauxTemps, C = { F0: [20, 'nulle', 'Le niveau est impératif : 20 s, et pas une de plus.'], F1: [22, 'faible', 'On peut négocier un peu, jusqu’à 22 s.'], F2: [25, 'moyenne', 'On peut négocier jusqu’à 25 s, contre une baisse du prix.'], F3: [40, 'forte', 'Le client écoute toute proposition, jusqu’à 40 s.'] }; let h = 23, c = 'F2';
  const v = D.vis(20), P = T => D.Fm * D.course / T / 1000 / v.eta / D.etaR, ang = x => -135 + (x - m0) / (m1 - m0) * 270, pt = (x, r) => { const a = (ang(x) - 90) * Math.PI / 180; return `${(160 + Math.cos(a) * r).toFixed(1)} ${(168 + Math.sin(a) * r).toFixed(1)}`; }, arc = (u, w, k) => w > u ? `<path class="${k}" d="M${pt(u, 74)}A74 74 0 ${ang(w) - ang(u) > 180 ? 1 : 0} 1 ${pt(w, 74)}"/>` : '';
  const { tr, b: rect, c: rond } = DESSIN, grad = [10, 15, 20, 25, 30, 35, 40, 45].map(x => `<path class="t" d="M${pt(x, 83)}L${pt(x, 87)}" stroke-width="1.8" style="stroke:#4f5a70"/><text x="${pt(x, 98).split(' ')[0]}" y="${+pt(x, 98).split(' ')[1] + 4.6}" class="z" text-anchor="middle" font-size="13.5" font-weight="600" fill="#4f5a70">${x}</text>`).join('');
  b.innerHTML = `${bascule(Object.keys(C).map(k => [k, k]), c, 'Classe de flexibilité')}<p class="lg" id="j-c"></p><svg class="pic cadran" viewBox="34 -6 252 302" aria-hidden="true">${rect('m', 144, 14, 32, 34, 3)}${rect('m', 130, -4, 60, 20, 6)}${tr('rotate(42 160 168)', rect('m', 149, 32, 22, 26, 3))}${rond('m', 160, 168, 124)}${rond('#fff', 160, 168, 111)}<g id="j-z" class="z"></g>${grad}<g id="j-a" class="aiguille"><path d="M155.500 168l4.500-64 4.500 64z" fill="#141c2b" class="z"/></g>${rond('j', 160, 168, 9)}<text id="j-m" x="160" y="222" class="z" text-anchor="middle" font-size="27" font-weight="700" fill="#141c2b"></text></svg><ul class="legende"><li class="l-ok">accepté</li><li class="l-mi">à négocier</li><li class="l-no">refusé</li></ul>${curseur('j-h', 'Temps d’ouverture', m0, m1, 1, h, x => x + nb + 's')}<p class="verdict" role="status"></p><p class="note" id="j-w"></p>${INV}`;
  const d = () => {
    const [l, n, t] = C[c]; $('#j-c', b).innerHTML = txt(`<b>Flexibilité ${n}.</b> ${t}`); $('#j-z', b).innerHTML = arc(m0, N, 'a-ok') + arc(N, l, 'a-mi0') + arc(N, l, 'a-mi') + arc(l, m1, 'a-no'); $('#j-a', b).style.transform = `rotate(${ang(h)}deg)`; $('#j-m', b).textContent = $('#j-h-o', b).textContent = h + nb + 's';
    $('.verdict', b).innerHTML = h <= N ? oui + '<b>Accepté.</b> Le niveau demandé est tenu.' : h <= l ? reste + txt(`<b>À négocier.</b> Il y a ${h - N} s de trop. ${c === 'F2' ? `Avec un taux d’échange de 1,50 € par seconde, le prix accepté baisse de ${num((h - N) * tx, 2)} €.` : c === 'F3' ? 'On explique au client ce qu’il y gagne.' : 'On demande l’accord du client par écrit.'}`) : non + txt(`<b>Refusé.</b> La limite est ${l} s : au-delà, le gain ne vaut plus la dépense.`);
    $('#j-w', b).innerHTML = txt(`Pourquoi en parler avec le client ? Le temps décide du moteur : ${num(P(h))} W pour ${h} s, contre ${num(P(N))} W pour 20 s.`);
  }; d();
  b.oninput = e => { h = +e.target.value; d(); }; b.onclick = e => { const t = e.target.closest('[data-s]'); if (t) { c = t.dataset.s; presse(b, 'data-s', c); d(); } };
};

/* ce que coûte un niveau : l'effort du vérin selon la vitesse du vent */
O.courbe = b => {
  let v = 40; const d0 = el('<div></div>'), V = x => D.vent(x).V, w = D.vis(20), P = x => V(x) * D.vitesse / 1000 / w.eta / D.etaR;
  b.append(d0, el(`<div>${curseur('cv', 'Vent pendant la manœuvre', 0, 100, 5, v, x => x + nb + 'km/h')}<dl class="deuxval" role="status"><div><dt>Effort du vérin</dt><dd id="cv-f"></dd></div><div><dt>Puissance du moteur</dt><dd id="cv-p"></dd></div></dl><p class="dessous" id="cv-t"></p></div>`));
  const T = graphe(d0, 'Effort du vérin en newtons selon la vitesse du vent, de 0 à 100 km/h. La courbe monte de plus en plus vite : 1 441 N à 40 km/h, 5 766 N à 80 km/h.', { x: [0, 100, [0, 20, 40, 60, 80, 100], 'Vitesse du vent (km/h)'], y: [0, 10000, [0, 2500, 5000, 7500, 10000], 'Effort du vérin (N)'], d: 20,
    trace: c => { const pts = Array.from({ length: 51 }, (_, i) => [i * 2, V(i * 2)]), rep = [[40, 'pendant la manœuvre'], [60, 'portail fermé']];
      return [c.ligne(pts, 'g-1'), c.S('path', { d: `M${c.X(v)} ${c.y1}V${c.Y(V(v))}H${c.x0}`, class: 'g-r' }), ...rep.map(([x, t]) => [c.S('circle', { cx: c.X(x), cy: c.Y(V(x)), r: 4, class: 'g-p0' }), v === x ? null : c.mot(c.X(x) - 10, c.Y(V(x)) - 14, `${x} km/h`, { a: 'end', c: 'q' })]).flat(), c.S('circle', { cx: c.X(v), cy: c.Y(V(v)), r: 7, class: 'g-p' }), c.mot(Math.min(c.X(v) + (v > 72 ? -14 : 14), c.x1), c.Y(V(v)) + (v > 72 ? -4 : 18), `${num(V(v))} N`, { a: v > 72 ? 'end' : 'start', g: 700, f: c.tel ? 16 : 18, c: 'fp' })]; } });
  const d = () => { $('#cv-o', b).textContent = v + nb + 'km/h'; $('#cv-f', b).textContent = num(V(v)) + nb + 'N'; $('#cv-p', b).textContent = num(P(v)) + nb + 'W';
    $('#cv-t', b).innerHTML = txt(v < 30 ? 'Un vérin petit et bon marché suffit. Mais il reste bloqué dès que le vent se lève.' : v <= 40 ? 'C’est la zone retenue avec le client : le niveau est à 40 km/h, la limite à 30 km/h.' : v <= 60 ? 'Le moteur grossit vite, et le client paie pour quelques jours de grand vent par an.' : 'Vis, moteur, tube, attaches : tout devient trop gros pour une maison. Et par ce temps, on ouvre rarement son portail.'); };
  d(); b.oninput = e => { v = +e.target.value; d(); T.refait(); }; return () => T.stop();
};

/* ---------- chapitre 6 ---------- */

/* le cahier des charges, rubrique par rubrique. s = { L: [[rubrique, exemple, à y mettre, image]] } */
O.document = (b, s) => {
  let i = 0; const d = () => { const x = s.L[i]; b.innerHTML = `<div class="doc"><ol>${s.L.map((y, n) => `<li><button data-i="${n}" aria-pressed="${n === i}">${y[0]}</button></li>`).join('')}</ol><article role="status"><header><small>Cahier des charges fonctionnel</small><small>${i + 1}/${s.L.length}</small></header><div class="corps">${im(x[3])}<div><h3>${x[0]}</h3><p>${txt(x[1])}</p></div></div><p class="mettre"><b>À y mettre</b>${txt(x[2])}</p></article></div>${INV}`; }; d();
  b.onclick = e => { const t = e.target.closest('[data-i]'); if (t) { i = +t.dataset.i; d(); foyer(b, `[data-i="${i}"]`); } };
};

/* le seuil de rentabilité : combien de vérins vendus pour rembourser l'étude et l'outillage */
O.seuil = b => {
  const { q, prix, cout, etude, outil } = X.serie, F = etude + outil; let c = cout; const seuil = x => F / (prix - x), d0 = el('<div></div>');
  b.append(d0, el(`<div>${curseur('se', 'Coût de fabrication d’un vérin', 80, 110, 1, c, x => x + nb + '€')}<ol class="chaine" role="status"></ol>${INV}</div>`));
  const T = graphe(d0, 'Marge cumulée selon le nombre de vérins vendus, comparée aux dépenses de départ de 60 000 €. À 90 € de coût, les deux se croisent à 1 500 vérins.', { x: [0, 4000, [0, 1000, 2000, 3000, 4000], 'Vérins vendus'], y: [0, 200, [0, 50, 100, 150, 200], 'Milliers d’euros'], d: 14,
    trace: k => { const m = (prix - c) / 1000, n = seuil(c), fin = Math.min(4000, 200 / m), xs = k.X(n), ys = k.Y(F / 1000);
      return [k.S('path', { d: `M${k.x0} ${ys}H${k.x1}`, class: 'g-l g-2' }), k.mot(k.x1, ys + 17, 'Dépenses de départ', { a: 'end', c: 'q' }), k.ligne([[0, 0], [fin, fin * m]], 'g-1'), k.mot(k.X(fin) - (k.tel ? 8 : 14), k.Y(fin * m) + (fin < 4000 ? 12 : -14), 'Marge cumulée', { a: 'end', c: 'fp' }), k.S('path', { d: `M${xs} ${ys}V${k.y1}`, class: 'g-r' }), k.S('circle', { cx: xs, cy: ys, r: 7, class: 'g-p' }), k.mot(xs, ys - 20, num(Math.ceil(n)), { a: 'middle', g: 700, f: k.tel ? 16 : 18, c: 'fp' })]; } });
  const d = () => { const n = Math.ceil(seuil(c)), li = (t, f, r) => `<li><span>${t}</span><i>${f}</i><b>${r}</b></li>`; $('#se-o', b).textContent = c + nb + '€';
    $('.chaine', b).innerHTML = li('Dépenses de départ', `étude ${num(etude)}${nb}€ + outillage ${num(outil)}${nb}€`, num(F) + nb + '€') + li('Marge sur un vérin', `${prix} − ${c}`, prix - c + nb + '€') + li('Seuil de rentabilité', `${num(F)} ÷ ${prix - c}`, num(n) + nb + 'vérins') + li(`À ${num(q)} vérins par an`, `${num(n)} ÷ ${num(q)} × 12`, num(n / q * 12) + nb + 'mois'); };
  d(); b.oninput = e => { c = +e.target.value; d(); T.refait(); }; return () => T.stop();
};

/* tri croisé : chaque paire comparée, des points, des pourcentages */
const TC = X.vote, paires = TC.flatMap((a, i) => TC.slice(i + 1).map(c => [a, c]));
const poids = L => { const P = Object.fromEntries(TC.map(c => [c, 0])); Object.values(L).forEach(([g, n]) => { P[g] += n; }); return [P, Object.values(P).reduce((a, x) => a + x, 0)]; };
X.poids = poids(X.duels);  /* [points par fonction, total], repris par l'analyse de la valeur et la matrice de choix */
O.triCroise = b => {
  let L = { ...X.duels }, i = 0; const nom = c => X.fonctions.find(f => f.c === c).n, pt = n => `${n} point${n > 1 ? 's' : ''}`;
  const d = () => {
    const [a, c] = paires[i], k = a + '-' + c, r = L[k], [P, T] = poids(L), neuf = r === X.duels[k], change = paires.some(p => L[p.join('-')] !== X.duels[p.join('-')]);
    b.innerHTML = `<div class="deux"><table class="tc"><caption class="cache">Tri croisé : fonction gagnante et points de chaque comparaison</caption><tr><td></td>${TC.slice(1).map(x => `<th scope="col">${x}</th>`).join('')}</tr>${TC.slice(0, -1).map((x, l) => `<tr><th scope="row">${x}</th>${TC.slice(1).map((y, q) => { if (q < l) return '<td></td>'; const m = paires.findIndex(p => p[0] === x && p[1] === y), g = L[x + '-' + y]; return `<td><button data-d="${m}" aria-pressed="${m === i}" class="${coul(g[0])}" aria-label="${x} contre ${y} : ${g[0]}, ${pt(g[1])}"><b>${g[0]}</b><span>${'●'.repeat(g[1])}</span></button></td>`; }).join('')}</tr>`).join('')}</table>
    <ul class="barres" aria-label="Poids de chaque fonction">${TC.map(x => { const v = P[x] / T * 100; return `<li>${code(x)}<i><s class="${coul(x)}" style="width:${v / Math.max(...TC.map(y => P[y] / T * 100)) * 100}%"></s></i><b>${num(v)}${nb}%</b><small>${P[x]}${nb}pt${P[x] > 1 ? 's' : ''}</small></li>`; }).join('')}</ul></div>
    <div class="duel" role="status"><p>${code(a)}<span>contre</span>${code(c)}</p><p><b>${r[0]} gagne, ${pt(r[1])}.</b> ${neuf ? txt(r[2]) : 'Vote modifié : les poids ont été recalculés.'}</p></div>
    <details class="regl"${change ? ' open' : ''}><summary>Modifier ce vote pour voir les poids bouger</summary><div class="cote">${[a, c].map(x => `<div>${code(x)}<p>${txt(nom(x))}</p><div class="pts" role="group" aria-label="Points pour ${x}">${[1, 2, 3].map(v => `<button data-g="${x}" data-n="${v}" aria-pressed="${r[0] === x && r[1] === v}">${v}</button>`).join('')}</div></div>`).join('')}</div>${change ? '<div class="btns"><button class="btn" data-z>Remettre les votes du groupe</button></div>' : ''}</details>${INV}`;
  }; d();
  b.onclick = e => { const g = e.target.closest('[data-g]'), q = e.target.closest('[data-d]'), z = e.target.closest('[data-z]'), ouvert = $('.regl', b).open; if (g) { const k = paires[i].join('-'), o = X.duels[k]; L[k] = o[0] === g.dataset.g && o[1] === +g.dataset.n ? o : [g.dataset.g, +g.dataset.n]; d(); $('.regl', b).open = true; foyer(b, `[data-g="${g.dataset.g}"][data-n="${g.dataset.n}"]`); } else if (q) { i = +q.dataset.d; d(); $('.regl', b).open = ouvert; foyer(b, `[data-d="${i}"]`); } else if (z) { L = { ...X.duels }; d(); $('.regl', b).open = true; foyer(b, '.regl summary'); } };
};
}
