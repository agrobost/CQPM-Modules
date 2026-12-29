/* exemple.js — ce que l'étude du moteur de portail a décidé, chapitre après chapitre : besoin, milieux, critères, votes, solutions notées, pièces et coûts.
   Les calculs et les arbres du FAST sont dans portail.js, chargé avant ce fichier.
   INVENTÉ POUR LE COURS : le client, le relevé des gestes, les niveaux, les votes, les notes, les coûts et les quantités. La page le dit sous chaque schéma chiffré.
   PRIS DANS UNE SOURCE : l'effort et la durée de choc (bpa), les indices IP, les charges des roulements (SKF, SNR). Voir SOURCES dans entrainement.js. */
{
const D = PORTAIL.D, N = (x, d = 0) => K.num(x, d);
window.EXEMPLE = {
  /* la bête à cornes : [réponse, détail, image] */
  bete: { produit: 'Produit', qui: ['Une personne qui rentre en voiture', 'chez elle, plusieurs fois par jour', 'conducteur'], quoi: ['Le vantail du portail', 'fermé, puis ouvert', 'vantail'], but: ['Entrer et sortir de chez soi sans descendre de la voiture', 'entrer'] },

  /* les milieux extérieurs : [nom, [colonne, rangée] autour du produit, de 0 à 2, image]. Ceux de l'utilisation viennent de portail.js ; les autres servent aux autres phases de vie */
  milieux: { ...PORTAIL.milieux,
    poseur: ['Poseur', [0, 1], 'poseur'], outils: ['Outils courants', [2, 0], 'tournevis'], aide: ['Une personne seule', [0, 0], 'mains'],
    monteur: ['Monteur', [0, 1], 'operateur'], atelier: ['Poste de montage', [2, 1], 'atelier'], securite: ['Sécurité', [2, 0], 'securite'],
    reparateur: ['Réparateur', [0, 1], 'reparateur'], usure: ['Pièce usée', [2, 1], 'joint'],
    recycleur: ['Recycleur', [0, 1], 'operateur'], filiere: ['Filières de tri', [2, 1], 'filiere'], regle: ['Réglementation', [1, 0], 'document']
  },

  /* les critères de chaque fonction : [critère, niveau, limite, flexibilité, image, d'où vient le niveau, comment on le contrôle] */
  criteres: {
    FP1: [['Temps d’ouverture à 90°', '20 s au plus', '25 s', 'F2', 'chrono', 'Le client, après le relevé des gestes.', 'Un chronomètre, sur dix ouvertures de suite.'],
      ['Vent pendant la manœuvre', '40 km/h au moins', '30 km/h', 'F1', 'vent', 'Une hypothèse, validée par le client.', `Une charge de ${N(D.vent(D.ventM).F)} N au milieu du vantail remplace le vent.`],
      ['Manœuvres sans panne', '70 000 au moins', '50 000', 'F1', 'calendrier', 'Un calcul : 20 par jour pendant 10 ans, soit 73 000, arrondi.', 'Un banc d’essai avec un compteur.']],
    FP2: [['Outil nécessaire', 'une clé fournie, rien d’autre', 'aucune', 'F0', '3:cle', 'Le client.', 'Un essai, secteur coupé.'], ['Temps pour libérer le vantail', '60 s au plus', '120 s', 'F2', 'chrono', 'Une hypothèse, validée par le client.', 'Un chronomètre, avec une personne qui découvre le vérin.']],
    FC1: [['Vent, moteur à l’arrêt', '60 km/h au moins', '50 km/h', 'F1', 'vent', 'Une hypothèse, validée par le client.', `Une charge de ${N(D.vent(D.ventF).F)} N au milieu du vantail fermé.`]],
    FC2: [['Indice de protection', 'IP44 au moins', 'IP43', 'F1', 'pluie', 'Une norme, NF EN 60529, et les produits du commerce.', 'Un arrosage en laboratoire, puis on ouvre et on regarde.']],
    FC3: [['Effort de choc', '400 N au plus', 'aucune', 'F0', 'dynamo', 'Un guide de prévention, celui du bpa.', 'Un mesureur d’effort, posé contre le bord du vantail.'], ['Durée du choc', '0,75 s au plus', 'aucune', 'F0', 'chrono', 'Le même guide.', 'Le même appareil, qui enregistre l’effort dans le temps.']],
    FC4: [['Écart rattrapé sur le pilier', '10 mm au moins', '5 mm', 'F2', 'reglet', 'Une mesure, faite sur douze piliers existants.', 'Un réglet, sur la platine montée.']],
    FC5: [['Coût de fabrication', '90 € au plus', '100 €', 'F1', 'piece', 'Le client, à partir du prix de vente visé.', 'L’addition des devis et des temps d’atelier.']]
  },
  tauxTemps: 1.5,  /* taux d'échange : le client accepte 1,50 € de moins par seconde de plus */

  /* tri croisé : [gagnante, points, raison]. FC3 n'y est pas, tous ses niveaux sont à F0. Totaux : FP1 9, FC1 8, FC2 4, FP2 2, FC5 2, FC4 0, soit 25 */
  vote: ['FP1', 'FP2', 'FC1', 'FC2', 'FC4', 'FC5'],
  duels: {
    'FP1-FP2': ['FP1', 2, 'On ouvre vingt fois par jour. Le secteur est coupé quelques fois par an.'], 'FP1-FC1': ['FP1', 1, 'Le produit existe pour ouvrir. Mais un vantail qui claque au vent ne sert plus à rien : l’écart est faible.'],
    'FP1-FC2': ['FP1', 2, 'Un vérin usé par l’eau au bout de quelques hivers a rendu service. Un vérin qui n’ouvre pas, jamais.'], 'FP1-FC4': ['FP1', 3, 'La pose se fait une fois. L’ouverture se fait vingt fois par jour.'],
    'FP1-FC5': ['FP1', 1, 'Le client accepte de payer un peu plus pour un vérin assez fort. Pas beaucoup plus : 1 point.'], 'FP2-FC1': ['FC1', 2, 'Le vent souffle toute l’année. Les coupures sont rares.'],
    'FP2-FC2': ['FC2', 1, 'La pluie finit par arrêter le vérin pour de bon. Une coupure ne dure que quelques heures.'], 'FP2-FC4': ['FP2', 2, 'Rester coincé dehors est plus grave qu’une pose un peu longue.'],
    'FP2-FC5': ['FC5', 1, 'Court débat. Le client veut l’ouverture à la clé, mais pas à n’importe quel prix.'], 'FC1-FC2': ['FC1', 1, 'Un vantail qui claque casse tout de suite. Un joint qui fuit, plus tard.'],
    'FC1-FC4': ['FC1', 3, 'Un vantail mal tenu est dangereux. Un pilier un peu décalé se rattrape avec une cale.'], 'FC1-FC5': ['FC1', 2, 'Le client refuse une économie qui laisserait le vantail battre au vent.'],
    'FC2-FC4': ['FC2', 2, 'La pluie agit pendant dix ans, la pose dure une heure.'], 'FC2-FC5': ['FC2', 1, 'Un retour sous garantie coûte plus cher qu’un joint.'], 'FC4-FC5': ['FC5', 1, 'Le poseur peut ajouter une cale. Le client, lui, a un prix de vente à tenir.']
  },

  /* les solutions notées : 1 juste suffisant, 2 correct, 3 bien, 4 très bien ; chaque note a sa raison */
  solutions: [
    { t: 'Vérin à vis trapézoïdale', i: 'verin', n: {
      FP1: [3, `Elle ouvre en ${N(D.course / D.vitesse, 1)} s contre un vent de 40 km/h. Mais elle frotte : il faut un moteur de ${N(D.vis(20).Pm)} W.`], FP2: [3, 'On tourne la clé et on retire l’axe. Il faut ensuite le remettre bien en face.'], FC1: [4, 'La vis est irréversible : elle bloque le vantail toute seule, même sans courant.'],
      FC2: [3, 'Un corps fermé et un seul point délicat : la sortie de la tige.'], FC4: [2, 'Il faut un pilier étroit : l’attache doit être tout près du gond.'], FC5: [4, '85 €, sous le budget de 90 €.'] } },
    { t: 'Vérin à vis à billes, avec un frein', i: 'verinb', n: {
      FP1: [4, `Même vitesse, avec un moteur de ${N(D.vis(20).Pu / .9 / D.etaR)} W seulement.`], FP2: [4, 'Une clé desserre le frein, et la tige recule quand on pousse le vantail.'], FC1: [2, 'Tout repose sur le frein. S’il s’use ou s’il est gras, le vent rouvre le portail.'],
      FC2: [3, 'Le même corps fermé.'], FC4: [2, 'La même attache, donc le même pilier étroit.'], FC5: [1, '98 € : sous la limite de 100 €, mais au-dessus du niveau demandé.'] } },
    { t: 'Bras articulé', i: 'bras', n: {
      FP1: [3, 'Assez fort pour ce vantail, avec un départ et une arrivée en douceur.'], FP2: [4, 'Une clé débraye le moteur, et le bras suit le vantail qu’on pousse.'], FC1: [3, 'Son réducteur à roue et vis bloque le vantail, mais les deux articulations prennent du jeu.'],
      FC2: [3, 'Le mécanisme est dans un boîtier fermé. Un seul arbre en sort.'], FC4: [4, 'Le bras se plie : il accepte un pilier large ou un gond décalé.'], FC5: [2, '95 € : un peu au-dessus du niveau, sous la limite.'] } }
  ],

  /* nomenclature : [repère, nom, pièces du dessin en coupe, matière ou origine, quantité, coût en €, part du coût servie par fonction en %] */
  nomenclature: [
    [1, 'Platine réglable et attache', ['attache'], 'Acier zingué', 1, 4, { FC4: 100 }],
    [2, 'Moteur 24 V et son capteur', ['codeur', 'moteur'], 'Acheté', 1, 21, { FP1: 100 }],
    [3, 'Réducteur épicycloïdal', ['reducteur'], 'Acheté', 1, 14, { FP1: 100 }],
    [4, 'Roulement et butée à billes', ['palier'], 'Achetés', 2, 4, { FP1: 50, FC1: 50 }],
    [5, 'Vis et écrou Tr 20 × 4', ['vis', 'ecrou'], 'Acier et bronze', 2, 13, { FP1: 60, FC1: 40 }],
    [6, 'Tige et chape', ['tige', 'chape'], 'Acier chromé', 1, 7, { FP1: 100 }],
    [7, 'Bague lisse', ['bague'], 'Bronze', 1, 1, { FP1: 100 }],
    [8, 'Corps : carter, tube et nez', ['carter', 'tube', 'nez'], 'Aluminium', 3, 12, { FP1: 50, FC2: 50 }],
    [9, 'Joints et presse-étoupe', ['torique', 'racleur', 'presse'], 'Caoutchouc et polyamide', 4, 3, { FC2: 100 }],
    [10, 'Axe à clé', ['axe'], 'Acheté', 1, 6, { FP2: 100 }]
  ],

  /* cinq endroits où deux pièces se touchent, sur la coupe : [les deux pièces, cote, pièces du dessin, point à agrandir et 1 s'il suit la tige, détail, pourquoi].
     détail : { arbre: [écart inférieur, écart supérieur], alesage: […] } en µm, dans l'ordre ISO ; tore : [diamètre, profondeur de gorge] en mm */
  interfaces: [
    ['Vis et roulement', 'Ø15 k6', ['vis', 'palier'], [211, 12], { arbre: [1, 12], alesage: [-8, 0], na: 'vis', nb: 'bague du roulement' }, 'La vis tourne : la bague intérieure doit tourner avec elle. On la serre un peu, pour qu’elle ne glisse pas sur l’arbre.'],
    ['Vis et écrou', 'Tr 20 × 4 – 7H/7e', ['vis', 'ecrou'], [248, 11, 1], { filet: 1 }, 'Les flancs du filet se touchent d’un seul côté, celui qui pousse. De l’autre côté, il reste un jeu : c’est là que loge la graisse.'],
    ['Tube et nez', 'Tore de 3 mm', ['tube', 'nez', 'torique'], [428, 28], { tore: [3, 2.4] }, 'Le joint est plus épais que sa gorge n’est profonde. Une fois monté, il est écrasé et bouche le passage.'],
    ['Tige et bague', 'Ø30 H8/f7', ['tige', 'bague'], [437, 18], { arbre: [-41, -20], alesage: [0, 33], na: 'tige', nb: 'bague' }, 'La tige doit glisser sans ballotter. Trop de jeu, et le joint racleur s’use d’un côté.'],
    ['Axe et chape', 'Ø12 H9/d9', ['axe', 'chape'], [478, 9, 1], { arbre: [-93, -50], alesage: [0, 43], na: 'axe', nb: 'chape' }, 'On retire l’axe à la main pendant une coupure, même après un hiver dehors. Il faut donc un jeu large.']
  ],

  /* le relevé des gestes, avant et après : [geste, durée en s, image, la voiture bloque la rue] */
  gestes: {
    sans: [['S’arrêter devant le portail', 5, 'conducteur', 1], ['Descendre, aller au portail', 12, 'marcher', 1], ['Ouvrir et bloquer les deux vantaux', 18, 'vantail', 1], ['Revenir à la voiture', 10, 'marcher', 1], ['Entrer dans la cour', 10, 'entrer', 0], ['Redescendre et refermer', 35, 'vantail', 0]],
    avec: [['Appuyer sur la télécommande', 2, 'telecommande', 0], ['Attendre l’ouverture', 20, 'verin', 1], ['Entrer dans la cour', 10, 'entrer', 0]]
  },

  /* le cadre économique : quantité par an, prix de vente du client, coût visé, dépenses à récupérer */
  serie: { q: 2000, prix: 130, cout: 90, etude: 40000, outil: 20000 },
  /* deux façons de fabriquer le corps : [nom, dépense de départ, coût par pièce] */
  corps: [['Tube usiné', 0, 12], ['Profilé extrudé', 1500, 9]]
};
EXEMPLE.fonctions = PORTAIL.fonctions.map(f => ({ ...f, k: EXEMPLE.criteres[f.c] }));
}
