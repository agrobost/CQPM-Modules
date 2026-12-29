/* ajustements.js : lire, calculer et choisir un ajustement ISO 286, puis les deux cas du vérin (guidage, roulement). */
{
const T = TRAIT, C = COTE, I = ISO286, $ = C.$, um = C.umd;
const fr = T.sig;

/* ---------- schéma des zones : un alésage et un arbre, à la même échelle ---------- */
/* al et ar = [écart sup, écart inf] en µm ; na et nr = leurs noms */
const zones = (o) => {
 const W = o.W || 360, H = o.H || 230, m = 24, hi = Math.max(o.al[0], o.ar[0], 0), lo = Math.min(o.al[1], o.ar[1], 0), k = Math.min(5.5, (H - 2 * m - 6) / Math.max(20, hi - lo)), y0 = m + 4 + hi * k + ((H - 2 * m - 6) - (hi - lo) * k) / 2, y = v => T.n(y0 - v * k);
 const xa = o.xa || 74, xb = xa + 96, l = 62;
 const boite = (x, z, c) => `<rect x="${x}" y="${y(z[0])}" width="${l}" height="${T.n(Math.max(1, (z[0] - z[1]) * k))}" class="${c}"/>`;
 const et = (x, z, an, dx) => { const h = (z[0] - z[1]) * k, serre = h < 15; const e = (v, dy) => v === 0 ? '' : T.txt(x + dx, y(v) + dy, C.umd(v), 'ft', `text-anchor="${an}"`); return e(z[0], serre ? -1 : 4.5) + e(z[1], serre ? 10 : 4.5); };
 const noms = `${T.txt(xa + l / 2, 15, o.na, 'lab', 'text-anchor="middle"')}${T.txt(xb + l / 2, 15, o.nr, 'lab', 'text-anchor="middle"')}`;
 const jM = o.al[0] - o.ar[1], jm = o.al[1] - o.ar[0];
 /* jeux et serrages, à droite */
 const libre = (my, ht) => { const z = +y(0); return my - 12 < z && my + 15 > z ? (z - ht > 24 ? z - 17 : z + 14) : my; }; /* le texte ne coupe pas la ligne du nominal */
 const c = (x, a, b, s) => { const ya = y(a), yb = y(b), h = Math.abs(ya - yb); return `<path class="tn fo" d="M${x - 5} ${ya}H${x + 5}M${x - 5} ${yb}H${x + 5}"/>` + (h > 16 ? `<path class="tn fo" d="M${x} ${ya}V${yb}" marker-start="url(#ah)" marker-end="url(#ah)"/>` : `<path class="tn fo" d="M${x} ${ya}V${yb}"/>`) + s(x, libre((ya + yb) / 2, Math.min(ya, yb))); };
 const nom = v => v > 0 ? 'jeu' : 'serrage';
 const X1 = xb + l + 24, X2 = X1 + 58;
 const lb = v => (x, my) => T.txt(x + 7, my - 1, `${nom(v)}`, 'ft fo') + T.txt(x + 7, my + 12, `${v < 0 ? 'maxi' : 'mini'} ${Math.abs(v)}`, 'ft fo');
 const lbM = v => (x, my) => T.txt(x + 7, my - 1, `${nom(v)}`, 'ft fo') + T.txt(x + 7, my + 12, `${v < 0 ? 'mini' : 'maxi'} ${Math.abs(v)}`, 'ft fo');
 return `<path d="M20 ${y(0)}H${X2 + 50}" stroke="var(--draw)" stroke-width="1.6"/>${T.txt(20, y(0) - 5, '0', 'lab')}${T.txt(20, y(0) + 15, 'nominal', 'ft')}`
  + boite(xa, o.al, 'z-al') + boite(xb, o.ar, 'z-ar') + et(xa, o.al, 'end', -5) + et(xb, o.ar, 'end', -5) + noms
  + (o.nu ? '' : c(X1, o.al[1], o.ar[0], lb(jm)) + c(X2, o.al[0], o.ar[1], lbM(jM)))
  + T.txt(W - 6, H - 6, 'écarts en µm', 'ft', 'text-anchor="end" style="fill:var(--mute)"');
};
C.zones = zones;

/* ---------- lire ---------- */
{
 const br = (x1, x2, y, a, b) => `<path class="tn" d="M${x1} ${y}V${y + 6}H${x2}V${y}"/>` + T.txt((x1 + x2) / 2, y + 22, a, 'lab', 'text-anchor="middle"') + T.txt((x1 + x2) / 2, y + 38, b, 'lab lab2', 'text-anchor="middle"');
 const g = (x, s) => `<text x="${x}" y="46" text-anchor="middle" style="font:600 34px 'Barlow Semi Condensed',Barlow,sans-serif;fill:var(--ink)">${s}</text>`;
 C.met('d-lire', T.svg(360, 330, g(88, 'Ø38') + g(186, 'H7') + `<path d="M224 54L240 18" stroke="var(--ink)" stroke-width="2.6"/>` + g(272, 's6')
  + br(56, 120, 58, 'nominal', 'commun aux deux') + br(164, 208, 58, 'alésage', 'majuscule') + br(252, 292, 58, 'arbre', 'minuscule')
  + `<g transform="translate(0 112)">${zones({ al: I.zone('H', 7, 38), ar: I.zone('s', 6, 38), na: 'H7', nr: 's6', H: 214 })}</g>`, 'Notation Ø38 H7/s6 : cote nominale, zone de l’alésage, zone de l’arbre. En dessous, les deux zones à l’échelle : H7 de 0 à +25 µm, s6 de +43 à +59 µm, serrage de 18 à 59 µm.'));
}

/* ---------- toutes les lettres ---------- */
const LET = ['d', 'e', 'f', 'g', 'h', 'js', 'k', 'm', 'n', 'p', 'r', 's'];
const DIT = { d: 'grand jeu, pour des pièces qui chauffent ou s’alignent mal', e: 'jeu généreux, pour une pièce qui tourne ou coulisse avec de la graisse', f: 'jeu moyen, le glissement graissé courant', g: 'petit jeu, pour un guidage précis et lent', h: 'jeu mini nul : ça entre à la main, avec le moins de jeu possible', js: 'zone à cheval sur le nominal', k: 'incertain, plutôt serré : ça entre au maillet', m: 'incertain, le plus souvent serré', n: 'serrage léger, souvent encore incertain', p: 'serrage garanti mais faible, à la presse', r: 'serrage franc, à la presse', s: 'serrage fort, à la presse ou en chauffant l’alésage' };
{
 let d = 30, q = 6, sel = 'g';
 const des = () => {
  const W = 360, H = 268, z = LET.map(l => I.zone(l, q, d)), ha = I.zone('H', Math.min(q + 1, 9), d), hi = Math.max(...z.map(v => v[0]), ha[0]), lo = Math.min(...z.map(v => v[1])), k = (H - 52) / (hi - lo), y = v => T.n(20 + (hi - v) * k), x = i => 36 + i * 26.6;
  const pas = hi - lo > 260 ? 100 : hi - lo > 110 ? 50 : 20; let gr = '';
  for (let v = Math.ceil(lo / pas) * pas; v <= hi; v += pas) gr += `<path d="M32 ${y(v)}H356" stroke="var(--rule)" stroke-width=".8"/>` + T.txt(28, y(v) + 4, um(v), 'ft', 'text-anchor="end"');
  C.met('d-lettres', T.svg(W, H, gr + `<rect x="32" y="${y(ha[0])}" width="324" height="${T.n((ha[0] - ha[1]) * k)}" class="z-al"/>` + T.txt(40, y(0) - 6, `alésage H${Math.min(q + 1, 9)}`, 'lab zo hz') + `<path d="M32 ${y(0)}H356" stroke="var(--draw)" stroke-width="1.6"/>`
   + LET.map((l, i) => `<g class="lt${l === sel ? ' on' : ''}" data-l="${l}" tabindex="0" role="button" aria-label="Zone ${l}${q}"><rect x="${T.n(x(i))}" y="14" width="26.600" height="${H - 14}" fill="transparent"/><rect class="z-ar" x="${T.n(x(i) + 5)}" y="${y(z[i][0])}" width="16.600" height="${T.n((z[i][0] - z[i][1]) * k)}"/><text class="lab" x="${T.n(x(i) + 13.3)}" y="${H - 8}" text-anchor="middle">${l}</text></g>`).join(''), `Zones des arbres de d à s en qualité ${q}, pour un diamètre de ${d} mm, face à la zone d’un alésage H.`));
  const v = I.zone(sel, q, d), jm = ha[1] - v[0], jM = ha[0] - v[1], n = `Ø${d} H${Math.min(q + 1, 9)}/${sel}${q}`;
  C.met('t-lettres', `<p class="cp"><b>${sel}</b>&nbsp;: ${DIT[sel].replace(' :', '&nbsp;:')}.</p><p class="calc">${n}<br>alésage ${um(ha[0])}/${um(ha[1])} µm, arbre ${um(v[0])}/${um(v[1])} µm<br>${jm >= 0 ? `jeu de <b>${T.fr(jm, jm % 1 ? 1 : 0)}</b> à <b>${T.fr(jM, jM % 1 ? 1 : 0)} µm</b>` : jM <= 0 ? `serrage de <b>${T.fr(-jM, 0)}</b> à <b>${T.fr(-jm, 0)} µm</b>` : `du serrage <b>${T.fr(-jm, jm % 1 ? 1 : 0)}</b> au jeu <b>${T.fr(jM, jM % 1 ? 1 : 0)} µm</b>`}</p><p class="note">Touche une autre lettre sur le schéma.</p>`);
  $('d-lettres').querySelectorAll('.lt').forEach(g => { const f = () => { sel = g.dataset.l; des(); }; g.addEventListener('click', f); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); $('d-lettres').querySelector('.on').focus(); } }); });
 };
 $('s-diam').addEventListener('input', e => { d = +e.target.value; $('o-diam').textContent = d + ' mm'; des(); });
 C.choix('b-qual', k => { q = +k; des(); }, '6');
}

/* ---------- le calculateur ---------- */
{
 const AL = ['H6', 'H7', 'H8', 'H9', 'H11', 'G7', 'F7', 'F8', 'E9', 'D10', 'JS7'], AR = ['d9', 'e7', 'e8', 'f6', 'f7', 'f8', 'g5', 'g6', 'h5', 'h6', 'h7', 'h9', 'h11', 'js6', 'j6', 'k5', 'k6', 'm5', 'm6', 'n6', 'p6', 'r6', 's6'];
 const CAS = [['Bague dans le nez', 38, 'H7', 's6'], ['Tige dans la bague', 30, 'F8', 'f7'], ['Accouplement', 12, 'H7', 'h6']];
 $('c-al').innerHTML = AL.map(v => `<option>${v}</option>`).join(''); $('c-ar').innerHTML = AR.map(v => `<option>${v}</option>`).join('');
 $('b-cas').innerHTML = CAS.map((c, i) => `<button type="button" class="btn pt2" data-i="${i}">${c[0]}</button>`).join('');
 const lz = (s, d) => { const m = s.match(/^([A-Za-z]+)(\d+)$/); return I.zone(m[1], +m[2], d); };
 const f3 = v => T.fr(v, 3), mu = v => T.fr(v, v % 1 ? 1 : 0);
 const des = () => {
  const d = +$('c-d').value, a = $('c-al').value, b = $('c-ar').value, A = lz(a, d), B = lz(b, d), jM = A[0] - B[1], jm = A[1] - B[0];
  $('o-d').textContent = d + ' mm';
  C.met('d-calc', T.svg(360, 230, zones({ al: A, ar: B, na: a, nr: b }), `Zones de Ø${d} ${a}/${b} à l’échelle.`));
  const ty = jm >= 0 ? ['Avec jeu', 'ok'] : jM <= 0 ? ['Avec serrage', 'ok'] : ['Incertain', 'inc'];
  C.met('t-calc', `<p><b class="gros">Ø${d} ${a}/${b}</b> <span class="verdict ${ty[1]}">${ty[0]}</span></p>
   <table class="tbl mini"><thead><tr><th></th><th>Écarts</th><th>Mini</th><th>Maxi</th></tr></thead><tbody><tr><td>Alésage ${a}</td><td>${um(A[0])} / ${um(A[1])} µm</td><td>${f3(d + A[1] / 1000)}</td><td>${f3(d + A[0] / 1000)}</td></tr><tr><td>Arbre ${b}</td><td>${um(B[0])} / ${um(B[1])} µm</td><td>${f3(d + B[1] / 1000)}</td><td>${f3(d + B[0] / 1000)}</td></tr></tbody></table>
   <p class="calc">jeu maxi = ${f3(d + A[0] / 1000)} − ${f3(d + B[1] / 1000)} = <b>${f3(jM / 1000)} mm</b><br>jeu mini = ${f3(d + A[1] / 1000)} − ${f3(d + B[0] / 1000)} = <b>${f3(jm / 1000)} mm</b>${jm < 0 ? `, donc un serrage de ${f3(-jm / 1000)} mm` : ''}</p>
   <p class="note">Vérification&nbsp;: ${mu(jM)} − (${mu(jm)}) = ${mu(jM - jm)} µm, et IT${a.replace(/\D/g, '')} + IT${b.replace(/\D/g, '')} = ${mu(A[0] - A[1])} + ${mu(B[0] - B[1])} = ${mu(A[0] - A[1] + B[0] - B[1])} µm.</p>`);
  $('b-cas').querySelectorAll('button').forEach((x, i) => { const c = CAS[i]; x.setAttribute('aria-pressed', String(c[1] === d && c[2] === a && c[3] === b)); });
 };
 const cas = i => { const c = CAS[i]; $('c-d').value = c[1]; $('c-al').value = c[2]; $('c-ar').value = c[3]; des(); };
 $('b-cas').addEventListener('click', e => { const b = e.target.closest('button'); if (b) cas(+b.dataset.i); });
 ['c-d', 'c-al', 'c-ar'].forEach(i => $(i).addEventListener('input', des));
 cas(0);
}

/* ---------- les trois familles ---------- */
{
 const fig = (jeu, t, s, p) => {
  const r = T.repere(3.1, 80, 62), R = 8, e = jeu, al = R + (e > 0 ? e : 0), ar = R + (e < 0 ? 0 : 0);
  const moy = T.rev(r, [[-13, al], [13, al], [13, 16], [-13, 16]], 'm-alu'), arb = `<path class="k m-plein" d="${T.chem(r, [[-22, 0], [-22, ar - 1], [-21, ar], [21, ar], [22, ar - 1], [22, -ar + 1], [21, -ar], [-21, -ar], [-22, -ar + 1]])}"/>`;
  const m = e < 0 ? [1, -1].map(q => `<path class="sf" d="M${r.X(-13)} ${r.Y(q * R)}H${r.X(13)}"/>` + [-9, -3, 3, 9].map(x => `<path class="tn fo" d="M${r.X(x)} ${r.Y(q * 14)}V${r.Y(q * 9)}" marker-end="url(#ah)"/>`).join('')).join('') : e > 0 ? `<path class="tn fo" d="M${r.X(17)} ${r.Y(al)}V${r.Y(ar)}M${r.X(14)} ${r.Y(al)}H${r.X(18.5)}"/>` + T.txt(r.X(18.5), r.Y(al) - 4, 'jeu', 'ft fo') : '';
  return `<figure><svg viewBox="0 0 160 124" role="img" aria-label="${t}">${moy}${arb}${m}${T.axe(r, -25, 25)}</svg><figcaption><b>${t}</b>${s}<span class="puce">${p}</span></figcaption></figure>`;
 };
 C.met('d-familles', fig(1.2, 'Elles bougent&nbsp;: avec jeu', 'La tige coulisse dans la bague. Le jeu laisse passer la graisse et les petits défauts d’alignement.', 'H8/f7, H7/g6, H8/e8')
  + fig(0, 'Fixes, mais démontables', 'L’accouplement se place à la main ou au maillet. Une clavette, une vis ou un circlip passe l’effort.', 'H7/h6, H7/js6, H7/k6')
  + fig(-1, 'Fixes pour toujours&nbsp;: avec serrage', 'La bague tient dans le nez sans rien d’autre. Le démontage l’abîme.', 'H7/p6, H7/r6, H7/s6'));
 const US = [['Tourner ou coulisser, avec un bon graissage', 'H', 8, 'f', 7, 'à la main', 'arbre dans un palier lisse graissé'], ['Même chose, arbre long ou mal aligné', 'H', 8, 'e', 8, 'à la main', 'tige longue, plusieurs paliers'], ['Guider avec précision, mouvement lent', 'H', 7, 'g', 6, 'à la main', 'colonne d’outillage, piston'], ['Centrer, démonter souvent', 'H', 7, 'h', 6, 'à la main, en poussant', 'accouplement, pion de centrage'], ['Centrer sans jeu sensible, démonter parfois', 'H', 7, 'k', 6, 'au maillet', 'roue dentée clavetée'], ['Assembler pour de bon, effort faible', 'H', 7, 'p', 6, 'à la presse', 'bague dans un carter, à température stable'], ['Assembler pour de bon, effort ou chaleur', 'H', 7, 's', 6, 'à la presse, ou alésage chauffé', 'bague du vérin dans l’aluminium']];
 C.met('t-usuels', US.map(([b, l, q, m, p, mo, ex]) => { const A = I.zone(l, q, 30), B = I.zone(m, p, 30), M = A[0] - B[1], n = A[1] - B[0]; return `<tr><td data-l="Besoin">${b}</td><td data-l="Ajustement"><b>${l}${q}/${m}${p}</b></td><td data-l="À Ø30">${T.sig(n) || '0'} à ${T.sig(M)}</td><td data-l="Montage">${mo}</td><td data-l="Exemple">${ex}</td></tr>`; }).join(''));
}

/* ---------- qualités par procédé ---------- */
{
 const P = [['Perçage', 11, 13], ['Tournage, demi-finition', 9, 11], ['Tournage, finition', 7, 9], ['Alésoir', 6, 9], ['Rectification', 5, 7], ['Rodage', 4, 7]];
 const W = 360, x = q => 138 + (13.5 - q) * 21.6, y = i => 42 + i * 27; let s = '';
 for (let q = 13; q >= 4; q--) s += `<path d="M${T.n(x(q))} 30V${y(P.length) - 6}" stroke="var(--rule)" stroke-width=".9"/>` + T.txt(x(q), 22, q, 'lab', 'text-anchor="middle"');
 s += P.map(([n, a, b], i) => T.txt(126, y(i) + 13, n, 'ft', 'text-anchor="end"') + `<rect class="barp" x="${T.n(x(b) - 8)}" y="${y(i)}" width="${T.n(x(a) - x(b) + 16)}" height="17" rx="4"/>`).join('');
 s += T.txt(126, 22, 'qualité IT', 'lab lab2', 'text-anchor="end"') + `<path class="tn" d="M140 ${y(6) + 6}H350" marker-end="url(#ah)"/>` + T.txt(245, y(6) + 21, 'plus précis, plus cher', 'ft', 'text-anchor="middle"');
 C.met('d-procedes', T.svg(W, y(6) + 28, s, 'Qualités obtenues par procédé : perçage 11 à 13, tournage de demi-finition 9 à 11, tournage de finition 7 à 9, alésoir 6 à 9, rectification 5 à 7, rodage 4 à 7.'));
}

/* ---------- le guidage de la tige ---------- */
{
 let t = 60, bg = 'p', al = 'H';
 const jauge = (y, v, max, nom, ok) => { const k = 210 / 70, x0 = 88, w = Math.max(0, v) * k; return T.txt(x0 - 8, y + 12, nom, 'ft', 'text-anchor="end"') + `<rect x="${x0}" y="${y}" width="210" height="16" rx="4" fill="var(--bg)" stroke="var(--rule)"/>` + (v > 0 ? `<rect x="${x0}" y="${y}" width="${T.n(Math.min(210, w))}" height="16" rx="4" class="${ok ? 'bon' : 'mal'}"/>` : `<path d="M${x0} ${y - 3}V${y + 19}" stroke="var(--bad)" stroke-width="3"/>`) + T.txt(x0 + 218, y + 13, `${T.fr(v, 0)} µm`, 'lab' + (ok ? '' : ' ba')); };
 const des = () => {
  const dT = t - 20, S0 = bg === 'p' ? 1 : 18, S = S0 - 38 * 5e-3 * dT, J0 = al === 'H' ? 20 : 40, J = J0 + 30 * 11e-3 * dT, okS = S > 5, okJ = J >= 20, r = T.repere(2.7, 148, 94);
  const f = v => T.fr(v, 0);
  $('o-t').textContent = String(t).replace('-', '−') + ' °C';
  C.met('d-guide', T.svg(360, 242, `<g>${VERIN.guidage(r, { e: Math.max(0, J) * .028 })}</g>` + T.bulle(172, 12, 1, r.X(10), r.Y(19), { cl: okS ? '' : 'fo', r: 9 }) + T.bulle(74, 12, 2, r.X(3), r.Y(15.2), { cl: okJ ? '' : 'fo', r: 9 }) + `<g transform="translate(0 172)">` + jauge(0, S, 70, '1. serrage mini', okS) + jauge(28, J, 70, '2. jeu mini', okJ) + '</g>' + T.txt(88, 238, 'dans le pire cas de fabrication', 'ft', 'style="fill:var(--mute)"'), 'Nez en aluminium, bague en bronze et tige chromée, en coupe. Jeu très exagéré.'));
  C.met('t-guide', `<dl><dt>1. Bague dans le nez, Ø38 H7/${bg}6</dt><dd>${S0} µm de serrage mini à 20&nbsp;°C${dT ? `, ${f(S)} µm à ${String(t).replace('-', '−')}&nbsp;°C` : ''}.</dd><dd><span class="verdict ${okS ? 'ok' : 'ko'}">${okS ? 'La bague tient' : S > 0 ? 'Presque plus de serrage' : 'La bague se libère'}</span></dd>
   <dt>2. Tige dans la bague, Ø30 ${al}8/f7</dt><dd>${J0} µm de jeu mini à 20&nbsp;°C${dT ? `, ${f(J)} µm à ${String(t).replace('-', '−')}&nbsp;°C` : ''}.</dd><dd><span class="verdict ${okJ ? 'ok' : 'ko'}">${okJ ? 'La tige coulisse' : 'Trop peu pour la graisse et la poussière'}</span></dd></dl>
   <p class="cp" style="margin-top:14px">${bg === 's' && al === 'F' ? 'Avec s6 et F8, les deux surfaces tiennent de −20 à +60&nbsp;°C. C’est le choix retenu.' : 'Cherche le couple qui reste bon aux deux bouts du curseur.'}</p><p class="note">On demande ici 20 µm de jeu au minimum par grand froid&nbsp;: c’est une donnée de l’exemple, proche de ce que donne H8/f7 à 20&nbsp;°C.</p>`);
 };
  $('g-t').addEventListener('input', e => { t = +e.target.value; des(); });
 C.choix('b-bague', k => { bg = k; des(); }, 'p'); C.choix('b-tige', k => { al = k; des(); }, 'H');
}

/* ---------- le roulement ---------- */
{
 const Q = { h: ['Le serrage n’est jamais sûr', 'Selon les pièces, la bague est tenue ou elle a du jeu. h6 convient quand on veut pouvoir retirer la bague facilement.'], j: ['Choix retenu', 'Presque toujours un léger serrage, et 3 µm de jeu dans le pire cas. La vis se monte avec un petit effort, sans abîmer les billes.'], k: ['Plus serré que nécessaire ici', 'k6 est fait pour une charge qui tourne par rapport à la bague, comme sur un arbre tiré par une courroie. Il faudrait une presse, ou chauffer le roulement.'], m: ['Trop serré', 'La bague intérieure gonfle et mange le jeu entre les billes et les chemins. On réserve m6 aux fortes charges.'] };
 C.choix('b-roul', k => {
  const a = I.zone(k, 6, 15), S = a[0] + 8, J = -a[1];
  C.met('d-roul', T.svg(360, 214, zones({ al: [0, -8], ar: a, na: 'bague int.', nr: `portée ${k}6`, H: 214 }), `Zone de la bague intérieure, de 0 à −8 µm, face à la zone de la portée Ø15 ${k}6.`));
  C.met('t-roul', `<p><b class="gros">Ø15 ${k}6</b> <span class="verdict ${k === 'j' ? 'ok' : 'inc'}">${Q[k][0]}</span></p><p class="cp" style="margin-top:8px">${Q[k][1]}</p><p class="calc">Portée Ø15 ${k}6 (${um(a[0])}/${um(a[1])}), bague intérieure (0/−8)<br>serrage maxi&nbsp;: ${a[0]} + 8 = <b>${S} µm</b><br>${J > 0 ? `jeu maxi&nbsp;: 0 + ${J} = <b>${J} µm</b>` : `serrage mini&nbsp;: ${-J} − 0 = <b>${-J} µm</b>`}</p>`);
 }, 'j');
 {
  const r = T.repere(3.55, 246, 100), X = r.X, Y = r.Y;
  C.met('d-portee', T.svg(360, 204, VERIN.palier(r, { fin: 24 }) + T.coteV(52, Y(7.5), Y(-7.5), 'Ø15 j6', X(-30), X(-30), { tc: 'zo' }) + T.coteV(24, Y(17.5), Y(-17.5), 'Ø35 H7', X(-41), X(-41), { tc: 'zo' }), 'Palier en coupe : la portée de la vis est cotée Ø15 j6, le logement du carter Ø35 H7.'));
 }
 /* les deux cas de charge : un anneau, une flèche fixe, un repère qui tourne */
 const cas = (id, t, s) => `<figure><svg id="${id}" viewBox="0 0 200 172" role="img" aria-label="${t}"></svg><figcaption><b>${t}</b> ${s}</figcaption></figure>`;
 C.met('d-charge', cas('ch-int', 'La bague intérieure tourne, la charge reste en bas.', 'Arbre tiré par une courroie, moteur électrique. Chaque point de la bague intérieure passe sous la charge&nbsp;: on la serre (k5 ou k6). La bague extérieure reste en H7.') + cas('ch-ext', 'La bague extérieure tourne, l’axe est fixe.', 'Roue de chariot, galet. C’est l’inverse&nbsp;: la bague extérieure est serrée (N7) et l’axe reste en g6 ou h6.'));
 const rl = (a, ext) => {
  const cx = 88, cy = 84, bl = [...Array(9)].map((_, i) => { const u = (ext ? a * .6 : a * .4) + i * 2 * Math.PI / 9; return `<circle class="k m-bille" cx="${T.n(cx + Math.sin(u) * 40.500)}" cy="${T.n(cy - Math.cos(u) * 40.500)}" r="9.200"/>`; }).join(''), g = a * 180 / Math.PI, serre = ext ? 62 : 23, lache = ext ? 23 : 62;
  return `<circle class="k m-alu" cx="${cx}" cy="${cy}" r="74"/><circle class="k" cx="${cx}" cy="${cy}" r="62" style="fill:var(--aci2)"/><circle class="k m-vide" cx="${cx}" cy="${cy}" r="50"/>${bl}<circle class="k" cx="${cx}" cy="${cy}" r="31.5" style="fill:var(--aci2)"/><circle class="k m-axe" cx="${cx}" cy="${cy}" r="23"/>`
   + `<circle cx="${cx}" cy="${cy}" r="${serre}" fill="none" stroke="var(--zone)" stroke-width="4"/><circle cx="${cx}" cy="${cy}" r="${lache}" fill="none" stroke="var(--bg)" stroke-width="2.4"/>`
   + `<g transform="rotate(${T.n(g)} ${cx} ${cy})"><path d="M${cx} ${cy - (ext ? 70 : 21)}V${cy - (ext ? 64 : 12)}" stroke="${ext ? 'var(--draw)' : '#fff'}" stroke-width="4" stroke-linecap="round"/><path d="M${cx} ${cy - (ext ? 59 : 28.500)}v3" stroke="var(--draw)" stroke-width="4" stroke-linecap="round"/></g>`
   + (ext ? `<path class="ef" d="M${cx - 3.500} ${cy - 14}V${cy + 6}H${cx - 8}L${cx} ${cy + 17}L${cx + 8} ${cy + 6}H${cx + 3.500}V${cy - 14}Z"/>` : `<path class="ef" d="M${cx - 3.500} ${cy - 10}V${cy + 8}H${cx - 8}L${cx} ${cy + 19}L${cx + 8} ${cy + 8}H${cx + 3.500}V${cy - 10}Z"/>`)
   + T.txt(166, ext ? 30 : 74, 'serré', 'ft zo') + `<path class="tn zo" d="M164 ${ext ? 27 : 71}L${ext ? 136 : 111} ${ext ? 44 : 82}"/>` + T.txt(cx, 169, 'charge vers le bas', 'ft fo', 'text-anchor="middle"');
 };
 [['ch-int', 0], ['ch-ext', 1]].forEach(([id, e]) => { const el = $(id); C.anime(el, t => { el.innerHTML = rl(t * .9, e); }, .6); });
}
}
