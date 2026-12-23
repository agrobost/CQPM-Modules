/* projet.js — « Mon projet » : la feuille que l'élève remplit pour son propre dossier. Tout reste dans son navigateur. */
{
const CLE = 'besoin-solution-projet', { $, $$, txt } = K, vide = () => ({ nom: '', client: '', util: '', chef: '', qui: '', quoi: '', but: '', f: [{ g: 'P', t: '', k: '', n: '', l: '', x: 'F1' }, { g: 'C', t: '', k: '', n: '', l: '', x: 'F1' }], ok: {} });
let D = vide(); try { D = { ...D, ...JSON.parse(localStorage.getItem(CLE) || '{}') }; } catch (e) {} const garde = () => { try { localStorage.setItem(CLE, JSON.stringify(D)); } catch (e) {} };
const at = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const codes = () => { const n = { P: 0, C: 0 }; return D.f.map(f => 'F' + f.g + ++n[f.g]); };
const phrase = () => { const p = (v, d) => (v.trim() ? `<b>${at(v.trim())}</b>` : `<i>${d}</i>`); return `Le produit rend service ${p(D.qui, 'à qui ?')}, en agissant ${p(D.quoi, 'sur quoi ?')}, pour ${p(D.but, 'dans quel but ?')}.`; };
const texte = () => { const c = codes(), T = CHAPITRES.flatMap(x => x.dossier.map((d, i) => [d, D.ok[x.id + i]])); return `${D.nom || 'Mon projet'}\n\nClient : ${D.client}\nUtilisateur : ${D.util}\nChef de projet : ${D.chef}\n\nBESOIN\nLe produit rend service ${D.qui || '…'}, en agissant ${D.quoi || '…'}, pour ${D.but || '…'}.\n\nFONCTIONS\n${D.f.map((f, i) => `${c[i]} : ${f.t || '…'}\n   Critère : ${f.k || '…'} | Niveau : ${f.n || '…'} | Limite : ${f.l || '…'} | Flexibilité : ${f.x}`).join('\n')}\n\nPRÊT\n${T.filter(t => t[1]).map(t => '- ' + t[0]).join('\n') || 'rien pour l’instant'}\n\nÀ PRÉPARER\n${T.filter(t => !t[1]).map(t => '- ' + t[0]).join('\n')}`; };
const ch = (k, l, ex) => `<label>${l}<input data-k="${k}" value="${at(D[k])}" placeholder="${ex}" autocomplete="off"></label>`;

window.projet = main => {
  main.className = 'projet';
  main.innerHTML = `<div class="cadre"><h1 tabindex="-1">Mon projet</h1><p class="chapo">${txt('Remplis cette feuille pour ton propre dossier. Les exemples en gris viennent de la lampe de poche du cours. Tout est gardé dans ce navigateur, sur cet appareil : personne d’autre ne le voit.')}</p>
  <section><h2>Le projet et ses acteurs</h2><div class="champs">${ch('nom', 'Nom du projet', 'Lampe pour les coupures de courant')}${ch('client', 'Client', 'Un magasin de bricolage')}${ch('util', 'Utilisateur final', 'Une personne chez elle')}${ch('chef', 'Chef de projet qui valide', 'Mon tuteur')}</div></section>
  <section><h2>Le besoin</h2><div class="champs trois">${ch('qui', 'À qui rend-il service ?', 'à une personne chez elle')}${ch('quoi', 'Sur quoi agit-il ?', 'sur la zone sombre')}${ch('but', 'Pour quoi faire ?', 'se déplacer sans danger')}</div><p class="phrase" id="ph"></p></section>
  <section><h2>Les fonctions</h2><p class="note">${txt('Un verbe à l’infinitif et un complément, sans solution. Les numéros se font tout seuls.')}</p><div id="fx"></div><div class="btns nonimp"><button class="btn" data-plus="P">Ajouter une principale</button><button class="btn" data-plus="C">Ajouter une contrainte</button></div></section>
  <section><h2>Ce que je garde pour mon rapport</h2><p class="note">${txt('Une liste pour t’organiser, chapitre par chapitre. Coche ce qui est prêt.')}</p>${CHAPITRES.map((c, k) => `<fieldset class="ck"><legend>${k + 1}. <a href="#${c.id}">${c.t}</a></legend>${c.dossier.map((d, i) => `<label><input type="checkbox" data-ok="${c.id + i}"${D.ok[c.id + i] ? ' checked' : ''}><span>${txt(d)}</span></label>`).join('')}</fieldset>`).join('')}</section>
  <div class="btns nonimp"><button class="btn plein" id="cop">Copier le texte</button><button class="btn" id="imp">Imprimer ou PDF</button><button class="btn" id="eff">Tout effacer</button></div><p id="dit" role="status"></p></div>`;
  const fx = $('#fx', main), maj = () => { $('#ph', main).innerHTML = phrase(); }, lignes = () => { const c = codes(); fx.innerHTML = D.f.map((f, i) => `<fieldset class="fx" style="--c:var(--${f.g === 'P' ? 'fp' : 'fc'})"><legend><b class="code ${f.g === 'P' ? 'fp' : 'fc'}">${c[i]}</b></legend><label class="l">Fonction<input data-f="${i}" data-c="t" value="${at(f.t)}" placeholder="${f.g === 'P' ? 'Permettre à la personne d’éclairer une zone sombre' : 'Tenir dans une main'}"></label><label>Critère<input data-f="${i}" data-c="k" value="${at(f.k)}" placeholder="${f.g === 'P' ? 'Lumière reçue à 2 m' : 'Masse'}"></label><label>Niveau<input data-f="${i}" data-c="n" value="${at(f.n)}" placeholder="${f.g === 'P' ? '30 lux au moins' : '100 g au plus'}"></label><label>Limite<input data-f="${i}" data-c="l" value="${at(f.l)}" placeholder="${f.g === 'P' ? '20 lux' : '130 g'}"></label><label>Flexibilité<select data-f="${i}" data-c="x">${['F0', 'F1', 'F2', 'F3'].map(x => `<option${x === f.x ? ' selected' : ''}>${x}</option>`).join('')}</select></label><button class="btn nonimp" data-moins="${i}" aria-label="Supprimer ${c[i]}">Supprimer</button></fieldset>`).join(''); };
  lignes(); maj();
  main.oninput = e => { const t = e.target; if (t.dataset.k) D[t.dataset.k] = t.value; else if (t.dataset.f) D.f[t.dataset.f][t.dataset.c] = t.value; else if (t.dataset.ok) D.ok[t.dataset.ok] = t.checked; garde(); maj(); };
  let sur = 0; main.onclick = e => {
    const p = e.target.closest('[data-plus]'), m = e.target.closest('[data-moins]'), dit = $('#dit', main);
    if (p) { D.f.push({ g: p.dataset.plus, t: '', k: '', n: '', l: '', x: 'F1' }); garde(); lignes(); $(`[data-f="${D.f.length - 1}"]`, fx).focus(); }
    else if (m) { D.f.splice(+m.dataset.moins, 1); garde(); lignes(); $('[data-plus]', main).focus(); }
    else if (e.target.id === 'cop') { const ok = () => { dit.textContent = 'Copié. Colle-le dans ton rapport ou dans un message.'; }, zone = () => { dit.innerHTML = '<textarea readonly rows="10" aria-label="Texte à copier"></textarea>'; const z = $('textarea', dit); z.value = texte(); z.select(); }; if (navigator.clipboard) navigator.clipboard.writeText(texte()).then(ok, zone); else zone(); }
    else if (e.target.id === 'imp') print();
    else if (e.target.id === 'eff') { if (!sur) { sur = 1; e.target.textContent = 'Confirmer : tout effacer'; } else { D = vide(); garde(); projet(main); } }
  };
  return () => { main.oninput = main.onclick = null; };
};
}
