/* calculs.js — toutes les formules du module, au même endroit. Les schémas, le cours, les exercices et le mémo s'en servent.
   Angles en degrés dans les paramètres, en radians dans les résultats nommés sans « d ». Forces en N, longueurs en mm sauf mention. */
{
const D = Math.PI / 180;
window.CALC = {
  /* bloc tiré sur un sol horizontal : adhérence puis glissement */
  bloc(p) { const P = p.m * (1 + (p.sur || 0)) * 10, R = P, max = p.ms * R, dyn = p.md * R, gl = p.F > max + 1e-9, Ff = gl ? dyn : p.F; return { P, R, max, dyn, gl, Ff, phi: Math.atan(p.ms), phid: Math.atan(p.ms) / D, inc: Math.atan2(Ff, R), incd: Math.atan2(Ff, R) / D, etat: gl ? 'glisse' : Math.abs(p.F - max) < max * .015 ? 'limite' : 'tient' }; },

  /* armoire large de b, poussée à la hauteur h : glisse ou bascule sur son arête */
  bascule(p) { const P = p.m * 10, lim = p.b / (2 * p.mu), d = p.h - lim, F = P * Math.min(p.mu, p.b / (2 * p.h)); return { P, lim, F, x: F * p.h / P, etat: Math.abs(d) < 1 ? 'limite' : d > 0 ? 'bascule' : 'glisse' }; },

  /* plan incliné. mode : 'libre' (posé ou lâché), 'monte' (tiré vers le haut à vitesse constante) */
  pente(p) {
    const a = p.a * D, phi = Math.atan(p.mu), g = p.g || 10, P = p.m * g, R = P * Math.cos(a), t = P * Math.sin(a), max = p.mu * R; let F, sens = 1, tr = 0, Fr = 0, etat;
    if (p.mode === 'monte') { F = max; sens = -1; tr = t + max; etat = 'monte'; }
    else { const lim = Math.abs(p.a - phi / D) < .25 && p.a > 0, gl = !lim && a > phi; F = gl ? max : t; Fr = gl ? t - max : 0; etat = lim ? 'limite' : gl ? 'glisse' : 'tient'; }
    return { a, phi, phid: phi / D, reste: p.a - phi / D, g, P, R, T: t, max, F, sens, tr, Fr, acc: Fr / p.m, etat };
  },

  /* coulisseau sur colonne : charge F à la distance x de l'axe, longueur guidée L */
  guide(p) { const N = p.F * p.x / p.L, max = 2 * p.mu * N, lim = p.L / (2 * p.mu); return { N, max, lim, phi: Math.atan(p.mu), phid: Math.atan(p.mu) / D, coince: p.x >= lim }; },

  /* coin d'angle b, frottement sur ses deux faces, charge Q */
  coin(p) { const b = p.b * D, f = Math.atan(p.mu), E = p.Q * (Math.tan(b + f) + Math.tan(f)), S = p.Q * (Math.tan(f - b) + Math.tan(f)); return { b, phi: f, phid: f / D, E, S, k: p.Q / E, tient: p.b <= 2 * f / D }; },
  /* emmanchement conique : demi-angle b */
  morse(p) { const f = Math.atan(p.mu); return { phi: f, phid: f / D, tient: p.b < f / D }; },

  /* vis-écrou : diamètre moyen d2, pas (mm), demi-angle du flanc fl (°), charge Q (N) */
  vis(p) {
    const i = Math.atan(p.pas / (Math.PI * p.d2)), mup = p.mu / Math.cos((p.fl || 0) * D), f = Math.atan(mup), r = p.d2 / 2000;
    return { i, id: i / D, mup, phi: f, phid: f / D, C: p.Q * r * Math.tan(i + f), Cd: p.Q * r * Math.tan(f - i), eta: Math.tan(i) / Math.tan(i + f), bloque: i < f };
  },

  /* boulon : couple de serrage C (N·m), pas p, d2, rm (mm), même μ dans les filets et sous la tête */
  boulon(p) {
    const a = p.p / (2 * Math.PI), b = .583 * p.d2 * p.mu, c = p.rm * p.mu, K = a + b + c, F0 = p.C * 1000 / K;
    return { K, F0, kt: a / K, kf: b / K, ks: c / K };
  },
  /* plaques serrées : nb boulons, ns surfaces de joint, tension F0, μ au plan de joint, effort Ft */
  joint(p) { const max = p.mup * p.F0 * p.nb * p.ns; return { max, glisse: p.Ft > max, F0min: p.Ft / (p.mup * p.nb * p.ns) }; },
  /* frettage : pression pr (N/mm²), diamètre d, longueur L (mm) */
  frette(p) { const S = Math.PI * p.d * p.L, F = p.mu * p.pr * S; return { S, F, C: F * p.d / 2000 }; },

  /* palier lisse : charge F (N), d et L (mm), n (tr/min) */
  palier(p) { const w = p.n * Math.PI / 30, C = p.mu * p.F * p.d / 2000, pr = p.F / (p.d * p.L), v = Math.PI * p.d * p.n / 60000; return { w, C, P: C * w, pr, v, pv: pr * v, phi: Math.atan(p.mu) }; },

  /* disques : effort presseur F, n surfaces frottantes, rayons R et r (mm) */
  disque(p) { const rm = 2 / 3 * (p.R ** 3 - p.r ** 3) / (p.R ** 2 - p.r ** 2), rs = (p.R + p.r) / 2; return { rm, rs, C: p.n * p.mu * p.F * rm / 1000, Cs: p.n * p.mu * p.F * rs / 1000 }; },

  /* corde ou courroie : angle enroulé th (°), brin mou t */
  corde(p) { const th = p.th * D, mup = p.gorge ? p.mu / Math.sin(p.gorge / 2 * D) : p.mu, k = Math.exp(mup * th); return { th, mup, k, T: p.t * k }; },

  /* glisser ou rouler : charge P, delta et r en mm */
  rouler(p) { return { gl: p.mu * p.P, ro: p.P * p.delta / p.r, k: p.mu * p.r / p.delta }; },
  roulement(p) { return { C: p.mu * p.F * p.d / 2000 }; },

  /* courbe de Stribeck stylisée : u de 0 (arrêt) à 1 (grande vitesse) ; forme qualitative, valeurs dans les plages usuelles */
  film(p) { const u = p.u, e = Math.max(0, (u - .16) / .84), lim = .13, m = lim * Math.exp(-Math.pow(u / .36, 2.6)) + .003 + .02 * u * u; return { mu: m, e, reg: u < .2 ? 'limite' : u < .55 ? 'mixte' : 'film' }; }
};
}
