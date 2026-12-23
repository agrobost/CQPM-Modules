/* exemple.js — l'exemple suivi dans tout le cours : le réducteur cycloïdal 11:1.
   DEUX SORTES DE DONNÉES, à ne jamais mélanger :
   - « réel » : relevé dans le module « Réducteur cycloïdal » (cotes, pièces, jeux, réglages) ou calculé sur sa maquette ;
   - « inventé » : le client, le besoin, les niveaux demandés, les poids et les notes. Ils servent le cours et le texte le dit. */
window.EXEMPLE = {
  /* inventé : les milieux extérieurs. x, y : place autour du produit, en % ; f : genre de milieu */
  milieux: {
    stagiaire: ['Stagiaire', 20, 13], vitesse: ['Réduction de vitesse', 80, 13], formateur: ['Formateur', 13, 50],
    table: ['Table', 87, 50], imprimante: ['Imprimante 3D du centre', 22, 87], budget: ['Budget', 53, 91], securite: ['Sécurité', 82, 87],
    air: ['Atelier du centre', 80, 13], filiere: ['Filière de tri', 80, 13]
  },
  /* inventé : fonctions, critères, niveaux, limites, flexibilité */
  fonctions: [
    { c: 'FP1', t: 'Permettre au stagiaire de voir et de sentir une réduction de vitesse', m: ['stagiaire', 'vitesse'], k: [['Tours de molette pour 1 tour de sortie', '10 au moins', '8', 'F1'], ['Mécanisme visible sans rien démonter', 'oui', 'aucune', 'F0']] },
    { c: 'FP2', t: 'Permettre au formateur d’expliquer le mécanisme au stagiaire', m: ['formateur', 'stagiaire'], k: [['Nombre de pièces', '8 au plus', '12', 'F2'], ['Remontage par un débutant', '5 min au plus', '10 min', 'F2']] },
    { c: 'FC1', t: 'Tenir sur un coin de table', m: ['table'], k: [['Côté de la base', '80 mm au plus', '100 mm', 'F1'], ['Hauteur', '40 mm au plus', '60 mm', 'F2']] },
    { c: 'FC2', t: 'Se fabriquer avec l’imprimante 3D du centre', m: ['imprimante'], k: [['Supports d’impression', 'aucun', 'aucune', 'F1']] },
    { c: 'FC3', t: 'Ne pas blesser la main', m: ['securite'], k: [['Arête coupante', 'aucune', 'aucune', 'F0']] },
    { c: 'FC4', t: 'Respecter le budget du centre', m: ['budget'], k: [['Coût de la matière', '3 € au plus', '4 €', 'F2']] }
  ],
  /* inventé : résultat des duels du tri croisé, [gagnante, points] */
  duels: { 'FP1-FP2': ['FP1', 2], 'FP1-FC1': ['FP1', 3], 'FP1-FC2': ['FP1', 2], 'FP1-FC4': ['FP1', 3], 'FP2-FC1': ['FP2', 1], 'FP2-FC2': ['FC2', 1], 'FP2-FC4': ['FP2', 1], 'FC1-FC2': ['FC2', 1], 'FC1-FC4': ['FC1', 1], 'FC2-FC4': ['FC2', 2] },
  /* inventé : notes de 1 à 4, chacune avec sa raison */
  solutions: [
    { t: 'Engrenages droits, deux étages', n: { FP1: [3, 'On voit bien les roues ralentir. Mais il faut deux étages, par exemple 12/40 puis 12/40, pour dépasser 10 : 40/12 × 40/12 = 11,1.'], FP2: [4, 'Tout le monde connaît une roue dentée : c’est le plus simple à expliquer.'], FC1: [2, 'Deux étages côte à côte prennent de la place.'], FC2: [3, 'S’imprime à plat, mais les dents doivent être fines et les axes rapportés.'], FC4: [3, 'Quantité de matière moyenne.'] } },
    { t: 'Roue et vis sans fin', n: { FP1: [2, 'Grand rapport en un étage, mais on ne peut pas faire tourner la vis depuis la roue si le système est irréversible : on sent moins bien l’échange.'], FP2: [3, 'Peu de pièces, mais le glissement de la vis demande une explication.'], FC1: [3, 'Compact.'], FC2: [1, 'Le filet d’une vis couchée demande des supports et sort rugueux.'], FC4: [3, 'Peu de matière.'] } },
    { t: 'Train épicycloïdal', n: { FP1: [3, 'Beau mouvement, mais il faut en général deux étages pour dépasser 10.'], FP2: [2, 'Beaucoup de pièces, avec des satellites à caler au montage.'], FC1: [3, 'Tout est dans l’axe : compact.'], FC2: [3, 'S’imprime à plat, avec beaucoup de dents à réussir.'], FC4: [2, 'Une couronne et deux étages : plus de matière.'] } },
    { t: 'Réducteur cycloïdal', n: { FP1: [4, '11:1 en un seul étage, et on voit le disque osciller entre les colonnes.'], FP2: [3, 'Cinq pièces seulement, mais un principe moins connu.'], FC1: [4, 'Base de 70 × 70 mm et 31 mm de haut.'], FC2: [4, 'Les cinq pièces s’impriment à plat, sans aucun support.'], FC4: [3, 'Matière raisonnable, sauf la plaque du socle.'] } }
  ],
  /* réel : volumes calculés sur le maillage 3D du module « Réducteur cycloïdal » (pièces pleines), en cm³.
     plaque = tout ce qui est sous z = 6,6 mm ; colonnes = le reste du socle, axe compris. Aire de la plaque carrée : 48,7 cm². */
  volumes: { plaque: 28.05, colonnes: 5.43, disque: 13.69, molette: 5.33, plateau: 3.63, capuchon: .24 }, airePlaque: 48.7, epPlaque: 4.4,
  /* réel : nomenclature et jeux */
  nomenclature: [[1, 'Socle, avec les 12 colonnes et l’axe', ['plaque', 'colonnes', 'axe']], [2, 'Disque cycloïdal, 11 lobes et 6 doigts', ['disque', 'doigts']], [3, 'Rotor : came et molette', ['came', 'molette']], [4, 'Plateau de sortie fléché', ['plateau']], [5, 'Capuchon', ['capuchon']]],
  jeux: [['Disque et colonnes', '0,25 mm', ['disque', 'colonnes']], ['Came et disque', '0,22 mm', ['came', 'disque']], ['Rotor et axe Ø7', '0,25 mm', ['molette', 'came', 'axe']], ['Plateau et rotor', '0,25 mm', ['plateau', 'molette']], ['Doigts et trous du plateau', '0,30 mm', ['doigts', 'plateau']], ['Jeux verticaux', '0,4 à 0,6 mm', ['disque', 'plateau', 'molette', 'came', 'capuchon']]],
  /* FAST de FP1 : fonction technique, solution, pièces */
  fast: [
    ['Recevoir le mouvement de la main', 'Une molette', ['molette']], ['Guider la molette en rotation', 'Un axe Ø7, imprimé avec le socle', ['axe']], ['Changer la rotation en oscillation', 'Une came excentrée de 1,75 mm', ['came']],
    ['Réduire la vitesse', 'Un disque à 11 lobes entre 12 colonnes', ['disque', 'colonnes']], ['Ne garder que la rotation lente', '6 doigts dans 6 trous plus grands', ['doigts']], ['Montrer la vitesse de sortie', 'Un plateau avec une flèche', ['plateau']], ['Garder les pièces empilées', 'Un capuchon emboîté sur l’axe', ['capuchon']]
  ]
};
