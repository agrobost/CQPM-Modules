/* outils-fast.js — les schémas du chapitre du FAST, avec le moteur de portail : portail, passage, lecture, arbre, effort, visser, suite, retenu, cinematique, amdec.
   Mêmes règles que les autres outils : ils montrent et expliquent, sans rien demander au lecteur. Les nombres viennent des calculs de portail.js. */
{
const { el, $, $$, txt, num, oui, non, img } = K, O = OUTILS, X = PORTAIL, D = X.D, n1 = x => Math.round(x * 10) / 10, nb = '\u00a0';
const { f, z, t, l, c, e, b: re, tr } = DESSIN, { S, $f, texte, toile, larg } = DES;
const code = k => `<b class="code ${k[1] === 'P' ? 'fp' : 'fc'}">${k}</b>`, calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const INV = `<p class="tag">Exemple inventé pour le cours</p>`;
const curseur = (id, nom, min, max, pas, v, u) => `<div class="reg"><label for="${id}">${nom}</label><output id="${id}-o" for="${id}">${u(v)}</output><input type="range" id="${id}" min="${min}" max="${max}" step="${pas}" value="${v}"></div>`;
/* flèche pleine en pixels d'écran : de (x, y) sur (dx, dy) */
const fle = (x, y, dx, dy, m, w = 3) => { const L = Math.hypot(dx, dy); if (L < 3) return ''; const u = dx / L, v = dy / L, h = Math.min(w * 3.2, L * .6), X2 = x + dx, Y2 = y + dy; return `<path d="M${n1(x)} ${n1(y)}L${n1(X2 - u * h * .8)} ${n1(Y2 - v * h * .8)}" fill="none" stroke="${m}" stroke-width="${w}"/><path d="M${n1(X2)} ${n1(Y2)}L${n1(X2 - u * h - v * h * .55)} ${n1(Y2 - v * h + u * h * .55)}L${n1(X2 - u * h + v * h * .55)} ${n1(Y2 - v * h - u * h * .55)}Z" fill="${m}"/>`; };
const mot = (x, y, s, o = {}) => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${o.a || 'middle'}" font-size="${o.f || 15}" font-weight="${o.g || 600}" class="mo ${o.c || ''}">${s}</text>`;

/* ---------- 1. le portail vu de dessus et le vérin en coupe, sur le même curseur ---------- */
O.portail = b => {
  let a = 0, vif = 0; b.innerHTML = `<svg class="pic vuep" viewBox="-550 -330 2660 2440" role="img" aria-label="Portail vu de dessus : le vantail tourne autour de son gond, le vérin est accroché au pilier et au vantail"><g id="po-p"></g><g class="noms"><text x="1000" y="-170" text-anchor="middle">la rue</text><text x="760" y="1080" text-anchor="middle">la cour</text></g></svg><svg class="pic coupe" viewBox="-26 -58 690 122" role="img" aria-label="Vérin en coupe : la vis tourne, l’écrou et la tige avancent ou reculent"><g id="po-c"></g></svg>
  ${curseur('po-a', 'Ouverture du vantail', 0, 90, 1, 0, v => v + '°')}<dl class="deuxval"><div><dt>Tige sortie de</dt><dd id="po-s"></dd></div><div><dt>Temps d’ouverture</dt><dd id="po-t"></dd></div></dl><div class="btns"><button class="btn plein" id="po-b">Ouvrir le portail</button></div>`;
  const d = () => { const g = D.geo(a), r = g.l - D.geo(90).l; $('#po-p', b).innerHTML = VERIN.plan(a, { fantome: 90 }); $('#po-c', b).innerHTML = VERIN.coupe(r / D.course * VERIN.course); $('#po-a-o', b).textContent = a.toFixed(0) + '°'; $('#po-a', b).value = a; $('#po-s', b).textContent = num(r) + nb + 'mm'; $('#po-t', b).textContent = num((D.course - r) / D.vitesse, 1) + nb + 's'; $('#po-b', b).textContent = vif ? 'Arrêter' : a >= 89.5 ? 'Fermer le portail' : 'Ouvrir le portail'; };
  d(); let sens = 1, t0;
  const pas = h => { if (!vif) return; const dt = Math.min(60, h - (t0 || h)); t0 = h; a = Math.max(0, Math.min(90, a + sens * dt * .02)); if (a === (sens > 0 ? 90 : 0)) { vif = 0; d(); return; } d(); vif = requestAnimationFrame(pas); };
  b.oninput = ev => { cancelAnimationFrame(vif); vif = 0; a = +ev.target.value; d(); };
  b.onclick = ev => { if (!ev.target.closest('#po-b')) return; if (vif) { cancelAnimationFrame(vif); vif = 0; d(); return; } sens = a >= 89.5 ? -1 : 1; if (calme()) { a = sens > 0 ? 90 : 0; d(); return; } t0 = 0; vif = requestAnimationFrame(pas); d(); };
  return () => cancelAnimationFrame(vif);
};

/* ---------- 2. de la pieuvre au FAST : ce que devient chaque fonction de service ---------- */
O.passage = b => {
  let i = null; b.innerHTML = `<div class="pass"><div class="pv"></div><ul class="liste-t">${X.fonctions.map(q => `<li><button data-f="${q.c}" aria-pressed="false">${code(q.c)}<span><b>${txt(q.t)}</b><small>${txt(q.f)}</small></span></button></li>`).join('')}</ul></div>`;
  const P = DIA.pieuvre($('.pv', b), { produit: 'Moteur de portail', milieux: X.milieux, fonctions: X.fonctions });
  b.onclick = ev => { const q = ev.target.closest('[data-f]'); if (!q) return; i = i === q.dataset.f ? null : q.dataset.f; P.montre({ sel: i }); $$('button[data-f]', b).forEach(u => u.setAttribute('aria-pressed', u.dataset.f === i)); };
  return () => P.stop();
};

/* ---------- 3. lire un FAST : droite, gauche, vertical ; puis ET, OU, ET/OU ---------- */
O.lecture = b => {
  const d = el('<div></div>'); b.append(d);
  const T = toile(d, 'Lecture d’un FAST. De gauche à droite : comment ? De droite à gauche : pourquoi ? De haut en bas : en même temps.', W => {
    const p = W < 520, fz = p ? 14.5 : 16.5, g = p ? 16 : 40, w = (W - 2 * g) / 3, h = p ? 104 : 92, y = 58, k = [], bx = (x, yy, m, s, q) => [S('rect', { x: $f(x), y: yy, width: $f(w), height: h, rx: 10, class: 'f net ' + m }), S('rect', { x: $f(x), y: yy, width: $f(w), height: h, rx: 10, class: 'l ' + m, 'stroke-width': 1.7 }), texte(x + w / 2, q ? yy + h - (p ? 21 : 19) : yy + h / 2, w - (p ? 12 : 26), s, { f: fz })], x1 = w + g, x2 = 2 * (w + g), y2 = y + h + 62;
    const fg = (x, yy, dx, dy) => { const s = S('g'); s.innerHTML = fle(x, yy, dx, dy, 'var(--fp)', p ? 2.6 : 3.2); return s; };
    k.push(texte(0, 14, 200, 'Comment ?', { f: p ? 16 : 18, g: 700, c: 'axe', a: 'start' }), fg(p ? 82 : 96, 14, W - (p ? 84 : 100), 0));
    k.push(...bx(0, y, 'blu', 'Déplacer le vantail'), ...bx(x1, y, 'blu', 'Transformer la rotation en translation'), ...bx(x2, y, 'amb', 'Vis et écrou', 1), S('path', { d: `M${$f(w)} ${y + h / 2}H${$f(x1)}M${$f(x1 + w)} ${y + h / 2}H${$f(x2)}`, class: 'l lien', 'stroke-width': 1.8 }));
    { const G = S('g', { class: 'pic', transform: `translate(${$f(x2 + w / 2 - (p ? 40 : 48))} ${y + 4}) scale(${p ? .67 : .78})` }); G.innerHTML = P3.visTr; k.push(G); }
    k.push(...bx(x1, y2, 'blu', 'Guider la tige'), ...bx(x2, y2, 'amb', 'Bague lisse', 1), S('path', { d: `M${$f(x1 + w)} ${y2 + h / 2}H${$f(x2)}`, class: 'l lien', 'stroke-width': 1.8 }), fg(x1 + w / 2, y + h + 6, 0, 50), texte(x1 + w / 2 + 14, y + h + 31, 200, 'En même temps', { f: p ? 15 : 17, g: 700, c: 'axe', a: 'start' }));
    { const G = S('g', { class: 'pic', transform: `translate(${$f(x2 + w / 2 - (p ? 40 : 48))} ${y2 + 4}) scale(${p ? .67 : .78})` }); G.innerHTML = P3.bague; k.push(G); }
    const yb = y2 + h + 30; k.push(texte(W, yb, 200, 'Pourquoi ?', { f: p ? 16 : 18, g: 700, c: 'axe', a: 'end' }), fg(W - (p ? 86 : 100), yb, -(W - (p ? 90 : 104)), 0));
    return { h: yb + 14, k };
  });
  const ar = q => `<svg class="mini" viewBox="0 0 150 92" aria-hidden="true"><rect x="2" y="30" width="46" height="32" rx="6" class="m-blu"/>${q === 'ET' ? '<path class="fil" d="M48 46H72M72 20V72M72 20H92M72 72H92"/>' : '<path class="fil" d="M48 46L88 22M48 46L88 70"/><path class="tete" d="M94 19l-10 .5 5 8.500zM94 73l-10-.5 5-8.500z"/>'}<rect x="94" y="5" width="54" height="30" rx="6" class="m-amb"/><rect x="94" y="57" width="54" height="30" rx="6" class="m-amb${q === 'ET/OU' ? ' vague' : ''}"/></svg>`;
  b.append(el(`<ul class="liens">${[['ET', 'Il faut les deux', 'Pour porter la vis : un roulement pour la centrer <b>et</b> une butée pour sa poussée. S’il en manque un, la fonction n’est pas réalisée.'], ['OU', 'Il faut choisir', 'Pour pousser : une vis trapézoïdale <b>ou</b> une vis à billes. On en garde une seule, et on écrit pourquoi.'], ['ET/OU', 'On peut les ajouter', 'Pour s’arrêter : un capteur, un butoir au sol, ou les deux. On en ajoute selon le risque.']].map(q => `<li>${ar(q[0])}<div><b class="lk">${q[0]}</b><h3>${q[1]}</h3><p>${q[2]}</p></div></li>`).join('')}</ul>`));
  return () => T.stop();
};

/* ---------- 4 et 9. le FAST de créativité, en arbre : toutes les solutions, celles qu'on garde et la raison ---------- */
const arbre = k => { const fs = X.fonctions.find(q => q.c === k);
  const sol = q => { const n = [].concat(q[0]), v = q[1]; return `<li class="${['ecarte', 'retenu', 'option'][v]}"><div class="dess">${n.map(x => pic3(x)).join('<i>et</i>')}</div><div><b>${n.map(x => X.sol[x][0]).join(' <i>et</i> ')}</b><p>${txt(q[2] || n.map(x => X.sol[x][1]).join(' '))}</p></div><span class="etat">${[non + 'Écartée', oui + 'Retenue', 'En option'][v]}</span></li>`; };
  return `<div class="arbre"><p class="fs"><span>${code(k)} ${fs.n}</span></p><ol class="grs">${X.fast[k].map(g => `<li><h3>${txt(g[0])}</h3><ol class="fts">${g[1].map(q => `<li><h4>${txt(q[0])}</h4><div class="ss">${q[2].length > 1 ? `<b class="lk">${q[1]}</b>` : ''}<ul>${q[2].map(sol).join('')}</ul></div></li>`).join('')}</ol></li>`).join('')}</ol></div>`;
};
O.creativite = b => { b.innerHTML = arbre('FP1'); };
O.autres = b => {
  let k = 'FP2'; const L = X.fonctions.slice(1), d = () => { const q = L.find(u => u.c === k); b.innerHTML = `<div class="onglets" role="group" aria-label="Fonction de service">${L.map(u => `<button data-k="${u.c}" aria-pressed="${u.c === k}">${code(u.c)}</button>`).join('')}</div><p class="niv"><b>${txt(q.t)}</b> ${txt('Niveau demandé : ' + (/^[A-Z]{2}/.test(q.k) ? q.k : q.k[0].toLowerCase() + q.k.slice(1)))}.</p>${X.fast[k] ? arbre(k) : `<div class="sansfast">${pic('budget')}<div><h3>Pas de FAST pour celle-ci</h3><p>${txt('Aucune pièce ne « respecte un budget ». FC5 a servi plus haut, à trancher : à service égal, la vis trapézoïdale coûte moins qu’une vis à billes avec son frein, et le roulement avec sa butée moins que deux roulements à contact oblique.')}</p><p>${txt('La masse, le délai et l’aspect se traitent de la même façon. Écris ces contraintes à côté du FAST, pour ne pas les oublier au moment de choisir.')}</p></div></div>`}`; }; d();
  b.onclick = ev => { const u = ev.target.closest('[data-k]'); if (u) { k = u.dataset.k; d(); $(`[data-k="${k}"]`, b).focus({ preventScroll: true }); } };
};

/* ---------- 5. l'effort à fournir : du vent jusqu'au vérin ---------- */
O.effort = b => {
  let v = D.ventM; const d0 = el('<div></div>'); b.append(d0); b.append(el(`<div>${curseur('ef-v', 'Vitesse du vent', 0, 80, 5, v, x => x + nb + 'km/h')}<ol class="chaine" role="status"></ol></div>`));
  const T = toile(d0, 'Vantail fermé, vu de dessus : le vent pousse au milieu, à 1 m du gond ; le vérin retient avec un bras de levier de 0,20 m.', W => {
    const k = W / 2560, x0 = 535 * k, y0 = 122, H = y0 + 330 * k + 46, g = S('g'), q = D.geo(0), r = D.vent(v), sx = x => x0 + x * k, sy = y => y0 + y * k, tel = W < 520, fz = tel ? 14.5 : 16;
    const u = [(q.q[0] - q.p[0]) / q.l, (q.q[1] - q.p[1]) / q.l], h = -(q.p[0] * u[0] + q.p[1] * u[1]), H0 = [q.p[0] + u[0] * h, q.p[1] + u[1] * h], Lv = 22 + v * .62, Lf = 16 + Math.min(92, r.V / 60);
    let s = `<g transform="translate(${x0} ${y0}) scale(${k})" class="pic">${VERIN.plan(0)}</g>`;
    for (let i = 0; i < 9; i++) s += fle(sx(110 + i * 222), y0 - 14 - Lv * .7, 0, Lv * .7, 'var(--blu-l)', 2);
    s += fle(sx(1000), y0 - 14 - Lv, 0, Lv, 'var(--fp)', 5) + mot(sx(1000), y0 - 24 - Lv, `Vent : ${num(r.F)}${nb}N`, { f: fz + 1, g: 700, c: 'fp' });
    s += `<path d="M${n1(sx(0))} ${n1(sy(0))}L${n1(sx(H0[0]))} ${n1(sy(H0[1]))}" class="cot2"/>`;
    s += fle(sx(q.q[0] - u[0] * 30), sy(q.q[1] - u[1] * 30) + 16, u[0] * Lf, u[1] * Lf, 'var(--so)', 5);
    s += mot(sx(q.q[0]) + 6, sy(q.q[1]) + (tel ? 48 : 52), `Vérin : ${num(r.V)}${nb}N`, { f: fz + 1, g: 700, c: 'so', a: 'start' });
    s += `<path d="M${n1(sx(0))} ${y0 - 7}V${y0 - 12}" class="cot2"/>` + mot(sx(H0[0]) + 14, sy(H0[1]) + (tel ? 62 : 56), 'bras de levier 0,20 m', { f: fz - .5, a: 'start' }) + `<path d="M${n1(sx(H0[0] * .75) + 2)} ${n1(sy(H0[1] * .75) + 2)}L${n1(sx(H0[0]) + 12)} ${n1(sy(H0[1]) + (tel ? 48 : 42))}" class="rapp"/>`;
    g.innerHTML = s; return { h: H + 14, k: [g] };
  });
  const d = () => { const r = D.vent(v), li = (t1, f1, r1) => `<li><span>${t1}</span><i>${f1}</i><b>${r1}</b></li>`; $('#ef-v-o', b).textContent = v + nb + 'km/h';
    $('.chaine', b).innerHTML = li('Pression du vent', `½ × 1,225 × ${num(v / 3.6, 1)}²`, num(r.p) + nb + 'N/m²') + li('Effort sur le vantail', `${num(r.p)} × 1,28 × 3${nb}m²`, num(r.F) + nb + 'N') + li('Moment autour du gond', `${num(r.F)} × 1${nb}m`, num(r.M) + nb + 'N·m') + li('Effort du vérin', `${num(r.M)} ÷ ${num(r.b, 3)}${nb}m`, num(r.V) + nb + 'N'); };
  d(); b.oninput = ev => { v = +ev.target.value; d(); T.refait(); }; return () => T.stop();
};

/* ---------- 6. choisir la vis : deux épreuves et leur prix ---------- */
O.visser = b => {
  let d = 20; const jauge = (nom, val, seuil, max, u, bon, plus) => { const pc = x => Math.min(100, x / max * 100); return `<div class="jg ${bon ? 'bon' : 'mal'}"><p><b>${nom}</b><span>${bon ? oui : non}${plus}</span></p><div class="bar"><s style="width:${pc(val)}%"></s><u style="left:${pc(seuil[0])}%"><span class="${pc(seuil[0]) > 62 ? 'g' : ''}">${seuil[1]}</span></u><em>${u(val)}</em></div></div>`; };
  const go = () => {
    const r = D.vis(d), q = r.s >= D.marge;
    b.innerHTML = `<div class="vis3" role="group" aria-label="Diamètre de la vis">${[14, 16, 20].map(x => { const v = D.vis(x), ok = v.tient && v.s >= D.marge, R = x * 1.35; return `<button data-d="${x}" aria-pressed="${x === d}"><svg class="pic" viewBox="0 0 120 58" aria-hidden="true">${filet(4, 116, 29, R, (x - v.d3) / 2 * 1.35 * 1.6, 10.8)}</svg><b>Tr ${x} × 4</b></button>`; }).join('')}</div>
    <div role="status">${jauge('1. Le vent la fait-il tourner ?', r.al, [r.ph, `angle de frottement ${num(r.ph, 1)}°`], 9, v => `hélice ${num(v, 1)}°`, r.tient, r.tient ? 'Irréversible' : 'Réversible')}
    <p class="note">${txt(r.tient ? `L’angle de l’hélice est plus petit que l’angle de frottement : la vis ne tourne pas toute seule. Il reste ${num(r.ph - r.al, 1)}° de marge.` : `L’hélice est trop pentue : le frottement ne la retient plus. Le vent rouvre le portail.`)}</p>
    ${jauge('2. Plie-t-elle sous 3 300 N ?', r.s, [D.marge, `marge demandée ${D.marge}`], 14, v => num(v, 1), q, q ? 'Elle tient' : 'Trop fine')}
    <p class="note">${txt(`Elle flambe à ${num(Math.round(r.Fc / 100) * 100)} N, soit ${num(r.s, 1)} fois l’effort à tenir. Le fabricant de vis demande ${D.marge} fois.`)}</p>
    <dl class="deuxval"><div><dt>Rendement de la vis</dt><dd>${num(r.eta * 100)}${nb}%</dd></div><div><dt>Puissance du moteur</dt><dd>${num(r.Pm)}${nb}W</dd></div></dl></div>`;
  };
  const filet = (x0, x1, y, r, h, p) => { let u = `M${x0} ${y - r + h}`, w = ''; const N = Math.floor((x1 - x0) / p); for (let i = 0; i < N; i++) { const x = x0 + i * p; u += `L${n1(x + p * .15)} ${n1(y - r + h)}L${n1(x + p * .32)} ${n1(y - r)}L${n1(x + p * .62)} ${n1(y - r)}L${n1(x + p * .8)} ${n1(y - r + h)}`; w += `M${n1(x + p * .32)} ${n1(y - r)}L${n1(x + p * .82)} ${n1(y + r)}M${n1(x + p * .62)} ${n1(y - r)}L${n1(x + p * 1.12)} ${n1(y + r)}`; } const xe = x0 + N * p; u += `L${xe} ${n1(y - r + h)}V${n1(y + r - h)}`; for (let i = N - 1; i >= 0; i--) { const x = x0 + i * p + p / 2; u += `L${n1(Math.min(xe, x + p * .8))} ${n1(y + r - h)}L${n1(Math.min(xe, x + p * .62))} ${n1(y + r)}L${n1(x + p * .32)} ${n1(y + r)}L${n1(x + p * .15)} ${n1(y + r - h)}`; } return f('y', u + `L${x0} ${n1(y + r - h)}Z`) + t(w, 'stroke-width="1" opacity=".55"'); };
  go(); b.onclick = ev => { const q = ev.target.closest('[data-d]'); if (q) { d = +q.dataset.d; go(); $(`[data-d="${d}"]`, b).focus({ preventScroll: true }); } };
};

/* ---------- 7. un choix en entraîne un autre ---------- */
O.suite = b => {
  const v = D.vis(20), dp = 18, np = D.vitesse / (Math.PI * dp) * 60;   /* pignon de module 1,5 à 12 dents : hypothèse du cours */
  const C = {
    visTr: { tient: 1, eta: v.eta, P: v.Pm, n: v.n, L: [], dit: 'La vis fait deux métiers : elle pousse le vantail et elle le bloque. Rien à ajouter. On le paie en frottement : il faut un moteur plus puissant, et de la graisse.' },
    visBilles: { tient: 0, eta: .9, P: v.Pu / .9 / D.etaR, n: v.n, L: [['Tenir quand le moteur est arrêté', 'frein'], ['Relâcher le frein pour bouger', 'cmdFrein']], dit: 'Le moteur devient deux fois plus petit. Mais le vent peut repousser la tige, donc FC1 n’est plus servie. Il faut un frein, et une commande qui le relâche à chaque manœuvre : des pièces, des fils et du coût en plus.' },
    cremaillere: { tient: 0, eta: .95, P: v.Pu / .95 / .97 ** 3, n: np, L: [['Tenir quand le moteur est arrêté', 'frein'], ['Réduire encore la vitesse', 'epicyclo'], ['Protéger les dents', 'racleur']], dit: `Le pignon doit tourner très lentement : ${num(np)} tours par minute au lieu de ${num(v.n)}. Il faut donc un étage de réduction de plus, un frein, et un capot sur toute la crémaillère.` }
  };
  let k = 'visBilles'; const d = () => { const q = C[k]; b.innerHTML = `<div class="vis3" role="group" aria-label="Solution pour transformer la rotation en translation">${Object.keys(C).map(x => `<button data-k="${x}" aria-pressed="${x === k}">${pic3(x)}<b>${X.sol[x][0]}</b></button>`).join('')}</div>
  <div role="status"><dl class="deuxval trois"><div><dt>Tient sans courant</dt><dd>${q.tient ? oui + 'Oui' : non + 'Non'}</dd></div><div><dt>Rendement</dt><dd>${num(q.eta * 100)}${nb}%</dd></div><div><dt>Moteur</dt><dd>${num(q.P)}${nb}W</dd></div></dl>
  <h3 class="sst">Fonctions à ajouter au FAST</h3>${q.L.length ? `<ul class="ajouts">${q.L.map(x => `<li><b>${txt(x[0])}</b><i aria-hidden="true"></i><span>${pic3(x[1])}${X.sol[x[1]][0]}</span></li>`).join('')}</ul>` : `<p class="rien">${oui}Aucune.</p>`}<p>${txt(q.dit)}</p></div>`; }; d();
  b.onclick = ev => { const u = ev.target.closest('[data-k]'); if (u) { k = u.dataset.k; d(); $(`[data-k="${k}"]`, b).focus({ preventScroll: true }); } };
};

/* ---------- 8. le FAST retenu, chaque solution reliée à sa pièce ---------- */
O.retenu = b => {
  const L = X.retenu; let i = -1; b.innerHTML = '<div class="vcp"></div><div class="fa"></div><div class="lu" role="status"></div><div class="btns"><button class="btn" data-p="-1">Ligne précédente</button><button class="btn plein" data-p="1">Ligne suivante</button></div>';
  const marque = s => { $$('[data-i]', s).forEach(u => u.classList.toggle('pale', i >= 0 && +u.dataset.i !== i)); $$('[data-pc]', s).forEach(u => u.classList.toggle('pale', i >= 0 && !L[i][2].includes(u.dataset.pc))); };
  const bulle = (x, y, n, r = 13) => [S('circle', { cx: $f(x), cy: $f(y), r, class: 'bulle' }), texte(x, y, 30, String(n), { f: r > 11 ? 15 : 13, g: 700 })], ou = 120, but = q => q[2][q[2].length > 1 ? 1 : 0], dessin = (n, x, y, e) => { const g = S('g', { class: 'pic', transform: `translate(${$f(x)} ${$f(y)}) scale(${e})` }); g.innerHTML = P3[n]; return g; };
  /* la coupe couchée, au-dessus du FAST, à partir de 640 px */
  const A = toile($('.vcp', b), 'Vérin en coupe, avec les repères des solutions retenues.', W => {
    if (W < 640) return { h: 1, k: [] }; const ech = W / (VERIN.course ? 478 + ou + 52 : 1), g = S('g', { transform: `translate(${$f(26 * ech)} ${$f(62 * ech + 4)}) scale(${ech})`, class: 'pic' }); g.innerHTML = VERIN.coupe(ou); const P = VERIN.pt(ou), k = [g], yb = 62 * ech + 4 + 66 * ech; let xp = -99;
    L.map((q, n) => [but(q), n]).map(([p, n]) => [P[p][0], P[p][1], n]).sort((u, w) => u[0] - w[0]).forEach(([x, y, n]) => { const X1 = (x + 26) * ech, Y1 = (62 + y) * ech + 4 - 4, X2 = Math.max(X1, xp + 34); xp = X2; k.push(S('g', { 'data-i': n, class: 'fo' }, S('path', { d: `M${$f(X1)} ${$f(Y1)}L${$f(X2)} ${$f(yb - 13)}`, class: 'l lien', 'stroke-width': 1.6 }), S('circle', { cx: $f(X1), cy: $f(Y1), r: 3.6, class: 'pt' }), bulle(X2, yb, n + 1))); });
    return { h: yb + 18, k };
  }, marque);
  const B = toile($('.fa', b), 'FAST retenu de FP1, déplacer le vantail. ' + L.map(q => q[0] + ' : ' + q[1]).join('. ') + '.', W => {
    const p = W < 640, N = L.length, rh = p ? 78 : 66, gv = p ? 8 : 9, y0 = 66, gt = p ? 9 : 28, bw = p ? 34 : 52, lw = p ? 98 : 0, sw = p ? 90 : W * .42, fz = p ? 14.5 : 17, xf = bw + gt, fw = W - xf - gt - sw - (p ? lw + 3 : 0), xs = xf + fw + gt, H = N * rh + (N - 1) * gv, ym = n => y0 + n * (rh + gv) + rh / 2, k = [], bx = (x, y, w, h, m) => [S('rect', { x: $f(x), y: $f(y), width: $f(w), height: h, rx: 9, class: 'f net ' + m }), S('rect', { x: $f(x), y: $f(y), width: $f(w), height: h, rx: 9, class: 'l ' + m, 'stroke-width': 1.7 })];
    k.push(texte(1, 11, 200, 'Pourquoi ?', { f: p ? 15 : 17, g: 700, c: 'axe', a: 'start' }), texte(xs + sw, 11, 200, 'Comment ?', { f: p ? 15 : 17, g: 700, c: 'axe', a: 'end' }), S('path', { d: `M9 28H${$f(xs + sw - 9)}`, class: 'l fp', 'stroke-width': 2 }), S('path', { d: `M0 28l11-5.500v11zM${$f(xs + sw)} 28l-11-5.500v11z`, class: 'pil' }), texte(xf + fw / 2, 51, fw + 10, p ? 'Fonctions' : 'Fonctions techniques', { f: fz - 1, c: 'q' }), texte(xs + sw / 2, 51, sw + 20, 'Solutions', { f: fz - 1, c: 'q' }));
    k.push(S('rect', { x: 0, y: y0, width: bw, height: H, rx: 9, class: 'pil' })); { const u = S('text', { transform: `translate(${bw / 2 + 6} ${y0 + H / 2}) rotate(-90)`, 'text-anchor': 'middle', class: 't blanc', 'font-size': p ? 16.5 : 18, 'font-weight': 700 }); u.textContent = 'FP1 : déplacer le vantail'; k.push(u); }
    let P = null, E = 1; if (p) { E = (H + 40) / (478 + ou + 34); P = VERIN.pt(ou); const g = S('g', { transform: `matrix(0 ${$f(E * 100) / 100} ${$f(E * 100) / 100} 0 ${$f(W - 37)} ${y0 - 8})`, class: 'pic' }); g.innerHTML = VERIN.coupe(ou, 1); k.push(g); }
    L.forEach(([ft, so, pcs], n) => { const y = ym(n), g = [S('path', { d: `M${bw} ${y}H${xf}M${$f(xf + fw)} ${y}H${$f(xs)}`, class: 'l lien', 'stroke-width': 1.7 }), ...bx(xf, y - rh / 2, fw, rh, 'blu'), texte(xf + fw / 2 + (p ? 0 : 0), y, fw - (p ? 12 : 26), ft, { f: fz, g: 400 }), ...bx(xs, y - rh / 2, sw, rh, 'amb'), texte(p ? xs + sw / 2 : xs + 158, y, sw - (p ? 10 : 176), so, { f: fz, g: 600, a: p ? 'middle' : 'start' })];
      if (p) { const q = P[but(L[n])], X2 = W - 37 - Math.min(q[1], 20) * E, Y2 = y0 - 8 + q[0] * E, Xb = W - lw + 9, Yb = Y2 + (pcs[0] === 'palier' ? 9 : 0); g.push(...[S('path', { d: `M${$f(Xb)} ${$f(Yb)}L${$f(X2)} ${$f(Y2)}`, class: 'l lien', 'stroke-width': 1.6 }), S('circle', { cx: $f(X2), cy: $f(Y2), r: 3, class: 'pt' }), bulle(Xb, Yb, n + 1, 10), bulle(xs + 1, y - rh / 2 + 3, n + 1, 10)].flat()); } else g.push(...bulle(xs + 26, y, n + 1), dessin(L[n][4], xs + 54, y - 28, .7));
      k.push(S('g', { 'data-i': n, class: 'fo' }, g)); });
    return { h: y0 + H + (p ? 34 : 4), k };
  }, marque);
  const d = () => { $$('.vcp>svg,.fa>svg', b).forEach(marque); const q = L[i], bas = q && q[0][0].toLowerCase() + q[0].slice(1); $('.lu', b).innerHTML = q ? `<p><b class="fp">Comment</b> ${txt(`${bas} ? Avec ${q[3]}.`)}</p><p><b class="fp">Pourquoi</b> ${txt(`${q[3]} ? Pour ${bas}.`)}</p>` : `<p>${txt('Touche une ligne : elle se lit dans les deux sens, et ses pièces ressortent sur la coupe.')}</p>`; }; d();
  b.onclick = ev => { const p = ev.target.closest('[data-p]'), a = ev.target.closest('[data-i]'); if (p) { i = i < 0 ? (p.dataset.p > 0 ? 0 : L.length - 1) : (i + +p.dataset.p + L.length) % L.length; d(); } else if (a) { i = i === +a.dataset.i ? -1 : +a.dataset.i; d(); } };
  return () => { A.stop(); B.stop(); };
};

/* ---------- 10. le schéma cinématique, animé, et le tableau des surfaces ---------- */
O.cinematique = (b, s) => {
  let x = .45, vif = 0, sens = 1, t0 = 0; b.innerHTML = `<div class="cg"><svg class="cine" viewBox="0 14 640 216" role="img" aria-label="Schéma cinématique : le corps 0 est articulé sur le pilier, la vis 1 tourne dans le corps, la tige 2 avance et elle est articulée sur le vantail"><g id="ci"></g></svg><ul class="lgc"><li class="k0">0 : corps</li><li class="k1">1 : vis</li><li class="k2">2 : écrou et tige</li></ul><div class="btns"><button class="btn" id="ci-b">Faire tourner la vis</button></div></div>`;
  const hach = (x0, y, n, q = 1) => `<path d="M${x0} ${y}H${x0 + n * 11}" class="k0"/><path d="${Array.from({ length: n }, (_, i) => `M${x0 + 3 + i * 11} ${y}l-8 ${q * 9}`).join('')}" class="k0 fin"/>`;
  const d = () => {
    const xe = 270 + x * 130, xt = xe + 190, y = 112, ph = x * 60;
    $('#ci', b).innerHTML = `<path d="M40 ${y}H596" class="mix"/>
    ${hach(18, 176, 5)}<path d="M40 ${y + 12}V176" class="k3"/><circle cx="40" cy="${y}" r="12" class="k3 plein"/>
    <path d="M52 ${y}H84V56H470V${y - 15}M84 ${y}V168H470V${y + 15}" class="k0"/>
    <path d="M128 56V${y - 13}M128 168V${y + 13}" class="k0"/><rect x="104" y="${y - 13}" width="48" height="26" class="k0 plein"/>
    <path d="M97 ${y}H440M97 ${y - 10}V${y + 10}M159 ${y - 10}V${y + 10}" class="k1"/>
    <rect x="${n1(xe - 24)}" y="${y - 13}" width="48" height="26" class="k2 plein"/><path d="${[0, 1, 2, 3].map(i => { const u = xe - 24 + ((i * 12 + ph) % 48); return u < xe + 14 ? `M${n1(u)} ${y - 13}l10 26` : ''; }).join('')}" class="k1 fin"/><path d="M${n1(xe - 24)} ${y}H${n1(xe + 24)}" class="k1 fin" stroke-dasharray="3 3"/>
    <path d="M${n1(xe)} ${y - 13}V${y - 32}H${n1(xe + 60)}V${y - 32}M${n1(xe)} ${y + 13}V${y + 32}H${n1(xe + 60)}" class="k2"/><path d="M${n1(xe + 60)} ${y - 32}L${n1(xe + 74)} ${y}L${n1(xe + 60)} ${y + 32}" class="k2"/>
    <path d="M${n1(Math.max(xe + 74, 0))} ${y}H${n1(xt - 12)}" class="k2"/>
    <rect x="446" y="${y - 15}" width="48" height="30" class="k0 plein"/><path d="M446 ${y}H494" class="k2"/>
    <circle cx="${n1(xt)}" cy="${y}" r="12" class="k2 plein"/><path d="M${n1(xt)} ${y + 12}V176" class="k3"/><rect x="${n1(xt - 30)}" y="176" width="60" height="16" rx="3" class="k3 plein"/>
    <text x="44" y="208">pilier</text><text x="${n1(xt)}" y="211">vantail</text><text x="128" y="40">pivot</text><text x="${n1(xe)}" y="192">hélicoïdale</text><text x="470" y="40">pivot glissant</text>`;
  }; d();
  const pas = h => { if (!vif) return; const dt = Math.min(60, h - (t0 || h)); t0 = h; x += sens * dt * .00028; if (x >= 1) { x = 1; sens = -1; } if (x <= 0) { x = 0; sens = 1; } d(); vif = requestAnimationFrame(pas); };
  b.onclick = ev => { if (!ev.target.closest('#ci-b')) return; if (vif) { cancelAnimationFrame(vif); vif = 0; } else if (calme()) { x = x > .5 ? 0 : 1; d(); return; } else { t0 = 0; vif = requestAnimationFrame(pas); } $('#ci-b', b).textContent = vif ? 'Arrêter la vis' : 'Faire tourner la vis'; };
  const tb = el('<div class="surf"></div>'); b.append(tb); O.tableau(tb, s); return () => cancelAnimationFrame(vif);
};

/* ---------- 11. AMDEC : trois notes, un produit, une action. s = { L: [[pièce, image, cause, panne, effet, G, F, D, action]] }, déjà rangées de la plus critique à la moins critique ---------- */
O.amdec = (b, s) => { const note = (t1, v) => `<span><small>${t1}</small><b>${v}</b></span>`; b.innerHTML = `<ul class="amd">${s.L.map(q => `<li><div class="dess">${pic3(q[1])}</div><div><h3>${q[0]}</h3><p>${txt(`<b>${q[2]}</b> → ${q[3]} → ${q[4]}`)}</p><div class="crit">${note('Gravité', q[5])}<i>×</i>${note('Fréquence', q[6])}<i>×</i>${note('Non-détection', q[7])}<i>=</i><span class="tt"><small>Criticité</small><b>${q[5] * q[6] * q[7]}</b></span></div><p class="act"><b>Action</b> ${txt(q[8])}</p></div></li>`).join('')}</ul><p class="note">${txt('Notes de 1 à 4, données pour l’exemple. Dans un vrai projet, on les fixe à plusieurs, avec une échelle écrite avant de commencer.')}</p>`; };
}
