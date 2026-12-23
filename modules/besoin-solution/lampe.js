/* lampe.js — la lampe de poche du cours, assemblée ou en vue éclatée (canvas 2D, aucune bibliothèque).
   Propre à ce module : c'est l'objet suivi dans tout le cours. Cotes en mm, le long de l'axe x ; la tête est à droite.
   new Lampe(boite, { eclat: 0 ou 1, sur: { led: 'fp' }, noms: ['led', …], allumee: true })
   .regle({ … }) change l'état en douceur ; .stop() arrête tout. */
{
const PI = Math.PI, NOMS = { bouchon: 'Bouchon', ressort: 'Ressort', pile: 'Pile AA', corps: 'Corps', bouton: 'Bouton', led: 'LED', reflecteur: 'Réflecteur', joint: 'Joint', vitre: 'Vitre', bague: 'Bague' };
/* place assemblée [début, fin, rayon], puis décalage en vue éclatée */
const COTES = { bouchon: [0, 18, 10], ressort: [18, 27, 5.2], pile: [23, 73.5, 7.25], corps: [12, 90, 14], bouton: [42, 56, 9.5], led: [73.5, 78, 10.5], reflecteur: [78, 90, 12], joint: [90, 91.6, 12.2], vitre: [91.6, 93.6, 12.5], bague: [85, 98, 15] };
const ORDRE = ['bouchon', 'ressort', 'pile', 'corps', 'led', 'reflecteur', 'joint', 'vitre', 'bague'], VIDE = { ressort: 0, pile: 7, corps: 8, led: 9, reflecteur: 8, joint: 11, vitre: 9, bague: 10 };
const DEC = (() => { const D = { bouchon: 0, ressort: 0 }; let fin = 27; ORDRE.slice(2).forEach(p => { D[p] = fin + VIDE[p] - COTES[p][0]; fin = D[p] + COTES[p][1]; }); D.bouton = D.corps; return D; })(), LONG = COTES.bague[1] + DEC.bague;
const doux = matchMedia('(prefers-reduced-motion: reduce)'), CO = .94, SI = .34;

class Lampe {
  constructor(boite, o = {}) {
    this.b = boite; this.c = document.createElement('canvas'); this.c.setAttribute('role', 'img'); boite.append(this.c); this.g = this.c.getContext('2d');
    this.o = { eclat: 0, sur: {}, noms: [], allumee: false, ...o }; this.k = this.o.eclat; this.f = this.o.allumee ? 1 : 0; this.t = 0; this.vif = true;
    this.c.setAttribute('aria-label', o.label || 'Lampe de poche dessinée pour le cours.');
    this.ro = new ResizeObserver(() => this.taille()); this.ro.observe(boite); this.th = () => this.lance(); this.mq = matchMedia('(prefers-color-scheme: dark)'); this.mq.addEventListener('change', this.th);
    if (document.fonts) document.fonts.ready.then(this.th); this.taille();
  }
  regle(o) { Object.assign(this.o, o); if (doux.matches) { this.k = this.o.eclat; this.f = this.o.allumee ? 1 : 0; } this.lance(); }
  stop() { this.vif = false; cancelAnimationFrame(this.r); this.ro.disconnect(); this.mq.removeEventListener('change', this.th); }
  taille() { const w = this.b.clientWidth, h = this.b.clientHeight, d = Math.min(2, devicePixelRatio || 1); if (!w || !h) return; this.w = w; this.h = h; this.d = d; this.c.width = w * d; this.c.height = h * d; this.c.style.width = w + 'px'; this.c.style.height = h + 'px'; this.lance(); }
  lance() { if (this.vif && !this.r) this.r = requestAnimationFrame(t => { this.t = t; this.image(t); }); }
  image(t) {
    const dt = Math.min(.05, (t - this.t) / 1000), vers = (v, b) => Math.abs(b - v) < .004 ? b : v + (b - v) * Math.min(1, dt * 6), fk = this.o.eclat, ff = this.o.allumee && this.k < .04 ? 1 : 0; this.t = t; this.r = 0;
    this.k = vers(this.k, fk); this.f = ff ? vers(this.f, 1) : vers(this.f, 0); if (this.w) this.dessine();
    if (this.vif && (this.k !== fk || this.f !== (this.o.allumee && this.k < .04 ? 1 : 0))) this.r = requestAnimationFrame(u => this.image(u));
  }
  couleurs() {
    /* light-dark() n'est pas résolu dans une variable : on lit la couleur appliquée à un élément témoin */
    const T = this.temoin || (this.temoin = (() => { const e = document.createElement('i'); e.hidden = true; this.b.append(e); return e; })()), L = n => { T.style.color = `var(${n})`; const m = getComputedStyle(T).color.match(/[\d.]+/g); return m ? m.slice(0, 3).map(Number) : [120, 120, 120]; };
    return { neutre: L('--r-corps'), trait: L('--r-trait'), texte: L('--ink'), be: L('--be'), fp: L('--fp'), fc: L('--fc'), so: L('--so') };
  }
  dessine() {
    const { g, w, h, d, k, o } = this, C = this.couleurs(), e = k * k * (3 - 2 * k), dec = p => DEC[p] * e, fin = 98 + (LONG - 98) * e, place = 1 + .5 * (o.allumee ? 1 - e : 0);
    const an = Math.min(.96, Math.max(.44, Math.atan2(h * .86, w * .9))), ca = Math.cos(an), sa = Math.sin(an), Lu = fin * CO * place, S = Math.min((w - 14) / (Lu * ca + 32 * sa), (h - 14) / (Lu * sa + 32 * ca), 4.6);
    const X0 = w / 2 - Lu * S * ca / 2, Y0 = h / 2 + Lu * S * sa / 2, u = x => x * CO * S, ecran = (x, v) => [X0 + u(x) * ca + v * S * sa, Y0 - u(x) * sa + v * S * ca];
    const rgb = (c, f = 1, a = 1) => `rgb(${c.map(v => Math.round(f <= 1 ? v * f : v + (255 - v) * (f - 1))).join(' ')} / ${a})`, cp = p => o.sur[p] ? C[o.sur[p]] : C.neutre, trait = rgb(C.trait, 1, .85);
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); g.save(); g.translate(X0, Y0); g.rotate(-an); g.lineJoin = g.lineCap = 'round';
    const fil = Math.max(.8, S * .3), rond = (x, r, a0 = 0, a1 = 2 * PI, sens) => g.ellipse(u(x), 0, r * S * SI, r * S, 0, a0, a1, sens);
    const ombre = (c, r, f = 1) => { const q = g.createLinearGradient(0, -r * S, 0, r * S); [[0, .8], [.22, 1.25], [.42, 1], [.8, .66], [1, .56]].forEach(([p, v]) => q.addColorStop(p, rgb(c, v * f))); return q; };
    /* un tronc de cône : flanc ombré, puis la face avant, tournée vers nous ; trou = rayon intérieur */
    const tronc = (c, x0, r0, x1, r1, { trou = 0, f = 1, face = 1.08, fond = .34, trace = true } = {}) => {
      g.beginPath(); g.moveTo(u(x0), -r0 * S); g.lineTo(u(x1), -r1 * S); rond(x1, r1, -PI / 2, PI / 2); g.lineTo(u(x0), r0 * S); rond(x0, r0, PI / 2, PI * 1.5); g.closePath(); g.fillStyle = ombre(c, Math.max(r0, r1), f); g.fill(); g.strokeStyle = trait; g.lineWidth = fil; if (trace) g.stroke();
      g.beginPath(); rond(x1, r1); g.fillStyle = rgb(c, face * f); g.fill(); if (trace) g.stroke();
      if (trou) { g.beginPath(); rond(x1, trou); g.fillStyle = rgb(c, fond * f); g.fill(); g.lineWidth = fil * .8; g.stroke(); }
    };
    /* axe de montage */
    if (e > .1) { g.save(); g.setLineDash([9, 4, 2, 4]); g.globalAlpha = .5; g.strokeStyle = rgb(C.trait); g.lineWidth = 1; g.beginPath(); g.moveTo(u(-6), 0); g.lineTo(u(fin + 8), 0); g.stroke(); g.restore(); }
    /* bouchon et ressort */
    { const c = cp('bouchon'), x = dec('bouchon'); tronc(c, x, 9, x + 2, 10); tronc(c, x + 2, 10, x + 12, 10); g.strokeStyle = rgb(C.trait, 1, .4); g.lineWidth = fil * .8; for (let i = 3.4; i < 11.5; i += 1.7) { g.beginPath(); rond(x + i, 10, -PI / 2, PI / 2); g.stroke(); } tronc(c, x + 12, 7.6, x + 18, 7.6, { f: .92, trou: 5.8 }); }
    { const c = cp('ressort'), x = 15 + dec('ressort'), L = 12 - 4 * (1 - e), tour = 4.5; for (const [ep, cc] of [[2.3, rgb(C.trait)], [1.25, rgb(c, o.sur.ressort ? 1 : .86)]]) { g.beginPath(); for (let i = 0; i <= 110; i++) { const a = i / 110 * tour * 2 * PI, X = u(x + i / 110 * L) + 5 * S * SI * Math.cos(a), Y = 5 * S * Math.sin(a); i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.strokeStyle = cc; g.lineWidth = ep * S * .62; g.stroke(); } }
    /* pile */
    { const c = cp('pile'), x = 23 + dec('pile'), s = o.sur.pile; tronc(c, x, 7.25, x + 33, 7.25, { f: s ? .8 : .5 }); tronc(c, x + 33, 7.25, x + 49, 7.25, { f: s ? 1.1 : .92 }); tronc(c, x + 49, 2.75, x + 50.5, 2.75, { f: s ? 1.2 : 1 }); g.fillStyle = rgb(s ? [255, 255, 255] : C.trait, 1, s ? .95 : .8); g.font = `700 ${7.5 * S}px Barlow, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; if (e > .5) { g.fillText('+', u(x + 41.5), .3 * S); g.fillStyle = 'rgb(255 255 255 / .92)'; g.font = `600 ${6 * S}px Barlow, sans-serif`; g.fillText('AA', u(x + 17), .4 * S); } }
    /* corps, poignée rainurée, bouton */
    { const c = cp('corps'), x = dec('corps'); tronc(c, 12 + x, 9.5, 72 + x, 9.5, { trace: true }); g.strokeStyle = rgb(C.trait, 1, .34); g.lineWidth = fil * .8; for (let i = 18; i < 68; i += 2.5) { g.beginPath(); rond(i + x, 9.5, -PI / 2, PI / 2); g.stroke(); } tronc(c, 72 + x, 9.5, 82 + x, 14); tronc(c, 82 + x, 14, 90 + x, 14, { trou: 12.4, fond: .3 });
      const cb = cp('bouton'), bx = u(49 + x), by = -3.6 * S; g.beginPath(); g.ellipse(bx, by, 7 * S * CO, 3.7 * S, 0, 0, 2 * PI); g.fillStyle = rgb(c, .72); g.fill(); g.strokeStyle = trait; g.lineWidth = fil; g.stroke(); g.beginPath(); g.ellipse(bx + .3 * S, by - .7 * S, 5.4 * S * CO, 2.6 * S, 0, 0, 2 * PI); g.fillStyle = rgb(cb, o.sur.bouton ? 1.08 : .5); g.fill(); g.stroke(); }
    /* ce qui est encore dans la tête ne dépasse pas de son ouverture */
    const bord = 90 + dec('corps'), dans = (p, dess) => { const x = dec(p); if (COTES[p][0] + x >= bord) return dess(x); g.save(); g.beginPath(); rond(bord, 12.4); g.rect(u(bord), -40 * S, 400 * S, 80 * S); g.clip(); dess(x); g.restore(); };
    dans('led', x => { const c = cp('led'), s = o.sur.led; tronc(c, 73.5 + x, 10.5, 76 + x, 10.5, { f: s ? 1 : .82 }); tronc(s ? c : [255, 214, 74], 76 + x, 3.4, 77.4 + x, 3.2, { face: s ? 1.5 : 1.1 }); });
    dans('reflecteur', x => { const c = cp('reflecteur'), s = o.sur.reflecteur; tronc(c, 78 + x, 4.4, 90 + x, 12); const q = g.createRadialGradient(u(86 + x), 0, S, u(90 + x), 0, 11.4 * S); q.addColorStop(0, rgb(c, s ? .5 : .55)); q.addColorStop(.55, rgb(c, s ? 1.35 : 1.2)); q.addColorStop(1, rgb(c, s ? .8 : .78)); g.beginPath(); rond(90 + x, 11.2); g.fillStyle = q; g.fill(); g.strokeStyle = trait; g.lineWidth = fil * .7; g.stroke(); g.beginPath(); rond(82 + x, 3.6); g.fillStyle = this.f > .02 || e < .1 ? rgb([255, 226, 110]) : rgb(c, .3); g.fill(); });
    { const c = cp('joint'), x = dec('joint'); for (const [ep, cc] of [[2.9, rgb(C.trait)], [1.7, rgb(c, o.sur.joint ? 1.1 : .5)]]) { g.beginPath(); rond(90.8 + x, 11.8); g.strokeStyle = cc; g.lineWidth = ep * S * .75; if (e > .02 || ep < 2) g.stroke(); } }
    { const c = o.sur.vitre ? cp('vitre') : [196, 226, 240], x = dec('vitre'), a = e < .1 ? .22 : o.sur.vitre ? .82 : .62; g.globalAlpha = a; tronc(c, 91.6 + x, 12.5, 93.6 + x, 12.5, { trace: false }); g.globalAlpha = 1; g.strokeStyle = trait; g.lineWidth = fil; g.beginPath(); rond(93.6 + x, 12.5); if (e > .1) { g.stroke(); g.beginPath(); rond(91.6 + x, 12.5, PI / 2, PI * 1.5); g.stroke(); } g.strokeStyle = 'rgb(255 255 255 / .85)'; g.lineWidth = 1.1 * S; g.beginPath(); rond(93.6 + x, 8.6, PI * 1.08, PI * 1.42); g.stroke(); }
    /* bague : on voit au travers */
    { const c = cp('bague'), x = dec('bague'), x0 = 85 + x, x1 = 98 + x, r = 15, t = 11.6; g.beginPath(); rond(x1, t); g.save(); g.clip(); g.beginPath(); g.rect(u(x0) - 30 * S, -30 * S, 60 * S + u(x1) - u(x0), 60 * S); g.ellipse(u(x0), 0, t * S * SI, t * S, 0, 0, 2 * PI, true); g.fillStyle = rgb(c, .5); g.fill('evenodd'); g.strokeStyle = trait; g.lineWidth = fil * .7; g.beginPath(); rond(x0, t); g.stroke(); g.restore();
      g.beginPath(); g.moveTo(u(x0), -r * S); g.lineTo(u(x1), -r * S); rond(x1, r, -PI / 2, PI / 2); g.lineTo(u(x0), r * S); rond(x0, r, PI / 2, PI * 1.5); g.closePath(); g.moveTo(u(x1) + t * S * SI, 0); rond(x1, t); g.fillStyle = ombre(c, r); g.fill('evenodd');
      g.beginPath(); rond(x1, r); g.moveTo(u(x1) + t * S * SI, 0); rond(x1, t); g.fillStyle = rgb(c, 1.1); g.fill('evenodd'); g.strokeStyle = trait; g.lineWidth = fil; g.stroke(); g.beginPath(); g.moveTo(u(x1), -r * S); g.lineTo(u(x0), -r * S); rond(x0, r, PI * 1.5, PI / 2, true); g.lineTo(u(x1), r * S); g.stroke(); g.strokeStyle = rgb(C.trait, 1, .4); g.lineWidth = fil * .8; for (let i = 3; i < 11; i += 2.4) { g.beginPath(); rond(x0 + i, r, -PI / 2, PI / 2); g.save(); g.beginPath(); g.rect(u(x0) - r * S, -30 * S, 80 * S, 60 * S); g.moveTo(u(x1) + r * S * SI, 0); g.ellipse(u(x1), 0, r * S * SI, r * S, 0, 0, 2 * PI, true); g.clip('evenodd'); g.beginPath(); rond(x0 + i, r, -PI / 2, PI / 2); g.stroke(); g.restore(); } }
    /* la lumière */
    if (this.f > .01) { const x = 97, L = Math.hypot(w, h), q = g.createLinearGradient(u(x), 0, u(x) + L * .62, 0); q.addColorStop(0, `rgb(255 247 190 / ${.95 * this.f})`); q.addColorStop(.25, `rgb(255 247 190 / ${.6 * this.f})`); q.addColorStop(1, 'rgb(255 247 190 / 0)'); g.globalCompositeOperation = 'source-over'; g.beginPath(); g.moveTo(u(x), -11 * S); g.lineTo(u(x) + L * .62, -11 * S - L * .27); g.lineTo(u(x) + L * .62, 11 * S + L * .27); g.lineTo(u(x), 11 * S); rond(x, 11.2, PI / 2, PI * 1.5); g.closePath(); g.fillStyle = q; g.fill(); g.beginPath(); rond(x, 11.2); g.fillStyle = `rgb(255 253 232 / ${.9 * this.f})`; g.fill(); }
    g.restore(); if (o.noms.length && e > .6) this.noms(o.noms, ecran, dec, C, (e - .6) / .4);
  }
  noms(L, ecran, dec, C, alpha) {
    const { g, w, h, o } = this, f = w < 420 ? 13.5 : 15, M = L.map(p => { const [a, b, r] = COTES[p], x = (p === 'corps' ? 34 : p === 'bouton' ? 49 : (a + b) / 2) + dec(p), rr = p === 'corps' ? 9.5 : p === 'bouton' ? 6 : p === 'reflecteur' ? 8 : r, gauche = ecran(x, 0)[0] > w * .5; const q = ecran(x, gauche ? -rr : p === 'bouton' ? -1 : rr); return { p, gauche, x: q[0], y: q[1], l: q[1] }; });
    g.save(); g.globalAlpha = alpha; g.font = `600 ${f}px Barlow, sans-serif`; g.textBaseline = 'middle';
    for (const cote of [true, false]) { const Q = M.filter(m => m.gauche === cote).sort((a, b) => a.y - b.y); for (let i = 1; i < Q.length; i++) Q[i].l = Math.max(Q[i].l, Q[i - 1].l + f + 7); const de = Q.length ? Q[Q.length - 1].l - (h - f) : 0; if (de > 0) Q.forEach(m => { m.l -= de; });
      Q.forEach(m => { const t = NOMS[m.p], lt = g.measureText(t).width, s = cote ? -1 : 1; let x1 = m.x + s * 26; if (cote) x1 = Math.max(x1, lt + 8); else x1 = Math.min(x1, w - lt - 8); g.strokeStyle = g.fillStyle = `rgb(${(o.sur[m.p] ? C[o.sur[m.p]] : C.texte).join(' ')})`; g.lineWidth = 1.3; g.beginPath(); g.moveTo(m.x, m.y); g.lineTo(x1, m.l); g.stroke(); g.beginPath(); g.arc(m.x, m.y, 2.5, 0, 7); g.fill(); g.textAlign = cote ? 'right' : 'left'; g.fillText(t, x1 + s * 5, m.l); }); }
    g.restore();
  }
}
Lampe.NOMS = NOMS; Lampe.COTES = COTES; window.Lampe = Lampe;
}
