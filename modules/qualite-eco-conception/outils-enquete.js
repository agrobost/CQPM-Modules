/* outils-enquete.js — les schémas de la deuxième partie, « Corriger » : trouver la cause, corriger, garder la trace.
   Les nombres viennent des calculs de produit.js. */
{
const { el, $, $$, txt, num, oui, non, reste, img } = K, O = OUTILS, X = PRODUIT, D = X.D, { n1, nb, curseur, seg, choix, actif, fle, mot, bloc, dessin, pose } = H;
const INV = `<p class="tag">Exemple inventé pour le cours</p>`;

/* ==================== CHAPITRE 4. L'ENQUÊTE ==================== */

/* est, n'est pas : s = { L: [[question, image, c'est, ce n'est pas, ce que ça dit]] } */
O.estpas = (b, s) => { b.innerHTML = `<ol class="eps">${s.L.map(x => `<li><h3>${pic(x[1])}${txt(x[0])}</h3><p class="e"><small>C’est</small>${txt(x[2])}</p><p class="n"><small>Ce n’est pas</small>${txt(x[3])}</p><p class="d">${txt(x[4])}</p></li>`).join('')}</ol>${INV}`; };

/* le Pareto : barres rangées, et la courbe du cumul sur la même échelle (100 % = le total) */
O.pareto = b => {
  let k = 'n'; const d0 = el('<div></div>'), P = el('<p class="lecon" role="status"></p>'); b.append(el(seg('k', 'Ce qu’on compte', [['n', 'Nombre de retours'], ['e', 'Coût des retours']], k)), d0, P);
  const L = () => X.HIVER.retours.map(r => ({ n: r[0], v: k === 'n' ? r[1] : r[1] * r[2] })).sort((a, c) => c.v - a.v), u = v => k === 'n' ? num(v) : num(v) + nb + '€';
  const T = dessin(d0, 'Diagramme de Pareto des retours du premier hiver, de la famille la plus lourde à la plus légère, avec la courbe du cumul.', W => {
    const Q = L(), S = Q.reduce((a, x) => a + x.v, 0), t = W < 520, dr = 46, w = (W - dr) / Q.length, h = t ? 250 : 270, y0 = 24, Y = v => y0 + h - v / S * h; let s = '', c = 0, d = '';
    [0, 25, 50, 75, 100].forEach(p => { s += `<path d="M0 ${n1(Y(p / 100 * S))}H${W - dr}" class="gr"/>` + mot(W - dr + 8, Y(p / 100 * S) + 5, p + nb + '%', { a: 'start', f: 14, g: 400, c: 'mu' }); });
    Q.forEach((x, i) => { const X0 = i * w + w * .1, l = w * .8; c += x.v; s += `<path d="M${n1(X0)} ${y0 + h}V${n1(Y(x.v) + 4)}q0 -4 4 -4H${n1(X0 + l - 4)}q4 0 4 4V${y0 + h}Z" fill="${i ? 'var(--gri-l)' : 'var(--no)'}"/>` + (i ? mot(X0 + l / 2, Y(x.v) - 7, u(x.v), { f: t ? 14 : 15.5, g: 700 }) : `<text x="${n1(X0 + l / 2)}" y="${n1(Y(x.v) + 26)}" text-anchor="middle" font-size="${t ? 14 : 16}" font-weight="700" class="t blanc">${u(x.v)}</text>`) + bloc(X0 + l / 2, y0 + h + 28, w - 4, x.n, { f: t ? 13.5 : 15 }); d += (i ? 'L' : 'M') + n1(X0 + l / 2) + ' ' + n1(Y(c)); });
    s += `<path d="${d}" fill="none" stroke="var(--fp)" stroke-width="2.6"/>`; c = 0; Q.forEach((x, i) => { c += x.v; const px = i * w + w / 2; s += `<circle cx="${n1(px)}" cy="${n1(Y(c))}" r="5" fill="var(--fp)" stroke="var(--bg)" stroke-width="2"/>`; if (i && i < 4) s += mot(px, Y(c) - 12, num(c / S * 100) + nb + '%', { f: 14.5, c: 'fp', g: 700 }); });
    return [y0 + h + 54, s];
  });
  const d = () => { const Q = L(), S = Q.reduce((a, x) => a + x.v, 0), p = i => num(Q.slice(0, i).reduce((a, x) => a + x.v, 0) / S * 100); P.innerHTML = txt(k === 'n' ? `L’arrêt en route fait ${Q[0].v} retours sur ${S}, soit ${p(1)} %. On commence par lui.` : `En argent, les deux premières familles font ${p(2)} % des ${num(S)} €. L’eau dans le corps monte presque aussi haut que l’arrêt en route, avec quatre fois moins de cas : il faut remplacer le vérin entier.`); }; d();
  choix(b, 'k', v => { k = v; actif(b, 'k', v); d(); T.refait(); }); return T.stop;
};

/* l'arête de poisson. s = { effet, F: [[famille, image, [[cause, état, fait]]]] } ; état : 0 écartée, 1 retenue, 2 explique pourquoi on ne l'a pas vue */
O.ishikawa = (b, s) => {
  let vu = 1, sel = '0-0'; const d0 = el('<div class="ish"></div>'), P = el('<p class="lecon" role="status"></p>');
  b.append(el(seg('vu', 'Étape', [[0, 'Toutes les idées'], [1, 'Après les faits']], vu)), d0, P);
  const cl = e => !vu ? 'idee' : e === 1 ? 'gard' : e === 2 ? 'aus' : 'ecar';
  const T = dessin(d0, 'Diagramme d’Ishikawa. Effet : ' + s.effet + '. ' + s.F.map(f => f[0] + ' : ' + f[2].map(c => c[0]).join(', ')).join('. ') + '.', W => {
    let c = ''; const cause = (x, y, w, t, id, e, f) => { const L = DES.larg(t, f, 600); return `<g class="cs ${cl(e)} ${sel === id ? 'sel' : ''}" data-c="${id}" tabindex="0" role="button" aria-label="${t}"><rect x="${n1(x - 8)}" y="${n1(y - 27)}" width="${n1(w)}" height="36" rx="8" class="fd"/><path d="M${n1(x)} ${n1(y)}H${n1(x + w - 8)}" class="ar"/><text x="${n1(x)}" y="${n1(y - 7)}" font-size="${f}">${t}</text>${vu && !e ? `<path d="M${n1(x)} ${n1(y - 12)}H${n1(x + L)}" class="ba-r"/>` : ''}${vu && e === 1 ? `<circle cx="${n1(x + L + 16)}" cy="${n1(y - 12)}" r="9" fill="var(--no)"/><path d="M${n1(x + L + 12)} ${n1(y - 12)}l3 3.500 5.500-6.500" class="ck2"/>` : ''}</g>`; };
    const boite = (x, y, w, f) => `<g><rect x="${n1(x)}" y="${n1(y)}" width="${w}" height="44" rx="10" class="fm"/>${pose(PIC[f[1]], x + 8, y + 6, .5)}<text x="${n1(x + 48)}" y="${n1(y + 28)}" font-size="16" font-weight="700" class="mo2">${f[0]}</text></g>`;
    if (W < 760) {
      const x = 16; let y = 8, sp = ''; s.F.forEach((f, i) => { sp += boite(38, y, Math.min(200, W - 60), f) + `<path d="M38 ${y + 22}H${x}" class="os2"/>`; y += 44; f[2].forEach((q, j) => { y += 40; sp += `<path d="M${x} ${y}H52" class="ar"/>` + cause(52, y, W - 56, q[0], i + '-' + j, q[1], 15.5); }); y += 20; });
      return [y + 92, `<path d="M${x} 30V${y + 4}" class="os"/><path d="M${x - 14} ${y - 4}h28l-14 18z" fill="var(--no)"/>` + sp + `<rect x="0" y="${y + 14}" width="${W}" height="74" rx="14" class="tete"/>` + bloc(W / 2, y + 51, W - 40, s.effet, { f: 17, g: 700, c: 'blanc' })];
    }
    const tw = 178, xh = W - tw, n = s.F.length / 2, pas = (xh - 24) / n, H0 = 226, ym = H0 + 4;
    s.F.forEach((f, i) => { const h = i < n, k = h ? i : i - n, xb = 24 + (k + 1) * pas - 6, dx = 62, yy = h ? 48 : 2 * ym - 48, X0 = xb - dx, q = (ym - yy) / dx; c += `<path d="M${n1(X0)} ${yy}L${n1(xb)} ${ym}" class="os2"/>` + boite(X0 - 96, h ? 4 : 2 * ym - 48, 156, f); f[2].forEach((z, j) => { const y = h ? 104 + j * 50 : ym + 48 + j * 50, xf = X0 + (y - yy) / q, w = Math.min(pas - 34, 218); c += cause(xf - w + 8, y, w, z[0], i + '-' + j, z[1], 15.5); }); });
    return [2 * ym, `<path d="M10 ${ym}H${xh + 6}" class="os"/><path d="M10 ${ym}l-10 -20M10 ${ym}l-10 20" class="os2"/>` + c + `<path d="M${xh} ${ym - 78}Q${W - 4} ${ym - 62} ${W} ${ym}Q${W - 4} ${ym + 62} ${xh} ${ym + 78}Q${xh + 20} ${ym} ${xh} ${ym - 78}Z" class="tete"/>` + bloc(xh + tw / 2 + 4, ym, tw - 52, s.effet, { f: 17, g: 700, c: 'blanc' })];
  });
  const d = () => { const [i, j] = sel.split('-'), q = s.F[i][2][j]; P.className = 'lecon' + (vu && q[1] === 1 ? ' r' : ''); P.innerHTML = vu ? txt(`${q[1] === 1 ? reste : q[1] ? reste : non}<b>${q[0]}.</b> ${q[2]}`) : txt(`<b>${q[0]}.</b> Pour l’instant, c’est une idée. Personne ne la défend et personne ne la critique : on cherchera un fait pour elle.`); }; d();
  const va = v => { sel = v; d(); T.refait(); }; choix(b, 'c', va); b.addEventListener('keydown', ev => { const g = ev.target.closest('[data-c]'); if (g && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); va(g.dataset.c); const n = $(`[data-c="${sel}"]`, b); if (n) n.focus(); } });
  choix(b, 'vu', v => { vu = +v; actif(b, 'vu', v); d(); T.refait(); }); return T.stop;
};

/* le jeu entre la tige et la bague quand il gèle. Ø 30 H8/f7 : jeu au plus serré 20 µm. Dilatations en 10⁻⁶ par degré : bronze 18, acier 12, aluminium 23 */
O.dilatation = b => {
  let t = -20, m = 'b'; const d0 = el('<div></div>'); b.append(el(seg('m', 'Hypothèse', [['b', 'La bague seule'], ['a', 'Serrée par le nez en aluminium']], m)), d0, el(`<div>${curseur('di-t', 'Température', -40, 20, 1, t, v => num(v) + nb + '°C')}<p class="lecon" role="status"></p></div>`));
  const perte = () => (m === 'b' ? 18 - 12 : 23 - 12) * 30 * (20 - t) / 1000, jeu = () => 20 - perte();
  const T = dessin(d0, 'Le jeu entre la tige en acier et la bague en bronze, très agrandi.', W => {
    const k = 3.2, j = jeu() * k, y = 96, w = W - 118, x = 0; let s = `<g class="pic"><rect x="${x}" y="8" width="${w}" height="${n1(y - 8 + (20 * k - j))}" fill="url(#ho)" style="stroke-width:1.5"/><rect x="${x}" y="${n1(y + 20 * k)}" width="${w}" height="74" fill="url(#g-i)"/></g>` + mot(w / 2, 48, 'Bague en bronze', { f: 16, g: 700 }) + mot(w / 2, y + 20 * k + 44, 'Tige en acier, Ø 30', { f: 16, g: 700 });
    s += `<path d="M0 ${y}H${w}" stroke="var(--no)" stroke-width="1.6" stroke-dasharray="6 5" fill="none"/>` + (t < 20 ? `<rect x="6" y="${y - 26}" width="${n1(DES.larg('position à 20 °C', 14, 600) + 12)}" height="22" rx="4" fill="var(--bg)"/>` + mot(12, y - 10, 'position à 20' + nb + '°C', { a: 'start', f: 14, c: 'rg' }) : '');
    const ya = y + 20 * k - j, yb = y + 20 * k, xc = w + 20; s += `<path d="M${w - 4} ${n1(ya)}H${xc + 8}M${w - 4} ${n1(yb)}H${xc + 8}" class="rapp"/>`; s += j > 26 ? fle(xc, (ya + yb) / 2, 0, -j / 2, 'var(--ink)', 1.8) + fle(xc, (ya + yb) / 2, 0, j / 2, 'var(--ink)', 1.8) : fle(xc, ya - 24, 0, 24, 'var(--ink)', 1.8) + fle(xc, yb + 24, 0, -24, 'var(--ink)', 1.8);
    s += mot(xc + 14, (ya + yb) / 2 - 3, 'jeu', { a: 'start', f: 15 }) + mot(xc + 14, (ya + yb) / 2 + 17, num(jeu(), 1) + nb + 'µm', { a: 'start', f: 18, g: 700 });
    return [y + 20 * k + 78, s];
  });
  const d = () => { $('#di-t-o', b).textContent = num(t) + nb + '°C'; const c = m === 'b' ? 6 : 11, e = 20 - t; $('.lecon', b).innerHTML = txt(t === 20 ? 'À 20 °C, le jeu au plus serré vaut 20 µm : c’est la valeur donnée par les tolérances H8/f7.' : `Le jeu perdu : ${c} × 10<sup>−6</sup> × 30 mm × ${e} °C = ${num(perte(), 1)} µm. Il reste ${num(jeu(), 1)} µm. ${jeu() > 3 ? '<b>La tige glisse toujours.</b>' : '<b>La tige toucherait presque la bague</b>, mais il ferait bien plus froid que dans le cahier des charges.'}`); }; d();
  b.oninput = ev => { t = +ev.target.value; d(); T.refait(); }; choix(b, 'm', v => { m = v; actif(b, 'm', v); d(); T.refait(); }); return T.stop;
};

/* l'essai au froid : le courant à vide selon la température, avec l'ancienne graisse puis la nouvelle */
O.essaifroid = b => {
  let t = -15; const C = X.COURANT, d0 = el('<div></div>'); b.append(d0, el(`<div>${curseur('ef-t', 'Température de la chambre froide', -20, 20, 1, t, v => num(v) + nb + '°C')}<dl class="deuxval"><div><dt>Ancienne graisse</dt><dd id="ef-a"></dd></div><div><dt>Nouvelle graisse</dt><dd id="ef-b"></dd></div></dl></div>`), el(INV));
  const T = dessin(d0, 'Courant du moteur à vide selon la température. Avec l’ancienne graisse, il passe la limite de 4,5 ampères vers −13 degrés. Avec la nouvelle, il reste sous 2 ampères.', W => {
    const g = 30, dr = 14, h = 250, y0 = 26, x = q => g + (20 - q) / 40 * (W - g - dr), y = v => y0 + h - v / 8 * h; let s = `<rect x="${g}" y="${y0}" width="${W - g - dr}" height="${n1(y(C.seuil) - y0)}" fill="var(--rou-f)"/>`;
    [0, 2, 4, 6, 8].forEach(v => { s += `<path d="M${g} ${n1(y(v))}H${W - dr}" class="gr"/>` + mot(g - 8, y(v) + 5, v, { a: 'end', f: 14, g: 400, c: 'mu' }); }); [20, 10, 0, -10, -20].forEach(v => { s += mot(x(v), y0 + h + 21, num(v) + (v === 20 ? nb + '°C' : ''), { f: 14, g: 400, c: 'mu', a: v === -20 ? 'end' : v === 20 ? 'start' : 'middle' }); });
    s += mot(0, 14, 'Courant (A)', { a: 'start', f: 14.5 }) + `<path d="M${g} ${n1(y(C.seuil))}H${W - dr}" stroke="var(--no)" stroke-width="2.2" stroke-dasharray="7 5"/>` + mot(g + 8, y(C.seuil) - 9, 'limite 4,5' + nb + 'A : le coffret arrête tout', { a: 'start', f: 14.5, c: 'rg' });
    [['avant', 'var(--no)'], ['apres', 'var(--be)']].forEach(([q, m]) => { s += `<path d="${C.T.map((z, i) => (i ? 'L' : 'M') + n1(x(z)) + ' ' + n1(y(C[q][i]))).join('')}" fill="none" stroke="${m}" stroke-width="3" stroke-linejoin="round"/>` + C.T.map((z, i) => `<circle cx="${n1(x(z))}" cy="${n1(y(C[q][i]))}" r="4.6" fill="${m}" stroke="var(--bg)" stroke-width="1.8"/>`).join(''); });
    const a = X.courant(t), z = X.courant(t, 'apres'); s += `<path d="M${n1(x(t))} ${y0}V${y0 + h}" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="4 4"/><circle cx="${n1(x(t))}" cy="${n1(y(a))}" r="8" fill="var(--no)" stroke="var(--bg)" stroke-width="2.4"/><circle cx="${n1(x(t))}" cy="${n1(y(z))}" r="8" fill="var(--be)" stroke="var(--bg)" stroke-width="2.4"/>`;
    s += mot(x(-6), y(3.35), 'ancienne graisse', { a: 'end', f: 15, c: 'rg' }) + mot(x(-19), y(.75), 'nouvelle graisse', { a: 'end', f: 15, c: 'be' });
    return [y0 + h + 30, s];
  });
  const d = () => { const a = X.courant(t), z = X.courant(t, 'apres'); $('#ef-t-o', b).textContent = num(t) + nb + '°C'; $('#ef-a', b).innerHTML = (a >= C.seuil ? non : oui) + num(a, 1) + nb + 'A' + (a >= C.seuil ? ' <small>arrêt</small>' : ''); $('#ef-b', b).innerHTML = oui + num(z, 1) + nb + 'A'; }; d();
  b.oninput = ev => { t = +ev.target.value; d(); T.refait(); }; return T.stop;
};

/* cinq pourquoi, chacun avec sa preuve. s = { depart, L: [[réponse, preuve, image]] } */
O.pourquoi = (b, s) => { b.innerHTML = `<div class="pq0">${pic('avertir')}<b>${txt(s.depart)}</b></div><ol class="pq">${s.L.map((x, i) => `<li${i === s.L.length - 1 ? ' class="rac"' : ''}><i>Pourquoi ?</i><div>${x[2].startsWith('p:') ? pic3(x[2].slice(2)) : img(x[2])}<div><h3>${txt(x[0])}</h3><p>${txt(x[1])}</p></div></div></li>`).join('')}</ol>`; };

/* la solution tentante : monter la limite de courant. L'effort de choc mesuré à 4,5 A vaut 371 N ; chaque ampère de plus ajoute l'effort du moteur au bout du vantail */
O.tentation = b => {
  const choc = I => 371 + D.bout(I) - D.bout(4.5); let I = 4.5; const d0 = el('<div></div>');
  b.append(d0, el(`<div>${curseur('te-i', 'Limite de courant', 4.5, 8, .1, I, v => num(v, 1) + nb + 'A')}<p class="lecon" role="status"></p></div>`));
  const T = dessin(d0, 'Effort de choc selon la température la plus basse supportée. La courbe obtenue en montant la limite de courant ne passe jamais dans la zone verte, sous 400 newtons et au-delà de moins 20 degrés. La nouvelle graisse y est.', W => {
    const g = 44, dr = 10, h = 262, y0 = 28, x = q => g + (-10 - q) / 16 * (W - g - dr), y = v => y0 + h - (v - 300) / 260 * h; let s = `<rect x="${n1(x(-20))}" y="${n1(y(400))}" width="${n1(W - dr - x(-20))}" height="${n1(y(300) - y(400))}" fill="var(--ver-f)" stroke="var(--ver-l)"/>`;
    [300, 400, 500].forEach(v => { s += `<path d="M${g} ${n1(y(v))}H${W - dr}" class="gr"/>` + mot(g - 8, y(v) + 5, v, { a: 'end', f: 14, g: 400, c: 'mu' }); }); [-10, -15, -20, -25].forEach(v => { s += mot(x(v), y0 + h + 21, num(v), { f: 14, g: 400, c: 'mu', a: v === -10 ? 'start' : 'middle' }); });
    s += mot(0, 14, 'Effort de choc (N)', { a: 'start', f: 14.5 }) + mot(W - dr, y0 + h + 42, 'Il marche encore à… (°C)', { a: 'end', f: 14.5 }) + `<path d="M${g} ${n1(y(400))}H${W - dr}" stroke="var(--no)" stroke-width="2.2" stroke-dasharray="7 5"/>` + mot(g + 8, y(400) - 9, 'limite 400' + nb + 'N', { a: 'start', f: 14.5, c: 'rg' });
    let c = ''; for (let i = 45; i <= 76; i++) { const q = X.arret(i / 10); if (q !== null) c += (c ? 'L' : 'M') + n1(x(q)) + ' ' + n1(y(choc(i / 10))); } s += `<path d="${c}" fill="none" stroke="var(--lien)" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/>`;
    const q = X.arret(I) ?? -20.6, px = x(q), py = y(choc(I)), bon = choc(I) <= 400 && q <= -20; s += `<circle cx="${n1(px)}" cy="${n1(py)}" r="9.5" fill="${choc(I) <= 400 ? 'var(--amb-l)' : 'var(--no)'}" stroke="var(--bg)" stroke-width="2.4"/>` + mot(Math.max(g + 66, px - 16), py + (choc(I) > 480 ? 5 : 30), num(choc(I)) + nb + 'N', { a: choc(I) > 480 ? 'end' : 'middle', g: 700, f: 16 });
    const nx = x(-23.4), ny = y(371); s += `<circle cx="${n1(nx)}" cy="${n1(ny)}" r="9.5" fill="var(--be)" stroke="var(--bg)" stroke-width="2.4"/>` + bloc(nx, ny + 36, 100, 'nouvelle graisse', { f: 15 });
    return [y0 + h + 48, s];
  });
  const d = () => { const q = X.arret(I), f = choc(I); $('#te-i-o', b).textContent = num(I, 1) + nb + 'A'; $('.lecon', b).innerHTML = txt(I === 4.5 ? 'Le réglage d’origine : le choc reste sous 400 N, mais le portail s’arrête dès −13 °C.' : `Le portail marcherait jusqu’à ${q === null ? '−20 °C' : num(q) + ' °C'}, mais il pousserait ${num(f)} N avant de s’arrêter. ${f > 400 ? `${non}<b>C’est au-dessus de 400 N.</b>` : `C’est encore permis, et pourtant il s’arrête toujours les matins de grand gel.`}`); }; d();
  b.oninput = ev => { I = +ev.target.value; d(); T.refait(); }; return T.stop;
};

/* ==================== CHAPITRE 5. CORRIGER ==================== */

/* la roue de Deming sur sa pente, et ce qu'on fait à chaque quart, sur deux tours. s = { T: [[titre, [P, D, C, A], bilan]] } */
O.pdca = (b, s) => {
  let k = 0; const N = [['P', 'Prévoir', 'Plan', '#3f6fce'], ['D', 'Faire', 'Do', '#a36d00'], ['C', 'Vérifier', 'Check', '#23784d'], ['A', 'Agir', 'Act', '#b34a2f']];
  const d0 = el('<div></div>'), Q = el('<div role="status"></div>'); b.append(el(seg('k', 'Tour de roue', s.T.map((x, i) => [i, x[0]]), k)), d0, Q);
  const T = dessin(d0, 'La roue de Deming monte une pente : prévoir, faire, vérifier, agir. Une cale posée derrière elle l’empêche de redescendre.', W => {
    const h = Math.ceil(186 + .124 * W), p = .2, y = x => h - 14 - x * p, cx = W * (k ? .62 : .36), r = 74, cy = y(cx) - r / Math.cos(Math.atan(p)), a0 = Math.atan(p) * 180 / Math.PI; let c = `<path d="M0 ${n1(y(0))}L${W} ${n1(y(W))}V${h}H0Z" fill="var(--gri-f)"/><path d="M0 ${n1(y(0))}L${W} ${n1(y(W))}" stroke="var(--gri-l)" stroke-width="2.4"/>`;
    const P = (v, q) => `${n1(cx + Math.cos(v) * q)} ${n1(cy + Math.sin(v) * q)}`;
    N.forEach(([l, , , m], i) => { const a = (i * 90 - 180 - a0) * Math.PI / 180, z = a + Math.PI / 2, g = .035, mi = a + Math.PI / 4; c += `<path d="M${P(a + g, r)}A${r} ${r} 0 0 1 ${P(z - g, r)}L${P(z - g * 2.8, 27)}A27 27 0 0 0 ${P(a + g * 2.8, 27)}Z" fill="${m}"/><text x="${n1(cx + Math.cos(mi) * 50)}" y="${n1(cy + Math.sin(mi) * 50 + 10)}" text-anchor="middle" font-size="29" font-weight="700" class="sur">${l}</text>`; });
    { const a = -150 * Math.PI / 180, z = -30 * Math.PI / 180, R = r + 13; c += `<path d="M${P(a, R)}A${R} ${R} 0 0 1 ${P(z, R)}" fill="none" stroke="var(--ink)" stroke-width="2.6"/><path d="M-7 -8L8 0L-7 8Z" transform="translate(${P(z, R)}) rotate(62)" fill="var(--ink)"/>`; }
    const kx = cx - r * .74; c += `<g class="pic"><path d="M${n1(kx - 62)} ${n1(y(kx - 62))}L${n1(kx - 2)} ${n1(y(kx - 2))}V${n1(y(kx) - 36)}Z" fill="url(#g-j)"/></g>` + mot(kx - 62, h - 3, 'la cale : ce qui est écrit', { f: 15, a: 'start' }) + mot(W - 8, y(W - 150) + 20, 'le niveau de qualité', { a: 'end', f: 15, c: 'mu' });
    return [h + 6, c];
  });
  const d = () => { Q.innerHTML = `<div class="pd4">${N.map((n, i) => `<section style="--m:${n[3]}"><h3><i>${n[0]}</i>${n[1]}</h3><p>${txt(s.T[k][1][i])}</p></section>`).join('')}</div><p class="lecon">${txt(s.T[k][2])}</p>`; }; d();
  choix(b, 'k', v => { k = +v; actif(b, 'k', v); d(); T.refait(); }); return T.stop;
};

/* le 8D : huit cases. s = { L: [[titre, image, texte]] } */
O.huitd = (b, s) => { b.innerHTML = `<ol class="huit">${s.L.map((x, i) => `<li><h3><i>D${i + 1}</i>${txt(x[0])}</h3>${pic(x[1])}<p>${txt(x[2])}</p></li>`).join('')}</ol>${INV}`; };

/* les vérins déjà vendus : quatre façons de faire, en euros, en CO2 et en pannes qui restent */
O.campagne = b => {
  let n = 400; const vis = X.V1.trajet * X.f.km, mat = X.PIECES.filter(x => x.o === 'v').reduce((a, x) => a + X.co2(x), 0), ent = .6;
  const C = [
    ['Échanger tous les vérins', 'moteurCC', n => [n * 120, n * (mat + vis), 0], 'On jette un vérin qui marche pour changer trente grammes de graisse.'],
    ['Aller regraisser chez chacun', 'visTr', n => [n * 65, n * vis, 0], 'La panne disparaît, mais un technicien roule pour chaque portail.'],
    ['Attendre l’entretien annuel', 'pot', n => [n * ent * 8, 0, 1 - ent], 'Presque gratuit. Mais quatre clients sur dix n’ont pas de contrat d’entretien : pour eux, rien ne change.'],
    ['Entretien, et visite pour les autres', 'codeur', n => [n * ent * 8 + n * (1 - ent) * 65, n * (1 - ent) * vis, 0], '<b>La solution retenue.</b> Le technicien qui vient déjà change la graisse. On ne se déplace exprès que pour ceux qui n’ont pas de contrat.']
  ];
  b.innerHTML = `<div class="camp"></div>${curseur('ca-n', 'Vérins posés dans les régions froides', 100, 1200, 50, n, v => num(v))}${INV}`;
  const d = () => { $('#ca-n-o', b).textContent = num(n); const M = C.map(c => c[2](n)), me = Math.max(...M.map(x => x[0])), mc = Math.max(...M.map(x => x[1])); $('.camp', b).innerHTML = C.map((c, i) => { const [e, q, r] = M[i], p = Math.round(46 * r); return `<section class="${i === 3 ? 'gagne' : ''}"><h3>${txt(c[0])}</h3><dl><div><dt>Coût</dt><dd>${H.barre(e / me * 100, 'var(--lien)', num(e) + nb + '€')}</dd></div><div><dt>CO<sub>2</sub></dt><dd>${H.barre(q / mc * 100, 'var(--be)', q ? num(q / 1000, 1) + nb + 't' : 'presque rien')}</dd></div><div><dt>Pannes l’hiver suivant</dt><dd class="${p ? 'ro' : 'be'}">${p ? non + 'environ ' + p : oui + 'aucune attendue'}</dd></div></dl><p>${txt(c[3])}</p></section>`; }).join(''); }; d();
  b.oninput = ev => { n = +ev.target.value; d(); };
};

/* l'efficacité, à hiver égal : combien d'arrêts on aurait eus sans la correction */
O.efficacite = b => {
  const V = X.HIVER, S = V.suivant, taux = V.retours[0][1] / V.vendus / V.matins; let m = S.matins;
  b.innerHTML = `<div class="effi"><section><h3>Sans la correction, on aurait attendu</h3><b id="ef-n"></b><div class="parc s" id="ef-p" aria-hidden="true"></div></section><section class="ok2"><h3>Avec la correction, on a compté</h3><b>1${nb}arrêt</b><div class="parc s" aria-hidden="true"><i></i></div></section></div>${curseur('ef-m', 'Matins de grand gel, le deuxième hiver', 1, 25, 1, m, v => v)}<p class="lecon" role="status"></p>${INV}`;
  const d = () => { const a = taux * S.vendus * m, zero = Math.exp(-a) * (1 + a); $('#ef-m-o', b).textContent = m; $('#ef-n', b).textContent = `${num(a, a < 5 ? 1 : 0)}${nb}arrêts`; $('#ef-p', b).innerHTML = '<i></i>'.repeat(Math.max(1, Math.round(a))); $('.lecon', b).innerHTML = txt(a < 5 ? `Avec si peu de matins froids, un seul arrêt arrive ${num(zero * 100)} fois sur 100 par simple chance. ${reste}<b>On ne peut pas conclure.</b> On attend un vrai hiver, ou on refait l’essai en chambre froide.` : `Le calcul : 46 arrêts ÷ (1 200 vérins × 22 matins) × (${num(S.vendus)} vérins × ${m} matins) = ${num(a, 1)} arrêts attendus. On en a eu 1. ${oui}<b>Ce n’est pas de la chance.</b>`); }; d();
  b.oninput = ev => { m = +ev.target.value; d(); };
};

/* fermer la boucle : ce qui a changé dans les documents. s = { L: [[document, image, avant, après]] } */
O.boucle = (b, s) => { b.innerHTML = `<ul class="bouc">${s.L.map(x => `<li><h3>${pic(x[1])}${txt(x[0])}</h3><div><p class="av"><small>Avant l’hiver</small>${txt(x[2])}</p><p class="ap"><small>Maintenant</small>${txt(x[3])}</p></div></li>`).join('')}</ul>`; };

/* ==================== CHAPITRE 6. TRACER ==================== */

/* le plan, son cartouche et son tableau des indices */
const IND = { A: ['10/01', 'Première diffusion', [], 'Graisse ordinaire, trou de purge Ø 3'], B: ['14/04', 'Graisse « grand froid »', ['vis', 'ecrou'], 'La graisse change. Le dessin des pièces, lui, ne change pas : seule la note du plan est nouvelle.'], C: ['09/06', 'Trou de purge Ø 5 au lieu de Ø 3', ['presse', 'carter'], 'Le petit trou se bouchait avec la poussière. Les douze vérins revenus avec de l’eau à l’intérieur l’ont montré.'] };
O.cartouche = b => {
  let k = 'B'; const d = () => { const L = Object.keys(IND).filter(x => x <= k).reverse(); b.innerHTML = `${seg('k', 'Indice du plan', Object.keys(IND).map(x => [x, 'Indice ' + x]), k)}<div class="feuille"><svg class="pic coupe" viewBox="-26 -58 620 122" role="img" aria-label="Vérin en coupe, les pièces modifiées ressortent">${VERIN.coupe(60, 1)}</svg><p class="nt"><b>Note 3.</b> ${txt(k === 'A' ? 'Graisser la vis : 30 g de graisse G1.' : 'Graisser la vis : 30 g de graisse G2 « grand froid ». <i>B</i>')}<br><b>Note 4.</b> ${k === 'C' ? 'Trou de purge Ø 5, en bas du carter. <i>C</i>' : 'Trou de purge Ø 3, en bas du carter.'}</p>
  <div class="cart"><table><thead><tr><th>Ind.</th><th>Date</th><th>Modification</th><th>Visa</th></tr></thead><tbody>${L.map(x => `<tr class="${x === k ? 'der' : ''}"><td>${x}</td><td>${IND[x][0]}</td><td>${txt(IND[x][1])}</td><td>${pic('tampon')}</td></tr>`).join('')}</tbody></table><dl><div><dt>Titre</dt><dd>Vérin de portail, ensemble</dd></div><div><dt>Numéro</dt><dd>VP-1500-00</dd></div><div><dt>Échelle</dt><dd>1:5</dd></div><div class="gi"><dt>Indice</dt><dd>${k}</dd></div></dl></div></div><p class="lecon" role="status">${txt(IND[k][3])}</p>`; if (IND[k][2].length) $$('.pc', b).forEach(g => g.classList.toggle('pale', !IND[k][2].includes(g.dataset.pc))); }; d();
  choix(b, 'k', v => { k = v; d(); });
};

/* la fiche de modification, remplie. s = { L: [[case, texte]] , titre } */
O.fichemodif = (b, s) => { b.innerHTML = `<div class="fmod"><header>${pic('document')}<div><small>Demande de modification n° 14</small><b>${txt(s.titre)}</b></div></header><dl>${s.L.map(x => `<div class="${x[2] || ''}"><dt>${txt(x[0])}</dt><dd>${txt(x[1])}</dd></div>`).join('')}</dl><footer>${s.visa.map(v => `<span>${oui}${v}</span>`).join('')}</footer></div>${INV}`; };

/* l'onde : tout ce qu'une modification touche. s = { N: [[nom, image]], M: { clé: [titre, { index: texte }, conclusion] } } */
O.onde = (b, s) => {
  let k = Object.keys(s.M)[0]; const d0 = el('<div></div>'), Q = el('<div role="status"></div>'); b.append(el(seg('k', 'Modification', Object.keys(s.M).map(x => [x, s.M[x][0]]), k)), d0, Q);
  const T = dessin(d0, 'Les documents et les services touchés par la modification.', W => {
    const n = s.N.length, t = W < 520, rx = Math.min(W / 2 - 48, 250), ry = t ? 178 : 158, cx = W / 2, cy = ry + 58, M = s.M[k]; let c = [.36, .68, 1].map((q, i) => `<ellipse cx="${cx}" cy="${cy}" rx="${n1(rx * q)}" ry="${n1(ry * q)}" fill="none" stroke="var(--blu-l)" stroke-width="1.8" opacity="${.75 - i * .22}"/>`).join('');
    s.N.forEach((q, i) => { const a = -Math.PI / 2 + i / n * 2 * Math.PI, x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry, on = M[1][i]; if (on) c += `<path d="M${n1(cx + Math.cos(a) * 44)} ${n1(cy + Math.sin(a) * 44)}L${n1(x - Math.cos(a) * 36)} ${n1(y - Math.sin(a) * 36)}" stroke="var(--fp)" stroke-width="2.6"/>`; c += `<g ${on ? '' : 'opacity=".34"'}><circle cx="${n1(x)}" cy="${n1(y)}" r="31" fill="${on ? 'var(--blu-f)' : 'var(--gri-f)'}" stroke="${on ? 'var(--fp)' : 'var(--gri-l)'}" stroke-width="${on ? 2.6 : 1.6}"/>${pose(PIC[q[1]], x - 18, y - 18, .56)}</g>` + bloc(x + (t && Math.abs(Math.cos(a)) > .1 && Math.abs(Math.cos(a)) < .8 ? Math.sign(Math.cos(a)) * 20 : 0), y + (Math.sin(a) < -.05 ? -1 : 1) * (43 + (DES.larg(q[0], 14.5, 600) > (t ? 104 : 130) ? 8 : 0)), t ? 104 : 130, q[0], { f: 14.5, c: on ? 'ink' : 'q' }); });
    c += `<circle cx="${cx}" cy="${cy}" r="42" fill="var(--amb-f)" stroke="var(--amb-l)" stroke-width="2.6"/>` + pose(P3SVG(M[3]), cx - 34, cy - 23, .57);
    return [cy + ry + 58, c];
  });
  const d = () => { const M = s.M[k]; Q.innerHTML = `<ul class="ond">${Object.keys(M[1]).map(i => `<li><b>${s.N[i][0]}</b><span>${txt(M[1][i])}</span></li>`).join('')}</ul><p class="lecon">${txt(M[2])}</p>`; }; d();
  choix(b, 'k', v => { k = v; actif(b, 'k', v); d(); T.refait(); }); return T.stop;
};

/* nouvel indice ou nouveau numéro. s = { L: [[titre, image, neuf à la place de l'ancien, ancien à la place du neuf, verdict, classe]] } */
O.interchange = (b, s) => { b.innerHTML = `<ol class="inter">${s.L.map(x => `<li>${pic3(x[1])}<div><h3>${txt(x[0])}</h3><p>${x[2][0] ? oui : non}<b>Neuf à la place de l’ancien.</b> ${txt(x[2][1])}</p><p>${x[3][0] ? oui : non}<b>Ancien à la place du neuf.</b> ${txt(x[3][1])}</p></div><strong class="${x[5]}">${txt(x[4])}</strong></li>`).join('')}</ol>`; };

/* le numéro de série dit quel vérin on a devant soi */
O.serie = b => {
  let n = 1234; const S = [['A', 1, 'Graisse G1', 'Trou de purge Ø 3', 'Changer la graisse pour la G2. Repercer le trou à 5 mm.'], ['B', 1201, 'Graisse G2', 'Trou de purge Ø 3', 'Repercer le trou à 5 mm.'], ['C', 1651, 'Graisse G2', 'Trou de purge Ø 5', 'Rien de spécial : l’entretien normal.']], max = 2600, de = v => S.filter(x => x[1] <= v).pop();
  const d0 = el('<div></div>'); b.append(d0, el(`<div>${curseur('se-n', 'Numéro gravé sur le vérin', 1, max, 1, n, v => num(v))}<div class="plaq" role="status"></div></div>`));
  const T = dessin(d0, 'Les numéros de série : indice A de 1 à 1 200, indice B de 1 201 à 1 650, indice C à partir de 1 651.', W => {
    const x = v => 2 + (v - 1) / (max - 1) * (W - 4), h = 52, y = 34; let c = ''; S.forEach((q, i) => { const a = x(q[1]), z = i < 2 ? x(S[i + 1][1]) : W - 2, on = de(n) === q; c += `<rect x="${n1(a + (i ? 1.5 : 0))}" y="${y}" width="${n1(z - a - (i ? 1.5 : 0))}" height="${h}" rx="6" fill="${on ? 'var(--fp)' : 'var(--gri-f)'}" stroke="${on ? 'var(--fp)' : 'var(--gri-l)'}"/><text x="${n1((a + z) / 2)}" y="${y + 33}" text-anchor="middle" font-size="22" font-weight="700" class="${on ? 't blanc' : 't'}">${q[0]}</text>` + (i ? mot(a, y + h + 19, num(q[1]), { f: 14, g: 400, c: 'mu' }) : mot(2, y + h + 19, '1', { a: 'start', f: 14, g: 400, c: 'mu' })); });
    const px = x(n); c += `<path d="M${n1(px)} ${y - 4}l-9 -13h18z" fill="var(--ink)"/>`; return [y + h + 26, c];
  });
  const d = () => { const q = de(n); $('#se-n-o', b).textContent = 'n°' + nb + num(n); $('.plaq', b).innerHTML = `<h3>Vérin n° ${num(n)} : <b>indice ${q[0]}</b></h3><dl><div><dt>Dans la vis</dt><dd>${txt(q[2])}</dd></div><div><dt>Sous le carter</dt><dd>${txt(q[3])}</dd></div><div><dt>Au prochain entretien</dt><dd>${txt(q[4])}</dd></div></dl>`; }; d();
  b.oninput = ev => { n = +ev.target.value; d(); T.refait(); }; return T.stop;
};
}
