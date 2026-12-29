/* outils-cycle.js — les schémas de la troisième partie, « Regarder toute la vie » : cycle de vie, bilan, réduction, durée de vie.
   Quatre étapes, quatre couleurs fixes : fabriquer (--e1), livrer et poser (--e2), utiliser (--e3), fin de vie (--e4). Les nombres viennent de produit.js. */
{
const { el, $, $$, txt, num, oui, non, reste, img } = K, O = OUTILS, X = PRODUIT, D = X.D, { n1, nb, curseur, seg, choix, actif, fle, mot, bloc, dessin, pose, barre } = H;
const INV = `<p class="tag">Exemple inventé pour le cours</p>`, CO = 'CO₂e', kg = (v, d = 1) => num(v, d) + nb + 'kg', kgs = v => kg(v, Math.abs(v * 10 - Math.round(v * 10)) < 1e-6 ? 1 : 2);
const ET = [['matiere', 'Fabriquer', 'mine', 'e1'], ['livrer', 'Livrer et poser', 'camion', 'e2'], ['usage', 'Utiliser', 'maison', 'e3'], ['fin', 'Fin de vie', 'bac', 'e4']];
/* une partie du coffret, découpée dans son dessin */
const COF = { transfo: [23, 23, 68, 72], carte: [95, 21, 88, 78] }, cof = n => { const [x, y, w, h] = COF[n], g = COFFRET(1).match(new RegExp(`<g data-pc="${n}">[\\s\\S]*?</g>`))[0]; return `<svg class="pic" viewBox="${x} ${y} ${w} ${h}" style="width:${w}px" aria-hidden="true">${g}</svg>`; };

/* ==================== CHAPITRE 7. TOUTE LA VIE ==================== */

/* la boucle de vie. s = { L: [[nom, image, étape 1 à 4, ce qui entre, ce qui sort, chez nous]] } */
O.cyclevie = (b, s) => {
  let i = 0; const d0 = el('<div></div>'), P = el('<div role="status"></div>'), n = s.L.length; b.append(d0, P);
  const T = dessin(d0, 'Le cycle de vie en boucle : ' + s.L.map(x => x[0]).join(', ') + ', puis retour à la matière.', W => {
    const t = W < 520, r = t ? W / 2 - 38 : 196, ry = t ? r + 18 : 172, cx = W / 2, cy = ry + (t ? 60 : 66), R = t ? 30 : 36, A = k => -Math.PI / 2 + k / n * 2 * Math.PI, P = (a, q = 1) => [cx + Math.cos(a) * r * q, cy + Math.sin(a) * ry * q]; let c = '';
    s.L.forEach((x, k) => { const a = A(k), z = A(k + 1), da = (R + 7) / Math.min(r, ry), p = P(a + da), q = P(z - da - .1), f = P(z - da), g = P(z - da - .05), an = Math.atan2(f[1] - g[1], f[0] - g[0]) * 180 / Math.PI, retour = k === n - 1; c += `<path d="M${n1(p[0])} ${n1(p[1])}A${n1(r)} ${n1(ry)} 0 0 1 ${n1(q[0])} ${n1(q[1])}" fill="none" stroke="var(--e${x[2]})" stroke-width="7"${retour ? ' stroke-dasharray="11 7"' : ''}/><path d="M-13 -11L6 0L-13 11Z" transform="translate(${n1(f[0])} ${n1(f[1])}) rotate(${n1(an)})" fill="var(--e${x[2]})"/>`; });
    s.L.forEach((x, k) => { const [px, py] = P(A(k)), on = k === i; c += `<g class="nd ${on ? 'on' : ''}" data-i="${k}" tabindex="0" role="button" aria-label="${x[0]}" style="--m:var(--e${x[2]})"><circle cx="${n1(px)}" cy="${n1(py)}" r="${on ? R + 4 : R}"/>${pose(PIC[x[1]], px - R * .66, py - R * .66, R * 1.32 / 64)}</g>`; });
    s.L.forEach((x, k) => { const a = A(k), [px, py] = P(a), dehors = Math.sin(a) > .55; if (dehors) c += bloc(px, py + R + 17, t ? 96 : 150, x[0], { f: t ? 14 : 15.5 }); else { const u = Math.cos(a), w = t ? 74 : 104; c += Math.abs(u) < .2 ? bloc(px, py - R - 16, 150, x[0], { f: t ? 14 : 15.5 }) : bloc(px - Math.sign(u) * (R + 8 + w / 2 - (t ? 6 : 0)), py, w, x[0], { f: t ? 14 : 15.5 }); } });
    c += `<g class="pic coupe" transform="translate(${n1(cx - 270 * (t ? .25 : .36))} ${cy - (t ? 6 : 26)}) scale(${t ? .25 : .36})">${VERIN.coupe(60, 1)}</g>`;
    return [cy + ry + R + (t ? 26 : 14), c];
  });
  const d = () => { const x = s.L[i]; P.innerHTML = `<div class="es" style="--m:var(--e${x[2]})"><h3><i>${i + 1}</i>${txt(x[0])}</h3><div><p><small>Entre</small>${txt(x[3])}</p><p><small>Sort</small>${txt(x[4])}</p></div><p class="nous2">${txt(x[5])}</p></div>`; }; d();
  const va = v => { i = +v; d(); T.refait(); }; choix(b, 'i', va); b.addEventListener('keydown', ev => { const g = ev.target.closest('[data-i]'); if (g && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); va(g.dataset.i); const m = $(`[data-i="${i}"]`, b); if (m) m.focus(); } }); return T.stop;
};

/* la roche remuée pour chaque métal, en surfaces à la même échelle */
const TAS = [[-.5, 0], [-.44, -.2], [-.31, -.33], [-.2, -.56], [-.03, -.7], [.1, -.62], [.22, -.42], [.36, -.3], [.45, -.12], [.5, 0]], aire = P => Math.abs(P.reduce((a, p, i) => { const q = P[(i + 1) % P.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0) / 2), A0 = aire(TAS);
O.roche = b => {
  const L = ['cuivre', 'acier', 'alu'].map(m => { const k = X.masse(0, m); return { m, k, r: k * X.FE[m].roche }; }), S = L.reduce((a, x) => a + x.r, 0), M = L.reduce((a, x) => a + x.k, 0);
  const T = dessin(b, `Roche déplacée pour les métaux du produit : ${L.map(x => `${X.FE[x.m].n}, ${num(x.r)} kilos de roche pour ${num(x.k, 2)} kilos de métal`).join(' ; ')}.`, W => {
    const t = W < 520, lr = L.map(x => Math.sqrt(x.r / A0)), k = (W - (t ? 40 : 70)) / lr.reduce((a, x) => a + x, 0), h = lr[0] * k * .7 + 34, y = h + 10; let x0 = 0, c = '';
    const min = t ? 74 : 104, w = lr.map(l => Math.max(min, l * k)), trop = w.reduce((a, q) => a + q, 0) - W, kk = trop > 0 ? k * (1 - trop / (lr[0] * k)) : k, W2 = lr.map(l => Math.max(min, l * kk)), e = (W - W2.reduce((a, q) => a + q, 0)) / 2;
    L.forEach((x, i) => { const cx = x0 + W2[i] / 2, l = lr[i] * kk, pt = TAS.map(([u, v]) => n1(cx + u * l) + ' ' + n1(y + v * l)), Z = q => `${n1(cx + q[0] * l)} ${n1(y + q[1] * l)}`, a = Math.sqrt(x.k) * kk; c += `<g class="pic"><path d="M${pt.join('L')}Z" fill="#9b8a76"/><path d="M${Z([-.5, 0])}L${Z([-.44, -.2])}L${Z([-.31, -.33])}L${Z([-.2, -.56])}L${Z([-.12, -.3])}L${Z([-.2, 0])}Z" fill="#7d6c59"/><path d="M${Z([-.2, -.56])}L${Z([-.03, -.7])}L${Z([.1, -.62])}L${Z([.06, -.34])}L${Z([-.12, -.3])}Z" fill="#b9a994"/><path d="M${Z([.06, -.34])}L${Z([.22, -.42])}L${Z([.36, -.3])}L${Z([.3, -.12])}L${Z([.12, 0])}L${Z([-.02, -.14])}Z" fill="#8a7963"/></g>`;
      c += `<rect x="${n1(cx - a / 2)}" y="${y + 30}" width="${n1(a)}" height="${n1(a)}" rx="1.5" fill="url(#g-${{ cuivre: 'u', acier: 'm', alu: 'a' }[x.m]})" stroke="var(--trait)" stroke-width="1.2"/>` + mot(cx, y - lr[i] * kk * .7 - 10, num(x.r) + nb + 'kg', { f: t ? 16 : 19, g: 700 }) + bloc(cx, y + 30 + Math.sqrt(4.4) * kk + 26, W2[i], X.FE[x.m].n, { f: t ? 14 : 15.5, d: num(x.k, 2).replace(/0$/, '') + nb + 'kg', fd: t ? 14 : 15 }); x0 += W2[i] + e; });
    c += `<path d="M0 ${y}H${W}" stroke="var(--gri-l)" stroke-width="2"/>`; return [y + 30 + Math.sqrt(4.4) * kk + 52, c];
  });
  b.append(el(`<p class="lecon">${txt(`En haut, la roche. En bas, le métal, à la même échelle. Pour <b>${num(M, 1)} kg</b> de métal dans le produit, on a déplacé environ <b>${num(S)} kg</b> de roche.`)}</p>`)); return T.stop;
};

/* les quatre milieux. s = { L: [[nom, image, phrase, exemple chez nous, étape]] } */
O.milieux = (b, s) => { b.innerHTML = `<ul class="mil">${s.L.map(x => `<li>${pic(x[1])}<div><h3>${x[0]}</h3><p>${txt(x[2])}</p><p class="ici">${txt(x[3])}</p></div></li>`).join('')}</ul>`; };

/* l'unité fonctionnelle : deux vérins, comparés pièce contre pièce puis service contre service */
O.unite = b => {
  let a = 30; const V = [['Le léger', 25, 5], ['Le robuste', 45, 15]];
  b.innerHTML = `${seg('a', 'Ce qu’on compare', [[0, 'Un vérin'], [15, '15 ans de portail'], [30, '30 ans de portail']], a)}<div role="status"></div>${INV}`;
  const d = () => { const M = V.map(v => (a ? Math.ceil(a / v[2]) : 1)), T = V.map((v, i) => v[1] * M[i]), g = T[0] < T[1] ? 0 : 1; $('[role=status]', b).innerHTML = `<div class="uni">${V.map((v, i) => `<section class="${g === i ? 'gagne' : ''}"><h3>${v[0]}<small>${kg(v[1], 0)} de ${CO}, il dure ${v[2]} ans</small></h3><div class="parc">${'<i></i>'.repeat(M[i])}</div>${barre(T[i] / 150 * 78, 'var(--be)', kg(T[i], 0))}</section>`).join('')}</div><p class="lecon">${txt(!a ? 'Vérin contre vérin, le léger gagne. Mais cette comparaison ne dit rien : ils ne rendent pas le même service.' : `Pour ouvrir le même portail pendant ${a} ans, il faut ${M[0]} vérins légers ou ${M[1] > 1 ? M[1] + ' vérins robustes' : 'un seul robuste'}. <b>Le robuste gagne</b>, avec ${num((1 - T[1] / T[0]) * 100)} % d’impact en moins.`)}</p>`; }; d();
  choix(b, 'a', v => { a = +v; actif(b, 'a', v); d(); });
};

/* les quatre étapes de l'ACV : même présentation que les articles de l'ISO 9001 */
O.acv = (b, s) => { O.norme9001(b, s); $('.route', b).classList.add('r4'); };

/* ==================== CHAPITRE 8. LE BILAN ==================== */

const MAT = { alu: '--m1', acier: '--m2', cuivre: '--m3', plast: '--m4', carte: '--m5', carton: '--m6' };
/* le produit démonté, posé à plat et rangé par matière */
O.nomenclature = b => {
  const E = .84, P = (n, e = E) => VERIN.piece(n, e).replace(/width="([\d.]+)" height="[\d.]+"/, 'style="width:$1px"'), { f, t, b: r, c } = DESSIN, V = (w, h, k) => `<svg class="pic coupe" viewBox="-2 ${-h / 2 - 2} ${w + 4} ${h + 4}" style="width:${Math.round((w + 4) * E)}px" aria-hidden="true">${k}</svg>`, F = {
    alu: [V(211, 74, r('j', 0, -22, 16, 44, 3) + r('j', 14, -37, 172, 74, 6) + r('j', 184, -31, 27, 62, 2) + r('n', 34, 30, 14, 9, 2) + t('M34-37V37M172-37V37', 'opacity=".45"')), V(197, 62, r('j', 0, -31, 197, 62, 2) + t('M10-31V31M187-31V31', 'opacity=".45"')), V(34, 62, r('j', 0, -26, 6, 52, 1) + r('j', 4, -31, 30, 62, 4) + t('M24-31V31', 'opacity=".45"'))], acier: [P('moteur'), P('reducteur'), P('attache'), P('chape'), P('axe'), P('vis'), V(190, 33, r('i', 0, -16.5, 190, 33, 2) + r('m', 176, -16.5, 14, 33, 1)), cof('transfo')], cuivre: [V(40, 44, r('o', 0, -20, 34, 40, 2) + r('o', 28, -13, 12, 26, 2) + r('n', 6, -22, 14, 44, 1)), V(18, 40, r('o', 0, -20, 14, 40, 2) + r('o', 11, -16, 7, 32, 1)), `<svg class="pic" viewBox="0 0 64 40" style="width:64px" aria-hidden="true">${[8, 15, 22, 29, 36].map(x => `<ellipse cx="${x + 10}" cy="20" rx="9" ry="16" class="m2" stroke="#c9682f" stroke-width="4"/>`).join('')}</svg>`],
    plast: [`<svg class="pic" viewBox="10 6 100 68" style="width:58px" aria-hidden="true">${P3SVG('torique')}</svg>`, V(20, 44, r('n', 0, -22, 8, 44, 2) + f('n', 'M7-19L20-15V15L7 19Z')), `<svg class="pic" viewBox="0 0 74 50" style="width:92px" aria-hidden="true"><rect x="2" y="2" width="70" height="46" rx="6" fill="url(#g-x)"/><rect x="8" y="8" width="58" height="34" rx="3" fill="var(--cav)"/></svg>`], carte: [cof('carte')], carton: [`<svg class="pic" viewBox="0 0 64 64" style="width:62px" aria-hidden="true">${PIC.carton}</svg>`] };
  const L = Object.keys(MAT).map(m => ({ m, k: X.masse(0, m), q: X.PIECES.filter(x => x.m === m) })), S = m => X.PIECES.filter(x => x.m === m).reduce((a, x) => a + X.co2(x), 0), tot = L.reduce((a, x) => a + S(x.m), 0);
  b.innerHTML = `<div class="nomen">${L.map(({ m, k, q }) => `<section class="n-${m}" style="--m:var(${MAT[m]})"><h3>${X.FE[m].n}<b>${kgs(k)}</b></h3><div class="table">${F[m].join('')}</div><ul>${q.map(x => `<li><span>${x.p.replace('Moteur : fils', 'Fils du moteur').replace('Moteur : ', 'Moteur, ').replace('Transformateur : fils', 'Fils du transformateur').replace('Transformateur : ', 'Transformateur, ')}</span>${kgs(x.kg)}</li>`).join('')}</ul><p>${kg(S(m))} de ${CO}</p></section>`).join('')}</div><p class="lecon">${txt(`Total : <b>${num(X.masse(), 2)} kg</b> sur la balance, et <b>${num(tot, 1)} kg de CO2e</b> pour fabriquer ces matières.`)}</p>${INV}`;
};

/* le même produit vu avec trois balances : masse, CO2, roche */
O.balances = b => {
  const Q = ['alu', 'acier', 'cuivre', 'plast', 'carte', 'carton'], co = m => X.PIECES.filter(x => x.m === m).reduce((a, x) => a + X.co2(x), 0), R = [['Masse', m => X.masse(0, m), kg], ['CO₂e', co, kg], ['Roche déplacée', m => X.masse(0, m) * (X.FE[m].roche || 0), v => num(v) + nb + 'kg']];
  b.innerHTML = `<div class="bal3">${R.map(([t, f, u]) => { const V = Q.map(m => [m, f(m)]).filter(v => v[1]), S = V.reduce((a, v) => a + v[1], 0); return `<section><h3>${t}<b>${u(S)}</b></h3><div class="pile" role="img" aria-label="${t} : ${V.map(v => `${X.FE[v[0]].n} ${num(v[1] / S * 100)} %`).join(', ')}">${V.map(([m, v]) => { const p = v / S * 100; return `<i class="i-${m}" style="flex:${p.toFixed(2)};background:var(${MAT[m]})">${p > 8 ? num(p) + nb + '%' : ''}</i>`; }).join('')}</div></section>`; }).join('')}</div><ul class="leg-c">${Q.map(m => `<li style="--m:var(${MAT[m]})">${X.FE[m].n}</li>`).join('')}</ul><p class="note">${txt('La roche n’est comptée que pour les métaux. La source ne donne rien pour la carte ni pour le plastique : ils ne valent donc pas zéro.')}</p>`;
};

/* 24 heures : six minutes de travail, le reste en veille */
O.veille = b => {
  let v = 4.5; const s = D.duree * D.cyclesJour, h = 24 - s / 3600, dep = 71 * s / 3600, d0 = el('<div></div>');
  b.append(d0, el(`<div>${curseur('ve-v', 'Veille du coffret', .5, 6, .1, v, x => num(x, 1) + nb + 'W')}<div class="deux-b"><h3>Bouger, par jour</h3><div id="ve-a"></div><h3>Attendre, par jour</h3><div id="ve-b"></div></div><p class="lecon" role="status"></p></div>`));
  const T = dessin(d0, 'Une journée de 24 heures : le vérin travaille six minutes et attend 23 heures et 54 minutes.', W => {
    const r = 92, cx = W / 2, cy = 112, a = i => -Math.PI / 2 + i / 24 * 2 * Math.PI, P = (z, q) => `${n1(cx + Math.cos(z) * q)} ${n1(cy + Math.sin(z) * q)}`; let c = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--e3)" stroke-width="26" opacity=".32"/>`;
    for (let i = 0; i < 10; i++) { const q = a([6.6, 7.4, 7.8, 8.3, 12.1, 13.6, 16.8, 17.7, 18.4, 21][i]), w = s / 10 / 86400 * 2 * Math.PI; c += `<path d="M${P(q, r - 13)}L${P(q, r + 13)}" stroke="var(--e3)" stroke-width="${Math.max(2.6, w * r).toFixed(1)}"/>`; }
    [0, 6, 12, 18].forEach(i => { c += mot(cx + Math.cos(a(i)) * (r - 29), cy + Math.sin(a(i)) * (r - 29) + 5, i + nb + 'h', { f: 14, g: 400, c: 'mu' }); });
    c += mot(cx, cy + 1, '6' + nb + 'min', { f: 27, g: 700 }) + mot(cx, cy + 21, 'de travail', { f: 14.5 }); const t = W < 520;
    c += t ? '' : `<path d="M${cx + r + 14} ${cy - 52}h42" class="l lien" stroke-width="1.6"/>` + mot(cx + r + 62, cy - 47, 'chaque trait :', { a: 'start', f: 15 }) + mot(cx + r + 62, cy - 28, 'une manœuvre', { a: 'start', f: 15 }) + mot(cx - r - 62, cy - 47, 'en clair :', { a: 'end', f: 15 }) + mot(cx - r - 62, cy - 28, 'l’attente', { a: 'end', f: 15 }) + `<path d="M${cx - r - 14} ${cy - 52}h-42" class="l lien" stroke-width="1.6"/>`;
    return [226, c];
  });
  const d = () => { const w = v * h, m = 6 * h, tot = (w + dep) * 365 / 1000; $('#ve-v-o', b).textContent = num(v, 1) + nb + 'W'; $('#ve-a', b).innerHTML = barre(dep / m * 78, 'var(--e3)', num(dep, 1) + nb + 'Wh'); $('#ve-b', b).innerHTML = barre(w / m * 78, 'color-mix(in oklab,var(--e3) 38%,var(--bg))', num(w, 1) + nb + 'Wh'); $('.lecon', b).innerHTML = txt(`L’attente prend <b>${num(w / (w + dep) * 100)} % de l’électricité</b>, soit ${num(tot, 1)} kWh par an en tout. ${v > .5 ? `Ce coffret dépasse la limite de 0,50 W en vigueur depuis le 9 mai 2025.` : 'À 0,5 W, on est tout juste à la limite permise.'}`); }; d();
  b.oninput = ev => { v = +ev.target.value; d(); }; return T.stop;
};

/* le bilan complet : quatre étapes, selon le pays, la veille et la durée */
O.bilan = b => {
  const P = [['Suède', 35], ['France', 51.9], ['Europe', 210], ['Allemagne', 330], ['Pologne', 589]], o = { g: 51.9, veille: 4.5, ans: 10 };
  b.innerHTML = `<div class="bil"><div>${seg('g', 'Pays où le portail est posé', P.map(p => [p[1], p[0]]), o.g)}${curseur('bi-v', 'Veille', .5, 6, .5, o.veille, x => num(x, 1) + nb + 'W')}${curseur('bi-a', 'Durée de vie', 5, 20, 1, o.ans, x => x + nb + 'ans')}<dl class="deuxval"><div><dt>Total</dt><dd id="bi-t"></dd></div><div><dt>Par année de service</dt><dd id="bi-p"></dd></div></dl></div><div role="status"><div class="etapes"></div><p class="lecon"></p></div></div>`;
  const d = () => { const q = X.bilan(o), V = ET.map(e => q[e[0]]), M = Math.max(...V), i = V.indexOf(M); $('#bi-v-o', b).textContent = num(o.veille, 1) + nb + 'W'; $('#bi-a-o', b).textContent = o.ans + nb + 'ans'; $('#bi-t', b).textContent = kg(q.total, 0); $('#bi-p', b).textContent = kg(q.parAn);
    $('.etapes', b).innerHTML = `<div class="pile" aria-hidden="true">${ET.map((e, j) => `<i class="i-${e[3]}" style="flex:${V[j].toFixed(2)};background:var(--${e[3]})">${V[j] / q.total > .1 ? num(V[j] / q.total * 100) + nb + '%' : ''}</i>`).join('')}</div>` + ET.map((e, j) => `<div class="et ${j === i ? 'max' : ''}" style="--m:var(--${e[3]})">${pic(e[2])}<div><b>${e[1]}</b>${barre(V[j] / M * 76, `var(--${e[3]})`, kg(V[j]))}</div></div>`).join('');
    const part = num(M / q.total * 100); $('.lecon', b).innerHTML = txt(`<b>L’impact principal est « ${ET[i][1].toLowerCase()} »</b> : ${part} % du total. ${i === 0 ? 'Pour réduire, on agit d’abord sur les matières et sur la durée de vie.' : `Pour réduire, on agit d’abord sur la veille : elle fait ${num(q.uVeille / q.usage * 100)} % de l’électricité.`}`); }; d();
  choix(b, 'g', v => { o.g = +v; actif(b, 'g', v); d(); }); b.oninput = ev => { if (ev.target.id === 'bi-v') o.veille = +ev.target.value; else o.ans = +ev.target.value; d(); };
};

/* les incertitudes : chaque étape est une plage, pas un point */
O.doute = b => {
  let k = 'fr'; const q = X.bilan(), u = X.PIECES.reduce((a, x) => a + X.co2(x) * X.FE[x.m].u / 100, 0) / q.matiere, d0 = el('<div></div>'), P = el('<p class="lecon" role="status"></p>'); b.append(el(seg('k', 'Pays', [['fr', 'France'], ['eu', 'Europe'], ['pl', 'Pologne']], k)), d0, P);
  const G = { fr: 51.9, eu: 210, pl: 589 }, L = () => { const z = X.bilan({ g: G[k] }); return [['Fabriquer', z.matiere, u, 'e1'], ['Livrer et poser', z.livrer, .5, 'e2'], ['Utiliser', z.usage, .15, 'e3'], ['Fin de vie', z.fin, .4, 'e4']]; };
  const T = dessin(d0, 'Chaque étape du bilan avec sa plage d’incertitude.', W => {
    const t = W < 520, g = t ? 84 : 128, dr = 16, h = 52, y0 = 10, Q = L(), m = Math.max(...Q.map(x => x[1] * (1 + x[2]))), pas = m > 200 ? 100 : m > 80 ? 40 : 20, x = v => g + v / (Math.ceil(m / pas) * pas) * (W - g - dr); let c = '';
    for (let v = 0; v <= Math.ceil(m / pas) * pas; v += pas) c += `<path d="M${n1(x(v))} ${y0}V${y0 + 4 * h}" class="gr"/>` + mot(x(v), y0 + 4 * h + 20, v + (v ? '' : nb + 'kg'), { f: 14, g: 400, c: 'mu' });
    Q.forEach(([n, v, i, e], j) => { const y = y0 + j * h + h / 2, a = x(v * (1 - i)), z = x(v * (1 + i)); c += bloc(g - 12, y, g - 14, n, { a: 'end', f: t ? 14 : 15.5 }) + `<rect x="${n1(a)}" y="${y - 11}" width="${n1(z - a)}" height="22" rx="6" fill="var(--${e})" opacity=".36"/><path d="M${n1(a)} ${y - 11}v22M${n1(z)} ${y - 11}v22" stroke="var(--${e})" stroke-width="2.6"/><circle cx="${n1(x(v))}" cy="${y}" r="7" fill="var(--${e})" stroke="var(--bg)" stroke-width="2"/>`; });
    return [y0 + 4 * h + 28, c];
  });
  const d = () => { const [a, , c] = L(), r = [a[1] * (1 - a[2]), a[1] * (1 + a[2])], s = [c[1] * (1 - c[2]), c[1] * (1 + c[2])], cl = r[0] > s[1] ? 1 : s[0] > r[1] ? 2 : 0; P.innerHTML = txt(`Fabriquer : de ${num(r[0])} à ${num(r[1])} kg. Utiliser : de ${num(s[0])} à ${num(s[1])} kg. ${cl ? `${oui}Les deux plages ne se touchent pas : <b>${cl === 1 ? 'la fabrication pèse plus' : 'l’usage pèse plus'}</b>, et on peut l’affirmer.` : `${reste}Les deux plages se touchent : <b>on ne peut pas dire laquelle pèse le plus.</b>`}`); }; d();
  choix(b, 'k', v => { k = v; actif(b, 'k', v); d(); T.refait(); }); return T.stop;
};

/* les indicateurs. s = { G: [[famille, image, classe, [[indicateur, comment on le mesure, aujourd'hui, objectif]]]] } */
O.indicateurs = (b, s) => { b.innerHTML = s.G.map(g => `<section class="indi ${g[2]}"><h3>${pic(g[1])}${g[0]}</h3><ul>${g[3].map(x => `<li><div><b>${txt(x[0])}</b><span>${txt(x[1])}</span></div><p><small>Aujourd’hui</small>${txt(x[2])}</p><p class="ob"><small>Objectif</small>${txt(x[3])}</p></li>`).join('')}</ul></section>`).join('') + INV; };

/* le bruit chez le voisin : 6 dB de moins à chaque doublement de la distance ; émergence de nuit, une manœuvre de moins d'une minute : 3 + 6 = 9 dB(A) */
O.bruitd = b => {
  let m = 10, L = 62; const fond = 30, d0 = el('<div></div>'), niv = () => L - 20 * Math.log10(m), somme = () => 10 * Math.log10(10 ** (niv() / 10) + 10 ** (fond / 10));
  b.append(el(seg('l', 'Le portail', [[62, 'Départ brusque : 62 dB à 1 m'], [56, 'Départ adouci : 56 dB à 1 m']], L)), d0, el(`<div>${curseur('br-m', 'Distance du voisin', 2, 40, 1, m, x => x + nb + 'm')}<p class="lecon" role="status"></p></div>`));
  const T = dessin(d0, 'Le portail à gauche, la maison du voisin à droite, et le bruit qui baisse avec la distance.', W => {
    const y = 158, gx = 34, x = q => gx + 40 + q / 40 * (W - gx - 122), hx = x(m); let c = `<path d="M0 ${y}H${W}" stroke="var(--gri-l)" stroke-width="2.4"/>`;
    for (let q = 1; q <= 40; q *= 2) { const r = x(q) - gx; if (gx + r < W && r < 215) c += `<path d="M${n1(gx + r * Math.cos(-1.15))} ${n1(y - 34 + r * Math.sin(-1.15) * .55)}A${n1(r)} ${n1(r * .55)} 0 0 1 ${n1(gx + r)} ${y - 34}" fill="none" stroke="var(--fp)" stroke-width="${n1(3.6 - Math.log2(q) * .5)}" opacity="${(1 - Math.log2(q) * .15).toFixed(2)}"/>`; }
    c += pose(PIC.pilier, 0, y - 62, .98) + pose(PIC.maison, hx - 10, y - 71, 1.12) + `<path d="M${gx + 14} ${y + 14}H${n1(hx)}M${gx + 14} ${y + 8}v12M${n1(hx)} ${y + 8}v12" stroke="var(--ink)" stroke-width="1.8" fill="none"/>` + mot((gx + 14 + hx) / 2, y + 33, m + nb + 'm', { g: 700, f: 16 }) + mot(Math.min(W - 50, hx + 28), y - 82, num(niv()) + nb + 'dB', { g: 700, f: 20, c: 'fp' });
    return [y + 42, c];
  });
  const d = () => { const e = somme() - fond; $('#br-m-o', b).textContent = m + nb + 'm'; $('.lecon', b).innerHTML = txt(`À ${m} m : ${L} − 20 × log(${m}) = ${num(niv())} dB. La nuit est à ${fond} dB. Ensemble, ils font ${num(somme())} dB : le portail fait monter le bruit de <b>${num(e, 1)} dB</b>. ${e <= 9 ? `${oui}C’est sous les 9 dB permis la nuit pour un bruit aussi court.` : `${non}C’est plus que les 9 dB permis la nuit pour un bruit aussi court.`}`); }; d();
  b.oninput = ev => { m = +ev.target.value; d(); T.refait(); }; choix(b, 'l', v => { L = +v; actif(b, 'l', v); d(); T.refait(); }); return T.stop;
};

/* ==================== CHAPITRE 9. RÉDUIRE ==================== */

/* la roue de l'éco-conception : huit axes, la version 1 et la version 2. s = { A: [[axe, image, note V1, note V2, idées]] } */
O.roue = (b, s) => {
  let i = 5; const d0 = el('<div></div>'), P = el('<div class="axe" role="status"></div>'); b.append(d0, el('<ul class="leg-m pts rouel"><li class="un">Version 1</li><li class="de">Version 2</li></ul>'), P);
  const T = dessin(d0, 'Roue de l’éco-conception, notes de 0 à 5. ' + s.A.map(a => `${a[0]} : ${a[2]} puis ${a[3]}`).join('. ') + '.', W => {
    const t = W < 520, r = t ? W / 2 - 74 : Math.min(156, W / 2 - 150), cx = W / 2, cy = r + (t ? 62 : 58), n = s.A.length, A = k => -Math.PI / 2 + k / n * 2 * Math.PI, P = (k, q) => [cx + Math.cos(A(k)) * r * q / 5, cy + Math.sin(A(k)) * r * q / 5], poly = q => 'M' + s.A.map((_, k) => P(k, q(k)).map(n1).join(' ')).join('L') + 'Z'; let c = '';
    for (let q = 1; q <= 5; q++) c += `<path d="${poly(() => q)}" fill="${q === 5 ? 'var(--gri-f)' : 'none'}" stroke="var(--gri-l)" stroke-width="${q === 5 ? 1.8 : 1}" opacity="${q === 5 ? 1 : .8}"/>`; c = c.replace(/(<path[^>]*gri-f[^>]*>)$/, ''); let f = `<path d="${poly(() => 5)}" fill="var(--gri-f)" stroke="var(--gri-l)" stroke-width="1.8"/>`; for (let q = 1; q < 5; q++) f += `<path d="${poly(() => q)}" fill="none" stroke="var(--gri-l)"/>`; s.A.forEach((_, k) => { const p = P(k, 5); f += `<path d="M${cx} ${cy}L${n1(p[0])} ${n1(p[1])}" stroke="var(--gri-l)" fill="none"/>`; });
    f += `<path d="${poly(k => s.A[k][3])}" fill="var(--be)" fill-opacity=".26" stroke="var(--be)" stroke-width="3" stroke-linejoin="round"/><path d="${poly(k => s.A[k][2])}" fill="none" stroke="var(--no)" stroke-width="2.6" stroke-dasharray="7 5" stroke-linejoin="round"/>` + s.A.map((a, k) => { const p = P(k, a[3]), z = P(k, a[2]); return `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="5" fill="var(--be)" stroke="var(--bg)" stroke-width="1.8"/>` + (a[2] !== a[3] ? `<circle cx="${n1(z[0])}" cy="${n1(z[1])}" r="4.4" fill="var(--bg)" stroke="var(--no)" stroke-width="2.4"/>` : ''); }).join('');
    s.A.forEach((a, k) => { const u = Math.cos(A(k)), v = Math.sin(A(k)), q = r + 30, px = cx + u * q, py = cy + v * q, w = t ? 78 : 128; f += `<g class="nd ${k === i ? 'on' : ''}" data-i="${k}" tabindex="0" role="button" aria-label="${a[0]}" style="--m:var(--be)"><circle cx="${n1(px)}" cy="${n1(py)}" r="22"/>${pose(PIC[a[1]], px - 14, py - 14, .44)}</g>`; if (!t) f += Math.abs(u) < .2 ? bloc(px + 30, py, w + 40, a[0], { f: 15, a: 'start' }) : bloc(px + Math.sign(u) * 30, py, w - 20, a[0], { f: 15, a: u > 0 ? 'start' : 'end' }); });
    return [cy + r + (t ? 58 : 56), f];
  });
  const d = () => { const a = s.A[i]; P.innerHTML = `<h3>${pic(a[1])}${a[0]}<b>${a[2]}${a[2] === a[3] ? '' : ` ${nb}puis${nb} ${a[3]}`} <small>sur 5</small></b></h3><p>${txt(a[4])}</p>`; }; d();
  const va = v => { i = +v; d(); T.refait(); }; choix(b, 'i', va); b.addEventListener('keydown', ev => { const g = ev.target.closest('[data-i]'); if (g && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); va(g.dataset.i); const m = $(`[data-i="${i}"]`, b); if (m) m.focus(); } }); return T.stop;
};

/* les deux alimentations, côte à côte */
O.alim = b => {
  const h = 8760 - D.duree * D.cyclesJour * 365 / 3600, V = [[4.5, 1, .7 * 2.211 + .3 * 1.445], [.5, .05, .005 * 432]].map(([w, m, c]) => ({ w, m, c, k: w * h * 10 / 1000 })), g = X.V1.g / 1000;
  b.innerHTML = `<div class="ali">${V.map((v, i) => `<section class="${i ? 'gagne' : ''}"><svg class="pic" viewBox="0 0 200 152" role="img" aria-label="${i ? 'Coffret avec une petite alimentation à découpage' : 'Coffret avec un gros transformateur'}">${COFFRET(i + 1)}</svg><h3>${i ? 'Alimentation à découpage' : 'Transformateur'}</h3><dl><div><dt>Veille</dt><dd>${num(v.w, 1)}${nb}W</dd></div><div><dt>Électricité en dix ans</dt><dd>${num(v.k)}${nb}kWh</dd></div><div><dt>Masse</dt><dd>${v.m < .5 ? num(v.m * 1000) + nb + 'g' : kg(v.m, 1)}</dd></div></dl></section>`).join('')}</div>
  <h3 class="sst">${CO} en dix ans, en France</h3><div class="deux-b">${[['Transformateur', V[0]], ['À découpage', V[1]]].map(([n, v]) => `<h3>${n}</h3><div class="pile2"><i style="width:${(v.c / 29 * 100).toFixed(1)}%;background:var(--e1)"></i><i style="width:${(v.k * g / 29 * 100).toFixed(1)}%;background:var(--e3)"></i><b>${kg(v.c + v.k * g)}</b></div>`).join('')}</div><ul class="leg-c"><li style="--m:var(--e1)">Fabriquer l’alimentation</li><li style="--m:var(--e3)">L’électricité de veille</li></ul>`;
};

/* trois tubes de même rigidité, en coupe à l'échelle */
O.tube = b => {
  const T0 = X.TUBE, L = [['Aluminium neuf', T0.alu, 'hj', 'Le tube actuel.'], ['Aluminium recyclé à 75 %', T0.recycle, 'hj', 'La même pièce, le même usinage.'], ['Acier', T0.acier, '', 'Il faut le peindre ou le zinguer, sinon il rouille.']], M = T0.alu.co2;
  b.innerHTML = `<ul class="tub">${L.map(([n, t, h, m]) => `<li><svg class="pic" viewBox="-34 -34 68 68" role="img" aria-label="Section du tube, diamètre ${t.d}, épaisseur ${num(t.e, 1)} millimètres"><path fill-rule="evenodd" d="M31 0A31 31 0 1 1 -31 0A31 31 0 1 1 31 0ZM${31 - t.e} 0A${31 - t.e} ${31 - t.e} 0 1 0 ${-(31 - t.e)} 0A${31 - t.e} ${31 - t.e} 0 1 0 ${31 - t.e} 0Z" fill="${h ? `url(#${h})` : 'var(--m2)'}"${h ? '' : ' style="stroke:var(--m2);stroke-width:.4"'}/><path d="M-33 0H33M0 -33V33" class="mix"/></svg><div><h3>${n}</h3><p class="cts">Ø ${t.d}, épaisseur ${num(t.e, t.e % 1 ? 1 : 0)}${nb}mm, ${kg(t.kg, 2)}</p>${barre(t.co2 / M * 74, 'var(--e1)', kg(t.co2))}<p>${m}</p></div></li>`).join('')}</ul><p class="lecon">${txt(`Les trois tubes sont aussi rigides : E × I vaut environ ${num(T0.alu.EI / 1e9)} milliards de N·mm². Avec un métal trois fois plus raide, l’acier se contente d’une paroi trois fois plus mince.`)}</p>`;
};

/* toutes les idées rangées par gain */
O.gains = b => {
  let g = 51.9; const d0 = el('<div></div>'), P = el('<p class="lecon" role="status"></p>'); b.append(el(seg('g', 'Pays', [[51.9, 'France'], [210, 'Europe'], [589, 'Pologne']], g)), d0, P);
  const L = () => { const B = X.bilan({ g }), f = o => X.bilan({ g, ...o }).total - B.total; return [['Alimentation à découpage', f({ veille: .5, transfo: 0, m2: .025 })], ['Aluminium recyclé à 75 %', f({ alu: .75 })], ['Durer 15 ans au lieu de 10', (X.bilan({ g, ans: 15, visites: 2 }).parAn - B.parAn) * 10], ['Panneau solaire', B.elec * (X.f.pv - g / 1000)], ['Carte plus petite', f({ m2: .015 })], ['Emballage allégé', f({ carton: .4 })], ['Venir par avion', 9000 * B.kg * X.f.avion - 20000 * B.kg * X.f.bateau]].sort((a, c) => a[1] - c[1]); };
  const T = dessin(d0, 'Gain de chaque idée sur dix ans, en kilos de CO2.', W => {
    const Q = L(), t = W < 520, h = t ? 50 : 42, y0 = 4, mn = Math.min(...Q.map(x => x[1])), mx = 50, g0 = t ? 0 : 196, p = v => g0 + 58 + (v - mn) / (mx - mn) * (W - g0 - 58 - 58); let c = `<path d="${t ? Q.map((q, i) => `M${n1(p(0))} ${y0 + i * h + 19}v26`).join('') : `M${n1(p(0))} ${y0}V${y0 + Q.length * h}`}" stroke="var(--ink)" stroke-width="1.8"/>`;
    Q.forEach(([n, v], i) => { const y = y0 + i * h + (t ? 32 : h / 2), a = Math.min(p(0), p(v)), w = Math.abs(p(v) - p(0)), petit = Math.abs(v) < 5; c += (t ? mot(v < 0 ? p(0) - 6 : p(0) + 6, y - 17, n, { a: v < 0 ? 'end' : 'start', f: 14.5 }).replace('text-anchor="end"', p(0) < DES.larg(n, 14.5, 600) + 8 ? 'text-anchor="start" dx="' + n1(-p(0) + 6) + '"' : 'text-anchor="end"') : mot(g0 - 4, y + 5, n, { a: 'end', f: 15.5 })) + `<rect x="${n1(a)}" y="${y - 10}" width="${n1(Math.max(1.5, w))}" height="20" rx="3" fill="${v > 0 ? 'var(--no)' : petit ? 'var(--gri-l)' : 'var(--be)'}"/>` + mot(v < 0 ? a - 7 : a + w + 7, y + 5, (v > 0 ? '+' : '') + num(v, Math.abs(v) < 10 ? 1 : 0), { a: v < 0 ? 'end' : 'start', f: 15, g: 700 }); });
    return [y0 + Q.length * h + 6, c];
  });
  const apres = () => `Mais ces deux gains ne s’additionnent pas : une fois la veille à 0,5 W, le panneau ne rapporte plus que ${num(X.bilan({ g, veille: .5 }).elec * (g / 1000 - X.f.pv))} kg.`;
  const d = () => { P.innerHTML = txt({ 51.9: 'En France, trois gestes font presque tout : la veille, l’aluminium et la durée de vie. L’emballage et la carte ne changent rien de visible.', 210: 'Avec l’électricité moyenne de l’Europe, la veille et le panneau solaire passent loin devant. ' + apres(), 589: 'En Pologne, tout se joue sur l’électricité. ' + apres() }[g]) + ' ' + txt('Les gains sont en kg de CO2e sur dix ans.'); }; d();
  choix(b, 'g', v => { g = +v; actif(b, 'g', v); d(); T.refait(); }); return T.stop;
};

/* le transfert d'impact. s = { L: [[idée, image, ce qui baisse, ce qui monte, ce qu'on fait]] } */
O.transfert = (b, s) => { b.innerHTML = `<ul class="transf">${s.L.map(x => `<li><h3>${x[1].startsWith('p:') ? pic3(x[1].slice(2)) : pic(x[1])}${txt(x[0])}</h3><p class="ba1"><small>Ce qui baisse</small>${txt(x[2])}</p><p class="mo1"><small>Ce qui monte</small>${txt(x[3])}</p><p class="dec">${txt(x[4])}</p></li>`).join('')}</ul>`; };

/* ==================== CHAPITRE 10. DURER ==================== */

/* l'impact par année de service selon la durée de vie */
O.duree = b => {
  let n = 10; const f = a => X.bilan({ ans: a, visites: 1 + (a > 10 ? 1 : 0) }).parAn, d0 = el('<div></div>'); b.append(d0, el(`<div>${curseur('du-n', 'Durée de vie du produit', 3, 25, 1, n, x => x + nb + 'ans')}<p class="lecon" role="status"></p></div>`));
  const T = dessin(d0, 'Impact par année de service selon la durée de vie : il baisse vite au début, puis de moins en moins.', W => {
    const g = 30, dr = 12, h = 240, y0 = 34, m = 22, x = a => g + (a - 3) / 22 * (W - g - dr), y = v => y0 + h - v / m * h; let c = mot(0, 14, 'kg de ' + CO + ' par an', { a: 'start', f: 14.5 });
    [0, 5, 10, 15, 20].forEach(v => { c += `<path d="M${g} ${n1(y(v))}H${W - dr}" class="gr"/>` + mot(g - 8, y(v) + 5, v, { a: 'end', f: 14, g: 400, c: 'mu' }); }); [5, 10, 15, 20, 25].forEach(v => { c += mot(x(v), y0 + h + 21, v + (v === 5 ? nb + 'ans' : ''), { f: 14, g: 400, c: 'mu', a: v === 25 ? 'end' : 'middle' }); });
    const us = X.bilan().usage / 10; c += `<rect x="${g}" y="${n1(y(us))}" width="${W - g - dr}" height="${n1(y0 + h - y(us))}" fill="var(--e3)" opacity=".26"/>` + mot(W - dr - 8, y(us) + 19, 'l’électricité, chaque année', { a: 'end', f: 14.5 });
    let p = '', q = ''; for (let a = 3; a <= 25; a++) { const s = (a > 3 ? 'L' : 'M') + n1(x(a)) + ' ' + n1(y(f(a))); p += s; } c += `<path d="${p}L${n1(x(25))} ${n1(y(us))}L${n1(x(3))} ${n1(y(us))}Z" fill="var(--e1)" opacity=".2"/><path d="${p}" fill="none" stroke="var(--e1)" stroke-width="3.2" stroke-linejoin="round"/>` + mot(W - dr - 8, y(2.95), 'ce qui est fait une seule fois', { a: 'end', f: 14.5 });
    c += `<path d="M${n1(x(n))} ${y0 + h}V${n1(y(f(n)))}" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="4 4"/><circle cx="${n1(x(n))}" cy="${n1(y(f(n)))}" r="9" fill="var(--e1)" stroke="var(--bg)" stroke-width="2.4"/>` + (n < 9 ? mot(x(n) + 16, y(f(n)) + 2, num(f(n), 1) + nb + 'kg', { g: 700, f: 17, a: 'start' }) : mot(Math.min(W - 34, x(n) + 8), y(f(n)) - 16, num(f(n), 1) + nb + 'kg', { g: 700, f: 17 }));
    return [y0 + h + 28, c];
  });
  const d = () => { $('#du-n-o', b).textContent = n + nb + 'ans'; const v = f(n), r = f(10); $('.lecon', b).innerHTML = txt(n === 10 ? 'À dix ans : 7,6 kg par année de service. C’est le point de départ.' : n < 10 ? `À ${n} ans, chaque année de service coûte ${num(v, 1)} kg, soit <b>${num((v / r - 1) * 100)} % de plus</b> qu’à dix ans.` : `À ${n} ans, chaque année coûte ${num(v, 1)} kg, soit <b>${num((1 - v / r) * 100)} % de moins</b> qu’à dix ans, avec une visite d’entretien en plus.`); }; d();
  b.oninput = ev => { n = +ev.target.value; d(); T.refait(); }; return T.stop;
};

/* la durée de vie de chaque pièce : le maillon le plus court décide */
O.maillon = b => {
  let a = 15; const L = [['Racleur', 'racleur', 38], ['Balais', 'moteurCC', 41], ['Écrou', 'visTr', 47], ['Roulement', 'roulement', 95], ['Engrenages', 'epicyclo', 120], ['Vis', 'vis', 150]], d0 = el('<div></div>'); b.append(el(seg('a', 'Durée visée', [[10, '10 ans'], [15, '15 ans'], [20, '20 ans']], a)), el('<h3 class="sst">Durée de vie, en milliers de cycles</h3>'), d0, el('<p class="lecon" role="status"></p>'), el(INV));
  const T = dessin(d0, 'Durée de vie de chaque pièce en milliers de cycles : ' + L.map(x => x[0] + ' ' + x[2]).join(', ') + '.', W => {
    const t = W < 520, g = t ? 104 : 178, h = 50, y0 = 30, x = v => g + v / 160 * (W - g - 40), lim = a * 3.65; let c = '';
    L.forEach(([n, i, v], k) => { const y = y0 + k * h + h / 2, ok = v >= lim; c += (t ? '' : pose(P3SVG(i === 'vis' ? 'visTr' : i), 0, y - 21, .52)) + mot(g - 10, y + 5, n, { a: 'end', f: 15.5 }) + `<rect x="${g}" y="${y - 12}" width="${n1(x(v) - g)}" height="24" rx="4" fill="${ok ? 'var(--gri-l)' : 'var(--no)'}"/>` + (ok && x(v) - x(lim) < 44 ? mot(x(v) + 8, y + 5.5, v, { a: 'start', f: 15, g: 700 }) : mot(x(v) - 8, y + 5.5, v, { a: 'end', f: 15, g: 700, c: ok ? 'nh' : 'bl' })); });
    c += `<path d="M${n1(x(lim))} ${y0 - 8}V${y0 + L.length * h}" stroke="var(--ink)" stroke-width="2.4"/>` + mot(Math.min(W - 80, Math.max(x(lim), 80)), 14, `${a} ans : ${num(lim * 1000)} cycles`, { f: 15, g: 700 });
    return [y0 + L.length * h + 4, c];
  });
  const d = () => { const q = L.filter(x => x[2] < a * 3.65).map(x => x[0].toLowerCase()); $('.lecon', b).innerHTML = txt(q.length ? `Pour tenir ${a} ans, il faut pouvoir changer ${q.length === 1 ? 'une pièce' : q.length + ' pièces'} : <b>${q.join(', ')}</b>. Tout le reste est encore bon.` : 'Pour dix ans, toutes les pièces tiennent. Mais le racleur est tout juste au-dessus.'); }; d();
  choix(b, 'a', v => { a = +v; actif(b, 'a', v); d(); T.refait(); }); return T.stop;
};

/* le vérin éclaté : le curseur écarte les pièces. s = { V: [[nom, minutes, outils, gestes]] } */
O.eclate = (b, s) => {
  const E = { carter: [-26, -92], torique: [-26, -92], presse: [-26, -92], tube: [18, -92], nez: [62, -92], attache: [-62, 0], codeur: [-52, 0], moteur: [-30, 0], reducteur: [4, 0], palier: [34, 0], vis: [62, 0], ecrou: [-112, 92], tige: [-72, 92], chape: [-56, 92], axe: [-22, 92], bague: [36, 92], racleur: [62, 92] }, U = { ecrou: 1, racleur: 1, moteur: 1 }; let k = 1, v = 1;
  b.innerHTML = `<svg class="pic coupe ecl" viewBox="-86 -140 640 280" role="img" aria-label="Vérin éclaté : les pièces d’usure, écrou, racleur et moteur, sont entourées">${VERIN.coupe(0, 1)}<g class="mk"></g></svg><p class="note">Entourées en rouge, les trois pièces d’usure : le moteur et ses balais en haut, l’écrou et le racleur en bas.</p>${curseur('ec-k', 'Écarter les pièces', 0, 100, 1, 100, x => x + nb + '%')}${seg('v', 'Changer l’écrou', s.V.map((x, i) => [i, x[0]]), v)}<div class="etp" role="status"></div>${INV}`;
  $('.mix', b).remove(); const fond = $('[fill="var(--cav)"]', b); const M = { ecrou: [252, 34], racleur: [454, 30], moteur: [87, 40] };
  const d = () => { $$('.pc', b).forEach(g => { const e = E[g.dataset.pc] || [0, 0]; g.setAttribute('transform', `translate(${n1(e[0] * k)} ${n1(e[1] * k)})`); }); fond.style.opacity = 1 - k; $('.mk', b).innerHTML = Object.keys(M).map(n => { const e = E[n]; return `<circle cx="${n1(M[n][0] + e[0] * k)}" cy="${n1(e[1] * k)}" r="${M[n][1]}" fill="none" style="stroke:var(--no);stroke-width:2.4" stroke-dasharray="6 5" opacity="${k.toFixed(2)}"/>`; }).join(''); $('#ec-k-o', b).textContent = Math.round(k * 100) + nb + '%'; };
  const f = () => { const x = s.V[v]; $('.etp', b).innerHTML = `<dl class="deuxval trois"><div><dt>Temps</dt><dd>${x[1]}${nb}min</dd></div><div><dt>Outils</dt><dd>${x[2]}</dd></div><div><dt>Gestes</dt><dd>${x[3].length}</dd></div></dl><ol>${x[3].map(g => `<li>${txt(g)}</li>`).join('')}</ol>`; }; d(); f();
  b.oninput = ev => { k = ev.target.value / 100; d(); }; choix(b, 'v', q => { v = +q; actif(b, 'v', q); f(); });
};

/* garder, changer le coffret, ou tout remplacer : le CO2 qui s'ajoute à partir d'aujourd'hui */
O.remplacer = b => {
  let g = 51.9; const h = (8760 - D.duree * D.cyclesJour * 365 / 3600) / 1000, m = D.Pm * D.duree * D.cyclesJour * 365 / 3.6e6, vis = X.V1.trajet * X.f.km, V2 = X.bilan({ alu: .75, m2: .02, transfo: 0 }), nv = V2.matiere + V2.route + vis + 8.55 * X.f.finvie, cf = .6 * X.FE.plast.f + .025 * X.FE.carte.f + vis + 1.7 * X.f.finvie, d0 = el('<div></div>');
  const L = [['Garder', 0, 4.5, 'var(--e3)'], ['Changer le coffret', cf, .5, 'var(--fp)'], ['Tout remplacer', nv, .5, 'var(--e1)']], y0f = (x, a) => x[1] + a * (x[2] * h + m) * g / 1000, seuil = x => (x[1]) / (4 * h * g / 1000);
  b.append(el(seg('g', 'Pays', [[51.9, 'France'], [210, 'Europe'], [589, 'Pologne']], g)), d0, el('<p class="lecon" role="status"></p>'));
  const T = dessin(d0, 'CO2 ajouté au fil des ans si on garde le vérin actuel, si on change son coffret ou si on remplace tout.', W => {
    const lg = W < 520 ? 0 : 0, gx = 38, dr = 12, H1 = 250, yy = 28, mx = Math.max(60, Math.ceil(y0f(L[0], 15) / 50) * 50), x = a => gx + a / 15 * (W - gx - dr), y = v => yy + H1 - v / mx * H1; let c = mot(0, 14, 'kg de ' + CO + ' ajoutés à partir d’aujourd’hui', { a: 'start', f: 14.5 });
    for (let v = 0; v <= mx; v += mx > 200 ? 100 : mx > 60 ? 50 : 20) c += `<path d="M${gx} ${n1(y(v))}H${W - dr}" class="gr"/>` + mot(gx - 8, y(v) + 5, v, { a: 'end', f: 14, g: 400, c: 'mu' }); [0, 5, 10, 15].forEach(a => { c += mot(x(a), yy + H1 + 21, a ? a + nb + 'ans' : '0', { f: 14, g: 400, c: 'mu', a: a === 15 ? 'end' : 'middle' }); });
    L.forEach(q => { c += `<path d="M${gx} ${n1(y(y0f(q, 0)))}L${n1(x(15))} ${n1(y(y0f(q, 15)))}" stroke="${q[3]}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`; });
    L.slice(1).forEach(q => { const a = seuil(q); if (a <= 15) c += `<circle cx="${n1(x(a))}" cy="${n1(y(y0f(q, a)))}" r="7" fill="var(--bg)" stroke="${q[3]}" stroke-width="3"/>`; });
    return [yy + H1 + 28, c];
  });
  d0.after(el(`<ul class="leg-c">${L.map(q => `<li style="--m:${q[3]}">${q[0]}</li>`).join('')}</ul>`));
  const an = a => a > 15 ? 'plus de quinze ans' : num(a, a < 3 ? 1 : 0) + ' ans'; const d = () => { const a = seuil(L[1]), z = seuil(L[2]); $('.lecon', b).innerHTML = txt(`Changer le coffret devient rentable pour le climat après <b>${an(a)}</b>, tout remplacer après <b>${an(z)}</b>. ${g < 100 ? 'En France, on garde le vérin qui marche et on le fait durer.' : g < 300 ? 'On change le coffret, et on garde le vérin.' : 'Le coffret d’abord : il apporte tout le gain, pour presque moitié moins de CO2e à fabriquer.'}`); }; d();
  choix(b, 'g', v => { g = +v; actif(b, 'g', v); d(); T.refait(); }); return T.stop;
};
}
