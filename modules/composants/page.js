/* page.js — le sommaire, les en-têtes, les tuiles de l'accueil et la navigation. Une figure n'est construite qu'à la première visite de son chapitre. */
{
const K = window.K, L = window.L, C = window.C, $ = K.$, $$ = K.$$;
const GR = { A: 'L’arbre', B: 'Les paliers', C: 'Lier en rotation', D: 'Visser et arrêter', E: 'Étancher et graisser', F: 'Entraîner', G: 'Assembler' };
const V = $$('.view'), ch = V.filter(v => v.dataset.g), fin = V.filter(v => !v.dataset.g && v.id !== 'accueil'), suite = [...ch, ...fin];
const lien = (v, n) => `<a href="#${v.id}">${n ? `<small>${n}</small>` : ''}${v.dataset.title}</a>`;

/* sommaire : une tranche par lettre, comme les onglets d'un catalogue */
$('#cote').innerHTML = `<ul><li>${lien($('#accueil'))}</li></ul>` + Object.keys(GR).map(g => `<div class="gr"><span aria-hidden="true">${g}</span><p>${GR[g]}</p><ul>${ch.filter(v => v.dataset.g === g).map(v => `<li>${lien(v, ch.indexOf(v) + 1)}</li>`).join('')}</ul></div>`).join('') + `<ul class="fin">${fin.map(v => `<li>${lien(v)}</li>`).join('')}</ul>`;

/* en-tête et pied de chaque page */
suite.forEach((v, i) => {
  const w = $('.tete .wrap', v), g = v.dataset.g, a = suite[i - 1], b = suite[i + 1];
  w.insertAdjacentHTML('afterbegin', `<p class="nu">${g ? `<i>${g}</i>${GR[g]}, page ${i + 1} sur ${ch.length}` : 'Pour retrouver vite'}</p>`);
  $('h1', v).tabIndex = -1;
  v.lastElementChild.insertAdjacentHTML('beforeend', `<nav class="pn" aria-label="Page précédente et page suivante">${a ? `<a href="#${a.id}"><small>Avant</small>${a.dataset.title}</a>` : `<a href="#accueil"><small>Retour</small>Accueil du module</a>`}${b ? `<a href="#${b.id}"><small>Ensuite</small>${b.dataset.title}</a>` : ''}</nav>`);
});

/* tuiles : la même coupe, recadrée sur ce que la page explique */
C.tuiles = h => {
  h.innerHTML = Object.keys(GR).map(g => `<div class="ran"><h2><i>${g}</i>${GR[g]}</h2><ul>${ch.filter(v => v.dataset.g === g).map(v => `<li><a href="#${v.id}"><span class="vg" data-v="${v.id}"></span><b>${v.dataset.title}</b><small>${v.dataset.desc}</small></a></li>`).join('')}</ul></div>`).join('');
  $$('.vg', h).forEach(s => K.safe('vignette ' + s.dataset.v, () => { const f = C.VG[s.dataset.v]; if (typeof f === 'function') f(s); else L.coupe(s, Object.assign({ label: '' }, f)); $$('svg', s).forEach(e => { e.setAttribute('aria-hidden', 'true'); e.removeAttribute('role'); e.removeAttribute('aria-label'); }); }));
};

/* navigation */
const cote = $('#cote'), som = $('#som'), voile = $('#voile'), ou = $('#ou');
const menu = o => { cote.classList.toggle('ouvert', o); voile.hidden = !o; som.setAttribute('aria-expanded', o); };
som.addEventListener('click', () => { const o = !cote.classList.contains('ouvert'); menu(o); if (o) { const a = $('a[aria-current]', cote); if (a) a.scrollIntoView({ block: 'center' }); } });
voile.addEventListener('click', () => menu(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && cote.classList.contains('ouvert')) { menu(false); som.focus(); } });
const monte = v => $$('[data-fig]', v).forEach(h => { if (h._m) return; h._m = 1; const f = C[h.dataset.fig]; if (!f) console.error('figure absente : ' + h.dataset.fig); else K.safe(h.dataset.fig, () => f(h)); });
let prem = true;
const va = () => {
  const id = decodeURIComponent(location.hash.slice(1)) || 'accueil', e = document.getElementById(id), v = (e && e.closest('.view')) || $('#accueil');
  V.forEach(x => x.classList.toggle('on', x === v)); const bt = $('#boot'); if (bt) bt.remove();
  $$('a', cote).forEach(a => { if (a.getAttribute('href') === '#' + v.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  ou.textContent = v.dataset.g ? v.dataset.g + ' · ' + GR[v.dataset.g] : ''; document.title = (v.id === 'accueil' ? '' : v.dataset.title + ' · ') + 'Composants mécaniques';
  menu(false); monte(v);
  if (e && e !== v && v.contains(e)) e.scrollIntoView(); else if (!prem) { scrollTo(0, 0); const t = $('h1', v); if (t) t.focus({ preventScroll: true }); }
  prem = false;
};
addEventListener('hashchange', va); va();
}
