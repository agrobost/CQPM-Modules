/* fonction.js : le vérin et ses trois zones, puis le trajet de l'effort dans le palier de la vis. */
{
const T = TRAIT, C = COTE, V = VERIN;

/* ---------- les trois zones ---------- */
const Z = {
 1: { n: 'Le palier de la vis', c: [-13, 31, 27], r: 'La vis tourne, mais elle ne doit pas reculer quand le vent pousse le vantail&nbsp;: 3&nbsp;300&nbsp;N dans l’axe.', g: 'La vis flotte dans sa longueur. Au bout du vantail de 2 m, ce jeu est multiplié par 10&nbsp;: le portail fermé bat au vent.', p: 'Les pièces ne se montent pas, ou les billes sont coincées et s’usent vite.', l: 'la <a href="#chaines-palier">chaîne de cotes du palier</a>, le <a href="#ajustements-roulement">montage du roulement</a> et la <a href="#ex-vis">géométrie de la vis</a>.' },
 2: { n: 'Le guidage de la tige', c: [109, 25, 29], r: 'La tige coulisse dans une bague en bronze, dehors, en hiver comme en plein soleil.', g: 'La tige se met de travers, le racleur ne touche plus partout et la poussière entre.', p: 'Par grand froid, la bague se referme sur la tige. Le vérin force, puis se bloque.', l: 'les <a href="#ajustements-guidage">deux ajustements du guidage</a> et <a href="#etats-choisir">l’état de surface de la tige</a>.' },
 3: { n: 'La chape et son axe', c: [184, 19, 21], r: 'La chape pivote autour de l’axe pendant que le vantail s’ouvre.', g: 'Elle claque à chaque départ, et l’axe finit par se marquer.', p: 'Avec l’épaisseur de la galvanisation, la patte du vantail n’entre plus dans la chape.', l: 'la <a href="#chaines-methode">méthode des chaînes de cotes</a>, sur cette liaison simple.' }
};
const r = T.repere(1.5, 230, 66);
const an = k => { const [x, a, b] = Z[k].c; return `<g class="zn" data-z="${k}" tabindex="0" role="button" aria-label="Zone ${k} : ${Z[k].n}"><ellipse cx="${r.X(x)}" cy="${r.Y(0)}" rx="${a * 1.5}" ry="${b * 1.5 + 8}"/><circle class="bu" cx="${r.X(x)}" cy="${r.Y(0) - b * 1.5 - 14}" r="11"/><text class="bt" x="${r.X(x)}" y="${r.Y(0) - b * 1.5 - 9.500}" text-anchor="middle">${k}</text></g>`; };
C.met('d-verin', `<svg class="sc large" viewBox="8 -12 536 134" role="img" aria-label="Vérin du moteur de portail en coupe. De gauche à droite : attache du pilier, moteur et réducteur, palier de la vis, vis et écrou en bronze, bague de guidage, tige et chape."><g id="ver-ent">${V.entier(r)}</g>${[1, 2, 3].map(an).join('')}</svg><svg class="sc loupe" id="d-loupe" viewBox="0 0 172 92" aria-hidden="true"><use href="#ver-ent"/></svg>`);
const zone = C.choix('b-zones', k => {
 document.querySelectorAll('#d-verin .zn').forEach(g => g.classList.toggle('on', g.dataset.z === k));
 const z = Z[k], lw = k === '1' ? 172 : 150, dx = k === '3' ? 26 : 0;
 C.$('d-loupe').setAttribute('viewBox', `${T.n(r.X(z.c[0]) - lw / 2 - dx)} ${T.n(66 - lw * .27)} ${lw} ${T.n(lw * .54)}`);
 C.met('t-zones', `<p class="cp"><b>${z.n}.</b> ${z.r}</p><div class="two serre"><div><h4>Si la cote est trop large</h4><p>${z.g}</p></div><div><h4>Si elle est trop serrée</h4><p>${z.p}</p></div></div><p class="note">On règle ça ici&nbsp;: ${z.l}</p>`);
});
document.querySelectorAll('#d-verin .zn').forEach(g => { g.addEventListener('click', () => zone(g.dataset.z)); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); zone(g.dataset.z); } }); });

/* ---------- le trajet de l'effort ---------- */
const q = T.repere(4.1, 218, 138), X = q.X, Y = q.Y;
const bord = (x1, y1, x2, y2) => [1, -1].map(s => `<path class="sf" d="M${X(x1)} ${Y(s * y1)}L${X(x2)} ${Y(s * y2)}"/>`).join('');
const pas = d => `<path class="flux" d="${d}"/>`;
const J = {
 vent: { s: bord(0, 8, 0, 12.8) + bord(-9, 8.6, -9, 13.6), b: [[1, 7, 34, 0, 11.5], [2, -4, 34, -4.5, 12.6], [3, -15, 34, -9, 12.6]], e: T.effort(X(38) + 8, Y(0), -34),
  f: [1, -1].map(s => pas(`M${X(26)} ${Y(s * 3)}H${X(3)}L${X(0)} ${Y(s * 10.7)}H${X(-11)}Q${X(-13.5)} ${Y(s * 11)} ${X(-13.5)} ${Y(s * 21)}H${X(-39)}`)).join(''),
  t: ['La collerette de la vis appuie sur la rondelle tournante de la butée.', 'Les billes passent l’effort à l’autre rondelle, qui ne tourne pas.', 'Cette rondelle s’appuie sur l’âme du carter, qui renvoie l’effort au pilier.'], c: 'Le vent pousse la vis vers le moteur, avec 3&nbsp;300&nbsp;N. Le roulement ne porte rien.' },
 tire: { s: bord(-26.1, 6.9, -26.1, 7.6) + bord(-25, 7.6, -25, 9.6) + bord(-14, 14.6, -14, 17.4), b: [[1, -34, 34, -25.6, 8.6], [2, -19.5, 34, -19.5, 12.6], [3, -9, 34, -14, 16]], e: T.effort(X(29) + 6, Y(0), 34),
  f: [1, -1].map(s => pas(`M${X(24)} ${Y(s * 3)}H${X(-27.5)}Q${X(-28.5)} ${Y(s * 8.6)} ${X(-25)} ${Y(s * 8.8)}H${X(-22)}L${X(-17)} ${Y(s * 16)}H${X(-12)}L${X(-11)} ${Y(s * 21)}H${X(-39)}`)).join(''),
  t: ['Le flanc gauche de la gorge entraîne le circlip, qui appuie sur la bague intérieure.', 'Les billes passent l’effort à la bague extérieure.', 'La bague extérieure s’appuie sur l’autre face de l’âme.'], c: 'Le vérin tire le vantail avec 1&nbsp;500&nbsp;N. Cette fois c’est la butée qui ne porte rien.' },
 centre: { s: bord(-25, 7.5, -14, 7.5) + bord(-25, 17.5, -14, 17.5) + bord(-48, 6, -31, 6), b: [[1, -14, 34, -16, 7.5], [2, -28, 34, -22, 17.5], [3, -42, 34, -40, 6]], e: '', f: '',
  t: ['La portée Ø15 centre la bague intérieure, qui tourne avec la vis.', 'L’alésage Ø35 centre la bague extérieure, qui ne tourne pas.', 'Le bout Ø12 centre l’accouplement du réducteur.'], c: 'Pour tourner rond, la vis est centrée par le roulement seul. La butée ne centre rien.' }
};
C.choix('b-flux', k => {
 const j = J[k];
 C.met('d-flux', T.svg(376, 252, V.palier(q, { fin: 28 }) + j.f + j.s + j.e + j.b.map(([n, x, y, xp, yp]) => T.bulle(X(x), 14, n, X(xp), Y(yp), { cl: 'fo' })).join(''), 'Palier de la vis en coupe, avec les surfaces par lesquelles passe l’effort : ' + j.t.join(' ').replace(/"/g, '')));
 C.met('t-flux', `<p class="cp"><b>${j.c}</b></p><ol class="num">${j.t.map(x => `<li>${x}</li>`).join('')}</ol>`);
});

/* ---------- les six petites images du plan ---------- */
{
 const r = T.repere(1.9, 46, 28), sv = s => `<svg viewBox="0 0 92 56" aria-hidden="true">${s}</svg>`;
 const IC = {
  aj: T.rev(r, [[-9, 6.4], [9, 6.4], [9, 12], [-9, 12]], 'm-alu') + `<path class="k m-plein" d="${T.chem(r, [[-17, 5.5], [17, 5.5], [17, -5.5], [-17, -5.5]])}"/>`,
  ch: [[14, 26, 'm-acier'], [40, 20, 'm-bronze'], [60, 14, 'm-acier2']].map(([x, w, m]) => `<rect class="k ${m}" x="${x}" y="8" width="${w}" height="20"/>`).join('') + `<path class="k" d="M10 4V32M80 4V32" stroke-width="2"/>` + T.vect(80, 74, 40, '', { cl: 'vj' }).replace(/<path class="vj" [^>]*>/, '') + T.vect(10, 80, 48, '') + T.vect(40, 14, 38, '') + T.vect(60, 40, 38, '') + T.vect(74, 60, 38, ''),
  ge: T.cadre(9, 10, 's-runt', '0,008', ['A']).s + `<path class="tn" d="M30 28V42" marker-end="url(#ah)"/><path class="dw" d="M14 43H78"/>`,
  ra: `<path class="dw" d="M8 47q4-7 8 0t8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0"/>` + T.rugo(30, 42, 'Ra 0,8', { h: 12 }),
  tg: `<rect class="dw" x="10" y="10" width="72" height="36"/><path class="tn" d="M10 22H82M10 34H82M44 10V46"/>` + T.txt(14, 19.500, 'ISO 2768', 'ft', 'style="font-size:8px"') + T.txt(48, 19.500, 'm', 'ft', 'style="font-size:8px"') + T.txt(14, 31.500, 'ISO 22081', 'ft', 'style="font-size:8px"') + T.txt(14, 43.500, 'C45', 'ft', 'style="font-size:8px"'),
  de: `<path class="k m-plein" d="M8 20H26V16H52V8H60V16H84V40H60V48H52V40H26V36H8Z"/><path class="k-l" d="M26 16V40M52 16V40M60 16V40"/><path class="cl" d="M3 28H89"/>` + `<path class="tn" d="M26 52H52" marker-start="url(#ah)" marker-end="url(#ah)"/>`
 };
 document.querySelectorAll('[data-ic]').forEach(i => { i.innerHTML = sv(IC[i.dataset.ic]); });
}
}
