/* exemple.js — l'objet suivi dans tout le cours : une lampe de poche à une pile AA, pour les coupures de courant.
   C'est un exemple INVENTÉ POUR LE COURS : le client, les niveaux demandés, les votes, les notes, les masses et les coûts.
   Il est choisi parce que tout le monde en a déjà tenu une : aucune connaissance de mécanique n'est nécessaire.
   Une seule donnée vient d'une source : la pile AA, Ø14,5 × 50,5 mm et 23 g (fiche technique, voir SOURCES dans entrainement.js). */
window.EXEMPLE = {
  /* la bête à cornes : [réponse, détail, image] */
  bete: { produit: 'Produit', qui: ['Une personne chez elle', 'la nuit, sans courant', 'personne'], quoi: ['La zone sombre', 'couloir, escalier', 'zone'], but: ['Se déplacer sans danger pendant une coupure de courant', 'marcher'] },
  /* les milieux extérieurs : [nom, [colonne, rangée] autour du produit, de 0 à 2, image] */
  milieux: {
    main: ['Main', [0, 0], 'main'], pluie: ['Pluie', [1, 0], 'pluie'], securite: ['Sécurité', [2, 0], 'securite'],
    personne: ['Personne', [0, 1], 'personne'], zone: ['Zone sombre', [2, 1], 'zone'], budget: ['Budget', [0, 2], 'budget'], energie: ['Source d’énergie', [2, 2], 'energie'],
    operateur: ['Opérateur', [0, 1], 'operateur'], atelier: ['Atelier', [2, 1], 'atelier'], tiroir: ['Tiroir', [2, 1], 'tiroir'], filiere: ['Filière de tri', [2, 1], 'filiere'], pile: ['Énergie', [1, 0], 'energie']
  },
  /* fonctions : c code, t texte, m milieux reliés, k critères [critère, niveau, limite, flexibilité, image] */
  fonctions: [
    { c: 'FP1', t: 'Permettre à la personne d’éclairer une zone sombre', m: ['personne', 'zone'], k: [['Lumière reçue à 2 m', '30 lux au moins', '20 lux', 'F1', 'luxmetre'], ['Durée de lumière sans refaire le plein', '5 h au moins', '3 h', 'F1', 'horloge']] },
    { c: 'FP2', t: 'Permettre à la personne de lui redonner de l’énergie', m: ['energie', 'personne'], k: [['Repart pendant une coupure, même la nuit', 'oui', 'aucune', 'F0', 'pile'], ['Outil nécessaire', 'aucun', 'une pièce de monnaie', 'F2', 'tournevis']] },
    { c: 'FC1', t: 'Tenir dans une main', m: ['main'], k: [['Masse, énergie comprise', '100 g au plus', '130 g', 'F2', 'balance'], ['Diamètre de la poignée', '35 mm au plus', '40 mm', 'F1', 'diametre']] },
    { c: 'FC2', t: 'Résister à la pluie', m: ['pluie'], k: [['Temps d’arrosage après lequel elle marche encore', '5 min au moins', '2 min', 'F1', 'pluie']] },
    { c: 'FC3', t: 'Ne pas blesser la personne', m: ['securite'], k: [['Arête coupante', 'aucune', 'aucune', 'F0', 'arete']] },
    { c: 'FC4', t: 'Respecter le budget', m: ['budget'], k: [['Coût de fabrication', '6 € au plus', '8 €', 'F2', 'piece']] }
  ],
  /* résultat des duels du tri croisé : [gagnante, points, raison donnée par le groupe]. Totaux : FP1 10, FP2 5, FC1 2, FC2 0, FC4 3 */
  duels: {
    'FP1-FP2': ['FP1', 2, 'Sans lumière, l’énergie ne sert à rien. Mais une lampe vide au mauvais moment ne vaut guère mieux : 2 points, pas 3.'], 'FP1-FC1': ['FP1', 3, 'Une lampe un peu lourde rend service. Une lampe qui n’éclaire pas, non.'],
    'FP1-FC2': ['FP1', 3, 'Pendant une coupure, on reste surtout à l’intérieur.'], 'FP1-FC4': ['FP1', 2, 'Le client préfère payer un peu plus pour une lampe qui éclaire vraiment.'],
    'FP2-FC1': ['FP2', 2, 'Pouvoir la remettre en marche compte plus que quelques grammes.'], 'FP2-FC2': ['FP2', 2, 'Le cas arrive à chaque longue coupure, la pluie beaucoup moins souvent.'], 'FP2-FC4': ['FP2', 1, 'Court débat : les deux se valent presque.'],
    'FC1-FC2': ['FC1', 2, 'On la tient à chaque utilisation, on la mouille rarement.'], 'FC1-FC4': ['FC4', 1, 'Le client accepte une lampe un peu plus lourde si elle coûte moins.'], 'FC2-FC4': ['FC4', 2, 'La résistance à la pluie est utile, mais pas à n’importe quel prix.']
  },
  /* notes : 1 juste suffisant, 2 correct, 3 bien, 4 très bien ; chacune avec sa raison */
  solutions: [
    { t: 'Lampe à pile AA', i: 'lampe', n: { FP1: [3, 'Une lumière régulière pendant 5 h, mais pas la plus forte.'], FP2: [4, 'On change la pile en une minute, même la nuit. Il faut en garder une d’avance.'], FC1: [4, 'Un tube fin et une seule pile : 79 g.'], FC2: [3, 'Un joint à l’avant, un bouchon vissé à l’arrière.'], FC4: [4, 'Peu de pièces, et toutes simples.'] } },
    { t: 'Lampe à batterie USB', i: 'usb', n: { FP1: [4, 'La plus forte des trois.'], FP2: [1, 'Pendant une coupure, il faut une batterie externe déjà chargée, puis attendre. C’est juste suffisant.'], FC1: [4, 'Légère et fine.'], FC2: [3, 'La prise USB a besoin d’un cache.'], FC4: [2, 'Il faut payer la batterie et son circuit de charge.'] } },
    { t: 'Lampe à manivelle', i: 'manivelle', n: { FP1: [2, 'La lumière est faible, et il faut souvent s’arrêter pour tourner.'], FP2: [4, 'Jamais en panne : le bras suffit.'], FC1: [2, 'La manivelle et ses engrenages prennent de la place.'], FC2: [2, 'L’eau peut entrer par l’axe de la manivelle.'], FC4: [2, 'Beaucoup de petites pièces à assembler.'] } }
  ],
  /* nomenclature : [repère, nom, pièces du dessin, matière, masse en g, coût en €, fonction servie] */
  nomenclature: [
    [1, 'Bouchon avec ressort', ['bouchon', 'ressort'], 'Aluminium et acier', 10, .6, 'FP2'], [2, 'Pile AA', ['pile'], 'Achetée dans le commerce', 23, .4, 'FP2'],
    [3, 'Corps', ['corps'], 'Aluminium', 30, 1.3, 'FC1'], [4, 'Bouton', ['bouton'], 'Caoutchouc et cuivre', 2, .3, 'FP1'], [5, 'Module LED', ['led'], 'Acheté dans le commerce', 3, .7, 'FP1'],
    [6, 'Réflecteur', ['reflecteur'], 'Plastique argenté', 2, .4, 'FP1'], [7, 'Joint', ['joint'], 'Caoutchouc', 1, .2, 'FC2'], [8, 'Vitre', ['vitre'], 'Plastique transparent', 1, .3, 'FP1'], [9, 'Bague', ['bague'], 'Aluminium', 7, .4, 'FP1']
  ],
  gravure: .4,  // décor gravé sur le corps, compté avec FC1
  /* interfaces : [les deux pièces, cote, pièces du dessin, pourquoi]. Les cotes sont celles du dessin en coupe (coupe, dans outils-besoin.js), dans le même ordre. */
  jeux: [
    ['Bouchon et corps', 'filetage', ['bouchon', 'corps'], 'Il se visse à la main : on change la pile sans outil.'],
    ['Ressort et pile', 'écrasé de 4 mm', ['ressort', 'pile'], 'Le ressort pousse toujours un peu : le contact reste bon, même si on secoue la lampe.'],
    ['Pile et corps', '0,5 mm de jeu', ['pile', 'corps'], 'Une pile de 14,5 mm dans un tube de 15 mm : elle glisse sans ballotter.'],
    ['Joint et vitre', 'écrasé de 0,4 mm', ['joint', 'vitre'], 'La bague serre la vitre sur le joint : l’eau ne passe plus.'],
    ['Vitre et bague', '0,5 mm de jeu', ['vitre', 'bague'], 'Une vitre de 25 mm dans une bague de 25,5 mm : elle se pose à la main.']
  ],
  /* FAST de FP1 : groupes [fonction technique, nombre de lignes], puis lignes [sous-fonction, solution, pièce du dessin, la solution dans une phrase], du bouchon vers la vitre */
  fast: {
    fp: 'FP1 : éclairer une zone sombre',
    groupes: [['Fournir le courant', 3], ['Former un objet solide', 1], ['Produire et diriger la lumière', 3]],
    lignes: [
      ['Maintenir le contact avec la pile', 'Ressort', 'ressort', 'un ressort'], ['Garder de l’énergie en réserve', 'Pile AA', 'pile', 'une pile AA'], ['Laisser passer ou couper le courant', 'Bouton', 'bouton', 'un bouton'],
      ['Tenir toutes les pièces ensemble', 'Corps', 'corps', 'un corps'], ['Changer le courant en lumière', 'LED', 'led', 'une LED'], ['Envoyer la lumière vers l’avant', 'Réflecteur', 'reflecteur', 'un réflecteur'], ['Laisser sortir la lumière', 'Vitre', 'vitre', 'une vitre']
    ]
  }
};
