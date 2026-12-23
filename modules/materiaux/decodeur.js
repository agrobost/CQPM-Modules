/* Décodeur de noms de matériaux : decode("42CrMo4") rend un titre, des morceaux expliqués et une phrase de conclusion. */
// DECODER-START
const ELN = {C: "carbone", Cr: "chrome", Co: "cobalt", Mn: "manganèse", Ni: "nickel", Si: "silicium", W: "tungstène", Al: "aluminium", Be: "béryllium", Cu: "cuivre", Mo: "molybdène", Nb: "niobium", Pb: "plomb", Ta: "tantale", Ti: "titane", V: "vanadium", Zr: "zirconium", Ce: "cérium", N: "azote", P: "phosphore", S: "soufre", B: "bore", Sn: "étain", Zn: "zinc", Fe: "fer", Mg: "magnésium", Bi: "bismuth", Te: "tellure"};
const FAC = {Cr: 4, Co: 4, Mn: 4, Ni: 4, Si: 4, W: 4, Al: 10, Be: 10, Cu: 10, Mo: 10, Nb: 10, Pb: 10, Ta: 10, Ti: 10, V: 10, Zr: 10, Ce: 100, N: 100, P: 100, S: 100, B: 1000};
const SYM = Object.keys(ELN).filter(k => k !== "C");
const pc = v => String(Math.round(v * 1000) / 1000).replace(".", ",");
const milliers = v => Math.round(Number(v)).toLocaleString("fr-FR");
function els(str) {
  const u = str.toUpperCase(), out = [];
  for (let i = 0; i < u.length;) {
    const two = SYM.find(k => k.length === 2 && k.toUpperCase() === u.slice(i, i + 2));
    if (two) { out.push(two); i += 2; continue; }
    const one = SYM.find(k => k.length === 1 && k === u[i]);
    if (!one) return null;
    out.push(one); i += 1;
  }
  return out.length ? out : null;
}
const USE = {"S235JR": "Bâtis soudés, platines, tôlerie.", "S275JR": "Charpente, tôles épaisses.", "S355J2": "Châssis, structures chargées, levage.", "E335": "Axes et clavettes, sans soudure.", "C45": "Arbres et axes moyennement chargés.", "25CrMo4": "Tubes soudés résistants : cadres, arceaux, biellettes.", "42CrMo4": "Arbres de transmission, bielles, vis très résistantes.", "34CrNiMo6": "Grosses pièces très chargées.", "36NiCrMo16": "Pièces massives très résistantes, trempées à l'air.", "16MnCr5": "Engrenages, cames, axes de piston.", "18CrNiMo7-6": "Engrenages de réducteurs très chargés.", "31CrMoV9": "Pièces précises qui frottent.", "100Cr6": "Roulements, axes rectifiés.", "51CrV4": "Ressorts, barres de torsion.", "11SMnPb30": "Petites pièces tournées en série.", "X5CrNi18-10": "C'est l'inox 304 : cuisine, chimie, mobilier.", "X2CrNi18-9": "C'est l'inox 304L : pièces soudées.", "X2CrNiMo17-12-2": "C'est l'inox 316L : mer, piscine, pharmacie.", "X6Cr17": "C'est l'inox 430 : électroménager, décoration.", "X12Cr13": "C'est l'inox 410 : axes, vis, lames simples.", "X20Cr13": "C'est l'inox 420 : axes de pompe, instruments.", "X46Cr13": "Lames de couteaux.", "X153CrMoV12": "C'est l'acier D2 : poinçons, lames, matrices.", "X40CrMoV5-1": "C'est l'acier H13 : moules, outils de forge.", "X2CrNiMoN22-5-3": "C'est le duplex 2205 : mer, chimie.", "X5CrNiCuNb16-4": "C'est le 17-4PH : pièces inox très chargées.", "HS6-5-2": "C'est l'acier M2 : forets, tarauds, fraises.", "22MnB5": "Renforts de carrosserie emboutis à chaud.", "90MnCrV8": "Calibres, poinçons, outils qui bougent peu à la trempe.", "115CrV3": "Le « stub » des piges et des poinçons.", "16Mo3": "Tuyaux et chaudières jusqu'à 500 °C environ.", "13CrMo4-5": "Tuyaux et chaudières jusqu'à 550 °C environ."};
const LEG = {"XC48": "C45", "XC45": "C45", "XC38": "C35", "XC18": "C22", "25CD4": "25CrMo4", "35CD4": "34CrMo4", "42CD4": "42CrMo4", "35NCD6": "34CrNiMo6", "35NCD16": "36NiCrMo16", "30NCD16": "36NiCrMo16", "16MC5": "16MnCr5", "20MC5": "20MnCr5", "100C6": "100Cr6", "50CV4": "51CrV4", "90MV8": "90MnCrV8", "15CD405": "13CrMo4-5", "Z6CN1809": "X5CrNi18-10", "Z2CN1810": "X2CrNi18-9", "Z3CND171202": "X2CrNiMo17-12-2", "Z2CND1712": "X2CrNiMo17-12-2", "Z12C13": "X12Cr13", "Z20C13": "X20Cr13", "Z8C17": "X6Cr17", "Z160CDV12": "X153CrMoV12", "Z40CDV5": "X40CrMoV5-1", "E24": "S235JR", "E28": "S275JR", "E36": "S355J2", "A50": "E295", "A60": "E335", "A70": "E360", "FT25": "EN-GJL-250", "FGS40015": "EN-GJS-400-15", "AU4G": "EN AW-2017A", "AU4G1": "EN AW-2024", "AG3M": "EN AW-5754", "AG3": "EN AW-5754", "AG45MC": "EN AW-5083", "AG45": "EN AW-5083", "AZ5GU": "EN AW-7075", "AGS": "EN AW-6060", "ASGM07": "EN AW-6082", "AS7G03": "EN AC-42100", "S250PB": "11SMnPb30"};
const NOMUS = {"304": "X5CrNi18-10", "304L": "X2CrNi18-9", "316": "X5CrNiMo17-12-2", "316L": "X2CrNiMo17-12-2", "430": "X6Cr17", "410": "X12Cr13", "420": "X20Cr13", "2205": "X2CrNiMoN22-5-3", "174PH": "X5CrNiCuNb16-4", "D2": "X153CrMoV12", "H13": "X40CrMoV5-1", "M2": "HS6-5-2", "4140": "42CrMo4", "4340": "34CrNiMo6", "4130": "25CrMo4", "1045": "C45", "52100": "100Cr6", "12L14": "11SMnPb30"};
const NUM = {"0038": "S235JR", "0044": "S275JR", "0050": "E295", "0060": "E335", "0070": "E360", "0330": "DC01", "0503": "C45", "1191": "C45E", "0577": "S355J2", "0718": "11SMnPb30", "7131": "16MnCr5", "7218": "25CrMo4", "7225": "42CrMo4", "7035": "41Cr4", "7335": "13CrMo4-5", "5415": "16Mo3", "6582": "34CrNiMo6", "6587": "18CrNiMo7-6", "6773": "36NiCrMo16", "3505": "100Cr6", "8159": "51CrV4", "8519": "31CrMoV9", "4301": "X5CrNi18-10", "4305": "X8CrNiS18-9", "4306": "X2CrNi19-11", "4307": "X2CrNi18-9", "4310": "X10CrNi18-8", "4401": "X5CrNiMo17-12-2", "4404": "X2CrNiMo17-12-2", "4541": "X6CrNiTi18-10", "4571": "X6CrNiMoTi17-12-2", "4006": "X12Cr13", "4016": "X6Cr17", "4021": "X20Cr13", "4034": "X46Cr13", "4116": "X50CrMoV15", "4462": "X2CrNiMoN22-5-3", "4542": "X5CrNiCuNb16-4", "2210": "115CrV3", "2379": "X153CrMoV12", "2344": "X40CrMoV5-1", "2842": "90MnCrV8", "3343": "HS6-5-2"};
const STATE = {QT: "trempé et revenu", N: "normalisé : grains fins", A: "recuit tendre, facile à usiner", AR: "brut de laminage", M: "laminé à température contrôlée", C: "étiré à froid : lisse, précis, un peu durci", H: "aptitude à la trempe garantie", S: "traité pour se cisailler", U: "non traité", P: "durci par vieillissement au four", AT: "hypertrempé (inox prêt à l'emploi)"};
const AL = {"1050": "alu pur à 99,5 %", "2011": "le roi du tour automatique", "2017": "le dural, ex-AU4G", "2024": "aéronautique, ex-AU4G1", "2030": "facile à tourner", "3003": "un peu de manganèse", "3103": "un peu de manganèse", "5005": "tôles anodisées", "5052": "2,5 % de magnésium", "5083": "4,5 % de magnésium, la mer", "5086": "4 % de magnésium", "5754": "3 % de magnésium, le pliage", "6060": "profilés fins, ex-AGS", "6061": "le plus courant en Amérique", "6063": "profilés", "6082": "le plus courant en mécanique", "7075": "le plus solide, ex-AZ5GU", "7020": "soudable, contrairement au 7075"};
const ALC = {"42100": "AlSi7Mg0,3", "42000": "AlSi7Mg", "43000": "AlSi10Mg", "44100": "AlSi12", "46000": "AlSi9Cu3(Fe)", "21000": "AlCu4MgTi"};
const ALS = {1: ["alu presque pur", "à froid"], 2: ["cuivre", "par trempe et vieillissement"], 3: ["manganèse", "à froid"], 4: ["silicium", "à froid"], 5: ["magnésium", "à froid"], 6: ["magnésium et silicium", "par trempe et vieillissement"], 7: ["zinc", "par trempe et vieillissement"], 8: ["autres éléments (lithium, fer…)", "selon l'alliage"]};
const CUN = {"CW004A": "Cu-ETP", "CW008A": "Cu-OF", "CW024A": "Cu-DHP", "CW614N": "CuZn39Pb3", "CW617N": "CuZn40Pb2", "CW508L": "CuZn37", "CW453K": "CuSn8", "CC483K": "CuSn12-C", "CW307G": "CuAl10Ni5Fe4", "CC333G": "CuAl10Fe5Ni5-C", "CW101C": "CuBe2", "CW352H": "CuNi10Fe1Mn", "CW724R": "CuZn21Si3P"};
const CUG = {A: "cuivre", B: "cuivre", C: "cuivre avec peu d'ajouts", D: "cuivre avec peu d'ajouts", E: "alliage de cuivre", F: "alliage de cuivre", G: "cuivre et aluminium", H: "cuivre et nickel", J: "cuivre, nickel et zinc", K: "cuivre et étain : bronze", L: "cuivre et zinc : laiton", M: "cuivre et zinc : laiton", N: "laiton au plomb", P: "laiton au plomb", R: "laiton spécial", S: "laiton spécial"};
const POLY = {PLA: "acide polylactique, le filament le plus facile", PETG: "PET modifié au glycol, filament polyvalent", ASA: "cousin de l'ABS qui tient le soleil", TPU: "polyuréthane souple, imprimable", HIPS: "polystyrène choc, support soluble", PVA: "support soluble dans l'eau", PE: "polyéthylène", PEHD: "polyéthylène haute densité", HDPE: "polyéthylène haute densité", PEBD: "polyéthylène basse densité", LDPE: "polyéthylène basse densité", PEUHMW: "polyéthylène à très longues chaînes : glisse, s'use peu", UHMWPE: "polyéthylène à très longues chaînes : glisse, s'use peu", PE1000: "polyéthylène à très longues chaînes : glisse, s'use peu", PP: "polypropylène", PVC: "polychlorure de vinyle", PVCU: "PVC rigide", PVCP: "PVC souple", PS: "polystyrène", ABS: "acrylonitrile-butadiène-styrène", PA: "polyamide, le nylon", PA6: "nylon 6", PA66: "nylon 6.6", PA12: "nylon 12, boit peu l'humidité", PAHT: "nylon pour haute température", POM: "polyacétal", POMC: "polyacétal copolymère", POMH: "polyacétal homopolymère", PC: "polycarbonate", PMMA: "acrylique, Plexiglas", PET: "polyéthylène téréphtalate", PBT: "polybutylène téréphtalate", PTFE: "Téflon", PEEK: "plastique très hautes performances", PEI: "polyétherimide (Ultem)", PPS: "polysulfure de phénylène", PU: "polyuréthane", PUR: "polyuréthane", EP: "époxy", UP: "polyester insaturé", PF: "phénolique, la bakélite", NBR: "nitrile : tient l'huile et l'essence", HNBR: "nitrile renforcé : huile chaude", EPDM: "eau, vapeur et plein air, jamais d'huile", FKM: "Viton : chaleur et chimie", FPM: "Viton : chaleur et chimie", VMQ: "silicone : de −60 à +200 °C", NR: "caoutchouc naturel", SBR: "caoutchouc des pneus", CR: "néoprène", IIR: "butyle : étanche aux gaz", ACM: "polyacrylate : huile chaude"};
const FILL = {GF: "fibres de verre", CF: "fibres de carbone", MD: "poudre minérale", GB: "billes de verre", AF: "fibres d'aramide"};
// familles d'aciers alliés : listes de nuances, car la composition seule ne suffit pas
const FAMA = [
  ["Acier de cémentation : on enrichit sa surface en carbone, puis on le trempe. Peau dure, cœur tenace.", "Engrenages, cames, axes.", "16MnCr5 16MnCrS5 20MnCr5 20MnCrS5 17Cr3 18CrMo4 20MoCr4 16NiCr4 20NiCrMo2-2 17CrNi6-6 15NiCr13 17NiCrMo6-4 14NiCrMo13-4 18CrNiMo7-6 20CrMo5"],
  ["Acier de nitruration : sa surface durcit avec de l'azote, presque sans déformation.", "Pièces précises qui frottent.", "31CrMoV9 31CrMo12 33CrMoV12-9 34CrAlNi7-10 41CrAlMo7-10 24CrMo13-6 32CrMoV12-10 32CrAlMo7-10"],
  ["Il garde sa force à chaud et se soude avec préchauffage.", "Tuyaux et chaudières.", "16Mo3 13CrMo4-5 10CrMo9-10 11CrMo9-10 14MoV6-3 15NiCuMoNb5-6-4 12CrMoV12-10 13CrMoSi5-5"],
  ["Acier à roulements : trempé, il atteint 60 à 64 HRC.", "Billes, bagues, axes rectifiés.", "100Cr6 100CrMnSi6-4 100CrMo7 100CrMo7-3 100CrMnMoSi8-4-6"],
  ["Acier à ressorts : il plie beaucoup et revient en place.", "Ressorts, lames, rondelles élastiques.", "51CrV4 52CrMoV4 54SiCr6 54SiCrV6 55Cr3 56SiCr7 61SiCr7 60SiCrV7 46Si7 38Si7 60Cr3 52SiCrNi5"],
  ["Acier à outils pour travail à froid.", "Poinçons, lames, calibres.", "90MnCrV8 115CrV3 102Cr6 95MnWCr5 60WCrV8 45NiCrMo16 50WCrV8 35CrMo8"],
  ["Acier au bore : il se trempe jusqu'au cœur et résiste à l'usure.", "Pièces d'usure, renforts.", "22MnB5 30MnB5 20MnB5 38MnB5 27MnCrB5-2 33MnCrB5-2 39MnCrB6-2"],
  ["Acier fait pour être trempé, puis revenu.", "Axes, arbres, bielles.", "25CrMo4 34CrMo4 42CrMo4 42CrMoS4 50CrMo4 34CrNiMo6 30CrNiMo8 36CrNiMo4 36NiCrMo16 39NiCrMo3 41Cr4 41CrS4 37Cr4 34Cr4 28Mn6 51CrMnV4 30CrMoV9 34CrMoS4 46Cr2 38Cr2"]
];
const FAMX = [
  ["Inox martensitique : il se trempe et devient dur. L'aimant colle.", "Lames, axes.", "X12Cr13 X12CrS13 X15Cr13 X20Cr13 X30Cr13 X39Cr13 X46Cr13 X50CrMoV15 X70CrMo15 X17CrNi16-2 X14CrMoS17 X39CrMo17-1 X3CrNiMo13-4 X4CrNiMo16-5-1 X90CrMoV18 X105CrMo17"],
  ["Inox ferritique : pas de nickel, l'aimant colle, moins cher, ne se trempe pas.", "Électroménager, décoration, échappement.", "X6Cr17 X6Cr13 X2CrNi12 X2CrTi12 X6CrAl13 X3CrTi17 X3CrNb17 X2CrTiNb18 X6CrMo17-1 X6CrMoS17 X2CrMoTi18-2 X2CrMoTi17-1 X2CrMnNiTi12"],
  ["Acier Hadfield : il durcit quand on le frappe.", "Aiguillages, mâchoires, godets.", "X120Mn12 X110Mn13"]
];
// phrase finale : la famille, puis les usages
const famOf = (T, nm) => T.find(x => x[2].split(" ").includes(nm)) || null;
const fin = (nm, fam, us) => [fam, USE[nm] || us].filter(Boolean).join(" ");
function temper(t) {
  if (!t) return null;
  const fixed = {F: "brut de fabrication", O: "recuit : le plus mou", W: "juste trempé, il durcit encore tout seul", H111: "recuit, puis à peine durci par le planage", H112: "à peine durci par la mise en forme à chaud", T73: "vieilli un peu trop, exprès : tient mieux la corrosion"};
  if (fixed[t]) return fixed[t];
  let m = t.match(/^H([123])(\d)(\d?)$/);
  if (m) return "durci à froid" + ({1: "", 2: ", puis adouci", 3: ", puis stabilisé"})[m[1]] + " : " + (({2: "un quart de la dureté", 4: "à moitié", 6: "aux trois quarts", 8: "à fond", 9: "au-delà"})[m[2]] || "niveau " + m[2]);
  m = t.match(/^T(\d)(\d*)$/);
  if (m) {
    const a = ({1: "refroidi à la sortie de la presse, vieilli à température ambiante", 2: "refroidi, durci à froid, vieilli", 3: "trempé, durci à froid, vieilli à température ambiante", 4: "trempé, vieilli à température ambiante", 5: "refroidi à la sortie de la presse, vieilli au four", 6: "trempé, vieilli au four : résistance maximale", 7: "trempé, vieilli un peu trop, exprès : tient mieux la corrosion", 8: "trempé, durci à froid, vieilli au four", 9: "trempé, vieilli au four, durci à froid"})[m[1]];
    if (!a) return null;
    return a + (m[2].startsWith("5") ? ", puis détendu : se tord moins à l'usinage" : "");
  }
  return null;
}
function lowAlloyFamily(nm, c, el) {
  const k = famOf(FAMA, nm);
  if (k) return fin(nm, k[0], k[1]);
  if (el.includes("Pb") || (el.includes("S") && el[0] === "S")) return fin(nm, "Acier de décolletage : le soufre" + (el.includes("Pb") ? " et le plomb cassent les copeaux, mais empêchent" : " casse les copeaux, mais empêche") + " de souder.", "Petites pièces tournées en série.");
  if (c >= 0.9 && el[0] === "Cr") return fin(nm, "Acier très dur une fois trempé.", "Roulements, outils.");
  if (c >= 0.8) return fin(nm, "Acier à outils pour travail à froid.");
  if (c <= 0.21) return fin(nm, "Peu de carbone : souvent un acier de cémentation. Vérifie sur sa fiche.");
  if (c >= 0.5 && (el.includes("Si") || el.includes("V"))) return fin(nm, "Acier à ressorts.");
  return fin(nm, "Acier fait pour être trempé, puis revenu.", "Axes, arbres, bielles.");
}
const steelStates = suf => suf && STATE[suf] ? [["+" + suf, "à la livraison : " + STATE[suf]]] : [];
function decodeNorme(raw) {
  const s0 = String(raw || "").trim().replace(/\s+/g, " ").replace(/[−–]/g, "-");
  if (!s0) return null;
  const key = s0.toUpperCase().replace(/[\s.,\-]/g, "");
  if (LEG[key]) {
    const r = decode(LEG[key]) || {title: LEG[key], segs: []};
    r.pre = `Ancien nom français. Aujourd'hui, on écrit ${LEG[key]}.`;
    return r;
  }
  const us = key.replace(/^(AISI|INOX|SAE|TYPE)/, "");
  if (NOMUS[us]) { const r = decode(NOMUS[us]); r.pre = `Nom américain. En Europe, on écrit ${NOMUS[us]}.`; return r; }
  let m;
  if ((m = s0.match(/^(\d{1,2})[.,](\d)$/))) {
    const a = +m[1], b = +m[2];
    if ([3, 4, 5, 6, 8, 9, 10, 12].includes(a) && [6, 8, 9].includes(b)) {
      const Rm = 100 * a, Re = 10 * a * b;
      return {title: `Vis de classe ${a}.${b}`, kind: "Vis en acier, norme ISO 898-1", segs: [[String(a), `${a} × 100 = ${milliers(Rm)} MPa de résistance`], [String(b), `${a} × ${b} × 10 = ${milliers(Re)} MPa de limite d'élasticité`]], note: a >= 10 ? "Très résistante : acier allié, trempé et revenu. Zinguée, elle doit être dégazée, sinon elle peut casser." : a >= 8 ? "La classe courante en mécanique." : "Pour les assemblages peu chargés."};
    }
  }
  if ((m = s0.match(/^A([1-58])[-\s]?(50|70|80|100)$/i))) {
    const g = {1: "inox facile à usiner (303)", 2: "inox courant (304)", 3: "inox au titane (321)", 4: "inox au molybdène (316), pour la mer", 5: "inox au molybdène et au titane (316Ti)", 8: "inox très résistant à la corrosion"}[m[1]];
    const rp = {50: 210, 70: 450, 80: 600, 100: 800}[m[2]];
    return {title: `Vis inox A${m[1]}-${m[2]}`, kind: "Vis en inox, norme ISO 3506-1", segs: [["A" + m[1], g], [m[2], `${m[2]} × 10 = ${milliers(m[2] * 10)} MPa de résistance`]], note: `Limite d'élasticité : ${milliers(rp)} MPa au moins. Dans un écrou inox, mets une pâte anti-grippage.`};
  }
  if ((m = s0.match(/^1\.?(\d{4})$/))) {
    const n = NUM[m[1]];
    if (n) { const r = decode(n); r.pre = `Numéro de matière 1.${m[1]} : c'est le ${n}.`; return r; }
    const d = m[1][0];
    const grp = d === "0" || d === "1" ? "acier non allié" : d === "2" ? "acier à outils" : d === "3" ? "acier spécial : rapide, roulements" : d === "4" ? "acier inoxydable ou résistant à la chaleur" : "acier allié de construction";
    return {title: `Numéro de matière 1.${m[1]}`, kind: "Norme EN 10027-2", segs: [["1", "acier"], [m[1].slice(0, 2), grp], [m[1].slice(2), "numéro d'ordre"]], note: "Je n'ai pas ce numéro dans ma liste : cherche le nom qui va avec."};
  }
  const u = s0.toUpperCase().replace(/\s+/g, "-");
  if ((m = u.match(/^(?:EN-?)?GJ([LSMVN])([WB])?-?(\d{3,4})(?:-(\d{1,2}))?(?:-(LT|RT))?$/))) {
    const gr = {L: "graphite en lamelles : fonte grise", S: "graphite en billes : fonte ductile", M: "fonte malléable, graphite en flocons", V: "graphite en vermicelles", N: "sans graphite : fonte blanche, très dure"}[m[1]];
    const segs = [["EN-GJ", "G : moulé, J : fonte"], [m[1] + (m[2] || ""), gr + (m[2] ? (m[2] === "W" ? ", à cœur blanc" : ", à cœur noir") : "")], [m[3], `au moins ${milliers(m[3])} MPa de résistance`]];
    if (m[4]) segs.push([m[4], `au moins ${m[4]} % d'allongement avant de casser`]);
    if (m[5]) segs.push([m[5], m[5] === "LT" ? "choc garanti au froid" : "choc garanti à température ambiante"]);
    return {title: `Fonte EN-GJ${m[1]}${m[2] || ""}-${m[3]}${m[4] ? "-" + m[4] : ""}${m[5] ? "-" + m[5] : ""}`, kind: "Fonte, norme EN 1560", segs, note: m[1] === "L" ? "Casse net, mais très forte en compression et étouffe les vibrations." : m[1] === "S" ? "Plie avant de casser : pièces de sécurité, vilebrequins, tuyaux." : ""};
  }
  if ((m = u.match(/^(?:EN-?)?(?:(A[WC])-?)?(\d{4,5})([A-Z])?(?:-?([OFHTW]\d{0,4}))?$/))) {
    const cast = m[2].length === 5;
    if (cast) {
      const nm = ALC[m[2]], fam = {2: "famille cuivre", 4: "famille silicium", 5: "famille magnésium", 7: "famille zinc"}[m[2][0]];
      if (fam) {
        const segs = [["EN AC", "alu à mouler"], [m[2], fam + (nm ? " : " + nm : "")]];
        if (m[4]) segs.push([m[4], temper(m[4]) || "état"]);
        return {title: `EN AC-${m[2]}${m[4] ? "-" + m[4] : ""}`, kind: "Alu de fonderie, norme EN 1706", segs, note: "Carters, jantes, boîtiers."};
      }
    }
    const named = m[1] || /^EN-/.test(u) || m[4] || AL[m[2]];
    if (m[2].length === 4 && ALS[m[2][0]] && named) {
      const sr = ALS[m[2][0]], t = temper(m[4]);
      if (m[4] && !t) return null;
      const segs = [["EN AW", "alu laminé, filé ou forgé"], [m[2] + (m[3] || ""), `série ${m[2][0]}000 : ${sr[0]}` + (AL[m[2]] ? " ; " + AL[m[2]] : "")]];
      if (m[4]) segs.push([m[4], t]);
      return {title: `EN AW-${m[2]}${m[3] || ""}${m[4] ? "-" + m[4] : ""}`, kind: "Alliage d'aluminium, norme EN 573", segs, note: `Se durcit ${sr[1]}. ` + (m[2] === "7020" ? "Se soude." : m[2][0] === "2" || m[2][0] === "7" ? "Très résistant, mais ne se soude pas et craint l'humidité." : m[2][0] === "5" ? "Se plie, se soude, tient la mer." : m[2][0] === "6" ? "Polyvalent : profilés, pièces usinées, structures." : "")};
    }
  }
  if ((m = key.match(/^C([WCBFMRS])(\d{3})([A-Z])$/))) {
    const form = {W: "laminé, étiré ou forgé", C: "moulé", B: "lingot", F: "métal d'apport", M: "alliage mère", R: "cuivre brut", S: "déchets"}[m[1]];
    const nm = CUN[key];
    const r = {title: key + (nm ? " = " + nm : ""), kind: "Cuivre et alliages, norme EN 1412", segs: [["C", "cuivre"], [m[1], form], [m[2], "numéro de la nuance"], [m[3], CUG[m[3]] || "?"]], note: ""};
    if (nm) { const d2 = decode(nm.replace(/-C$/, "")); if (d2 && d2.note) r.note = d2.note; }
    return r;
  }
  if ((m = s0.match(/^Cu-?(ETP|OF|DHP|A1)$/i))) {
    const k = m[1].toUpperCase().replace("A1", "ETP");
    return {title: "Cu-" + k, kind: "Cuivre presque pur", segs: [["Cu", "cuivre"], [k, {ETP: "le cuivre électrique courant", OF: "sans oxygène : se soude, va sous vide", DHP: "au phosphore : tubes à braser"}[k]]], note: "Le meilleur métal conducteur après l'argent."};
  }
  if ((m = s0.match(/^cu((?:[a-z]{1,4}\d*(?:[.,]\d+)?)+)(-c)?$/i))) {
    const toks = m[1].match(/[a-z]+\d*(?:[.,]\d+)?/gi) || [];
    const parts = [];
    for (const t of toks) {
      const L = t.match(/^[a-z]+/i)[0], num = t.slice(L.length), e = els(L);
      if (!e) return null;
      e.forEach((x, i) => parts.push([x, i === e.length - 1 && num ? parseFloat(num.replace(",", ".")) : null]));
    }
    const has = x => parts.some(p => p[0] === x), first = parts[0][0];
    let fam = "Alliage de cuivre.";
    if (first === "Zn") fam = has("Pb") ? "Un laiton au plomb : il se tourne très bien." : has("Si") ? "Un laiton au silicium, sans plomb : eau potable." : "Un laiton : cuivre et zinc.";
    else if (first === "Sn") fam = "Un bronze : cuivre et étain. Il glisse contre l'acier.";
    else if (first === "Al") fam = "Un cupro-aluminium : très résistant, tient l'eau de mer.";
    else if (first === "Ni") fam = has("Zn") ? "Un maillechort : cuivre, nickel et zinc." : "Un cupronickel : tuyaux d'eau de mer.";
    else if (first === "Be") fam = "Un cupro-béryllium : ressorts conducteurs. Ses poussières sont très toxiques.";
    const tot = parts.reduce((a, p) => a + (p[1] || 0), 0);
    return {title: s0, kind: "Alliage de cuivre" + (m[2] ? ", moulé" : ""), segs: [["Cu", tot ? `cuivre : tout le reste, environ ${pc(100 - tot)} %` : "cuivre, la base"]].concat(parts.map(([x, v]) => [x, `${ELN[x]}${v != null ? " : " + pc(v) + " %" : ", en petite quantité"}`])), note: fam};
  }
  const pu = s0.toUpperCase().replace(/\s+/g, "-").split("-");
  let fill = null;
  if (pu.length > 1 && /^(GF|CF|MD|GB|AF)\d{0,2}$/.test(pu[pu.length - 1])) fill = pu.pop();
  const pk = pu.join("");
  if (POLY[pk]) {
    const segs = [[pu.join("-"), POLY[pk]]];
    if (fill) { const f = fill.match(/^([A-Z]{2})(\d*)$/); segs.push([fill, (f[2] ? `${f[2]} % de ` : "avec des ") + FILL[f[1]]]); }
    return {title: s0.toUpperCase(), kind: /^(NBR|HNBR|EPDM|FKM|FPM|VMQ|NR|SBR|CR|IIR|ACM|TPU)$/.test(pk) ? "Caoutchouc (élastomère)" : "Plastique", segs, note: fill ? "Les fibres le rendent plus rigide et plus solide, surtout dans leur sens." : ""};
  }
  let st = null, base = s0;
  if ((m = s0.match(/^(.*?)\s?\+([A-Z]{1,3})$/i)) && STATE[m[2].toUpperCase()]) { base = m[1]; st = m[2].toUpperCase(); }
  if ((m = base.match(/^HS(\d+)-(\d+)-(\d+)(?:-(\d+))?$/i))) {
    const segs = [["HS", "acier rapide, pour outils de coupe"], [m[1], `${m[1]} % de tungstène`], [m[2], `${m[2]} % de molybdène`], [m[3], `${m[3]} % de vanadium`]];
    if (m[4]) segs.push([m[4], `${m[4]} % de cobalt`]);
    const nm = base.toUpperCase();
    return {title: nm, kind: "Acier rapide", segs, note: (USE[nm] || "Forets, tarauds, fraises.") + " Il reste dur jusqu'à 600 °C environ."};
  }
  if ((m = base.match(/^(G?)([SEPBL])(\d{3})([A-Z0-9]*)$/i))) {
    const L = m[2].toUpperCase(), rest = m[4].toUpperCase();
    const segs = (m[1] ? [["G", "moulé"]] : []).concat([[L, {S: "acier de construction, à souder", E: "acier de construction mécanique, pas prévu pour souder", P: "acier pour appareils sous pression", B: "acier pour armatures de béton", L: "acier pour pipelines"}[L]], [m[3], `se déforme pour de bon à partir de ${m[3]} MPa` + (L === "S" || L === "E" ? " (épaisseur jusqu'à 16 mm)" : "")]]);
    let r = rest;
    const res = {JR: "tient un choc de 27 J à +20 °C", J0: "tient un choc de 27 J à 0 °C", J2: "tient un choc de 27 J à −20 °C", J3: "tient un choc de 27 J à −30 °C", J4: "tient un choc de 27 J à −40 °C", J5: "tient un choc de 27 J à −50 °C", J6: "tient un choc de 27 J à −60 °C", K2: "tient un choc de 40 J à −20 °C", K3: "tient un choc de 40 J à −30 °C"};
    if (res[r.slice(0, 2)]) { segs.push([r.slice(0, 2), res[r.slice(0, 2)]]); r = r.slice(2); }
    if (L === "P" && r.startsWith("GH")) { segs.push(["GH", "garanti à haute température"]); r = r.slice(2); }
    if (L === "B" && /^[ABC]$/.test(r)) { segs.push([r, "classe de ductilité " + r]); r = ""; }
    const LT = {G: "ancien symbole d'élaboration", P: "un peu de phosphore, contre la rouille", N: "normalisé : grains fins", M: "laminé à température contrôlée : grains très fins", Q: "trempé et revenu", L: "garanti au grand froid", H: L === "P" ? "haute température" : "profil creux", W: "patinable (Corten) : sa rouille le protège", C: "bon à plier à froid"};
    for (const ch of r.replace(/\d$/, "")) { if (!LT[ch]) return null; segs.push([ch, LT[ch]]); }
    const nm = (L + m[3] + rest).toUpperCase(), qt = /Q/.test(r);
    return {title: (m[1] ? "G" : "") + nm + (st ? "+" + st : ""), kind: "Acier désigné par son usage, norme EN 10027-1", segs: segs.concat(steelStates(st)), note: USE[nm] || (qt ? "Très résistant, déjà traité. Se soude avec précaution, sans trop chauffer." : L === "S" ? "Se soude et se plie : châssis, bâtis, charpentes." : L === "E" ? "Son carbone n'est pas garanti : ne le soude pas. Axes, clavettes." : L === "P" ? "Cuves, chaudières, bouteilles." : "")};
  }
  if ((m = base.match(/^D([CDX])(\d{2})([A-Z]?)$/i))) {
    return {title: base.toUpperCase(), kind: "Tôle à plier et à emboutir", segs: [["D", "tôle à former à froid"], [m[1].toUpperCase(), {C: "laminée à froid", D: "laminée à chaud", X: "l'un ou l'autre"}[m[1].toUpperCase()]], [m[2], "plus ce nombre est grand, mieux elle se forme"]].concat(m[3] ? [[m[3].toUpperCase(), "pour être revêtue (zinc)"]] : []), note: "Carrosserie, capots, boîtiers."};
  }
  if ((m = base.match(/^X(\d{1,3})([A-Za-z]+?)(\d+(?:-\d+)*)?$/i))) {
    const c = +m[1] / 100, el = els(m[2]), nums = m[3] ? m[3].split("-").map(Number) : [];
    if (!el || nums.length > el.length) return null;
    const pct = {};
    const segs = [["X", "acier fortement allié"], [m[1], `${m[1]} ÷ 100 = ${pc(c)} % de carbone`]];
    el.forEach((x, i) => { if (i < nums.length) pct[x] = nums[i]; segs.push([x, i < nums.length ? `${nums[i]} % de ${ELN[x]}` : `${ELN[x]} : présent, quantité non écrite`]); });
    const Cr = pct.Cr || 0, Ni = pct.Ni || 0, nm = "X" + m[1] + el.join("") + (m[3] || "");
    const kx = famOf(FAMX, nm);
    let fam = kx && kx[0];
    if (!fam) {
      if (Cr >= 10.5 && c <= 1.2) {
        if (Cr >= 20 && Ni >= 1 && Ni < 8 && el.includes("N")) fam = "Inox duplex : très résistant, tient la mer.";
        else if (Ni >= 7) fam = "Inox austénitique : l'aimant ne colle pas, se plie et se soude bien.";
        else if (el.includes("Cu") && Ni >= 3) fam = "Inox durci par passage au four : très résistant.";
        else if (c >= 0.12) fam = "Inox martensitique : il se trempe et devient dur. L'aimant colle.";
        else fam = "Inox ferritique : l'aimant colle, moins cher, ne se trempe pas.";
        if (el.includes("S")) fam = fam.replace("se plie et se soude bien", "s'usine bien, mais se soude mal");
      } else if (Cr >= 10.5) fam = "Acier à outils : son carbone capture le chrome, donc il rouille malgré tout.";
      else fam = USE[nm] ? "Acier à outils." : "Acier à outils ou spécial.";
    }
    return {title: nm + (st ? "+" + st : ""), kind: "Acier fortement allié, norme EN 10027-1", segs: segs.concat(steelStates(st)), note: fin(nm, fam, kx && kx[1])};
  }
  if ((m = base.match(/^C(\d{2,3})([EDRSCU]?)$/i))) {
    const c = +m[1] / 100, sf = m[2].toUpperCase();
    const segs = [["C", "acier au carbone, non allié"], [m[1], `${m[1]} ÷ 100 = ${pc(c)} % de carbone`]];
    if (sf) segs.push([sf, {E: "peu de soufre, garanti", R: "soufre dosé, pour mieux s'usiner", D: "pour fil étiré", S: "pour ressorts", C: "pour se former à froid", U: "pour outils"}[sf]]);
    const nm = "C" + m[1];
    return {title: nm + sf + (st ? "+" + st : ""), kind: "Acier non allié", segs: segs.concat(steelStates(st)), note: fin(nm, c <= 0.25 ? "Peu de carbone : se soude bien, durcit très peu à la trempe." : c <= 0.6 ? "Assez de carbone pour se tremper, donc il se soude mal." : "Beaucoup de carbone.", c > 0.6 ? "Ressorts, lames, outils simples." : "")};
  }
  if ((m = base.match(/^(G?)(\d{1,3})([A-Za-z]+?)(\d+(?:-\d+)*)?$/))) {
    const c = +m[2] / 100, el = els(m[3]);
    const nums = m[4] ? m[4].split("-").map(Number) : [];
    if (!el || nums.length > el.length || el.some(x => !FAC[x])) return null;
    const segs = (m[1] ? [["G", "acier moulé"]] : []).concat([[m[2], `${m[2]} ÷ 100 = ${pc(c)} % de carbone`]]);
    el.forEach((x, i) => segs.push([x, i < nums.length ? `${nums[i]} ÷ ${FAC[x]} = ${pc(nums[i] / FAC[x])} % de ${ELN[x]}` : `${ELN[x]} : présent, quantité non écrite`]));
    const nm = m[2] + el.join("") + (m[4] || "");
    return {title: m[1] + nm + (st ? "+" + st : ""), kind: "Acier faiblement allié, norme EN 10027-1", segs: segs.concat(steelStates(st)), note: m[1] ? "Pièces moulées qu'on peut encore traiter, et souvent souder." : lowAlloyFamily(nm, c, el)};
  }
  return null;
}
// DECODER-END

/* ---------- au-delà des aciers : titane, magnésium, zinc, nickel, alu nommé par sa recette, fonte blanche, bois, béton, joints, marques ---------- */
const NEL = Object.fromEntries(PT.map(e => [e.s, e.n.toLowerCase()]));
const BASES = {Al: "Alliage d'aluminium", Zn: "Alliage de zinc", Ni: "Alliage de nickel", Ti: "Alliage de titane", Mg: "Alliage de magnésium", Sn: "Alliage d'étain", Co: "Alliage de cobalt", Fe: "Alliage de fer et de nickel"};
const NOTB = {
  Al: {Si: "Très fluide une fois fondu : fait pour être moulé, ou imprimé en métal.", Mg: "Se soude et tient la mer.", Cu: "Résistant, mais craint l'humidité et ne se soude pas.", Zn: "Le plus résistant des alus, ne se soude pas.", Mn: "Tôles à plier, casseroles."},
  Zn: {Al: "C'est un zamak : il remplit des moules très fins. Poignées, serrures."}, Ni: {Cr: "Un superalliage : il garde sa force au rouge sombre.", Cu: "Tient l'eau de mer : pompes, vannes."}, Ti: {Al: "La force d'un acier traité pour un peu plus de la moitié de sa masse."},
  Mg: {Al: "Le plus léger des métaux de construction. Carters, boîtiers."}, Sn: {Ag: "Soudure électronique sans plomb.", Pb: "Ancienne soudure électronique."}, Fe: {Ni: "L'Invar : il ne se dilate presque pas. Instruments de mesure."}, Co: {}
};
// marque ou nom d'atelier : [vrai nom, ou titre s'il ne se décode pas, sorte, explication]
const MARQ = {TEFLON: ["PTFE"], PLEXIGLAS: ["PMMA"], PLEXI: ["PMMA"], ALTUGLAS: ["PMMA"], DELRIN: ["POM"], ERTACETAL: ["POM"], NYLON: ["PA66"], ERTALON: ["PA66"], LEXAN: ["PC"], MAKROLON: ["PC"], VITON: ["FKM"], DURAL: ["EN AW-2017A-T4"], DURALUMIN: ["EN AW-2017A-T4"], ZICRAL: ["EN AW-7075-T6"], CORTEN: ["S355J2W"], ZAMAK3: ["ZnAl4"], ZAMAK5: ["ZnAl4Cu1"], ZAMAK2: ["ZnAl4Cu3"], INCONEL718: ["NiCr19Fe19Nb5Mo3"], INCONEL625: ["NiCr22Mo9Nb"], MONEL400: ["NiCu30Fe"], INVAR: ["FeNi36"], GRADE5: ["TA6V"], GRADE2: ["T40"],
  KEVLAR: ["Kevlar", "Marque de fibre d'aramide", "Une fibre qui arrête les chocs, noyée dans une résine. Casques, protections."], BAKELITE: ["Bakélite", "Marque de résine phénolique", "Elle durcit une fois pour toutes, isole et tient la chaleur. Poignées, circuits."], NITINOL: ["Nitinol", "Alliage de nickel et de titane", "À mémoire de forme : tordu, il reprend sa forme quand on le chauffe."], NITI: ["NiTi", "Alliage de nickel et de titane, moitié-moitié", "Le Nitinol, à mémoire de forme : tordu, il reprend sa forme quand on le chauffe."], TIN: ["TiN", "Dépôt dur, titane et azote", "Une couche dorée de quelques millièmes de millimètre, très dure, posée sur les forets et les fraises."], TIALN: ["TiAlN", "Dépôt dur, titane, aluminium et azote", "Une couche violacée, très dure, qui tient la chaleur de la coupe. Forets et fraises."], STELLITE: ["Stellite", "Marque d'alliage de cobalt", "Très dur, même chaud : sièges de soupape, rechargement de pièces usées."]};
Object.assign(AL, {"8011": "papier alu, opercules"}); Object.assign(LEG, {AS7G: "AlSi7Mg", AS7G03: "AlSi7Mg0,3", AS10G: "AlSi10Mg", AS9U3: "AlSi9Cu3(Fe)", UZ39PB3: "CuZn39Pb3"});
const LETMG = {A: "aluminium", Z: "zinc", M: "manganèse", S: "silicium", K: "zirconium", E: "terres rares", W: "yttrium"};
function suiteEl(t) {   // « Si7Mg0,3 » → [["Si", "7"], ["Mg", "0,3"]] ; rien si un symbole est inconnu
  const L = (t.match(/[A-Z][a-z]?\d*(?:[.,]\d+)?/g) || []).map(x => { const s = x.match(/^[A-Z][a-z]?/)[0]; return [s, x.slice(s.length).replace(".", ",")]; });
  return L.length && L.every(([s]) => NEL[s]) && L.map(x => x[0] + x[1]).join("") === t.replace(/\./g, ",") ? L : null;
}
const RECB = /^(Al|Zn|Ni|Ti|Mg|Sn|Co|Fe)((?:[A-Z][a-z]?\d*(?:[.,]\d+)?)+?)(\((?:Fe|Cu)\))?(?:-?(T\d{1,3}|F|O))?$/;
function decode(raw) {
  const s = String(raw || "").trim().replace(/\s+/g, " ").replace(/[−–]/g, "-"), k = nomPlat(s);
  let m;
  if ((m = MARQ[k])) {
    if (m[1]) return {title: m[0], kind: m[1], segs: [[m[0], "un nom à retenir : rien à décoder"]], note: m[2]};
    const r = decode(m[0]); if (r) { r.pre = `Nom ${/^GRADE/.test(k) ? "américain" : "de marque"}. Le nom technique est ${m[0]}.`; return r; }
  }
  if ((m = k.match(/^HARDOX(\d{3})$/))) return {title: `Hardox ${m[1]}`, kind: "Marque d'acier anti-usure", segs: [["Hardox", "acier trempé, très dur"], [m[1], `dureté d'environ ${m[1]} HBW`]], note: "Bennes, godets, trémies. Il se plie avec un grand rayon et se soude avec précaution."};
  if (/^TA6V4?(ELI)?$/.test(k)) return {title: "TA6V", kind: "Alliage de titane", segs: [["T", "titane : la base, environ 90 %"], ["A6", "aluminium : 6 %"], ["V", "vanadium : 4 %, non écrit"]], note: NOTB.Ti.Al + " Aussi écrit Ti-6Al-4V ou Grade 5."};
  if (/^TI6AL4V$|^TIAL6V4$/.test(k)) return {title: /^TI6/.test(k) ? "Ti-6Al-4V" : "TiAl6V4", kind: "Alliage de titane", segs: /^TI6/.test(k) ? [["Ti", "titane : la base"], ["6Al", "6 % d'aluminium, le nombre est devant"], ["4V", "4 % de vanadium, le nombre est devant"]] : [["Ti", "titane : la base"], ["Al", "aluminium : 6 %"], ["V", "vanadium : 4 %"]], note: "C'est le TA6V. " + NOTB.Ti.Al};
  if ((m = k.match(/^T(35|40|50|60)$/))) return {title: k, kind: "Titane presque pur", segs: [["T", "titane"], [m[1], `${m[1]} × 10 : environ ${m[1]}0 MPa de résistance`]], note: "Presque pas de corrosion : chimie, mer, implants."};
  if ((m = k.match(/^(AZ|AM|AS|AE|ZK|ZE|WE|EZ)(\d)(\d)([A-E]?)$/))) {
    const [a, b] = m[1], segs = [[a, `${LETMG[a]}, le premier ajout`], [b, `${LETMG[b]}, le second`], [m[2], `environ ${m[2]} % ${/^[ay]/.test(LETMG[a]) ? "d'" : "de "}${LETMG[a]}`], [m[3], m[3] === "0" ? `très peu de ${LETMG[b]}` : `environ ${m[3]} % de ${LETMG[b]}`]];
    if (m[4]) segs.push([m[4], "version de la nuance"]);
    return {title: m[0], kind: "Alliage de magnésium", segs, note: NOTB.Mg.Al};
  }
  if ((m = s.match(/^(?:EN-)?GJN-HV(\d{3})(?:\(XCr(\d+)\))?$/i))) return {title: `Fonte EN-GJN-HV${m[1]}${m[2] ? `(XCr${m[2]})` : ""}`, kind: "Fonte blanche, norme EN 12513", segs: [["EN-GJ", "G : moulé, J : fonte"], ["N", "sans graphite : fonte blanche"], ["HV" + m[1], `dureté d'au moins ${m[1]} HV`], ...(m[2] ? [["XCr" + m[2], `au moins ${m[2]} % de chrome`]] : [])], note: "Très dure et très cassante, elle résiste à l'abrasion. Boulets de broyeur, pompes à sable. Elle se finit à la meule."};
  if ((m = s.match(/^GX(\d.*)$/i))) { const r = decode("X" + m[1]); if (r) return {...r, title: "G" + r.title, segs: [["G", "pièce moulée"], ...r.segs]}; }
  if ((m = k.match(/^GL(\d\d)([HC])$/))) return {title: `GL${m[1]}${m[2].toLowerCase()}`, kind: "Bois lamellé-collé, norme EN 14080", segs: [["GL", "lamellé-collé, de l'anglais glued laminated"], [m[1], `${m[1]} MPa de résistance en flexion`], [m[2].toLowerCase(), m[2] === "H" ? "toutes les planches de même qualité" : "les meilleures planches dehors"]], note: "Poutres et charpentes."};
  if ((m = s.match(/^C ?(\d\d)\/(\d\d)$/))) return {title: `C${m[1]}/${m[2]}`, kind: "Béton, norme EN 206", segs: [["C", "béton (concrete en anglais)"], [m[1], `${m[1]} MPa en compression, mesurés sur un cylindre`], [m[2], `${m[2]} MPa, mesurés sur un cube`]], note: "En traction, il tient environ dix fois moins : on y noie des barres d'acier."};
  if ((m = k.match(/^(H?NBR|EPDM|FKM|FPM|VMQ|NR|CR|SBR)(\d\d)(?:SHOREA?)?$/)) && +m[2] >= 30) { const r = decodeNorme(m[1]); if (r) return {...r, title: `${m[1]} ${m[2]}`, segs: [...r.segs, [m[2], `dureté ${m[2]} Shore A`]]}; }
  if ((m = s.replace(/\s/g, "").match(RECB))) {
    const L = suiteEl(m[2]);
    if (L && !/^(TiN|TiAlN|AlN)$/.test(m[1] + m[2])) {
      const t = m[4] ? temper(m[4]) : null;
      const segs = [[m[1], `${NEL[m[1]]} : la base, tout le reste`], ...L.map(([x, n]) => [x, NEL[x] + (n ? ` : ${n} %` : " : présent, quantité non écrite")])];
      if (m[3]) segs.push([m[3], `un peu de ${m[3] === "(Fe)" ? "fer" : "cuivre"} toléré`]);
      if (m[4]) segs.push([m[4], t || "état"]);
      return {title: m[1] + L.map(x => x.join("")).join("") + (m[3] || "") + (m[4] ? "-" + m[4] : ""), kind: BASES[m[1]], segs, note: (NOTB[m[1]] || {})[L[0][0]] || ""};
    }
  }
  const r = decodeNorme(raw);
  if (r && /^C(14|16|18|24|30)$/.test(k)) r.pre = `En charpente, ${k} désigne aussi un bois qui tient ${k.slice(1)} MPa en flexion.`;
  return r;
}
function nomPlat(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z0-9]/g, ""); }
