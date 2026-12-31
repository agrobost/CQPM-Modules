/* cours.js — les 12 chapitres. Une étape = une idée, un schéma réglé (s), une formule calculée en direct (f), ses réglages (reg). */
{
const C = window.CALC, D = Math.PI / 180;
/* notation colorée, la même dans le texte, les formules et les schémas */
const P = '\\cP{P}', R = '\\cR{R}', T = '\\cT{T}', Ff = '\\cF{F_f}', S = '\\cS{S}', ph = '\\cS{\\varphi}', Fr = '\\cX{F_r}', mu = '\\mu', al = '\\alpha', N_ = '\\cR{N}', Q = '\\cP{Q}', X = '\\times ';
const n = window.nt = (x, d = 1) => fr(x, d).replace(',', '{,}').replace(/[\u202f\u00a0\s]/g, '\\,').replace('\u2212', '-');
/* nombre sans zéros inutiles */
const nz = x => x.toLocaleString('fr-FR', { maximumFractionDigits: 4 }).replace(',', '{,}');
const u = s => '\\,\\text{' + s + '}', res = s => '\\res{' + s + '}';
const deg = (x, d = 0) => n(x, d) + '^{\\circ}';
/* petit affichage adaptatif : N ou kN */
const eff = x => (x >= 1e4 ? n(x / 1000, 1) + u('kN') : n(x, x < 100 ? 1 : 0) + u('N'));

/* ---------- réglages disponibles, par schéma ---------- */
window.REGLAGES = {
  bloc: { F: { n: 'Traction $F$', min: 0, max: 300, pas: 10, u: 'N' }, mub: { n: 'Coefficient $\\mu$', min: .1, max: 1, pas: .05, d: 2, lit: p => p.ms, met: v => ({ ms: v, md: v }) } },
  bascule: { h: { n: 'Hauteur $h$', min: 200, max: 1700, pas: 50, u: 'mm' }, b: { n: 'Largeur $b$', min: 400, max: 1000, pas: 50, u: 'mm' }, mu: { n: 'Coefficient $\\mu$', min: .1, max: .8, pas: .05, d: 2 } },
  pente: { a: { n: 'Pente $\\alpha$', min: 0, max: 60, pas: 1, u: '°' }, mu: { n: 'Coefficient $\\mu$', min: 0, max: 1, pas: .01, d: 2 }, m: { n: 'Masse $m$', min: 10, max: 200, pas: 5, u: 'kg' } },
  guide: { x: { n: 'Distance $x$', min: 20, max: 320, pas: 10, u: 'mm' }, L: { n: 'Guide $L$', min: 40, max: 160, pas: 10, u: 'mm' }, mu: { n: 'Coefficient $\\mu$', min: .1, max: .5, pas: .05, d: 2 } },
  coin: { b: { n: 'Angle $\\beta$', min: 2, max: 28, pas: 1, u: '°' }, mu: { n: 'Coefficient $\\mu$', min: .05, max: .4, pas: .01, d: 2 } },
  morse: { b: { n: 'Demi-angle $\\beta$', min: 1, max: 14, pas: .1, u: '°', d: 1 }, mu: { n: 'Coefficient $\\mu$', min: .05, max: .3, pas: .01, d: 2 } },
  vis: { pas: { n: 'Pas', min: 2, max: 30, pas: 1, u: 'mm' }, mu: { n: 'Coefficient $\\mu$', min: .02, max: .3, pas: .01, d: 2 } },
  boulon: { C: { n: 'Couple $C$', min: 20, max: 90, pas: 5, u: 'N·m' }, mu: { n: 'Coefficient $\\mu$', min: .08, max: .25, pas: .01, d: 2 }, Ft: { n: 'Effort $F_t$', min: 0, max: 8000, pas: 250, f: v => fr(v / 1000, 2) + ' kN' }, F0: { n: 'Tension $F_0$', min: 10000, max: 50000, pas: 2000, f: v => fr(v / 1000, 0) + ' kN' }, FtG: { n: 'Effort $F_t$', min: 2000, max: 40000, pas: 1000, f: v => fr(v / 1000, 0) + ' kN', lit: p => p.Ftot, met: v => ({ Ftot: v }) }, nb: { n: 'Boulons', min: 1, max: 8, pas: 1 } },
  frette: { pr: { n: 'Pression $p$', min: 10, max: 120, pas: 5, u: 'N/mm²' }, L: { n: 'Longueur $L$', min: 20, max: 60, pas: 5, u: 'mm' }, Ca: { n: 'Couple demandé $C$', min: 100, max: 1500, pas: 50, u: 'N·m' } },
  palier: { F: { n: 'Charge $F$', min: 200, max: 3000, pas: 100, u: 'N' }, n: { n: 'Vitesse $n$', min: 0, max: 3000, pas: 50, u: 'tr/min' }, d: { n: 'Diamètre $d$', min: 10, max: 50, pas: 1, u: 'mm' }, L: { n: 'Longueur $L$', min: 10, max: 40, pas: 1, u: 'mm' }, mu: { n: 'Coefficient $\\mu$', min: .02, max: .4, pas: .01, d: 2 } },
  disque: { F: { n: 'Effort presseur $F$', min: 1000, max: 10000, pas: 500, f: v => fr(v / 1000, 1) + ' kN' }, mu: { n: 'Coefficient $\\mu$', min: .1, max: .5, pas: .05, d: 2 }, n: { n: 'Surfaces frottantes $n$', min: 1, max: 8, pas: 1 }, R: { n: 'Rayon $R$', min: 110, max: 180, pas: 5, u: 'mm' }, r: { n: 'Rayon $r$', min: 20, max: 105, pas: 5, u: 'mm' }, tr: { n: 'Vitesse $n$', min: 300, max: 3000, pas: 100, u: 'tr/min' } },
  corde: { th: { n: 'Enroulement', min: 90, max: 1440, pas: 90, f: v => fr(v / 360, v % 360 ? (v % 180 ? 2 : 1) : 0) + (v >= 720 ? ' tours' : ' tour') }, mu: { n: 'Coefficient $\\mu$', min: .1, max: .5, pas: .05, d: 2 } },
  courroie: { th: { n: 'Arc $\\theta$', min: 120, max: 220, pas: 5, u: '°' }, mu: { n: 'Coefficient $\\mu$', min: .1, max: .6, pas: .05, d: 2 } },
  gorge: { gorge: { n: 'Angle de gorge $\\beta$', min: 30, max: 80, pas: 1, u: '°' }, mu: { n: 'Coefficient $\\mu$', min: .1, max: .6, pas: .05, d: 2 } },
  rouler: { r: { n: 'Rayon $r$', min: 10, max: 60, pas: 5, u: 'mm' }, mu: { n: 'Coefficient $\\mu$', min: .05, max: .5, pas: .05, d: 2 } },
  roue: { r: { n: 'Rayon $r$', min: 100, max: 500, pas: 10, u: 'mm' }, delta: { n: 'Écart $\\delta$', min: .5, max: 10, pas: .5, u: 'mm', d: 1 }, C: { n: 'Couple $C$', min: 0, max: 1500, pas: 50, u: 'N·m' }, mua: { n: 'Coefficient $\\mu$', min: .1, max: 1, pas: .05, d: 2 } },
  roulement: { F: { n: 'Charge $F$', min: 200, max: 3000, pas: 100, u: 'N' }, d: { n: 'Diamètre $d$', min: 10, max: 50, pas: 1, u: 'mm' } },
  film: { u: { n: 'Vitesse', min: 0, max: 1, pas: .01, f: v => (v < .05 ? 'arrêt' : v < .3 ? 'lente' : v < .7 ? 'moyenne' : 'rapide') } }
};

/* ---------- figures d'appoint, dessinées à la largeur du panneau ---------- */
const pile = L => `<div class="pile">${L.map(([, v, c]) => `<i class="b${c}" style="flex:${v.toFixed(3)}"></i>`).join('')}</div><div class="legp">${L.map(([t, v, c]) => `<span><i class="b${c}"></i><b>${fr(v * 100, 0)} %</b> ${t}</span>`).join('')}</div>`;
const FIG = window.FIGURES = {
  /* frottement en fonction de la traction : montée puis plateau */
  adherence(p, W) {
    const r = C.bloc(p), H = 122, g = 40, d = 12, h = 14, b = 30, xm = 300, ym = Math.max(220, r.max * 1.15), x = v => g + v / xm * (W - g - d), y = v => H - b - v / ym * (H - h - b), F = Math.min(p.F, xm), fx = Math.min(r.max, xm);
    return `<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="Le frottement suit la traction jusqu’à ${fr(r.max, 0)} N, puis retombe à ${fr(r.dyn, 0)} N"><path class="ax" d="M${g} ${h - 4}V${H - b}H${W - d}"/><path class="gr" d="M${x(fx)} ${y(r.max)}V${H - b}"/><path class="cF" d="M${g} ${H - b}L${x(fx)} ${y(r.max)}${fx < xm ? `L${x(Math.min(xm, fx + 12))} ${y(r.dyn)}H${W - d}` : ''}"/><circle class="pF" cx="${x(F)}" cy="${y(r.Ff)}" r="7"/><text x="${g - 6}" y="${y(r.max) + 5}" text-anchor="end">${fr(r.max, 0)}</text>${Math.abs(y(r.dyn) - y(r.max)) > 15 ? `<text x="${g - 6}" y="${y(r.dyn) + 5}" text-anchor="end">${fr(r.dyn, 0)}</text>` : ''}<text x="${(g + x(fx)) / 2}" y="${H - 9}" text-anchor="middle">ça tient</text>${fx < xm - 40 ? `<text x="${(x(fx) + W - d) / 2}" y="${H - 9}" text-anchor="middle">ça glisse</text>` : ''}<text class="t" x="${g + 6}" y="${h + 5}">Frottement (N)</text></svg>`;
  },
  /* répartition du couple de serrage */
  couple(p) { const r = C.boulon(p), L = [['tension utile', r.kt, 'R'], ['filets', r.kf, 'F'], ['sous la tête', r.ks, 'F2']]; return pile(L); },
  rendement(p) { const e = C.vis(p).eta; return pile([['énergie utile', e, 'Fr'], ['perdue en frottement', 1 - e, 'F']]); },
  pv(p) { const r = C.palier(p), m = 1.8, v = Math.min(1, r.pv / (m * 1.6)); return `<div class="jt"><span>p × V = <b>${fr(r.pv, 2)}</b> N/mm²·m/s</span></div><div class="jauge" role="img" aria-label="Produit pV ${fr(r.pv, 2)} pour une limite de ${fr(m, 1)}"><i style="width:${v * 100}%" class="${r.pv > m ? 'ko' : ''}"></i><u style="left:${100 / 1.6}%"></u><span style="left:${100 / 1.6}%">limite ${fr(m, 1)}</span></div>`; },
  efforts(p) { const r = C.rouler(p), m = Math.max(r.gl, r.ro); return `<div class="bars"><div><span>Glisser</span><i class="bF" style="width:${r.gl / m * 100}%"></i><b>${fr(r.gl, 0)} N</b></div><div><span>Rouler</span><i class="bFr" style="width:${Math.max(1, r.ro / m * 100)}%"></i><b>${fr(r.ro, 0)} N</b></div></div>`; },
  /* courbe de Stribeck, allure qualitative */
  stribeck(p, W) {
    const H = 142, g = 14, d = 12, h = 20, b = 26, x = v => g + v * (W - g - d), y = m => H - b - m / .145 * (H - h - b), pt = []; for (let i = 0; i <= 60; i++) pt.push([x(i / 60), y(C.film({ u: i / 60 }).mu)]); const c = C.film(p), z = [[0, .2, 'limite'], [.2, .55, 'mixte'], [.55, 1, 'film complet']];
    return `<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="Courbe de Stribeck : le coefficient chute quand le film d’huile se forme, puis remonte doucement">${z.map(([a, q, t], i) => `<rect class="z${i}" x="${x(a)}" y="${h - 4}" width="${x(q) - x(a)}" height="${H - b - h + 4}"/><text x="${(x(a) + x(q)) / 2}" y="${H - 8}" text-anchor="middle">${t}</text>`).join('')}<path class="ax" d="M${g} ${h - 4}V${H - b}H${W - d}"/><path class="cF" d="M${pt.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L')}"/><circle class="pF" cx="${x(p.u)}" cy="${y(c.mu)}" r="7"/><text class="t" x="${g + 2}" y="12">Coefficient μ selon la vitesse</text></svg>`;
  }
};
const etat = (ko, a, b) => ({ c: ko ? 'ko' : 'ok', t: ko ? b : a });
const demi = 'demi-angle';

/* valeurs usuelles : [contact, μ, source] */
window.VALEURS = [
  ['PTFE sur acier', '0,02 à 0,08', 1], ['Acier sur acier, graissé', '0,05 à 0,10', 2], ['Acier sur bronze', '0,12 à 0,20', 1], ['Acier sur acier, à sec', '0,15 à 0,6', 2], ['Garniture de frein sur acier', '0,25 à 0,40', 1], ['Bois sur bois', '0,3 à 0,5', 2], ['Pneu sur route sèche', '0,6 à 1', 2], ['Roulement à billes', '0,0015', 3]
];

window.CHAPITRES = [
/* ==================== 1 ==================== */
{ id: 'adherence', t: 'Adhérence et glissement', c: 'Adhérence', sch: 'bloc', et: [
  { t: 'D’où vient le frottement ?', h: `<p>Même usinées, deux surfaces ne se touchent que par quelques sommets. Ces points s’accrochent : c’est ce qui retient le bloc quand tu veux le faire glisser.</p><p>Tire fort et regarde la loupe.</p>`, reg: ['F'],
    s: { on: { loupe: 1, dyn: 1, Ft: 1 }, p: { F: 0, m: 40, ms: .5, md: .3, sur: 0, chant: 0 }, cam: { cx: .1, w: 5.2, h: 3.5, cy: .45 } } },
  { t: 'Ça tient, puis ça lâche', h: `<p>Tant que le bloc ne bouge pas, le frottement $${Ff}$ compense exactement ta force. C’est l’<b>adhérence</b>. Au-delà d’une limite, il <b>glisse</b>.</p>`, reg: ['F'], fig: 'adherence',
    e: p => etat(C.bloc(p).gl, 'Adhérence', 'Glissement'),
    s: { on: { P: 1, R: 1, F: 1, Ft: 1, dyn: 1 }, p: { F: 120, m: 40, ms: .5, md: .3, sur: 0, chant: 0 }, cam: { az: .3, el: .14, cx: .35, cy: .08, w: 5.2, h: 4.4 } } },
  { t: 'Les lois de Coulomb', h: `<ol class="lois"><li>Le frottement est <b>proportionnel à l’appui</b> $${R}$.</li><li>Il ne dépend <b>pas de l’aire</b> de contact.</li><li>Il change très peu avec la vitesse.</li></ol>`,
    bas: [{ n: 'Doubler la charge', k: 'sur', v: [0, 1] }, { n: 'Poser sur chant', k: 'chant', v: [0, 1] }], f: p => { const r = C.bloc(p); return [[`${Ff}_{\\,max}=${mu}_s${X}${R}`, `${n(p.ms, 1)}${X}${n(r.R, 0)}=${res(n(r.max, 0) + u('N'))}`]]; },
    s: { on: { P: 1, R: 1, F: 1, Ft: 1, dyn: 1 }, p: { F: 200, m: 40, ms: .5, md: .3, sur: 0, chant: 0 }, lie: p => ({ F: C.bloc(p).max }), cam: { az: .42, el: .2, cx: .35, cy: .2, w: 5.4, h: 4.7 } } },
  { t: 'Le coefficient μ', h: `<p>$${mu}$ (« mu ») est le rapport $${Ff}/${R}$, sans unité. Il dépend du <b>couple de matériaux</b> et du graissage. $${mu}_s$ sert en adhérence, $${mu}_d$ en glissement.</p>`,
    choix: [['Bois / bois', { ms: .5, md: .3 }], ['Acier / acier sec', { ms: .6, md: .4 }], ['Acier graissé', { ms: .1, md: .05 }], ['Pneu / route', { ms: 1, md: .7 }]], src: 2, plus: ['Et si l’énoncé donne un seul μ ?', '<p>Alors on considère que $\\mu_s=\\mu_d=\\mu$. C’est le cas le plus courant en exercice, et dans toute la suite du module.</p>'],
    f: p => { const r = C.bloc(p); return [[`${mu}_s=${n(p.ms, 2)}\\qquad ${mu}_d=${n(p.md, 2)}`, `\\text{limite : }${n(p.ms, 2)}${X}400=${res(n(r.max, 0) + u('N'))}`]]; },
    s: { on: { P: 1, R: 1, F: 1, Ft: 1, dyn: 1 }, p: { F: 200, m: 40, ms: .5, md: .3, sur: 0, chant: 0 }, lie: p => ({ F: C.bloc(p).max }), cam: { az: .3, el: .14, cx: .45, cy: .08, w: 5.6, h: 4.4 } } },
  { t: 'Glisser ou basculer ?', sch: 'bascule', h: `<p>Pousse une armoire en bas : elle glisse. Trop haut, elle <b>bascule</b> sur son arête avant d’avoir glissé. Son poids n’y change rien.</p>`, reg: ['h', 'b', 'mu'],
    e: p => { const r = C.bascule(p); return r.etat === 'limite' ? { c: 'lim', t: 'À la limite' } : etat(r.etat === 'bascule', 'Elle glisse', 'Elle bascule'); }, f: p => [[`\\text{bascule si }h>\\dfrac{b}{2\\,${mu}}`, `\\dfrac{${n(p.b, 0)}}{2${X}${n(p.mu, 2)}}=${res(n(C.bascule(p).lim, 0) + u('mm'))}`, 1]],
    plus: ['D’où vient cette limite ?', `<p>Au moment de basculer, l’armoire ne touche plus que par son arête : $F${X}h=${P}${X}\\dfrac b2$. Elle glisse dès que $F=${mu}${X}${P}$. On remplace $F$ dans la première égalité.</p>`],
    s: { on: { F: 1, P: [1, .3], R: [1, .5], Ff: [1, .7], zones: 1, cotes: 1, piv: 1, anim: [1, .9] }, p: { h: 1500, b: 600, mu: .4, m: 80 } } }
] },
/* ==================== 2 ==================== */
{ id: 'cone', t: 'Le cône de frottement', c: 'Cône', sch: 'bloc', et: [
  { t: 'Additionne l’appui et le frottement', h: `<p>Le sol pousse le bloc avec $${R}$ et le retient avec $${Ff}$. Leur somme $${S}$ se penche de plus en plus quand tu tires.</p>`, reg: ['F'],
    f: p => { const r = C.bloc(p); return [[`\\tan\\theta=\\dfrac{${Ff}}{${R}}`, `\\dfrac{${n(r.Ff, 0)}}{${n(r.R, 0)}}\\ \\Rightarrow\\ \\theta=${res(deg(r.incd, 1))}`]]; },
    s: { on: { R: 1, F: [1, .1], FR: [1, .9], S: [1, 1.4], inc: [1, 1.8], dyn: 1, Ft: 1 }, p: { F: 120, m: 40, ms: .5, md: .5, sur: 0, chant: 0 }, cam: { az: 0, el: .1, cx: .3, cy: .55, w: 4.8, h: 3.6 } } },
  { t: 'L’angle limite φ', h: `<p>Juste avant de glisser, $${Ff}$ vaut $${mu}\\,${R}$. $${S}$ atteint alors son inclinaison maximale : c’est l’<b>angle de frottement</b> $${ph}$.</p>`, reg: ['mub'],
    f: p => [[`\\tan ${ph}=\\dfrac{${Ff}}{${R}}=${mu}`, `${ph}=\\tan^{-1}(${n(p.ms, 2)})=${res(deg(C.bloc(p).phid, 1))}`]],
    s: { on: { R: 1, F: 1, FR: 1, S: 1, phi: 1, dyn: 1, Ft: 1 }, p: { F: 200, ms: .5, md: .5, m: 40, sur: 0, chant: 0 }, lie: p => ({ F: C.bloc(p).max }), cam: { az: 0, el: .1, cx: .2, cy: .6, w: 4.8, h: 3.7 } } },
  { t: 'Dans toutes les directions, un cône', h: `<p>Tire dans n’importe quel sens : à la limite, $${S}$ garde la même inclinaison et dessine un <b>cône</b>. $${ph}$ est son ${demi} au sommet. On l’appelle aussi cône d’adhérence.</p>`, reg: ['mub'], act: ['Revoir le tour', 'balai'],
    f: p => [[`${ph}=\\tan^{-1}${mu}`, `\\tan^{-1}(${n(p.ms, 2)})=${res(deg(C.bloc(p).phid, 1))}`]],
    s: { on: { R: 1, F: 1, FR: 1, S: 1, cone: 1 }, p: { F: 200, ms: .5, md: .5, m: 40, sur: 0, chant: 0 }, lie: p => ({ F: C.bloc(p).max }), fait: 'balai', cam: { az: .5, el: .42, cx: 0, cy: .72, w: 4, h: 3.5 } } },
  { t: 'La règle du cône', h: `<ul class="regle"><li>$${S}$ <b>dans</b> le cône : ça tient.</li><li>$${S}$ <b>sur le bord</b> : ça glisse.</li><li>$${S}$ ne <b>sort jamais</b> du cône.</li></ul>`, reg: ['F', 'mub'],
    e: p => { const r = C.bloc(p); return r.etat === 'limite' ? { c: 'lim', t: 'Sur le bord : limite' } : etat(r.gl, 'Dans le cône : ça tient', 'Sur le bord : ça glisse'); }, f: p => { const r = C.bloc(p); return [[`\\theta\\ \\text{comparé à}\\ ${ph}`, `${deg(r.incd, 1)}\\ ${r.gl || r.etat === 'limite' ? '=' : '<'}\\ ${res(deg(r.phid, 1))}`]]; },
    s: { on: { R: 1, F: 1, FR: 1, S: 1, cone: 1, Ft: 1, dyn: 1 }, p: { F: 120, ms: .5, md: .5, m: 40, sur: 0, chant: 0 }, cam: { az: .3, el: .24, cx: .25, cy: .6, w: 4.7, h: 3.7 } } },
  { t: 'La méthode en 4 temps', h: `<ol class="lois"><li>Isole la pièce et liste les forces.</li><li>Suppose qu’elle tient et calcule $${S}$ par l’équilibre.</li><li>Compare l’angle de $${S}$ avec $${ph}$.</li><li>S’il est plus petit, elle tient. Sinon elle glisse, et $${Ff}=${mu}\\,${R}$.</li></ol><p>Cette méthode sert dans tous les chapitres suivants.</p>`,
    s: { on: { P: 1, R: 1, F: 1, FR: 1, S: 1, cone: 1, Ft: 1, dyn: 1 }, p: { F: 120, ms: .5, md: .5, m: 40, sur: 0, chant: 0 }, cam: { az: .34, el: .18, cx: .3, cy: .1, w: 5.2, h: 4.7 } } }
] },
/* ==================== 3 ==================== */
{ id: 'pente', t: 'Le plan incliné', c: 'Plan incliné', sch: 'pente', et: [
  { t: 'Le skieur sur le tremplin', h: `<p>Un skieur de 70 kg descend une pente de 35° sur la neige, avec $${mu}=0{,}04$. Quelle force l’entraîne vraiment vers le bas ?</p>`, reg: ['a', 'mu'],
    f: p => [[`${P}=m${X}g`, `${n(p.m, 0)}${X}10=${res(n(p.m * 10, 0) + u('N'))}`]],
    s: { on: { pied: 1, P: [1, .7] }, p: { a: 35, mu: .04, m: 70, g: 10, obj: 'ski', mode: 'libre' }, cam: { az: .58, el: .24, cx: .1, cy: -.2, w: 5, h: 4.7 } } },
  { t: 'On coupe le poids en deux', h: `<p>Une part du poids <b>appuie</b> sur la piste : $${R}$. L’autre <b>tire</b> le long de la pente : $${T}$. Avec $${P}$, elles forment un triangle rectangle d’angle $${al}$.</p>`, reg: ['a'],
    f: p => { const r = C.pente(p); return [[`${R}=${P}${X}\\cos${al}`, `${n(r.P, 0)}${X}\\cos ${deg(p.a)}=${res(n(r.R) + u('N'))}`, 1], [`${T}=${P}${X}\\sin${al}`, `${n(r.P, 0)}${X}\\sin ${deg(p.a)}=${res(n(r.T) + u('N'))}`, 1]]; },
    plus: ['Pourquoi α se retrouve dans le triangle ?', `<p>$${P}$ est perpendiculaire à l’horizontale, $${R}$ est perpendiculaire à la pente. Quand la pente tourne de 35°, l’écart entre $${P}$ et $${R}$ devient aussi 35°.</p>`],
    s: { on: { P: 1, Rc: [1, .3], T: [1, .7], TN: 1, tri: [1, 1], al: [1, 1.2], pied: 1 }, p: { mode: 'libre' }, cam: { az: 0, el: .09, cx: .05, cy: -.72, w: 4.5, h: 4 } } },
  { t: 'La piste freine', h: `<p>La piste repousse le skieur avec $${R}$. Comme il glisse vers le bas, elle le retient vers le haut avec $${Ff}$.</p>`, reg: ['a', 'mu'],
    f: p => { const r = C.pente(p); return r.etat === 'glisse' ? [[`${Ff}=${mu}${X}${R}`, `${n(p.mu, 2)}${X}${n(r.R)}=${res(n(r.F) + u('N'))}`]] : [[`\\text{Ça ne glisse pas : }${Ff}=${T}`, `${Ff}=${res(n(r.F) + u('N'))}\\quad(\\text{maximum }${n(r.max)}${u('N')})`]]; },
    s: { deb: p => (C.pente({ ...p, mode: 'libre' }).etat === 'glisse' ? {} : { a: 35, mu: .04 }), on: { P: 1, R: [1, .2], F: [1, .7] }, p: { mode: 'libre' }, cam: { az: .1, el: .1, cx: 0, cy: -.12, w: 4.6, h: 4.9 } } },
  { t: 'Ça glisse ou ça tient ?', h: `<p>Pour retenir le skieur, $${S}$ devrait être <b>verticale</b>, juste en face du poids. C’est possible seulement si la verticale passe dans le cône.</p>`, reg: ['a', 'mu'], note: 'Essaie avec μ = 0,80 : le skieur ne bouge plus.', plus: ['Mesurer μ sans appareil', `<p>Pose l’objet sur une planche et incline-la doucement. Au moment où il part, $${al}=${ph}$, donc $${mu}=\\tan ${al}$.</p>`],
    e: p => { const r = C.pente(p); return r.etat === 'limite' ? { c: 'lim', t: 'À la limite' } : etat(r.etat === 'glisse', 'Ça tient', 'Ça glisse'); }, f: p => { const r = C.pente(p); return [[`${al}\\ \\text{comparé à}\\ ${ph}=\\tan^{-1}${mu}`, `${deg(p.a)}\\ ${r.etat === 'limite' ? '\\approx' : r.etat === 'glisse' ? '>' : p.a === 0 && p.mu === 0 ? '=' : '<'}\\ ${res(deg(r.phid, r.phid < 10 ? 2 : 1))}`]]; },
    s: { on: { P: 1, R: 1, F: 1, FR: 1, S: 1, cone: 1, vert: [1, .5], al2: [1, .7], phi: [1, .9], fant: 1 }, p: { mode: 'libre' }, cam: { az: 0, el: .1, cx: .25, cy: .46, w: 4.2, h: 5.35 } } },
  { t: 'La force qui reste', h: `<p>$${T}$ tire vers le bas, $${Ff}$ retient. La différence $${Fr}$ accélère le skieur.</p>`, reg: ['a', 'mu'], act: ['Lâcher', 'lache'],
    f: p => { const r = C.pente(p); return [[`${Fr}=${T}-${Ff}`, `${n(r.T)}-${n(r.F)}=${res(n(r.Fr) + u('N'))}`, 1], [`a=\\dfrac{${Fr}}{m}`, `\\dfrac{${n(r.Fr)}}{${n(p.m, 0)}}=${res(n(r.acc) + u('m/s²'))}`, 1]]; },
    s: { deb: p => (C.pente({ ...p, mode: 'libre' }).etat === 'glisse' ? {} : { a: 35, mu: .04 }), on: { T: 1, F: 1, FT: [1, .5], Fr: [1, .9] }, p: { mode: 'libre' }, cam: { az: .06, el: .1, cx: .45, cy: .02, w: 4.7, h: 3.5 } } },
  { t: 'Le raccourci α − φ', h: `<p>Frotter revient à <b>enlever $${ph}$ à la pente</b>. Un seul calcul donne la résultante.</p>`, reg: ['a', 'mu'],
    f: p => { const r = C.pente(p); return r.etat === 'glisse' ? [[`${Fr}=${P}${X}\\dfrac{\\sin(${al}-${ph})}{\\cos ${ph}}`, `${n(r.P, 0)}${X}\\dfrac{\\sin ${deg(r.reste, 2)}}{\\cos ${deg(r.phid, 2)}}=${res(n(r.Fr) + u('N'))}`]] : [[`${al}\\le ${ph}`, `\\text{pas de glissement : }${Fr}=${res('0' + u('N'))}`]]; },
    plus: ['D’où vient cette formule ?', `<p>$${Fr}=${P}\\sin${al}-${mu}\\,${P}\\cos${al}$, et $${mu}=\\tan ${ph}=\\dfrac{\\sin ${ph}}{\\cos ${ph}}$.</p><p>En mettant tout sur $\\cos ${ph}$, le haut devient $\\sin${al}\\cos ${ph}-\\cos${al}\\sin ${ph}$, qui vaut $\\sin(${al}-${ph})$.</p><p>Si $${ph}$ est petit, $\\cos ${ph}\\approx 1$ : tu peux l’oublier.</p>`],
    s: { deb: p => (C.pente({ ...p, mode: 'libre' }).etat === 'glisse' ? {} : { a: 35, mu: .04 }), on: { R: 1, S: 1, cone: 1, phi: 1, vert: 1, reste: [1, .5], fant: 1, F: 1, FR: 1 }, p: { mode: 'libre' }, cam: { az: 0, el: .1, cx: .35, cy: 1.0, w: 3.7, h: 3.35 } } },
  { t: 'Et pour remonter ?', h: `<p>Au téléski, le skieur glisse vers le <b>haut</b> : $${Ff}$ se retourne et s’ajoute à $${T}$.</p>`, reg: ['a', 'mu'], act: ['Tirer', 'lache'],
    f: p => { const r = C.pente({ ...p, mode: 'monte' }); return [[`F=${T}+${Ff}`, `${n(r.T)}+${n(r.F)}=${res(n(r.tr) + u('N'))}`, 1], [`\\text{ou }F=${P}${X}\\dfrac{\\sin(${al}+${ph})}{\\cos ${ph}}`, `\\text{on }\\textbf{ajoute}\\ ${ph}\\text{ à la pente}`]]; },
    s: { on: { T: 1, F: 1, tr: [1, .4] }, p: { mode: 'monte' }, cam: { az: .06, el: .1, cx: -.05, cy: .05, w: 4.9, h: 4 } } }
] },
/* ==================== 4 ==================== */
{ id: 'arc-boutement', t: 'L’arc-boutement', c: 'Arc-boutement', sch: 'guide', et: [
  { t: 'Le coulisseau qui coince', h: `<p>Charge une console <b>loin</b> de sa colonne : elle bascule et ne descend plus. Comme un tiroir poussé de travers. C’est l’<b>arc-boutement</b>.</p><p>Éloigne la charge jusqu’au blocage.</p>`, reg: ['x'], e: p => etat(C.guide(p).coince, 'Ça coulisse', 'Coincé'),
    s: { on: { charge: 1, vit: 1, cotes: 1 }, p: { x: 120, L: 80, mu: .2, F: 300 } } },
  { t: 'Deux appuis serrent la colonne', h: `<p>En basculant, le coulisseau s’appuie en $A$ et en $B$. Plus la charge est loin, plus il serre, et plus il frotte.</p>`, reg: ['x', 'L'],
    f: p => { const r = C.guide(p); return [[`${N_}=\\cP{F}${X}\\dfrac{x}{L}`, `${n(p.F, 0)}${X}\\dfrac{${n(p.x, 0)}}{${n(p.L, 0)}}=${res(n(r.N, 0) + u('N'))}`, 1], [`${Ff}\\text{ max}=2${X}${mu}${X}${N_}`, `2${X}${n(p.mu, 2)}${X}${n(r.N, 0)}=${res(n(r.max, 0) + u('N'))}`, 1]]; },
    s: { on: { charge: 1, N: [1, .2], Fr: [1, .6], pts: 1 }, p: { x: 120, L: 80, mu: .2, F: 300 }, cam: { cx: .95, w: 4.5 } } },
  { t: 'La condition de coincement', h: `<p>Ça coince quand le frottement possible dépasse la charge. La charge s’élimine du calcul : <b>forcer plus n’y change rien</b>.</p>`, reg: ['x', 'L', 'mu'], e: p => etat(C.guide(p).coince, 'Ça coulisse', 'Coincé'),
    f: p => { const r = C.guide(p); return [[`\\text{coincé si }x\\ge\\dfrac{L}{2\\,${mu}}`, `\\dfrac{${n(p.L, 0)}}{2${X}${n(p.mu, 2)}}=${res(n(r.lim, 0) + u('mm'))}`, 1]]; }, plus: ['Le calcul', `<p>On écrit $2\\,${mu}\\,${N_}\\ge \\cP{F}$ avec $${N_}=\\cP{F}\\,\\dfrac{x}{L}$. On simplifie par $\\cP{F}$ : il reste $x\\ge\\dfrac{L}{2\\,${mu}}$.</p>`],
    s: { on: { charge: 1, vit: 1, cotes: 1, lim: 1 }, p: { x: 150, L: 80, mu: .2, F: 300 } } },
  { t: 'Vu avec les cônes', h: `<p>Prolonge les cônes de $A$ et de $B$. Leur partie commune est la <b>zone de coincement</b>. Si la ligne d’action de la charge la traverse, ça coince.</p>`, reg: ['x', 'mu'], e: p => etat(C.guide(p).coince, 'Hors de la zone : ça coulisse', 'Dans la zone : coincé'),
    s: { on: { charge: 1, cones: [1, .1], zone: [1, .7], ligne: 1, pts: 1 }, p: { x: 240, L: 80, mu: .2, F: 300 }, cam: { cx: 1.3, w: 4.6 } } },
  { t: 'L’éviter ou s’en servir', h: `<div class="deux"><div><h3>À éviter</h3><p>Guidages, tiroirs : guide long, effort près de l’axe, peu de frottement. Repère courant : $L > 2{,}5${X}D$.</p></div><div><h3>À provoquer</h3><p>Serre-joint, coinceur, roue libre : guide court, effort loin de l’axe.</p></div></div>`, reg: ['x', 'L'], e: p => etat(C.guide(p).coince, 'Bon guidage', 'Bon serre-joint'), src: 4,
    s: { on: { charge: 1, vit: 1, cotes: 1 }, p: { x: 100, L: 160, mu: .2, F: 300 } } }
] },
/* ==================== 5 ==================== */
{ id: 'coin', t: 'Coins et cônes', c: 'Coins, cônes', sch: 'coin', et: [
  { t: 'Le coin multiplie l’effort', h: `<p>Un coin transforme une poussée horizontale en soulèvement. Il frotte sur ses <b>deux faces</b>, d’où deux fois $${ph}$ dans le calcul.</p>`, reg: ['b', 'mu'],
    f: p => { const r = C.coin(p); return [[`F=${Q}\\,[\\tan(\\beta+${ph})+\\tan ${ph}]`, `10${X}[\\tan ${deg(p.b + r.phid, 1)}+\\tan ${deg(r.phid, 1)}]=${res(n(r.E / 1000, 2) + u('kN'))}`]]; },
    s: { on: { F: 1, Q: 1, b: 1, fr: [1, .8] }, p: { b: 8, mu: .15, Q: 10000 } } },
  { t: 'On lâche : reste-t-il en place ?', h: `<p>Sans poussée, le frottement change de sens et <b>retient</b> le coin. Il reste en place tant que son angle est assez petit : c’est le principe des cales et des clavettes inclinées.</p>`, reg: ['b', 'mu'], e: p => etat(!C.coin(p).tient, 'Il reste en place', 'Il est chassé'),
    f: p => { const r = C.coin(p); return [[`\\text{il tient si }\\beta\\le 2\\,${ph}`, `${deg(p.b)}\\ ${r.tient ? '\\le' : '>'}\\ 2${X}${deg(r.phid, 1)}=${res(deg(2 * r.phid, 1))}`]]; },
    s: { on: { Q: 1, b: 1, fr: [1, .4] }, p: { b: 8, mu: .15, Q: 10000 }, cam: { cx: -.1, w: 5.2, h: 3.9 } } },
  { t: 'Le cône Morse', sch: 'morse', h: `<p>Un cône, c’est un coin enroulé autour d’un axe. Si son ${demi} $\\beta$ est plus petit que $${ph}$, l’outil reste coincé dans la broche.</p>`, choix: [['Cône Morse', { b: 1.4 }], ['Cône 7/24', { b: 8.3 }]], reg: ['b', 'mu'], e: p => etat(!C.morse(p).tient, 'Coincé : il faut un chasse-cône', 'Se libère : il faut une tirette'),
    f: p => { const r = C.morse(p); return [[`\\text{coincé si }\\beta<${ph}`, `${deg(p.b, 1)}\\ ${r.tient ? '<' : '\\ge'}\\ ${res(deg(r.phid, 1))}`]]; },
    s: { on: { N: 1, F: 1, b: 1, lache: [1, 1] }, p: { b: 1.4, mu: .12 } } }
] },
/* ==================== 6 ==================== */
{ id: 'vis', t: 'La vis', c: 'Vis', sch: 'vis', et: [
  { t: 'Un plan incliné enroulé', h: `<p>Déroule un tour de filet : tu obtiens un <b>plan incliné</b>. Sa hauteur est le pas, sa base est le tour de la vis. Tout le chapitre 3 s’applique.</p>`, reg: ['pas'], bas: [{ n: 'Dérouler le filet', k: 'der', v: [0, 1], doux: 1 }],
    f: p => { const r = C.vis(p); return [[`\\tan i=\\dfrac{\\text{pas}}{\\pi${X}d_2}`, `\\dfrac{${n(p.pas, 0)}}{\\pi${X}18}\\ \\Rightarrow\\ i=${res(deg(r.id, 1))}`]]; },
    s: { on: { rub: [1, .2] }, p: { pas: 5, mu: .15, d2: 18, fl: 15, Q: 10000 }, puis: [900, { der: 1 }], cam: { az: .06, el: .12, cx: .42, cy: .5, w: 4.9, h: 3.5 } } },
  { t: 'Le couple pour monter', h: `<p>Monter la charge $${Q}$, c’est la pousser sur cette pente. Le frottement ajoute $\\cS{\\varphi'}$ à l’angle $i$.</p>`, reg: ['pas', 'mu'],
    f: p => { const r = C.vis(p); return [[`C=${Q}${X}\\dfrac{d_2}{2}${X}\\tan(i+\\cS{\\varphi'})`, `10\\,000${X}0{,}009${X}\\tan ${deg(r.id + r.phid, 1)}=${res(n(r.C, 1) + u('N·m'))}`]]; },
    plus: ['Pourquoi $\\cS{\\varphi\'}$ et pas $\\cS{\\varphi}$ ?', `<p>Le flanc du filet est penché, donc il appuie plus fort. On prend $\\tan\\cS{\\varphi'}=\\dfrac{${mu}}{\\cos\\gamma}$, où $\\gamma$ est le ${demi} du filet : 15° en trapézoïdal, 30° en métrique ISO.</p>`],
    s: { on: { Q: 1, C: 1, monte: 1 }, p: { pas: 4, mu: .15, der: 0, d2: 18, fl: 15, Q: 10000 }, cam: { cy: .4, h: 4.4, w: 4 } } },
  { t: 'Réversible ou non ?', h: `<p>Lâche le volant. Si $i<\\cS{\\varphi'}$, la charge ne redescend pas : la vis est <b>irréversible</b>, comme dans un cric ou un étau.</p>`, reg: ['pas', 'mu'], e: p => etat(!C.vis(p).bloque, 'Irréversible : elle tient', 'Réversible : elle redescend'), note: 'Passe le pas à 20 mm : la charge fait tourner la vis.',
    f: p => { const r = C.vis(p); return [[`i\\ \\text{comparé à}\\ \\cS{\\varphi'}`, `${deg(r.id, 1)}\\ ${r.bloque ? '<' : '\\ge'}\\ ${res(deg(r.phid, 1))}`]]; },
    s: { on: { Q: 1, lache: 1 }, p: { pas: 4, mu: .15, der: 0, d2: 18, fl: 15, Q: 10000 }, cam: { cy: .4, h: 4.4, w: 4 } } },
  { t: 'Le rendement', h: `<p>Une vis irréversible perd <b>plus de la moitié</b> de l’énergie. Une vis à billes roule : elle dépasse 90 %, mais il faut un frein pour la tenir.</p>`, choix: [['Trapézoïdale', { pas: 4, mu: .15 }], ['À billes', { pas: 5, mu: .004 }]], fig: 'rendement', note: 'Vis Tr 20 × 4 calculée avec μ = 0,15. Bien huilée (0,10), elle rend 40 %. Mal graissée (0,20), seulement 25 %.', lien: ['La vis à billes, dans le module Mécanismes', '../mecanismes/index.html#vis-a-billes'],
    f: p => { const r = C.vis(p); return [[`\\eta=\\dfrac{\\tan i}{\\tan(i+\\cS{\\varphi'})}`, `\\dfrac{\\tan ${deg(r.id, 1)}}{\\tan ${deg(r.id + r.phid, 1)}}=${res(n(r.eta * 100, 0) + '\\,\\%')}`, 1]]; },
    s: { on: { Q: 1, monte: 1, C: 1 }, p: { pas: 4, mu: .15, der: 0, d2: 18, fl: 15, Q: 10000 }, cam: { cy: .4, h: 4.4, w: 4 } } }
] },
/* ==================== 7 ==================== */
{ id: 'serrage', t: 'Serrer et assembler', c: 'Serrage', sch: 'boulon', et: [
  { t: 'Serrer, c’est tendre la vis', h: `<p>En serrant, tu <b>tends la vis</b>. Mais presque tout le couple part en frottement : graisse-la, et sa tension $\\cR{F_0}$ grimpe.</p>`, reg: ['C', 'mu'], fig: 'couple', src: 5, plus: ['Que veulent dire p, d₂ et r ?', '<p>$p$ est le pas, $d_2$ le diamètre à flanc de filet et $r_m$ le rayon moyen d’appui sous la tête. Ici, vis M12 : $p=1{,}75$, $d_2=10{,}86$ et $r_m=7{,}5$ mm.</p>'],
    f: p => { const r = C.boulon(p); return [[`C=\\cR{F_0}\\,(0{,}16\\,p+0{,}583\\,d_2\\,${mu}+r_m\\,${mu})`, `\\cR{F_0}=\\dfrac{${n(p.C, 0)}\\,000}{${n(r.K, 2)}}=${res(n(r.F0 / 1000, 1) + u('kN'))}`]]; },
    s: { on: { F0: 1, C: 1, ou: 1 }, p: { C: 60, mu: .15, p: 1.75, d2: 10.863, rm: 7.5, Ft: 0 }, lie: p => ({ F0: C.boulon(p).F0 }) } },
  { t: 'Les plaques tiennent par adhérence', h: `<p>Pincées par $\\cR{F_0}$, les plaques ne glissent pas tant que $F_t$ reste sous la limite. La vis travaille alors en <b>traction</b>, pas en cisaillement.</p>`, reg: ['Ft', 'F0'], e: p => etat(C.joint(p).glisse, 'Les plaques tiennent', 'Elles glissent : la vis cisaille'),
    f: p => { const r = C.joint(p); return [[`F_t\\le ${mu}${X}\\cR{F_0}`, `${n(p.mup, 2)}${X}${n(p.F0 / 1000, 0)}=${res(n(r.max / 1000, 1) + u('kN'))}`]]; },
    s: { on: { F0: 1, Ft: 1, F: 1, pj: 1 }, p: { Ft: 3000, F0: 30000, mup: .15, nb: 1, ns: 1 }, cam: { az: .2, el: .13, w: 5, h: 3.5 } } },
  { t: 'Choisir la tension de serrage', h: `<p>En bureau d’études, on part de l’effort à transmettre et on cherche la tension <b>par boulon</b>. S’il existe aussi un effort $F_A$ dans l’axe des vis, on l’ajoute.</p>`, reg: ['FtG', 'nb'], src: 5,
    f: p => [[`\\cR{F_0}\\ge \\dfrac{F_t}{${mu}${X}n_{\\text{boulons}}}+F_A`, `\\dfrac{${n(p.Ftot / 1000, 0)}}{${n(p.mup, 2)}${X}${p.nb}}=${res(n(p.Ftot / (p.mup * p.nb) / 1000, 1) + u('kN'))}`]],
    s: { on: { F0: 1, Ft: 1, F: 1 }, p: { Ftot: 12000, nb: 4, mup: .15, ns: 1 }, lie: p => ({ F0: p.Ftot / (p.mup * p.nb), Ft: p.Ftot / p.nb * .999 }), cam: { az: .38, el: .2, w: 5, h: 3.6 } } },
  { t: 'Le frettage', sch: 'frette', h: `<p>On monte l’arbre en force, ou à chaud, dans un alésage un peu trop petit. La pression $\\cR{p}$ suffit à passer le couple, sans clavette.</p>`, lien: ['Choisir l’ajustement, dans le module Cotation et tolérances', '../tolerances-geometriques/index.html#ajustements-choisir'], reg: ['pr', 'L', 'Ca'], e: p => etat(p.Ca > C.frette(p).C, 'Le couple passe', 'L’arbre patine'),
    f: p => { const r = C.frette(p); return [[`C_{max}=${mu}${X}\\cR{p}${X}\\dfrac{\\pi${X}d^2${X}L}{2}`, `${n(p.mu, 2)}${X}${n(p.pr, 0)}${X}\\dfrac{\\pi${X}40^2${X}${n(p.L, 0)}}{2}=${res(n(r.C, 0) + u('N·m'))}`]]; },
    s: { on: { pr: 1, Ca: 1, Cf: [1, .5] }, p: { pr: 60, d: 40, L: 40, mu: .12, Ca: 400 } } }
] },
/* ==================== 8 ==================== */
{ id: 'palier', t: 'Le palier lisse', c: 'Palier lisse', sch: 'palier', et: [
  { t: 'L’arbre grimpe dans sa bague', h: `<p>En tournant, l’arbre remonte sur le côté jusqu’au bord du cône. La réaction $${S}$ reste verticale, mais <b>décalée</b> : ce décalage freine l’arbre.</p>`, reg: ['mu'],
    f: p => { const r = C.palier(p); return [[`\\text{décalage}=\\dfrac d2${X}\\sin ${ph}\\approx ${mu}${X}\\dfrac d2`, `${n(p.d / 2, 0)}${X}\\sin ${deg(r.phi / D, 1)}=${res(n(p.d / 2 * Math.sin(r.phi), 1) + u('mm'))}`]]; },
    s: { on: { F: 1, S: 1, cf: 1, ray: 1, w: 1 }, p: { F: 1000, d: 20, L: 20, mu: .3, n: 100 }, cam: { az: .12, el: .08, cy: .0, w: 4, h: 3.9 } } },
  { t: 'Le couple de frottement', h: `<p>Le couple qui freine l’arbre dépend de la charge et du <b>diamètre</b>. La longueur de la bague n’y change rien.</p>`, reg: ['F', 'd', 'mu'],
    f: p => { const r = C.palier(p); return [[`\\cF{C_f}=${mu}${X}\\cP{F}${X}\\dfrac d2`, `${n(p.mu, 2)}${X}${n(p.F, 0)}${X}${nz(p.d / 2000)}=${res(n(r.C, 2) + u('N·m'))}`]]; },
    s: { on: { F: 1, Cf: 1, w: 1 }, p: { F: 1000, d: 20, L: 20, mu: .1, n: 500 } } },
  { t: 'Ça chauffe', h: `<p>Toute la puissance perdue devient de la <b>chaleur</b> dans la bague. Monte la vitesse et regarde le bronze.</p>`, reg: ['n', 'F'],
    f: p => { const r = C.palier(p); return [[`\\omega=\\dfrac{2\\,\\pi\\,n}{60}`, `\\dfrac{2\\,\\pi${X}${n(p.n, 0)}}{60}=${res(n(r.w, 1) + u('rad/s'))}`, 1], [`\\mathcal P=\\cF{C_f}${X}\\omega`, `${n(r.C, 2)}${X}${n(r.w, 1)}=${res(n(r.P, 0) + u('W'))}`, 1]]; },
    s: { on: { F: 1, Cf: 1, w: 1, chaud: 1 }, p: { F: 1000, d: 20, L: 20, mu: .1, n: 1000 } } },
  { t: 'Le critère p·V', h: `<p>Au catalogue, une bague a trois limites : la pression $p$ (N/mm²), la vitesse $V$ (m/s) et surtout leur <b>produit</b>, qui mesure l’échauffement.</p>`, reg: ['n', 'F', 'L'], fig: 'pv', src: 6, plus: ['D’où vient la limite 1,8 ?', '<p>C’est la valeur en service continu d’une bague acier-bronze-PTFE à sec. Chaque fabricant donne la sienne : prends toujours celle du catalogue.</p>'], e: p => etat(C.palier(p).pv > 1.8, 'La bague convient', 'Trop : change la bague'),
    f: p => { const r = C.palier(p); return [[`p=\\dfrac{\\cP{F}}{d${X}L}=${res(n(r.pr, 2))}\\qquad V=\\dfrac{\\pi\\,d\\,n}{60\\,000}=${res(n(r.v, 2))}`, '']]; },
    s: { on: { F: 1, w: 1, chaud: 1 }, p: { F: 1000, d: 20, L: 20, mu: .1, n: 500 }, cam: { az: .55, el: .2, w: 4.6, h: 4 } } }
] },
/* ==================== 9 ==================== */
{ id: 'freins', t: 'Freins et embrayages', c: 'Freins', sch: 'disque', et: [
  { t: 'Pincer pour freiner', h: `<p>Deux plaquettes pincent le disque. Chacune frotte au rayon moyen $r_m$ : il y a donc <b>deux surfaces</b>, $n=2$.</p>`, reg: ['F', 'mu'],
    f: p => { const r = C.disque(p); return [[`C=n${X}${mu}${X}\\cR{F}${X}r_m`, `2${X}${n(p.mu, 2)}${X}${n(p.F, 0)}${X}${n(r.rm / 1000, 3)}=${res(n(r.C, 0) + u('N·m'))}`]]; },
    s: { on: { serre: [1, .4], F: 1, Ff: [1, .8], w: 1, fant: 1 }, p: { F: 5000, mu: .4, n: 2, R: 140, r: 90 } } },
  { t: 'Empiler les disques', h: `<p>Pour passer plus de couple sans pousser plus fort, on multiplie les surfaces. Compte les <b>faces qui frottent</b>, pas les disques.</p>`, reg: ['n', 'F'], bas: [{ n: 'Embrayer', on: 'serre' }],
    f: p => { const r = C.disque(p); return [[`C=n${X}${mu}${X}\\cR{F}${X}r_m`, `${p.n}${X}${n(p.mu, 2)}${X}${n(p.F, 0)}${X}${n(r.rm / 1000, 3)}=${res(n(r.C, 0) + u('N·m'))}`]]; },
    s: { on: { multi: 1, F: 1, num: 1 }, p: { F: 2000, mu: .3, n: 4, R: 80, r: 50 }, cam: { az: .95, el: .2, cy: -.05, w: 4.7, h: 4.3 } } },
  { t: 'Le rayon moyen', h: `<p>Si la pression est la même partout, l’extérieur compte davantage. Quand la garniture est étroite, la simple <b>moyenne des rayons</b> suffit.</p>`, reg: ['R', 'r'], note: 'La même formule sert pour une butée plane.',
    f: p => { const r = C.disque(p); return [[`r_m=\\dfrac23${X}\\dfrac{R^3-r^3}{R^2-r^2}`, `${res(n(r.rm, 1) + u('mm'))}`, 1], [`r_m\\approx\\dfrac{R+r}{2}`, `${n(r.rs, 1)}${u('mm')}\\ \\ (${n(Math.abs(r.rs / r.rm - 1) * 100, 1)}\\,\\%\\text{ d’écart})`, 1]]; },
    s: { on: { serre: 1, F: 1, rm: 1, C: 1, fant: 1 }, p: { F: 5000, mu: .4, n: 2, R: 140, r: 90 }, cam: { az: .24, el: .1, cy: .05, w: 4.2, h: 4 } } },
  { t: 'L’énergie devient chaleur', h: `<p>Un frein transforme toute l’énergie de rotation en chaleur. Plus le couple est grand, plus l’arrêt est court, mais <b>l’énergie à évacuer reste la même</b>.</p>`, reg: ['tr', 'F'], note: 'Exemple avec un moment d’inertie J = 2 kg·m².',
    f: p => { const r = C.disque(p), w = p.tr * Math.PI / 30; return [[`E=\\tfrac12\\,J\\,\\omega^2`, `\\tfrac12${X}2${X}${n(w, 0)}^2=${res(n(w * w / 1000, 1) + u('kJ'))}`, 1], [`t=\\dfrac{J\\,\\omega}{C}`, `\\dfrac{2${X}${n(w, 0)}}{${n(r.C, 0)}}=${res(n(2 * w / r.C, 2) + u('s'))}`, 1]]; },
    s: { on: { serre: [1, .3], F: 1, C: 1, w: 1, fant: 1 }, p: { F: 5000, mu: .4, n: 2, R: 140, r: 90, tr: 1500 } } }
] },
/* ==================== 10 ==================== */
{ id: 'courroie', t: 'Cordes et courroies', c: 'Courroies', sch: 'corde', et: [
  { t: 'Trois tours retiennent un bateau', h: `<p>Chaque morceau de corde enroulé retient un peu plus que le précédent. L’effet se <b>multiplie</b> : à la main, tu retiens des tonnes.</p>`, reg: ['th', 'mu'],
    f: p => { const r = C.corde(p); return [[`\\dfrac{\\cP{T}}{t}=e^{\\,${mu}\\,\\theta}\\quad(\\theta\\text{ en radians})`, `\\cP{T}=100${X}e^{\\,${n(p.mu, 2)}${X}${n(r.th, 1)}}=${res(eff(r.T))}`]]; },
    s: { on: { T: 1, t: 1, F: [1, .5], nb: 1 }, p: { mu: .3, th: 1080, t: 100 } } },
  { t: 'La courroie plate', sch: 'courroie', h: `<p>Le brin qui tire est tendu ($\\cP{T}$), l’autre est mou ($t$). Si l’on demande plus que ce rapport, la courroie <b>patine</b>.</p>`, reg: ['th', 'mu'],
    f: p => { const r = C.corde(p); return [[`\\cP{T}=t${X}e^{\\,${mu}\\,\\theta}`, `100${X}e^{\\,${n(p.mu, 2)}${X}${n(r.th, 2)}}=${res(n(r.T, 0) + u('N'))}`, 1], [`\\cX{C}=(\\cP{T}-t)${X}r`, `(${n(r.T, 0)}-100)${X}0{,}06=${res(n((r.T - 100) * .06, 1) + u('N·m'))}`, 1]]; },
    s: { on: { T: 1, t: 1, F: 1, th: 1 }, p: { mu: .3, th: 180, t: 100, gorge: 0, r: 60 } } },
  { t: 'La courroie trapézoïdale', sch: 'gorge', h: `<p>La courroie se coince dans la gorge comme un <b>coin</b>. Les flancs appuient plus fort : elle adhère environ trois fois mieux.</p>`, reg: ['gorge', 'mu'], lien: ['Module Courroies et chaînes', '../courroies-chaines/index.html#courroies'],
    f: p => { const m = p.mu / Math.sin(p.gorge / 2 * D); return [[`${mu}'=\\dfrac{${mu}}{\\sin(\\beta/2)}`, `\\dfrac{${n(p.mu, 2)}}{\\sin ${deg(p.gorge / 2, 1)}}=${res(n(m, 2))}`, 1], [`\\dfrac{\\cP{T}}{t}=e^{\\,${mu}'\\theta}`, `e^{\\,${n(m, 2)}${X}\\pi}=${res(n(Math.exp(m * Math.PI), 1))}\\ \\text{(plate : }${n(Math.exp(p.mu * Math.PI), 1)})`, 1]]; },
    s: { on: { F: 1, N: [1, .3], g: 1 }, p: { mu: .3, gorge: 38 } } }
] },
/* ==================== 11 ==================== */
{ id: 'roulement', t: 'Rouler plutôt que glisser', c: 'Roulement', sch: 'rouler', et: [
  { t: 'Des rouleaux sous la charge', h: `<p>Pour déplacer 200 kg, tu peux les faire glisser, ou les poser sur des rouleaux. Compare l’effort à fournir.</p>`, bas: [{ n: 'Mettre les rouleaux', on: 'ro' }], reg: ['r', 'mu'],
    f: p => { const r = C.rouler(p); return [[`\\text{glisser : }F=${mu}${X}${P}`, `${n(p.mu, 2)}${X}2\\,000=${res(n(r.gl, 0) + u('N'))}`, 1], [`\\text{rouler : }F=${P}${X}\\dfrac{\\delta}{r}`, `2\\,000${X}\\dfrac{0{,}5}{${n(p.r, 0)}}=${res(n(r.ro, 0) + u('N'))}`, 1]]; },
    s: { on: { F: 1, P: 1, Ff: 1, bouge: 1 }, p: { P: 2000, mu: .15, delta: .5, r: 25 } } },
  { t: 'Pourquoi ça résiste encore', sch: 'roue', h: `<p>Sous la charge, la roue et le sol s’écrasent un peu. La réaction $${S}$ avance d’une petite distance $\\delta$ : c’est la <b>résistance au roulement</b>.</p>`, reg: ['r', 'delta'],
    f: p => [[`F=${P}${X}\\dfrac{\\delta}{r}`, `${n(p.P, 0)}${X}\\dfrac{${n(p.delta, 1)}}{${n(p.r, 0)}}=${res(n(p.P * p.delta / p.r, 0) + u('N'))}`]], note: 'δ est une longueur, en millimètres. Une grande roue roule plus facilement.',
    s: { on: { P: 1, S: 1, F: 1, d: 1, roule: 1 }, p: { P: 4000, delta: 3, r: 300, C: 0, mua: .7 } } },
  { t: 'Le roulement à billes', h: `<p>Même calcul que le palier lisse, avec un coefficient <b>bien plus petit</b>. À charge égale, une bague lisse freine des dizaines de fois plus.</p>`, sch: 'roulement', src: 3, choix: [['Billes', { mu: .0015 }], ['Rouleaux', { mu: .002 }], ['Aiguilles', { mu: .004 }]], reg: ['F', 'd'],
    f: p => { const r = C.roulement(p); return [[`\\cF{C_f}=${mu}${X}\\cP{F}${X}\\dfrac d2`, `${nz(p.mu)}${X}${n(p.F, 0)}${X}${nz(p.d / 2000)}=${res(n(r.C, 3) + u('N·m'))}`]]; },
    s: { on: { F: 1, Cf: 1 }, p: { F: 1000, d: 20, mu: .0015, n: 500 } } },
  { t: 'Une roue motrice doit adhérer', sch: 'roue', h: `<p>Ici, le frottement est un <b>ami</b> : c’est lui qui pousse le véhicule. Si le moteur demande plus que l’adhérence, la roue patine.</p>`, reg: ['C', 'mua'], e: p => etat(p.C * 1000 / p.r > p.mua * p.P, 'La roue pousse', 'La roue patine'),
    f: p => [[`\\dfrac{C}{r}\\le ${mu}${X}${P}`, `\\dfrac{${n(p.C, 0)}}{0{,}3}=${n(p.C / .3, 0)}${u('N')}\\ ${p.C / .3 > p.mua * p.P ? '>' : '\\le'}\\ ${res(n(p.mua * p.P, 0) + u('N'))}`]],
    s: { on: { P: 1, C: 1, Fm: 1, roule: 1 }, p: { P: 4000, delta: 3, r: 300, C: 400, mua: .7 }, lie: () => ({}), voit: p => ({ patine: p.C * 1000 / p.r > p.mua * p.P ? 1 : 0 }) } }
] },
/* ==================== 12 ==================== */
{ id: 'lubrification', t: 'Maîtriser le frottement', c: 'Lubrification', sch: 'film', et: [
  { t: 'Séparer les surfaces', h: `<p>À l’arrêt, les sommets se touchent. Avec la vitesse, l’huile s’infiltre et porte la charge : les pièces ne se touchent plus.</p>`, reg: ['u'], fig: 'stribeck', e: p => ({ c: 'lim', t: { limite: 'Régime limite : contact', mixte: 'Régime mixte : contact partiel', film: 'Film complet : plus de contact' }[C.film(p).reg] }),
    s: { on: { contacts: 1, F: 1, v: 1, huile: 1 }, p: { u: .1 } } },
  { t: 'Choisir les matériaux', h: `<p>Évite acier sur acier à sec : ça <b>grippe</b>. Associe un acier dur à un matériau tendre : bronze, PTFE, polyamide.</p>`, fig: 'valeurs', note: 'Valeurs de $\\mu$. Sources dans la <a href="#memo">fiche mémo</a>.', lien: ['L’usure et les bons couples de matières, dans le module Matériaux', '../materiaux/index.html#usure'],
    s: { on: { contacts: 1, F: 1, v: 1 }, p: { u: .12 }, cam: { az: .34, el: .18, cx: 0, cy: .22, w: 4.6, h: 3 } } },
  { t: 'Réduire ou augmenter ?', h: `<div class="deux"><div><h3>Moins de frottement</h3><ul><li>graisser ou huiler</li><li>rouler : billes, rouleaux</li><li>bague bronze ou PTFE</li><li>surface plus lisse</li></ul></div><div><h3>Plus de frottement</h3><ul><li>garniture, caoutchouc</li><li>serrer plus fort</li><li>plus de surfaces</li><li>effet de coin : gorge, cône</li></ul></div></div>`,
    plus: ['Et l’usure ?', `<p>Le volume usé augmente avec la charge et la distance parcourue, et diminue avec la dureté (loi d’Archard). C’est pour cela qu’on limite le produit $p${X}V$ d’une bague.</p>`],
    s: { on: { contacts: 1, F: 1, v: 1, huile: 1 }, p: { u: .85 } } }
] }
];

/* sources des valeurs numériques */
window.SOURCES = { 1: ['Cours de CPGE MPSI, lycée Michelet', 'https://cahier-de-prepa.fr/mpsi-michelet/download?id=3398'], 2: ['ENS de Lyon, et lycée Champollion', 'https://perso.ens-lyon.fr/valentin.dorel/LPs/LP%2001%20Frottements.pdf'], 3: ['INSA Lyon', 'https://moodle.insa-lyon.fr/mod/resource/view.php?id=215260'], 4: ['Cours de guidage en translation', 'https://fr.scribd.com/document/88420084/Translation-Prof'], 5: ['NF E25-030, extraits Emile Maurin', 'https://fixation.emile-maurin.fr/custom/docs/modele/fix_chap8_fb/chapitre-8-serrage-auto-freinage-grippage-pdf-336-ko-fix_chap-lmod8.pdf'], 6: ['Fiche technique bague MB-DU, ECMU', 'https://medias.descours-cabaud.com/d180001/medias/docus/51/MBDU_FITE_ECMU.pdf'] };
}
