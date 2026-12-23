/* mx.js — écriture des formules, dictionnaire des lettres, fiches de calcul (utilisé par la page et par la construction) */
(function (root) {
const MX = {}, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LET = /[A-Za-zα-ορ-ωΑ-Ω]/, UN = /^[ \u00a0\u202f](N·mm\/rad|N·mm\/°|N·m\/°|N·mm|N·m|N\/mm²|N\/mm|MPa|GPa|g\/mm³|mm²|mm³|mm⁴|mm|Hz|kg|bar|rad|tr\/min|mJ|°C|g|N|J|m|°|%)(?![\wÀ-ÿ·/])/;
const PAR = (l, r, c, x) => `<span class="pg"><svg class="ps" viewBox="0 0 8 40" preserveAspectRatio="none" aria-hidden="true"><path d="${l}" vector-effect="non-scaling-stroke"/></svg><span class="pc">${c}</span><svg class="ps" viewBox="0 0 8 40" preserveAspectRatio="none" aria-hidden="true"><path d="${r}" vector-effect="non-scaling-stroke"/></svg>${x ? `<sup class="px">${x}</sup>` : ''}</span>`;

/* grammaire : {a|b} fraction, √{a} et ∛{a} racines, x_i ou x_{ij} indices, x^2, ⟨a⟩ et ⟦a⟧ grandes parenthèses et crochets, "texte" droit, lettre@contexte */
MX.parse = (s, keys) => {
  let i = 0; s = String(s);
  const until = st => { let h = ''; while (i < s.length && !st.includes(s[i])) h += atom(); return h; };
  const expo = () => { if (s[i] !== '^') return ''; i++; return braced(); };
  const braced = () => { if (s[i] === '{') { i++; const a = until('}'); i++; return a; } return esc(s[i++] || ''); };
  function atom() {
    const c = s[i];
    if (c === '{') { i++; const a = until('|}'); if (s[i] === '|') { i++; const b = until('}'); i++; return `<span class="fr"><span>${a}</span><span>${b}</span></span>`; } i++; return a; }
    if (c === '√' || c === '∛') { i++; const a = braced(); return `<span class="rt">${c === '∛' ? '<sup>3</sup>' : ''}<svg class="rs" viewBox="0 0 12 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 24L3 21L7 38L12 1" vector-effect="non-scaling-stroke"/></svg><span class="rd">${a}</span></span>`; }
    if (c === '⟨') { i++; const a = until('⟩'); i++; return !a.includes('class="fr"') ? '(' + a + ')' : PAR('M7 1Q1 10 1 20T7 39', 'M1 1Q7 10 7 20T1 39', a, expo()); }
    if (c === '⟦') { i++; const a = until('⟧'); i++; return PAR('M7 1H2V39H7', 'M1 1H6V39H1', a, expo()); }
    if (c === '"') { const j = s.indexOf('"', i + 1), t = s.slice(i + 1, j); i = j + 1; return esc(t); }
    if (c === '^') { i++; return '<sup>' + braced() + '</sup>'; }
    if (/\d/.test(c)) { const m = /^\d+(?:[ \u202f\u00a0]\d{3})*(?:,\d+)?/.exec(s.slice(i)); i += m[0].length; let h = m[0].replace(/[ \u00a0]/g, '\u202f'); const u = UN.exec(s.slice(i)); if (u) { i += u[0].length; h += '\u00a0' + u[1]; } return h; }
    if (LET.test(c)) {
      let j = i; while (j < s.length && LET.test(s[j])) j++; let w = s.slice(i, j);
      if (w.length > 1 && w[0] !== 'Δ') { i = j; return esc(w); }
      i = j; let sub = '', ctx = '';
      if (s[i] === '_') { i++; if (s[i] === '{') { const e = s.indexOf('}', i); sub = s.slice(i + 1, e); i = e + 1; } else sub = s[i++]; }
      if (s[i] === '@') { const m = /^@[a-z]+/.exec(s.slice(i)); ctx = m[0]; i += ctx.length; }
      const k = w + sub + ctx; if (keys) keys.push(k);
      return `<span class="sy" data-k="${k}"><i>${w[0] === 'Δ' ? 'Δ' + w.slice(1) : w}</i>${sub ? `<sub>${esc(sub)}</sub>` : ''}</span>`;
    }
    i++; return c === '-' ? '−' : esc(c);
  }
  let h = ''; while (i < s.length) h += atom(); return h;
};
/* version lue : fractions à plat */
MX.txt = s => String(s).replace(/"/g, '').replace(/@[a-z]+/g, '').replace(/\^\{([^}]*)\}/g, '^$1').replace(/_\{([^}]*)\}/g, '$1').replace(/_/g, '').replace(/\{([^{}|]*)\|([^{}|]*)\}/g, '($1)/($2)').replace(/\{([^{}|]*)\|([^{}|]*)\}/g, '($1)/($2)').replace(/[{}]/g, '').replace(/[⟨]/g, '(').replace(/[⟩]/g, ')').replace(/⟦/g, '[').replace(/⟧/g, ']');
/* une égalité en chaîne se coupe avant un signe =, jamais dans un terme */
MX.cut = s => { const o = []; let p = 0, b = 0, q = false; s = String(s); for (let i = 0; i < s.length; i++) { const c = s[i]; if (c === '"') q = !q; if (q) continue; if ('{⟨⟦('.includes(c)) p++; else if ('}⟩⟧)'.includes(c)) p--; else if (!p && i > b && /[ \u00a0]/.test(c) && '=≈≤≥<>'.includes(s[i + 1]) && i + 1 < s.length) { o.push(s.slice(b, i)); b = i + 1; } } o.push(s.slice(b)); return o; };
MX.h = s => { const c = MX.cut(s); return (c.length > 2 ? [c[0] + ' ' + c[1], ...c.slice(2)] : [s]).map(x => '<span class="mx">' + MX.parse(x) + '</span>').join(' '); };
MX.inl = s => String(s).replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u202f').replace(/(\d) (?=(?:N·mm|N·m|N\/mm|MPa|mm|Hz|kg|bar|rad|J|N|°|%)(?![\wÀ-ÿ]))/g, '$1\u00a0').replace(/\$([^$]+)\$(?:[ \u00a0]([=≤≥≈×])[ \u00a0])?/g, (m, a, o) => MX.h(a) + (o ? '\u00a0' + o + '\u00a0' : ''));
MX.eq = s => `<div class="eq" role="math" aria-label="${esc(MX.txt(s))}">${MX.parse(s)}</div>`;

/* ================= DICTIONNAIRE : clé, écriture, sens, unité, complément ================= */
const G = [], SY = MX.SY = {}; let cur;
const grp = t => { cur = { t, k: [] }; G.push(cur); }, d = (m, sens, u, plus) => { const ks = []; MX.parse(m, ks); SY[ks[0]] = { k: ks[0], m, d: sens, u: u || '', p: plus || '', g: cur.t }; cur.k.push(ks[0]); };
grp('Efforts et couples');
d('F', 'effort exercé sur le ressort', 'N', 'Une masse de 1 kg posée sur le ressort y exerce environ 9,81 N.');
d('F_0', 'tension initiale d’un ressort de traction : effort à dépasser pour que les spires se séparent', 'N', 'Elle naît à l’enroulage. Nulle pour un ressort de compression.');
d('F_1', 'effort à la longueur L₁ : la précharge, présente mécanisme au repos', 'N');
d('F_2', 'effort à la longueur L₂, en fin de course', 'N');
d('F_n', 'effort à la longueur mini utilisable Lₙ : le maximum admis par les catalogues', 'N');
d('F_c', 'effort théorique à bloc, quand toutes les spires se touchent', 'N');
d('F_a', 'part de l’effort reprise par le ressort a', 'N'); d('F_b', 'part de l’effort reprise par le ressort b', 'N');
d('ΔF', 'variation d’effort pour un tour de vis de réglage', 'N');
d('C', 'couple appliqué au ressort', 'N·mm', '1 N·m = 1 000 N·mm. Noté M ou T dans les normes.');
d('M_t', 'moment de torsion dans le fil', 'N·mm'); d('M_f', 'moment fléchissant dans le fil ou dans la lame', 'N·mm');
d('P', 'pression', 'MPa', '1 bar = 0,1 MPa = 0,1 N/mm².');
grp('Raideur et énergie');
d('k', 'raideur : effort à ajouter pour chaque millimètre de flèche', 'N/mm', 'Notée R dans les normes et les catalogues, parfois K ou c.');
d('k_a', 'raideur du ressort a', 'N/mm'); d('k_b', 'raideur du ressort b', 'N/mm');
d('k_θ', 'raideur angulaire : couple à ajouter pour chaque degré de rotation', 'N·mm/°', '1 N·mm/° = 57,3 N·mm/rad.');
d('W', 'énergie élastique stockée', 'N·mm', '1 N·mm = 1 mJ. Divisez par 1 000 pour obtenir des joules.');
grp('Longueurs, flèches et angles');
d('s', 'flèche : longueur perdue en compression, gagnée en traction', 'mm', 'Notée f dans le guide des matériaux et dans beaucoup de cours, parfois x ou δ.');
d('s_1', 'flèche à la longueur L₁', 'mm'); d('s_2', 'flèche à la longueur L₂', 'mm');
d('s_a', 'flèche du ressort a', 'mm'); d('s_b', 'flèche du ressort b', 'mm');
d('s_k', 'flèche à partir de laquelle le ressort flambe', 'mm');
d('c', 'course : déplacement entre les deux positions de travail', 'mm');
d('L', 'longueur du ressort sous l’effort F', 'mm');
d('L_0', 'longueur libre, sans aucun effort', 'mm');
d('L_1', 'longueur montée, ressort en précharge', 'mm'); d('L_2', 'longueur en fin de course', 'mm');
d('L_n', 'longueur mini utilisable : en dessous, des spires commencent à se toucher', 'mm');
d('L_c', 'longueur à bloc : toutes les spires se touchent', 'mm');
d('S_a', 'somme des jeux mini à garder entre les spires utiles', 'mm');
d('L_K', 'longueur du corps d’un ressort de traction, spires jointives', 'mm');
d('L_H', 'distance entre l’intérieur d’une boucle et le corps', 'mm', 'Environ Dᵢ pour une boucle allemande.');
d('α', 'angle de rotation d’un ressort à branches', '°');
d('θ', 'angle total de rotation', 'rad', '1 rad = 57,3°. Un tour = 6,283 rad.');
grp('Cotes du fil, du ressort et des lames');
d('d', 'diamètre du fil ou de la barre', 'mm');
d('D', 'diamètre moyen d’enroulement, mesuré au milieu du fil', 'mm', 'C’est toujours lui qui entre dans les formules, jamais Dₑ.');
d('D_e', 'diamètre extérieur du ressort', 'mm', 'Celui qu’on mesure et qu’on compare au logement.');
d('D_i', 'diamètre intérieur du ressort', 'mm', 'Celui qu’on compare à la tige de guidage.');
d('D_α', 'diamètre moyen après une rotation α', 'mm');
d('n', 'nombre de spires utiles : celles qui se déforment', '');
d('n_t', 'nombre total de spires, extrémités comprises', '');
d('w', 'rapport d’enroulement D/d', '', 'De 4 à 12, idéalement 6 à 9. Noté c ou C (« indice ») dans les documents anglo-saxons.');
d('p', 'pas : distance entre deux spires voisines, ressort libre', 'mm');
d('l', 'longueur de fil développée', 'mm'); d('m', 'masse du ressort', 'g');
d('R', 'bras de levier : distance entre l’axe et la ligne d’action de l’effort', 'mm');
d('b', 'largeur de la lame ou du ruban', 'mm'); d('h', 'épaisseur de la lame ou du ruban, dans le sens de la flexion', 'mm');
d('L@lame', 'longueur libre de la lame encastrée, ou distance entre les deux appuis', 'mm');
d('L@ruban', 'longueur active du ruban', 'mm'); d('L@barre', 'longueur de barre entre l’encastrement et le levier', 'mm');
d('n@lame', 'nombre de lames empilées', '');
d('R_n', 'rayon d’enroulement du ruban au repos', 'mm');
d('R_1', 'rayon moyen de la boucle', 'mm'); d('w_1', 'rapport d’enroulement de la boucle', '');
d('D_s', 'diamètre du siège soumis à la pression', 'mm'); d('p_v', 'pas de la vis de réglage', 'mm');
grp('Contraintes et résistance');
d('τ', 'contrainte de cisaillement à la surface du fil tordu', 'MPa', '1 MPa = 1 N/mm².');
d('τ_k', 'contrainte de cisaillement corrigée, à l’intérieur de la spire', 'MPa');
d('τ_c', 'contrainte de cisaillement à bloc', 'MPa');
d('τ_1', 'contrainte corrigée à la longueur L₁', 'MPa'); d('τ_2', 'contrainte corrigée à la longueur L₂', 'MPa');
d('τ_m', 'contrainte moyenne d’un cycle', 'MPa'); d('τ_a', 'amplitude de contrainte : la moitié de l’écart entre maxi et mini', 'MPa');
d('τ_{adm}', 'contrainte de cisaillement admise en service', 'MPa');
d('σ', 'contrainte normale de flexion à la surface du fil ou de la lame', 'MPa');
d('k_w', 'coefficient de correction de courbure en torsion du fil', '', 'Noté k dans la NF EN 13906. La formule de Wahl, voisine, donne la même valeur à 1 % près environ.');
d('q', 'coefficient de correction de courbure en flexion du fil', '');
d('K_b', 'coefficient de concentration de contrainte dans la boucle', '');
d('R_m', 'résistance à la traction du fil : contrainte à la rupture', 'MPa', 'Elle dépend du diamètre du fil : voir Matériaux.');
d('S_{su}', 'résistance du fil au cisaillement, prise à 0,67·Rm', 'MPa');
d('S_{se}', 'amplitude de contrainte supportée indéfiniment, sans contrainte moyenne', 'MPa');
d('C_s', 'coefficient de sécurité', '', 'Noté s dans le guide des matériaux ; ici s est la flèche.');
grp('Matière');
d('E', 'module d’Young : rigidité de la matière en traction et en flexion', 'MPa', 'Acier à ressort : 206 000 MPa. Inox 1.4310 : 185 000 MPa.');
d('G', 'module de cisaillement : rigidité de la matière en torsion', 'MPa', 'Acier tréfilé : 81 500 MPa. Inox 1.4310 : 70 000 MPa.');
d('μ', 'coefficient de Poisson', '', '0,3 pour l’acier.');
d('ρ', 'masse volumique', 'g/mm³', 'Acier : 0,00785 g/mm³.');
grp('Stabilité et vibrations');
d('λ', 'élancement : longueur libre divisée par le diamètre moyen', '');
d('ν', 'coefficient d’appui au flambage', '', '0,5 entre deux plateaux guidés ; 0,7 plan et articulé ; 1 articulé des deux côtés ; 2 avec un bout libre. Rien à voir avec le coefficient de Poisson.');
d('f', 'fréquence du mouvement ou de la machine', 'Hz', 'Tours ou coups par minute divisés par 60.');
d('f_e', 'fréquence propre du ressort tenu aux deux bouts', 'Hz');
d('f_0', 'fréquence propre de la masse posée sur ses ressorts', 'Hz');
d('m@iso', 'masse de la machine portée par les ressorts', 'kg');
d('T', 'transmissibilité : effort transmis au sol divisé par l’effort produit par la machine', '');
grp('Rondelles Belleville');
d('D_e@bel', 'diamètre extérieur de la rondelle', 'mm'); d('D_i@bel', 'diamètre intérieur de la rondelle', 'mm');
d('t', 'épaisseur de la rondelle', 'mm'); d('l_0', 'hauteur libre d’une rondelle', 'mm'); d('h_0', 'hauteur du cône : flèche maximale théorique', 'mm');
d('n@bel', 'nombre de rondelles dans le même sens, par paquet', ''); d('i', 'nombre de paquets montés tête-bêche', '');
d('F_r', 'effort d’une seule rondelle', 'N'); d('s_r', 'flèche d’une seule rondelle', 'mm', 'Au plus 0,75·h₀ en service.');
d('δ', 'rapport des diamètres Dₑ/Dᵢ', ''); d('K_1', 'coefficient de forme de la rondelle', '');
grp('Élastomères et ressorts à gaz');
d('D@plot', 'diamètre du plot', 'mm'); d('h@plot', 'hauteur de gomme', 'mm'); d('A', 'aire de la section du plot', 'mm²', 'π·D²/4 pour un plot cylindrique. Notée S en RDM.');
d('S', 'facteur de forme : surface chargée divisée par la surface libre de gonfler', '');
d('E_0', 'module d’Young du mélange', 'MPa', 'De 1,5 MPa à 40 Shore A à 7,35 MPa à 70 Shore A.');
d('G@plot', 'module de cisaillement du mélange', 'MPa', 'De 0,45 MPa à 40 Shore A à 1,73 MPa à 70 Shore A.');
d('κ', 'coefficient du mélange, selon la dureté', '', 'De 0,85 à 40 Shore A à 0,53 à 70 Shore A.');
d('d_t', 'diamètre de la tige du ressort à gaz', 'mm'); d('x', 'progressivité : effort tige rentrée divisé par effort tige sortie', '', 'Entre 1,2 et 1,6 en général.');
MX.G = G;

/* ================= NOMS COURTS : la légende affichée sous les formules ================= */
const SH = MX.SH = {
  F: 'effort', F0: 'tension initiale', F1: 'effort à L₁', F2: 'effort à L₂', Fn: 'effort à Lₙ', Fc: 'effort à bloc', Fa: 'effort du ressort a', Fb: 'effort du ressort b', 'ΔF': 'variation d’effort par tour', C: 'couple', Mt: 'moment de torsion', Mf: 'moment de flexion', P: 'pression',
  k: 'raideur', ka: 'raideur du ressort a', kb: 'raideur du ressort b', 'kθ': 'raideur angulaire', W: 'énergie stockée',
  s: 'flèche', s1: 'flèche à L₁', s2: 'flèche à L₂', sa: 'flèche du ressort a', sb: 'flèche du ressort b', sk: 'flèche de flambage', c: 'course',
  L: 'longueur sous l’effort', L0: 'longueur libre', L1: 'longueur montée', L2: 'longueur en fin de course', Ln: 'longueur mini utilisable', Lc: 'longueur à bloc', Sa: 'somme des jeux mini', LK: 'longueur du corps', LH: 'longueur d’une boucle', 'α': 'angle de rotation', 'θ': 'angle de rotation',
  d: 'Ø du fil', D: 'Ø moyen', De: 'Ø extérieur', Di: 'Ø intérieur', 'Dα': 'Ø moyen après rotation', n: 'spires utiles', nt: 'spires totales', w: 'rapport d’enroulement', p: 'pas', l: 'longueur de fil', m: 'masse', R: 'bras de levier', b: 'largeur', h: 'épaisseur',
  'L@lame': 'longueur de la lame', 'L@ruban': 'longueur du ruban', 'L@barre': 'longueur de la barre', 'n@lame': 'nombre de lames', Rn: 'rayon du ruban au repos', R1: 'rayon moyen de la boucle', w1: 'rapport de la boucle', Ds: 'Ø du siège', pv: 'pas de la vis',
  'τ': 'contrainte de cisaillement', 'τk': 'contrainte corrigée', 'τc': 'contrainte à bloc', 'τ1': 'contrainte à L₁', 'τ2': 'contrainte à L₂', 'τm': 'contrainte moyenne', 'τa': 'amplitude de contrainte', 'τadm': 'contrainte visée', 'σ': 'contrainte de flexion', kw: 'correction de courbure', q: 'correction de courbure', Kb: 'coefficient de la boucle', Rm: 'résistance à la traction', Ssu: 'résistance au cisaillement', Sse: 'limite de fatigue', Cs: 'coefficient de sécurité',
  E: 'module d’Young', G: 'module de cisaillement', 'μ': 'coefficient de Poisson', 'ρ': 'masse volumique',
  'λ': 'élancement', 'ν': 'coefficient d’appui', f: 'fréquence du mouvement', fe: 'fréquence propre du ressort', f0: 'fréquence propre', 'm@iso': 'masse de la machine', T: 'part d’effort transmise',
  'De@bel': 'Ø extérieur', 'Di@bel': 'Ø intérieur', t: 'épaisseur', l0: 'hauteur d’une rondelle', h0: 'hauteur du cône', 'n@bel': 'rondelles par paquet', i: 'nombre de paquets', Fr: 'effort d’une rondelle', sr: 'flèche d’une rondelle', 'δ': 'rapport Dₑ/Dᵢ', K1: 'coefficient de forme',
  'D@plot': 'Ø du plot', 'h@plot': 'hauteur de gomme', A: 'aire de la section', S: 'facteur de forme', E0: 'module d’Young du mélange', 'G@plot': 'module de cisaillement du mélange', 'κ': 'coefficient du mélange', dt: 'Ø de la tige', x: 'progressivité'
};

/* ================= FICHES DE CALCUL =================
   t titre, g onglet, s phrase de situation, b formules [étiquette, formule, remarque, étiquette du mémo],
   l sens propre à la fiche (sinon le nom court), c règle à retenir, x exemple [énoncé, étapes…], w légende sur une colonne */
const F = MX.F = [], f = o => F.push(o);
f({ id: 'r-loi', g: 'raideur', t: 'Raideur et flèche', w: 1, b: [
  ['Loi du ressort', 'F = k·s'],
  ['Flèche', 's = L_0 − L'],
  ['Raideur, avec deux mesures', 'k = {F_2 − F_1|L_1 − L_2}']],
  l: { F: 'effort sur le ressort', k: 'raideur : effort à ajouter par millimètre', s: 'flèche : longueur perdue ou gagnée', L0: 'longueur libre, sans effort', L: 'longueur sous l’effort F', F1: 'effort mesuré à L₁', F2: 'effort mesuré à L₂', L1: 'première longueur mesurée', L2: 'seconde longueur, plus courte' },
  x: ['Un ressort pousse 80 N à 50 mm et 200 N à 42 mm.', 'Raideur : $k = {200 − 80|50 − 42} = 15 N/mm$', 'Flèche à 50 mm : $s_1 = {80|15} = 5,3 mm$', 'Longueur libre : $L_0 = 50 + 5,3 = 55,3 mm$'] });
f({ id: 'r-course', g: 'raideur', t: 'Précharge et fin de course', b: [
  ['Effort en fin de course', 'F_2 = F_1 + k·c'],
  ['Course', 'c = L_1 − L_2 = s_2 − s_1']],
  l: { F1: 'effort à L₁, la précharge' },
  c: 'Pour un effort presque constant : un ressort souple, fortement préchargé.',
  x: ['Précharge de 100 N, course de 10 mm.', 'Ressort raide, 20 N/mm : $F_2 = 100 + 20·10 = 300 N$', 'Ressort souple, 2 N/mm : $F_2 = 100 + 2·10 = 120 N$'] });
f({ id: 'r-energie', g: 'raideur', t: 'Énergie stockée', b: [
  ['Depuis la longueur libre', 'W = {1|2}·F·s = {1|2}·k·s^2', '', 'Énergie, depuis la longueur libre'],
  ['Entre deux positions', 'W = {1|2}·k·⟨s_2^2 − s_1^2⟩', '', 'Énergie, entre deux positions'],
  ['En rotation', 'W = {1|2}·C·θ', '', 'Énergie, en rotation']],
  c: 'Deux fois plus de flèche : quatre fois plus d’énergie.',
  x: ['Ressort de raideur 15 N/mm.', 'Écrasé de 20 mm : $W = {1|2}·15·20^2 = 3 000 N·mm$, soit 3 J', 'Écrasé de 40 mm : $W = {1|2}·15·40^2 = 12 000 N·mm$, soit 12 J'] });
f({ id: 'r-par', g: 'raideur', t: 'En parallèle', s: 'Côte à côte : même flèche, les efforts s’ajoutent.', b: [
  ['Raideur de l’ensemble', 'k = k_a + k_b', '', 'En parallèle, raideur'],
  ['Efforts et flèches', 'F = F_a + F_b" ; "s = s_a = s_b', '', 'En parallèle, efforts et flèches']],
  l: { k: 'raideur de l’ensemble', F: 'effort total', s: 'flèche commune' },
  c: 'Deux ressorts de part et d’autre d’une pièce mobile sont aussi en parallèle.',
  x: ['Ressorts de 10 et 30 N/mm, effort total 180 N.', 'Raideur : $k = 10 + 30 = 40 N/mm$', 'Flèche : $s = {180|40} = 4,5 mm$', 'Répartition : $F_a = 10·4,5 = 45 N$ et $F_b = 30·4,5 = 135 N$'] });
f({ id: 'r-ser', g: 'raideur', t: 'En série', s: 'Bout à bout : même effort, les flèches s’ajoutent.', b: [
  ['Raideur de l’ensemble', '{1|k} = {1|k_a} + {1|k_b}" , soit "k = {k_a·k_b|k_a + k_b}', '', 'En série, raideur'],
  ['Efforts et flèches', 'F = F_a = F_b" ; "s = s_a + s_b', '', 'En série, efforts et flèches']],
  l: { k: 'raideur de l’ensemble', F: 'effort commun', s: 'flèche totale' },
  c: 'Un ressort coupé en deux donne deux ressorts deux fois plus raides.',
  x: ['Ressorts de 10 et 30 N/mm, effort 180 N.', 'Raideur : $k = {10·30|10 + 30} = 7,5 N/mm$', 'Flèche : $s = {180|7,5} = 24 mm$, soit 18 mm pour le premier et 6 mm pour le second'] });

f({ id: 'c-tors', g: 'contraintes', t: 'Fil rond tordu', s: 'Ressorts de compression et de traction.', b: [
  ['Moment de torsion dans le fil', 'M_t = F·{D|2}', '', 'Fil tordu, moment'],
  ['Contrainte', 'τ = {16·M_t|π·d^3} = {8·F·D|π·d^3}', '', 'Fil tordu, contrainte']],
  c: 'Fil 10 % plus gros : contrainte − 25 %.',
  x: ['Effort de 100 N, diamètre moyen 16 mm, fil de 2 mm.', 'Moment : $M_t = 100·{16|2} = 800 N·mm$', 'Contrainte : $τ = {16·800|π·2^3} = 509 MPa$'] });
f({ id: 'c-flex', g: 'contraintes', t: 'Fil rond fléchi', s: 'Ressorts à branches.', b: [
  ['Contrainte', 'σ = {32·M_f|π·d^3}', '', 'Fil fléchi, contrainte']],
  l: { Mf: 'moment de flexion, égal au couple C' },
  x: ['Couple de 300 N·mm, fil de 2 mm.', 'Contrainte : $σ = {32·300|π·2^3} = 382 MPa$'] });
f({ id: 'c-lame', g: 'contraintes', t: 'Lame ou ruban fléchi', s: 'Lames, spiraux, rubans.', b: [
  ['Contrainte', 'σ = {6·M_f|b·h^2}', '', 'Lame ou ruban fléchi, contrainte']],
  c: 'L’épaisseur compte au carré dans la contrainte, au cube dans la raideur.',
  x: ['Moment de 500 N·mm, lame de 10 × 1 mm.', 'Contrainte : $σ = {6·500|10·1^2} = 300 MPa$'] });
f({ id: 'c-courb', g: 'contraintes', t: 'Correction de courbure', s: 'L’intérieur de la spire est plus chargé que l’extérieur. À appliquer en charge variable seulement.', b: [
  ['Rapport d’enroulement', 'w = {D|d}', '', 'Rapport d’enroulement'],
  ['Compression et traction', 'k_w = {w + 0,5|w − 0,75}" , puis "τ_k = k_w·τ', '', 'Correction, compression et traction'],
  ['Ressort à branches', 'q = {w + 0,07|w − 0,75}', '', 'Correction, ressort à branches']],
  l: { 'τ': 'contrainte non corrigée', kw: 'correction, fil tordu', q: 'correction, fil fléchi' },
  c: '+ 17 % pour $w$ = 8, + 38 % pour $w$ = 4.',
  x: ['Diamètre moyen 16 mm, fil de 2 mm, contrainte non corrigée 509 MPa.', 'Rapport : $w = {16|2} = 8$', 'Coefficient : $k_w = {8,5|7,25} = 1,17$', 'Contrainte corrigée : $τ_k = 1,17·509 = 597 MPa$'] });
f({ id: 'c-adm', g: 'contraintes', t: 'Contraintes admissibles', s: 'Fil d’acier enroulé à froid, moins de 10 000 cycles environ (NF EN 13906).', b: [
  ['Compression, à bloc', 'τ_c ≤ 0,56·R_m', '', 'Limite, compression à bloc'],
  ['Traction, corps du ressort', 'τ ≤ 0,45·R_m', '', 'Limite, corps en traction'],
  ['Torsion, ressort à branches', 'σ ≤ 0,70·R_m', '', 'Limite, ressort à branches']],
  x: ['Fil SH de 2 mm : Rm = 1 980 MPa.', 'Compression : $0,56·1 980 = 1 109 MPa$', 'Traction : $0,45·1 980 = 891 MPa$', 'Torsion : $0,70·1 980 = 1 386 MPa$'] });

f({ id: 'p-raid', g: 'compression', t: 'Raideur et flèche', b: [
  ['Raideur', 'k = {G·d^4|8·D^3·n}'],
  ['Flèche', 's = {F|k} = {8·F·D^3·n|G·d^4}'],
  ['Spires utiles', 'n = {G·d^4|8·D^3·k}']],
  x: ['Fil d’acier de 2 mm, D = 16 mm, 8 spires utiles.', 'Raideur : $k = {81 500·2^4|8·16^3·8} = 4,97 N/mm$', 'Flèche sous 100 N : $s = {100|4,97} = 20,1 mm$'] });
f({ id: 'p-cont', g: 'compression', t: 'Contrainte à bloc', s: 'À vérifier toujours : un ressort finit par être écrasé à fond, au montage ou par accident.', b: [
  ['Effort à bloc', 'F_c = k·⟨L_0 − L_c⟩'],
  ['Contrainte à bloc', 'τ_c = {8·F_c·D|π·d^3} ≤ 0,56·R_m']],
  c: 'Sinon : une butée avant la longueur à bloc, ou un autre ressort.',
  x: ['Le même ressort : k = 4,97 N/mm, longueur libre 55 mm, à bloc 20 mm, fil SH.', 'Effort : $F_c = 4,97·⟨55 − 20⟩ = 174 N$', 'Contrainte : $τ_c = {8·174·16|π·2^3} = 887 MPa$', 'Admissible : $0,56·1 980 = 1 109 MPa$. Le ressort accepte la mise à bloc.'] });
f({ id: 'p-long', g: 'compression', t: 'Longueurs limites', b: [
  ['Longueur à bloc, bouts meulés', 'L_c = n_t·d'],
  ['Longueur à bloc, bouts non meulés', 'L_c ≈ ⟨n_t + 1,5⟩·d'],
  ['Somme des jeux mini', 'S_a = n·⟨0,0015·{D^2|d} + 0,1·d⟩', 'En charge variable : $S_a$ × 1,5.'],
  ['Longueur mini utilisable', 'L_n = L_c + S_a']],
  c: 'En service, $L_2$ reste au-dessus de $L_n$.',
  x: ['Fil de 2 mm, D = 16 mm, 8 spires utiles, 10 au total, bouts meulés.', 'À bloc : $L_c = 10·2 = 20 mm$', 'Jeux : $S_a = 8·⟨0,0015·{16^2|2} + 0,1·2⟩ = 3,1 mm$', 'Mini utilisable : $L_n = 20 + 3,1 = 23,1 mm$'] });
f({ id: 'p-geo', g: 'compression', t: 'Cotes du ressort', b: [
  ['Diamètre moyen', 'D = D_e − d = D_i + d'],
  ['Rapport d’enroulement', 'w = {D|d}'],
  ['Spires et pas, bouts rapprochés et meulés', 'n_t = n + 2" ; "p = {L_0 − 2·d|n}'],
  ['Longueur de fil et masse', 'l ≈ π·D·n_t" ; "m = ρ·{π·d^2|4}·l']],
  x: ['Ressort Dₑ 18, fil de 2 mm, 8 spires utiles, longueur libre 55 mm.', '$D = 18 − 2 = 16 mm$ et $w = {16|2} = 8$', '$n_t = 8 + 2 = 10$ et $p = {55 − 2·2|8} = 6,4 mm$', '$l = π·16·10 = 503 mm$ de fil, soit $m = 0,00785·{π·2^2|4}·503 = 12,4 g$'] });

f({ id: 't-eff', g: 'traction', t: 'Effort et allongement', b: [
  ['Effort', 'F = F_0 + k·s'],
  ['Raideur', 'k = {G·d^4|8·D^3·n}'],
  ['Longueur sous charge', 'L = L_0 + s']],
  l: { s: 'allongement depuis L₀', L0: 'longueur libre, entre les boucles', n: 'nombre de spires' },
  c: 'Tant que l’effort reste sous $F_0$, rien ne bouge.',
  x: ['Fil de 1,5 mm, D = 12 mm, 20 spires, tension initiale 8 N, allongement 25 mm.', 'Raideur : $k = {81 500·1,5^4|8·12^3·20} = 1,49 N/mm$', 'Effort : $F = 8 + 1,49·25 = 45,3 N$'] });
f({ id: 't-long', g: 'traction', t: 'Longueurs', b: [
  ['Longueur du corps', 'L_K = ⟨n_t + 1⟩·d'],
  ['Longueur libre', 'L_0 = L_K + 2·L_H']],
  l: { L0: 'longueur libre, entre les boucles' },
  x: ['20 spires de fil de 1,5 mm, D = 12 mm, boucles allemandes.', 'Corps : $L_K = ⟨20 + 1⟩·1,5 = 31,5 mm$', 'Boucles : environ $D_i = 12 − 1,5 = 10,5 mm$ chacune', 'Longueur libre : $L_0 ≈ 31,5 + 2·10,5 = 52,5 mm$'] });
f({ id: 't-corps', g: 'traction', t: 'Contrainte dans le corps', b: [
  ['Contrainte et limite', 'τ = {8·F·D|π·d^3} ≤ 0,45·R_m', '', 'Contrainte dans le corps']],
  x: ['Le même ressort sous 45,3 N, fil SH : Rm = 2 086 MPa.', 'Contrainte : $τ = {8·45,3·12|π·1,5^3} = 410 MPa$', 'Admissible : $0,45·2 086 = 939 MPa$. Le corps tient.'] });
f({ id: 't-croch', g: 'traction', t: 'Contrainte dans la boucle', b: [
  ['Rapport de la boucle', 'w_1 = {2·R_1|d}', '', 'Boucle, rapport d’enroulement'],
  ['Concentration de contrainte', 'K_b = {4·w_1^2 − w_1 − 1|4·w_1·(w_1 − 1)}', '', 'Boucle, concentration de contrainte'],
  ['Contrainte au fond de la boucle', 'σ = F·⟨K_b·{16·D|π·d^3} + {4|π·d^2}⟩', '', 'Boucle, contrainte au fond']],
  c: 'Rayon intérieur de la boucle : au moins deux fois le diamètre du fil.',
  x: ['Le même ressort sous 45,3 N, boucle au diamètre du corps : R₁ = 6 mm.', 'Rapport : $w_1 = {2·6|1,5} = 8$, donc $K_b = 1,10$', 'Contrainte : $σ = 930 MPa$, contre 410 MPa de cisaillement dans le corps', 'À comparer à $0,70·R_m = 1 460 MPa$, limite du fil fléchi'] });

f({ id: 'o-branches', g: 'torsion', t: 'Ressort à branches', b: [
  ['Couple', 'C = F·R = k_θ·α', '', 'Branches, couple'],
  ['Raideur angulaire', 'k_θ = {E·d^4|3 667·D·n}', '3 667 = 64 × 180/π, pour un résultat par degré.', 'Branches, raideur angulaire'],
  ['Contrainte et limite', 'σ = {32·C|π·d^3} ≤ 0,70·R_m', '', 'Branches, contrainte'],
  ['Diamètre moyen après rotation', 'D_α = {D·n|n + α/360}', '', 'Branches, diamètre après rotation']],
  l: { F: 'effort au bout de la branche', n: 'nombre de spires' },
  x: ['Rappel d’une pince : fil SH de 1,6 mm, D = 12 mm, 4 spires, rotation de 60°, main à 40 mm de l’axe.', 'Raideur : $k_θ = {206 000·1,6^4|3 667·12·4} = 7,67 N·mm/°$', 'Couple : $C = 7,67·60 = 460 N·mm$, soit $F = {460|40} = 11,5 N$', 'Contrainte : $σ = {32·460|π·1,6^3} = 1 144 MPa$ pour 1 444 MPa admissibles', 'Diamètre : $D_α = {12·4|4 + 60/360} = 11,5 mm$, donc 9,9 mm à l’intérieur'] });
f({ id: 'o-barre', g: 'torsion', t: 'Barre de torsion', b: [
  ['Angle de torsion', 'θ = {32·C·L@barre|π·G·d^4}', '', 'Barre, angle de torsion'],
  ['Contrainte', 'τ = {16·C|π·d^3}', '', 'Barre, contrainte'],
  ['Raideur au bout du levier', 'k = {π·G·d^4|32·L@barre·R^2}', '', 'Barre, raideur au bout du levier']],
  l: { d: 'Ø de la barre', R: 'longueur du levier', k: 'raideur au bout du levier', 'τ': 'contrainte de cisaillement' },
  c: 'Barre deux fois plus longue : deux fois plus d’angle, même contrainte.',
  x: ['Barre de 20 mm, longue de 800 mm, levier de 200 mm, effort 1 000 N.', 'Couple : $C = 1 000·200 = 200 000 N·mm$', 'Contrainte : $τ = {16·200 000|π·20^3} = 127 MPa$', 'Angle : $θ = {32·200 000·800|π·81 500·20^4} = 0,125 rad$, soit 7,2°', 'Au bout du levier : $k = 40 N/mm$, soit 25 mm de descente'] });
f({ id: 'o-spiral', g: 'torsion', t: 'Ressort spiral', b: [
  ['Couple', 'C = {E·b·h^3·θ|12·L@ruban}', '', 'Spiral, couple'],
  ['Contrainte', 'σ = {6·C|b·h^2}', '', 'Spiral, contrainte']],
  l: { b: 'largeur du ruban', h: 'épaisseur du ruban' },
  c: 'Un ruban plus long accepte plus de tours pour la même contrainte.',
  x: ['Ruban de 10 × 0,5 mm, long de 1 000 mm, armé de 3 tours.', 'Angle : $θ = 3·2·π = 18,85 rad$', 'Couple : $C = {206 000·10·0,5^3·18,85|12·1 000} = 404 N·mm$', 'Contrainte : $σ = {6·404|10·0,5^2} = 971 MPa$'] });
f({ id: 'o-ruban', g: 'torsion', t: 'Ruban à force constante', s: 'Seule la partie qui se redresse travaille : l’effort ne dépend pas de la course.', b: [
  ['Effort', 'F ≈ {E·b·h^3|24·R_n^2}', '', 'Force constante, effort'],
  ['Contrainte', 'σ = {E·h|2·R_n}', '', 'Force constante, contrainte']],
  l: { F: 'effort pour dérouler', b: 'largeur du ruban', h: 'épaisseur du ruban' },
  c: 'Contrainte très élevée à chaque course : durée de vie à vérifier au catalogue.',
  x: ['Ruban de 10 × 0,2 mm, rayon naturel 12 mm.', 'Effort : $F = {206 000·10·0,2^3|24·12^2} = 4,8 N$', 'Contrainte : $σ = {206 000·0,2|2·12} = 1 717 MPa$'] });

f({ id: 'l-enc', g: 'lames', t: 'Lame encastrée', s: 'Clip, contact électrique, cliquet.', b: [
  ['Flèche au bout', 's = {4·F·L@lame^3|E·b·h^3}', '', 'Lame encastrée, flèche au bout'],
  ['Raideur', 'k = {E·b·h^3|4·L@lame^3}', '', 'Lame encastrée, raideur'],
  ['Contrainte à l’encastrement', 'σ = {6·F·L@lame|b·h^2}', '', 'Lame encastrée, contrainte']],
  l: { s: 'flèche au bout', F: 'effort au bout' },
  c: 'Épaisseur + 10 % : raideur + 33 %, contrainte − 17 %.',
  x: ['Lame de 15 × 1 mm, longue de 60 mm, 20 N au bout.', 'Flèche : $s = {4·20·60^3|206 000·15·1^3} = 5,6 mm$', 'Contrainte : $σ = {6·20·60|15·1^2} = 480 MPa$'] });
f({ id: 'l-app', g: 'lames', t: 'Lame sur deux appuis', s: 'Posée aux deux bouts, chargée au milieu.', b: [
  ['Flèche au milieu', 's = {F·L@lame^3|4·E·b·h^3}', '', 'Deux appuis, flèche au milieu'],
  ['Contrainte au milieu', 'σ = {3·F·L@lame|2·b·h^2}', '', 'Deux appuis, contrainte']],
  l: { s: 'flèche au milieu', F: 'effort au milieu', 'L@lame': 'distance entre les appuis' },
  x: ['Lame de 15 × 1 mm, 100 mm entre appuis, 30 N au milieu.', 'Flèche : $s = {30·100^3|4·206 000·15·1^3} = 2,4 mm$', 'Contrainte : $σ = {3·30·100|2·15·1^2} = 300 MPa$'] });
f({ id: 'l-etag', g: 'lames', t: 'Ressort à lames', s: 'Charge au centre, frottement négligé.', b: [
  ['Raideur', 'k = {8·n@lame·E·b·h^3|3·L@lame^3}', '', 'Ressort à lames, raideur'],
  ['Contrainte', 'σ = {3·F·L@lame|2·n@lame·b·h^2}', '', 'Ressort à lames, contrainte']],
  l: { F: 'charge au centre', h: 'épaisseur d’une lame', 'L@lame': 'distance entre les yeux' },
  c: 'À raideur égale, plusieurs lames minces sont nettement moins chargées qu’une lame épaisse.',
  x: ['6 lames de 70 × 8 mm, 1 000 mm entre les yeux, charge 8 000 N.', 'Raideur : $k = {8·6·206 000·70·8^3|3·1 000^3} = 118 N/mm$, donc 68 mm de flèche', 'Contrainte : $σ = {3·8 000·1 000|2·6·70·8^2} = 446 MPa$', 'Une seule lame de même raideur ferait 14,5 mm d’épaisseur et monterait à 811 MPa.'] });

f({ id: 'b-empil', g: 'belleville', t: 'Empilages', s: 'Même sens : les efforts s’ajoutent. Tête-bêche : les courses s’ajoutent.', b: [
  ['Effort', 'F = n@bel·F_r', '', 'Empilage, effort'],
  ['Course', 's = i·s_r', '', 'Empilage, course'],
  ['Hauteur libre', 'L_0 = i·⟦l_0 + (n@bel − 1)·t⟧', '', 'Empilage, hauteur libre']],
  l: { F: 'effort de l’empilage', s: 'course de l’empilage', L0: 'hauteur libre de l’empilage' },
  x: ['4 paquets de 2 rondelles 40 × 20,4 × 1,5 : 2 620 N et 0,86 mm par rondelle à 75 %.', 'Effort : $F = 2·2 620 = 5 240 N$', 'Course : $s = 4·0,86 = 3,45 mm$', 'Hauteur : $L_0 = 4·⟦2,65 + (2 − 1)·1,5⟧ = 16,6 mm$'] });
f({ id: 'b-calc', g: 'belleville', t: 'Effort d’une rondelle', s: 'Formule d’Almen et László, NF EN 16984. Les catalogues donnent directement l’effort à 75 % d’aplatissement.', b: [
  ['Hauteur du cône', 'h_0 = l_0 − t'],
  ['Coefficient de forme', 'δ = {D_e@bel|D_i@bel}" , puis "K_1 = {1|π}·{⟨{δ − 1|δ}⟩^2|{δ + 1|δ − 1} − {2|ln δ}}', 'ln : logarithme népérien.'],
  ['Effort à plat', 'F_c = {4·E|1 − μ^2}·{t^3·h_0|K_1·D_e@bel^2}'],
  ['Effort à la flèche sᵣ', 'F_r = F_c·{s_r|h_0}·⟦{h_0^2|t^2}·⟨1 − {s_r|h_0}⟩·⟨1 − {s_r|2·h_0}⟩ + 1⟧']],
  l: { Fc: 'effort pour aplatir la rondelle' },
  x: ['Rondelle 40 × 20,4 × 1,5, hauteur libre 2,65 mm, à 75 %.', '$h_0 = 2,65 − 1,5 = 1,15 mm$ et $s_r = 0,75·1,15 = 0,86 mm$', '$δ = {40|20,4} = 1,96$, donc $K_1 = 0,686$', 'Effort à plat : $F_c = 3 200 N$', 'À 75 % : $F_r = 3 200·0,75·1,09 = 2 620 N$'] });

f({ id: 'e-comp', g: 'elastomeres', t: 'Plot en compression', s: 'Plus le plot est plat, plus il est raide.', b: [
  ['Facteur de forme, plot cylindrique', 'S = {D@plot|4·h@plot}', '', 'Plot, facteur de forme'],
  ['Raideur', 'k = {E_0·(1 + 2·κ·S^2)·A|h@plot}', '', 'Plot en compression, raideur']],
  x: ['Plot de 50 mm, 30 mm de gomme, 50 Shore A : E₀ = 2,20 MPa, κ = 0,73.', 'Facteur de forme : $S = {50|4·30} = 0,42$ et $A = {π·50^2|4} = 1 963 mm²$', 'Raideur : $k = {2,20·(1 + 2·0,73·0,42^2)·1 963|30} = 181 N/mm$'] });
f({ id: 'e-cis', g: 'elastomeres', t: 'Plot en cisaillement', b: [
  ['Raideur', 'k = {G@plot·A|h@plot}', '', 'Plot en cisaillement, raideur']],
  c: 'Même plot : environ quatre fois plus souple qu’en compression.',
  x: ['Le même plot, G = 0,64 MPa.', 'Raideur : $k = {0,64·1 963|30} = 42 N/mm$'] });
f({ id: 'e-iso', g: 'elastomeres', t: 'Isolation des vibrations', b: [
  ['Fréquence propre', 'f_0 = {1|2·π}·√{{1 000·k|m@iso}} ≈ {15,8|√{s}}', '1 000 convertit les N/mm en N/m.', 'Isolation, fréquence propre'],
  ['Transmissibilité', 'T = {1|(f/f_0)^2 − 1}', 'Valable au-dessus de $f_0$, sans amortissement.', 'Isolation, transmissibilité']],
  l: { k: 'raideur totale des plots', s: 'écrasement sous le poids' },
  c: 'Sous 1,41·$f_0$, les plots aggravent la vibration. À 3·$f_0$, il ne passe plus que 12 % de l’effort.',
  x: ['Machine à 1 500 tr/min, plots écrasés de 4 mm.', 'Fréquence de la machine : $f = {1 500|60} = 25 Hz$', 'Fréquence propre : $f_0 = {15,8|√{4}} = 7,9 Hz$, donc $f/f_0 = 3,2$', 'Effort transmis : $T = {1|3,2^2 − 1} = 0,11$, soit 11 %'] });
f({ id: 'e-gaz', g: 'elastomeres', t: 'Ressort à gaz', s: 'L’azote remplit les deux côtés du piston : il ne pousse que sur la section de la tige.', b: [
  ['Effort tige sortie', 'F_1 = P·{π·d_t^2|4}', '', 'Gaz, effort tige sortie'],
  ['Progressivité', 'x = {F_2|F_1}', '', 'Gaz, progressivité']],
  l: { F1: 'effort tige sortie', F2: 'effort tige rentrée', P: 'pression de remplissage' },
  c: 'L’effort varie de 3,4 % par tranche de 10 °C.',
  x: ['Tige de 10 mm, remplissage à 100 bar, progressivité 1,35.', 'Pression : 100 bar = 10 MPa', 'Tige sortie : $F_1 = 10·{π·10^2|4} = 785 N$', 'Tige rentrée : $F_2 = 1,35·785 = 1 060 N$'] });

f({ id: 'm-rm', g: 'materiaux', t: 'Résistance du fil', s: 'Valeurs mini de la NF EN 10270-1, à quelques MPa près.', b: [
  ['Classes SH et DH', 'R_m ≈ 2 230 − 820·log d', 'log : logarithme décimal, touche « log ».', 'Résistance du fil, SH et DH'],
  ['Classe SM', 'R_m ≈ 1 980 − 740·log d', '', 'Résistance du fil, SM']],
  x: ['Fil SH de 3 mm.', 'Résistance : $R_m = 2 230 − 820·0,477 = 1 839 MPa$', 'Admissible à bloc : $0,56·1 839 = 1 030 MPa$'] });

f({ id: 'v-flam', g: 'verifier', t: 'Flambage', b: [
  ['Élancement', 'λ = {L_0|D}', '', 'Flambage, élancement'],
  ['Flèche de flambage, fil d’acier', 's_k = 0,83·L_0·⟦1 − √{1 − 6,66·⟨{D|ν·L_0}⟩^2}⟧', '', 'Flambage, flèche limite'],
  ['Condition', 's_2 < s_k', '', 'Flambage, condition']],
  c: 'Terme sous la racine négatif : le ressort ne flambe jamais.',
  x: ['Longueur libre 120 mm, D = 16 mm, plateaux guidés : ν = 0,5.', 'Élancement : $λ = {120|16} = 7,5$, au-dessus de 5,2', 'Sous la racine : $1 − 6,66·⟨{16|0,5·120}⟩^2 = 0,526$', 'Flambage : $s_k = 0,83·120·⟦1 − √{0,526}⟧ = 27 mm$'] });
f({ id: 'v-fat', g: 'verifier', t: 'Fatigue', s: 'Contraintes corrigées par $k_w$.', b: [
  ['Moyenne et amplitude', 'τ_m = {τ_2 + τ_1|2}" ; "τ_a = {τ_2 − τ_1|2}', '', 'Fatigue, moyenne et amplitude'],
  ['Critère de Goodman', '{1|C_s} = {τ_a|S_{se}} + {τ_m|S_{su}}', '', 'Fatigue, critère de Goodman'],
  ['Résistances, fil brut', 'S_{su} = 0,67·R_m" ; "S_{se} = {241|1 − 379/S_{su}}', 'Essais de Zimmerli, fil d’acier jusqu’à 10 mm. Fil grenaillé : 398 et 534 à la place de 241 et 379.', 'Fatigue, résistances du fil brut']],
  c: 'Visez $C_s$ ≥ 1,3 pour une durée de vie illimitée.',
  x: ['Fil DH de 2 mm, D = 16 mm, effort variant de 60 à 95 N.', 'Contraintes corrigées : $τ_1 = 358 MPa$ et $τ_2 = 567 MPa$', '$τ_m = 463 MPa$ et $τ_a = 104 MPa$', '$S_{su} = 0,67·1 983 = 1 329 MPa$ et $S_{se} = 337 MPa$', '$C_s = {1|104/337 + 463/1 329} = 1,5$. Le ressort tient.'] });
f({ id: 'v-reso', g: 'verifier', t: 'Résonance', b: [
  ['Fréquence propre, fil d’acier', 'f_e ≈ {363 000·d|n·D^2}', '', 'Résonance, fréquence propre'],
  ['Condition', 'f_e ≥ 13·f', '', 'Résonance, condition']],
  c: 'Le facteur 13 écarte aussi les harmoniques du mouvement.',
  x: ['Fil de 3 mm, D = 24 mm, 6 spires utiles.', 'Fréquence propre : $f_e = {363 000·3|6·24^2} = 315 Hz$', 'Cadence maximale : $f = {315|13} = 24 Hz$, soit environ 1 450 coups par minute'] });

f({ id: 'd-siege', g: 'dimensionner', t: 'Effort demandé par une pression', s: 'Soupape, clapet, vérin de rappel.', b: [
  ['Poussée', 'F = P·{π·D_s^2|4}', '', 'Poussée d’une pression']],
  l: { F: 'poussée du fluide' },
  x: ['Siège de 20 mm, ouverture à 6 bar.', 'Pression : 6 bar = 0,6 MPa', 'Poussée : $F = 0,6·{π·20^2|4} = 188,5 N$'] });
f({ id: 'd-fil', g: 'dimensionner', t: 'Premier choix du fil', b: [
  ['Diamètre mini du fil', 'd ≥ ∛{{8·F·D|π·τ_{adm}}}']],
  l: { F: 'effort maxi en service, + 20 %', 'τadm': 'contrainte visée, environ 0,5·Rm' },
  c: 'Prenez le diamètre normalisé supérieur, puis vérifiez la contrainte à bloc.',
  x: ['Effort en service 240 N, D = 24 mm, contrainte visée 920 MPa.', 'Effort majoré : $F = 1,2·240 = 288 N$', 'Fil : $d ≥ ∛{{8·288·24|π·920}} = 2,67 mm$. On prend 3 mm.'] });

f({ id: 'g-vis', g: 'montage', t: 'Réglage d’une précharge', b: [
  ['Variation d’effort par tour', 'ΔF = k·p_v', '', 'Réglage, effort par tour de vis']],
  x: ['Raideur 10 N/mm, vis M10 au pas de 1,5 mm.', 'Un tour : $ΔF = 10·1,5 = 15 N$'] });

/* ---------- mémo : familles, et sens propre à la famille quand une lettre y change de rôle ---------- */
MX.GR = [
  { g: 'raideur', t: 'Raideur, énergie, associations', n: 'Bases', go: [['raideur:ra-loi', 'Raideur']] },
  { g: 'contraintes', t: 'Contraintes dans la matière', n: 'Contraintes', go: [['contraintes:co-form', 'Contraintes']], l: { 'τ': 'contrainte de cisaillement, non corrigée', kw: 'correction, fil tordu', q: 'correction, fil fléchi', Mf: 'moment de flexion, égal au couple C' } },
  { g: 'compression', t: 'Ressorts de compression', n: 'Compression', go: [['compression:cp-form', 'Compression']] },
  { g: 'traction', t: 'Ressorts de traction', n: 'Traction', go: [['traction:tr-form', 'Traction']], l: { s: 'allongement depuis L₀', L0: 'longueur libre, entre les boucles', n: 'nombre de spires' } },
  { g: 'torsion', t: 'Ressorts de torsion', n: 'Torsion', go: [['torsion:to-br', 'Torsion']], l: { F: 'effort sur la branche, ou pour dérouler le ruban', d: 'Ø du fil ou de la barre', n: 'nombre de spires', 'L@barre': 'longueur de la barre ou du ruban', R: 'bras de levier, longueur du levier', b: 'largeur du ruban', h: 'épaisseur du ruban', k: 'raideur au bout du levier' } },
  { g: 'lames', t: 'Lames et ressorts à lames', n: 'Lames', go: [['lames:la-form', 'Lames']], l: { 'L@lame': 'longueur libre, ou distance entre les appuis', h: 'épaisseur d’une lame' } },
  { g: 'belleville', t: 'Rondelles Belleville', n: 'Belleville', go: [['belleville:be-form', 'Belleville']], l: { F: 'effort de l’empilage', s: 'course de l’empilage', L0: 'hauteur libre de l’empilage', Fc: 'effort pour aplatir la rondelle' } },
  { g: 'elastomeres', t: 'Élastomères et ressorts à gaz', n: 'Élastomères, gaz', go: [['elastomeres:el-plot', 'Élastomères, gaz']], l: { s: 'écrasement sous le poids', F1: 'effort tige sortie', F2: 'effort tige rentrée', P: 'pression de remplissage' } },
  { g: 'verifier', t: 'Flambage, fatigue, résonance', n: 'Vérifications', go: [['verifier:ve-fla', 'Vérifier']] },
  { g: 'projet', t: 'Choix du fil, réglage', n: 'Fil, réglage', go: [['materiaux:m-rm', 'Matériaux'], ['dimensionner:di-form', 'Dimensionner'], ['montage:mo-reg', 'Montage']], l: { F: 'poussée du fluide, ou effort maxi + 20 %', 'τadm': 'contrainte visée, environ 0,5·Rm' } }
];
MX.grp = o => (['materiaux', 'dimensionner', 'montage'].includes(o.g) ? 'projet' : o.g);

/* ---------- rendu ---------- */
/* définitions complètes, à côté des dessins cotés et dans la liste de toutes les lettres */
MX.sym = (list, cls) => { if (!list || !list.length) return ''; return `<dl class="sym${cls ? ' ' + cls : ''}">${list.map(x => { const [k, t] = Array.isArray(x) ? x : [x], S = SY[k]; if (!S) throw new Error('lettre absente : ' + k); return `<dt>${MX.parse(S.m).replace(/ class="sy" data-k="[^"]*"/, '')}</dt><dd>${MX.inl(t || S.d)}\u00a0<span class="u">(${S.u || 'sans unité'})</span></dd>`; }).join('')}</dl>`; };
/* légende courte : chaque lettre une fois, nom et unité */
MX.keys = L => { const ks = []; L.forEach(o => o.b.forEach(b => MX.parse(b[1], ks))); return MX.ord(ks); };
/* sans doublon, et F₁ avant F₂ */
MX.ord = ks => { const u = [...new Set(ks)]; u.slice().forEach(k => { const a = k.replace(/2$/, '1'), i = u.indexOf(k), j = u.indexOf(a); if (a !== k && j > i) { u.splice(j, 1); u.splice(i, 0, a); } }); return u; };
MX.leg = (ks, own = {}, cls = '') => { const vu = new Set(); return `<dl class="let${cls}">${ks.map(k => { const b = k.replace(/@.*/, ''); if (vu.has(b)) return ''; vu.add(b); const S = SY[k], n = own[k] || SH[k]; if (!S || !n) throw new Error('lettre sans nom court : ' + k); return `<div><dt>${MX.parse(S.m)}</dt><dd>${MX.inl(n)}${S.u ? `\u00a0<span class="u">(${S.u})</span>` : ''}</dd></div>`; }).join('')}</dl>`; };
/* hors : lettres déjà expliquées par le dessin coté placé juste au-dessus */
MX.card = (o, hors = []) => `<div class="fm sec" id="${o.id}"><h3>${o.t}</h3>${o.s ? `<p class="sit">${MX.inl(o.s)}</p>` : ''}${o.b.map(([l, e, n]) => `<p class="lb">${l}</p>${MX.eq(e)}${n ? `<p class="nt">${MX.inl(n)}</p>` : ''}`).join('')}${MX.leg(MX.keys([o]).filter(k => !hors.includes(k)), o.l, o.w ? ' un' : '')}${o.c ? `<p class="clair">${MX.inl(o.c)}</p>` : ''}${o.x ? `<details class="exd"><summary>Exemple chiffré</summary><div class="step">${o.x.map((l, i) => `<p>${i ? '' : '<b>'}${MX.inl(l)}${i ? '' : '</b>'}</p>`).join('')}</div></details>` : ''}</div>`;
MX.memo = () => MX.GR.map(G => { const L = F.filter(o => MX.grp(o) === G.g); return `<div class="mg" data-g="${G.g}"><h3>${G.t}</h3><div class="mf">${L.map(o => o.b.map(([l, e, n, m]) => `<div><p class="lb">${m || l}</p>${MX.eq(e)}${n ? `<p class="nt">${MX.inl(n)}</p>` : ''}</div>`).join('')).join('')}</div>${MX.leg(MX.keys(L), G.l)}<p class="nt">Exemples chiffrés : ${G.go.map(([a, t]) => `<a href="#${a.split(':')[0]}" data-go="${a}">${t}</a>`).join(', ')}</p></div>`; }).join('');
/* contrôle : chaque lettre d'une formule a un nom court, une définition et une place dans la légende de sa fiche et de sa famille */
MX.check = () => { const E = []; for (const k in SY) if (!SH[k]) E.push('sans nom court : ' + k); for (const k in SH) if (!SY[k]) E.push('nom court sans définition : ' + k); F.forEach(o => { MX.keys([o]).forEach(k => { if (!SY[k] || !((o.l || {})[k] || SH[k])) E.push(o.id + ' : ' + k); }); Object.keys(o.l || {}).forEach(k => { if (!MX.keys([o]).includes(k)) E.push(o.id + ' : légende inutile ' + k); }); if (!MX.GR.some(G => G.g === MX.grp(o))) E.push('famille absente ' + o.id); [o.s, o.c, ...(o.x || []), ...o.b.map(b => b[2])].forEach(t => (String(t || '').match(/\$[^$]+\$/g) || []).forEach(q => { const ks = []; MX.parse(q.slice(1, -1), ks); ks.forEach(k => { if (!SY[k]) E.push(o.id + ' texte : ' + k); }); })); }); MX.GR.forEach(G => { const K = MX.keys(F.filter(o => MX.grp(o) === G.g)); Object.keys(G.l || {}).forEach(k => { if (!K.includes(k)) E.push('famille ' + G.g + ' : légende inutile ' + k); }); }); return E; };
root.MX = MX; if (typeof module !== 'undefined') module.exports = MX;
})(typeof window !== 'undefined' ? window : globalThis);
