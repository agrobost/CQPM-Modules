/* page.js — onglets, lettres expliquées au toucher, mémo, exercices */
{
const K = window.K, D = window.D, L = window.L, U = window.U, MX = window.MX, { $, $$, esc } = K, inl = MX.inl;
const rd = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, wr = (k, v) => { try { if (v) localStorage.setItem(k, JSON.stringify(v)); else localStorage.removeItem(k); } catch (e) {} };

/* ---------- onglets ---------- */
const tabs = $$('.tabs [role=tab]'), names = tabs.map(t => t.getAttribute('href').slice(1)), panels = names.map(n => document.getElementById('p-' + n));
const extra = { panorama: ['missions'], contraintes: ['nrj'], compression: ['home'], traction: ['attaches'], belleville: ['tbel'], dimensionner: ['chercheur', 'atelier'], dessiner: ['plan', 'rep'], montage: ['montage'] }, open = {};
$$('table.stack').forEach(t => { const h = $$('thead th', t).map(x => x.textContent); $$('tbody tr', t).forEach(r => [...r.children].forEach((d, i) => { d.dataset.l = h[i] || ''; })); });
/* l'onglet Types de ressorts contient six pages : l'adresse de chacune, #compression par exemple, ouvre l'onglet sur le bon ressort */
const TY = $$('.ty [role=tab]'), types = TY.map(t => t.getAttribute('href').slice(1)); let type = rd('ressorts-type'); if (!types.includes(type)) type = types[0];
const init = n => { if (open[n]) return; open[n] = 1; if (n === 'types') { K.safe(n, () => L.vignettes($$('.ty canvas').map(c => [c.dataset.k, c]))); return; } const p = document.getElementById('p-' + n); $$('[data-lab]', p).forEach(h => { const f = L[h.dataset.lab]; if (f) K.safe(h.dataset.lab, () => f(h)); else console.warn('figure absente', h.dataset.lab); }); (extra[n] || []).forEach(x => L[x] && K.safe(x, L[x])); if (own[n]) K.safe(n, own[n]); K.safe('réglages', () => put(p)); };
let cur = '';
const show = (name, scroll) => {
  if (types.includes(name)) { type = name; wr('ressorts-type', type); name = 'types'; } else if (!names.includes(name)) name = 'panorama';
  const page = name === 'types' ? type : name, ch = page !== cur; cur = page;
  tabs.forEach((t, i) => { const on = names[i] === name; t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; if (on) { const w = t.parentElement; w.scrollLeft = Math.max(0, t.offsetLeft - (w.clientWidth - t.offsetWidth) / 2); } });
  panels.forEach((p, i) => { p.hidden = names[i] !== name; });
  if (name === 'types') { TY.forEach((t, i) => { const on = types[i] === type; t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; document.getElementById('p-' + types[i]).hidden = !on; }); init('types'); }
  tipOff(); init(page); if (ch) K.views.forEach(v => { v.dirty = true; });
  if (scroll) { const y = $('.top').offsetHeight; if (scrollY > y) scrollTo(0, y); }
};
const go = (tab, id) => { if (location.hash !== '#' + tab) history.pushState(null, '', '#' + tab); show(tab, !id); if (id) requestAnimationFrame(() => { const e = document.getElementById(id); if (e) e.scrollIntoView(); }); };
addEventListener('hashchange', () => show(location.hash.slice(1), true)); addEventListener('popstate', () => { const n = location.hash.slice(1) || 'panorama'; if (n !== cur) show(n, true); });
const fleches = (box, T, N) => box.addEventListener('keydown', e => { const i = T.indexOf(document.activeElement); if (i < 0 || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return; e.preventDefault(); const j = (i + (e.key === 'ArrowRight' ? 1 : T.length - 1)) % T.length; T[j].focus(); location.hash = N[j]; }); fleches($('.tabs'), tabs, names); fleches($('.ty'), TY, types);
/* page précédente, page suivante : les six ressorts se suivent dans leur onglet */
{ const suite = names.flatMap(n => (n === 'types' ? types : [n])), nom = n => esc((types.includes(n) ? TY[types.indexOf(n)] : tabs[names.indexOf(n)]).textContent.trim()); suite.forEach((n, i) => { const b = document.createElement('nav'); b.className = 'pn wrap'; b.setAttribute('aria-label', 'Pages voisines'); b.innerHTML = (i > 0 ? `<a href="#${suite[i - 1]}">← ${nom(suite[i - 1])}</a>` : '<span></span>') + (i < suite.length - 1 ? `<a href="#${suite[i + 1]}">${nom(suite[i + 1])} →</a>` : ''); document.getElementById('p-' + n).appendChild(b); }); }

/* ---------- lettres : définition au toucher ---------- */
const tip = $('#symtip'); let tipFor = null; const tipOff = () => { tip.hidden = true; if (tipFor && tipFor.classList) tipFor.classList.remove('on'); tipFor = null; };
const tipAt = (el, html, cls) => { tipOff(); tipFor = el; tip.className = cls; tip.innerHTML = html; tip.hidden = false; const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight, W = document.documentElement.clientWidth; let x = cls ? r.left : r.left + r.width / 2 - w / 2, y = r.bottom + 6; x = Math.max(12, Math.min(W - w - 12, x)); if (y + h > innerHeight - 8 && r.top - h - 6 > 50) y = r.top - h - 6; tip.style.left = x + scrollX + 'px'; tip.style.top = y + scrollY + 'px'; };
/* une lettre : sa définition ; une formule : celle de toutes ses lettres, avec le sens propre à la fiche s'il y en a un */
const tipOn = el => { const S = MX.SY[el.dataset.k]; if (S) tipAt(el, `<b>${MX.parse(S.m)}</b>${inl(S.d)}${S.u ? ', en ' + S.u : ', sans unité'}. ${S.p ? inl(S.p) : ''}`, ''); };
const tipEq = el => { const L = el.closest('.fm,.mg'), own = {}; if (L) $$('.let dt .sy', L).forEach(s => { const k = s.dataset.k, t = s.closest('div').querySelector('dd').firstChild.textContent.replace(/\u00a0$/, ''); if (t !== MX.SH[k]) own[k] = t; }); const ks = MX.ord($$('.sy', el).map(s => s.dataset.k)).filter(k => MX.SY[k]); if (!ks.length) return; tipAt(el, MX.leg(ks, Object.fromEntries(ks.map(k => [k, own[k] || MX.SY[k].d])), ' un'), 'eqt'); el.classList.add('on'); };
document.addEventListener('click', e => {
  const j = e.target.closest('[data-j]'); if (j) { const t = document.getElementById(j.dataset.j); if (t) { const d = t.nextElementSibling; if (d && d.tagName === 'DETAILS') d.open = true; t.scrollIntoView({ behavior: K.reduce ? 'auto' : 'smooth' }); } return; }
  const g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); const [a, b] = g.dataset.go.split(':'); go(a, b); return; }
  const q = e.target.closest('.eq'); if (q) { if (tipFor === q) tipOff(); else tipEq(q); return; }
  const s = e.target.closest('.sy'); if (s && !s.closest('button,summary,a,#symtip,.sym dt')) { if (s.closest('label')) e.preventDefault(); if (tipFor === s) tipOff(); else tipOn(s); return; }
  if (!tip.hidden && !e.target.closest('#symtip')) tipOff();
});
addEventListener('keydown', e => { if (e.key === 'Escape') tipOff(); }); addEventListener('resize', tipOff);

/* ---------- mémo : une famille à la fois, ou toutes ---------- */
const memo = () => { const N = [['*', 'Toutes'], ...MX.GR.map(G => [G.g, G.n])], b = $('#m-nav'); let v = rd('ressorts-memo'); if (!N.some(x => x[0] === v)) v = innerWidth < 700 ? 'raideur' : '*'; b.innerHTML = N.map(([k, t]) => `<button type="button" class="chip" data-m="${k}">${t}</button>`).join(''); const set = k => { wr('ressorts-memo', k); $$('button', b).forEach(x => { const on = x.dataset.m === k; x.setAttribute('aria-pressed', on); if (on) b.scrollLeft = Math.max(0, x.offsetLeft - b.offsetLeft - (b.clientWidth - x.offsetWidth) / 2); }); $$('#m-form .mg').forEach(g => { g.hidden = k !== '*' && g.dataset.g !== k; }); }; b.addEventListener('click', e => { const x = e.target.closest('[data-m]'); if (x) set(x.dataset.m); }); set(v); };

/* ---------- exercices ---------- */
const CAT = [['raideur', 'Raideur et énergie'], ['compression', 'Compression'], ['traction', 'Traction'], ['torsion', 'Torsion'], ['lames', 'Lames'], ['belleville', 'Belleville'], ['verif', 'Vérifications'], ['projet', 'Projet']];
const exos = () => {
  const box = $('#ex-list'), nav = $('#ex-nav'), KX = 'ressorts-exercices'; let st = Object.assign({ ok: {}, e: {}, f: '*' }, rd(KX)); const save = () => wr(KX, st), cnt = {};
  const score = () => { const n = D.X.filter(x => st.ok[x.t]).length; $('#ex-score').textContent = n ? `${n} exercice${n > 1 ? 's' : ''} réussi${n > 1 ? 's' : ''} sur ${D.X.length}` : `${D.X.length} exercices`; $('#ex-reset').hidden = !n && !Object.values(st.e).some(e => (e.v || []).some(t => t)); nav.innerHTML = `<button type="button" class="chip" data-f="*" aria-pressed="${st.f === '*'}">Tous</button>` + CAT.map(([k, t]) => { const X = D.X.filter(x => x.c === k), o = X.filter(x => st.ok[x.t]).length; return `<button type="button" class="chip" data-f="${k}" aria-pressed="${st.f === k}">${t}<span class="cnt">${o ? o + '/' : ''}${X.length}</span></button>`; }).join(''); };
  const filt = () => $$('.exo', box).forEach(d => { d.hidden = st.f !== '*' && d.dataset.c !== st.f; });
  const make = (x, i, d) => {
    const build = neuf => { const m = !neuf && st.e[x.t], g = m && m.g && m.g.a && m.g.a.length ? m.g : x.g(); if (neuf) delete st.e[x.t]; d.classList.toggle('fini', !!st.ok[x.t]);
      d.innerHTML = `<p class="exh"><span>${CAT.find(c => c[0] === x.c)[1]} · ${cnt[x.t]}</span></p><h3>${x.t}</h3><p>${inl(g.q)}</p><form novalidate><div class="anss">${g.a.map((a, k) => `<div class="ans"><label for="x${i}-${k}">${inl(a[0])}</label><input id="x${i}-${k}" inputmode="decimal" autocomplete="off"><span class="un">${a[2]}</span></div>`).join('')}</div><div class="exa"><button type="submit" class="bt p">Vérifier</button><button type="button" class="bt" data-a="h">Indice</button><button type="button" class="bt" data-a="n">Autres valeurs</button></div><p class="fb" aria-live="polite"></p></form><div class="hint2" hidden>${inl(g.h)}</div><details class="sol"><summary>Corrigé pas à pas</summary><ol class="stp">${g.s.map(t => `<li>${inl(t)}</li>`).join('')}</ol></details>`;
      const I = $$('input', d), fb = $('.fb', d); I.forEach((f, k) => { if (m && m.v && m.v[k]) f.value = m.v[k]; f.addEventListener('input', () => { f.classList.remove('ok', 'ko'); st.e[x.t] = { g, v: I.map(q => q.value) }; save(); score(); }); });
      $('form', d).addEventListener('submit', e => { e.preventDefault(); let ok = 0, vide = 0; g.a.forEach((a, k) => { const t = I[k].value.replace(/[\s\u202f\u00a0]/g, '').replace(',', '.'), v = parseFloat(t); I[k].classList.remove('ok', 'ko'); if (t === '' || isNaN(v)) { vide++; return; } const b = Math.abs(v - a[1]) <= Math.abs(a[1]) * .03 + 1e-9; I[k].classList.add(b ? 'ok' : 'ko'); if (b) ok++; }); const n = g.a.length; fb.className = 'fb ' + (ok === n ? 'good' : vide === n ? '' : 'bad'); if (ok === n) { fb.innerHTML = '<b>Exact.</b> « Autres valeurs » relance le calcul avec d’autres données.'; if (!st.ok[x.t]) { st.ok[x.t] = 1; save(); d.classList.add('fini'); score(); } } else if (vide === n) fb.textContent = 'Entrez au moins un résultat.'; else fb.innerHTML = `<b>${ok} résultat${ok > 1 ? 's' : ''} exact${ok > 1 ? 's' : ''} sur ${n}.</b> ${vide ? 'Complétez les autres champs.' : 'Contrôlez les unités, puis ouvrez l’indice ou le corrigé.'}`; });
      $('[data-a=h]', d).addEventListener('click', () => { const h = $('.hint2', d); h.hidden = !h.hidden; }); $('[data-a=n]', d).addEventListener('click', () => { build(true); save(); }); if (!m) { st.e[x.t] = { g, v: [] }; } }; build(); };
  D.X.forEach((x, i) => { cnt[x.t] = D.X.slice(0, i + 1).filter(y => y.c === x.c).length; const d = U.el('div', 'exo', '', box); d.dataset.c = x.c; make(x, i, d); }); save(); score(); filt();
  nav.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; st.f = b.dataset.f; save(); score(); filt(); });
  $('#ex-reset').addEventListener('click', () => { st = { ok: {}, e: {}, f: st.f }; box.innerHTML = ''; D.X.forEach((x, i) => { const d = U.el('div', 'exo', '', box); d.dataset.c = x.c; make(x, i, d); }); save(); score(); filt(); });
};

const own = { memo, exercices: exos };

/* réglages touchés par l'utilisateur : remis en place si une nouvelle version recharge la page */
const kept = {}, put = p => { for (const id in kept) { const e = document.getElementById(id); if (e && p.contains(e) && e.value !== kept[id]) { e.value = kept[id]; e.dispatchEvent(new Event('input', { bubbles: true })); } } }, hot = self.claude && self.claude.hot;
if (hot && hot.snapshot) document.addEventListener('input', e => { const t = e.target; if (e.isTrusted && t.id && !/^(x\d|at-|fd-)/.test(t.id)) { kept[t.id] = t.value; K.safe('réglages', () => hot.snapshot(() => ({ v: kept }))); } }, true);
show(location.hash.slice(1), false);
if (hot && hot.ready) K.safe('réglages', () => hot.ready(d => { Object.assign(kept, d && d.v); const p = document.getElementById('p-' + cur); if (p) put(p); }));
if (document.fonts && document.fonts.load) Promise.all(['600 15px "IBM Plex Sans"', '600 20px "Barlow Semi Condensed"', '400 15px "IBM Plex Sans"'].map(f => document.fonts.load(f))).then(() => K.views.forEach(v => { v.dirty = true; })).catch(() => {});
}
