/* liste.js — la page « La liste » : ce qu'il faut rapporter du stage, période par période et geste par geste.
   Une case cochée est gardée dans le navigateur, sous la clé rapport-oral-liste : { c: [clés cochées], d1, d2: premier jour de chaque période }.
   La clé d'une case est son nom court (premier mot de la ligne ci-dessous). Ne la change pas : les cases cochées en dépendent. Le texte, lui, peut changer.
   À l'impression, la page devient une feuille recto verso, sans menu ni bandeau. */
{
const { $, $$, txt, geste } = K, CLE = 'rapport-oral-liste';

/* un bloc : id, titre, semaine de la première période (0 = avant ; 'b' = début de la deuxième période ; '' = sans date), compétences, phrase, puis les gestes : [clé, texte] */
const LISTE = [
  { id: 'avant', t: 'Avant le premier jour', s: 0, cc: [], r: 'Une soirée suffit, et la première semaine sert vraiment à comprendre.',
    a: [['carnet', 'Un carnet à spirale, un réglet de 15 cm et un feutre'], ['dossiers', 'Huit dossiers vides sur ton ordinateur, un par compétence, plus photos et oral']],
    n: [['produits', 'Ce que l’entreprise fabrique, pour qui, en quelles quantités'], ['six', 'Les six compétences, sur la première page du carnet']],
    d: [['centre', 'Au centre : la date de remise, la longueur du rapport, la durée de l’oral'], ['signataire', 'À l’entreprise : qui peut signer tes validations']] },
  { id: 's1', t: 'Semaine 1 : comprendre', s: 1, cc: ['C1'], r: 'Tu découvres tout. C’est la seule semaine où tes yeux sont neufs.',
    n: [['mots', 'Les mots exacts de la personne qui a le problème, entre guillemets'], ['usage', 'Qui s’en sert, combien de fois par jour, dans quelles conditions'], ['quantites', 'Les quantités par an et la durée de vie attendue'], ['interdits', 'Ce qu’on n’a pas le droit de changer, et pourquoi']],
    p: [['place', 'Le produit actuel à sa place, vu de loin'], ['contacts', 'Chaque endroit où il touche autre chose : fixation, câble, main'], ['usure', 'L’usure ou le défaut, de près, avec le réglet']],
    d: [['origine', 'La demande d’origine : courriel, fiche ou bon de travail'], ['plans', 'Les plans existants et les normes déjà suivies'], ['droit', 'Ce que tu as le droit de photographier et d’emporter']],
    v: [['sujet', 'Ton sujet, écrit en une phrase'], ['reformule', 'Le besoin reformulé, par la personne qui l’a exprimé']] },
  { id: 's2', t: 'Semaine 2 : écrire le besoin', s: 2, cc: ['C1', 'C2'], r: 'Les fonctions, puis le cahier des charges.',
    n: [['criteres', 'Chaque fonction, son critère, son niveau, et d’où vient le chiffre'], ['suppose', 'Les chiffres que tu as supposés, marqués « à confirmer »']],
    p: [['tableau', 'Le tableau blanc, avant qu’on l’efface'], ['mesure', 'La mesure que tu fais sur place, avec l’appareil visible']],
    d: [['plantype', 'Le plan type du cahier des charges de l’entreprise'], ['charte', 'La charte graphique et le modèle de document'], ['ancien', 'Un ancien cahier des charges, pour voir le niveau attendu']],
    v: [['fonctions', 'L’analyse fonctionnelle, par le chef de projet'], ['cdc', 'Le cahier des charges, signé et daté']] },
  { id: 's3', t: 'Semaine 3 : chercher des solutions', s: 3, cc: ['C3'], r: 'Garde aussi ce que tu écartes : c’est lui qui prouve que tu as choisi.',
    n: [['idees', 'Toutes les idées, même mauvaises, avec la raison du refus'], ['avis', 'Les avis de l’atelier : qui, quand, quoi'], ['decisif', 'Le critère qui a fait la différence']],
    p: [['croquis', 'Tes croquis, et tes maquettes en carton ou imprimées'], ['commerce', 'Les produits du commerce que tu as comparés']],
    d: [['devis', 'Deux ou trois devis, ou au moins un ordre de prix'], ['fabricable', 'Un avis à la fabrication et au montage, avant de choisir']],
    v: [['choix', 'La solution choisie, avec le tableau de comparaison'], ['avantprojet', 'Le dossier d’avant-projet']] },
  { id: 's4', t: 'Semaine 4 : concevoir', s: 4, cc: ['C4'], r: 'La plus grosse part du rapport. Chaque version compte.',
    n: [['hypotheses', 'Chaque hypothèse de calcul et sa source : catalogue, norme, mesure'], ['versions', 'Ce qui change d’une version à l’autre, et pourquoi'], ['erreurs', 'Les erreurs que la maquette t’a montrées']],
    p: [['captures', 'La maquette à chaque étape, sur fond blanc, sans les menus'], ['simulation', 'Les simulations avec leur échelle, leurs appuis et leur maillage'], ['objet', 'La pièce imprimée ou usinée : en main, puis montée']],
    d: [['relecture', 'Une relecture du plan par quelqu’un de l’atelier'], ['specialiste', 'L’avis du calculateur ou du spécialiste des matériaux'], ['savoirfaire', 'Les tolérances que l’atelier sait vraiment tenir']],
    v: [['dossierplans', 'Les plans et la nomenclature, avec le visa dans le cartouche']] },
  { id: 's5', t: 'Semaine 5 : qualité, coût, environnement', s: 5, cc: ['C5'], r: 'On y pense trop tard. Ces chiffres sont faciles à prendre sur place, et introuvables après.',
    n: [['masses', 'La masse et la matière de chaque pièce'], ['prix', 'Le prix de chaque pièce, avec la quantité qui va avec'], ['normes', 'Les normes appliquées, avec leur année']],
    p: [['controle', 'Le contrôle d’une pièce : l’appareil, la cote, la valeur lue']],
    d: [['amdec', 'Le modèle d’AMDEC ou de plan de contrôle de l’entreprise'], ['matiere', 'D’où vient la matière, et ce que deviennent les chutes'], ['anglais', 'Un document technique en anglais, lié à ton sujet']],
    v: [['risques', 'La liste des risques, relue à plusieurs']] },
  { id: 'vendredi', t: 'Chaque vendredi', s: '', cc: ['C6'], r: 'Une heure, toujours la même. C’est elle qui écrit la partie planning à ta place.',
    n: [['heures', 'Les jours passés et ce qui reste à faire, tâche par tâche'], ['retards', 'Chaque retard : sa cause, son effet, la décision prise']],
    p: [['planning', 'Le planning tel qu’il est ce jour-là, même en retard'], ['ranger', 'Range et nomme les photos de la semaine']],
    d: [['tuteur', 'Dix minutes à ton tuteur, avec une question précise'], ['animer', 'Une fois : animer dix minutes d’une vraie réunion']],
    v: [['jalons', 'Le planning, chaque fois qu’une date change'], ['cr', 'Tes comptes rendus : envoyés le jour même, sans objection']] },
  { id: 'fin', t: 'Avant de partir', s: '', cc: [], r: 'Après, il faut déranger quelqu’un pour chaque détail.',
    n: [['noms', 'Le nom exact et la fonction de chaque personne qui t’a aidé'], ['suite', 'Ce qui reste à faire, et qui le reprend']],
    p: [['equipe', 'Ton poste, la pièce finie et l’équipe, avec leur accord']],
    d: [['autorisation', 'L’autorisation écrite de montrer les plans et les photos'], ['aviscentre', 'L’avis de l’entreprise pour le centre : qui l’écrit, pour quand'], ['ecrire', 'Le droit d’écrire à quelqu’un pendant la rédaction']],
    v: [['sortie', 'La liste des documents que tu emportes'], ['cinq', 'Tes cinq validations : chacune a un nom, une date et une trace']] },
  { id: 'suite', t: 'Si tu reviens : fabriquer, essayer, corriger', s: 'b', cc: ['C4', 'C5'], r: 'La deuxième période est précieuse : tu compares enfin ce que tu avais prévu à ce qui arrive.',
    n: [['ecarts', 'Chaque mesure, à côté du niveau demandé'], ['coutreel', 'Le coût réel, à côté du coût prévu'], ['autrement', 'Ce que tu ferais autrement']],
    p: [['essai', 'L’essai en cours, avec ses conditions visibles'], ['apres', 'La pièce après l’essai : intacte, usée ou cassée']],
    d: [['retour', 'L’avis des utilisateurs, avec leurs mots'], ['lecteur', 'Une relecture par quelqu’un qui ne connaît pas le sujet']],
    v: [['revb', 'La révision B du plan, si tu as corrigé la pièce'], ['confidentiel', 'Les pages sensibles, avant d’envoyer le rapport']] }
];
const ORDRE = ['a', 'n', 'p', 'd', 'v'], cles = LISTE.flatMap(B => ORDRE.flatMap(g => (B[g] || []).map(x => B.id + '.' + x[0])));
window.LISTE = LISTE;

const lit = () => { try { const o = JSON.parse(localStorage.getItem(CLE)) || {}; return { c: new Set(o.c || []), d1: o.d1 || '', d2: o.d2 || '' }; } catch (e) { return { c: new Set(), d1: '', d2: '' }; } };
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
/* « semaine du 1er mars » : k semaines après la date iso */
const semaine = (iso, k) => { const d = new Date(iso + 'T12:00:00'); if (isNaN(d)) return ''; d.setDate(d.getDate() + 7 * k); return `Semaine du ${d.getDate() === 1 ? '1er' : d.getDate()} ${MOIS[d.getMonth()]}`; };

window.pageListe = main => {
  const E = lit(); let reste = false;
  const garde = () => { try { localStorage.setItem(CLE, JSON.stringify({ c: [...E.c], d1: E.d1, d2: E.d2 })); } catch (e) {} };
  const quand = B => (B.s > 0 && E.d1 ? semaine(E.d1, B.s - 1) : B.s === 'b' && E.d2 ? semaine(E.d2, 0) : '');
  main.className = 'pliste';
  main.innerHTML = `<header class="entete"><div class="cadre">${vignette('liste')}<div><h1 tabindex="-1">La liste à emporter</h1><p class="intro">${txt('Tout ce qu’il faut rapporter du stage pour écrire le rapport et défendre ton travail. Quatre gestes, toujours les mêmes : noter, photographier, demander, faire valider.')}</p><div class="btns"><button class="btn plein" id="l-imp">Imprimer la liste</button><a class="btn" href="#stage">Pourquoi ces quatre gestes</a></div></div></div></header>
  <div class="cadre l-tout"><p class="titre-imp">${txt('La liste à emporter en stage')}</p>
  <div class="l-haut nonimp"><div class="l-bilan"><p id="l-n" role="status"></p><div class="l-j" aria-hidden="true"><i></i></div></div>${K.bascule([['tout', 'Tout'], ['reste', 'Ce qui reste']], 'tout', 'Lignes montrées')}
  <div class="l-dates"><label>${txt('Premier jour du stage')}<input type="date" id="l-d1" value="${E.d1}"></label><label>${txt('Deuxième période, s’il y en a une')}<input type="date" id="l-d2" value="${E.d2}"></label></div></div>
  <div class="l-blocs">${LISTE.map(B => { const G = ORDRE.filter(g => B[g]); return `<section class="l-b" id="s-liste-${B.id}" data-b="${B.id}"><header><h2>${txt(B.t)}</h2>${B.cc.map(c => `<b class="cc">${c}</b>`).join('')}<span class="l-q"></span><p>${txt(B.r)}</p></header><div class="l-g" style="--n:${G.length}">${G.map(g => `<div class="g-${g}">${geste(g)}<ul>${B[g].map(x => { const k = B.id + '.' + x[0]; return `<li><label><input type="checkbox" data-k="${k}"${E.c.has(k) ? ' checked' : ''}><span>${txt(x[1])}</span></label></li>`; }).join('')}</ul></div>`).join('')}</div></section>`; }).join('')}</div>
  <section class="l-gens"><h2>${txt('Les personnes à retrouver')}</h2><p>${txt('Le nom exact, et ce que chacune peut signer ou expliquer.')}</p><table><thead><tr><th style="width:26%">Nom</th><th style="width:22%">Fonction</th><th style="width:28%">Courriel ou téléphone</th><th>Ce qu’elle peut valider</th></tr></thead><tbody>${'<tr><td></td><td></td><td></td><td></td></tr>'.repeat(6)}</tbody></table></section>
  <p class="l-fini" hidden>${txt('Tout est coché. Tu as de quoi écrire le rapport.')}</p>
  <div class="l-pied nonimp"><p class="note">${txt('Les cases et les dates restent dans ce navigateur, sur cet appareil. Pour changer d’appareil, imprime la liste. Le découpage en semaines est une proposition : si ton stage est plus court, garde l’ordre et serre les étapes.')}</p><button class="btn" id="l-vide">Tout décocher</button></div></div>`;
  const compte = () => {
    const n = cles.filter(k => E.c.has(k)).length; $('#l-n').innerHTML = `<b>${n}</b> ${txt(n > 1 ? 'lignes faites' : 'ligne faite')} sur ${cles.length}`; $('.l-j i').style.width = n / cles.length * 100 + '%'; $('#l-vide').hidden = !n; $('.l-blocs').classList.toggle('reste', reste);
    LISTE.forEach(B => { const s = $(`[data-b="${B.id}"]`), I = $$('input', s), f = I.filter(x => x.checked).length; s.classList.toggle('fait', f === I.length); $('.l-q', s).textContent = quand(B); $$('.l-g>div', s).forEach(d => d.classList.toggle('fait', $$('input', d).every(x => x.checked))); });
    $('.l-fini').hidden = !(reste && n === cles.length);
  };
  $('.l-tout', main).addEventListener('change', e => { const i = e.target; if (i.dataset.k) { i.checked ? E.c.add(i.dataset.k) : E.c.delete(i.dataset.k); garde(); compte(); } if (i.id === 'l-d1' || i.id === 'l-d2') { E[i.id.slice(2)] = i.value; garde(); compte(); } });
  $('.seg', main).onclick = e => { const k = e.target.closest('button'); if (!k) return; reste = k.dataset.s === 'reste'; K.presse(main, 'data-s', k.dataset.s); compte(); };
  $('#l-imp').onclick = () => print();
  let sur = 0; $('#l-vide').onclick = e => { const v = e.target; if (!sur) { sur = 1; v.textContent = 'Oui, tout décocher'; setTimeout(() => { sur = 0; if (v.isConnected) v.textContent = 'Tout décocher'; }, 4000); return; } sur = 0; v.textContent = 'Tout décocher'; E.c.clear(); garde(); $$('[data-k]', main).forEach(x => (x.checked = false)); compte(); $('h1', main).focus(); };
  compte();
};
}
