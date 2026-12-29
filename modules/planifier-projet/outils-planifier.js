/* outils-planifier.js — les schémas des chapitres 5 à 8 : besoin, anteriorites, erreurs, liens4, rangs, notations, aller, retour, marges, chemins, glisse, ligne, ganttc, jalons, tard, plancharge, conflit, risques, chance. */
{
const { $, $$, txt, num, nu, eu, jo, seg, surSeg, reg, tc, lgd } = K, O = OUTILS, E = ETUDE, C = CALCUL, T = E.T, R0 = E.ref.R;
const { n, larg, mot, bloc, rect, trait, losange, lien, image, pastille, toile } = DES;
const jour = j => C.dit(E.cal.date(j)), qui = g => E.gens[g], suite = c => E.taches.filter(t => t.p.includes(c)).map(t => t.c), et = L => (L.length < 2 ? L.join('') : L.slice(0, -1).join(', ') + ' et ' + L[L.length - 1]), pas = (g = 'e') => `<div class="pasa"><button type="button" class="btn" data-pas="-1">Précédent${g}</button><output></output><button type="button" class="btn" data-pas="1">Suivant${g}</button></div>`;
/* une tâche dans une petite carte de schéma : son image, sa lettre, son nom court */
const carte = (x, y, w, h, c, cl = 'bt', nom) => rect(x, y, w, h, cl, 9) + image(T[c].i, x + w / 2 - 21, y + 9, 42) + pastille(x + 13, y + 13, c, 0, 10) + mot(x + w / 2, y + h - 10, nom || T[c].kp || T[c].k, 14, 'md f6');

/* ---------- 5. l'ordre ---------- */
/* ce qu'une tâche reçoit, ce qu'elle donne, et à qui */
O.besoin = b => {
  let e = 'R'; b.innerHTML = seg([['E', 'E. Avant-projet'], ['K', 'K. Plans'], ['R', 'R. Montage']], e, 'La tâche étudiée') + '<div class="vue"></div><p class="note"></p>';
  const D = toile($('.vue', b), 'Ce que la tâche reçoit à gauche, ce qu’elle donne à droite', w => {
    const p = T[e].p, s = suite(e), tel = w < 520, bw = tel ? Math.min(92, w * .28) : 128, bh = 92, gy = 16, N = Math.max(p.length, s.length, 1), H = 34 + N * (bh + gy) - gy + 4, my = 34 + (H - 38) / 2, k = [], xm = w / 2, cw = tel ? Math.min(104, w * .29) : 150, ch = tel ? 118 : 132;
    k.push(mot(bw / 2, 16, 'Il lui faut', 15, 'md mu'), mot(xm, 16, 'La tâche', 15, 'md mu'), mot(w - bw / 2, 16, 'Elle permet', 15, 'md mu'));
    const col = (L, x, f) => L.forEach((c, i) => { const y = my - (L.length * (bh + gy) - gy) / 2 + i * (bh + gy), cy = y + bh / 2, z = my + (i - (L.length - 1) / 2) * 22; k.push(carte(x, y, bw, bh, c)); const a = x < xm ? x + bw : xm + cw / 2, d = x < xm ? xm - cw / 2 : x, m = (a + d) / 2; k.push(lien(x < xm ? [[a, cy], [m, cy], [m, z], [d, z]] : [[a, z], [m, z], [m, cy], [d, cy]])); });
    col(p, 0); col(s, w - bw);
    k.push(rect(xm - cw / 2, my - ch / 2, cw, ch, 'bp', 11) + rect(xm - 29, my - ch / 2 + 27, 58, 58, 'bn', 10) + image(T[e].i, xm - 23, my - ch / 2 + 33, 46) + mot(xm, my - ch / 2 + 21, e, 19, 'md ti bl') + mot(xm, my + ch / 2 - 12, T[e].k, 16, 'md f7 bl'));
    return { h: H, k: k.join('') };
  });
  const va = () => { $('.note', b).innerHTML = txt({ E: 'L’avant-projet compare et chiffre. Il lui faut donc les solutions étudiées et les devis reçus.', K: 'On ne cote pas une pièce qui peut encore changer. Il faut que le corps soit dessiné et que le calcul soit bon.', R: 'Un seul carton manque, et le montage attend. C’est l’endroit le plus fragile du planning.' }[e]); D.refait(); };
  va(); surSeg(b, k => { e = k; va(); }); return D.stop;
};

/* le tableau d'antériorité : la ligne choisie montre ses voisines */
O.anteriorites = b => {
  b.innerHTML = `<table class="ant"><thead><tr><th scope="col">Tâche</th><th scope="col">Durée</th><th scope="col">Attend</th></tr></thead><tbody>${E.taches.map(t => `<tr data-c="${t.c}"><th scope="row"><div>${tc(t.c)}<span>${txt(t.n)}</span></div></th><td>${t.d}</td><td>${t.p.map(c => tc(c)).join(' ') || '<span class="mu">rien</span>'}</td></tr>`).join('')}</tbody></table>`;
};

/* trois erreurs qu'on trouve dans presque tous les premiers tableaux */
O.erreurs = b => {
  const bo = (x, y, c, cl = 'bt') => rect(x, y, 44, 38, cl, 8) + mot(x + 22, y + 26, c, 20, 'md ti tl'), S = k => `<svg class="sv" viewBox="0 0 250 104" aria-hidden="true">${k}</svg>`, croix = (x, y) => `<circle cx="${x}" cy="${y}" r="11" class="crx"/>` + trait(`M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8`, 'cri2');
  const L = [
    ['Le lien en trop', 'On écrit que F attend C et E. Mais E attend déjà C. Le lien de C à F ne change rien : on l’efface.', S(bo(3, 58, 'C') + bo(103, 58, 'E') + bo(203, 58, 'F') + lien([[47, 77], [103, 77]]) + lien([[147, 77], [203, 77]]) + lien([[25, 58], [25, 20], [225, 20], [225, 58]], 'ti2') + croix(125, 20))],
    ['La boucle', 'K attend M, M attend R, et R attend K. Aucune des trois ne peut commencer. Il y a un lien à l’envers.', S(bo(3, 33, 'K') + bo(103, 33, 'M') + bo(203, 33, 'R') + lien([[47, 52], [103, 52]]) + lien([[147, 52], [203, 52]]) + lien([[225, 71], [225, 93], [25, 93], [25, 71]], 'ti2') + croix(125, 93))],
    ['Le bout perdu', 'Personne n’attend le banc d’essai. Alors à quoi sert-il ? Il manque un lien : ici, vers les essais.', S(bo(3, 6, 'E') + bo(103, 6, 'Q') + bo(203, 58, 'S') + lien([[47, 25], [103, 25]]) + lien([[147, 25], [225, 25], [225, 58]], 'ti2') + mot(196, 17, '?', 20, 'md ti cl'))]
  ];
  b.innerHTML = `<ul class="err">${L.map(x => `<li>${x[2]}<div><h3>${x[0]}</h3><p>${txt(x[1])}</p></div></li>`).join('')}</ul>`;
};

/* les quatre liens possibles entre deux tâches, plus le décalage */
O.liens4 = b => {
  const G = 20, L = [
    ['Fin-début', 'FD', 'Le plus courant : la seconde attend la fin de la première.', ['Faire les plans', 0, 6], ['Usiner les pièces', 6, 10], 0],
    ['Fin-début, avec 4 jours d’avance', 'FD − 4 j', 'Les plans des premières pièces sont figés : on lance l’usinage sans attendre les derniers.', ['Faire les plans', 0, 6], ['Usiner les pièces', 2, 10], 1],
    ['Début-début', 'DD + 2 j', 'Le rapport commence deux jours après le début des essais, dès les premières mesures.', ['Essayer le prototype', 0, 10], ['Écrire le rapport', 2, 9], 2],
    ['Fin-fin', 'FF + 1 j', 'Le contrôle suit l’usinage pièce par pièce, et finit un jour après lui.', ['Usiner les pièces', 0, 10], ['Contrôler', 5, 6], 3]
  ];
  b.innerHTML = '<ul class="l4">' + L.map(x => `<li><h3>${txt(x[0])}<b>${txt(x[1])}</b></h3><div class="vue"></div><p>${txt(x[2])}</p></li>`).join('') + '</ul>';
  const D = $$('.vue', b).map((v, i) => toile(v, L[i][0], w => {
    const [, , , a, z, t] = L[i], u = Math.min((w - 12) / 17, 30), x = q => 1 + q * u, br = (y, q, c) => { const la = larg(q[0], 14.5, 600), l = q[2] * u, dans = la < l - 10; return rect(x(q[1]), y, l, 24, c, 5) + (dans ? mot(x(q[1]) + l / 2, y + 17, q[0], 14.5, 'md f6' + (c === 'bp' ? ' bl' : '')) : mot(x(q[1]) + l + 7, y + 17, q[0], 14.5, 'f6')); }, x1 = x(a[1]), x2 = x(a[1] + a[2]), z1 = x(z[1]), z2 = x(z[1] + z[2]);
    const lk = [[[x2, 13], [x2 + 9, 13], [x2 + 9, 37], [z1 + 9, 37], [z1 + 9, 50]], [[x2, 13], [x2 + 9, 13], [x2 + 9, 37], [z1 + 9, 37], [z1 + 9, 50]], [[x1 + u, 25], [x1 + u, 62], [z1, 62]], [[x2, 13], [x2 + 11 + u, 13], [x2 + 11 + u, 62], [z2, 62]]][t];
    return { h: 76, k: br(1, a, 'bb') + br(50, z, 'bp') + lien(lk, 'vif', 5, 8) };
  }).stop);
  return () => D.forEach(f => f());
};

/* ranger par rang : on barre les tâches placées, celles qui n'attendent plus rien forment le rang suivant */
O.rangs = b => {
  const N = C.rangs(E.taches), M = Math.max(...Object.values(N)); let e = 5;
  b.innerHTML = `<div class="rg"></div><div class="lu" aria-live="polite"></div>${pas('')}`;
  const va = () => {
    $('.rg', b).innerHTML = `<ol class="rgs">${Array.from({ length: M }, (_, i) => `<li class="${i + 1 === e ? 'on' : i + 1 > e ? 'pas' : ''}"><small>${i + 1}</small>${E.taches.filter(t => N[t.c] === i + 1).map(t => tc(t.c)).join('')}</li>`).join('')}</ol>`;
    const L = E.taches.filter(t => N[t.c] === e), att = [...new Set(L.flatMap(t => t.p))];
    $('.lu', b).innerHTML = `<p>${txt(e === 1 ? `<b>Rang 1.</b> A n’attend rien : elle ouvre le réseau.` : `<b>Rang ${e}.</b> ${L.length > 1 ? `${et(L.map(t => t.c))} n’attendent` : `${L[0].c} n’attend`} plus rien, car ${et(att)} ${att.length > 1 ? 'sont déjà placées' : 'est déjà placée'}.`)}</p>`;
    $('output', b).textContent = `Rang ${e} sur ${M}`; $('[data-pas="-1"]', b).disabled = e === 1; $('[data-pas="1"]', b).disabled = e === M;
  }; va(); b.onclick = ev => { const x = ev.target.closest('[data-pas]'); if (x) { e += +x.dataset.pas; va(); } };
};

/* ---------- 6. le PERT ---------- */
/* une case en grand, avec le nom de chaque nombre */
O.case = b => toile(b, 'La case de la tâche L : début au plus tôt 20, durée 30, fin au plus tôt 50, début au plus tard 22, marge totale 2, fin au plus tard 52', w => DIA.legende(w)).stop;

/* le même morceau de planning dans les deux notations */
O.notations = b => {
  b.innerHTML = `<div class="deux"><section><h3>La tâche dans une case</h3><div class="vue"></div><p>${txt('On l’appelle « potentiel-tâches ». La flèche veut dire « attend ». Les logiciels et ce cours l’utilisent.')}</p></section><section><h3>La tâche sur une flèche</h3><div class="vue"></div><p>${txt('On l’appelle « potentiel-étapes ». C’est le PERT d’origine. Un rond est une étape : tôt à gauche, tard à droite.')}</p></section></div>`;
  const [v1, v2] = $$('.vue', b), L = ['B', 'C', 'D', 'E'];
  const D1 = toile(v1, 'B, puis C et D en parallèle, puis E : une case par tâche', w => {
    const bw = 74, bh = 92, x = [2, (w - bw) / 2, (w - bw) / 2, w - bw - 2], y = [62, 8, 118, 62], pos = Object.fromEntries(L.map((c, i) => [c, [x[i], y[i]]])), k = [];
    const cas = c => { const [X, Y] = pos[c], r = R0[c], u = bw / 3, m = (i, t, bas, cl = '') => mot(X + u * (i + .5), Y + (bas ? bh - 7 : 16), num(t), 14, 'md f6 ' + cl); return rect(X, Y, bw, bh, 'bt', 7) + trait(`M${n(X)} ${Y + 22}h${bw}M${n(X)} ${Y + bh - 22}h${bw}M${n(X + u)} ${Y}v22M${n(X + 2 * u)} ${Y}v22M${n(X + u)} ${Y + bh - 22}v22M${n(X + 2 * u)} ${Y + bh - 22}v22`, 'gr') + m(0, r.es) + m(1, r.d, 0, 'mu') + m(2, r.ef) + m(0, r.ls, 1) + m(1, r.mt, 1, 'tl') + m(2, r.lf, 1) + mot(X + bw / 2, Y + bh / 2 + 8, c, 24, 'md ti tl'); };
    const m1 = (x[0] + bw + x[1]) / 2, m2 = (x[1] + bw + x[3]) / 2, cy = i => y[i] + bh / 2;
    k.push(lien([[x[0] + bw, cy(0)], [m1, cy(0)], [m1, cy(1)], [x[1], cy(1)]]), lien([[x[0] + bw, cy(0)], [m1, cy(0)], [m1, cy(2)], [x[1], cy(2)]]), lien([[x[1] + bw, cy(1)], [m2, cy(1)], [m2, cy(3) - 9], [x[3], cy(3) - 9]]), lien([[x[1] + bw, cy(2)], [m2, cy(2)], [m2, cy(3) + 9], [x[3], cy(3) + 9]]));
    return { h: 218, k: k.join('') + L.map(cas).join('') };
  });
  const D2 = toile(v2, 'Le même morceau en potentiel-étapes, avec une tâche fictive en pointillé', w => {
    const r = 21, y = 108, X = [r + 2, w * .29, w * .5, w * .69, w - r - 2], P = [[X[0], y], [X[1], y], [X[2], 184], [X[3], y], [X[4], y]], V = [[1, 5, 5], [2, 9, 9], [3, 15, 17], [4, 17, 17], [5, 20, 20]];
    const f = (a, z, t, s, cl = '', dy = -9) => { const [x1, y1] = P[a], [x2, y2] = P[z], q = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / q, v = (y2 - y1) / q; return lien([[x1 + u * r, y1 + v * r], [x2 - u * r, y2 - v * r]], cl, 0, 8) + (t ? mot((x1 + x2) / 2, (y1 + y2) / 2 + dy, t, 19, 'md ti tl halo') : '') + (s ? mot((x1 + x2) / 2, (y1 + y2) / 2 + dy + 27, s, 13.5, 'md mu halo') : ''); };
    const etape = ([i, a, z], q) => { const [x, Y] = P[q]; return `<circle cx="${n(x)}" cy="${Y}" r="${r}" class="et"/>` + trait(`M${n(x - r)} ${Y}H${n(x + r)}M${n(x)} ${Y}V${Y + r}`, 'gr') + mot(x, Y - 5, i, 14, 'md f7') + mot(x - 9.5, Y + 13, a, 12, 'md f6') + mot(x + 9.5, Y + 13, z, 12, 'md f6'); };
    return { h: 218, k: f(0, 1, 'B', '4 j') + f(1, 3, 'C', '8 j') + f(1, 2) + mot((P[1][0] + P[2][0]) / 2 - 17, (P[1][1] + P[2][1]) / 2 + 15, 'D', 19, 'md ti tl halo') + mot((P[1][0] + P[2][0]) / 2 - 17, (P[1][1] + P[2][1]) / 2 + 33, '6 j', 13.5, 'md mu halo') + f(2, 3, '', '', 'fic') + f(3, 4, 'E', '3 j') + mot((P[2][0] + P[3][0]) / 2 + 18, (P[2][1] + P[3][1]) / 2 + 17, 'fictive', 13.5, 'mu halo') + mot((P[2][0] + P[3][0]) / 2 + 18, (P[2][1] + P[3][1]) / 2 + 33, '0 jour', 13.5, 'mu halo') + V.map(etape).join('') };
  });
  return () => { D1.stop(); D2.stop(); };
};

/* l'aller et le retour, tâche par tâche, sur le vrai réseau */
const parcours = (b, sens) => {
  const aller = sens === 'aller', Or = aller ? E.ref.ordre : [...E.ref.ordre].reverse(), NT = Or.length; let e = Or.indexOf(aller ? 'R' : 'E') + 1;
  b.innerHTML = `<div class="calc" aria-live="polite"></div>${pas()}<div class="vue touche"></div>`;
  const D = toile($('.vue', b), aller ? 'Le réseau, avec les dates au plus tôt calculées jusqu’ici' : 'Le réseau, avec les dates au plus tard calculées depuis la fin', w => DIA.reseau(w, { r: E.ref, tot: aller ? e : undefined, tard: aller ? 0 : e, sel: Or[e - 1] }));
  const va = () => {
    const t = T[Or[e - 1]], r = R0[t.c]; let q, v, ch, sep;
    if (aller) { q = t.p.map(c => [c, R0[c].ef]); v = r.es; ch = 'le plus grand'; } else { q = suite(t.c).map(c => [c, R0[c].ls]); v = r.lf; ch = 'le plus petit'; }
    const src = q.length ? q.map(([c, x]) => `<span class="${x === v ? 'pris' : ''}">${tc(c)}${aller ? 'finit' : 'commence'} <b>${x}</b></span>`).join('') : `<span class="pris">${aller ? 'Rien à attendre : <b>0</b>' : `Fin de l’étude : <b>${v}</b>`}</span>`;
    $('.calc', b).innerHTML = `<h3>${tc(t.c)} ${txt(t.n)}</h3><div class="srcs">${src}</div><p>${txt(q.length > 1 ? `On garde ${ch} : <b>${v}</b>. ` : '')}${txt(aller ? `Au plus tôt, elle commence à <b>${r.es}</b> et finit à ${r.es} + ${r.d} = <b>${r.ef}</b>.` : `Au plus tard, elle finit à <b>${r.lf}</b> et commence à ${r.lf} − ${r.d} = <b>${r.ls}</b>.`)}</p>`;
    $('output', b).textContent = `${e} sur ${NT}`; $('[data-pas="-1"]', b).disabled = e === 1; $('[data-pas="1"]', b).disabled = e === NT; D.refait();
  }; va();
  b.onclick = ev => { const p = ev.target.closest('[data-pas]'), c = ev.target.closest('[data-t]'); if (p) e += +p.dataset.pas; else if (c) e = Or.indexOf(c.dataset.t) + 1; else return; va(); }; return D.stop;
};
O.aller = b => parcours(b, 'aller'); O.retour = b => parcours(b, 'retour');

/* marge totale et marge libre : N peut glisser, mais il pousse P */
O.marges = b => {
  let q = 6; b.innerHTML = '<div class="vue"></div>' + reg('ma-n', 'Retard de la carte N', 0, 20, q) + '<div class="lu" aria-live="polite"></div>';
  const D = toile($('.vue', b), 'La carte N, le programme P et le montage R sur une ligne de temps', w => {
    const x0 = 20, x1 = 58, u = (w - 30) / (x1 - x0), x = v => 30 + (v - x0) * u, y = [40, 92, 144], X = C.reseau(E.avec({ N: 10 + 0 })), dN = R0.N.es + q, dP = dN + 10, dR = Math.max(52, dP + 5), k = [];
    [20, 30, 40, 50].forEach(v => k.push(trait(`M${n(x(v))} 24V186`, 'fin') + mot(x(v), 16, 'jour ' + v, 14, 'md mu')));
    const br = (i, c, d, l, nom, cr) => pastille(12, y[i] + 14, c, cr, 12) + rect(x(d), y[i], l * u, 28, cr ? 'bp cr' : 'bb', 5) + mot(x(d) + l * u / 2, y[i] + 19.5, l * u > larg(nom, 15, 600) + 6 ? nom : '', 15, 'md f6' + (cr ? ' bl' : ''));
    k.push(rect(x(dP + 5), y[1] + 4, Math.max(0, x(dR) - x(dP + 5)), 20, 'mg', 3) + (dR - dP - 5 > 3 ? mot((x(dP + 5) + x(dR)) / 2, y[1] + 19, dR - dP - 5 + ' j', 15, 'md f7 halo') : ''));
    if (q) k.push(rect(x(20), y[0] + 4, q * u, 20, 'ret', 3)); k.push(br(0, 'N', dN, 10, 'Carte', q >= 17) + br(1, 'P', dP, 5, w > 560 ? 'Programme' : 'Prog.', q >= 17) + br(2, 'R', dR, 3, 'Montage', 1));
    k.push(lien([[x(dN + 10) - 6, y[0] + 28], [x(dN + 10) - 6, y[1] + 14], [x(dP), y[1] + 14]].map((p, i) => (i === 2 ? [x(dP), y[1] + 14] : p)), 'fi2', 3, 6));
    if (dR > 52) k.push(trait(`M${n(x(52))} ${y[2] - 8}V${y[2] + 36}`, 'dp') + mot(x(52) - 6, y[2] + 20, 'prévu', 14, 'fi fl f6')); else k.push(mot(x(52) - 8, y[2] + 20, 'Montage', 15, 'fi f6')); return { h: 190, k: k.join('') };
  });
  const va = () => { $('output', b).textContent = jo(q); const m = 17 - q; $('.lu', b).className = 'lu' + (q > 17 ? ' cr' : ''); $('.lu', b).innerHTML = `<p>${txt(q === 0 ? 'N a <b>17 jours de marge totale</b>, mais <b>0 jour de marge libre</b> : dès qu’elle glisse, elle pousse P.' : q <= 17 ? `P commence ${jo(q)} plus tard, avec la même durée. Il lui reste <b>${jo(m)}</b> de marge${m ? ', et le montage ne bouge pas.' : ' : N et P viennent de devenir critiques.'}` : `La marge est vide. Le montage recule de <b>${jo(q - 17)}</b>, et toute l’étude avec lui.`)}</p>`; D.refait(); };
  $('input', b).oninput = e => { q = +e.target.value; va(); }; va(); return D.stop;
};

/* tous les chemins, du plus long au plus court */
O.chemins = b => {
  const L = C.chemins(E.taches);
  const D = toile(b, `Les ${L.length} chemins du réseau : le plus long fait ${L[0].d} jours`, w => {
    const u = (w - 46) / L[0].d, h = 27, g = 11, k = [];
    L.forEach((p, i) => { let x = 0; const y = i * (h + g); p.k.forEach(c => { const l = T[c].d * u; k.push(rect(x, y, l - 2, h, i ? 'bb' : 'bp cr', 4) + (l > 13 ? mot(x + l / 2 - 1, y + 19.5, c, 16, 'md ti ' + (i ? 'tl' : 'bl')) : '')); x += l; }); k.push(mot(x + 6, y + 20, p.d + ' j', 17, 'f7' + (i ? '' : ' cl'))); });
    return { h: L.length * (h + g) - g, k: k.join('') };
  }); return D.stop;
};

/* une tâche prend du retard : le réseau se recalcule */
O.glisse = b => {
  const M = { C: 5, D: 5, L: 5, N: 20 }; let c = 'L', q = 4;
  b.innerHTML = seg([['C', 'C. Solutions'], ['D', 'D. Devis'], ['L', 'L. Moteur'], ['N', 'N. Carte']], c, 'La tâche en retard') + reg('gl-q', 'Son retard', 0, 20, q) + '<dl class="vals n3"></dl><p class="lu" aria-live="polite"></p><div class="vue"></div>';
  const X = () => C.reseau(E.avec({ [c]: T[c].d + q })), D = toile($('.vue', b), 'Le réseau recalculé avec ce retard', w => DIA.reseau(w, { r: X(), t: E.avec({ [c]: T[c].d + q }), crit: 1, sel: c }));
  const va = () => {
    const x = X(), d = x.duree - 70, m = 75 - x.duree; $('output', b).textContent = jo(q);
    $('.vals', b).innerHTML = [['Fin de l’étude', `jour${K.nb}${x.duree}`], ['Retard de l’étude', jo(d)], ['Réserve restante', m < 0 ? 'dépassée' : jo(m)]].map(z => `<div><dt>${z[0]}</dt><dd>${z[1]}</dd></div>`).join('');
    const mt = R0[c].mt, l = $('.lu', b); l.className = 'lu' + (m < 0 ? ' cr' : d ? ' oc' : ''); l.innerHTML = txt(q === 0 ? 'Aucun retard : c’est le réseau de départ.' : mt === 0 ? `${c} est critique. Chaque jour perdu ici est un jour perdu pour toute l’étude.` : d === 0 ? `${c} avait ${jo(mt)} de marge. ${q === mt ? 'Elle est vide : un nouveau chemin devient critique.' : 'Le retard tient dedans : la fin ne bouge pas.'}` : `Les ${jo(mt)} de marge absorbent une partie du retard. Le reste, ${jo(d)}, repousse la fin.`); D.refait();
  }; va(); $('input', b).oninput = e => { q = +e.target.value; va(); }; surSeg(b, k => { c = k; va(); }); return D.stop;
};

/* ---------- 7. le Gantt ---------- */
/* une ligne de Gantt, expliquée */
O.ligne = b => {
  const D = toile(b, 'Une ligne de Gantt : la barre du 15 au 18 février, la marge les 19 et 22 février, le week-end, et le jalon', w => {
    const d0 = C.jour('2027-02-22'), J = Array.from({ length: 12 }, (_, i) => C.plus(d0, i)), u = w / 12, y = 62, k = [], s = ['D', 'L', 'M', 'M', 'J', 'V', 'S'], x = i => i * u, fin = 8 /* mardi 2 mars, le soir : index 8 inclus */;
    J.forEach((d, i) => { const we = d.getUTCDay() % 6 === 0; if (we) k.push(rect(x(i), 44, u, 98, 'we', 0)); k.push(trait(`M${n(x(i))} 44V142`, 'fin') + mot(x(i) + u / 2, 14, s[d.getUTCDay()], 14, 'md mu') + mot(x(i) + u / 2, 34, d.getUTCDate(), 16, 'md f6')); });
    k.push(trait(`M0 44H${w}M0 142H${w}M${w - .5} 44V142`, 'fin'));
    /* K du 23 février au 2 mars, puis M */
    k.push(rect(x(1), y, u * 8, 28, 'bp cr', 6) + mot(x(5), y + 19.5, 'K. Faire les plans', 16, 'md f6 bl') + rect(x(9), y + 44, u * 3, 28, 'bp cr', 6) + mot(x(10.5), y + 63.5, 'M. Usinage', w < 460 ? 13.5 : 16, 'md f6 bl') + lien([[x(9) - 9, y + 28], [x(9) - 9, y + 58], [x(9), y + 58]], 'crf', 4, 7) + losange(x(9), y + 14, 11, 'jn bo'));
    const nt = (xx, yy, L, t, c = 'md') => { L.forEach((l, i) => k.push(mot(xx, yy + 17 + i * 18, l, 15, c + (i ? ' mu' : ' f6')))); };
    const y2 = 160, rep = (xx, a) => trait(`M${n(xx)} ${a}V${y2}`, 'rp');
    k.push(rep(x(1) + 3, y + 28), rep(x(5) + u / 2 - 2, 142)); nt(Math.max(0, x(1) - 24), y2 + 4, ['Début', 'mar. 23 fév.'], '', ''); nt(x(5), y2 + 4, ['Week-end', 'la barre passe'], '', 'md'); k.push(mot(x(9) + 17, y + 9, 'Jalon J3', 15, 'f7') + mot(x(9) + 17, y + 26, 'mar. 2 mars', w < 460 ? 13.5 : 15, 'mu'));
    return { h: y2 + 44, k: k.join('') };
  }); return D.stop;
};

/* le Gantt complet, couche par couche */
O.ganttc = b => {
  let e = 'crit'; b.innerHTML = seg([['barres', 'Les barres'], ['marges', 'Les marges'], ['crit', 'Le chemin critique']], e, 'Ce que montre le Gantt') + '<div class="vue"></div>' + '<div class="lg2"></div><p class="note"></p>';
  const D = toile($('.vue', b), 'Le diagramme de Gantt de l’étude, du 4 janvier au 19 avril 2027', w => DIA.gantt(w, { r: E.ref, crit: e === 'crit', marge: e !== 'barres', liens: e === 'crit' && w >= 700, jalons: 1, promis: e === 'barres' ? 0 : 75 }));
  const va = () => { $('.lg2', b).innerHTML = lgd([['t', 'Tâche'], ...(e === 'crit' ? [['c', 'Tâche critique']] : []), ...(e === 'barres' ? [] : [['m', 'Marge totale']]), ['j', 'Jalon'], ['fe', 'Jour férié']]); $('.note', b).innerHTML = txt({ barres: 'Dix-sept barres. Leur longueur est la durée, leur place est la date. Les bandes grises sont les week-ends.', marges: 'Une zone hachurée montre jusqu’où la tâche peut glisser sans repousser la fin. N et P partagent la même marge.', crit: 'Les barres pleines s’enchaînent sans un jour vide, du 4 janvier au 12 avril. La zone verte est la réserve du projet : cinq jours avant la date promise.' }[e]); D.refait(); };
  va(); surSeg(b, k => { e = k; va(); }); return D.stop;
};

/* les cinq jalons : une date, une question, une décision */
O.jalons = b => {
  b.innerHTML = `<ol class="jals">${E.jalons.map(j => `<li><div class="jd"><i></i><b>${j.c}</b><span>${jour(R0[j.a].ef)}</span></div><div class="jt"><h3>${j.n}</h3><p>${txt('« ' + j.q + ' »')}</p><small>Validé par : ${j.v.toLowerCase()}</small></div></li>`).join('')}</ol>`;
};

/* au plus tôt, au plus tard, et le rétroplanning */
O.tard = b => {
  const Z = C.reseau(E.taches, 75); let e = 'retro'; b.innerHTML = seg([['tot', 'Au plus tôt'], ['tard', 'Au plus tard'], ['retro', 'Rétroplanning']], e, 'Comment caler les barres') + '<div class="vue"></div><div class="lu" aria-live="polite"></div>';
  const D = toile($('.vue', b), 'Le Gantt, calé selon le choix', w => DIA.gantt(w, { r: e === 'retro' ? Z : E.ref, tard: e !== 'tot', marge: 1, promis: 75, jalons: 1, liens: 0 }));
  const va = () => { $('.lu', b).innerHTML = `<p>${txt({ tot: 'Chaque tâche part dès qu’elle peut. Les marges restent <b>après</b> les barres : un petit retard ne se voit pas à la fin. C’est le choix prudent, et le nôtre.', tard: 'Chaque tâche attend le dernier moment. Les marges sont mangées d’avance : <b>le moindre retard, n’importe où, repousse la fin</b>. On le fait seulement pour ce qui coûte cher à stocker.', retro: `On part de la date promise, le ${jour(75)}, et on remonte. Résultat : l’analyse doit commencer <b>au plus tard le ${jour(Z.R.A.ls + 1)}</b>. En partant le ${jour(1)}, il reste ces cinq jours de réserve.` }[e])}</p>`; D.refait(); };
  va(); surSeg(b, k => { e = k; va(); }); return D.stop;
};

/* ---------- 8. la charge, les risques ---------- */
/* charge d'une personne par semaine du calendrier, en jours de travail, tâche par tâche */
const NS = 15, semaine = j => Math.floor((E.cal.ecart(E.cal.date(j)) + .01) / 7);
const chargeDe = (g, X, TT = E.taches) => { const S = Array.from({ length: NS }, () => []); TT.forEach(t => { const q = t.q[g]; if (!q) return; const r = X.R[t.c]; for (let j = r.es + 1; j <= r.ef; j++) { const s = semaine(j); if (!S[s]) return; const z = S[s].find(y => y[0] === t.c); z ? (z[1] += q / t.d) : S[s].push([t.c, q / t.d]); } }); return S; };
const histo = (w, S, max, plaf, o = {}) => {
  const H = o.h || 190, x0 = 26, u = (w - x0) / S.length, y = v => 22 + (H - 22) * (1 - v / max), k = [], tel = w < 600;
  for (let v = 0; v <= max; v++) k.push(trait(`M${x0} ${n(y(v))}H${w}`, v ? 'fin' : 'lg') + (v % (max > 6 ? 2 : 1) === 0 ? mot(x0 - 8, y(v) + 5, v, 14, 'fi mu') : ''));
  S.forEach((L, i) => { let v = 0; L.forEach(([c, q]) => { const a = y(v + q), z = y(v), hh = z - a, dep = v + q > plaf + .01; k.push(rect(x0 + i * u + 2, a + .7, u - 4, hh - 1.4, o.sel && !o.sel.includes(c) ? 'bb pal2' : dep && o.rouge ? 'bp cr' : 'bb', 3) + (hh > 15 && u > 15 ? mot(x0 + (i + .5) * u, (a + z) / 2 + 6, c, 16, 'md ti ' + (dep && o.rouge ? 'bl' : 'tl')) : '')); v += q; }); if (!tel || i % 2 === 0) k.push(mot(x0 + (i + .5) * u, H + 19, o.s0 ? o.s0 + i : i + 1, 14, 'md mu')); });
  k.push(trait(`M${x0} ${n(y(plaf))}H${w}`, 'dpl') + mot(w, y(plaf) - 7, o.pn || 'disponible', 14, 'fi f6 fl halo')); return { h: H + 42, k: k.join('') + mot(w, H + 38, 'semaines de l’étude', 14, 'fi mu') + mot(0, 10, 'jours par semaine', 14, 'mu') };
};
O.plancharge = b => {
  let g = 'con'; b.innerHTML = seg([['con', 'Concepteur'], ['tec', 'Technicien'], ['ele', 'Électronicien'], ['ach', 'Acheteur']], g, 'La personne') + '<div class="vue"></div><div class="lu" aria-live="polite"></div>';
  const D = toile($('.vue', b), 'La charge de la personne, semaine par semaine', w => histo(w, chargeDe(g, E.ref), 5, qui(g).a * 5));
  const va = () => { const S = chargeDe(g, E.ref).map(L => L.reduce((s, x) => s + x[1], 0)), tot = E.taches.reduce((s, t) => s + (t.q[g] || 0), 0); $('.lu', b).innerHTML = `<p>${txt(`${qui(g).n} : <b>${jo(tot)}</b> de travail en tout. ` + { con: 'C’est presque tout le chemin critique : si cette personne s’arrête, l’étude s’arrête.', tec: 'Le banc d’essai d’abord, puis plus rien pendant quatre semaines. Ensuite viennent trois semaines presque pleines : on les réserve dès maintenant.', ele: 'Ses deux tâches ont 17 jours de marge : elles peuvent commencer plus tard s’il le faut.', ach: 'Peu de travail, mais au bon moment : la commande part le lendemain de J2.' }[g])}</p>`; D.refait(); };
  va(); surSeg(b, k => { g = k; va(); }); return D.stop;
};

/* le même homme sur deux tâches en même temps : trois réponses */
O.conflit = b => {
  const sans = E.taches.map(t => (t.c === 'H' ? { ...t, q: { con: 3 } } : t)), Y1 = E.ref, Y2 = C.reseau(E.avec({}, { H: ['G'] })); let e = 'deux';
  const V = { deux: [sans, Y1, `En semaine 7, le modèle du corps et le calcul tombent en même temps. Il faudrait <b>${nu(Math.max(...chargeDe('con', Y1, sans).slice(5, 9).map(L => L.reduce((s, x) => s + x[1], 0))))} jours de travail</b> dans une semaine qui n’en compte que 4.`, 'cr'], apres: [sans, Y2, `La charge redevient normale. Mais le calcul n’a que 2 jours de marge et il en recule de 6 : <b>la fin passe du jour 70 au jour ${Y2.duree}</b>.`, 'oc'], autre: [E.taches, Y1, 'Le calculateur fait H pendant que le concepteur avance sur G. La charge tient, <b>et la date aussi</b>. C’est ce que nous choisissons.', 've'] };
  b.innerHTML = seg([['deux', 'Tout au concepteur'], ['apres', 'L’un après l’autre'], ['autre', 'Confier le calcul']], e, 'Ce qu’on décide') + '<div class="vue"></div><div class="lu" aria-live="polite"></div>';
  const D = toile($('.vue', b), 'La charge du concepteur, semaines 5 à 11', w => histo(w, chargeDe('con', V[e][1], V[e][0]).slice(4, 11), 7, 4, { s0: 5, rouge: 1, h: 200 }));
  const va = () => { const l = $('.lu', b); l.className = 'lu ' + V[e][3]; l.innerHTML = `<p>${txt(V[e][2])}</p>`; D.refait(); }; va(); surSeg(b, k => { e = k; va(); }); return D.stop;
};

/* les risques : où ils tombent, ce qu'ils pèsent, ce qu'on fait avant */
O.risques = b => {
  const L = E.risques, mx = 45; b.innerHTML = `<div class="risk"><div class="vue"></div><ol>${L.map((r, i) => `<li><i>${i + 1}</i><div><b>${txt(r[0])}</b><span>${txt(r[5])}</span><small>${txt(`${num(r[2] * 100)} % × ${jo(r[3])} = <b>${jo(r[2] * r[3])}</b>`)}</small></div></li>`).join('')}</ol></div><div class="lu ve"><p>${txt(`Somme des cinq : <b>${jo(L.reduce((s, r) => s + r[2] * r[3], 0))}</b> et <b>${eu(L.reduce((s, r) => s + r[2] * r[4], 0))}</b>. La réserve du projet vient de là : elle a une raison.`)}</p></div>`;
  const D = toile($('.vue', b), 'La carte des risques : la probabilité en hauteur, les jours perdus en largeur', w => {
    const H = Math.min(340, w * .92), x0 = 46, x = v => x0 + (v - 2) / 4 * (w - x0), y = v => 14 + (1 - v / mx) * (H - 14), k = [];
    /* deux courbes de même poids : probabilité × jours = 1 jour, puis 0,5 jour */
    k.push(rect(x0, y(mx), w - x0, y(0) - y(mx), 'z3', 0));
    [[1, 'z2', '1 jour'], [.5, 'z1', '0,5 jour']].forEach(([c, z, t]) => { let d = `M${n(x0)} ${n(y(0))}`; for (let j = 2; j <= 6.001; j += .1) d += `L${n(x(j))} ${n(y(Math.min(mx, 100 * c / j)))}`; k.push(`<path d="${d}L${n(w)} ${n(y(0))}Z" class="${z}"/>` + mot(w - 8, y(100 * c / 6) + 19, t, 14, 'fi mu')); });
    [10, 20, 30, 40].forEach(v => k.push(mot(x0 - 7, y(v) + 5, num(v) + ' %', 14, 'fi mu'))); [2, 3, 4, 5, 6].forEach(v => k.push(mot(Math.min(w - 5, Math.max(x0 + 4, x(v))), H + 20, v, 14, 'md mu'))); k.push(mot(w, H + 40, 'jours perdus', 14, 'fi mu') + mot(x0, H + 40, 'probabilité en hauteur', 14, 'mu'));
    L.forEach((r, i) => { const X = x(r[3]), Y = y(r[2] * 100); k.push(`<circle cx="${n(X)}" cy="${n(Y)}" r="16" class="jn bo"/>` + mot(X, Y + 6, i + 1, 17, 'md f7 inv')); }); return { h: H + 46, k: k.join('') };
  }); return D.stop;
};

/* quatre mille études tirées au hasard : la chance de tenir une date */
let tirage = null;
O.chance = b => {
  let q = 75; b.innerHTML = '<div class="vue"></div>' + reg('ch-j', 'Date qu’on promet', 66, 80, q) + '<div class="lu" aria-live="polite"></div>';
  tirage = tirage || C.tirages(E.taches, 4000); const Z = tirage, B = {}; Z.D.forEach(d => { const i = Math.ceil(d - 1e-9); B[i] = (B[i] || 0) + 1; }); const a = 61, z = 82, mx = Math.max(...Object.values(B));
  const D = toile($('.vue', b), 'Durée de quatre mille études tirées au hasard', w => { const H = 200, u = w / (z - a + 1), k = []; for (let i = a; i <= z; i++) { const h = (B[i] || 0) / mx * (H - 26); k.push(rect((i - a) * u + 1.2, H - h, u - 2.4, h, i <= q ? 'bp' : 'gr2', 2) + (i % 5 === 0 ? mot((i - a + .5) * u, H + 20, i, 15, 'md mu') : '')); } const X = (q - a + 1) * u; k.push(trait(`M0 ${H}H${w}`, 'lg') + trait(`M${n(X)} 4V${H}`, 'dp') + mot(X - 9, 19, num(Z.moins(q) * 100) + ' %', 21, 'fi f7 tl halo')); return { h: H + 44, k: k.join('') + mot(w, H + 40, 'durée de l’étude, en jours', 14, 'fi mu') }; });
  const va = () => { $('output', b).textContent = `jour ${q}, ${C.court(E.cal.date(q))}`; $('.lu', b).innerHTML = `<p>${txt(`En promettant le <b>${jour(q)}</b>, on tient la date dans <b>${num(Z.moins(q) * 100)} %</b> des tirages.${q === 70 ? ' Le planning calculé, sans réserve, est donc raté plus d’une fois sur deux.' : q === 75 ? ' C’est la date que nous avons donnée au client.' : ''}`)}</p>`; D.refait(); };
  $('input', b).oninput = e => { q = +e.target.value; va(); }; va(); return D.stop;
};
}
