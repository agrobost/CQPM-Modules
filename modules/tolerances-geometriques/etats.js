/* etats.js : le battement de la collerette, puis les états de surface (profil, symbole, choix). */
{
const T = TRAIT, C = COTE, $ = C.$, n = T.n, f2 = (v, d = 2) => T.fr(v, d);

/* ---------- la collerette qui voile ---------- */
{
 const r = T.repere(5.2, 128, 124), X = r.X, Y = r.Y; let bon = 1, ph = -1, mn = 0, mx = 0;
 const ve = (x, w) => `<path class="k" d="M${X(x)} ${Y(-6.2)}L${X(x) - 1} ${Y(-14)}H${X(x + w) + 1}L${X(x + w)} ${Y(-6.2)}Z" style="fill:url(#gran)"/>`;
 const cad = (() => { let s = ''; for (let i = 0; i < 40; i++) { const a = i * Math.PI / 20, o = 23, q = i % 5 ? 20 : 17; s += `<path d="M${n(Math.sin(a) * o)} ${n(-Math.cos(a) * o)}L${n(Math.sin(a) * q)} ${n(-Math.cos(a) * q)}" stroke="#30353b" stroke-width="${i % 5 ? .7 : 1.3}"/>`; } return s; })();
 const des = t => {
  const amp = bon ? .003 : .015, w = t * 1.5, dev = amp * Math.sin(w), inc = dev / amp * (bon ? .35 : 1.75), p = Math.floor(t * 1.5 / (2 * Math.PI));
  if (p !== ph) { ph = p; mn = 9; mx = -9; } mn = Math.min(mn, dev); mx = Math.max(mx, dev);
  const R = 13, dx = y => n(X(0) + inc * y / R * 5.2 * .9), fil = [...Array(5)].map((_, i) => { const u = ((i / 5 + w / (2 * Math.PI)) % 1); const y = Math.cos(u * 2 * Math.PI) * 7.5, vis = u < .5; return vis ? `<path class="k-l" d="M${X(-20)} ${n(Y(y))}H${X(-3)}" opacity=".35"/>` : ''; }).join('');
  const jau = Y(11.4), tx = dx(11.4);
  const s = `<rect x="0" y="${Y(-14)}" width="360" height="30" fill="url(#gran)"/>${ve(-19, 5)}${ve(-9, 5)}`
   + T.arbre(r, [[-22, 6], [-21, 7.5], [-1.5, 7.5], [-1.5, 7.2], [0, 7.2]], '') + fil
   + `<path class="k m-plein" d="M${X(6)} ${Y(7.5)}H${X(12)}V${Y(-7.5)}H${X(6)}Z"/><path class="k m-plein" d="M${dx(R)} ${Y(R)}H${n(+dx(R) + 31)}L${n(+dx(-R) + 31)} ${Y(-R)}H${dx(-R)}Z"/>` + T.filet(r, 12, 36, 10, 7.75, 4)
   + `<path d="M${dx(R)} ${Y(R)}L${dx(-R)} ${Y(-R)}" class="${bon ? 'face-ok' : 'face-ko'}"/>` + T.axe(r, -24, 41)
   + `<g><path d="M${n(+tx - 3)} ${jau}H76" stroke="var(--edge)" stroke-width="4"/><circle cx="${n(+tx - 3)}" cy="${jau}" r="3.400" fill="var(--bad)"/><path d="M30 ${jau}H12V${Y(-14)}" stroke="var(--edge)" stroke-width="6" fill="none"/><g transform="translate(52 ${jau})"><circle class="dial" r="26"/>${cad}<path transform="rotate(${n(dev / .02 * 180)})" d="M0 6L-1.400 0L0 -19L1.400 0Z" fill="#cf2a1b"/><circle r="2.600" fill="#16181b"/></g></g>`
   + T.reference(X(-11.5), Y(-7.5), X(-11.5), +Y(-7.5) + 14, 'A') + `<path class="tn" d="M${X(0)} ${Y(13) - 4}V14"/><path class="tn" d="M190 21H${X(0)}" marker-end="url(#ah)"/>` + T.cadre(190, 12, 's-runt', '0,008', ['A']).s;
  $('d-voile').innerHTML = T.svg(360, 222, s, 'Vis posée sur deux vés par sa portée Ø15. Un comparateur touche la face de la collerette pendant qu’elle tourne.');
  const L = (mx - mn) * 1000, plein = amp * 2000;
  $('t-voile').innerHTML = `Lecture&nbsp;: <b>${f2(dev * 1000, 0).replace(/^(?=[1-9])/, '+')} µm</b>. Écart sur le tour&nbsp;: <b>${f2(C.RM ? plein : L, 0)} µm</b>. ${bon ? 'La vis bonne reste à 6 µm, sous la limite de 8.' : 'La mauvaise monte à 30 µm, presque quatre fois la limite.'}`;
 };
 let t0 = 0; C.choix('b-voile', k => { bon = +k; ph = -1; des(t0 || 1); });
 C.anime($('d-voile'), t => { t0 = t; des(t); }, 1);
}

/* ---------- le profil tourné ---------- */
{
 let f = .2, r = .8, dec = 0;
 const prof = (x, f, r) => { const u = ((x % f) + f) % f - f / 2; return r - Math.sqrt(r * r - u * u); };
 const calc = (f, r) => { const N = 2000, v = [...Array(N)].map((_, i) => prof(i / N * f, f, r)), m = v.reduce((a, b) => a + b) / N; return { Rz: (r - Math.sqrt(r * r - f * f / 4)) * 1000, Ra: v.reduce((a, b) => a + Math.abs(b - m), 0) / N * 1000, m: m * 1000 }; };
 const des = () => {
  const q = calc(f, r), larg = 1.2, kx = 336 / larg, ky = Math.min(9, 60 / q.Rz), y0 = 176, x = v => n(12 + v * kx), y = v => n(y0 - v * ky), N = 480;
  const no = Math.floor(.66 / f + .5) * f, cx = no + dec * f; /* l'outil descend dans le sillon no */
  const pt = [...Array(N + 1)].map((_, i) => { const X = i / N * larg; return `${x(X)} ${y(prof(X + f / 2, f, r) * 1000)}`; });
  const loin = 1000, bec = [...Array(41)].map((_, i) => { const u = (i / 40 - .5) * Math.min(1.9 * r, .62); return `${x(cx + u)} ${y((r - Math.sqrt(r * r - u * u)) * loin)}`; }).filter(p => +p.split(' ')[1] > 20);
  const [a, b] = [bec[0].split(' '), bec[bec.length - 1].split(' ')], yM = y(q.m), yz = y(q.Rz);
  const s = `<path d="M${pt.join('L')}L348 226L12 226Z" class="k m-acier"/>`
   + `<path d="M${bec.join('L')}L${n(+b[0] + 6)} 18H${n(+a[0] - 6)}Z" fill="light-dark(#d8b24a,#b58f2e)" stroke="var(--draw)" stroke-width="1.1"/>` + T.txt((+a[0] + +b[0]) / 2, 34, 'outil', 'ft', 'text-anchor="middle" style="fill:#16181b"')
   + `<path d="M12 ${yM}H348" stroke="var(--zone)" stroke-width="1.2" stroke-dasharray="7 4"/>` + T.txt(14, 240, 'ligne moyenne', 'ft zo') + `<path class="tn zo" d="M50 230V${+yM + 1}"/>`
   + `<path class="tn fo" d="M12 ${yz}H52M12 ${y0}H52"/><path class="tn fo" d="M30 ${n(+yz - 16)}V${yz}" marker-end="url(#ah)"/><path class="tn fo" d="M30 ${y0 + 16}V${y0}" marker-end="url(#ah)"/>` + T.txt(12, n(+yz - 20), `Rz ${f2(q.Rz, q.Rz < 1 ? 2 : 1)} µm`, 'lab fo')
   + (() => { const a1 = x(no - f), a2 = x(no); return `<path class="tn" d="M${a1} ${y0 + 3}V214M${a2} ${y0 + 3}V214M${a1} 210H${a2}" marker-end="none"/><path class="tn" d="M${a1} 210H${a2}" marker-start="url(#ah)" marker-end="url(#ah)"/>` + T.txt((+a1 + +a2) / 2, 206, 'f', 'lab', 'text-anchor="middle"'); })()
   + T.txt(348, 240, `hauteurs × ${Math.round(ky * 1000 / kx)}`, 'ft', 'text-anchor="end" style="fill:var(--mute)"');
  C.met('d-profil', T.svg(360, 246, s, `Profil tourné avec une avance de ${f2(f)} mm et un bec de ${f2(r, 1)} mm : Rz ${f2(q.Rz, 1)} µm, Ra ${f2(q.Ra)} µm.`));
  $('o-f').textContent = f2(f) + ' mm/tr';
  C.met('t-profil', `<p class="calc">Rz ≈ f² ÷ (8 × r) = ${f2(f)}² ÷ (8 × ${f2(r, 1)}) = <b>${f2(f * f / 8 / r * 1000, 1)} µm</b><br>Ra ≈ un quart de Rz, soit <b>${f2(q.Ra, q.Ra < 1 ? 2 : 1)} µm</b></p>`);
 };
 $('e-f').addEventListener('input', e => { f = +e.target.value; des(); });
 C.choix('b-bec', k => { r = +k; des(); }, '0.8');
}

/* ---------- deux profils jumeaux ---------- */
{
 const f = 36, R = 26, H = R - Math.sqrt(R * R - f * f / 4), P = [...Array(217)].map((_, i) => { const u = (i % f) - f / 2; return R - Math.sqrt(R * R - u * u); }), m = P.reduce((a, b) => a + b) / P.length;
 const fig = (inv, t, s) => { const y = v => n(78 - (inv ? H - v : v) * 3.1), pts = P.map((v, i) => `${i} ${y(v)}`).join('L'), ym = y(m), haut = y(inv ? 0 : H);
  return `<figure><svg viewBox="0 0 250 134" role="img" aria-label="${t}"><path d="M0 ${n(haut - 21)}Q108 ${n(haut - 24)} 216 ${n(haut - 21)}V${haut}H0Z" class="k m-joint"/>${T.txt(108, haut - 6, 'joint', 'ft', 'text-anchor="middle" style="fill:#fff"')}<path d="M${pts}L216 122H0Z" class="k m-acier"/><path d="M0 ${ym}H216" stroke="var(--zone)" stroke-width="1.2" stroke-dasharray="7 4"/><path class="tn fo" d="M226 ${haut}V${ym}M218 ${haut}H231M218 ${ym}H231"/>${T.txt(233, (+haut + +ym) / 2 + 4.5, 'Rp', 'ft fo')}</svg><figcaption><b>${t}</b> ${s}</figcaption></figure>`; };
 C.met('d-jumeaux', fig(0, 'Des crêtes pointues.', 'Le sommet de chaque crête porte tout l’effort et lime le joint. Rp est grand.') + fig(1, 'Des plateaux et des creux.', 'Le joint s’appuie sur de larges plateaux, et les creux gardent la graisse. Rp est petit. C’est ce que donne un rodage.'));
}

/* ---------- le symbole ---------- */
{
 const R = (x, y, s, o) => T.rugo(x, y, s, o);
 const s = R(112, 164, '', { h: 46, L: 146, w: 2.6 }) + `<text x="177" y="93" style="font:600 25px 'Barlow Semi Condensed',Barlow,sans-serif;fill:var(--ink)">Ra 0,8</text><text x="177" y="121" style="font:600 25px 'Barlow Semi Condensed',Barlow,sans-serif;fill:var(--ink)">Rz 6,3</text><text x="177" y="55" style="font:500 19px 'Barlow Semi Condensed',Barlow,sans-serif;fill:var(--ink)">rectifié</text>`
  + `<path class="dw" d="M20 165H340"/><path d="M20 165H340V177H20Z" class="m-acier"/>`
  + T.txt(14, 62, 'barre', 'lab zo') + `<path class="tn zo" d="M48 64L92 91"/>` + T.txt(14, 134, 'enlèvement', 'lab zo') + T.txt(14, 150, 'de matière', 'lab zo') + `<path class="tn zo" d="M60 122L86 117"/>`
  + T.txt(272, 57, 'procédé', 'lab zo') + `<path class="tn zo" d="M268 52H240"/>` + T.txt(272, 90, 'paramètre', 'lab zo') + T.txt(272, 106, 'et limite, µm', 'lab zo') + `<path class="tn zo" d="M268 86H250"/>`;
 C.met('d-symb', T.svg(360, 186, s, 'Symbole d’état de surface ISO 21920 : barre au-dessus du V fermé, paramètre Ra 0,8 et Rz 6,3 sous la ligne, procédé au-dessus.'));
 const tr = (t, ti, tx) => `<figure><svg viewBox="0 0 160 84" role="img" aria-label="${ti}">${T.rugo(58, 70, 'Ra 3,2', { h: 24, type: t, w: 1.7, f: 17, L: 50 })}<path class="dw" d="M20 70.500H140"/></svg><figcaption><b>${ti}</b>${tx}</figcaption></figure>`;
 C.met('d-trois', tr('tout', 'Tout procédé', 'L’atelier fait comme il veut, avec ou sans copeaux, pourvu que Ra soit tenu.') + tr('enl', 'Enlèvement de matière', 'Il faut usiner&nbsp;: tournage, fraisage, rectification. C’est le cas des portées de la vis.') + tr('sans', 'Pas d’enlèvement', 'La surface reste brute de fonderie, d’étirage ou de laminage. Interdit d’y passer l’outil.'));
 /* où le poser : une pièce épaulée */
 const p = `<path class="k m-plein" d="M70 88H180V60H292V172H180V144H70Z"/><path class="k-l" d="M180 88V144"/><path class="cl" d="M58 116H306"/>`
  + T.rugo(92, 88, 'Ra 0,8', { h: 11 }) + `<path class="tn" d="M180 58V44"/>` + T.rugo(180, 53, 'Ra 0,8', { h: 11, rot: -90 }) + `<path class="tn" d="M214 172L232 208H304" marker-start="url(#ah)"/>` + T.rugo(246, 208, 'Ra 3,2', { h: 11 })
  + T.bulle(70, 74, 1, null, null, { r: 9 }) + T.bulle(142, 14, 2, null, null, { r: 9 }) + T.bulle(214, 206, 3, null, null, { r: 9 })
  + `<g class="ko-g"><g transform="translate(104 144) rotate(180)">${T.rugo(0, 0, 'Ra 0,8', { h: 11 })}</g><path d="M62 150L112 184M112 150L62 184" stroke="var(--bad)" stroke-width="2.4" stroke-linecap="round"/></g>` + T.txt(118, 184, 'jamais', 'lab ba');
 C.met('d-poser', T.svg(360, 222, `<g transform="translate(0 4)">${p}</g>`, 'Arbre épaulé. Le symbole est posé sur le contour, sur une ligne d’attache lue depuis la droite, ou au bout d’une ligne de repère. Il n’est jamais dessiné la tête en bas.'));
 const petit = (id, x) => { $(id).innerHTML = `<svg viewBox="0 0 92 40" width="112" height="49" aria-hidden="true">${x}</svg>`; };
 petit('v-1302', T.rugo(16, 36, 'Ra 0,8', { h: 14, vieux: 1 })); petit('v-n6', T.rugo(16, 36, '', { h: 14, vieux: 1, L: 0 }).replace(/H[\d.]+M/, 'M') + T.txt(4, 17, 'N6', 'ft')); petit('v-tri', [10, 26, 42].map(x => `<path class="tn" style="stroke-width:1.4" d="M${x} 34l-8-14h16Z"/>`).join(''));
}

/* ---------- rugosité par procédé, échelle logarithmique ---------- */
{
 const P = [['Perçage', 6.3, 12.5], ['Tournage, demi-finition', 3.2, 6.3], ['Tournage, finition', 1.6, 3.2], ['Alésoir', .8, 3.2], ['Tournage fin', .2, .8], ['Rectification', .2, .8], ['Rodage', .1, .4]], G = [12.5, 6.3, 3.2, 1.6, .8, .4, .2, .1];
 const x = v => n(140 + Math.log2(12.8 / v) * 28.500), y = i => 44 + i * 25; let s = '';
 G.forEach(g => { s += `<path d="M${x(g)} 32V${y(P.length) - 4}" stroke="var(--rule)" stroke-width=".9"/>` + T.txt(x(g), 24, String(g).replace('.', ','), 'ft', 'text-anchor="middle"'); });
 s += P.map(([t, a, b], i) => T.txt(126, y(i) + 12, t, 'ft', 'text-anchor="end"') + `<rect class="barp" x="${n(x(b) - 5)}" y="${y(i)}" width="${n(x(a) - x(b) + 10)}" height="16" rx="4"/>`).join('') + T.txt(126, 24, 'Ra en µm', 'lab lab2', 'text-anchor="end"');
 C.met('d-raproc', T.svg(360, y(P.length) + 4, s, 'Rugosité Ra par procédé : perçage 6,3 à 12,5, tournage de demi-finition 3,2 à 6,3, finition 1,6 à 3,2, alésoir 0,8 à 3,2, tournage fin et rectification 0,2 à 0,8, rodage 0,1 à 0,4.'));
}

/* ---------- les crêtes s'écrasent ---------- */
{
 const al = i => 5 * Math.sin(i * .31) + 3 * Math.sin(i * .83 + 1) + 2.2 * Math.sin(i * 1.7), ar = i => 5 * Math.sin(i * .37 + 2) + 2.6 * Math.sin(i * .9) + 2.4 * Math.sin(i * 1.55 + 1), N = 118;
 let u = 0, but = 0, id = 0;
 const des = () => {
  const y1 = 70 + u * 26, cu = 9.5 - u * 8.2, h = v => Math.max(-cu, Math.min(cu, v)), X = i => n(14 + i * 332 / N);
  const A = [...Array(N + 1)].map((_, i) => `${X(i)} ${n(y1 + (h(al(i)) - (u > .02 ? 0 : 0)))}`), B = [...Array(N + 1)].map((_, i) => `${X(i)} ${n(116 - u * 10 + h(ar(i)) + 6 - u * 6)}`);
  const s = `<path class="k m-alu" d="M14 22H346L${A.slice().reverse().join('L')}Z"/><path class="k m-bronze" d="M${B.join('L')}L346 178H14Z"/>` + T.txt(24, 44, 'nez en aluminium', 'lab') + T.txt(24, 166, 'bague en bronze', 'lab')
   + (u < .5 ? T.txt(336, 44, 'Rz 6,3', 'lab fo', 'text-anchor="end"') + T.txt(336, 166, 'Rz 6,3', 'lab fo', 'text-anchor="end"') : T.txt(336, 44, '5 µm perdus', 'lab fo', 'text-anchor="end"'));
  C.met('d-ecrase', T.svg(360, 190, s, u < .5 ? 'Avant l’emmanchement : deux surfaces avec leurs crêtes.' : 'Après l’emmanchement : les crêtes sont aplaties, les surfaces se touchent.'));
 };
 const va = () => { cancelAnimationFrame(id); const p = () => { u += (but - u) * (C.RM ? 1 : .14); if (Math.abs(but - u) < .004) u = but; des(); if (u !== but) id = requestAnimationFrame(p); }; p(); };
 C.choix('b-ecrase', k => { but = +k; va(); });
}
}
