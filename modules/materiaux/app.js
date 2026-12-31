/* Module matériaux CQPM. Données dans donnees.js et cours.js, lecture des noms dans decodeur.js, courbes par fiche dans courbes.json. */
{
/* ---------- outils ---------- */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
const NB = "\u00a0";
const fr = t => t.replace(/ ([:;?!%»€])/g, NB + "$1").replace(/« /g, "«" + NB).replace(/(\d) (\d{3})(?!\d)/g, "$1" + NB + "$2")
  .replace(/(\d) (MPa|GPa|mm|cm|dm|m|kg|g|J|°C|N|HRC|HB|HV|Shore|µm|fois)(?![\wéè])/g, "$1" + NB + "$2").replace(/([≈≤≥×÷Ø]) (\d)/g, "$1" + NB + "$2")
  .replace(/\d[\d\u00a0,]*(?:[ \u00a0][×÷][ \u00a0]\d[\d\u00a0,]*){1,2} [=≈] \d[\d\u00a0,]*(?:\u00a0%)?/g, t => t.length <= 24 ? t.replace(/ /g, NB) : t);
const html = s => String(s).replace(/(^|>)([^<]+)/g, (_, a, t) => a + fr(t));   // espaces insécables, hors balises
const put = (el, s) => { el.innerHTML = html(s); };
const nf = v => Math.round(Number(v)).toLocaleString("fr-FR");
const dec = (v, d) => Number(v).toFixed(d).replace(".", ",");
const court = v => v == null ? "—" : Math.abs(v) >= 1000 ? nf(v) : String(+Number(v).toPrecision(3)).replace(".", ",");
const nz = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const nk = s => nz(s).replace(/[^a-z0-9]+/g, "");
const FIX = Object.fromEntries(FI.map(e => [e.i, e]));
const nomC = e => e.o || e.n;   // nom courant : « Inox 304 » plutôt que X5CrNi18-10
const presse = (box, b) => $$("button", box).forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
const doux = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
const E = {as: {p: null, e: [], t: null, f: null, d: [], g: null}, dec: "42CrMo4", cmp: {v: "p", f: "all", s: null, d: 1}, el: "Fe", elf: null, rc: {}, ce: 5, cl: 0, xn: "bas", lv: 1};   // état de la page
const garde = () => { try { localStorage.setItem("module-mat-as", JSON.stringify(E.as)); } catch (_) {} };

/* ---------- navigation : 4 onglets, une partie visible à la fois, une adresse #partie ---------- */
const ALIAS = {panorama: "familles", rechercher: "fiches", "non-ferreux": "alu", polymeres: "plastiques", comparatif: "comparer", designations: "noms", traitements: "trempe", choisir: "methode", durabilite: "fatigue", reviser: "quiz", comprendre: "proprietes", materiaux: "familles", fabriquer: "procedes", exemples: "methode", acheter: "plan", courbes: "flechir", cours: "programme", train: "entrainement"};
const POS = {}, VU = {};
const ret = document.createElement("p"); ret.className = "ret";   // lien « Revenir à » après un renvoi
let dou = null;
let ici = null, clic = false, cible = null;   // cible : endroit précis où s'arrêter dans la partie ouverte
try { history.scrollRestoration = "manual"; } catch (_) {}
function lieu() {
  let h = decodeURIComponent(location.hash.slice(1)), fi = null;
  if (h.startsWith("fiche-")) { fi = FIX[h.slice(6)] ? h.slice(6) : null; h = "fiches"; }
  h = ALIAS[h] || h;
  return {c: document.getElementById("c-" + h) || $("#c-programme"), fi, id: location.hash.slice(1) || "programme"};
}
function route(premier) {
  const {c, fi, id} = lieu(), sec = c.closest(".tab"), nom = c.id.slice(2);
  if (ici !== null) POS[ici] = scrollY;
  $$(".tab").forEach(t => { t.hidden = t !== sec; });
  $$(".chap", sec).forEach(x => { x.hidden = x !== c; });
  $$(".tabs [role=tab]").forEach(b => { const on = b.id === sec.getAttribute("aria-labelledby"); b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; });
  if (sec.id === "t-cours") menu(nom);
  $$(".ch a", sec).forEach(a => a.hash === "#" + nom ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  VU[sec.id] = id;
  if (nom === "fiches") fiche(fi); else document.title = TITRE;
  ferme(); ret.remove();
  if (dou && dou !== id) {
    const n = dou.startsWith("fiche-") ? nomC(FIX[dou.slice(6)]) : $("#c-" + (ALIAS[dou] || dou)).dataset.t;
    put(ret, `<button type="button" class="lk" data-r="${dou}">← Revenir à : ${esc(n)}</button>`); c.prepend(ret);
  }
  const avant = ici; ici = id;
  if (premier && !location.hash.slice(1)) return;
  if (clic || premier) { if (premier || avant !== null) (cible ? $(cible) : c).scrollIntoView({block: "start"}); } else scrollTo(0, POS[id] || 0);
  clic = false; cible = null;
}
const origine = () => ici && ici.startsWith("fiche-") ? dou : ici;   // d'une fiche à l'autre, on garde la première origine
const va = h => { clic = true; if (location.hash.slice(1) === h) route(); else location.hash = h; };
addEventListener("hashchange", () => route());
document.addEventListener("click", ev => {
  const a = ev.target.closest('a[href^="#"]');
  if (a) { ev.preventDefault(); dou = a.closest(".ch, .nx, .fil, .mod, .racc, .acts, h1, #pg-b") ? null : origine(); va(a.getAttribute("href").slice(1)); return; }
  const r = ev.target.closest("[data-r]");
  if (r) { dou = null; location.hash = r.dataset.r; return; }   // sans « clic » : on retrouve sa place dans la page
  const f = ev.target.closest("[data-fi]");
  if (f) { dou = f.closest("#f-list") ? null : origine(); va("fiche-" + f.dataset.fi); return; }
  const x = ev.target.closest("[data-as]");
  if (x) { E.as = JSON.parse(JSON.stringify(copie(+x.dataset.as))); assist(); dou = origine(); va("assistant"); }
});
const tabs = $$(".tabs [role=tab]");
tabs.forEach(b => b.addEventListener("click", () => {
  const sec = $("#t-" + b.dataset.tab);
  if (!sec.hidden) { scrollTo({top: 0, behavior: doux}); return; }
  dou = null; clic = true; location.hash = VU[sec.id] || $(".chap", sec).id.slice(2);
}));
$(".tabs [role=tablist]").addEventListener("keydown", ev => {
  const i = tabs.indexOf(document.activeElement), d = {ArrowRight: 1, ArrowLeft: -1}[ev.key];
  if (i < 0 || !d) return;
  const b = tabs[(i + d + tabs.length) % tabs.length]; b.click(); b.focus();
});

/* ---------- mots techniques : définition au toucher ---------- */
const GL = Object.fromEntries(GLO.map(g => [nk(g[0]), g]));
const pop = document.createElement("div"); pop.id = "pop"; pop.hidden = true; pop.setAttribute("role", "status"); document.body.append(pop);
let popFor = null;
function ferme() { pop.hidden = true; popFor = null; }
function montre(el) {
  const g = GL[el.dataset.g]; if (!g) return;
  if (popFor === el) { ferme(); return; }
  popFor = el;
  const la = !$("#c-" + g[2]) || !$("#c-" + g[2]).hidden && !$("#c-" + g[2]).closest(".tab").hidden;
  put(pop, `<p><b>${esc(g[0])}.</b> ${esc(g[1])}</p>` + (la ? "" : `<a href="#${g[2]}">En savoir plus : ${esc($("#c-" + g[2]).dataset.t)}</a>`));
  pose(el);
}
function pose(el) {   // sous le mot, ou au-dessus s'il n'y a pas la place
  pop.hidden = false;
  const r = el.getClientRects()[0], W = document.documentElement.clientWidth, h = pop.offsetHeight;
  pop.style.left = Math.max(16, Math.min(r.left, W - pop.offsetWidth - 16)) + "px";
  pop.style.top = (r.bottom + h + 16 > innerHeight && r.top > h + 80 ? r.top + scrollY - h - 8 : r.bottom + scrollY + 8) + "px";
}
document.addEventListener("click", ev => { const g = ev.target.closest(".g"); if (g) montre(g); else if (!ev.target.closest("#pop")) ferme(); });
document.addEventListener("keydown", ev => {
  if (ev.key === "Escape") { ferme(); $("#q-r").hidden = true; }
  if ((ev.key === "Enter" || ev.key === " ") && ev.target.classList && ev.target.classList.contains("g")) { ev.preventDefault(); montre(ev.target); }
});
// repère la première apparition de chaque mot technique dans un texte d'une fiche
const GX = GLO.filter(g => g[3]).map(g => [nk(g[0]), new RegExp("(^|[^\\p{L}\\d-])(" + g[3] + ")(?![\\p{L}\\d])", "u")]);
function lie(t, vus) {
  let bouts = [t];
  GX.forEach(([k, rx]) => {
    if (vus.has(k)) return;
    for (let i = 0; i < bouts.length; i++) {
      if (typeof bouts[i] !== "string") continue;
      const m = bouts[i].match(rx); if (!m) continue;
      const a = m.index + m[1].length, w = m[2];
      bouts.splice(i, 1, bouts[i].slice(0, a), {k, w}, bouts[i].slice(a + w.length));
      vus.add(k); break;
    }
  });
  return bouts.map(b => typeof b === "string" ? esc(b) : `<span class="g" role="button" tabindex="0" data-g="${b.k}">${esc(b.w)}</span>`).join("");
}

/* ---------- recherche : fiches, noms à décoder, mots, parties ---------- */
const FAMN = {fe: "Aciers et fontes", nf: "Autres métaux", po: "Plastiques", el: "Caoutchoucs", co: "Composites", ce: "Céramiques, verre, béton", bo: "Bois, papier"};
const KS = {acier: "acier", inox: "acier inoxydable inox", outil: "acier a outils", fonte: "fonte fer", alu: "aluminium alu", cuivre: "cuivre", ti: "titane", mg: "magnesium", zn: "zinc", ni: "nickel", pur: "metal pur", poly: "plastique polymere", fila: "plastique filament impression 3d imprimer", tdur: "resine thermodurcissable", elast: "elastomere caoutchouc joint", cera: "ceramique mineral", compo: "composite fibre", bois: "bois"};
FI.forEach(e => {
  const A = [e.n].concat(e.o || [], e.a ? e.a.split(",") : []);
  e.al = A.map(nk).filter(Boolean);
  e.aw = A.flatMap(a => nz(a).split(/[^a-z0-9]+/)).filter(Boolean);
  e.h = nk([e.n, e.o, e.a, KS[e.k] || "", FAMN[e.f], e.u, e.b, e.plus, Array.isArray(e.c) ? e.c.map(x => ELN[x[0]] || x[0]).join(" ") : e.c].join(" "));
});
function cherche(q) {
  const qq = nk(q), mots = nz(q).split(/[^a-z0-9]+/).filter(w => w.length > 1).map(w => w.length > 4 ? w.replace(/s$/, "") : w);
  if (!qq) return [];
  const out = [];
  FI.forEach((e, i) => {
    let s = 0;
    if (e.al.includes(qq)) s = 100;
    else if (e.al[0].startsWith(qq)) s = 80;
    else if (e.al.some(a => a.startsWith(qq))) s = 70;
    else if (e.aw.some(w => w.startsWith(qq))) s = 55;
    else if (mots.length && mots.every(w => e.h.includes(w))) s = nk(e.u).includes(mots[0]) ? 30 : 20;
    if (s) out.push([s, i, e]);
  });
  const exact = out.some(x => x[0] === 100);   // nom exact : on écarte les simples ressemblances
  return out.filter(x => !exact || x[0] >= 55).sort((a, b) => b[0] - a[0] || a[1] - b[1]).map(x => x[2]);
}
const ficheDe = t => {
  const k = nk(String(t).split(" = ").pop().replace(/^(Fonte|EN A[WC]-)/, "").replace(/\+[A-Z]+$/, "")), sans = k.replace(/[th]\d+$/, "");
  const e = FI.find(x => x.al.includes(k)) || FI.find(x => x.al.includes(sans)) || FI.find(x => x.al.some(a => a.length >= 4 && k.startsWith(a))) || FI.find(x => { const n = nk(nomC(x)); return k.length > 2 && (n.endsWith(k) || (sans.length > 2 && n.endsWith(sans)) || (k.length > 3 && n.startsWith(k))); }) || (/^(nbr|epdm|fkm)\d\d$/.test(k) ? FI.find(x => x.al.includes(k.slice(0, -2))) : null);
  return e ? e.i : null;
};
// autres mots qui mènent à une partie
const CLES = {durcir: "dislocation ecrouissage recristallisation precipite solution solide", ceramiques: "verre trempe feuillete beton arme", composites: "sandwich nid abeille carbone kevlar bois", souder: "soudure soudage cordon tig mig carbone equivalent", trempe: "traitement thermique revenu recuit durcir", plier: "pliage tole cintrage", usiner: "usinage tournage fraisage percage", imprimer: "impression filament", corrosion: "rouille oxydation galvanique anode sacrificielle passif piqure", usure: "frottement grippage vieillissement uv", plan: "prix cout fournisseur certificat commande cartouche nomenclature acheter", elements: "tableau periodique atome symbole element", noms: "designation norme decodeur code lire nom", "noms-lettre": "s235 s355 c45 e335 designation", "noms-recette": "42crmo4 faiblement allie diviser designation", "noms-x": "inox acier rapide hs designation", "noms-autres": "fonte alu cuivre plastique designation gjl gjs titane ta6v az91 marque teflon plexiglas delrin", "noms-fin": "vis boulon classe etat t6 ancien nom numero designation", grains: "microstructure cristal cristallin cubique faces centrees hexagonal maille atomes", fontes: "graphite lamellaire spheroidal fonte blanche grise ductile", dangers: "securite toxique fumee poussiere", reconnaitre: "aimant etincelle densite identifier", leger: "ashby indice masse alleger", pieces: "piece usage", comparer: "tableau comparatif", surface: "revetement peinture zingage protection cementation nitruration", fatigue: "vibration cycle wohler", fluage: "froid chaud charpy resilience transition fragile froid liberty", proprietes: "rigidite resistance", traction: "essai eprouvette re rm allongement", durete: "brinell vickers rockwell charpy hrc choc", physiques: "masse volumique dilatation conductivite densite poids", "fer-carbone": "diagramme perlite ferrite austenite cementite", assistant: "choix choisir aide", methode: "choix choisir cahier des charges pieges", rdm: "resistance des materiaux contrainte securite", tirer: "traction compression poisson", cisailler: "cisaillement axe rivet clavette poinconnage matage pression contact vis boulon serrage couple precharge cordon gorge poinconner clavette", tordre: "torsion couple arbre", flechir: "flexion poutre fleche moment calculateur", flamber: "flambage euler rankine elancement", combiner: "tresca von mises entaille concentration arbre", procedes: "moulage fonderie forge injection emboutissage fonderie moulage forge estampage injection thermoformage soufflage rotomoulage frittage extrusion filage cire perdue slm fusion laser additive", controler: "cnd ressuage ultrasons magnetoscopie certificat", environnement: "recyclage co2 reach rohs ecoconception", justifier: "jury commission soutenance presentation", origine: "minerai haut fourneau bauxite laminage", exercices: "exercice calcul corrige", examen: "examen test note", formules: "formule rdm", reperes: "unite conversion valeur"};
const q = $("#q"), qr = $("#q-r");
function lance() {
  const v = q.value.trim();
  if (!v) { qr.hidden = true; return; }
  const F = cherche(v).slice(0, 6), k = nk(v);
  let d = null; try { d = decode(v); } catch (_) {}
  const rang = g => { const x = nk(g[0]); return x === k ? 0 : x.startsWith(k) ? 1 : 2; };
  const G = k.length > 1 ? GLO.filter(g => nk(g[0]).includes(k)).sort((a, b) => rang(a) - rang(b)).slice(0, 4) : [];
  const C = k.length > 2 ? $$(".chap").filter(c => nk(c.dataset.t + " " + $("h2", c).textContent + " " + (CLES[c.id.slice(2)] || "")).includes(k)).slice(0, 3) : [];
  const mot = G.some(g => nk(g[0]) === k || nk(g[0].replace(/ \S{1,2}$/, "")) === k) && !(F[0] && F[0].al.includes(k));   // un mot technique exact passe devant les fiches
  const L = [];
  if (d) L.push(`<button type="button" data-n="${esc(v)}">Lire le nom ${esc(d.title)}<small>${esc(d.kind)}</small></button>`);
  const LF = F.map(e => `<button type="button" data-fi="${e.i}"><span class="dot" style="--c:var(--${e.f})"></span>${esc(nomC(e))}<small>${esc(e.b)}</small></button>`);
  const LG = G.map(g => `<button type="button" data-c="${g[2]}">${esc(g[0])}<small>${esc(g[1])}</small></button>`), LC = C.map(c => (`<button type="button" data-c="${c.id.slice(2)}">${esc(c.dataset.t)}<small>${esc($("h2", c).textContent)}</small></button>`));
  const lec = C.some(c => (CLES[c.id.slice(2)] || "").split(" ").includes(k)) && !(F[0] && F[0].al.includes(k));   // un mot clé exact d'une leçon : la leçon d'abord
  L.push(...(mot ? [...LG, ...LC, ...LF] : lec ? [...LC, ...LG, ...LF] : [...LF, ...LG, ...LC]));
  if (d && F.length && F[0].al.includes(k)) L.splice(1, 0, L.splice(0, 1)[0]);   // nom exact : la fiche d'abord
  put(qr, L.join("") || `<p>Rien trouvé pour « ${esc(v)} ». Essaie un nom (inox, 6082, XC48), un usage (ressort, joint) ou un mot (trempe).</p>`);
  qr.hidden = false;
}
q.addEventListener("input", lance);
q.addEventListener("focus", lance);
q.addEventListener("keydown", ev => {
  const b = $("button", qr);
  if (ev.key === "Enter" && b) { ev.preventDefault(); b.click(); }
  if (ev.key === "ArrowDown" && b) { ev.preventDefault(); b.focus(); }
});
qr.addEventListener("keydown", ev => {
  const n = {ArrowDown: "nextElementSibling", ArrowUp: "previousElementSibling"}[ev.key]; if (!n) return;
  ev.preventDefault(); const x = document.activeElement[n]; (x || q).focus();
});
qr.addEventListener("click", ev => {
  const b = ev.target.closest("button"); if (!b) return;
  qr.hidden = true; q.blur();
  if (b.dataset.n) { E.dec = $("#dec-in").value = b.dataset.n; nom(); dou = origine(); cible = ".dec"; va("noms-fin"); }
  if (b.dataset.c) { dou = origine(); va(b.dataset.c); }
});
document.addEventListener("pointerdown", ev => { if (!ev.target.closest(".srch")) qr.hidden = true; });

/* ---------- graphique en courbes, dessiné à la taille réelle ---------- */
const SUP = {"0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻"};
const sup = s => String(s).split("").map(c => SUP[c] || c).join("");
const n3 = v => v == null || !isFinite(v) ? "—" : (v < 0 ? "−" : "") + (Math.abs(v) >= 1000 ? nf(Math.abs(v)) : String(+Math.abs(v).toPrecision(3)).replace(".", ","));
function interp(p, x) {
  if (!p || p.length < 2 || x < p[0][0] || x > p[p.length - 1][0]) return null;
  let i = p.findIndex(r => r[0] >= x); if (i < 1) i = 1;
  const a = p[i - 1], b = p[i], t = b[0] === a[0] ? 0 : (x - a[0]) / (b[0] - a[0]);
  return a[1] + t * (b[1] - a[1]);
}
const croix = (x, y, c) => `<path class="x" style="stroke:var(--${c})" d="M${x - 5} ${y - 5}L${x + 5} ${y + 5}M${x - 5} ${y + 5}L${x + 5} ${y - 5}"/>`;
const leg = (sel, L) => { $(sel).innerHTML = L.map(([n, c]) => `<span><i style="--c:var(--${c})"></i>${n}</span>`).join(""); };
function chart(box, cfg) {
  const svg = $("svg", box), tip = $(".tip", box);
  let geo = null;
  function draw() {
    const W = svg.clientWidth, H = svg.clientHeight;
    if (!W || !H) return;
    const c = cfg(W < 520);
    if (!c) { svg.innerHTML = ""; geo = null; return; }
    const m = {l: c.ml || 50, r: 14, t: 12, b: c.xl ? ((c.xt || []).length ? 46 : 28) : 24}, [x0, x1] = c.x, [y0, y1] = c.y, f = c.f || n3;
    const X = v => m.l + (v - x0) / (x1 - x0) * (W - m.l - m.r), Y = v => H - m.b - (v - y0) / (y1 - y0) * (H - m.t - m.b);
    let g = `<defs><clipPath id="${c.id}k"><rect x="${m.l}" y="${m.t - 4}" width="${W - m.l - m.r + 6}" height="${H - m.t - m.b + 8}"/></clipPath></defs>`;
    (c.bands || []).forEach(b => {
      if (b[3]) g += `<rect x="${X(b[0])}" y="${m.t}" width="${X(b[1]) - X(b[0])}" height="${H - m.t - m.b}" style="fill:var(--${b[3]})"/>`;
      if (b[2]) g += `<text class="tk" x="${(X(b[0]) + X(b[1])) / 2}" y="${m.t + 16}" text-anchor="middle">${b[2]}</text>`;
    });
    (c.yt || []).forEach(v => { g += `<line class="gr" x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}"/><text class="tk" x="${m.l - 6}" y="${Y(v) + 5}" text-anchor="end">${f(v)}</text>`; });
    (c.xt || []).forEach(v => { g += `<text class="tk" x="${X(v)}" y="${H - m.b + 18}" text-anchor="${X(v) > W - 24 && String((c.fx || f)(v)).length > 3 ? "end" : "middle"}">${(c.fx || f)(v)}</text>`; });
    const yb = y0 <= 0 && y1 >= 0 ? Y(0) : H - m.b;
    g += `<line class="ax" x1="${m.l}" x2="${W - m.r}" y1="${yb}" y2="${yb}"/>`;
    if (x0 < 0 && x1 > 0 && !c.nz) g += `<line class="ax" x1="${X(0)}" x2="${X(0)}" y1="${m.t}" y2="${H - m.b}"/>`;
    if (c.xl) g += `<text class="at" x="${(m.l + W - m.r) / 2}" y="${H - 6}" text-anchor="middle">${c.xl}</text>`;
    if (c.yl) g += `<text class="at" transform="translate(12 ${(m.t + H - m.b) / 2}) rotate(-90)" text-anchor="middle">${c.yl}</text>`;
    g += `<g clip-path="url(#${c.id}k)">`;
    c.s.forEach(s => {
      if (!s.p || s.p.length < 2) return;
      g += `<path class="cv" style="stroke:var(--${s.c})${s.dash ? ";stroke-dasharray:" + s.dash : ""}${s.w ? ";stroke-width:" + s.w : ""}" d="${s.p.map((r, i) => (i ? "L" : "M") + X(r[0]).toFixed(1) + " " + Y(r[1]).toFixed(1)).join("")}"/>`;
      (s.end || []).forEach(e => { const r = s.p[e < 0 ? s.p.length - 1 : 0]; g += croix(X(r[0]), Y(r[1]), s.c); });
      if (s.pt) s.p.forEach(r => { g += `<circle class="pt" cx="${X(r[0])}" cy="${Y(r[1])}" r="5.5" style="fill:var(--${s.c})"/>`; });
    });
    g += `</g>` + (c.an ? c.an(X, Y, W) : "");
    if (c.tip) g += `<line class="hair" x1="0" x2="0" y1="${m.t}" y2="${H - m.b}" style="display:none"/>`;
    svg.innerHTML = g; geo = {m, W, x0, x1, c};
  }
  function out() { tip.hidden = true; const h = $(".hair", svg); if (h) h.style.display = "none"; }
  function hover(e) {
    if (!geo || !geo.c.tip) return;
    const r = svg.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, {m, W, x0, x1, c} = geo, h = $(".hair", svg);
    const xv = x0 + (px - m.l) / (W - m.l - m.r) * (x1 - x0);
    if (xv < x0 || xv > x1 || !h) { out(); return; }
    put(tip, c.tip(xv)); tip.hidden = false;
    h.setAttribute("x1", px); h.setAttribute("x2", px); h.style.display = "";
    const L = px + 14 + tip.offsetWidth > W ? px - 14 - tip.offsetWidth : px + 14;
    tip.style.left = Math.max(4, L) + "px";
    tip.style.top = Math.max(4, Math.min(py - 20, svg.clientHeight - tip.offsetHeight - 4)) + "px";
  }
  svg.addEventListener("pointermove", hover); svg.addEventListener("pointerdown", hover); svg.addEventListener("pointerleave", out);
  const ro = new ResizeObserver(draw); ro.observe(svg);
  return {draw};
}
const barre = (n, v, max, txt, c, on) => `<div class="bar${on ? " on" : ""}"><span class="bl">${n}</span><span class="bt"><i style="--c:var(--${c});width:max(3px,${(v / max * 100).toFixed(1)}%)"></i></span><span class="bv">${txt}</span></div>`;

/* ---------- assistant ---------- */
const copie = i => Object.assign({p: null, e: [], t: null, f: null, d: [], g: null}, EXA[i][1]);
const resi = e => e.r[0] != null ? e.r[0] : e.r[1];
const FERRE = e => e.f === "fe" && e.k !== "inox";
const NONP = ["ne s'usine pas", "se soude mal, ou pas du tout", "se fissure si on la plie", "ne s'imprime pas sur une imprimante de bureau", "ne se moule pas en série"];
// les mêmes raisons, quand plusieurs matériaux la partagent
const PLUR = {"ne supporte pas le plein air": "pas faits pour le plein air", "ne tient pas le sel ni le chlore": "craignent le sel et le chlore", "ne va pas au contact des aliments": "pas de contact alimentaire", "s'abîme dans l'huile ou l'essence": "craignent l'huile et l'essence", "n'est pas assez résistant": "pas assez résistants", "casse sous les chocs": "cassent sous les chocs", "s'use ou grippe en frottant": "s'usent ou grippent en frottant", "est trop raide": "trop raides", "n'est pas transparent": "pas transparents", "conduit trop mal le courant": "conduisent trop mal le courant", "n'isole pas du courant": "n'isolent pas du courant", "est trop souple": "trop souples"};
const OUIP = ["S'usine facilement", "Se soude très bien", "Se plie sans fissurer", "S'imprime facilement", "Se moule en série"];
const DURP = ["S'usine lentement : outil adapté, vitesse réduite.", "Se soude avec précaution.", "Se plie avec un grand rayon seulement.", "S'imprime difficilement : enceinte chaude, filament bien sec.", "Moulage délicat."];
function juge(e, A) {
  const w = [...e.w].map(Number), en = [...e.e].map(Number), [f, ch, fr0, so, tr, co, is] = [...e.q].map(Number);
  const non = [], oui = [], att = []; let s = (COURANT.includes(e.i) ? 1.5 : 0) - (SPEC[e.i] || 0);
  if (A.p != null) {
    const i = +A.p, r = w[i];
    if (r < (i === 1 ? 2 : 1)) non.push(["p", NONP[i]]);
    else if (i !== 4 && MOULE.includes(e.i)) non.push(["p", "se vend moulé, pas en barre ni en tôle"]);
    else { if (i === 0 && e.k === "fonte") s -= 3; s += [0, 4, 7, 9][r]; if (r === 3) oui.push(OUIP[i]); if (r === 1) att.push(DURP[i]); }
  }
  A.e.forEach(k => {
    const i = +k, r = en[i];
    if (!r) { non.push(["e", ["ne supporte pas le plein air", "ne tient pas le sel ni le chlore", "ne va pas au contact des aliments", "s'abîme dans l'huile ou l'essence"][i]]); return; }
    s += [0, 1, 3, 4][r] * (i === 1 || i === 2 ? 1.8 : 1);
    if (r === 1) att.push([FERRE(e) ? "Dehors, il rouille : peinture ou galvanisation." : e.f === "nf" ? "Dehors, à anodiser ou à peindre." : e.f === "bo" ? "Dehors, à vernir ou à lasurer." : "Le soleil l'abîme : peinture, ou version noire.", FERRE(e) ? "Avec du sel, protection sérieuse obligatoire." : "Au sel, à surveiller et à rincer.", "Pour les aliments : contact bref seulement.", "Dans l'huile : contact bref seulement."][i]);
    else oui.push([r === 3 ? "Tient dehors sans protection" : "Tient dehors", r === 3 ? "Tient le sel et le chlore" : "Tient assez bien le sel", "Accepte le contact alimentaire" + (r === 2 ? ", en qualité prévue pour" : ""), "Tient l'huile et l'essence"][i]);
  });
  if (A.t != null) {
    if (e.T < +A.t) { non.push(["t", `ne tient qu'environ ${nf(e.T)} °C`]); s -= (A.t - e.T) / 5; }
    else oui.push(`Tient environ ${nf(e.T)} °C`);
  }
  if (A.f != null) {
    const d = f - A.f;
    if (d <= -2) non.push(["f", "n'est pas assez résistant"]);
    else if (d === -1) { s -= 9; att.push("Résistance un peu juste : prévois une section plus grande."); }
    else { s -= d * 0.8; if (A.f === "3" && resi(e)) s += 4.5 * Math.max(0, Math.min(1.5, Math.log2(resi(e) / 350))); oui.push(["", "Résistance suffisante", "Résistance moyenne", "Très résistant"][f]); }
  }
  const veut = {ch: [ch, 2, 3, "casse sous les chocs", ch === 3 ? "Encaisse les chocs" : "Supporte des chocs modérés"], fr: [fr0, 2, fr0 === 3 ? 3 : 1.5, "s'use ou grippe en frottant", fr0 === 3 ? "Glisse et s'use peu, même sans graisse" : "Résiste au frottement, s'il est graissé"], so: [so, 1, 3, "est trop raide", "Souple"], tr: [tr, 1, 3, "n'est pas transparent", "Transparent"], co: [co, 2, 2, "conduit trop mal le courant", "Conduit bien le courant"], is: [is, 2, 1.5, "n'isole pas du courant", "Isole du courant"]};
  A.d.forEach(k => { const [v, min, p, n, o] = veut[k]; if (v < min) non.push([k, n]); else { s += v * p; oui.push(o); } });
  if (so === 3 && !A.d.includes("so")) { if (A.f >= 2) non.push(["so", "est trop souple"]); else s -= 6; }
  const [rho, Em] = e.ph, idx = rho && Em ? Math.sqrt(Em) / (rho / 1000) : 0;
  s += (5 - e.pv) * (A.g === "prix" ? 4 : 1.6);
  if (A.g === "leger") s += Math.min(idx, 5) * 2.4;
  if (A.g === "rigide" && Em) s += Math.log10(Em) * 5;
  if (A.g === "facile") s += (A.p != null ? w[+A.p] : Math.max(...w)) * 3;
  return {e, non, oui, att: att.concat(ATT[e.i]), s};
}
const SPEC = {bois: 3, "16mncr5": 4, "100cr6": 2, ph174: 1, alumine: 5, inconel: 2};   // demandent un traitement ou un fournisseur spécialisé
const MOULE = ["alsi7", "az91", "zamak", "pagf"];   // n'existent qu'en pièces moulées
const CANDS = Object.keys(ATT).map(i => FIX[i]);
const EURO = ["", "très bon marché", "bon marché", "prix moyen", "cher", "très cher"];
const minis = e => `<p class="mini"><span>${resi(e) != null ? "Résistance " + nf(resi(e)) + ' <span class="g" role="button" tabindex="0" data-g="mpa">MPa</span>' : "Souple"}</span><span>${dec(e.ph[0] / 1000, 2)} kg/dm³</span><span>${EURO[e.pv]}</span></p>`;
function assist() {
  const A = E.as; garde();
  $$("#as-q button").forEach(b => { const v = A[b.dataset.k], on = Array.isArray(v) ? v.includes(b.dataset.v) : v === b.dataset.v; b.setAttribute("aria-pressed", on); });
  const vide = A.p == null && !A.e.length && A.t == null && A.f == null && !A.d.length && !A.g;
  $$("#as-ex button").forEach((b, i) => b.setAttribute("aria-pressed", JSON.stringify(copie(i)) === JSON.stringify(A)));
  const R = CANDS.map(e => juge(e, A)), bons = R.filter(r => !r.non.length).sort((a, b) => b.s - a.s), box = $("#as-r"), bar = $("#as-b span");
  if (vide) { put(box, `<p class="use"><b>À toi.</b> Réponds à une première question : la façon de fabriquer trie déjà beaucoup.</p>`); put(bar, "Réponds à une question"); return; }
  const carte = (r, i) => `<section class="pk${i ? "" : " first"}"><h3><span class="dot" style="--c:var(--${r.e.f})"></span>${esc(nomC(r.e))}</h3><p>${esc(r.e.b)}</p>${minis(r.e)}<ul>${r.oui.slice(0, 5).map(t => `<li>${esc(t)}.</li>`).join("")}</ul><p><b>Attention.</b> ${r.att.map(esc).join(" ")}</p><button type="button" class="lk" data-fi="${r.e.i}">Ouvrir la fiche</button></section>`;
  let h;
  if (bons.length) {
    const autres = bons.slice(3, 9).filter(r => r.s > bons[0].s * 0.45), peu = [A.p, A.t, A.f, A.g, A.e[0], A.d[0]].filter(x => x != null).length < 2;
    h = `<h3>${bons.length > 1 ? `${bons.length} matériaux conviennent. Commence par ${bons.length > 2 ? "ces trois-là" : "ces deux-là"}` : "Un seul matériau convient"}</h3>` + (peu ? `<p class="note">Réponds à une autre question pour affiner.</p>` : "") + bons.slice(0, 3).map(carte).join("") +
      (autres.length ? `<h3>Aussi possible</h3><div class="chips">${autres.map(r => `<button type="button" class="chip" data-fi="${r.e.i}"><span class="dot" style="--c:var(--${r.e.f})"></span>${esc(nomC(r.e))}</button>`).join("")}</div>` : "");
    put(bar, `<b>${esc(nomC(bons[0].e))}</b>${bons[1] ? `, puis ${esc(nomC(bons[1].e))}` : ""}`);
  } else {
    const pres = R.slice().sort((a, b) => a.non.length - b.non.length || b.s - a.s).slice(0, 3);
    h = `<h3>Aucun matériau ne coche tout. Voici les plus proches</h3><p>Relâche la contrainte qui bloque, ou sépare la pièce en deux matériaux.</p>` + pres.map(r => `<section class="pk"><h3><span class="dot" style="--c:var(--${r.e.f})"></span>${esc(nomC(r.e))}</h3><p><b>Ce qui bloque.</b> Il ${r.non.map(x => esc(x[1])).join(", et il ")}.</p>${minis(r.e)}<button type="button" class="lk" data-fi="${r.e.i}">Ouvrir la fiche</button></section>`).join("");
    put(bar, "Aucun ne coche tout");
  }
  // écartés : une seule raison par matériau, les autres procédés résumés en une ligne
  const G = {}; let hors = 0;
  R.filter(r => r.non.length).forEach(r => {
    const n = r.non.find(x => x[0] !== "p");
    if (r.non[0][0] === "p") { hors++; return; }
    const k = n[0] === "t" ? `Tiennent moins de ${A.t} °C` : null;
    (G[k || n[1]] = G[k || n[1]] || []).push([r.e, n]);
  });
  const L = Object.entries(G).map(([k, v]) => `<li><b>${v.map(([e]) => esc(nomC(e))).join(", ")}</b> : ${v[0][1][0] === "t" ? v.map(([e]) => nf(e.T) + " °C").filter((x, i, a) => a.indexOf(x) === i).join(", ") + " au maximum" : esc(v.length > 1 ? PLUR[k] || k : k)}.</li>`);
  if (L.length || hors) h += `<h3>Écartés, et pourquoi</h3><ul class="out">${L.join("")}${hors ? `<li>${hors} autres ${["ne s'usinent pas, ou ne se vendent que moulés", "se soudent mal, ou pas du tout", "se fissurent au pliage", "ne s'impriment pas", "ne se moulent pas en série"][+A.p]}.</li>` : ""}</ul>`;
  put(box, h);
}
put($("#as-ex"), EXA.map((x, i) => `<button type="button" class="chip" data-x="${i}" aria-pressed="false">${esc(x[0])}</button>`).join(""));
put($("#as-q"), QST.map(o => `<fieldset><legend>${esc(o.t)}</legend><div class="chips">${o.o.map(([v, n]) => `<button type="button" class="chip" data-k="${o.k}" data-v="${v}" aria-pressed="false">${esc(n)}</button>`).join("")}</div>${o.n ? `<p class="note">${esc(o.n)}</p>` : ""}</fieldset>`).join(""));
$("#as-ex").addEventListener("click", ev => { const b = ev.target.closest("button"); if (b) { E.as = JSON.parse(JSON.stringify(copie(+b.dataset.x))); assist(); } });
$("#as-q").addEventListener("click", ev => {
  const b = ev.target.closest("button"); if (!b) return;
  const {k, v} = b.dataset, c = E.as[k];
  if (Array.isArray(c)) E.as[k] = c.includes(v) ? c.filter(x => x !== v) : c.concat(v).sort(); else E.as[k] = c === v ? null : v;
  assist();
});
$("#as-clr").addEventListener("click", () => { E.as = {p: null, e: [], t: null, f: null, d: [], g: null}; assist(); });
$("#as-b").addEventListener("click", () => $("#as-r").scrollIntoView({behavior: doux, block: "start"}));

/* ---------- rigide ou léger : masses à rigidité égale, carte ---------- */
const MC = {"Acier": "fe", "Fonte GJS": "fe", "Alu 6082": "nf", "Titane TA6V": "nf", "Magnésium AZ91": "nf", "Bois épicéa (fil)": "bo"};
const MN = {"PRFV tissu": "Verre et époxy, tissu", "PRFC quasi-iso": "Carbone, couches croisées", "PRFC UD (axe fibres)": "Carbone, fibres parallèles", "Bois épicéa (fil)": "Bois résineux", "PA66-GF30": "Nylon chargé verre"};
const MT = {tirant: "Tirée : seul le carbone allège vraiment", poutre: "Fléchie : l'alu pèse 40 % de moins que l'acier", plaque: "En plaque : l'alu pèse moitié moins, le bois près de sept fois moins"};
function masse(k) {
  const L = COURBES.mass.slice().sort((a, b) => a[k] - b[k]), mx = Math.max(...L.map(r => r[k])) * 1.04;
  $("#mass-t").textContent = html(MT[k]);
  put($("#mass"), L.map(r => `<div class="bar${r.n === "Acier" ? " on" : ""}"><span class="bl">${esc(MN[r.n] || r.n)}</span><span class="bt"><i style="--c:var(--${MC[r.n] || "co"});width:${(r[k] / mx * 100).toFixed(1)}%"></i><b style="left:${(100 / mx).toFixed(1)}%"></b></span><span class="bv">× ${dec(r[k], 2)}</span></div>`).join(""));
}
$("#c-leger .seg").addEventListener("click", ev => { const b = ev.target.closest("button"); if (!b) return; presse(b.parentNode, b); masse(b.dataset.m); });
masse("poutre");
const CARTE = ["s235", "gjl", "a6082", "cu", "ta6v", "az91", "alumine", "sic", "wc", "verre", "pehd", "pa66", "pom", "pla", "pc", "nbr", "tpu", "prfc", "prfv", "pagf", "bois"];
const ENV = [["Métaux", "nf", "Métaux", "r", 0], ["Céramiques techniques", "ce", "Céramiques", "l", 0.1], ["Composites", "co", "Composites", "l", 0.6], ["Bois ∥ fil", "bo", "Bois", "l", 0], ["Polymères", "po", "Plastiques", "r", 0], ["Élastomères", "el", "Caoutchoucs", "r", 0]];
const ash = $("#ash-s"); let ashP = [];
$("#ash-leg").innerHTML = [["fe", "Aciers, fontes"], ["nf", "Autres métaux"], ["ce", "Céramiques"], ["co", "Composites"], ["bo", "Bois"], ["po", "Plastiques"], ["el", "Caoutchoucs"]].map(([k, n]) => `<span class="r"><i style="--c:var(--${k})"></i>${n}</span>`).join("");
function carte() {
  const W = ash.clientWidth, H = ash.clientHeight; if (!W || !H) return;
  const nar = W < 560, m = {l: 48, r: 10, t: 10, b: 46}, x0 = 2, x1 = Math.log10(30000), y0 = Math.log10(0.0005), y1 = 3;
  const kx = (W - m.l - m.r) / (x1 - x0), ky = (H - m.t - m.b) / (y1 - y0), X = v => m.l + (Math.log10(v) - x0) * kx, Y = v => H - m.b - (Math.log10(v) - y0) * ky;
  let g = `<defs><clipPath id="ashc"><rect x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}"/></clipPath></defs>`;
  [0.001, 0.01, 0.1, 1, 10, 100, 1000].forEach(v => { g += `<line class="gr" x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}"/><text class="tk" x="${m.l - 6}" y="${Y(v) + 5}" text-anchor="end">${v >= 1 ? nf(v) : String(v).replace(".", ",")}</text>`; });
  [100, 1000, 10000].forEach(v => { g += `<line class="gr" y1="${m.t}" y2="${H - m.b}" x1="${X(v)}" x2="${X(v)}"/><text class="tk" x="${X(v)}" y="${H - m.b + 18}" text-anchor="${v === 100 ? "start" : "middle"}">${nf(v)}</text>`; });
  g += `<text class="at" x="${(m.l + W - m.r) / 2}" y="${H - 6}" text-anchor="middle">Lourd → (kg/m³)</text><text class="at" transform="translate(12 ${(m.t + H - m.b) / 2}) rotate(-90)" text-anchor="middle">Rigide → (GPa)</text><g clip-path="url(#ashc)">`;
  const geo = {};
  ENV.forEach(([k, f]) => {
    const e = COURBES.ell[k]; if (!e) return;
    const c = geo[k] = {x: X(Math.pow(10, e[0])), y: Y(Math.pow(10, e[1])), rx: e[2] * kx, ry: e[3] * ky};
    g += `<ellipse class="env" cx="${c.x}" cy="${c.y}" rx="${c.rx}" ry="${c.ry}" style="fill:var(--${f});stroke:var(--${f})"/>`;
  });
  g += `<line class="rl" x1="${X(100)}" y1="${Y(210 * 100 / 7850)}" x2="${X(30000)}" y2="${Y(210 * 30000 / 7850)}"/>`;
  ashP = CARTE.map(i => ({e: FIX[i], x: X(FIX[i].ph[0]), y: Y(FIX[i].ph[1])}));
  ashP.forEach(p => { g += `<circle class="pt" cx="${p.x}" cy="${p.y}" r="6" style="fill:var(--${p.e.f})"/>`; });
  g += `</g>`;
  ENV.forEach(([k, f, lab, cote, dy]) => {
    const c = geo[k]; if (!c) return;
    const yy = c.y - dy * c.ry, half = c.rx * Math.sqrt(Math.max(0, 1 - dy * dy)), w = lab.length * 7.4;
    let x, a = "start", ty = yy + 4;
    if (cote === "r") { x = c.x + half + 7; if (x + w > W - m.r) { x = Math.min(c.x, W - m.r - w / 2); a = "middle"; ty = c.y + c.ry + 18; } }
    else { x = c.x - half - 7; a = "end"; if (x - w < m.l) { x = Math.max(c.x, m.l + w / 2); a = "middle"; ty = c.y - c.ry - 8; } }
    g += `<text x="${x}" y="${ty}" text-anchor="${a}" style="font-weight:600">${lab}</text>`;
  });
  ash.innerHTML = g;
}
function carteTip(e) {
  const r = ash.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, tip = $("#ash .tip"); let b = null, bd = 32;
  ashP.forEach(p => { const d = Math.hypot(p.x - px, p.y - py); if (d < bd) { bd = d; b = p; } });
  if (!b) { tip.hidden = true; return; }
  put(tip, `<b>${esc(nomC(b.e))}</b><br>${nf(b.e.ph[0])} kg/m³<br>E = ${court(b.e.ph[1])} GPa`); tip.hidden = false;
  tip.style.left = Math.min(Math.max(b.x + 12, 4), ash.clientWidth - tip.offsetWidth - 4) + "px"; tip.style.top = Math.max(b.y - tip.offsetHeight - 10, 4) + "px";
}
ash.addEventListener("pointermove", carteTip); ash.addEventListener("pointerdown", carteTip); ash.addEventListener("pointerleave", () => { $("#ash .tip").hidden = true; });
const roA = new ResizeObserver(carte); roA.observe(ash);

/* ---------- propriétés, courbes de traction ---------- */
put($("#pts tbody"), PTS.map(([i, n, ...v]) => `<tr><td><button type="button" class="lk" data-fi="${i}">${esc(n)}</button></td>${v.map(k => `<td><span class="p5" role="img" aria-label="${k} sur 5">${[1, 2, 3, 4, 5].map(j => `<i${j <= k ? ' class="f"' : ""}></i>`).join("")}</span></td>`).join("")}</tr>`).join(""));
const TC = [["42CrMo4", "42CrMo4 traité", "navy"], ["S235", "Acier S235", "fe"], ["6061-T6", "Alu 6061-T6", "nf"], ["GJL-250", "Fonte grise", "grey"]];
leg("#ten-leg", TC.map(t => [t[1], t[2]]));
let zoom = false;
const chT = chart($("#ten"), nar => ({
  id: "ten", x: [0, zoom ? 0.8 : 32], y: [0, zoom ? 1050 : 1250], xt: zoom ? [0, 0.2, 0.4, 0.6, 0.8] : [0, 10, 20, 30], yt: zoom ? [0, 250, 500, 750, 1000] : [0, 250, 500, 750, 1000, 1250],
  xl: "Allongement de la barre (%)", yl: "Contrainte (MPa)", s: TC.map(([k, , c]) => ({p: COURBES.ten[k], c, end: [-1]})),
  an: (X, Y) => zoom
    ? `<text x="${X(0.36)}" y="${Y(700)}">Même pente :</text><text x="${X(0.36)}" y="${Y(700) + 18}">même rigidité</text><line class="ld" x1="${X(0.35)}" y1="${Y(700) - 2}" x2="${X(0.315)}" y2="${Y(660)}"/><text x="${X(0.79)}" y="${Y(270) - 26}" text-anchor="end">Re : le début du plat</text>`
    : `<text x="${X(19)}" y="${Y(435) - 12}" text-anchor="middle">Rm, le sommet</text><text x="${X(30.5)}" y="${Y(330) + 26}" text-anchor="end">la barre casse</text><text x="${X(3)}" y="${Y(90)}">${nar ? "la fonte casse tout de suite" : "la fonte casse tout de suite, à 0,55 %"}</text>`,
  tip: x => `<b>${dec(x, zoom ? 2 : 1)} %</b><br>` + TC.map(([k, n]) => { const v = interp(COURBES.ten[k], x); return `${n} : ${v == null ? "cassée" : nf(v) + " MPa"}`; }).join("<br>")
}));
$("#c-traction .seg").addEventListener("click", ev => { const b = ev.target.closest("button"); if (!b) return; presse(b.parentNode, b); zoom = b.dataset.t === "zoom"; chT.draw(); });

/* ---------- alliages : arbre ---------- */
put($("#tree"), TREE.map(([n, s, f, L]) => `<section><h4><span class="dot" style="--c:var(--${f})"></span>${n}, ${s}</h4><ul>${L.map(([t, ...F]) => `<li><span>${esc(t)}</span><div>${F.map(([i, x]) => `<button type="button" class="chip" data-fi="${i}">${esc(x)}</button>`).join("")}</div></li>`).join("")}</ul></section>`).join(""));

/* ---------- grains : surface d'un acier vue au microscope ---------- */
const cv = $("#gr-c"), gd = $("#gr-d");
const has = (i, j, k) => { let h = Math.imul(i * 374761393 + j * 668265263 + k * 69069, 1274126177); h ^= h >>> 15; h = Math.imul(h, 2246822519); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
const taille = v => 3 * Math.pow(200 / 3, v / 100), hall = d => 70 + 0.74 / Math.sqrt(d * 1e-6);
let grF = 0;
function grains() {
  const d = taille(+gd.value), dd = d < 10 ? Math.round(d) : d < 50 ? Math.round(d) : Math.round(d / 5) * 5, Re = Math.round(hall(d) / 5) * 5;
  put($("#gr-t"), `Grains de ${dd} µm : le métal tient jusqu'à ${Re} MPa`); put($("#gr-o"), `${dd} µm`);
  put($("#gr-b"), [["Gros, 200 µm", 120], ["Courants, 20 µm", 235], ["Très fins, 5 µm", 400]].map(([n, v]) => barre(n, v, 500, v + " MPa", "grey")).concat(barre(`Les tiens, ${dd} µm`, Re, 500, Re + " MPa", "fe", 1)).join(""));
  cancelAnimationFrame(grF); grF = requestAnimationFrame(() => peint(d));
}
function peint(d) {
  const W0 = cv.clientWidth, H0 = cv.clientHeight; if (!W0) return;
  const k = Math.min(devicePixelRatio || 1, 2), W = cv.width = Math.round(W0 * k), H = cv.height = Math.round(H0 * k), ctx = cv.getContext("2d");
  const lit = v => { cv.style.color = `var(${v})`; return getComputedStyle(cv).color.match(/[\d.]+/g).slice(0, 3).map(Number); };
  const bg = lit("--bg"), fe = lit("--fe"), ink = lit("--ink"), im = ctx.createImageData(W, H), px = im.data;
  const c = d * W / 150, nx = Math.ceil(W / c) + 3, ny = Math.ceil(H / c) + 3, G = new Float32Array(nx * ny * 6);   // 150 µm de large
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const o = (j * nx + i) * 6, a = has(i, j, 3) * Math.PI;
    G[o] = (i - 1 + 0.12 + 0.76 * has(i, j, 1)) * c; G[o + 1] = (j - 1 + 0.12 + 0.76 * has(i, j, 2)) * c; G[o + 2] = 0.1 + 0.42 * has(i, j, 4); G[o + 3] = Math.cos(a); G[o + 4] = Math.sin(a);
  }
  const e = 1.15 * k, pas = 7 * k, raye = c > 20 * k;
  for (let y = 0, q0 = 0; y < H; y++) for (let x = 0; x < W; x++, q0 += 4) {
    const ci = Math.floor(x / c) + 1, cj = Math.floor(y / c) + 1; let d1 = 1e9, d2 = 1e9, b = 0, b2 = 0;
    for (let j = Math.max(0, cj - 1); j <= cj + 1 && j < ny; j++) for (let i = Math.max(0, ci - 1); i <= ci + 1 && i < nx; i++) {
      const o = (j * nx + i) * 6, ux = x - G[o], uy = y - G[o + 1], r = ux * ux + uy * uy;
      if (r < d1) { d2 = d1; b2 = b; d1 = r; b = o; } else if (r < d2) { d2 = r; b2 = o; }
    }
    const sx = G[b2] - G[b], sy = G[b2 + 1] - G[b + 1], bord = (d2 - d1) / (2 * Math.sqrt(sx * sx + sy * sy) + 1e-6);   // distance au joint
    let t = G[b + 2], n = 0;
    if (raye && (((x * G[b + 3] + y * G[b + 4]) % pas) + pas) % pas < 1.1 * k) t += 0.3;
    if (bord < e) n = Math.min(1, (e - bord) / (0.7 * k));
    for (let z = 0; z < 3; z++) { const u = bg[z] + (fe[z] - bg[z]) * t; px[q0 + z] = u + (ink[z] - u) * n * 0.85; }
    px[q0 + 3] = 255;
  }
  ctx.putImageData(im, 0, 0);
}
gd.addEventListener("input", grains);
const roG = new ResizeObserver(() => { if (cv.clientWidth) peint(taille(+gd.value)); }); roG.observe(cv);
grains();
const mode = () => { if (cv.clientWidth) peint(taille(+gd.value)); };
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", mode);
const moT = new MutationObserver(mode); moT.observe(document.documentElement, {attributes: true, attributeFilter: ["data-theme"]});

/* ---------- fatigue, fluage, froid ---------- */
put($("#tf-body"), COURBES.tf.map(([n, t, s]) => `<tr><td>${esc(n)}</td><td class="n">${nf(t - 1e-6)} °C</td><td class="n">${s < 0 ? "−" + -s : nf(s)} °C</td></tr>`).join(""));
const p10 = x => { let e = Math.floor(x + 1e-9), m = Math.pow(10, x - e); if (m >= 9.95) { m = 1; e++; } return e < 6 ? nf(Math.round(m * 10) / 10 * Math.pow(10, e)) : `${dec(m * Math.pow(10, e - 6), m * Math.pow(10, e - 6) < 10 ? 1 : 0)} million${m * Math.pow(10, e - 6) >= 2 ? "s" : ""}`; };
const WO = [["acier", "Acier, Rm = 800 MPa", "fe"], ["alu", "Alu 6061-T6, Rm = 310 MPa", "nf"]];
leg("#wo-leg", WO.map(t => [t[1], t[2]]));
chart($("#wo"), nar => ({
  id: "wo", x: [3, 8], y: [0, 800], xt: nar ? [3, 5, 8] : [3, 4, 5, 6, 7, 8], yt: [0, 200, 400, 600, 800], fx: v => ({3: "1 000", 4: "10 000", 5: "100 000", 6: "1 million", 7: "10 millions", 8: "100 millions"})[v], xl: "Nombre de cycles", yl: "Effort répété (MPa)",
  s: WO.map(([k, , c]) => ({p: COURBES.wo[k], c})),
  an: (X, Y) => `<text x="${X(8)}" y="${Y(400) + 22}" text-anchor="end">plancher : 400 MPa</text><text x="${X(7.9)}" y="${Y(110) + 26}" text-anchor="end">l'alu continue de baisser</text>`,
  tip: x => `<b>${p10(x)} cycles</b><br>` + WO.map(([k, n]) => `${n.split(",")[0]} : ${nf(interp(COURBES.wo[k], x))} MPa`).join("<br>")
}));
chart($("#cr"), () => ({
  id: "cr", x: [0, 1], y: [0, 2.4], ml: 30, xl: "Temps, sous une charge qui ne change pas", yl: "Allongement", bands: [[0, 0.25, "ralentit", "zone"], [0.25, 0.8, "stable", null], [0.8, 1, "accélère", "zone"]], s: [{p: COURBES.cr, c: "fe", end: [-1]}],
  an: (X, Y) => `<text x="${X(0.95)}" y="${Y(1.95)}" text-anchor="end">rupture</text>`
}));
const KV = [["acier", "Acier S355J2", "navy"], ["inox", "Inox 304", "fe"]];
leg("#kv-leg", KV.map(t => [t[1], t[2]]));
chart($("#kv"), nar => ({
  id: "kv", nz: 1, x: [-120, 60], y: [0, 200], xt: nar ? [-120, -60, 0, 60] : [-120, -90, -60, -30, 0, 30, 60], yt: [0, 50, 100, 150, 200], xl: "Température (°C)", yl: "Énergie du choc (J)", s: KV.map(([k, , c]) => ({p: COURBES.kv[k], c})),
  an: (X, Y) => `<circle class="pt" cx="${X(-20)}" cy="${Y(27)}" r="6" style="fill:var(--navy)"/><text x="${X(-14)}" y="${Y(27) + 5}">J2 : 27 J à −20 °C</text>`,
  tip: x => `<b>${nf(x)} °C</b><br>` + KV.map(([k, n]) => `${n} : ${nf(interp(COURBES.kv[k], x))} J`).join("<br>")
}));
const FL = ["Éprouvette polie", "Surface usinée", "Diamètre 25 mm", "Angle arrondi, épaulement"];
put($("#fat"), COURBES.fat.map((v, i) => barre(FL[i], v, 400, nf(v) + " MPa", "fe", i === 3)).join(""));

/* ---------- aciers : carbone, effet des éléments ---------- */
const CAR = [[0.1, 38], [0.2, 44], [0.3, 50], [0.4, 56], [0.45, 59], [0.5, 60], [0.6, 62]];
chart($("#ca"), nar => ({
  id: "ca", x: [0.05, 0.65], y: [30, 70], xt: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6], yt: [30, 40, 50, 60, 70], xl: "Carbone dans l'acier (%)", yl: "Dureté (HRC)", s: [{p: CAR, c: "fe"}],
  an: (X, Y) => [["S235", 0.12, 1], ["25CrMo4", 0.25, 1], ["42CrMo4", 0.42, 1], ["C60", 0.6, -1]].map(([n, x, s]) => { const y = interp(CAR, x); return `<circle class="pt" cx="${X(x)}" cy="${Y(y)}" r="6" style="fill:var(--fe)"/><text x="${X(x) + (s < 0 ? 0 : 6)}" y="${Y(y) + (s < 0 ? -12 : 22)}"${s < 0 ? ' text-anchor="middle"' : ""}>${n}</text>`; }).join(""),
  tip: x => { const v = interp(CAR, x); return v == null ? "<b>hors mesures</b>" : `<b>${dec(x, 2)} % de carbone</b><br>jusqu'à ${nf(v)} HRC`; }
}));
const FLECHE = {2: ['<span class="up">▲▲</span>', "améliore beaucoup"], 1: ['<span class="up">▲</span>', "améliore"], 0: ["", "sans effet notable"], "-1": ['<span class="bas">▼</span>', "dégrade"], "-2": ['<span class="bas">▼▼</span>', "dégrade beaucoup"]};
put($("#fx thead"), `<tr><th>Élément</th>${FXC.map(c => `<th>${c}</th>`).join("")}</tr>`);
put($("#fx tbody"), FXM.map(([s, ...v]) => `<tr><td><button type="button" data-e="${s}"><b>${s}</b>${ELN[s]}</button></td>${v.map((x, i) => `<td title="${FXC[i]} : ${FLECHE[x][1]}"><span class="vh">${FLECHE[x][1]}</span>${FLECHE[x][0].replace("<span", '<span aria-hidden="true"')}</td>`).join("")}</tr>`).join(""));
$("#fx").addEventListener("click", ev => { const b = ev.target.closest("[data-e]"); if (b) { E.el = b.dataset.e; E.elf = 0; element(); dou = origine(); cible = "#el-f"; va("elements"); } });

/* ---------- lire un nom ---------- */
const di = $("#dec-in"), DEX = ["S235JR", "C45", "42CrMo4", "X5CrNi18-10", "EN-GJS-400-15", "EN AW-6082-T6", "CuZn39Pb3", "10.9", "A4-80", "PA66-GF30", "42CD4", "1.4404", "TA6V", "AZ91", "AlSi10Mg", "Viton"];
put($("#dec-ex"), DEX.map(x => `<button type="button" class="chip">${esc(x)}</button>`).join(""));
function nom() {
  const v = di.value, o = $("#dec-out"); E.dec = v;
  let r = null; try { r = decode(v); } catch (_) {}
  if (!v.trim()) { put(o, `<p class="note">Tape un nom, ou touche un exemple.</p>`); return; }
  if (!r) { put(o, `<p>Je ne reconnais pas « ${esc(v)} ». Vérifie les majuscules et les tirets, ou essaie S355J2, 42CrMo4, X5CrNi18-10, EN-GJS-400-15, 6082-T6, CuSn12, TA6V, 8.8, PA66-GF30 ou Téflon.</p>`); return; }
  const f = ficheDe(r.title);
  put(o, `<h3>${esc(r.title)}</h3><p class="kind">${esc(r.kind)}</p>` + (r.pre ? `<p>${esc(r.pre)}</p>` : "") + `<ul class="nm">${r.segs.map(([c, t]) => `<li><b>${esc(c)}</b><span>${esc(t)}</span></li>`).join("")}</ul>` + (r.note ? `<p>${lie(r.note, new Set())}</p>` : "") + (f ? `<button type="button" class="btn" data-fi="${f}">Ouvrir la fiche ${esc(nomC(FIX[f]))}</button>` : ""));
}
di.addEventListener("input", nom);
$("#dec-ex").addEventListener("click", ev => { const b = ev.target.closest("button"); if (b) { di.value = b.textContent; nom(); } });
$("#dec-clr").addEventListener("click", () => { di.value = ""; nom(); di.focus(); });
nom();

/* ---------- tremper ---------- */
function refroidit(i) {
  const [, n, d, , t] = TR[i];
  put($("#tr-r"), `<div class="res"><p class="big">${n} : ${d}</p><p>${lie(t, new Set(["mpa"]))}</p></div><div class="bars">${TR.map((x, j) => barre(x[0], x[3], 700, x[2], j === i ? "fe" : "grey", j === i)).join("")}</div>`);
}
$("#tr-seg").addEventListener("click", ev => { const b = ev.target.closest("button"); if (!b) return; presse(b.parentNode, b); refroidit(+b.dataset.q); });
refroidit(3);
const rd = $("#rv-d");
leg("#rv-leg", [["42CrMo4", "navy"], ["C45", "fe"]]);
const chR = chart($("#rv"), () => ({
  id: "rv", x: [90, 660], y: [15, 65], xt: [100, 200, 300, 400, 500, 600], yt: [20, 30, 40, 50, 60], xl: "Température du revenu (°C)", yl: "Dureté (HRC)", bands: [[250, 400, "à éviter", "red"]], s: [{p: RV.mo, c: "navy", pt: 1}, {p: RV.c45, c: "fe", pt: 1}],
  an: (X, Y) => { const t = +rd.value; return `<line class="hair" x1="${X(t)}" x2="${X(t)}" y1="${Y(65)}" y2="${Y(15)}"/>`; },
  tip: x => `<b>${nf(x)} °C</b><br>42CrMo4 : ${n3(interp(RV.mo, x) && Math.round(interp(RV.mo, x)))} HRC<br>C45 : ${n3(interp(RV.c45, x) && Math.round(interp(RV.c45, x)))} HRC`
}));
function revenu() {
  const t = +rd.value, h = interp(RV.mo, t), re = interp(RV.re, t);
  put($("#rv-o"), `${t} °C`);
  put($("#rv-t"), h != null ? `Revenu à ${t} °C : le 42CrMo4 garde ${Math.round(h)} HRC` : t < 200 ? `Revenu à ${t} °C : le 42CrMo4 reste presque aussi dur qu'après la trempe` : `Revenu à ${t} °C : le 42CrMo4 passe sous 32 HRC`);
  put($("#rv-u"), t <= 220 ? "<b>Emploi.</b> Très dur, encore peu tenace : lames, outils, roulements, surfaces cémentées." : t < 400 ? "<b>À éviter.</b> Entre 250 et 400 °C environ, beaucoup d'aciers deviennent plus cassants, sans rien y gagner." : t <= 480 ? `<b>Emploi.</b> Dur et élastique : ressorts, outils à main.${re ? ` Re ≈ ${nf(Math.round(re / 50) * 50)} MPa.` : ""}` : `<b>Emploi.</b> Le bon compromis des axes, arbres et bielles : c'est l'état +QT.${re ? ` Re ≈ ${nf(Math.round(re / 50) * 50)} MPa.` : " Re continue de baisser."}`);
  chR.draw();
}
rd.addEventListener("input", revenu); revenu();

/* ---------- souder : carbone équivalent ---------- */
const CEE = ["C", "Mn", "Cr", "Mo", "V", "Ni", "Cu"], CED = [1, 6, 5, 5, 5, 15, 15];
put($("#ce-p"), CEV.map((x, i) => `<button type="button" class="chip" data-i="${i}" aria-pressed="false">${x[0]}</button>`).join(""));
put($("#ce-i"), CEE.map(e => `<label for="ce-${e}">${ELN[e]}<input id="ce-${e}" inputmode="decimal" autocomplete="off"></label>`).join(""));
function cev(depuis) {
  const v = CEE.map(e => { const x = parseFloat($("#ce-" + e).value.replace(",", ".")); return isFinite(x) && x >= 0 ? x : 0; });
  const T = v.map((x, i) => x / CED[i]).reduce((a, b) => a + b, 0), r = Math.round(T * 100) / 100, n = depuis != null ? CEV[depuis][0] : "Ta composition";
  const [c, t, d] = r <= 0.4 ? ["ok", "se soude sans précaution", "MIG-MAG, électrode ou TIG, sans préchauffer. Au-delà de 25 à 30 mm d'épaisseur, préchauffe quand même."] : r <= 0.6 ? ["mid", "préchauffage à prévoir", "Vers 100 à 250 °C selon l'épaisseur, avec des électrodes bien sèches."] : ["ko", "risque de fissure", "Préchauffage vers 200 à 300 °C obligatoire et refroidissement lent."];
  $$("#ce-p button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.i === depuis));
  put($("#ce-r"), `<div class="res"><p class="big"><span class="${c}">CEV ${dec(r, 2)} : ${t}</span></p><p>${n} : ${v.map((x, i) => x ? dec(x, 2).replace(/0$/, "") + (CED[i] > 1 ? "/" + CED[i] : "") : null).filter(Boolean).join(" + ") || "0"} = ${dec(r, 2)}</p><p>${d}${n === "25CrMo4" ? " Exception : en tube très mince, il se soude sans préchauffer." : ""}</p></div>`);
}
function acier(i) { E.ce = i; CEE.forEach((e, j) => { $("#ce-" + e).value = String(CEV[i][j + 1]).replace(".", ","); }); cev(i); }
$("#ce-p").addEventListener("click", ev => { const b = ev.target.closest("button"); if (b) acier(+b.dataset.i); });
$("#ce-i").addEventListener("input", () => { E.ce = null; cev(); });
acier(E.ce);

/* ---------- plier ---------- */
const pm = $("#pl-m"), pe = $("#pl-e");
pm.innerHTML = PLI.map((x, i) => `<option value="${i}">${esc(x[0])}</option>`).join(""); pm.value = "4";
function pli() {
  const [n, L, t] = PLI[+pm.value], e = +pe.value, k = (L.find(x => e <= x[0]) || L[L.length - 1])[1], r = Math.max(0.5, Math.round(k * e * 2) / 2);
  put($("#pl-o"), `${String(e).replace(".", ",")} mm`);
  put($("#pl-r"), `<div class="res"><p class="big">Rayon intérieur : ${String(r).replace(".", ",")} mm ou plus</p><p>${esc(n)}, ${String(e).replace(".", ",")} mm : ${String(k).replace(".", ",")} fois l'épaisseur. ${esc(t)}</p></div>`);
}
pm.addEventListener("change", pli); pe.addEventListener("input", pli); pli();

/* ---------- imprimer, prix ---------- */
put($("#im-b"), IMP.map(([n, a, b]) => barre(n + ", fils", a, 60, a + " MPa", "po", 1) + barre(n + ", couches", b, 60, b + " MPa", "grey")).join(""));
put($("#pr-b"), PRX.map(([n, v, f]) => barre(n, v, 22, "× " + String(v).replace(".", ","), f, v === 1)).join(""));

/* ---------- reconnaître un métal ---------- */
put($("#rc-q"), RCQ.map(([k, t, o]) => `<fieldset><legend>${esc(t)}</legend><div class="chips">${o.map(([v, n]) => `<button type="button" class="chip" data-k="${k}" data-v="${v}" aria-pressed="false">${esc(n)}</button>`).join("")}</div></fieldset>`).join(""));
function reconnait() {
  const R = E.rc, n = Object.keys(R).length;
  $$("#rc-q button").forEach(b => b.setAttribute("aria-pressed", R[b.dataset.k] === b.dataset.v));
  const L = RCL.filter(x => (!R.a || x[2].includes(R.a)) && (!R.c || x[3].includes(R.c)) && (!R.p || x[4].includes(R.p)) && (!R.e || x[5].includes(R.e)));
  const li = `<ul class="out">${L.map(x => `<li><button type="button" class="lk" data-fi="${x[1]}">${esc(x[0])}</button>, ${String(x[6]).replace(".", ",")} kg/dm³. ${esc(x[7])}</li>`).join("")}</ul>`;
  if (!n) { put($("#rc-r"), `<details><summary>Voir les ${L.length} métaux de la liste</summary>${li}</details>`); return; }
  put($("#rc-r"), `<h3>${L.length > 1 ? `${L.length} métaux possibles` : L.length ? `C'est sans doute : ${L[0][0].toLowerCase()}` : "Rien ne correspond à tout cela"}</h3>` + (L.length ? li : `<p>Vérifie une observation : une couche de zinc, de chrome ou de peinture trompe sur la couleur. Lime un coin caché.</p>`) + `<p><button type="button" class="lk" id="rc-0">Recommencer</button></p>`);
}
$("#rc-q").addEventListener("click", ev => { const b = ev.target.closest("button"); if (!b) return; const {k, v} = b.dataset; if (E.rc[k] === v) delete E.rc[k]; else E.rc[k] = v; reconnait(); });
$("#rc-r").addEventListener("click", ev => { if (ev.target.id === "rc-0") { E.rc = {}; reconnait(); } });
reconnait();

/* ---------- fiches ---------- */
const MOTW = ["Non", "Difficile", "Possible", "Facile"], PROC = ["Usiner", "Souder", "Plier", "Imprimer en 3D", "Mouler en série"];
const MOTE = [["Non", "À protéger", "Bien", "Très bien"], ["Non", "Mal", "Assez bien", "Très bien"], ["Non", "À éviter", "Oui, qualité alimentaire", "Oui"], ["Non", "Peu", "Bien", "Très bien"]], MIL = ["Dehors", "Mer, sel, chlore", "Aliments", "Huile, essence"];
const RESU = {po: "à la limite, ou à la rupture"};
function fiche(id) {
  const e = id && FIX[id], box = $("#f-card");
  $("#f-top").hidden = !!e;
  if (!e) { box.innerHTML = ""; document.title = TITRE; return; }
  const v = new Set(), t = (k, x, g) => `<div><span>${g ? `<span class="g" role="button" tabindex="0" data-g="${g}">${k}</span>` : k}</span><b>${x}</b></div>`, [rho, Em, la, al] = e.ph, rr = resi(e);
  const kv = (K, W, S) => `<dl class="kv">${K.map((k, i) => `<dt>${k}</dt><dd>${Array.isArray(W[0]) ? W[i][+S[i]] : W[+S[i]]}</dd>`).join("")}</dl>`;
  const soeurs = FI.filter(x => x !== e && x.k === e.k).slice(0, 14);
  put(box, `<article class="fiche"><p class="fam"><span class="dot" style="--c:var(--${e.f})"></span>${FAMN[e.f]}</p><h2>${esc(nomC(e))}</h2>${e.o ? `<p class="fam">Nom exact : ${esc(e.n)}</p>` : ""}<p class="lead">${esc(e.b)}</p>` +
    `<div class="tiles">${rr != null ? t(e.r[0] != null ? "Se déforme vers" : "Casse vers", nf(rr) + " MPa", e.r[0] != null ? "limitedelasticitere" : "resistancerm") : ""}${Em ? t("Rigidité E", (Em < 0.1 ? court(Em * 1000) + " MPa" : court(Em) + " GPa"), "moduledyounge") : ""}${rho ? t("Masse", dec(rho / 1000, 2) + " kg/dm³", "massevolumique") : ""}${e.T ? t("Tient jusqu'à", nf(e.T) + " °C") : ""}${t("Prix à volume égal", EURO[e.pv])}</div>` +
    `<div class="g2"><section><h3>Points forts</h3><p>${lie(e.plus, v)}.</p></section><section><h3>Limites</h3><p>${lie(e.moins, v)}.</p></section></div>` +
    `<h3>On en fait</h3><p>${lie(e.u, v)}.</p>` + (e.t ? `<p class="use"><b>À savoir.</b> ${lie(e.t, v)}</p>` : "") +
    `<div class="g2"><section><h3>Comment il se travaille</h3>${kv(PROC, MOTW, e.w)}</section><section><h3>Où il tient</h3>${kv(MIL, MOTE, e.e)}</section></div>` +
    `<div class="g2">${e.m && e.m.length ? `<section><h3>Résistance</h3><dl class="kv">${e.m.map(([k, x]) => `<dt>${lie(k, v)}</dt><dd>${esc(x)}</dd>`).join("")}</dl></section>` : ""}<section><h3>Autres propriétés</h3><dl class="kv"><dt>Conduction de la chaleur λ</dt><dd>${la == null ? "—" : court(la) + " W/(m·K)"}</dd><dt><span class="g" role="button" tabindex="0" data-g="dilatation">Dilatation α</span></dt><dd>${al == null ? "—" : court(al) + " × 10⁻⁶ par °C"}</dd></dl>${e.pf ? `<p class="note">Valeurs typiques de sa famille.</p>` : ""}</section></div>` +
    `<h3>Composition</h3>${Array.isArray(e.c) ? `<div class="comp">${e.c.map(([s, x]) => `<span><b>${esc(s)}</b> ${esc((ELN[s] ? ELN[s] + " " : "") + x)}</span>`).join("")}</div>` : `<p>${esc(e.c)}</p>`}` +
    (e.a ? `<h3>Autres noms</h3><p>${esc(e.a)}</p>` : "") +
    (e.r[0] != null || e.r[1] != null ? `<details class="more" id="mc"><summary>Courbes : traction, torsion, flexion, flambage</summary><div></div></details>` : "") +
    (soeurs.length ? `<h3>Dans la même famille</h3><div class="chips">${soeurs.map(x => `<button type="button" class="chip" data-fi="${x.i}">${esc(nomC(x))}</button>`).join("")}</div>` : "") +
    `<p class="note">Valeurs typiques, pour comparer. <a href="#${e.g}">Voir la partie ${esc($("#c-" + e.g).dataset.t)}</a> · <a href="#fiches">Toutes les fiches</a></p></article>`);
  document.title = nomC(e) + " · " + TITRE;
  const mc = $("#mc"); if (mc) mc.addEventListener("toggle", () => { if (mc.open && !mc.dataset.ok) { mc.dataset.ok = 1; courbes(e, $("div", mc)); } });
}
const TITRE = document.title;
put($("#f-list"), Object.keys(FAMN).map(f => `<h3><span class="dot" style="--c:var(--${f})"></span>${FAMN[f]}</h3><div class="idx">${FI.filter(e => e.f === f).map(e => `<button type="button" class="chip" data-fi="${e.i}">${esc(nomC(e))}</button>`).join("")}</div>`).join(""));

/* ---------- courbes d'une fiche (chargées à l'ouverture) ---------- */
let MCU = null;
const MCV = [["tc", "Traction, compression"], ["tg", "Torsion"], ["fl", "Flexion"], ["bk", "Flambage"]], DUC = {pal: 1, met: 1, pol: 1}, CRU = {fra: 1, pfr: 1, cmp: 1, bet: 1};
function gradue(a, b, n) {
  const raw = (b - a) / n, mag = Math.pow(10, Math.floor(Math.log10(raw))), r = raw / mag, st = (r <= 1 ? 1 : r <= 2 ? 2 : r <= 2.5 ? 2.5 : r <= 5 ? 5 : 10) * mag, t = [];
  for (let i = Math.ceil(a / st - 1e-9); i * st <= b + st * 1e-9; i++) t.push(+(i * st).toPrecision(12));
  return t;
}
const borne = (p, a, b) => { const v = p.filter(r => r[0] >= a && r[0] <= b).map(r => r[1]); [a, b].forEach(x => { const w = interp(p, x); if (w != null) v.push(w); }); return [Math.min(0, ...v), Math.max(0, ...v)]; };
function axes(x0, x1, y0, y1) {
  const px = (x1 - x0) * 0.04, py = (y1 - y0) * 0.1, X = [x0 < 0 ? x0 - px : 0, x1 + px], Y = [y0 < 0 ? y0 - py : 0, y1 + py], yt = gradue(Y[0], Y[1], 5);
  return {x: X, y: Y, xt: gradue(X[0], X[1], 5), yt, ml: Math.max(46, 22 + 7.5 * Math.max(...yt.map(v => n3(v).length)))};
}
const ligne = (X, Y, a, b, v, t) => `<line class="rl" x1="${X(a)}" x2="${X(b)}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${X(b) - 2}" y="${Y(v) - 7}" text-anchor="end">${t}</text>`;
function flamb(d) {   // Rankine : σ = Rc / [1 + (λ/λc)²] ; Euler : σ = π²E / λ² au-delà de λc
  const Em = d.E * 1000, R = d.bk.Rc, lc = Math.PI * Math.sqrt(Em / R), r = [], e = [];
  for (let l = 0; l <= 200; l += 2) r.push([l, R / (1 + (l / lc) ** 2)]);
  if (lc <= 200) { e.push([lc, R]); for (let l = Math.floor(lc / 2) * 2 + 2; l <= 200; l += 2) e.push([l, Math.PI ** 2 * Em / (l * l)]); }
  return {r, e, lc};
}
function mcCfg(e, d, v) {
  const c = e.f, du = DUC[d.t], seuil = d.t === "pal" ? "Re" : d.t === "pol" ? "seuil" : "Rp0,2";
  if (v === "tc") { const p = d.tc, x0 = p[0][0], x1 = p[p.length - 1][0], [y0, y1] = borne(p, x0, x1), ax = axes(x0, x1, y0, y1); return {id: "mcc", ...ax, xl: "Allongement (%), négatif en compression", yl: "Contrainte σ (MPa)", s: [{p, c, end: CRU[d.t] ? [0, -1] : [-1]}], an: du ? (X, Y) => ligne(X, Y, ax.x[0], ax.x[1], d.Re, `${seuil} = ${n3(d.Re)} MPa`) : null, tip: x => { const w = interp(p, x); return `<b>${n3(x)} %</b><br>${w == null ? "cassé" : n3(w) + " MPa"}`; }}; }
  if (v === "tg") { const p = d.tg, x1 = p[p.length - 1][0], ax = axes(0, x1, 0, borne(p, 0, x1)[1]); return {id: "mcc", ...ax, xl: "Glissement γ (%)", yl: "Cisaillement τ (MPa)", s: [{p, c, end: d.xg ? [-1] : []}], an: du ? (X, Y) => ligne(X, Y, 0, ax.x[1], d.rg[1], `${seuil} / √3 = ${n3(d.rg[1])} MPa`) : null, tip: x => { const w = interp(p, x); return `<b>${n3(x)} %</b><br>${w == null ? "cassé" : n3(w) + " MPa"}`; }}; }
  if (v === "fl") { const f = d.fl, p = f.p, x1 = p[p.length - 1][0], ax = axes(0, x1, 0, Math.max(borne(p, 0, x1)[1], f.me || 0)); return {id: "mcc", ...ax, xl: "Allongement du bord tendu (%)", yl: "Mf·v / I (MPa)", s: [{p, c, end: f.x ? [-1] : []}], an: f.me ? (X, Y) => ligne(X, Y, 0, ax.x[1], f.me, `${seuil} = ${n3(f.me)} MPa`) : null, tip: x => { const w = interp(p, x); return `<b>${n3(x)} %</b><br>${w == null ? "cassé" : n3(w) + " MPa"}`; }}; }
  const b = flamb(d), ax = axes(0, 200, 0, d.bk.Rc);
  return {id: "mcc", ...ax, x: [0, 200], xt: [0, 50, 100, 150, 200], xl: "Élancement λ = lf / ρ", yl: "Contrainte critique (MPa)", s: [{p: b.r, c}, {p: b.e, c: "ink", dash: "6 4", w: 1.8}], tip: x => `<b>λ = ${nf(x)}</b><br>Rankine : ${n3(interp(b.r, x))} MPa` + (x >= b.lc ? `<br>Euler : ${n3(interp(b.e, x))} MPa` : "")};
}
function mcNote(d, v) {
  if (v === "tc") return {pal: "Un plat net à Re, puis le métal durcit jusqu'à Rm, s'amincit et casse (croix).", met: "Pas de plat : on lit Rp0,2, la contrainte qui laisse 0,2 % de déformation.", pol: "Au seuil, un étranglement apparaît, puis gagne toute la pièce : le plastique s'étire.", ela: "Pas de partie droite. La pièce s'étire beaucoup et reprend sa forme.", fra: "Il casse d'un coup, sans se déformer. En compression, il tient bien plus.", pfr: "Il casse avec très peu de déformation. En compression, il tient davantage.", bet: "Dix fois plus fort en compression qu'en traction : d'où les barres d'acier dans le béton.", boi: "Dans le sens du fil : il casse net en traction et s'écrase peu à peu en compression.", cmp: "Droit jusqu'à la rupture, sans prévenir."}[d.t];
  if (v === "tg") return DUC[d.t] ? "Déduite de la traction (critère de von Mises) : il résiste au cisaillement environ 0,58 fois ce qu'il tient en traction. Par prudence, on prend souvent 0,5." : d.t === "ela" ? "C'est ainsi que travaillent les plots antivibration." : d.t === "cmp" ? "Le cisaillement passe par la résine : c'est le point faible du composite." : d.t === "boi" ? "Le long du fil, le bois se fend facilement." : "Une pièce fragile tordue casse en hélice, à 45°.";
  if (v === "fl") return "Jusqu'au seuil, Mf·v / I donne la vraie contrainte au bord. Au-delà, la poutre porte encore un peu mais reste pliée. Section rectangulaire.";
  return "Une barre longue et mince plie sur le côté bien avant sa limite. Trait plein : Rankine. Pointillés : Euler, où seuls la rigidité et la forme comptent. Sans coefficient de sécurité.";
}
async function courbes(e, box) {
  box.innerHTML = `<p class="note">Chargement des courbes…</p>`;
  try { MCU = MCU || Object.fromEntries((await (await fetch("courbes.json")).json()).map(x => [x.i, x])); } catch (_) { put(box, `<p class="note">Les courbes n'ont pas pu se charger. Ferme cette ligne, puis rouvre-la.</p>`); delete $("#mc").dataset.ok; return; }
  const d = MCU[e.i];
  if (!d) { put(box, `<p class="note">Pas de courbes pour ce matériau : ses valeurs dépendent trop du produit et du réglage.</p>`); return; }
  let v = "tc";
  put(box, `<div class="chips" role="group" aria-label="Façon de solliciter la pièce">${MCV.filter(([k]) => d[k]).map(([k, n]) => `<button type="button" class="chip" data-v="${k}" aria-pressed="${k === v}">${n}</button>`).join("")}</div><div class="fig"><svg role="img" aria-label="Courbe schématique de ${esc(e.n)}"></svg><div class="tip" hidden></div></div><p class="mn"></p><p class="note">Courbes schématiques, reconstituées à partir des valeurs de la fiche (${esc(d.st)}). Les formules sont dans <a href="#formules">Mémo, Formules</a>.</p>`);
  const ch = chart($(".fig", box), () => mcCfg(e, d, v)), maj = () => { put($(".mn", box), mcNote(d, v)); ch.draw(); };
  $(".chips", box).addEventListener("click", ev => { const b = ev.target.closest("button"); if (!b) return; v = b.dataset.v; presse(b.parentNode, b); $(".tip", box).hidden = true; maj(); });
  maj();
}

/* ---------- comparer ---------- */
const P3 = (n, m) => `<span class="p3" role="img" aria-label="${m}" title="${m}">${[1, 2, 3].map(j => `<i${j <= n ? ' class="f"' : ""}></i>`).join("")}</span>`;
const VUES = {
  p: [["Matériau", nomC], ["Masse kg/m³", e => e.ph[0]], ["Rigidité GPa", e => e.ph[1]], ["Résistance MPa", resi, e => resi(e) == null ? "—" : nf(resi(e)) + (e.r[0] == null ? " *" : "")], ["Allongement %", e => e.r[2]], ["Max °C", e => e.T], ["Prix", e => e.pv, e => "€".repeat(e.pv)], ["Chaleur λ", e => e.ph[2]], ["Dilatation α", e => e.ph[3]]],
  t: [["Matériau", nomC]].concat(["Usiner", "Souder", "Plier", "Imprimer", "Mouler"].map((n, i) => [n, e => +e.w[i], e => P3(+e.w[i], MOTW[+e.w[i]])]), ["Dehors", "Mer", "Aliments", "Huile"].map((n, i) => [n, e => +e.e[i], e => P3(+e.e[i], MOTE[i][+e.e[i]])]))
};
const BASE = {acier: "fer", inox: "fer", outil: "fer", fonte: "fer", alu: "aluminium", cuivre: "cuivre"};
const NOTES = {p: "Rigidité : module d'Young E, plus il est grand, moins la pièce plie. Résistance : limite d'élasticité ; avec * : rupture, pour les matériaux qui cassent sans prévenir. Prix à volume égal, de € (très bon marché) à €€€€€ (très cher). λ en W/(m·K), α en millionièmes par °C.", t: "Trois points : facile ou très bien. Deux : possible. Un : difficile ou à protéger. Aucun : non.", c: "En % de la masse. Le reste est le métal de base. Seuls les alliages figurent ici."};
function compare() {
  const {v, f, s, d} = E.cmp, T = $("#cmp"); let L = FI.filter(e => f === "all" || e.f === f);
  put($("#cmp-n"), NOTES[v]);
  $$("#cmp-v button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === v)); $$("#cmp-f button").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === f));
  const cel1 = e => `<td><button type="button" class="lk" data-fi="${e.i}">${esc(nomC(e))}</button></td>`;
  if (v === "c") {
    L = L.filter(e => e.cg && Array.isArray(e.c));
    put($("thead", T), "<tr><th>Matériau</th><th>Éléments ajoutés</th><th>Base</th></tr>");
    put($("tbody", T), L.map(e => `<tr>${cel1(e)}<td>${e.c.filter(x => !/^reste/.test(x[1])).map(([a, b]) => `<span class="cel"><b>${esc(a)}</b> ${esc(b)}</span>`).join(" ")}</td><td>${esc(e.b0 || BASE[e.cg] || "")}</td></tr>`).join("") || `<tr><td colspan="3">Aucun alliage dans cette famille.</td></tr>`);
    return;
  }
  const C = VUES[v];
  if (s != null && C[s]) L = L.slice().sort((a, b) => { const x = C[s][1](a), y = C[s][1](b); if (x == null) return 1; if (y == null) return -1; return (typeof x === "string" ? x.localeCompare(y, "fr") : x - y) * d; });
  put($("thead", T), `<tr>${C.map(([h], i) => `<th class="${i ? "n" : ""}" aria-sort="${s === i ? (d > 0 ? "ascending" : "descending") : "none"}"><button type="button" data-i="${i}">${h}${s === i ? (d > 0 ? " ↑" : " ↓") : ""}</button></th>`).join("")}</tr>`);
  put($("tbody", T), L.map(e => `<tr>${cel1(e)}${C.slice(1).map(c => `<td class="n">${c[2] ? c[2](e) : court(c[1](e))}</td>`).join("")}</tr>`).join(""));
}
put($("#cmp-f"), `<button type="button" class="chip" data-f="all">Tous</button>` + Object.entries(FAMN).map(([k, n]) => `<button type="button" class="chip" data-f="${k}"><span class="dot" style="--c:var(--${k})"></span>${n}</button>`).join(""));
$("#cmp-v").addEventListener("click", ev => { const b = ev.target.closest("button"); if (b) { E.cmp.v = b.dataset.v; E.cmp.s = null; compare(); } });
$("#cmp-f").addEventListener("click", ev => { const b = ev.target.closest("button"); if (b) { E.cmp.f = b.dataset.f; compare(); } });
$("#cmp thead").addEventListener("click", ev => { const b = ev.target.closest("[data-i]"); if (!b) return; const i = +b.dataset.i; if (E.cmp.s === i) E.cmp.d = -E.cmp.d; else { E.cmp.s = i; E.cmp.d = E.cmp.v === "t" ? -1 : 1; } compare(); });
compare();

/* ---------- glossaire ---------- */
put($("#glo"), GLO.map(g => `<div data-k="${esc(nk(g[0] + " " + g[1]))}"><dt>${esc(g[0])}</dt><dd>${esc(g[1])} <a href="#${g[2]}">${esc($("#c-" + g[2]).dataset.t)}</a></dd></div>`).join(""));
$("#glo-q").addEventListener("input", ev => { const k = nk(ev.target.value); let n = 0; $$("#glo div").forEach(d => { d.hidden = !!k && !d.dataset.k.includes(k); if (!d.hidden) n++; }); $("#glo-0").hidden = n > 0; });

/* ---------- export en texte : toutes les fiches complètes, tous les filtres levés ---------- */
addEventListener("claude:export", ev => {
  ev.detail.setRows("#f-list", FI.map(e => ({"Matériau": nomC(e), "Nom exact": e.n, "Famille": FAMN[e.f], "En bref": e.b, "Points forts": e.plus, "Limites": e.moins, "Usages": e.u, "À savoir": e.t || "", "Masse kg/m³": court(e.ph[0]), "E GPa": court(e.ph[1]), "Résistance": (e.m || []).map(x => x.join(" ")).join(" ; "), "T max °C": court(e.T), "Prix à volume égal": EURO[e.pv], "Composition": Array.isArray(e.c) ? e.c.map(x => x.join(" ")).join(", ") : e.c, "Autres noms": e.a || ""})));
  ev.detail.setRows("#cmp", FI.map(e => Object.fromEntries(VUES.p.map(([h, a, b]) => [h, b ? b(e) : typeof a(e) === "string" ? a(e) : court(a(e))]))));
});


/* ---------- dessins des exercices ---------- */
const EXFIG = (() => {
  const r1 = v => Math.round(v * 10) / 10, PR = "var(--pr)", MU = "var(--mut)", BG = "var(--bg)";
  // flèche (effort par défaut) ; w = 0 : tête seule
  const AR = (x1, y1, x2, y2, c = PR, w = 2.2, L = 9, h = 4.5) => {
    const a = Math.atan2(y2 - y1, x2 - x1), co = Math.cos(a), si = Math.sin(a), bx = x2 - L * co, by = y2 - L * si;
    return (w ? `<line x1="${x1}" y1="${y1}" x2="${r1(bx)}" y2="${r1(by)}" stroke="${c}" stroke-width="${w}"/>` : "") +
      `<path d="M${x2} ${y2}L${r1(bx - h * si)} ${r1(by + h * co)}L${r1(bx + h * si)} ${r1(by - h * co)}Z" fill="${c}"/>`;
  };
  const TX = (x, y, t, a = "", m = 0, st = "") => `<text x="${x}" y="${y}"${a ? ` text-anchor="${a}"` : ""}${m ? ' class="m"' : ""}${st ? ` style="${st}"` : ""}>${t}</text>`;
  const SB = (b, s, r = "") => `${b}<tspan dy="3" font-size="9">${s}</tspan>${r ? `<tspan dy="-3">${r}</tspan>` : ""}`;
  const LN = (x1, y1, x2, y2, c = "currentColor", w = 1, da = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${da ? ` stroke-dasharray="${da}"` : ""}/>`;
  // cote : double flèche fine et texte
  const CO = (x1, y1, x2, y2, t, tx, ty, a = "middle") => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    return AR(mx, my, x1, y1, MU, 1, 6, 2.6) + AR(mx, my, x2, y2, MU, 1, 6, 2.6) + (t ? TX(tx ?? mx, ty ?? my - 5, t, a, 1) : "");
  };
  // trait d'appui ou de mur, hachuré du côté (dx, dy)
  const HA = (x1, y1, x2, y2, dx, dy, n) => {
    let s = LN(x1, y1, x2, y2, "currentColor", 1.5);
    for (let i = 0; i <= n; i++) { const x = r1(x1 + (x2 - x1) * i / n), y = r1(y1 + (y2 - y1) * i / n); s += LN(x, y, r1(x + dx), r1(y + dy)); }
    return s;
  };
  const RC = (x, y, w, h, f = "var(--zone)") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="currentColor" stroke-width="1.5"/>`;
  const AP = (x, y) => `<path d="M${x} ${y}L${x - 9} ${y + 14}H${x + 9}Z" fill="${BG}" stroke="currentColor" stroke-width="1.5"/>` + HA(x - 14, y + 14, x + 14, y + 14, -5, 6, 5);
  const AA = (x, y) => `<path d="M${x} ${y}L${x - 9} ${y + 12}H${x + 9}Z" fill="${BG}" stroke="currentColor" stroke-width="1.5"/><circle cx="${x - 5}" cy="${y + 15}" r="2.6" fill="none" stroke="currentColor"/><circle cx="${x + 5}" cy="${y + 15}" r="2.6" fill="none" stroke="currentColor"/>` + HA(x - 14, y + 18, x + 14, y + 18, -5, 6, 5);
  // arc fléché (couple), angles en degrés dans le sens trigonométrique
  const CA = (cx, cy, rx, ry, a0, a1, c = PR) => {
    const p = d => [r1(cx + rx * Math.cos(d * Math.PI / 180)), r1(cy - ry * Math.sin(d * Math.PI / 180))];
    const s = Math.sign(a1 - a0), dd = 10 / ((rx + ry) / 2) * 180 / Math.PI, [x0, y0] = p(a0), [xb, yb] = p(a1 - s * dd), [x2, y2] = p(a1);
    return `<path d="M${x0} ${y0}A${rx} ${ry} 0 ${Math.abs(a1 - a0) - dd > 180 ? 1 : 0} ${s > 0 ? 0 : 1} ${xb} ${yb}" fill="none" stroke="${c}" stroke-width="2"/>` + AR(xb, yb, x2, y2, c, 0, Math.hypot(x2 - xb, y2 - yb), 4.5);
  };
  const NB = (x, y, n) => `<circle cx="${x}" cy="${y}" r="9" fill="var(--zone)" stroke="currentColor"/>` + TX(x, y + 4, n, "middle");
  const W = (h, label, body) => `<svg class="sv od" viewBox="0 0 320 ${h}" style="max-width:416px" role="img" aria-label="${label}">${body}</svg>`;
  const G = (x, y, s) => `<g transform="translate(${x} ${y})">${s}</g>`;

  const F = {
    bas1: W(200, "Cinq pièces numérotées : 1, le câble d'un palan qui tient une charge ; 2, un axe qui relie une chape à une tige de vérin ; 3, une clé à douille et sa rallonge pendant le serrage ; 4, une étagère chargée posée sur deux équerres ; 5, une presse d'atelier sur ses pieds courts",
      G(0, 0, NB(12, 12, 1) + RC(44, 8, 32, 14, BG) + LN(60, 22, 60, 58, "currentColor", 2) + RC(43, 58, 34, 24) + AR(60, 84, 60, 98)) +
      G(107, 0, NB(12, 12, 2) + `<path d="M20 24H72V34H30V64H72V74H20Z" fill="var(--zone)" stroke="currentColor" stroke-width="1.5"/>` +
        RC(68, 44, 22, 10, BG) + RC(42, 40, 26, 18, BG) + RC(51, 16, 8, 66, BG) + AR(20, 49, 4, 49) + AR(90, 49, 104, 49)) +
      G(214, 0, NB(12, 12, 3) + HA(30, 88, 90, 88, -5, 6, 6) + RC(52, 80, 16, 8, BG) + RC(50, 64, 20, 16) + RC(57, 30, 6, 34) +
        `<path d="M60 28L96 16" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="28" r="5" fill="var(--zone)" stroke="currentColor" stroke-width="1.5"/>` +
        CA(60, 46, 20, 6, 200, 340)) +
      G(53, 104, NB(12, 12, 4) + HA(26, 22, 26, 92, -6, 5, 7) + RC(26, 40, 70, 7) +
        `<path d="M27 50H70M30 50V84M30 78L62 50" fill="none" stroke="currentColor" stroke-width="3"/>` +
        RC(50, 26, 8, 14, BG) + RC(59, 24, 8, 16, BG) + RC(68, 28, 8, 12, BG) + TX(98, 76, "× 2", "end", 1)) +
      G(160, 104, NB(12, 12, 5) + RC(18, 26, 76, 10) + RC(24, 36, 10, 30) + RC(78, 36, 10, 30) + HA(14, 66, 98, 66, -5, 6, 8) + AR(56, 2, 56, 24))),

    bas2: W(86, "Un effort de 1 newton réparti sur un carré de 1 millimètre carré donne une contrainte de 1 mégapascal",
      `<rect class="sd" x="36" y="26" width="36" height="36"/>` + TX(54, 78, "1 mm²", "middle", 1) + AR(72, 44, 112, 44) + TX(92, 36, "1 N", "middle") +
      TX(132, 42, "1 MPa = 1 N/mm²", "", 0, "font-size:16px;font-weight:600") + TX(132, 62, "unités du calcul : N, mm, MPa", "", 1)),

    mat1: W(150, "Éprouvette ronde de 10 mm de diamètre tirée par deux efforts F, repères écartés de L0 = 50 mm ; à côté, la courbe effort-allongement : une droite jusqu'à 22 000 N, un maximum à 33 000 N, puis la rupture",
      RC(42, 43, 76, 14) + RC(20, 36, 22, 28) + RC(118, 36, 22, 28) + LN(55, 38, 55, 47, "currentColor", 1.5) + LN(105, 38, 105, 47, "currentColor", 1.5) +
      LN(55, 24, 55, 36, MU) + LN(105, 24, 105, 36, MU) + CO(55, 28, 105, 28, SB("L", "0", " = 50 mm"), 80, 20) +
      TX(80, 76, "Ø 10 mm", "middle", 1) + AR(20, 50, 4, 50) + AR(140, 50, 156, 50) + TX(10, 40, "F", "middle") + TX(150, 40, "F", "middle") +
      TX(8, 100, SB("à la rupture : L", "u", " = 62,5 mm"), "", 1) +
      AR(184, 132, 314, 132, "currentColor", 1.4, 8, 3.5) + AR(184, 132, 184, 12, "currentColor", 1.4, 8, 3.5) + TX(192, 18, "F") + TX(314, 146, "ΔL", "end") +
      `<path class="cu" d="M184 132L204 72C220 56 240 42 262 40C280 39 292 46 300 58"/><circle cx="204" cy="72" r="3.5" fill="currentColor"/><circle cx="262" cy="40" r="3.5" fill="currentColor"/><path d="M295 53l10 10m0-10l-10 10" stroke="currentColor" stroke-width="2"/>` +
      TX(210, 92, "22 000 N") + TX(262, 30, "33 000 N", "middle") + TX(300, 76, "rupture", "middle", 1)),

    mat2: W(116, "Barre carrée de 20 mm tirée par deux efforts : sous effort, en trait plein, elle est plus longue et plus fine qu'avant, en pointillés",
      TX(160, 16, "avant (pointillés) et sous effort (exagéré)", "middle", 1) + RC(58, 37, 184, 34) +
      `<rect x="70" y="34" width="160" height="40" fill="none" stroke="currentColor" stroke-dasharray="5 4"/>` +
      AR(58, 54, 34, 54) + AR(242, 54, 266, 54) + TX(46, 46, "F", "middle") + TX(254, 46, "F", "middle") +
      TX(160, 94, 'barre carrée 20 × 20 mm · <tspan class="nu">ν</tspan> = 0,3', "middle", 1) + TX(160, 112, "allongement 0,1 % : la largeur diminue de ?", "middle")),

    mat3: W(124, "Deux poutres identiques sur deux appuis, l'une en S235, l'autre en 42CrMo4 trempé-revenu, portent la même charge F ; leur flèche f est inconnue",
      [[28, "S235"], [86, "42CrMo4 trempé-revenu"]].map(([y, n]) => RC(30, y, 260, 8) + AP(44, y + 8) + AA(276, y + 8) + AR(200, y - 22, 200, y - 2) +
        TX(208, y - 10, "F") + TX(30, y - 8, n) + TX(200, y + 30, "f ?", "middle", 1)).join("")),

    tra1: W(150, "Tirant rond vertical accroché au plafond, de longueur L0 = 1,2 m, tiré vers le bas par un effort F de 25 kN ; diamètre d inconnu",
      HA(110, 14, 210, 14, -6, -8, 8) + RC(155, 14, 10, 106) + AR(160, 120, 160, 146) + TX(170, 140, "F = 25 kN") +
      TX(172, 60, "Ø d ?") + TX(172, 78, "S235 · s = 2", "", 1) + LN(150, 120, 116, 120, MU) + CO(122, 15, 122, 119, "") + TX(116, 72, SB("L", "0", " = 1,2 m"), "end")),

    tra2: W(140, "Pied de presse : tube court vertical comprimé par un effort de 120 kN entre le plateau et le sol ; à droite, sa section en anneau, diamètre 60 mm, épaisseur 5 mm",
      RC(50, 26, 100, 8, BG) + RC(70, 34, 60, 72) + LN(76, 34, 76, 106, "currentColor", 1, "4 3") + LN(124, 34, 124, 106, "currentColor", 1, "4 3") +
      HA(50, 106, 150, 106, -6, 8, 10) + AR(100, 2, 100, 24) + TX(108, 16, "F = 120 kN") +
      TX(240, 22, "section du tube", "middle", 1) + `<path class="sd" fill-rule="evenodd" d="M276 68A36 36 0 1 0 204 68A36 36 0 1 0 276 68ZM270 68A30 30 0 1 0 210 68A30 30 0 1 0 270 68Z"/>` +
      TX(240, 72, "e = 5 mm", "middle", 1) + CO(204, 116, 276, 116, "Ø 60 mm", 240, 132)),

    cis1: W(140, "Coupe d'une chape : l'axe traverse les deux branches de la chape et l'œil de la tige de vérin ; la chape est tirée à gauche, la tige à droite avec 18 kN ; les deux sections cisaillées de l'axe sont marquées en couleur",
      TX(60, 12, "chape", "", 1) + `<path d="M60 18H186V36H84V94H186V112H60Z" fill="var(--zone)" stroke="currentColor" stroke-width="1.5"/>` +
      RC(210, 56, 78, 18, BG) + RC(118, 46, 92, 38, BG) + RC(138, 10, 20, 110, BG) + TX(164, 13, "axe", "", 1) +
      LN(132, 41, 164, 41, PR, 3) + LN(132, 89, 164, 89, PR, 3) +
      AR(60, 65, 36, 65) + TX(46, 56, "F", "middle") + AR(288, 65, 312, 65) + TX(316, 50, "F = 18 kN", "end") + TX(250, 96, "tige de vérin", "middle", 1) +
      TX(160, 134, "traits de couleur : les deux sections cisaillées", "middle", 1)),

    cis2: W(166, "Coupe d'un arbre de 25 mm et de son moyeu reliés par une clavette de 8 × 7 mm ; le couple C fait tourner l'arbre, qui pousse la clavette ; le plan cisaillé de la clavette est marqué en couleur",
      `<circle cx="100" cy="80" r="62" fill="var(--zone)" stroke="currentColor" stroke-width="1.5"/><circle cx="100" cy="80" r="37" fill="${BG}" stroke="currentColor" stroke-width="1.5"/>` +
      `<rect class="sd" x="88" y="32" width="24" height="22"/>` + LN(82, 43, 118, 43, PR, 3) + AR(136, 49, 113, 49) + AR(64, 37, 87, 37) +
      CA(100, 80, 22, 22, 215, 325) + TX(100, 84, "C", "middle") +
      TX(184, 36, "clavette 8 × 7 mm") + TX(184, 52, "longueur 30 mm", "", 1) + TX(184, 80, "C = 120 N·m") + TX(184, 96, "arbre Ø 25 mm", "", 1) +
      TX(184, 128, "moyeu", "", 1) + TX(160, 162, "trait de couleur : la section cisaillée", "middle", 1)),

    cis3: W(140, "Poinçonnage : un poinçon de 20 mm de diamètre, poussé par un effort F, découpe une tôle de 3 mm posée sur une matrice ; le contour cisaillé est marqué en couleur",
      AR(160, 0, 160, 20) + TX(170, 12, "F ?") + RC(142, 22, 36, 48, BG) + TX(186, 40, "poinçon Ø 20 mm") +
      TX(30, 64, "tôle S235, e = 3 mm", "", 1) + RC(30, 70, 260, 10) + RC(30, 80, 112, 30, BG) + RC(178, 80, 112, 30, BG) + TX(86, 100, "matrice", "middle", 1) +
      LN(142, 70, 142, 80, PR, 3) + LN(178, 70, 178, 80, PR, 3) + TX(160, 130, "traits de couleur : le contour cisaillé", "middle", 1)),

    tor1: W(110, "Un moteur de 5,5 kW à 1 450 tr/min entraîne un arbre plein dont le diamètre d est à trouver ; une flèche courbe montre le couple transmis",
      `<rect x="20" y="22" width="96" height="62" rx="8" fill="var(--zone)" stroke="currentColor" stroke-width="1.5"/>` + TX(68, 58, "moteur", "middle") +
      RC(116, 47, 146, 14, BG) + CA(196, 54, 8, 20, -60, 240) + TX(196, 24, "Mt ?", "middle") + TX(268, 58, "Ø d ?") +
      TX(68, 104, "5,5 kW · 1 450 tr/min", "middle", 1) + TX(196, 96, "acier S355 · s = 2", "middle", 1)),

    tor2: W(124, "Arbre de 20 mm de diamètre et 800 mm de long tordu par deux couples opposés : une génératrice droite, en pointillés, devient une hélice, en couleur",
      RC(40, 40, 240, 36) + `<ellipse cx="40" cy="58" rx="6" ry="18" fill="var(--zone)" stroke="currentColor" stroke-width="1.5"/><ellipse cx="280" cy="58" rx="6" ry="18" fill="var(--zone)" stroke="currentColor" stroke-width="1.5"/>` +
      LN(40, 46, 280, 46, "currentColor", 1, "5 4") + LN(40, 46, 280, 68, PR, 2) +
      CA(22, 58, 7, 24, 120, 300) + CA(298, 58, 7, 24, 60, -120) + TX(22, 26, "Mt", "middle") + TX(298, 26, "Mt", "middle") +
      TX(160, 100, "L = 800 mm · Ø 20 mm · G = 80 800 MPa", "middle", 1) + TX(160, 118, "angle de torsion entre les deux bouts : ?", "middle")),

    fle1: W(130, "Plat d'acier posé sur chant sur deux appuis distants de 1,5 m, chargé de 4 kN en son milieu ; à droite, sa section de 30 mm de large et 60 mm de haut ; flèche f inconnue",
      RC(30, 40, 222, 12) + AP(42, 52) + AA(240, 52) + AR(141, 6, 141, 38) + TX(149, 18, "F = 4 kN") +
      `<path d="M42 52Q141 70 240 52" fill="none" stroke="${MU}" stroke-dasharray="4 4"/>` + TX(141, 84, "f ?", "middle", 1) +
      LN(42, 76, 42, 104, MU) + LN(240, 76, 240, 104, MU) + CO(42, 98, 240, 98, "1,5 m", 141, 116) +
      TX(286, 24, "section", "middle", 1) + RC(278, 32, 15, 30) + TX(285, 76, "30", "middle", 1) + TX(298, 51, "60", "", 1)),

    fle2: W(124, "Le même plat de 10 × 50 mm chargé de deux façons : à gauche sur chant, hauteur 50 mm ; à droite à plat, hauteur 10 mm",
      AR(80, 4, 80, 26) + RC(73, 30, 14, 70) + TX(94, 64, "h = 50", "", 1) + TX(80, 118, "sur chant", "middle") +
      TX(168, 58, "même plat", "middle", 1) + TX(168, 74, "10 × 50 mm", "middle", 1) +
      AR(240, 30, 240, 54) + RC(205, 58, 70, 14) + TX(240, 90, "h = 10", "middle", 1) + TX(240, 118, "à plat", "middle")),

    fle3: W(130, "Potence : un rond de 25 mm encastré dans un mur, long de 400 mm, porte 800 N à son bout libre ; flèche f inconnue",
      TX(46, 16, "encastrement", "", 1) + HA(40, 22, 40, 98, -8, 6, 8) + RC(40, 50, 216, 12) + TX(148, 42, "rond Ø 25 mm", "middle", 1) +
      AR(250, 62, 250, 98) + TX(258, 92, "800 N") + TX(238, 82, "f ?", "end", 1) + CO(40, 116, 250, 116, "L = 400 mm", 145, 111)),

    dil1: W(110, "Rail en aluminium de 2,5 m fixé à gauche et libre à droite ; entre −10 °C et +40 °C, son bout libre bouge d'une longueur ΔL à trouver",
      TX(145, 24, "de −10 °C à +40 °C", "middle") + TX(145, 42, "alu, α = 23·10⁻⁶ /°C", "middle", 1) + HA(30, 36, 30, 76, -8, 6, 5) + RC(30, 50, 230, 12) +
      AR(262, 56, 288, 56) + TX(296, 46, "ΔL ?", "end") + CO(30, 84, 260, 84, "2,5 m", 145, 100)),

    dil2: W(104, "Barre d'acier bloquée entre deux appuis rigides puis chauffée de 30 °C",
      TX(44, 14, "appui rigide", "", 1) + TX(276, 14, "appui rigide", "end", 1) + HA(40, 22, 40, 78, -8, 6, 6) + HA(280, 22, 280, 78, 8, 6, 6) +
      RC(40, 44, 240, 12) + TX(160, 34, "chauffée de 30 °C", "middle") +
      [120, 160, 200].map(x => `<path d="M${x} 94q5 -5 0 -10q-5 -5 0 -10q5 -5 0 -10" fill="none" stroke="${PR}" stroke-width="1.6"/>`).join("")),

    ent1: W(130, "Plaque de 80 × 6 mm percée en son centre d'un trou de 10 mm, tirée par 24 kN ; dans la section nette, la contrainte monte fortement au bord du trou",
      RC(56, 25, 196, 80) + `<path class="sd" d="M154 25H164C165 40 170 52 190 60H154Z"/><path class="sd" d="M154 105H164C165 90 170 78 190 70H154Z"/>` +
      LN(154, 25, 154, 105, "currentColor", 1, "4 4") + `<circle cx="154" cy="65" r="5" fill="${BG}" stroke="currentColor" stroke-width="1.5"/>` +
      AR(56, 65, 32, 65) + AR(252, 65, 276, 65) + TX(42, 56, "F", "middle") + TX(318, 52, "F = 24 kN", "end") +
      TX(102, 45, "80 × 6 mm", "middle") + TX(196, 56, SB("σ", "max", " ?")) + TX(154, 122, "trou Ø 10 mm au centre", "middle", 1)),

    ent2: W(74, "Échelle des contraintes de 0 à 250 MPa : la pièce travaille à 95 MPa, la limite d'élasticité Re vaut 235 MPa",
      LN(30, 44, 290, 44, "currentColor", 1.5) + `<rect class="sd" x="30" y="38" width="99" height="12"/>` +
      LN(30, 36, 30, 52) + LN(129, 34, 129, 54, PR, 2) + LN(274, 34, 274, 54, "currentColor", 2) +
      TX(30, 66, "0", "middle", 1) + TX(129, 26, "95 MPa en service", "middle") + TX(274, 26, SB("R", "e", " = 235 MPa"), "middle") + TX(274, 68, "S235", "middle", 1)),

    fla1: W(124, "Bielle en tube de 30 × 2 mm, longue de 1,2 m, articulée à ses deux bouts et comprimée par 8 kN ; en pointillés, sa forme si elle flambe",
      `<path d="M50 56Q160 26 270 56" fill="none" stroke="${MU}" stroke-dasharray="4 4"/>` + RC(50, 52, 220, 8) +
      `<circle cx="50" cy="56" r="5" fill="${BG}" stroke="currentColor" stroke-width="1.5"/><circle cx="270" cy="56" r="5" fill="${BG}" stroke="currentColor" stroke-width="1.5"/>` +
      AR(22, 56, 43, 56) + AR(298, 56, 277, 56) + TX(24, 46, "F", "middle") + TX(316, 44, "F = 8 kN", "end") +
      CO(50, 84, 270, 84, "L = 1,2 m", 160, 79) + TX(160, 104, "tube Ø 30 × 2 mm, articulé aux deux bouts", "middle", 1) + TX(160, 120, "acier S235 · s = 2", "middle", 1)),

    fla2: W(130, "Deux barres longues identiques, l'une en S235, l'autre en S355, flambent sous un effort de compression",
      [[110, "S235"], [210, "S355"]].map(([x, n]) => LN(x, 22, x, 104, MU, 1, "4 4") + `<path d="M${x} 22Q${x + 22} 63 ${x} 104" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>` +
        `<circle cx="${x}" cy="22" r="4" fill="${BG}" stroke="currentColor" stroke-width="1.5"/>` + AP(x, 104) + AR(x, 0, x, 16) + TX(x - 14, 64, n, "end")).join("") +
      TX(160, 40, "λ > 100", "middle", 1)),

    mas1: W(92, "Axe rond de 40 mm de diamètre et 300 mm de long",
      RC(40, 24, 230, 36) + `<ellipse cx="40" cy="42" rx="7" ry="18" fill="${BG}" stroke="currentColor" stroke-width="1.5"/>` + CO(40, 78, 270, 78, "300 mm", 155, 73) + TX(280, 47, "Ø 40")),
    mas2: W(112, "Tôle de 1 200 par 800 mm et 3 mm d'épaisseur",
      `<path d="M30 70L100 20H290L220 70Z" fill="var(--zone)" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M30 70V76H220V70M220 76L290 26V20" fill="${BG}" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>` + TX(125, 96, "1 200 mm", "middle") + TX(272, 62, "800 mm") + TX(8, 92, "e = 3 mm", "", 1)),
    dur1: W(128, "Une bille de 10 mm poussée par 29 420 N laisse une empreinte de 4 mm de diamètre dans un axe",
      AR(110, 0, 110, 18) + TX(120, 14, "29 420 N") + `<circle cx="110" cy="56" r="36" fill="${BG}" stroke="currentColor" stroke-width="1.5"/>` + TX(110, 60, "Ø 10", "middle") + `<path d="M20 88H92Q110 98 128 88H210V120H20Z" fill="var(--zone)" stroke="currentColor" stroke-width="1.5"/>` +
      TX(262, 50, "vue de dessus", "middle", 1) + `<circle class="sd" cx="262" cy="84" r="20"/>` + CO(242, 112, 282, 112, "4,0 mm", 262, 126)),
    all1: W(150, "Section en acier de 20 par 40 mm et section en alu de même largeur, plus haute",
      RC(70, 50, 34, 68) + TX(87, 138, "acier", "middle") + TX(112, 88, "40", "", 1) + TX(87, 44, "20", "middle", 1) + `<rect class="sd" x="200" y="20" width="34" height="98"/>` + TX(217, 138, "alu", "middle") + TX(242, 74, "h ?") + LN(20, 118, 300, 118, MU, 1)),
    pro1: W(112, "Patte de 40 par 6 mm soudée sur un tube de châssis et tirée par 15 000 N",
      RC(20, 14, 50, 84) + TX(45, 60, "châssis", "middle", 1) + `<path d="M70 38l12 0 0 0L70 26zM70 74h12L70 86z" fill="var(--nf)"/>` + RC(70, 38, 170, 36, BG) + `<circle cx="214" cy="56" r="9" fill="var(--zone)" stroke="currentColor" stroke-width="1.5"/>` + AR(240, 56, 286, 56) + TX(316, 44, "15 000 N", "end") + TX(145, 61, "40 × 6 mm", "middle") + CO(70, 96, 240, 96, "150 mm", 155, 110)),
    ft1: W(130, "Arbre de réducteur en 42CrMo4 porté par deux roulements, avec un engrenage au milieu ; dans la section la plus chargée, Mf = 200 N·m et Mt = 150 N·m",
      RC(14, 58, 292, 14) + [36, 262].map(x => RC(x, 50, 18, 30, BG) + LN(x, 50, x + 18, 80) + LN(x + 18, 50, x, 80)).join("") +
      RC(142, 22, 20, 86, BG) + AR(152, 0, 152, 20) + TX(160, 12, "F") + CA(210, 65, 7, 20, -60, 240) + TX(210, 38, "Mt", "middle") +
      TX(310, 20, "Mf = 200 N·m", "end") + TX(310, 36, "Mt = 150 N·m", "end") + TX(84, 44, "42CrMo4", "middle", 1) +
      LN(152, 110, 152, 116, PR, 2) + TX(152, 128, "section la plus chargée", "middle", 1))
  };
  F.pro2 = F.cis1.replace("18 kN ;", "40 kN ;").replace("F = 18 kN", "F = 40 kN").replace("tige de vérin</text>", "tige</text>");
  // dessins étroits : on recadre pour qu'ils ne paraissent pas minuscules
  const CROP = {tra1: [28, 240], fla2: [25, 240], fle2: [45, 240], tra2: [42, 242], mat2: [30, 250], cis2: [34, 252], bas2: [32, 262], dil2: [28, 264]};
  Object.entries(CROP).forEach(([k, [x, w]]) => { F[k] = F[k].replace('viewBox="0 0 320 ', `viewBox="${x} 0 ${w} `).replace("max-width:416px", `max-width:${Math.round(w * 1.3)}px`); });
  return F;
})();

/* ================= LE MODULE ================= */
const LEC = PROG.flatMap((m, k) => m.l.map((x, j) => ({...x, k, j, n: m.l.length}))), LX = Object.fromEntries(LEC.map(x => [x.i, x]));
const P = {l: {}, q: {}, x: {}, s: {}, n: null};   // leçons finies, questions, exercices, meilleurs scores, notes d'examen
try { const m = JSON.parse(localStorage.getItem("module-mat")); if (m && typeof m === "object") Object.keys(P).forEach(k => { if (m[k] != null) P[k] = m[k]; }); } catch (_) {}
const note = () => { try { localStorage.setItem("module-mat", JSON.stringify(P)); } catch (_) {} };
const COCHE = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.4 3.5L13 4.5"/></svg>';
const melange = L => { const a = L.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const un = L => L[Math.floor(Math.random() * L.length)];
const Maj = t => t.charAt(0).toUpperCase() + t.slice(1);

/* ---------- programme et progression ---------- */
function menu(nom) {   // colonne de gauche sur grand écran : les leçons du module en cours
  $("#t-cours").classList.toggle("une", nom === "programme");
  const x = LX[nom], nav = $("#t-cours .ch"); if (!x) { nav.innerHTML = ""; return; }
  put(nav, `<a href="#programme">← Programme</a>` + PROG[x.k].l.map((y, j) => `<a href="#${y.i}">${x.k + 1}.${j + 1} ${esc(y.t)}</a>`).join(""));
}
function segments() {
  $$(".segm").forEach(b => { const x = LX[b.dataset.l]; b.innerHTML = PROG[x.k].l.map(y => `<i class="${y.i === x.i ? "ici" : P.l[y.i] ? "f" : ""}"></i>`).join(""); });
}
function programme() {
  const fait = LEC.filter(x => P.l[x.i]).length, suite = LEC.find(x => !P.l[x.i]);
  put($("#pg-b"), `<p><b>${fait ? `${fait} leçon${fait > 1 ? "s" : ""} finie${fait > 1 ? "s" : ""}` : "À ton rythme"}</b><span>${LEC.length} leçons</span></p><div class="jauge" role="progressbar" aria-valuemin="0" aria-valuemax="${LEC.length}" aria-valuenow="${fait}" aria-label="Leçons finies"><i style="width:${(fait / LEC.length * 100).toFixed(1)}%"></i></div>` +
    (suite ? `<a class="nx" href="#${suite.i}"><span>${fait ? "Continuer" : "Commencer"} : ${esc(suite.t)}</span><span aria-hidden="true">→</span></a>` : `<a class="nx" href="#examen"><span>Toutes les leçons sont finies. Passe l'examen blanc</span><span aria-hidden="true">→</span></a>`));
  const ouv = suite ? suite.k : -1, etait = $$("#pg-m details").map(d => d.open);
  put($("#pg-m"), PROG.map((m, k) => {
    const f = m.l.filter(y => P.l[y.i]).length;
    return `<details class="mod${f === m.l.length ? " fini" : ""}"${(etait.length ? etait[k] : k === ouv) ? " open" : ""}><summary><span class="num">${f === m.l.length ? COCHE.replace("<svg", '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6"') : k + 1}</span><span class="ti">${esc(m.t)}</span><span class="co">${f}/${m.l.length}</span><span class="de">${esc(m.d)}</span></summary><ol>` +
      m.l.map((y, j) => `<li><a href="#${y.i}"><span class="rd${P.l[y.i] ? " f" : ""}">${P.l[y.i] ? COCHE : ""}</span><b>${esc(y.t)}</b><small>${y.m} min</small></a></li>`).join("") + `</ol></details>`;
  }).join(""));
  segments();
}
document.addEventListener("click", ev => {
  const a = ev.target.closest(".nx[data-l]"); if (!a) return;
  if (!P.l[a.dataset.l]) { P.l[a.dataset.l] = 1; note(); programme(); }
}, true);
const pz = $("#pg-z");
pz.addEventListener("click", () => {
  if (!pz.dataset.ok) { pz.dataset.ok = 1; pz.textContent = "Touche encore pour confirmer"; setTimeout(() => { delete pz.dataset.ok; pz.textContent = "Tout remettre à zéro"; }, 4000); return; }
  delete pz.dataset.ok; pz.textContent = "Tout remettre à zéro";
  Object.assign(P, {l: {}, q: {}, x: {}, s: {}, n: null}); note(); programme(); activites(); exos(); $$(".verif").forEach(verif);
});

/* ---------- questions en fin de leçon ---------- */
const mel4 = q => melange(q[1].map((t, i) => [t, i === 0]));   // la première réponse des données est la bonne
function verif(box) {
  const id = box.dataset.l, Q = QB[id];
  put(box, `<h3>À toi : ${["", "une question", "deux questions", "trois questions", "quatre questions", "cinq questions"][Q.length]}</h3>` + Q.map((q, i) => `<div class="qn" data-i="${i}"><p>${esc(q[0])}</p><div class="qo">${mel4(q).map(([t, ok]) => `<button type="button"${ok ? " data-ok" : ""}>${esc(t)}</button>`).join("")}</div><p class="qw" aria-live="polite" hidden></p></div>`).join(""));
}
document.addEventListener("click", ev => {
  const b = ev.target.closest(".verif .qo button"); if (!b || b.disabled) return;
  const qn = b.closest(".qn"), id = qn.parentNode.dataset.l, i = +qn.dataset.i, ok = "ok" in b.dataset, w = $(".qw", qn);
  const premier = !qn.dataset.vu; qn.dataset.vu = 1;
  b.classList.add(ok ? "ok" : "no");
  if (ok) $$("button", qn).forEach(x => { x.disabled = true; }); else b.disabled = true;
  if (premier) { P.q[id + i] = ok ? 1 : 0; note(); }
  w.hidden = false; w.classList.toggle("no", !ok);
  put(w, ok ? `<b>Oui.</b> ${esc(QB[id][i][2])}` : `<b>Pas tout à fait.</b> Essaie une autre réponse.`);
});
$$(".verif").forEach(verif);

/* ---------- moteur des jeux et de l'examen ---------- */
function jeu(box, cfg) {   // cfg : tire() → questions {q, big, o:[[texte, juste]], w, l, apres}, fin(score, n, fautes), muet (examen)
  let L = [], i = 0, sc = 0, F = [], R = [];
  const boutons = (t, extra = "") => `<div class="bts"><button type="button" class="btn p" data-a="go">${t}</button>${extra}</div>`;
  function accueil() { put(box, cfg.accueil + boutons(cfg.go || "Commencer")); }
  function montreQ() {
    const q = L[i];
    put(box, `<div class="ent"><span>Question ${i + 1} sur ${L.length}</span><span>${cfg.muet ? "" : `${sc} juste${sc > 1 ? "s" : ""}`}</span></div><div class="jauge"><i style="width:${(i / L.length * 100).toFixed(0)}%"></i></div>` +
      (q.sur ? `<p>${esc(q.sur)}</p>` : "") + `<p class="big">${esc(q.q)}</p><div class="qo">${q.o.map(([t], j) => `<button type="button" data-j="${j}">${esc(t)}</button>`).join("")}</div><div class="rp"></div>`);
  }
  const cadre = () => { const r = box.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight) box.scrollIntoView({block: "start"}); };   // la question entière reste à l'écran
  function suite() {
    if (++i < L.length) { montreQ(); return; }
    put(box, cfg.fin(sc, L.length, F, R) + boutons(cfg.encore || "Une autre série", cfg.plus || ""));
    if (cfg.apres) cfg.apres(box);
  }
  box.addEventListener("click", ev => {
    const a = ev.target.closest("[data-a]");
    if (a) {
      if (a.dataset.a === "go") { L = cfg.tire(); i = 0; sc = 0; F = []; R = []; montreQ(); }
      if (a.dataset.a === "sv") suite();
      cadre();
      return;
    }
    const b = ev.target.closest(".qo button"); if (!b || b.disabled) return;
    const q = L[i], ok = q.o[+b.dataset.j][1];
    if (cfg.muet) { $$(".qo button", box).forEach(x => x.classList.toggle("pris", x === b)); R[i] = +b.dataset.j; put($(".rp", box), boutons(i + 1 < L.length ? "Valider et continuer" : "Voir ma note").replace('data-a="go"', 'data-a="vl"')); return; }
    if (ok) sc++; else F.push([q, b.textContent]);
    $$(".qo button", box).forEach((x, j) => { x.disabled = true; if (q.o[j][1]) x.classList.add("ok"); else if (x === b) x.classList.add("no"); });
    put($(".rp", box), `<p class="qw${ok ? "" : " no"}"><b>${ok ? "Oui." : "Non."}</b> ${esc(q.w)}</p>${q.n ? `<div class="dn" data-n="${esc(q.n)}"></div>` : ""}` + boutons(i + 1 < L.length ? "Suivante" : "Voir mon score").replace('data-a="go"', 'data-a="sv"'));
    $$(".dn", box).forEach(decoupe);
    if (cfg.vu) cfg.vu(q, ok);
  });
  box.addEventListener("click", ev => {
    if (!ev.target.closest('[data-a="vl"]')) return;
    const q = L[i]; if (R[i] == null) return;
    if (q.o[R[i]][1]) sc++; else F.push([q, q.o[R[i]][0]]);
    suite(); cadre();
  });
  accueil();
  return {accueil};
}
const appre = (s, n) => s === n ? "Sans faute." : s >= n * 0.8 ? "Très bien. Tu peux passer à la suite." : s >= n * 0.5 ? "La moitié est acquise. Relis les explications, puis recommence." : "C'est un début. Reprends la leçon, puis recommence : ça vient vite.";
const fautes = F => F.length ? `<h3>À revoir</h3><ul class="err">${F.map(([q, r]) => `<li><p><b>${esc(q.sur ? q.sur + " " : "")}${esc(q.q)}</b></p><p>Ta réponse : ${esc(r)}. La bonne : <b>${esc(q.o.find(x => x[1])[0])}</b>.</p><p class="note">${esc(q.w)}${q.l ? ` <a href="#${q.l}">Revoir la leçon</a>` : ""}</p></li>`).join("")}</ul>` : "";
const meilleur = (k, s) => { if (P.s[k] == null || s > P.s[k]) { P.s[k] = s; note(); } activites(); };

/* ---------- tableau périodique ---------- */
const PTX = Object.fromEntries(PT.map(e => [e.s, e]));
const KN = {m: "km", s: "ks", n: "kn", g: "kg"}, KT = {m: "métal", s: "semi-métal", n: "non-métal", g: "gaz qui ne réagit pas"};
function tableau(box, mini) {
  box.setAttribute("role", "group"); box.setAttribute("aria-label", "Tableau périodique des éléments");
  if (mini) { box.classList.add("mini"); box.setAttribute("aria-hidden", "true"); }
  const cel = e => `<button type="button"${mini ? ' tabindex="-1"' : ""} class="${KN[e.k]}${ELE[e.s] ? " v" : ""}" data-s="${e.s}" style="grid-column:${e.c};grid-row:${e.l}" aria-label="${e.n}, ${e.s}">${e.s}<small>${e.z}</small></button>`;
  const rep = (l, t) => `<span class="rg" style="grid-row:${l}" aria-hidden="true">${mini ? "" : t}</span>`;   // les deux rangées du bas, sorties du tableau pour qu'il tienne en largeur
  box.innerHTML = PT.map(cel).join("") + `<span class="vid" style="grid-row:8"></span>` + rep(6, "*") + rep(7, "**") + rep(9, "*") + rep(10, "**");
}
function caseEl(box, s) {
  const p = PTX[s], x = ELE[s], [r, ex, fi, dg] = x || [(PU[s] || "Fabriqué en laboratoire, quelques atomes à la fois") + ".", "", [], ""];
  put(box, `<div class="big ${KN[p.k]}">${s}<small>${p.z}</small></div><div><h3>${p.n}</h3><span class="note">Numéro ${p.z}, ${KT[p.k]}${p.m ? `, masse ${String(p.m).replace(".", ",")}` : ""}</span></div><div><p>${lie(r, new Set())}</p>${ex ? `<p class="ex"><b>Exemple.</b> ${esc(ex)}</p>` : ""}${dg ? `<p class="warn"><b>Danger.</b> ${esc(dg)}</p>` : ""}${fi.length ? `<div class="chips" style="margin:10px 0 0">${fi.map(i => `<button type="button" class="chip" data-fi="${i}"><span class="dot" style="--c:var(--${FIX[i].f})"></span>${esc(nomC(FIX[i]))}</button>`).join("")}</div>` : ""}</div>`);
}
const allume = (box, S) => { box.classList.toggle("flt", S.length > 0); $$("button", box).forEach(b => b.classList.toggle("in", S.includes(b.dataset.s))); };
const tg = $("#tp-g"), tm = $("#tp-m"); tableau(tg); tableau(tm);
put($("#el-f"), ELF.map(([n], i) => `<button type="button" class="chip" data-i="${i}" aria-pressed="false">${esc(n)}</button>`).join(""));
function element() {
  const L = E.elf == null ? [] : ELF[E.elf][1].split(" ");
  allume(tg, L); [tg, tm].forEach(t => $$("button", t).forEach(b => b.setAttribute("aria-pressed", b.dataset.s === E.el)));
  $$("#el-f button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.i === E.elf));
  caseEl($("#el-p"), E.el); caseEl($("#tp-mp"), E.el);
}
[tg, tm].forEach(t => t.addEventListener("click", ev => { const b = ev.target.closest("button"); if (b) { E.el = b.dataset.s; element(); } }));
$("#el-f").addEventListener("click", ev => { const b = ev.target.closest("button"); if (!b) return; E.elf = E.elf === +b.dataset.i ? null : +b.dataset.i; if (E.elf != null) { const L = ELF[E.elf][1].split(" "); if (!L.includes(E.el)) E.el = L[0]; } element(); });
element();

/* ---------- un nom, morceau par morceau : [texte, couleur, légende, phrase, éléments] ---------- */
const GR = ["a", "b", "d", "e"], RANG = ["premier", "deuxième", "troisième", "quatrième"];
const de = t => (/^[aeiouhéèêœ]/i.test(nz(t)) ? "d'" : "de ") + t, le = t => (/^[aeiouhé]/i.test(nz(t)) ? "l'" : "le ") + t;
const parle = {JR: ["27 J à +20 °C", "J : il encaisse un choc de 27 joules. R : à température ambiante, +20 °C."], J0: ["27 J à 0 °C", "J : il encaisse un choc de 27 joules. 0 : à 0 °C."], J2: ["27 J à −20 °C", "J : il encaisse un choc de 27 joules. 2 : à −20 °C, donc même l'hiver."], K2: ["40 J à −20 °C", "K : il encaisse un choc plus fort, 40 joules. 2 : à −20 °C."], GH: ["tient à chaud", "GH : ses valeurs restent garanties à haute température."], N: ["grains fins", "N : normalisé, donc à grains fins."], M: ["grains fins", "M : laminé à température contrôlée, donc à grains très fins."], L: ["grand froid", "L : le choc est garanti au grand froid."], Q: ["trempé, revenu", "Q : livré trempé et revenu, très résistant."], W: ["patinable", "W : sa rouille forme une couche qui le protège, c'est l'acier Corten."], H: ["profil creux", "H : c'est un tube ou un profil creux."], C: ["se plie à froid", "C : prévu pour être plié à froid."]};
const USAGE = {S: ["structure", "S annonce un acier de construction : on le soude, on le plie, on en fait des châssis."], E: ["pièce mécanique", "E annonce un acier pour engins et pièces mécaniques, comme des axes. Il n'est pas prévu pour être soudé."], P: ["pression", "P annonce un acier pour cuves et chaudières."], B: ["béton", "B annonce une barre d'armature pour le béton."], L: ["ligne de tuyaux", "L annonce un acier pour gazoducs."]};
const ETATS = {QT: ["trempé, revenu", "+QT : livré trempé et revenu, prêt à l'emploi."], N: ["normalisé", "+N : livré normalisé, à grains fins."], A: ["recuit", "+A : livré adouci, facile à usiner."], C: ["étiré à froid", "+C : livré étiré à froid, lisse et précis."], AR: ["brut", "+AR : brut de laminage."]};
const SERIE = {1: ["alu presque pur", "La série 1000 : de l'alu presque pur, mou et bon conducteur.", ["Al"]], 2: ["cuivre", "Série 2000 : on ajoute surtout du cuivre. Résistant, mais craint l'humidité.", ["Cu"]], 3: ["manganèse", "Série 3000 : on ajoute du manganèse.", ["Mn"]], 4: ["silicium", "Série 4000 : on ajoute du silicium, qui aide à fondre et à couler.", ["Si"]], 5: ["magnésium", "Série 5000 : on ajoute du magnésium. Il se plie, se soude et tient la mer.", ["Mg"]], 6: ["magnésium, silicium", "Série 6000 : on ajoute du magnésium et du silicium. C'est la plus courante.", ["Mg", "Si"]], 7: ["zinc", "Série 7000 : on ajoute surtout du zinc. C'est la plus résistante.", ["Zn"]], 8: ["divers", "Série 8000 : d'autres éléments.", []]};
const SERN = {1: "Un alu presque pur", 2: "Un alu au cuivre", 3: "Un alu au manganèse", 4: "Un alu au silicium", 5: "Un alu au magnésium", 6: "Un alu au magnésium et au silicium", 7: "Un alu au zinc", 8: "Un alu spécial"};
const ETA = {F: "brut", O: "mou", H111: "à peine durci", H12: "un quart dur", H14: "à moitié durci", H18: "durci à fond", T4: "trempé, vieilli à l'air", T5: "vieilli au four", T6: "trempé, vieilli au four", T651: "T6, détendu", T73: "trop vieilli, exprès"};
const ROLEA = {Si: "Il rend l'alu liquide très fluide : idéal pour remplir un moule.", Mg: "Il durcit l'alu et l'aide à tenir la mer.", Cu: "Il rend l'alu plus résistant, mais sensible à l'humidité.", Zn: "Avec le magnésium, il donne les alus les plus résistants.", Mn: "Il durcit un peu l'alu.", Ti: "Il affine les grains."};
const suite = L => L.length > 1 ? L.slice(0, -1).join(", ") + " et " + L[L.length - 1] : L[0];
function morceaux(nom) {
  let r = null; try { r = decode(nom); } catch (_) {}
  const s = String(nom).trim(), T = [], add = (...a) => T.push(a), sep = t => T.push([t, "sep"]);
  let m, base = s, et = null, fin = r ? r.note : "";
  if ((m = s.match(/^(.*?)\+([A-Z]{1,2})$/)) && ETATS[m[2]]) { base = m[1]; et = m[2]; }
  if (/^GX\d/.test(base)) { const A = morceaux(s.slice(1)); return {...A, nom: s, kind: r ? r.kind : A.kind, T: [["G", "s", "moulé", "G annonce une pièce moulée.", ["Fe"]], ...A.T]}; }
  const recette = (c, corps, nums, clair) => {
    const el = els(corps), N = nums ? nums.split("-").map(Number) : [];
    if (!el) return false;
    add(c, "c", `${pc(c / 100)} % de carbone`, `${clair ? "Le nombre après le X" : "Le premier nombre"}, c'est le carbone. On divise toujours par 100 : ${c} ÷ 100 = ${pc(c / 100)} %.`, ["C"]);
    el.forEach((x, i) => add(x, GR[i] || "s", ELN[x], `${x} est le symbole ${/^[aeiou]/.test(ELN[x]) ? "de l'" : "du "}${ELN[x]}. ${ROLE[x] || ""}${i < N.length ? "" : " Pas de nombre pour lui : il y en a peu, la quantité n'est pas écrite."}`, [x]));
    N.forEach((n, i) => { const x = el[i]; if (i) sep("-"); add(String(n), GR[i] || "s", `${pc(clair ? n : n / FAC[x])} % ${de(ELN[x])}`, clair ? `Ce nombre va avec le ${RANG[i]} symbole, ${le(ELN[x])}. Avec un X au début, on lit directement : ${n} %.` : `Ce nombre va avec le ${RANG[i]} symbole, ${le(ELN[x])}. Pour lui, on divise par ${milliers(FAC[x])} : ${n} ÷ ${milliers(FAC[x])} = ${pc(n / FAC[x])} %.`, [x]); });
    const q = el.map((x, i) => i < N.length ? `${pc(clair ? N[i] : N[i] / FAC[x])} % ${de(ELN[x])}` : `un peu ${de(ELN[x])}`);
    fin = `Un acier à ${pc(c / 100)} % de carbone, avec ${suite(q)}. Le reste est du fer. ${r && r.note || ""}`;
    return true;
  };
  if ((m = base.match(/^X(\d{1,3})([A-Za-z]+?)(\d+(?:-\d+)*)?$/))) { add("X", "u", "fortement allié", "X annonce un acier fortement allié : au moins un élément atteint 5 %. On lira ses pourcentages sans diviser.", ["Fe"]); recette(m[1], m[2], m[3], true); }
  else if ((m = base.match(/^HS(\d+)-(\d+)-(\d+)(?:-(\d+))?$/))) {
    add("HS", "u", "acier rapide", "HS annonce un acier rapide, celui des forets. Les nombres sont toujours dans le même ordre.", ["Fe"]);
    ["W", "Mo", "V", "Co"].forEach((x, i) => { if (m[i + 1]) { if (i) sep("-"); add(m[i + 1], GR[i], `${m[i + 1]} % ${de(ELN[x])}`, `Le ${RANG[i]} nombre est toujours ${le(ELN[x])} : ${m[i + 1]} %. ${ROLE[x] || ""}`, [x]); } });
    fin = `Un acier rapide à ${suite(["W", "Mo", "V", "Co"].filter((_, i) => m[i + 1]).map((x, i) => `${m[i + 1]} % ${de(ELN[x])}`))}. ${r && r.note || ""}`;
  }
  else if ((m = base.match(/^([SEPBL])(\d{3})([A-Z0-9]*)$/))) {
    add(m[1], "u", USAGE[m[1]][0], USAGE[m[1]][1], ["Fe"]);
    add(m[2], "r0", `${m[2]} MPa`, `Ce nombre est une force : la limite d'élasticité. Chaque mm² supporte ${m[2]} newtons avant que la pièce reste déformée.`, ["Fe"]);
    let q = m[3]; const k = q.slice(0, 2);
    if (parle[k] && k.length === 2) { add(k, "s", ...parle[k], ["Fe"]); q = q.slice(2); }
    [...q].forEach(ch => { if (parle[ch]) add(ch, "s", ...parle[ch], ["Fe"]); });
    const j = {JR: "27 joules à +20 °C", J0: "27 joules à 0 °C", J2: "27 joules à −20 °C", K2: "40 joules à −20 °C"}[k];
    fin = `${{S: "Un acier de construction", E: "Un acier pour pièces mécaniques", P: "Un acier pour appareils sous pression", B: "Un acier d'armature pour béton", L: "Un acier pour gazoducs"}[m[1]]} qui reste déformé à partir de ${m[2]} MPa${j ? `, et qui encaisse un choc de ${j}` : ""}. Sa composition n'est pas écrite. ${r && r.note || ""}`;
  }
  else if ((m = base.match(/^C(\d{2,3})([ERDSCU]?)$/))) {
    add("C", "u", "non allié", "C annonce un acier non allié, nommé par son carbone.", ["Fe"]);
    add(m[1], "c", `${pc(m[1] / 100)} % de carbone`, `Ce nombre est le carbone, multiplié par 100. On divise : ${m[1]} ÷ 100 = ${pc(m[1] / 100)} %. Ce n'est pas une force.`, ["C"]);
    if (m[2]) add(m[2], "s", {E: "peu de soufre", R: "soufre dosé"}[m[2]] || "variante", "Une précision sur la pureté ou l'usage.", ["S"]);
    fin = `Un acier à ${pc(m[1] / 100)} % de carbone, sans autre élément ajouté exprès. ${r && r.note || ""}`;
  }
  else if ((m = base.match(/^D([CDX])(\d{2})/))) {
    add("D" + m[1], "u", "tôle à former", `D annonce une tôle faite pour être pliée ou emboutie. ${{C: "C : laminée à froid.", D: "D : laminée à chaud.", X: "X : laminée à froid ou à chaud."}[m[1]]}`, ["Fe"]);
    add(m[2], "s", "numéro", "Ce n'est ni une force ni du carbone. Plus ce numéro est grand, mieux la tôle se laisse former.", ["Fe"]); fin = r && r.note || "";
  }
  else if ((m = base.match(/^(G?)(\d{1,3})([A-Za-z]+?)(\d+(?:-\d+)*)?$/)) && r && /acier/i.test(r.kind)) { if (m[1]) add("G", "u", "moulé", "G annonce un acier moulé.", ["Fe"]); recette(m[2], m[3], m[4], false); }
  else if ((m = base.match(/^EN-GJ([LSV]|M[BW])-(\d{3})(?:-(\d{1,2}))?$/))) {
    add("EN", "s", "norme européenne", "EN veut simplement dire « norme européenne ».", []); sep("-");
    add("GJ", "u", "fonte", "G : pièce moulée. J : fonte.", ["Fe", "C"]);
    add(m[1], "a", {L: "en lamelles", S: "en sphères", M: "malléable", V: "en vers"}[m[1][0]], {L: "L : le graphite est en lamelles. C'est la fonte grise, qui casse net.", S: "S : le graphite est en sphères. C'est la fonte ductile, qui plie avant de casser.", M: "M : fonte malléable, faite pour de petites pièces minces.", V: "V : graphite en petits vers, entre lamelles et sphères."}[m[1][0]], ["C"]); sep("-");
    add(m[2], "r0", `${m[2]} MPa`, `La résistance Rm : la fonte supporte au moins ${m[2]} MPa avant de casser.`, ["Fe"]);
    if (m[3]) { sep("-"); add(m[3], "d", `${m[3]} % d'allongement`, `Avant de casser, elle s'allonge d'au moins ${m[3]} %. ${+m[3] >= 5 ? "Elle prévient." : "C'est peu."}`, ["Fe"]); }
    fin = `Une fonte ${{L: "grise", S: "ductile", M: "malléable", V: "vermiculaire"}[m[1][0]]}, qui tient au moins ${m[2]} MPa${m[3] ? ` et s'allonge de ${m[3]} %` : ""} avant de casser. ${r && r.note || ""}`;
  }
  else if ((m = base.match(/^EN AW-(\d)(\d{3})(?:-([OFHT]\d{0,4}))?$/))) {
    add("EN", "s", "norme européenne", "EN veut simplement dire « norme européenne ».", []);
    add("AW", "u", "alu laminé ou filé", "A : aluminium. W : mis en forme par laminage, filage ou forge.", ["Al"]); sep("-");
    add(m[1], "a", SERIE[m[1]][0], SERIE[m[1]][1], SERIE[m[1]][2]);
    add(m[2], "s", "numéro", `Ces trois chiffres sont un simple numéro.${AL[m[1] + m[2]] ? " Celui-ci : " + AL[m[1] + m[2]] + "." : ""}`, ["Al"]);
    if (m[3]) { sep("-"); const t = temper(m[3]) || "état"; add(m[3], "d", ETA[m[3]] || t.split(/[:,]/)[0], `L'état, ce que le métal a subi : ${t}.`, ["Al"]); }
    fin = `${SERN[m[1]]}${m[3] ? ", " + (temper(m[3]) || "").split(" : ")[0] : ""}. ${r && r.note || ""}`;
  }
  else if ((m = base.match(/^EN AC-(\d)(\d{4})(?:-([A-Z]\d*))?$/))) {
    add("EN", "s", "norme européenne", "EN veut simplement dire « norme européenne ».", []);
    add("AC", "u", "alu moulé", "A : aluminium. C : moulé.", ["Al"]); sep("-");
    add(m[1], "a", (SERIE[m[1]] || SERIE[8])[0], m[1] === "4" ? "4 : famille silicium. Le silicium rend l'alu très fluide, idéal pour remplir un moule." : (SERIE[m[1]] || SERIE[8])[1], (SERIE[m[1]] || SERIE[8])[2]);
    add(m[2], "s", "numéro", `Un simple numéro.${ALC[m[1] + m[2]] ? " Le nom complet est " + ALC[m[1] + m[2]] + " : là, les quantités sont en clair." : ""}`, ["Al"]);
    fin = `${SERN[m[1]] || SERN[8]}, à mouler. ${r && r.note || ""}`;
  }
  else if (r && (m = base.replace(/\s/g, "").match(/^(Cu|Al|Zn|Ni|Ti|Mg|Sn|Co|Fe)((?:[A-Z][a-z]?\d*(?:[.,]\d+)?)+?)(\((?:Fe|Cu)\))?(?:-(C)|-?(T\d{1,3}|F|O))?$/)) && suiteEl(m[2])) {   // chaque symbole suivi de son pourcentage : cuivre, alu à mouler, zinc, nickel…
    const B = m[1], L = suiteEl(m[2]), role = {Cu: ROLEC, Al: ROLEA}[B] || {}, du = x => (/^[aeiouhy]/.test(nz(x)) ? "de l'" : "du ") + x;
    add(B, "u", `${NEL[B]}, la base`, `${B} est le symbole ${du(NEL[B])}. C'est le métal principal.`, [B]);
    L.forEach(([x, n], i) => { const g = GR[i] || "s"; add(x, g, NEL[x], `${x} est le symbole ${du(NEL[x])}. ${role[x] || ""}${n ? "" : " Pas de nombre pour lui : la quantité n'est pas écrite."}`, [x]); if (n) add(n, g, `${n} %`, `Le nombre suit directement son symbole : ${n} % ${de(NEL[x])}. Rien à diviser.`, [x]); });
    if (m[3]) add(m[3], "s", m[3] === "(Fe)" ? "un peu de fer" : "un peu de cuivre", "Entre parenthèses : toléré, pas ajouté exprès.", [m[3].slice(1, 3)]);
    if (m[5]) { sep("-"); const t = temper(m[5]) || "état"; add(m[5], "d", ETA[m[5]] || t.split(/[:,]/)[0], `L'état, ce que le métal a subi : ${t}.`, [B]); }
    fin = `${Maj(suite(L.map(([x, n]) => n ? `${n} % ${de(NEL[x])}` : L.some(y => y[1]) ? `un peu ${de(NEL[x])}` : du(NEL[x]))))}, le reste en ${NEL[B]}. ${r.note || ""}`;
  }
  else if (/^TA6V/.test(base)) {
    add("T", "u", "titane, la base", "T : titane. C'est le métal principal.", ["Ti"]); add("A", "a", "aluminium", "A : aluminium, avec les lettres des anciens noms français.", ["Al"]); add("6", "a", "6 %", "Le 6 suit directement le A : 6 % d'aluminium. Rien à diviser.", ["Al"]); add("V", "b", "vanadium", "V : vanadium. Il y en a 4 %, mais le nom ne l'écrit pas.", ["V"]);
    fin = `Du titane, avec 6 % d'aluminium et 4 % de vanadium. ${r && r.note || ""}`;
  }
  else if (/^Ti-?6Al-?4V$/.test(base)) {
    add("Ti", "u", "titane, la base", "Ti est le symbole du titane, le métal principal.", ["Ti"]); sep("-"); add("6", "a", "6 %", "Ici, le nombre est placé devant son symbole : 6 % d'aluminium.", ["Al"]); add("Al", "a", "aluminium", "Al est le symbole de l'aluminium.", ["Al"]); sep("-"); add("4", "b", "4 %", "Le nombre est devant, là aussi : 4 % de vanadium.", ["V"]); add("V", "b", "vanadium", "V est le symbole du vanadium.", ["V"]);
    fin = `Du titane, avec 6 % d'aluminium et 4 % de vanadium. ${r && r.note || ""}`;
  }
  else if (r && (m = base.match(/^([AZWE])([ZMSEK])(\d)(\d)([A-E]?)$/))) {
    const X = {A: "Al", Z: "Zn", M: "Mn", S: "Si", K: "Zr", W: "Y", E: "Ce"}, a = LETMG[m[1]], b = LETMG[m[2]];
    add(m[1], "a", a, `${m[1]} : ${a}, l'ajout principal. La base, le magnésium, n'est pas écrite.`, [X[m[1]], "Mg"]); add(m[2], "b", b, `${m[2]} : ${b}, le second ajout.`, [X[m[2]]]);
    add(m[3], "a", `${m[3]} %`, `Le premier chiffre va avec la première lettre : ${m[3]} % ${de(a)}.`, [X[m[1]]]); add(m[4], "b", +m[4] ? `${m[4]} %` : "très peu", `Le second chiffre va avec la seconde lettre : ${+m[4] ? `${m[4]} % ${de(b)}` : `très peu ${de(b)}`}.`, [X[m[2]]]);
    if (m[5]) add(m[5], "s", "version", "Une version de la nuance, souvent plus pure.", ["Mg"]);
    fin = `Du magnésium, avec ${m[3]} % ${de(a)}${+m[4] ? ` et ${m[4]} % ${de(b)}` : ` et très peu ${de(b)}`}. ${r.note || ""}`;
  }
  else if ((m = base.match(/^EN-GJN-HV(\d{3})/))) {
    add("EN", "s", "norme européenne", "EN veut simplement dire « norme européenne ».", []); sep("-"); add("GJ", "u", "fonte", "G : pièce moulée. J : fonte.", ["Fe", "C"]); add("N", "a", "sans graphite", "N : pas de graphite. C'est la fonte blanche, très dure et très cassante.", ["C"]); sep("-");
    add("HV" + m[1], "r0", `${m[1]} HV`, `Ici, le nombre est une dureté : au moins ${m[1]} HV.`, ["Fe"]); fin = `Une fonte blanche, d'une dureté d'au moins ${m[1]} HV. ${r && r.note || ""}`;
  }
  else if ((m = base.match(/^C([WC])(\d{3})([A-Z])$/))) { add("C", "u", "cuivre", "C : cuivre et ses alliages.", ["Cu"]); add(m[1], "s", m[1] === "W" ? "mis en forme" : "moulé", m[1] === "W" ? "W : laminé, étiré ou forgé." : "C : moulé.", ["Cu"]); add(m[2], "s", "numéro", "Un simple numéro.", ["Cu"]); add(m[3], "a", (CUG[m[3]] || "groupe").split(" : ").pop(), `La lettre donne le groupe : ${CUG[m[3]] || "alliage de cuivre"}.`, m[3] === "N" ? ["Cu", "Zn", "Pb"] : m[3] === "K" ? ["Cu", "Sn"] : ["Cu", "Zn"]); if (CUN[base]) fin = `C'est le ${CUN[base]}. ${fin}`; }
  else if ((m = base.match(/^(P[A-Z]+\d*|ABS|ASA|TPU)(?:-(GF|CF)(\d+))?$/))) {
    add(m[1], "u", (POLY[m[1]] || "plastique").split(",")[0], `${m[1]} : ${POLY[m[1]] || "un plastique"}.`, ["C", "H"]);
    if (m[2]) { sep("-"); add(m[2], "a", m[2] === "GF" ? "fibres de verre" : "fibres de carbone", m[2] === "GF" ? "GF, de l'anglais glass fibre : des fibres de verre." : "CF, de l'anglais carbon fibre : des fibres de carbone.", m[2] === "GF" ? ["Si", "O"] : ["C"]); add(m[3], "a", `${m[3]} %`, `La quantité de fibres : ${m[3]} % de la masse.`, m[2] === "GF" ? ["Si", "O"] : ["C"]); }
    fin = `${Maj((POLY[m[1]] || "plastique").split(",")[0])}${m[2] ? `, avec ${m[3]} % de fibres de ${m[2] === "GF" ? "verre" : "carbone"}` : ""}. ${r && r.note || ""}`;
  }
  else if ((m = base.match(/^(\d{1,2})\.(\d)$/))) { fin = `Une vis qui casse à ${milliers(m[1] * 100)} MPa et reste déformée à partir de ${milliers(m[1] * m[2] * 10)} MPa. ${r && r.note || ""}`; add(m[1], "r0", `Rm = ${milliers(m[1] * 100)} MPa`, `Le premier nombre, multiplié par 100, donne la résistance Rm : ${m[1]} × 100 = ${milliers(m[1] * 100)} MPa.`, ["Fe"]); sep("."); add(m[2], "u", `Re = ${milliers(m[1] * m[2] * 10)} MPa`, `Les deux nombres multipliés, puis par 10, donnent la limite d'élasticité Re : ${m[1]} × ${m[2]} × 10 = ${milliers(m[1] * m[2] * 10)} MPa.`, ["Fe"]); }
  else if ((m = base.match(/^(A[1-8])-(\d{2,3})$/))) { fin = `Une vis en inox qui casse à ${m[2] * 10} MPa. ${r && r.note || ""}`; add(m[1], "u", m[1] === "A4" ? "inox 316" : m[1] === "A2" ? "inox 304" : "inox", m[1] === "A4" ? "A4 : un inox au molybdène, le 316. Pour la mer." : "A2 : un inox courant, le 304.", ["Fe", "Cr", "Ni"]); sep("-"); add(m[2], "r0", `Rm = ${m[2] * 10} MPa`, `Multiplié par 10 : ${m[2]} × 10 = ${m[2] * 10} MPa de résistance.`, ["Fe"]); }
  if (!T.length && r && r.title !== s) { const A = morceaux(r.title.split(" = ").pop()); if (A.T.length) return {...A, nom: s}; }   // numéro ou ancien nom : on lit le nom actuel
  if (!T.length && r) r.segs.forEach(([c, t], i) => add(c, i ? GR[(i - 1) % 4] : "u", t.split(/[:,;(]/)[0], Maj(t) + ".", []));
  if (et && T.length) add("+" + et, "s", ...ETATS[et], ["Fe"]);
  return {nom: s, kind: r ? r.kind : "", T, fin: fin.trim()};
}
const deux = c => esc(c).replace(/^([\d ,]+ %) (?:de |d&#39;)(.+)$/, "$1<br>$2");   // « 1 % de chrome » sur deux lignes
function plie(box, M) {   // nom trop long pour une ligne : on passe à la ligne juste avant les quantités
  const U = [...box.children].filter(u => u.classList.contains("tu")); if (!box.clientWidth || !U.length || $(".brk", box) || !U.some(u => u.offsetTop !== U[0].offsetTop)) return;
  const i = M.T.findIndex((t, k) => k > 1 && /^\d/.test(t[0]) && M.T.slice(0, k).some(x => GR.includes(x[1]))); if (i > 0) U[i].insertAdjacentHTML("beforebegin", `<span class="brk"></span>`);
}
const tuile = ([t, g, c], cl = "") => g === "sep" ? `<span class="tu sep"><b>${esc(t)}</b></span>` : `<div class="tu g${g}${cl}"><b>${esc(t)}</b><span>${deux(c)}</span></div>`;
function decoupe(box) {   // toutes les tuiles visibles, avec un trait entre un symbole et son nombre
  const M = morceaux(box.dataset.n); put(box, M.T.map(t => tuile(t)).join(""));
  const paires = {}; M.T.forEach((t, i) => { if (GR.includes(t[1])) (paires[t[1]] = paires[t[1]] || []).push(i); });
  const L = Object.entries(paires).filter(([, v]) => v.length === 2 && v[1] - v[0] > 1);
  const trace = () => {
    const old = $("svg", box); if (old) old.remove(); $$(".brk", box).forEach(b => b.remove()); box.style.setProperty("--h", "0px"); plie(box, M);
    const U = [...box.children]; if (!U.length || !box.clientWidth) return;
    if (U.some(u => u.offsetTop !== U[0].offsetTop)) return;   // sur deux lignes : la couleur suffit
    if (!L.length) return;
    const h = 14 + 9 * L.length; box.style.setProperty("--h", h + "px");
    box.insertAdjacentHTML("beforeend", `<svg height="${h}" aria-hidden="true">${L.map(([g, [a, b]], k) => { const x = i => U[i].offsetLeft + U[i].offsetWidth / 2, y = 5 + 9 * k; return `<path class="g${g}" d="M${x(a)} ${h - 2}V${y}H${x(b)}V${h - 2}" fill="none" stroke="var(--c)" stroke-width="2.5" stroke-linejoin="round"/>`; }).join("")}</svg>`);
  };
  trace(); if (!box.dataset.ro) { box.dataset.ro = 1; new ResizeObserver(() => { const w = box.clientWidth; if (box._w !== w) { box._w = w; trace(); } }).observe(box); }
}
$$(".dn").forEach(decoupe);

/* ---------- lecture pas à pas ---------- */
$$(".lec").forEach(box => {
  const L = box.dataset.l.replace(/EN AW/g, "EN_AW").replace(/EN AC/g, "EN_AC").split(" ").map(x => x.replace("_", " ")); let n = 0, k = 0, M;
  put(box, `<div class="chips" role="group" aria-label="Nom à lire">${L.map((x, i) => `<button type="button" class="chip" data-i="${i}" aria-pressed="false">${esc(x)}</button>`).join("")}</div><div class="dn big3"></div><div class="dit" aria-live="polite"></div><div class="bts"><button type="button" class="btn" data-d="-1">← Avant</button><button type="button" class="btn p" data-d="1">Suite →</button></div><div class="tpe"></div>`);
  const dn = $(".dn", box), dit = $(".dit", box), tp = $(".tpe", box); tableau(tp, true);
  const vrais = () => M.T.map((t, i) => i).filter(i => M.T[i][1] !== "sep");
  function maj() {
    const V = vrais(), fini = k >= V.length;
    put(dn, M.T.map((t, i) => tuile(t, fini || i < V[k] ? "" : i === V[k] ? " on" : " pas")).join("")); plie(dn, M);
    const t = fini ? null : M.T[V[k]];
    put(dit, fini ? `<p><b>${esc(M.nom)}, en entier.</b> ${lie(M.fin || M.kind + ".", new Set())}</p>` : `<p><b>${esc(t[0])}.</b> ${esc(t[3])}</p>`);
    allume(tp, fini ? [...new Set(M.T.flatMap(x => x[4] || []))] : t[4] || []); tp.classList.add("flt");
    $$(".chips button", box).forEach((b, i) => b.setAttribute("aria-pressed", i === n));
    $('[data-d="-1"]', box).disabled = k === 0; put($('[data-d="1"]', box), fini ? (n + 1 < L.length ? "Nom suivant →" : "Recommencer") : k === V.length - 1 ? "Tout relire →" : "Suite →");
  }
  const charge = i => { n = i; k = 0; M = morceaux(L[n]); maj(); };
  box.addEventListener("click", ev => {
    const c = ev.target.closest(".chip"); if (c) { charge(+c.dataset.i); return; }
    const d = ev.target.closest("[data-d]"); if (d) { const V = vrais(); if (d.dataset.d === "1" && k >= V.length) { charge((n + 1) % L.length); return; } k = Math.max(0, Math.min(V.length, k + +d.dataset.d)); maj(); return; }
    const u = ev.target.closest(".tu"); if (u && !u.classList.contains("sep")) { const i = $$(".tu", dn).indexOf(u); k = vrais().indexOf(i); maj(); }
  });
  charge(0); let w0 = 0; new ResizeObserver(() => { if (dn.clientWidth !== w0) { w0 = dn.clientWidth; maj(); } }).observe(dn);
});

/* ---------- par quoi commence le nom ? ---------- */
put($("#cl-b"), CLE.map((c, i) => `<button type="button" class="chip" data-i="${i}" aria-pressed="false">${esc(c[0])}</button>`).join(""));
function clef() { const [d, t, x, n, l] = CLE[E.cl]; $$("#cl-b button").forEach((b, i) => b.setAttribute("aria-pressed", i === E.cl)); put($("#cl-r"), `<h3>${esc(t)}</h3><p>${esc(x)}</p>${/^1\.\d{4}$/.test(n) ? `<p>Exemple : ${n} est le numéro du X5CrNi18-10, l'inox 304.</p>` : ""}<div class="dn" data-n="${esc(n)}"></div><a href="#${l}">Voir la leçon : ${esc(LX[l].t)}</a>`); decoupe($(".dn", $("#cl-r"))); }
$("#cl-b").addEventListener("click", ev => { const b = ev.target.closest("button"); if (b) { E.cl = +b.dataset.i; clef(); } });
clef();

/* ---------- jeu des symboles ---------- */
put($("#sy-l"), SYJ.map(s => `<div><b>${s}</b>${PTX[s].n}</div>`).join(""));
jeu($("#sy-j"), {
  accueil: `<p class="big">Symbole ou nom ?</p><p>Dix questions tirées parmi ${SYJ.length} symboles.</p>`,
  tire: () => melange(SYJ).slice(0, 10).map((s, i) => {
    const p = PTX[s], autres = melange(SYJ.filter(x => x !== s)).sort((a, b) => (b[0] === s[0]) - (a[0] === s[0])).slice(0, 3), inv = i % 2;
    return {sur: inv ? "Quel est le symbole de cet élément ?" : "Quel élément se cache derrière ce symbole ?", q: inv ? p.n : s, o: melange([s, ...autres]).map(x => [inv ? x : PTX[x].n, x === s]), w: `${s}, c'est ${le(p.n.toLowerCase())}. ${SYR[s]}`, l: "elements"};
  }),
  fin: (s, n, F) => { meilleur("sy", s); return `<p class="note20">${s}<small> / ${n}</small></p><p>${appre(s, n)}</p>${fautes(F)}`; }
});

/* ---------- lire des noms : questions fabriquées à partir des noms ---------- */
const NIV = {
  1: ["S235JR", "S275JR", "S355J2", "S355J0", "S355K2", "E295", "E335", "E360", "P265GH", "C22", "C35", "C45", "C60"],
  2: ["25CrMo4", "42CrMo4", "34CrNiMo6", "18CrNiMo7-6", "16MnCr5", "20MnCr5", "100Cr6", "51CrV4", "16Mo3", "36NiCrMo16", "41Cr4", "X5CrNi18-10", "X2CrNiMo17-12-2", "X6Cr17", "X20Cr13", "X46Cr13", "X153CrMoV12", "X40CrMoV5-1"],
  3: ["EN-GJL-250", "EN-GJS-400-15", "EN-GJS-500-7", "EN AW-6082-T6", "EN AW-7075-T6", "EN AW-5083-H111", "EN AW-2017-T4", "CuZn39Pb3", "CuSn12", "CuSn8", "CuZn37", "PA66-GF30", "8.8", "10.9", "12.9", "A4-80", "HS6-5-2", "S355J2+N", "42CrMo4+QT", "X5CrNi18-10", "18CrNiMo7-6", "C45", "TA6V", "AZ91", "AlSi10Mg"]
};
const lisse = t => String(t).replace(/\s/g, " ");   // toutes les sortes d'espaces se valent
const opts = (ok, F) => { const vus = [lisse(ok)], v = []; F.forEach(x => { if (v.length < 3 && !vus.includes(lisse(x))) { vus.push(lisse(x)); v.push(x); } }); return melange([[ok, true], ...v.map(x => [x, false])]); };
function questNom(n) {
  const M = morceaux(n), T = M.T.filter(t => t[1] !== "sep"), Z = [];
  const w = t => t[3];
  let m;
  if ((m = n.match(/^([SEP])(\d{3})/))) {
    Z.push({q: n, sur: `Que veut dire ${m[2]} dans ce nom ?`, o: opts(`${m[2]} MPa de limite d'élasticité`, [`${pc(m[2] / 100)} % de carbone`, `${m[2]} °C au maximum`, `${m[2]} joules au choc`]), w: w(T[1]), l: "noms-lettre"});
    Z.push({q: n, sur: `Que t'apprend la lettre ${m[1]} ?`, o: opts({S: "Un acier de construction, à souder", E: "Un acier pour axes et pièces mécaniques", P: "Un acier pour cuves sous pression"}[m[1]], ["Un acier de construction, à souder", "Un acier pour axes et pièces mécaniques", "Un acier pour cuves sous pression", "Un acier inoxydable"]), w: w(T[0]), l: "noms-lettre"});
    if (/J|K/.test(n)) { const t = T[2], C = ["27 J garantis à +20 °C", "27 J garantis à 0 °C", "27 J garantis à −20 °C", "40 J garantis à −20 °C"]; Z.push({q: n, sur: `Que garantit ${t[0]} ?`, o: opts(C[{JR: 0, J0: 1, J2: 2, K2: 3}[t[0]]], C), w: w(t), l: "noms-lettre"}); }
  } else if ((m = n.match(/^C(\d{2,3})$/))) {
    const c = +m[1]; Z.push({q: n, sur: "Combien de carbone ?", o: opts(`${pc(c / 100)} %`, [`${c} %`, `${pc(c / 10)} %`, `${pc(c / 1000)} %`]), w: w(T[1]), l: "noms-lettre"});
    Z.push({q: n, sur: `Que veut dire ${c} ?`, o: opts(`${pc(c / 100)} % de carbone`, [`${c} MPa de résistance`, `${c} HRC de dureté`, `${c} % de chrome`]), w: w(T[1]), l: "noms-lettre"});
  } else if ((m = n.replace(/\+.*/, "").match(/^(X?)(\d{1,3})([A-Za-z]+?)(\d+(?:-\d+)*)?$/)) && !/^Cu/.test(n) && els(m[3])) {
    const X = !!m[1], c = +m[2], el = els(m[3]), N = m[4] ? m[4].split("-").map(Number) : [], L = X ? "noms-x" : "noms-recette";
    Z.push({q: n, sur: "Combien de carbone ?", o: opts(`${pc(c / 100)} %`, [`${c} %`, `${pc(c / 10)} %`, `${pc(c / 1000)} %`]), w: w(T[X ? 1 : 0]), l: L});
    if (N.length) {
      const x = el[0], v = X ? N[0] : N[0] / FAC[x]; const tn = T.find(t => t[0] === String(N[0]) && t[1] === "a");
      const f = X ? [N[0] / 4, N[0] / 10, N[0] / 100] : [N[0], N[0] / (FAC[x] === 4 ? 10 : 4), N[0] / 100];
      Z.push({q: n, sur: `Combien ${de(ELN[x])} ?`, o: opts(`${pc(v)} %`, f.map(y => pc(y) + " %")), w: w(tn), l: L});
      if (el.length > 1 && N.length === 1) Z.push({q: n, sur: `Avec quel élément va le ${N[0]} ?`, o: opts(Maj(ELN[x]), el.slice(1).concat(["C", "Fe", "Mn", "Cu"].filter(y => !el.includes(y))).map(y => Maj(ELN[y]))), w: w(tn), l: L});
      if (N.length > 1) { const y = el[1], v2 = X ? N[1] : N[1] / FAC[y]; Z.push({q: n, sur: `Combien ${de(ELN[y])} ?`, o: opts(`${pc(v2)} %`, [N[0], X ? N[1] / 4 : N[1], X ? N[1] / 10 : N[1] / 10, c / 100].map(z => pc(z) + " %")), w: w(T.find(t => t[0] === String(N[1]) && t[1] === "b")), l: L}); }
    }
    const liste = a => a.map(y => ELN[y]).join(", "), faux = [["Cu", "Zn"], ["Al", "Mg"], ["Mn", "Si"], ["Ni", "Cu"], ["Cr", "Ni"], ["Cr", "V"], ["Cr", "Mo"]].map(liste);
    if (el.length > 1) Z.push({q: n, sur: "Qu'a-t-on ajouté au fer, en plus du carbone ?", o: opts(liste(el), melange(faux)), w: `Les lettres sont les symboles : ${el.map(y => `${y} ${ELN[y]}`).join(", ")}.`, l: "elements"});
    if (X) { const Cr = N[el.indexOf("Cr")] || 0, ino = Cr >= 10.5 && c <= 120; Z.push({q: n, sur: "Est-ce un inox ?", o: melange([[ino ? "Oui : assez de chrome, peu de carbone" : Cr >= 10.5 ? "Non : trop de carbone" : "Non : pas assez de chrome", true], ...[ino ? "Non : pas assez de chrome" : "Oui : assez de chrome, peu de carbone", ino ? "Non : trop de carbone" : Cr >= 10.5 ? "Non : pas assez de chrome" : "Non : trop de carbone", "Oui : tous les noms en X sont des inox"].map(t => [t, false])]), w: `Il faut au moins 10,5 % de chrome et au plus 1,2 % de carbone. Ici : ${Cr} % et ${pc(c / 100)} %.`, l: "noms-x"}); }
    else Z.push({q: n, sur: "De quelle famille est-il ?", o: opts("Acier faiblement allié", ["Acier non allié", "Acier inoxydable", "Fonte", "Acier rapide"]), w: "Il commence par un nombre : chaque élément ajouté reste sous 5 %.", l: L});
  } else if ((m = n.match(/^EN-GJ([LS])-(\d{3})(?:-(\d+))?$/))) {
    const S = m[1] === "S", G = ["Une fonte grise, qui casse net", "Une fonte ductile, qui plie avant de casser"], l = "noms-autres";
    Z.push({q: n, sur: "Qu'est-ce que c'est ?", o: opts(G[+S], [G[+!S], "Un acier de construction", "Un alu moulé"]), w: w(T[2]), l});
    Z.push({q: n, sur: `Que veut dire la lettre ${m[1]} ?`, o: opts(S ? "Graphite en sphères" : "Graphite en lamelles", [S ? "Graphite en lamelles" : "Graphite en sphères", S ? "Acier de structure" : "Laminé à froid", S ? "Beaucoup de soufre" : "Laiton"]), w: w(T[2]), l});
    Z.push({q: n, sur: `Que veut dire ${m[2]} ?`, o: opts(`${m[2]} MPa de résistance`, [`${pc(m[2] / 100)} % de carbone`, `${m[2]} °C au maximum`, `${m[2]} HB de dureté`]), w: w(T[3]), l});
    if (m[3]) Z.push({q: n, sur: `Que veut dire ${m[3]} ?`, o: opts(`${m[3]} % d'allongement avant rupture`, [`${m[3]} % de carbone`, `${m[3]} mm d'épaisseur`, `${m[3] * 10} MPa de résistance`]), w: w(T[4]), l});
  } else if ((m = n.match(/^EN AW-(\d)\d{3}-(\w+)$/))) {
    const SE = {1: "Rien : il est presque pur", 2: "Du cuivre", 4: "Du silicium", 5: "Du magnésium", 6: "Du magnésium et du silicium", 7: "Du zinc"}, l = "noms-autres";
    Z.push({q: n, sur: `Série ${m[1]}000 : qu'a-t-on surtout ajouté à l'alu ?`, o: opts(SE[m[1]], melange(Object.values(SE))), w: w(T[2]), l});
    Z.push({q: n, sur: `Que veut dire ${m[2]} ?`, o: opts(Maj(ETA[m[2]]), melange(["O", "H111", "H14", "T4", "T6"].map(x => Maj(ETA[x])))), w: w(T[4]), l});
    Z.push({q: n, sur: "Que veut dire AW ?", o: opts("Alu laminé ou filé", ["Alu moulé", "Acier au tungstène", "Alu soudé"]), w: w(T[1]), l});
  } else if ((m = n.match(/^Cu(Zn|Sn)(\d+)/))) {
    const Zn = m[1] === "Zn", l = "noms-autres", x = ELN[m[1]];
    Z.push({q: n, sur: "Qu'est-ce que c'est ?", o: opts(Zn ? "Un laiton" : "Un bronze", [Zn ? "Un bronze" : "Un laiton", "Du cuivre pur", "Un acier au cuivre"]), w: `Cuivre et ${x}. ${ROLEC[m[1]]}`, l});
    Z.push({q: n, sur: `Que désigne ${m[1]} ?`, o: opts(Maj(le(x)), Zn ? ["L'étain", "Le zirconium", "Le nickel"] : ["Le zinc", "Le silicium", "L'antimoine"]), w: w(T[1]), l});
    Z.push({q: n, sur: `Combien ${de(x)} ?`, o: opts(`${m[2]} %`, [`${pc(m[2] / 4)} %`, `${pc(m[2] / 100)} %`, `${100 - m[2]} %`]), w: "Dans un alliage de cuivre, chaque pourcentage suit son symbole, sans rien diviser.", l});
  } else if (n === "TA6V") {
    Z.push({q: n, sur: "Quel est le métal principal ?", o: opts("Le titane", ["Le tantale", "Le tungstène", "L'aluminium"]), w: w(T[0]), l: "noms-autres"});
    Z.push({q: n, sur: "Combien d'aluminium ?", o: opts("6 %", ["1,5 %", "0,06 %", "60 %"]), w: w(T[2]), l: "noms-autres"});
    Z.push({q: n, sur: "Que veut dire V ?", o: opts("Du vanadium", ["Un état vieilli", "Une vis", "De l'argent"]), w: w(T[3]), l: "noms-autres"});
  } else if (n === "AZ91") {
    Z.push({q: n, sur: "Que veut dire 9 ?", o: opts("9 % d'aluminium", ["9 % de zinc", "90 MPa de résistance", "0,09 % de carbone"]), w: w(T[2]), l: "noms-autres"});
    Z.push({q: n, sur: "Quel est le métal principal ?", o: opts("Le magnésium", ["L'aluminium", "Le zinc", "Le nickel"]), w: w(T[0]), l: "noms-autres"});
  } else if (n === "AlSi10Mg") {
    Z.push({q: n, sur: "Combien de silicium ?", o: opts("10 %", ["2,5 %", "1 %", "0,1 %"]), w: w(T[2]), l: "noms-autres"});
    Z.push({q: n, sur: "Que veut dire Mg ?", o: opts("Un peu de magnésium", ["Un peu de manganèse", "Un peu de mercure", "Un peu de molybdène"]), w: w(T[3]), l: "noms-autres"});
    Z.push({q: n, sur: "À quoi sert cet alu ?", o: opts("À être moulé ou imprimé", ["À être plié en tôle", "À conduire le courant", "À faire des ressorts"]), w: "Le silicium le rend très fluide une fois fondu.", l: "noms-autres"});
  } else if (/^PA66-GF30$/.test(n)) {
    Z.push({q: n, sur: "Quelle est la matière ?", o: opts("Du nylon", ["Du polyéthylène", "De l'aluminium", "Du polycarbonate"]), w: w(T[0]), l: "noms-autres"});
    Z.push({q: n, sur: "Que veut dire GF ?", o: opts("Fibres de verre", ["Fibres de carbone", "Fonte grise", "Graphite fin"]), w: w(T[1]), l: "noms-autres"});
    Z.push({q: n, sur: "Que veut dire 30 ?", o: opts("30 % de fibres", ["30 MPa de résistance", "30 °C au maximum", "30 % d'allongement"]), w: w(T[2]), l: "noms-autres"});
  } else if ((m = n.match(/^(\d+)\.(\d)$/))) {
    const M = v => milliers(v) + " MPa", a = +m[1], b = +m[2], l = "noms-fin";
    Z.push({q: n, sur: "Une vis porte ce marquage. À combien casse-t-elle ?", o: opts(M(a * 100), [M(a * b * 10), M(a * 10), M(a * 1000)]), w: w(T[0]), l});
    Z.push({q: n, sur: "Une vis porte ce marquage. À partir de quand reste-t-elle déformée ?", o: opts(M(a * b * 10), [M(a * 100), M(a * b), M(a * 10 + b)]), w: w(T[1]), l});
  } else if ((m = n.match(/^A4-(\d+)$/))) {
    Z.push({q: n, sur: "En quoi est cette vis ?", o: opts("En inox 316, pour la mer", ["En inox 304, courant", "En acier zingué", "En alu de la série 4000"]), w: w(T[0]), l: "noms-fin"});
    Z.push({q: n, sur: "Quelle est sa résistance ?", o: opts("800 MPa", ["80 MPa", "8 000 MPa", "480 MPa"]), w: w(T[1]), l: "noms-fin"});
  } else if (/^HS/.test(n)) {
    const E3 = ["Le tungstène", "Le molybdène", "Le vanadium"], i = Math.floor(Math.random() * 3);
    Z.push({q: n, sur: `Que mesure le ${RANG[i]} nombre ?`, o: opts(E3[i], [...melange(E3), "Le carbone"]), w: `L'ordre est toujours le même : tungstène, molybdène, vanadium, puis cobalt. ${ROLE[["W", "Mo", "V"][i]]}`, l: "noms-x"});
    Z.push({q: n, sur: "À quoi sert cet acier ?", o: opts("À couper : forets, tarauds", ["À souder des châssis", "À faire des éviers", "À faire des ressorts"]), w: M.fin, l: "noms-x"});
  }
  if (/\+/.test(n)) { const q = /QT$/.test(n); Z.push({q: n, sur: `Que veut dire ${n.slice(n.indexOf("+"))} ?`, o: opts(q ? "Livré trempé et revenu" : "Normalisé, à grains fins", q ? ["Livré tendre, recuit", "Étiré à froid", "Contrôlé deux fois"] : ["Contient du nickel", "Nitruré en surface", "Sans élément ajouté"]), w: w(T[T.length - 1]), l: "noms-fin"}); }
  const c = un(Z.filter(z => z.o.length === 4)); if (c) c.n = n; return c;
}
const ENV2 = [   // à l'envers : [description, bon nom, faux noms, explication]
  ["0,25 % de carbone, 1 % de chrome, un peu de molybdène", "25CrMo4", ["25CrMo1", "2,5CrMo4", "X25CrMo1"], "Carbone × 100 = 25. Chrome × 4 = 4."],
  ["0,34 % de carbone, 1,5 % de chrome, du nickel et du molybdène", "34CrNiMo6", ["34CrNiMo1", "3CrNiMo15", "X34CrNiMo6"], "Carbone × 100 = 34. Chrome : 1,5 × 4 = 6."],
  ["0,05 % de carbone, 18 % de chrome, 10 % de nickel", "X5CrNi18-10", ["5CrNi18-10", "X50CrNi18-10", "X5CrNi10-18"], "Beaucoup de chrome : on commence par X, et les pourcentages s'écrivent tels quels."],
  ["0,16 % de carbone, 1,25 % de manganèse, un peu de chrome", "16MnCr5", ["16MnCr1", "16CrMn5", "1,6MnCr5"], "Le manganèse, le plus présent, vient en premier : 1,25 × 4 = 5."],
  ["Acier non allié à 0,60 % de carbone", "C60", ["S60", "C6", "60C"], "C, puis le carbone × 100."],
  ["Acier de construction, 355 MPa, choc garanti à −20 °C", "S355J2", ["S355JR", "C355J2", "E355J0"], "S pour structure, 355 MPa, J2 pour −20 °C."],
  ["Acier de construction, 235 MPa, choc garanti à +20 °C", "S235JR", ["S235J2", "C235JR", "E24J0"], "R veut dire température ambiante."],
  ["Fonte à graphite en sphères, 500 MPa, 7 % d'allongement", "EN-GJS-500-7", ["EN-GJL-500-7", "EN-GJS-7-500", "EN AW-5007"], "S pour sphères, puis la résistance, puis l'allongement."],
  ["Fonte grise, à lamelles, 200 MPa", "EN-GJL-200", ["EN-GJS-200", "EN-GJL-20", "GL-200-L"], "L pour lamelles, puis la résistance en MPa."],
  ["Cuivre et 37 % de zinc", "CuZn37", ["CuSn37", "CuZn63", "ZnCu37"], "Cu d'abord, puis Zn et son pourcentage. C'est un laiton."],
  ["Cuivre et 12 % d'étain", "CuSn12", ["CuZn12", "CuEt12", "CuPb12"], "Sn est l'étain. C'est un bronze."],
  ["Nylon 6.6 avec 30 % de fibres de verre", "PA66-GF30", ["PA66-CF30", "PA30-GF66", "PE66-GF30"], "PA pour polyamide, GF pour fibres de verre."],
  ["Vis en acier : Rm = 1 000 MPa, Re = 900 MPa", "10.9", ["9.10", "100.9", "10.90"], "1 000 ÷ 100 = 10, et 900 ÷ 1 000 = 0,9."],
  ["Acier rapide : 6 % de tungstène, 5 % de molybdène, 2 % de vanadium", "HS6-5-2", ["HS5-6-2", "X6WMoV5-2", "HS2-5-6"], "L'ordre est fixe : tungstène, molybdène, vanadium."],
  ["1 % de carbone, 1,5 % de chrome", "100Cr6", ["1Cr6", "100Cr15", "X100Cr6"], "Carbone × 100 = 100. Chrome : 1,5 × 4 = 6."],
  ["Alu de la famille magnésium et silicium, à l'état le plus résistant", "EN AW-6082-T6", ["EN AW-6082-O", "EN AW-2017-T6", "EN AC-6082-T6"], "Série 6000, T6."]
];
let jeuL = null;
function lance2() {
  const old = $("#li-j"), box = old.cloneNode(false); old.replaceWith(box); const lv = E.lv;
  $$("#li-n button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.n === lv));
  jeuL = jeu(box, {
    plus: lv < 4 ? `<button type="button" class="btn" data-niv="${lv + 1}">Niveau suivant</button>` : "",
    accueil: `<p class="big">${["", "S235, C45 : lettre et nombre", "42CrMo4, X5CrNi18-10 : la recette", "Aciers, fontes, alu, cuivre, titane, vis", "Retrouve le nom à partir de la recette"][lv]}</p>` + (P.s["li" + lv] != null ? `<p>Ton meilleur score : ${P.s["li" + lv]} sur 10.</p>` : `<p>Dix questions.</p>`),
    tire: () => {
      if (lv === 4) return melange(ENV2).slice(0, 10).map(([d, ok, f, w]) => ({sur: "Comment s'appelle-t-il ?", q: d, o: melange([[ok, true], ...f.map(x => [x, false])]), w, n: ok, l: "noms"}));
      const L = [], vus = new Set(); let g = 0;
      while (L.length < 10 && g++ < 300) { const n = un(NIV[lv]), z = questNom(n); if (!z || vus.has(n + z.sur)) continue; if (L.filter(y => y.n === n).length > 1 || (L.length && L[L.length - 1].n === n)) continue; vus.add(n + z.sur); L.push(z); }
      return L;
    },
    fin: (s, n, F) => { meilleur("li" + lv, s); return `<p class="note20">${s}<small> / ${n}</small></p><p>${appre(s, n)}</p>${fautes(F)}`; }
  });
}
$("#li-n").addEventListener("click", ev => { const b = ev.target.closest("button"); if (b) { E.lv = +b.dataset.n; lance2(); } });
lance2();

/* ---------- quiz par module, examen ---------- */
const qDe = (id, i) => ({q: QB[id][i][0], o: mel4(QB[id][i]), w: QB[id][i][2], l: id, id: id + i, k: LX[id].k});
function lance3(k) {
  const old = $("#qz-j"), box = old.cloneNode(false); old.replaceWith(box); E.qz = k;
  $("#qz-m").value = k;
  const T = PROG[k].l.flatMap(x => QB[x.i].map((_, i) => [x.i, i]));
  jeu(box, {
    plus: PROG[k + 1] ? `<button type="button" class="btn" data-mod="${k + 1}">Partie suivante</button>` : "",
    accueil: `<p class="big">Partie ${k + 1} : ${esc(PROG[k].t)}</p><p>${Math.min(10, T.length)} questions${T.length > 10 ? ` tirées parmi ${T.length}` : ""}.</p>`,
    tire: () => melange(T).slice(0, 10).map(([a, b]) => qDe(a, b)), vu: (q, ok) => { P.q[q.id] = ok ? 1 : 0; note(); },
    fin: (s, n, F) => { meilleur("qz" + k, Math.round(s / n * 10)); return `<p class="note20">${s}<small> / ${n}</small></p><p>${appre(s, n)}</p>${fautes(F)}`; }
  });
}
$("#qz-m").innerHTML = PROG.map((m, k) => `<option value="${k}">Partie ${k + 1} : ${esc(m.t)}</option>`).join("");
$("#qz-m").addEventListener("change", () => lance3(+$("#qz-m").value));
document.addEventListener("click", ev => { const m = ev.target.closest("[data-mod]"), v = ev.target.closest("[data-niv]"); if (m) lance3(+m.dataset.mod); if (v) { E.lv = +v.dataset.niv; lance2(); } });
lance3(0);
jeu($("#xm-j"), {
  muet: true, go: "Commencer l'examen", encore: "Refaire un examen",
  accueil: `<p class="big">20 questions, environ 15 minutes</p><p>${P.n ? `Dernière note : ${P.n.d} sur 20. Meilleure : ${P.n.b} sur 20.` : "Vise 14 sur 20. Tu peux recommencer autant que tu veux : les questions changent."}</p>`,
  tire: () => {
    const nb = [2, 4, 2, 2, 3, 1, 3, 1, 2];   // questions par module : 20 en tout
    return melange(PROG.flatMap((m, k) => melange(m.l.flatMap(x => QB[x.i].map((_, i) => [x.i, i]))).slice(0, nb[k]).map(([a, b]) => qDe(a, b))));
  },
  fin: (s, n, F, R) => {
    P.n = {d: s, b: Math.max(s, P.n ? P.n.b : 0), f: (P.n ? P.n.f : 0) + 1}; note(); activites();
    const M = {}; F.forEach(([q]) => { M[q.k] = (M[q.k] || 0) + 1; });
    const rev = Object.entries(M).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<li><b>${+k + 1}. ${esc(PROG[k].t)}</b> : ${v} erreur${v > 1 ? "s" : ""}</li>`).join("");
    return `<p class="note20">${s}<small> / ${n}</small></p><p>${s >= 14 ? "C'est solide. Entraîne-toi maintenant à expliquer tes réponses à voix haute." : s >= 10 ? "La moyenne est là. Revois les parties ci-dessous, puis recommence." : "Pas encore. Reprends les leçons signalées, une par jour, puis reviens."}</p>${rev ? `<h3>Parties à revoir</h3><ul>${rev}</ul>` : ""}${fautes(F)}`;
  }
});

/* ---------- vue d'ensemble de l'entraînement ---------- */
function activites() {
  const nx = EXOS.ex.length, fx = EXOS.ex.filter(x => x.qs.every(q => P.x[q.id])).length, lb = [1, 2, 3, 4].map(k => P.s["li" + k]).filter(v => v != null), qz = PROG.map((_, k) => P.s["qz" + k]).filter(v => v != null);
  put($("#acts"), [
    ["symboles", "Le jeu des symboles", "Cr, Mo, Ni, Sn… associer chaque symbole à son nom.", P.s.sy != null ? `Meilleur score : ${P.s.sy} sur 10` : "Pas encore joué"],
    ["lire", "Lire des noms", "Quatre niveaux, de S235 à la recette à l'envers.", lb.length ? `${lb.length} niveau${lb.length > 1 ? "x" : ""} sur 4 essayé${lb.length > 1 ? "s" : ""}, meilleur : ${Math.max(...lb)} sur 10` : "Pas encore joué"],
    ["exercices", "Exercices corrigés", "Masse, essais, RDM, soudage : des calculs avec indice et corrigé.", `${fx} sur ${nx} réussis`],
    ["quiz", "Quiz par partie", "Les questions des leçons, dans le désordre.", qz.length ? `${qz.length} partie${qz.length > 1 ? "s" : ""} sur 9 essayée${qz.length > 1 ? "s" : ""}` : "Pas encore joué"],
    ["examen", "Examen blanc", "20 questions sur tout le programme, avec une note.", P.n ? `Meilleure note : ${P.n.b} sur 20` : "Pas encore passé"]
  ].map(([h, t, d, s]) => `<a href="#${h}"><b>${t}</b>${d}<small>${s}</small></a>`).join(""));
}
put($("#jury"), JURY.map(([a, b]) => `<details><summary>${esc(a)}</summary><p>${esc(b)}</p></details>`).join(""));

/* ---------- lettres des formules : leur sens au toucher ---------- */
const LT = Object.fromEntries(LETTRES.map(x => [x[0], x]));
const cleL = el => {   // « R » suivi de l'indice « e » donne Re ; « Δ » devant L donne ΔL
  let k = el.textContent.trim(); const n = el.nextSibling, p = el.previousSibling;
  if (n && n.nodeName === "SUB") k += n.textContent.trim();
  if (p && p.nodeType === 3 && p.textContent.endsWith("Δ")) k = "Δ" + k;
  return k;
};
function lettres(root) {
  $$(".eq i, .stp i, .qx i, .hint2 i, td i", root).forEach(el => { if (el.classList.contains("sy") || !(el.dataset.s || LT[cleL(el)])) return; el.classList.add("sy"); el.tabIndex = 0; el.setAttribute("role", "button"); });
}
function dit(el) {
  if (popFor === el) { ferme(); return; }
  popFor = el; const k = cleL(el), x = LT[k];
  put(pop, el.dataset.s ? `<p><b>${esc(k)}.</b> ${esc(Maj(el.dataset.s))}.</p>` : `<p><b>${esc(k)}</b>${x[1] ? `, « ${esc(x[1])} »` : ""}. ${esc(Maj(x[2]))}. <b>${esc(x[3])}</b>.</p>`);
  pose(el);
}
document.addEventListener("click", ev => { const s = ev.target.closest(".sy"); if (s) { ev.stopPropagation(); dit(s); } }, true);
document.addEventListener("keydown", ev => { if ((ev.key === "Enter" || ev.key === " ") && ev.target.classList && ev.target.classList.contains("sy")) { ev.preventDefault(); dit(ev.target); } });
lettres(document);
put($("#lex"), LETTRES.filter(x => x[4]).map(([k, l, d, u]) => { const m = k.match(/^([A-Zσλρl])(\w+)$/), b = k[0] === "Δ" ? `Δ<i>${k.slice(1)}</i>` : m ? `<i>${m[1]}</i><sub>${m[2]}</sub>` : `<i>${k}</i>`; return `<div><span class="lt">${b}</span><span>${l ? `<b>${esc(l)}</b> : ` : ""}${esc(l ? d : Maj(d))} <small>${esc(u)}</small></span></div>`; }).join(""));

/* ---------- essai de traction à faire soi-même (acier S235) ---------- */
const ESX = [0, 25, 35, 75, 100], ESE = [0, 0.112, 2, 18, 30];   // position du curseur, allongement en %
const esE = t => { let i = ESX.findIndex(v => v >= t); if (i < 1) i = 1; return ESE[i - 1] + (ESE[i] - ESE[i - 1]) * (t - ESX[i - 1]) / (ESX[i] - ESX[i - 1]); };
const esS = t => t <= 25 ? 235 * t / 25 : t <= 35 ? 235 : t <= 75 ? 235 + 165 * (1 - ((75 - t) / 40) ** 2) : 400 - 105 * ((t - 75) / 25) ** 1.7;
const ESP = Array.from({length: 101}, (_, t) => [t, esS(t)]), esd = $("#es-d");
const chE = chart($("#es-c"), nar => ({
  id: "es", x: [0, 103], y: [0, 460], xt: nar ? [0, 25, 75, 100] : ESX, yt: [0, 100, 200, 300, 400], fx: v => dec(esE(v), v === 25 ? 1 : 0) + " %", xl: "Allongement", yl: "Contrainte (MPa)",
  bands: [[0, 25, nar ? "" : "élastique", "zone"], [25, 75, nar ? "" : "plastique", null], [75, 100, "", "zone"]], s: [{p: ESP, c: "grey", w: 2}, {p: ESP.slice(0, Math.max(2, +esd.value + 1)), c: "fe", w: 4, end: +esd.value === 100 ? [-1] : null}],
  an: (X, Y) => { const t = +esd.value; return `<text x="${X(26)}" y="${Y(235) + 20}">Re</text><text x="${X(75)}" y="${Y(400) - 10}" text-anchor="middle">Rm</text>` + (t < 100 ? `<circle class="pt" cx="${X(t)}" cy="${Y(esS(t))}" r="8" style="fill:var(--fe)"/>` : ""); }
}));
function essai() {
  const t = +esd.value, e = esE(t), s = esS(t), L = 50 * (1 + e / 100), px = 116 * (1 + e / 100), x0 = 170 - px / 2, x1 = 170 + px / 2;
  const w = 13 / Math.sqrt(1 + Math.min(e, 18) / 100), n = t > 75 ? w * (1 - 0.5 * (t - 75) / 25) : w, f = 14 + 40 * s / 400, y = 46, g = t === 100 ? 7 : 0;
  const bord = d => t > 75 ? `L${170 - 24} ${y + d * w}Q${170 - 9} ${y + d * w} ${170 - g} ${y + d * n}` : `L170 ${y + d * w}`;
  const moitie = m => `<g transform="${m < 0 ? "" : `translate(340 0) scale(-1 1)`}"><path class="mtl" d="M${x0 - 38} ${y - 25}H${x0 - 12}Q${x0} ${y - 25} ${x0} ${y - w}${bord(-1)}L${170 - g} ${y + n}${t > 75 ? `Q${170 - 9} ${y + w} ${170 - 24} ${y + w}` : ""}L${x0} ${y + w}Q${x0} ${y + 25} ${x0 - 12} ${y + 25}H${x0 - 38}Z" style="stroke-width:1.2"/></g>`;
  $("#es-b").innerHTML = moitie(-1) + moitie(1) + (t < 100 ? `<path class="mtl" style="stroke:none" d="M169 ${y - n + 0.8}h2v${2 * n - 1.6}h-2z"/>` : "") +
    `<path d="M${x0 + 4} ${y - 20}V${y + 20}M${x1 - 4} ${y - 20}V${y + 20}" stroke="var(--pr)" stroke-width="2" stroke-dasharray="3 3"/>` +
    (t && t < 100 ? [[x0 - 40, -1], [x1 + 40, 1]].map(([x, d]) => `<path d="M${x} ${y}h${d * f}" stroke="var(--car)" stroke-width="4"/><path d="M${x + d * (f + 9)} ${y}l${-d * 11} -7v14z" fill="var(--car)"/>`).join("") : "");
  put($("#es-o"), dec(e, e < 1 ? 2 : 1) + " %");
  const [h, x] = t === 0 ? ["Au repos", "Les deux repères bleus sont à 50 mm l'un de l'autre. Fais glisser le curseur pour tirer."] :
    t < 25 ? [`Zone élastique : ${nf(s)} MPa`, "Elle s'allonge à peine. Relâche maintenant : elle revient exactement à 50 mm. La pente de cette droite, c'est la rigidité E."] :
    t <= 35 ? ["Re, la limite d'élasticité : 235 MPa", "Le métal cède d'un coup : il s'allonge sans que l'effort monte. Relâche ici, et la barre reste plus longue."] :
    t < 75 ? [`Zone plastique : ${nf(s)} MPa`, "Il s'allonge pour de bon et durcit en même temps. Il faut tirer de plus en plus fort : c'est l'écrouissage."] :
    t === 75 ? ["Rm, le sommet : 400 MPa", "C'est la contrainte la plus haute que cet acier supporte. À partir d'ici, tout va se jouer en un seul endroit."] :
    t < 100 ? [`Striction : ${nf(s)} MPa`, "La barre s'amincit en un point, comme de la pâte qu'on étire. L'effort baisse, la rupture approche."] :
    ["Rupture : A = 30 %", "On recolle les deux morceaux et on mesure : 65 mm entre les repères au lieu de 50. (65 − 50) ÷ 50 = 0,30, soit 30 %."];
  put($("#es-t"), `<p><b>${h}.</b> ${x} <span class="note">${t && t < 100 ? `Repères : ${dec(L, 1)} mm.` : ""}</span></p>`);
  chE.draw();
}
esd.addEventListener("input", essai); essai();

/* ---------- charge puis décharge, allongements, traction et compression ---------- */
chart($("#cd"), nar => ({
  id: "cd", x: [0, 1.3], y: [0, 560], xt: nar ? [0, 0.5, 1] : [0, 0.25, 0.5, 0.75, 1, 1.25], yt: nar ? [0, 250, 500] : [0, 100, 200, 300, 400, 500], xl: "Allongement (%)", yl: "Contrainte (MPa)",
  s: [{p: COURBES.cd.load, c: "fe"}, {p: COURBES.cd.unload, c: "nf", dash: "6 4"}, {p: COURBES.cd.cont, c: "fe", dash: "2 5", w: 2}],
  an: (X, Y) => {
    const c = COURBES.cd, pt = (q, t, dx, dy, a) => `<circle class="pt" cx="${X(q[0])}" cy="${Y(q[1])}" r="6" style="fill:var(--fe)"/><text x="${X(q[0]) + dx}" y="${Y(q[1]) + dy}" text-anchor="${a}" style="font-weight:600">${t}</text>`;
    const br = (a, b, y, t) => `<path class="ld" d="M${X(a)} ${Y(y) - 5}v10M${X(a)} ${Y(y)}H${X(b)}M${X(b)} ${Y(y) - 5}v10"/><text x="${(X(a) + X(b)) / 2}" y="${Y(y) - 9}" text-anchor="middle">${t}</text>`;
    return pt([0, 0], "O", 10, -9, "start") + pt(c.load[1], "A", 8, 20, "start") + pt(c.unload[0], "B", -4, -12, "middle") + pt(c.unload[1], "C", -10, -9, "end") + br(0, c.unload[1][0], 110, nar ? "reste : 0,77 %" : "ce qui reste : 0,77 %") + br(c.unload[1][0], c.unload[0][0], 60, "") + `<text x="${X(c.unload[0][0]) + 7}" y="${Y(60) + 5}">0,23 %</text>`;
  }
}));
put($("#duct"), DUCT.map(([n, v, t, c]) => barre(n, v, 50, t, c)).join(""));
const TCS = [["S235", "Acier S235", "fe"], ["6061-T6", "Alu 6061-T6", "nf"], ["GJL-250", "Fonte grise", "grey"]];
leg("#tc-leg", TCS.map(t => [t[1], t[2]]));
chart($("#tc"), nar => ({
  id: "tc", ml: 60, x: [-2, 2], y: [-1000, 420], xt: [-2, -1, 0, 1, 2], yt: nar ? [-800, -400, 0, 400] : [-800, -600, -400, -200, 0, 200, 400], xl: "On écrase ← 0 → on tire (allongement, %)", yl: "Contrainte (MPa)",
  s: TCS.map(([k, , c]) => ({p: COURBES.tc[k], c, end: k === "GJL-250" ? [0, -1] : null})),
  an: (X, Y) => `<text x="${X(0.62)}" y="${Y(120)}">${nar ? "elle casse" : "la fonte casse : 260 MPa"}</text><text x="${X(-1.5) + 13}" y="${Y(-840) + 5}">840 MPa</text>`,
  tip: x => `<b>${dec(x, 1)} %</b><br>` + TCS.map(([k, n]) => { const v = interp(COURBES.tc[k], x); return `${n} : ${v == null ? "cassée" : n3(Math.round(v)) + " MPa"}`; }).join("<br>")
}));

/* ---------- dureté : passer d'une échelle à l'autre ---------- */
const hvd = $("#hv-d"), col = i => HVT.filter(r => r[i] != null).map(r => [r[0], r[i]]);
function durete() {
  const v = +hvd.value, hb = interp(col(1), v), rm = interp(col(2), v), hr = interp(col(3), v);
  put($("#hv-o"), `${v} HV`);
  put($("#hv-t"), `<div><span>Brinell</span><b>${hb ? Math.round(hb) + " HB" : "trop dur"}</b></div><div><span>Rockwell C</span><b>${hr ? Math.round(hr) + " HRC" : "trop tendre"}</b></div><div><span>Résistance Rm</span><b>${rm ? "≈ " + nf(Math.round(rm / 10) * 10) + " MPa" : "hors table"}</b></div>`);
  put($("#hv-r"), v < 160 ? "<b>Acier doux</b>, comme le S235. Il se plie et se perce sans effort." : v < 250 ? "<b>Acier mi-dur non traité</b>, comme un C45 recuit ou normalisé. Il s'usine bien." : v < 360 ? "<b>Acier trempé et revenu</b>, comme l'arbre en 42CrMo4+QT. Il s'usine encore, avec des plaquettes en carbure." : v < 460 ? "<b>Très résistant</b> : outils à main, vis 12.9. L'usinage devient difficile." : v < 600 ? "<b>Ressorts, lames, portées durcies par induction.</b> On finit à la meule." : v < 720 ? "<b>Surface trempée ou cémentée</b> : dents d'engrenage, axes de précision." : "<b>Roulements, limes, forets, couches nitrurées.</b> Seuls la meule et les outils spéciaux l'entament.");
}
hvd.addEventListener("input", durete); durete();

/* ---------- lecture d'un nombre tapé, affichage ---------- */
const lu = el => { const t = String(el.value).replace(/\s/g, "").replace(",", ".").replace("−", "-"); return t === "" ? NaN : Number(t); };
const v3 = v => n3(v);
const tl = (l, v) => `<div><span>${l}</span><b>${v}</b></div>`;
const parS = (root, sec) => $$("[data-s]", root).forEach(l => { if (l.tagName === "LABEL") l.hidden = !l.dataset.s.split(" ").includes(sec); });

/* ---------- masse d'une pièce ---------- */
const MSM = [["Acier", 7.85], ["Inox", 7.95], ["Fonte", 7.2], ["Alu", 2.7], ["Titane", 4.43], ["Laiton", 8.47], ["Bronze", 8.8], ["Cuivre", 8.93], ["POM", 1.41], ["Nylon", 1.14], ["PLA", 1.24], ["Bois résineux", 0.45]];
{
  const root = $("#ms"), g = k => $(`[data-k="${k}"]`, root); g("mat").innerHTML = MSM.map((m, i) => `<option value="${i}">${m[0]}, ${dec(m[1], 2)} kg/dm³</option>`).join("");
  const run = () => {
    const sec = g("sec").value, L = lu(g("L")) / 100, d = lu(g("d")) / 100, e = lu(g("e")) / 100, b = lu(g("b")) / 100, h = lu(g("h")) / 100, [n, r] = MSM[+g("mat").value]; parS(root, sec);
    const S = sec === "o" ? Math.PI * d * d / 4 : sec === "t" ? (e > 0 && 2 * e <= d ? Math.PI * (d * d - (d - 2 * e) ** 2) / 4 : NaN) : b * h, V = S * L;
    if (!(V > 0)) { put($("#ms-r"), `<p class="note">Tape des nombres positifs. L'épaisseur d'un tube reste plus petite que son rayon.</p>`); return; }
    const kg = v => v < 1 ? v3(v * 1000) + " g" : v3(v) + " kg";
    put($("#ms-r"), `<div class="tiles">${tl("Volume", v3(V) + " dm³")}${tl(`Masse en ${n.toLowerCase()}`, kg(V * r))}${n === "Acier" ? tl("Le même en alu", kg(V * 2.7)) : tl("Le même en acier", kg(V * 7.85))}</div><p class="note">${dec(r, 2)} × ${v3(V)} = ${v3(V * r)} kg.</p>`);
  };
  root.addEventListener("input", run); root.addEventListener("change", run); run();
}

/* ---------- diagramme fer-carbone ---------- */
const fc = {z: "a", c: 0.45, t: 850}, fcs = $("#fc-c svg"), fcx = $("#fc-x"), fcy = $("#fc-y"); let fcG = null;
const a3 = c => c <= 0.77 ? interp(FCD.a3, c) : interp(FCD.acm, Math.min(c, 2.11));
const liq = c => interp(FCD.liq, Math.min(c, 6.7)), sol = c => c <= 2.11 ? interp(FCD.sol, c) : 1148;
function etatFC(c, T) {
  if (T >= liq(c)) return ["Liquide", "Tout est fondu. C'est l'état qu'on verse dans un moule."];
  if (T > sol(c)) return ["Moitié liquide, moitié solide", "Des grains solides nagent dans le liquide : le métal est pâteux."];
  if (c < 0.17 && T > 1394 + 594 * c) return ["Fer juste avant de fondre", "Un état de passage, que tu ne croiseras pas en atelier."];
  if (c <= 2.11 && T >= a3(c)) return ["Austénite", "Tout le carbone est dissous dans le fer. C'est là qu'on forge, qu'on lamine, et d'où l'on part pour tremper."];
  if (T >= 727) return c < 0.77 ? ["Ferrite et austénite", "La transformation est en cours : une partie seulement du métal a changé."] : ["Austénite et cémentite", "Il y a trop de carbone pour que le fer l'absorbe : le reste forme des grains très durs."];
  if (c < 0.02) return ["Ferrite", "Du fer presque pur, tendre et magnétique."];
  if (c < 0.76) return ["Ferrite et perlite", `À froid, après un refroidissement lent : environ ${Math.round((c - 0.02) / 0.75 * 100)} % de perlite, le reste en ferrite.`];
  if (c <= 0.8) return ["Perlite", "Que du mille-feuille : l'acier non traité le plus résistant de la carte."];
  if (c <= 2.11) return ["Perlite et cémentite", "Très dur, déjà cassant : aciers à roulements et à outils."];
  return ["Fonte", "Trop de carbone pour le fer. Avec du silicium, le surplus devient du graphite : en lamelles ou en sphères."];
}
const memeFC = c => c < 0.03 ? "Fer pur" : c < 0.2 ? "comme un S235" : c < 0.3 ? "comme un C22 ou un 25CrMo4" : c < 0.4 ? "comme un C35" : c < 0.5 ? "comme un C45 ou un 42CrMo4" : c < 0.7 ? "comme un C60" : c < 0.9 ? "comme une corde à piano" : c < 1.2 ? "comme un 100Cr6" : c <= 2.11 ? "un acier à outils" : c < 2.5 ? "entre l'acier et la fonte" : c <= 4.3 ? "comme une fonte" : "trop de carbone, sans usage courant";
function carteFC() {
  const W = fcs.clientWidth, H = fcs.clientHeight; if (!W || !H) return;
  const nar = W < 520, a = fc.z === "a", x1 = a ? 2.11 : 6.67, m = {l: 62, r: 12, t: 10, b: 46}, X = c => m.l + c / x1 * (W - m.l - m.r), Y = t => H - m.b - (t - 400) / 1200 * (H - m.t - m.b);
  const po = (L, f, o) => `<polygon points="${L.map(p => X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1)).join(" ")}" style="fill:${f};fill-opacity:${o}"/>`, li = L => `<polyline points="${L.map(p => X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1)).join(" ")}" fill="none" stroke="currentColor" stroke-width="2"/>`;
  const tx = (c, t, s, an = "middle", w = 600) => `<text x="${X(c)}" y="${Y(t)}" text-anchor="${an}" style="font-weight:${w}">${s}</text>`;
  let g = `<defs><clipPath id="fck"><rect x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}"/></clipPath></defs><g clip-path="url(#fck)">`;
  g += po([[0, 1600], [0, 1538], ...FCD.liq.slice(1), [6.7, 1600]], "var(--car)", 0.3) + po([...FCD.liq, [6.7, 1148], [2.11, 1148], ...FCD.sol.slice(0, 2).reverse()], "var(--nf)", 0.3);
  g += po([...FCD.a3, ...FCD.acm.slice(1), [0.17, 1495], [0, 1394]], "var(--nf)", 0.62) + po([[0, 1538], [0.17, 1495], [0, 1394]], "var(--fe)", 0.3);
  g += po([...FCD.a3, [0, 727]], "var(--fe)", 0.38) + po([[0.77, 727], ...FCD.acm.slice(1), [6.7, 1148], [6.7, 727]], "var(--ce)", 0.3);
  g += po([[0, 727], [0.77, 727], [0.77, 400], [0, 400]], "var(--fe)", 0.18) + po([[0.77, 727], [2.11, 727], [2.11, 400], [0.77, 400]], "var(--grey)", 0.3) + po([[2.11, 727], [6.7, 727], [6.7, 400], [2.11, 400]], "var(--grey)", 0.5);
  g += li(FCD.liq) + li(FCD.sol) + li(FCD.a3) + li(FCD.acm) + li([[0, 1394], [0.17, 1495]]) + li([[0, 727], [6.7, 727]]) + li([[2.11, 1148], [6.7, 1148]]) + `<path d="M${X(0.77)} ${Y(727)}V${Y(400)}${a ? "" : `M${X(2.11)} ${Y(1148)}V${Y(400)}`}" stroke="currentColor" stroke-dasharray="4 4" fill="none"/></g>`;
  (nar ? [400, 727, 1148, 1600] : [400, 600, 727, 912, 1148, 1400, 1600]).forEach(t => { g += `<text class="tk" x="${m.l - 6}" y="${Y(t) + 5}" text-anchor="end">${nf(t)}</text>`; });
  (a ? [0, 0.5, 0.77, 1.5, 2.1] : [0, 0.77, 2.1, 4.3, 6.67]).forEach(c => { g += `<text class="tk" x="${X(c)}" y="${H - m.b + 18}" text-anchor="${c === 0 ? "start" : c > x1 * 0.95 ? "end" : "middle"}">${String(c).replace(".", ",")}</text>`; });
  g += `<text class="at" x="${(m.l + W - m.r) / 2}" y="${H - 6}" text-anchor="middle">Carbone (%)</text><text class="at" transform="translate(12 ${(m.t + H - m.b) / 2}) rotate(-90)" text-anchor="middle">Température (°C)</text>`;
  g += a ? tx(1.55, 1530, "liquide") + tx(1.02, 1100, "austénite") + tx(0.2, 757, nar ? "" : "ferrite + austénite", "start", 400) + tx(1.62, 785, nar ? "aust. + cémentite" : "austénite + cémentite", "middle", 400) + tx(0.385, 600, nar ? "ferrite" : "ferrite + perlite") + (nar ? tx(0.385, 535, "+ perlite") : "") + tx(1.44, 600, nar ? "perlite" : "perlite + cémentite") + (nar ? tx(1.44, 535, "+ cémentite") : "")
    : tx(4.6, 1440, "liquide") + tx(1.05, 1160, nar ? "aust." : "austénite") + tx(4.4, 930, "austénite + cémentite", "middle", 400) + tx(1.05, 560, "aciers") + tx(4.4, 560, "fontes");
  const px = X(Math.min(fc.c, x1)), py = Y(fc.t);
  g += `<path d="M${px} ${m.t}V${H - m.b}M${m.l} ${py}H${W - m.r}" class="hair"/><circle cx="${px}" cy="${py}" r="9" fill="var(--ink)" stroke="var(--bg)" stroke-width="3"/>`;
  fcs.innerHTML = g; fcG = {W, H, m, x1};
}
function diag() {
  fcx.max = fc.z === "a" ? 211 : 667; fc.c = Math.min(fc.c, fcx.max / 100); fcx.value = Math.round(fc.c * 100); fcy.value = fc.t;
  put($("#fc-xo"), dec(fc.c, 2) + " %"); put($("#fc-yo"), nf(fc.t) + " °C");
  const [n, d] = etatFC(fc.c, fc.t), c = fc.c, h = c >= 0.3 && c <= 2.11 ? (c < 0.77 ? a3(c) : 727) : null;
  put($("#fc-t"), `<p><b>${n}.</b> ${d}</p><p class="note">${dec(c, 2)} % de carbone, ${memeFC(c)}. ${h ? `Pour le tremper : vers ${nf(Math.round((h + 30) / 10) * 10)} à ${nf(Math.round((h + 50) / 10) * 10)} °C.` : c < 0.3 ? "Trop peu de carbone pour que la trempe serve." : ""}</p>`);
  carteFC();
}
$("#fc .seg").addEventListener("click", ev => { const b = ev.target.closest("button"); if (!b) return; presse(b.parentNode, b); fc.z = b.dataset.z; diag(); });
fcx.addEventListener("input", () => { fc.c = +fcx.value / 100; diag(); }); fcy.addEventListener("input", () => { fc.t = +fcy.value; diag(); });
const fcP = ev => { if (!fcG || (ev.type === "pointermove" && !ev.buttons)) return; const r = fcs.getBoundingClientRect(), {W, H, m, x1} = fcG; fc.c = Math.max(0, Math.min(x1, (ev.clientX - r.left - m.l) / (W - m.l - m.r) * x1)); fc.t = Math.round(Math.max(400, Math.min(1600, 400 + (H - m.b - (ev.clientY - r.top)) / (H - m.t - m.b) * 1200)) / 10) * 10; diag(); };
fcs.addEventListener("pointerdown", fcP); fcs.addEventListener("pointermove", fcP);
new ResizeObserver(carteFC).observe(fcs); diag();

/* ---------- ferrite et perlite au microscope : toujours en clair, comme une vraie photo ---------- */
const mic = $("#mi-c"), mid = $("#mi-d"); let miF = 0;
function micro() {
  const c = +mid.value / 100, p = (c - 0.02) / 0.75;
  put($("#mi-o"), dec(c, 2) + " %"); put($("#mi-t"), `${dec(c, 2)} % de carbone : ${Math.round(p * 100)} % de perlite`);
  cancelAnimationFrame(miF); miF = requestAnimationFrame(() => peintM(p));
}
function peintM(p) {
  const W0 = mic.clientWidth, H0 = mic.clientHeight; if (!W0) return;
  const k = Math.min(devicePixelRatio || 1, 2), W = mic.width = Math.round(W0 * k), H = mic.height = Math.round(H0 * k), ctx = mic.getContext("2d");
  const bg = [246, 248, 250], ink = [30, 34, 42], im = ctx.createImageData(W, H), px = im.data;
  const c = 34 * k, nx = Math.ceil(W / c) + 3, ny = Math.ceil(H / c) + 3, N = nx * ny, G = new Float32Array(N * 6);
  const rang = Array.from({length: N}, (_, i) => i).sort((a, b) => has(a % nx, a / nx | 0, 9) - has(b % nx, b / nx | 0, 9)), nb = Math.round(p * N);
  for (let i = 0; i < N; i++) { const x = i % nx, y = i / nx | 0, a = has(x, y, 3) * Math.PI, o = i * 6; G[o] = (x - 1 + 0.12 + 0.76 * has(x, y, 1)) * c; G[o + 1] = (y - 1 + 0.12 + 0.76 * has(x, y, 2)) * c; G[o + 2] = 0.03 + 0.1 * has(x, y, 4); G[o + 3] = Math.cos(a); G[o + 4] = Math.sin(a); }
  rang.slice(0, nb).forEach(i => { G[i * 6 + 5] = 1; });
  const pas = 4.6 * k, e = 1.1 * k;
  for (let y = 0, q0 = 0; y < H; y++) for (let x = 0; x < W; x++, q0 += 4) {
    const ci = Math.floor(x / c) + 1, cj = Math.floor(y / c) + 1; let d1 = 1e9, d2 = 1e9, b = 0, b2 = 0;
    for (let j = Math.max(0, cj - 1); j <= cj + 1 && j < ny; j++) for (let i = Math.max(0, ci - 1); i <= ci + 1 && i < nx; i++) { const o = (j * nx + i) * 6, ux = x - G[o], uy = y - G[o + 1], r = ux * ux + uy * uy; if (r < d1) { d2 = d1; b2 = b; d1 = r; b = o; } else if (r < d2) { d2 = r; b2 = o; } }
    const sx = G[b2] - G[b], sy = G[b2 + 1] - G[b + 1], bord = (d2 - d1) / (2 * Math.sqrt(sx * sx + sy * sy) + 1e-6); let t = G[b + 2];
    if (G[b + 5]) { const u = (((x * G[b + 3] + y * G[b + 4]) % pas) + pas) % pas; t = u < pas * 0.5 ? 0.78 : 0.22; }
    if (bord < e) t = Math.max(t, 0.75 * Math.min(1, (e - bord) / (0.7 * k)));
    for (let z = 0; z < 3; z++) px[q0 + z] = bg[z] + (ink[z] - bg[z]) * t; px[q0 + 3] = 255;
  }
  ctx.putImageData(im, 0, 0);
}
mid.addEventListener("input", micro); new ResizeObserver(() => { if (mic.clientWidth) micro(); }).observe(mic); micro();

/* ---------- tubes, flambage, valeurs, CO₂ ---------- */
put($("#tube-body"), COURBES.tube.map(t => `<tr><td>${dec(t.k, 1)}</td><td class="n">× ${dec(t.D, 2)}</td><td class="n">${Math.round(t.m * 100)} %</td></tr>`).join(""));
const g1 = v => v >= 20 ? nf(v) : v >= 1 ? (Number.isInteger(v) ? String(v) : dec(v, 1)) : v >= 0.1 ? dec(v, 2) : n3(v * 1000) + " MPa";
put($("#el-body"), COURBES.el.map(([n, e, nu, G]) => `<tr><td>${esc(n)}</td><td class="n">${g1(e)}</td><td class="n">${nu === 0 ? "≈ 0" : nu > 0.49 ? "≈ 0,5" : String(nu).replace(".", ",")}</td><td class="n">${g1(G)}</td></tr>`).join(""));
put($("#rep-b"), REP.map(i => { const e = FIX[i]; return `<tr><td><button type="button" class="lk" data-fi="${i}">${esc(nomC(e))}</button></td><td class="n">${dec(e.ph[0] / 1000, 2)}</td><td class="n">${nf(Math.round(e.ph[1] * 10) * 100)}</td><td class="n">${resi(e) == null ? "—" : nf(resi(e))}</td><td class="n">${court(e.ph[3])}</td><td class="n">${nf(e.T)}</td></tr>`; }).join(""));
put($("#co-b"), CO2.map(([n, v, f]) => barre(n, v, 7.803, dec(v, v < 0.1 ? 2 : 1) + " kg", f, n === "Alu recyclé" || n === "Alu neuf")).join(""));
const BKS = [["S235", "Acier S235", "fe"], ["S355", "Acier S355", "navy"], ["6082", "Alu 6082-T6", "nf"]];
leg("#bk-leg", BKS.map(b => [b[1], b[2]]));
chart($("#bk"), nar => ({
  id: "bk", x: [0, 200], y: [0, 400], xt: nar ? [0, 20, 100, 200] : [0, 20, 50, 100, 150, 200], yt: [0, 100, 200, 300, 400], xl: "Élancement λ", yl: "Contrainte qui fait flamber (MPa)", bands: [[0, 20, "", "zone"], [20, 100, "moyenne", null], [100, 200, "longue", "zone"]],
  s: [...BKS.map(([k, , c]) => ({p: COURBES.bk[k].pts, c})), {p: COURBES.bk.euler, c: "ink", dash: "6 4", w: 1.8}],
  tip: x => `<b>λ = ${nf(x)}</b><br>` + BKS.map(([k, n]) => `${n} : ${nf(interp(COURBES.bk[k].pts, x))} MPa`).join("<br>")
}));

/* ---------- calculateurs de poutre, de barre comprimée et d'arbre ---------- */
function calc(id, fn, def) {
  const root = $("#" + id), g = k => $(`[data-k="${k}"]`, root); g("mat").innerHTML = CM.map((m, i) => `<option value="${i}">${esc(m[0])}</option>`).join(""); g("mat").value = def;
  const vd = $(".verdict", root), rs = $(".tiles", root), run = () => { if (g("sec")) parS(root, g("sec").value); fn(g, root, (ok, h, T) => { vd.className = "verdict" + (ok ? "" : " ko"); put(vd, h); put(rs, (T || []).map(([a, b]) => tl(a, b)).join("")); rs.hidden = !T; }); };
  root.addEventListener("input", run); root.addEventListener("change", run); run();
}
const section = g => {   // aire, moment quadratique, distance au bord, coefficient de l'effort tranchant
  const s = g("sec").value;
  if (s === "r") { const b = lu(g("b")), h = lu(g("h")); return [b * h, b * h ** 3 / 12, h / 2, 1.5, h * b ** 3 / 12]; }
  if (s === "o") { const d = lu(g("d")), I = Math.PI * d ** 4 / 64; return [Math.PI * d * d / 4, I, d / 2, 4 / 3, I]; }
  const D = lu(g("D")), e = lu(g("e")), i = D - 2 * e; if (!(e > 0 && i >= 0)) return [NaN, NaN, NaN, 2, NaN];
  const I = Math.PI * (D ** 4 - i ** 4) / 64; return [Math.PI * (D * D - i * i) / 4, I, D / 2, 2, I];
};
let cbD = null;
const cbF = (k, u, id) => nar => {
  if (!cbD) return null; const p = cbD[k], ys = p.map(r => r[1]); let lo = Math.min(0, ...ys), hi = Math.max(0, ...ys); if (hi - lo < 1e-9) { lo = -1; hi = 1; } const pad = (hi - lo) * 0.18;
  return {id, x: [0, cbD.L], y: [lo < 0 ? lo - pad : 0, hi > 0 ? hi + pad : 0], xt: [0, cbD.L / 2, cbD.L], yt: [...new Set([lo, 0, hi])], ml: 66, s: [{p, c: "pr"}], tip: x => `à ${n3(x)} mm : <b>${n3(interp(p, x))} ${u}</b>`};
};
const cbC = [chart($("#cb-t"), cbF("T", "N", "cbt")), chart($("#cb-m"), cbF("M", "N·m", "cbm")), chart($("#cb-y"), cbF("Y", "mm", "cby"))];
calc("cb", (g, root, dis) => {
  const cas = g("cas").value, m = CM[+g("mat").value], F = lu(g("F")), L = lu(g("L")), s = lu(g("s")), [S, I, v, k] = section(g);
  put($("[data-q]", root), cas === "2" ? "Charge q (N par mm)" : "Effort F (N)");
  if (!(F >= 0 && L > 0 && s > 0 && I > 0 && S > 0)) { cbD = null; cbC.forEach(c => c.draw()); dis(0, "<b>Il manque une valeur.</b> Tape des nombres positifs. L'épaisseur d'un tube reste plus petite que son rayon."); return; }
  const Re = m[1], Em = m[2], Ra = Re / s, xs = Array.from({length: 61}, (_, i) => L * i / 60); let M, T, Y, Tm, Mm, f, R;
  if (cas === "1") { Tm = F / 2; Mm = F * L / 4; f = F * L ** 3 / (48 * Em * I); R = `${n3(F / 2)} N de chaque côté`; T = [[0, F / 2], [L / 2, F / 2], [L / 2, -F / 2], [L, -F / 2]]; M = x => Math.min(x, L - x) * F / 2; Y = x => { const u = Math.min(x, L - x); return -F * u * (3 * L * L - 4 * u * u) / (48 * Em * I); }; }
  else if (cas === "2") { Tm = F * L / 2; Mm = F * L * L / 8; f = 5 * F * L ** 4 / (384 * Em * I); R = `${n3(F * L / 2)} N de chaque côté`; T = xs.map(x => [x, F * (L / 2 - x)]); M = x => F * x * (L - x) / 2; Y = x => -F * x * (L ** 3 - 2 * L * x * x + x ** 3) / (24 * Em * I); }
  else { Tm = F; Mm = F * L; f = F * L ** 3 / (3 * Em * I); R = `${n3(F)} N et ${n3(F * L / 1000)} N·m`; T = [[0, F], [L, F]]; M = x => -F * (L - x); Y = x => -F * x * x * (3 * L - x) / (6 * Em * I); }
  const sg = Mm * v / I, ta = k * Tm / S;
  dis(sg <= Ra, sg <= Ra ? `<b>La poutre tient.</b> ${n3(sg)} MPa pour ${n3(Ra)} admissibles : elle travaille à ${Math.round(sg / Ra * 100)} %.${f > 0 ? ` Elle descend de ${n3(f)} mm, soit L ÷ ${nf(L / f)} : compare avec ton cahier des charges.` : ""}` : sg <= Re ? `<b>Trop juste.</b> ${n3(sg)} MPa dépassent les ${n3(Ra)} admissibles. Augmente surtout la hauteur, ou prends un acier plus résistant.` : `<b>Elle reste pliée.</b> ${n3(sg)} MPa dépassent Re = ${Re} MPa.`,
    [["Contrainte au bord", n3(sg) + " MPa"], ["Admissible, Re ÷ s", n3(Ra) + " MPa"], ["Flèche", n3(f) + " mm"], ["Moment maximal Mf", n3(Mm / 1000) + " N·m"], ["Moment quadratique I", n3(I) + " mm⁴"], ["Cisaillement maximal", n3(ta) + " MPa"], [cas === "3" ? "À l'encastrement" : "Appuis", R]]);
  cbD = {L, T, M: xs.map(x => [x, M(x) / 1000]), Y: xs.map(x => [x, Y(x)])}; cbC.forEach(c => c.draw());
}, 0);
calc("cfl", (g, root, dis) => {
  const m = CM[+g("mat").value], L = lu(g("L")), kf = +g("k").value, s = lu(g("s")), F = lu(g("F")), [S, I1, , , I2] = section(g), I = Math.min(I1, I2);
  $("[data-na]", root).hidden = !!m[5];
  if (!(L > 0 && s > 0 && S > 0 && I > 0)) { dis(0, "<b>Il manque une valeur.</b> Tape des nombres positifs. L'épaisseur d'un tube reste plus petite que son rayon."); return; }
  const Re = m[1], Em = m[2], Ra = Re / s, lf = kf * L, rho = Math.sqrt(I / S), la = lf / rho, lc = Math.PI * Math.sqrt(Em / Re), Fc = Math.PI ** 2 * Em * I / lf ** 2;
  const [n, Fa, h] = la < 20 ? ["courte", Ra * S, "elle s'écraserait avant de flamber"] : la <= 100 ? ["moyenne", Ra * S / (1 + (la / lc) ** 2), "formule de Rankine"] : ["longue", Fc / s, "formule d'Euler"];
  const T = [["Élancement λ", n3(la)], ["Effort admissible", n3(Fa) + " N"], ["Charge critique Fc", n3(Fc) + " N"], ["Longueur de flambage", n3(lf) + " mm"], ["Rayon de giration ρ", n3(rho) + " mm"], ["λc de la matière", n3(lc)]];
  if (!(F > 0)) { dis(1, `<b>Effort admissible : ${n3(Fa)} N.</b> Pièce ${n}, ${h}.`, T); return; }
  dis(F <= Fa, F <= Fa ? `<b>La barre tient.</b> ${n3(F)} N pour ${n3(Fa)} admissibles. Pièce ${n}, ${h}.` : `<b>Elle risque de flamber.</b> ${n3(F)} N dépassent les ${n3(Fa)} admissibles. Prends un tube plus gros, raccourcis-la, ou tiens mieux ses bouts.`, T);
}, 0);
calc("ca2", (g, root, dis) => {
  const m = CM[+g("mat").value], Mf = lu(g("Mf")) * 1000, Mt = lu(g("Mt")) * 1000, s = lu(g("s")), tr = g("cr").value === "t", th = String(g("th").value).trim() === "" ? 0 : lu(g("th"));
  if (!(Mf >= 0 && Mt >= 0 && Mf + Mt > 0 && s > 0 && th >= 0)) { dis(0, "<b>Il manque une valeur.</b> Donne au moins un moment, et un coefficient s positif."); return; }
  const Re = m[1], G = m[2] / (2 * (1 + m[3])), Ra = Re / s, Mi = Math.sqrt(Mf * Mf + (tr ? 1 : 0.75) * Mt * Mt), dR = Math.cbrt(32 * Mi / (Math.PI * Ra)), dK = th > 0 && Mt > 0 ? (32 * Mt / (Math.PI * G * th * Math.PI / 180e3)) ** 0.25 : 0, d = Math.max(dR, dK);
  const sg = 32 * Mf / (Math.PI * d ** 3), ta = 16 * Mt / (Math.PI * d ** 3), se = Math.sqrt(sg * sg + (tr ? 4 : 3) * ta * ta), td = Mt / (G * Math.PI * d ** 4 / 32) * 180e3 / Math.PI;
  const hors = m[4] && dR >= dK && dR > m[4];
  dis(!hors, (hors ? `<b>Change de ligne.</b> ${n3(dR)} mm dépasse la classe choisie, qui s'arrête à ${m[4]} mm. Prends la classe suivante, où Re est plus faible.` : dK > dR ? `<b>Diamètre minimal : ${n3(dK)} mm, à cause de la torsion.</b> La résistance seule demandait ${n3(dR)} mm.` : `<b>Diamètre minimal : ${n3(dR)} mm, à cause de la résistance.</b>${dK ? ` La torsion demandait ${n3(dK)} mm.` : ""}`) + (hors ? "" : " Prends le diamètre courant juste au-dessus."),
    [["Moment idéal Mi", n3(Mi / 1000) + " N·m"], ["Admissible, Re ÷ s", n3(Ra) + " MPa"], ["Pour la résistance", n3(dR) + " mm"], ["Pour la torsion", dK ? n3(dK) + " mm" : "non demandé"], ["Contrainte réunie", n3(se) + " MPa"], ["Torsion", n3(td) + " °/m"]]);
}, 3);

/* ---------- exercices ---------- */
const exl = $("#ex-list"), exn = $("#ex-nav"), XQ = Object.fromEntries(EXOS.ex.flatMap(x => x.qs.map(q => [q.id, q]))), XN = Object.fromEntries(EXOS.no);
let exN = EXOS.no[0][0];
const FACT = [[1000, "Tu es à un facteur 1 000 : vérifie les unités (N·m ou N·mm, kN ou N, GPa ou MPa)."], [100, "Tu es à un facteur 100 : pourcentage ou nombre à virgule ?"], [4, "Tu es à un facteur 4 : as-tu oublié le ÷ 4 de π·d² ÷ 4 ?"], [2, "Tu es à un facteur 2 : rayon ou diamètre ? combien de sections ?"]];
const frd = (v, d) => v.toLocaleString("fr-FR", {minimumFractionDigits: d, maximumFractionDigits: d});
exl.innerHTML = EXOS.no.map(([k], p) => `<div class="exg" data-n="${k}" hidden>` + EXOS.ex.filter(x => x.n === k).map((x, i) => html(`<article class="exo" id="ex-${x.id}"><p class="exh"><span>${esc(XN[k])}, exercice ${i + 1}</span><span>${["", "Facile", "Moyen", "Difficile"][x.lvl]}</span></p><h3>${x.t}</h3><p>${x.txt}</p>`) + (EXFIG[x.id] ? `<div class="exf">${EXFIG[x.id]}</div>` : "") +
  x.qs.map(q => q.type === "qcm" ? html(`<div class="qx" data-q="${q.id}"><p>${q.q}</p><div class="qo">${(q.ok === 0 && q.opts.length > 2 && !x.id.startsWith("bas1") ? melange(q.opts.map((o, j) => [o, j])) : q.opts.map((o, j) => [o, j])).map(([o, j]) => `<button type="button" data-o="${j}">${o}</button>`).join("")}</div><p class="fb" aria-live="polite"></p></div>`)
    : html(`<div class="qx" data-q="${q.id}"><label for="in-${q.id}">${q.q}</label><div class="ans"><input id="in-${q.id}" inputmode="decimal" autocomplete="off" enterkeyhint="done">${q.u ? `<span>${q.u}</span>` : ""}<button type="button" class="btn ck">Vérifier</button></div><p class="fb" aria-live="polite"></p></div>`)).join("") +
  html(`<details><summary>Un indice</summary><p class="hint2">${x.hint}</p></details><details><summary>Le corrigé, pas à pas</summary><ol class="stp">${x.sol.map(t => `<li>${t}</li>`).join("")}</ol></details>${LX[x.ref] ? `<p><a href="#${x.ref}">Revoir la leçon : ${esc(LX[x.ref].t)}</a></p>` : ""}</article>`)).join("") + (EXOS.no[p + 1] ? `<button type="button" class="nx" data-nn="${EXOS.no[p + 1][0]}"><span>Notion suivante : ${esc(EXOS.no[p + 1][1])}</span><span aria-hidden="true">→</span></button>` : "") + `</div>`).join("");
lettres(exl);
function exos() {
  const f = EXOS.ex.filter(x => x.qs.every(q => P.x[q.id])).length;
  put($("#ex-score"), `${f} exercice${f > 1 ? "s" : ""} réussi${f > 1 ? "s" : ""} sur ${EXOS.ex.length}`);
  exn.innerHTML = EXOS.no.map(([k, n]) => { const L = EXOS.ex.filter(x => x.n === k), r = L.filter(x => x.qs.every(q => P.x[q.id])).length; return `<option value="${k}">${esc(n)} (${r} sur ${L.length})</option>`; }).join(""); exn.value = exN;
  $$(".exg", exl).forEach(g => { g.hidden = g.dataset.n !== exN; });
}
const exNote = (box, ok, h) => { const fb = $(".fb", box); fb.className = "fb " + (ok ? "good" : "bad"); put(fb, h); lettres(fb); if (ok) { P.x[box.dataset.q] = 1; note(); exos(); activites(); } };
function exVerif(box) {
  const q = XQ[box.dataset.q], a = lu($("input", box)), ok = (x, v, t) => Math.abs(x - v) <= t * Math.abs(v) + 1e-9;
  if (!isFinite(a)) { exNote(box, 0, "<b>Tape un nombre.</b>"); return; }
  if (ok(a, q.v, q.tol)) { exNote(box, 1, `<b>Juste.</b> ${frd(q.v, q.d)}${q.u ? " " + q.u : ""}.`); return; }
  const f = ok(-a, q.v, q.tol) ? [0, "Bon chiffre : donne-le sans le signe moins."] : FACT.find(([k]) => a && (ok(a / q.v, k, 0.03) || ok(q.v / a, k, 0.03)));
  exNote(box, 0, `<b>Pas encore.</b> ${f ? f[1] : "Reprends le calcul, ou ouvre l'indice."}`);
}
exl.addEventListener("click", ev => {
  const o = ev.target.closest("[data-o]"), c = ev.target.closest(".ck");
  if (o) { const box = o.closest(".qx"), q = XQ[box.dataset.q], ok = +o.dataset.o === q.ok; $$("[data-o]", box).forEach(b => b.classList.remove("ok", "no")); o.classList.add(ok ? "ok" : "no"); exNote(box, ok, ok ? `<b>Juste.</b> ${q.why || ""}` : "<b>Non.</b> Essaie une autre réponse."); }
  if (c) exVerif(c.closest(".qx"));
});
exl.addEventListener("keydown", ev => { if (ev.key === "Enter" && ev.target.matches(".ans input")) { ev.preventDefault(); exVerif(ev.target.closest(".qx")); } });
exn.addEventListener("change", () => { exN = exn.value; exos(); });
exl.addEventListener("click", ev => { const b = ev.target.closest("[data-nn]"); if (b) { exN = b.dataset.nn; exos(); $("#c-exercices").scrollIntoView({block: "start"}); } });

/* ---------- démarrage : progression gardée sur cet appareil, champs remis après une mise à jour ---------- */
const CHAMPS = ["gr-d", "rv-d", "pl-m", "pl-e", "es-d", "hv-d", "mi-d", "glo-q", "q"];
function demarre(d) {
  try { const m = JSON.parse(localStorage.getItem("module-mat-as")); if (m && Array.isArray(m.e) && Array.isArray(m.d)) Object.assign(E.as, m); else E.as = JSON.parse(JSON.stringify(copie(0))); } catch (_) { E.as = JSON.parse(JSON.stringify(copie(0))); }
  if (d && d.E) {
    Object.assign(E, d.E); di.value = E.dec; nom(); element(); compare(); reconnait(); clef(); lance2();
    if (E.ce != null) acier(E.ce); else if (d.ce) { CEE.forEach((x, i) => { $("#ce-" + x).value = d.ce[i]; }); cev(); }
    if (d.P && !Object.keys(P.l).length) Object.assign(P, d.P);
    if (d.f) CHAMPS.forEach((id, i) => { if (d.f[i] != null) { $("#" + id).value = d.f[i]; if (id !== "q") $("#" + id).dispatchEvent(new Event(id === "pl-m" ? "change" : "input", {bubbles: true})); } });
  }
  programme(); activites(); exos(); assist(); route(true);
}
const chaud = window.claude && window.claude.hot;
if (chaud && chaud.snapshot) chaud.snapshot(() => ({E, P, ce: CEE.map(x => $("#ce-" + x).value), f: CHAMPS.map(id => $("#" + id).value)}));
if (chaud && chaud.ready) chaud.ready(demarre); else demarre(chaud && chaud.data);
}
