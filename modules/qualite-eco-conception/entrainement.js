/* entrainement.js — mémo, lexique, normes, sources, et une petite page d'exercices facultatifs.
   EXERCICES : { t: titre, i: image, h: énoncé, sol: [la solution, étape par étape], ou: section du cours }. Rien n'est noté : l'énoncé, puis la solution à déplier. */
window.EXERCICES = [
{ t: 'Coter une panne', i: 'calcul', ou: 'amdec-4', h: '<p>Le crochet d’un palan peut casser. Gravité 4, fréquence 1, non-détection 3, sur les échelles du cours. La règle : on agit à partir de 16. Faut-il agir ?</p>', sol: ['Criticité : 4 × 1 × 3 = 12. C’est moins que 16.', 'Mais la gravité vaut 4 : une personne peut être blessée.', '<b>On agit quand même.</b> Dès que la gravité est au maximum, on ne regarde plus le produit.', 'Une action possible : contrôler le crochet à chaque visite. La non-détection passe de 3 à 1.'] },
{ t: 'Juger une correction', i: 'loupe', ou: 'corriger-5', h: '<p>Une pompe tombe en panne quand il fait très chaud. Premier été : 800 pompes, 20 jours de forte chaleur, 32 pannes. On corrige. Deuxième été : 1 000 pompes, 10 jours de forte chaleur, 15 pannes. La correction a-t-elle marché ?</p>', sol: ['Pannes par pompe et par jour chaud, premier été : 32 ÷ (800 × 20) = 0,002.', 'Attendu au deuxième été, sans correction : 0,002 × 1 000 × 10 = 20 pannes.', 'On en a compté 15. Le nombre a baissé de moitié par rapport à 32, mais seulement de 5 par rapport à l’attendu.', '<b>Rien ne prouve que la correction a marché.</b> Cinq pannes de moins peuvent tenir au hasard, et l’été était surtout plus doux. L’enquête n’est pas finie.'] },
{ t: 'Indice ou numéro ?', i: 'document', ou: 'tracer-4', h: '<p>Un couvercle est tenu par quatre vis, avec un entraxe de 60 mm. On passe à 64 mm, sur le couvercle et sur le boîtier. Nouvel indice, ou nouveau numéro ?</p>', sol: ['Nouveau couvercle sur ancien boîtier : les trous sont décalés de 2 mm de chaque côté, les vis ne passent pas.', 'Ancien couvercle sur nouveau boîtier : même problème dans l’autre sens.', 'Pas interchangeables, dans aucun des deux sens : <b>deux nouveaux numéros</b>, un pour le couvercle et un pour le boîtier.'] },
{ t: 'Choisir la matière d’un support', i: 'lingot', ou: 'reduire-3', h: '<p>Trois supports ont la même rigidité : 1,2 kg en acier, 0,5 kg en aluminium neuf, ou 0,5 kg en aluminium recyclé à 75 %. Lequel émet le moins à la fabrication de la matière ?</p>', sol: ['Acier : 1,2 × 2,211 = 2,7 kg de CO2e.', 'Aluminium neuf : 0,5 × 7,803 = 3,9 kg.', 'Aluminium recyclé à 75 % : facteur 0,25 × 7,803 + 0,75 × 0,562 = 2,37. Donc 0,5 × 2,37 = <b>1,2 kg</b>.', 'Le recyclé gagne. Il reste à vérifier sa résistance, et le poids peut compter si le support se déplace.'] },
{ t: 'Calculer une veille', i: 'energie', ou: 'bilan-3', h: '<p>Une cafetière reste branchée toute l’année et consomme 2 W en veille. Combien d’électricité en un an ? Combien de CO2e en France, à 0,0519 kg par kWh, puis en Pologne, à 0,589 ?</p>', sol: ['Une année compte 8 760 heures : 2 × 8 760 = 17 520 Wh, soit 17,5 kWh.', 'France : 17,5 × 0,0519 = <b>0,9 kg de CO2e</b>.', 'Pologne : 17,5 × 0,589 = <b>10,3 kg de CO2e</b>, onze fois plus.'] },
{ t: 'Réécrire une promesse', i: 'journal', ou: 'textes-6', h: '<p>Une étiquette annonce : « Perceuse éco-responsable, emballage 100 % naturel. » Que faut-il corriger ?</p>', sol: ['« Éco-responsable » est une promesse vague, qui couvre tout le produit. On l’enlève.', '« Naturel » ne se mesure pas. On dit la matière et sa part recyclée.', 'Une phrase possible : <b>« Emballage en carton, 90 % de fibres recyclées. Moteur et batterie remplaçables, pièces disponibles 10 ans. »</b>', 'Et on garde la preuve de chaque nombre dans le dossier.'] }
];

/* [nom, 'vig' | 'ann' | 'mix', état affiché, de quoi elle parle, ce qu'il faut citer] */
window.NORMES = [
['ISO 9001', 'vig', 'édition 2026', 'Système de management de la qualité : exigences. Nouvelle édition en septembre 2026.', 'Pour la conception : le paragraphe <b>8.3</b>. Les certificats de 2015 restent valables jusqu’en septembre 2029.'],
['ISO 9000', 'vig', 'édition 2026', 'Principes et vocabulaire de la qualité. Nouvelle édition en mai 2026.', 'Pour définir tes termes : qualité, exigence, vérification, validation.'],
['ISO 14001', 'vig', 'édition 2026', 'Système de management environnemental. Nouvelle édition en avril 2026. Citée par le référentiel.', 'Elle porte sur l’entreprise, pas sur le produit. Transition jusqu’en avril 2029.'],
['ISO/TR 14062', 'mix', 'retirée par l’ISO', 'Intégrer l’environnement dans la conception. Publiée en 2002, retirée le 8 octobre 2020. Citée par le référentiel.', 'La version XP ISO/TR 14062 reste affichée en vigueur par l’AFNOR. Appuie-toi sur la <b>NF EN IEC 62430</b>.'],
['NF EN IEC 62430', 'vig', 'en vigueur', 'Éco-conception : principes, exigences et recommandations. Décembre 2019.', 'La référence récente pour concevoir en pensant à toute la vie du produit.'],
['NF E01-005', 'ann', 'annulée', 'Produits mécaniques, méthode d’éco-conception.', 'Remplacée par la <b>NF EN 16524</b>.'],
['NF EN 16524', 'vig', 'en vigueur', 'Produits mécaniques : méthode pour réduire les impacts dès la conception. Novembre 2020.', 'La plus proche de ton métier.'],
['NF EN ISO 14040', 'vig', 'en vigueur', 'Analyse du cycle de vie : principes et cadre. Octobre 2006, complétée en 2020.', 'Avec l’ISO 14044, pour les quatre étapes de l’ACV et l’unité fonctionnelle.'],
['NF EN IEC 60812', 'vig', 'en vigueur', 'Analyse des modes de défaillance et de leurs effets, AMDE et AMDEC. Octobre 2018.', 'La norme de l’AMDEC. Elle laisse chaque équipe fixer ses échelles.'],
['NF EN 45554', 'vig', 'en vigueur', 'Évaluer l’aptitude à la réparation, au réemploi et à l’amélioration. Février 2020.', 'Pour justifier une note de réparabilité.'],
['NF E01-020', 'vig', 'en vigueur', 'Produits mécaniques : méthode d’évaluation de la réparabilité. Avril 2026.', 'L’adaptation de la NF EN 45554 à la mécanique.'],
['NF EN 12453+A1', 'vig', 'en vigueur', 'Portes et portails motorisés : sécurité à l’utilisation. Décembre 2021.', 'Pour l’effort sur un obstacle, dans l’exemple du cours.'],
['NF EN ISO 14253-1', 'vig', 'en vigueur', 'Règles pour déclarer une mesure conforme ou non conforme. Décembre 2017.', 'Pour la zone de doute autour d’une limite, chapitre 2.'],
['FD ISO 10007', 'vig', 'en vigueur', 'Lignes directrices pour la gestion de la configuration. Mai 2017.', 'Un guide pour les indices et la traçabilité, chapitre 6.']
];

/* [titre, texte, section du cours] ; l'image est celle du chapitre */
window.MEMO = [
['La qualité', '<p>L’aptitude à <b>satisfaire des exigences</b>. Ni moins, ni trop.</p><p>Quatre objectifs ensemble : qualité, coût, délai, environnement.</p>', 'qualite-3'],
['Les preuves', '<p><b>Revue</b> : avons-nous pensé à tout ?<br><b>Vérification</b> : le produit correspond-il au plan et au cahier des charges ?<br><b>Validation</b> : rend-il service au client ?</p><p>Une exigence, une preuve.</p>', 'preuves-1'],
['L’AMDEC', '<p>Fonction, défaillance, cause, effet, action.</p><p><b>Criticité = G × F × D</b></p><p>Gravité au maximum : on agit toujours.</p>', 'amdec-3'],
['L’enquête', '<p>C’est, ce n’est pas. Pareto. Ishikawa avec des faits. Essai qui déclenche la panne, puis la supprime.</p><p>Cinq <b>pourquoi</b>, cinq preuves.</p>', 'enquete-1'],
['La correction', '<p><b>PDCA</b> : prévoir, faire, vérifier, agir.</p><p><b>8D</b> : équipe, faits, protection, cause, action, application, prévention, clôture.</p><p>Comparer à conditions égales.</p>', 'corriger-2'],
['Les modifications', '<p>Interchangeable dans les deux sens : <b>nouvel indice</b>.<br>Sinon : <b>nouveau numéro</b>.</p><p>Demande, analyse d’impact, preuve, accord, numéro de série.</p>', 'tracer-4'],
['Le cycle de vie', '<p>Extraire, faire la matière, usiner, livrer, utiliser, entretenir, recycler.</p><p>Quatre milieux : <b>air, eau, sol, ressources</b>.</p><p>On compare pour le même service.</p>', 'cycle-1'],
['Le bilan', '<p>Matière : <b>masse × facteur</b><br>Usage : <b>puissance × durée × facteur du pays</b></p><p>On dit le pays, la durée, l’usage, et le doute.</p>', 'bilan-1'],
['Réduire', '<p>La roue à huit axes donne des idées. Le calcul les range.</p><p>Deux matières se comparent <b>à performance égale</b>.</p><p>Chercher ce qui monte ailleurs.</p>', 'reduire-1'],
['Faire durer', '<p>Impact par an = (impact fixe ÷ durée) + usage par an</p><p>La pièce la plus fragile doit se changer. Des vis, pas de colle.</p>', 'durer-1'],
['Les textes', '<p>La loi s’impose, la norme se choisit.</p><p>Pour chaque pièce : texte, exigence, date, conséquence.</p><p>Vérifier l’état d’une norme le jour où on la cite.</p>', 'textes-1'],
['La réponse au jury', '<ol><li>Le cadre</li><li>L’impact principal</li><li>Le doute</li><li>Les actions</li><li>Le revers</li></ol>', 'version-2-4']
];

window.LEXIQUE = [
['5 pourquoi', 'Méthode qui remonte de l’effet à la cause en demandant « pourquoi » à chaque réponse. En anglais : <i>5 whys</i>.'],
['8D', 'Rapport en huit étapes pour résoudre un problème et l’expliquer au client.'],
['Action corrective', 'Action qui supprime la cause d’un problème. En anglais : <i>corrective action</i>.'],
['ACV', 'Analyse du cycle de vie. En anglais : <i>life cycle assessment</i>, LCA.'],
['AMDEC', 'Analyse des modes de défaillance, de leurs effets et de leur criticité. En anglais : <i>FMEA</i> ou <i>FMECA</i>.'],
['Base Carbone', 'Base de données publique et gratuite de l’ADEME, avec les facteurs d’émission utilisés en France.'],
['Bilan simplifié', 'Calcul rapide du cycle de vie, avec quelques critères et des hypothèses écrites. Il suffit pour comparer des solutions.'],
['CO₂e', 'Équivalent CO2 : tous les gaz à effet de serre convertis en une seule unité. En anglais : <i>carbon footprint</i> pour le total.'],
['Conformité', 'Satisfaction d’une exigence. Le contraire est la non-conformité.'],
['Correction', 'Action qui traite l’effet, sans toucher à la cause : dépanner, trier, réparer.'],
['Criticité', 'Produit des trois notes de l’AMDEC : gravité, fréquence, non-détection.'],
['Défaillance', 'Une pièce ne remplit plus sa fonction. En anglais : <i>failure</i>.'],
['DEEE', 'Déchets d’équipements électriques et électroniques. En anglais : <i>WEEE</i>.'],
['Éco-conception', 'Concevoir en réduisant les impacts sur toute la vie du produit, à service égal. En anglais : <i>ecodesign</i>.'],
['Émergence', 'Différence entre le bruit ambiant avec l’appareil et sans l’appareil.'],
['Facteur d’émission', 'Quantité de CO2e émise pour un kilo de matière, un kilowattheure ou un kilomètre.'],
['Indice', 'Lettre ou chiffre qui change à chaque modification d’un plan. En anglais : <i>revision</i>.'],
['Interchangeable', 'Se dit de deux pièces que l’on peut échanger sans rien modifier autour.'],
['Ishikawa', 'Diagramme en arête de poisson qui range les causes possibles par familles.'],
['Pareto', 'Graphique qui range des familles de la plus grande à la plus petite, avec leur cumul.'],
['PDCA', 'Prévoir, faire, vérifier, agir. En anglais : <i>plan, do, check, act</i>.'],
['Pièce d’usure', 'Pièce prévue pour s’user avant les autres et être remplacée. En anglais : <i>wear part</i>.'],
['Réparabilité', 'Facilité avec laquelle un produit se remet en état. En anglais : <i>repairability</i>.'],
['Traçabilité', 'Possibilité de retrouver l’histoire d’un produit à partir de son numéro. En anglais : <i>traceability</i>.'],
['Transfert d’impact', 'Un impact baisse à un endroit et monte à un autre. En anglais : <i>burden shifting</i>.'],
['Unité fonctionnelle', 'Le service rendu, chiffré, qui sert de base pour comparer. En anglais : <i>functional unit</i>.'],
['Validation', 'Preuve que le produit convient à l’usage réel du client.'],
['Veille', 'État d’un appareil branché qui attend un ordre. En anglais : <i>standby</i>.'],
['Vérification', 'Preuve que ce qu’on a conçu respecte ce qui était écrit.']
];

window.SOURCES = [
['Référentiel du CQPM MQ 1989 0056', 'Compétence 5 : résultat attendu, méthodes, milieux et indicateurs cités. CPNEFP de la métallurgie, 6 juillet 2023.', ''],
['ADEME, Base Carbone', 'Facteurs d’émission des matières, de l’électricité française de 2024, des transports, des cartes électroniques et de la fin de vie des petits appareils, avec leurs incertitudes. Mise à jour du 2 décembre 2026.', 'https://data.ademe.fr/datasets/base-carboner'],
['Ember, repris par Our World in Data', 'CO2e par kilowattheure en Suède, en Europe, en Allemagne, en Chine et en Pologne, année 2025.', 'https://ourworldindata.org/grapher/carbon-intensity-electricity'],
['USGS, Rock-to-metal ratio', 'Roche déplacée par kilo de métal : 513 pour le cuivre, 9 pour le fer, 7 pour l’aluminium. N. Nassar et ses collègues, 2022.', 'https://pubs.usgs.gov/publication/70230801'],
['International Aluminium Institute', 'Environ 1,2 tonne de boue rouge par tonne d’alumine.', 'https://alustory.international-aluminium.org/?p=376'],
['ADEME, éco-conception', 'La roue et ses huit axes, avec 42 leviers.', 'https://agirpourlatransition.ademe.fr/entreprises/conseils/industrie/ecoconception/ameliorer'],
['ADEME, recyclage des métaux en France', 'Étude Deloitte, 2023 : tri des alliages, et perte des propriétés quand on les mélange.', 'https://presse.ademe.fr/wp-content/uploads/2024/03/Potentiel-amelioration-recyclage-metaux-France-rapport.pdf'],
['Gouvernement du Québec', 'Les quatre étapes de l’ACV et la définition de l’unité fonctionnelle, d’après l’ISO 14040.', 'https://mrnf.gouv.qc.ca/wp-content/uploads/Annexe-A-Methodologie-analyse-cycle-vie-ACV.pdf'],
['ISO', 'Publication de l’ISO 9001:2026.', 'https://www.iso.org/news/2026/09/ISO9001-2026'],
['ISO', 'Publication de l’ISO 14001:2026.', 'https://www.iso.org/fr/contents/news/2026/04/iso-14001-2026-published.html'],
['ISO', 'Retrait de l’ISO/TR 14062 le 8 octobre 2020.', 'https://www.iso.org/standard/33020.html'],
['Boutique AFNOR', 'État des normes NF E01-005, NF E01-020, NF EN 16524, NF EN 45554, NF EN 12453, NF EN ISO 14040, NF EN ISO 14253-1 et FD ISO 10007.', 'https://www.boutique.afnor.org/'],
['Règlement (UE) 2023/826', 'Veille et arrêt des appareils électriques. Les portails motorisés sont cités à l’annexe II.', 'https://eur-lex.europa.eu/eli/reg/2023/826/oj/eng'],
['Directive déléguée (UE) 2025/2364', 'Plomb dans les alliages de cuivre : dérogation de 4 % jusqu’au 30 juin 2027.', 'https://eur-lex.europa.eu/eli/dir_del/2025/2364/oj/eng'],
['Commission européenne, ESPR', 'Règlement (UE) 2024/1781. Plus de 80 % des impacts d’un produit se décident à la conception.', 'https://environment.ec.europa.eu/strategy/circular-economy/ecodesign-sustainable-products-regulation_en'],
['Ministère de la Transition écologique, allégations', 'Directive (UE) 2024/825 : ce qui est interdit depuis le 27 septembre 2026, et l’état de la loi française en octobre 2026.', 'https://www.ecologie.gouv.fr/politiques-publiques/renforcement-lencadrement-allegations-environnementales-effets-directive'],
['Ministère de la Transition écologique, DEEE', 'La filière des déchets électriques et électroniques.', 'https://www.ecologie.gouv.fr/politiques-publiques/equipements-electriques-electroniques-deee'],
['Code de la santé publique, article R. 1336-7', 'Émergence permise : 5 dB(A) le jour, 3 la nuit, plus un terme selon la durée du bruit. Texte lu dans l’article d’un cabinet d’avocats, septembre 2026. À vérifier sur Légifrance avant de le citer.', 'https://kohenavocats.fr/2026/09/24/decibels-autorises-bruit-voisin-emergence-mesure-juge-2026/'],
['Somfy, notice SGS 500', 'Un moteur de portail du commerce : 4,5 W en veille.', 'https://service.somfy.com/downloads/fr_v5/noticesgs_500-600.pdf'],
['Nice, notice Wingo WG4024', 'Un vérin du commerce, pour comparer : 1 500 N, 0,018 m/s, 85 W, IP44.', 'https://manualslib.mx/manual/162539/Nice-4024.html?page=6'],
['NASA, coût des erreurs', 'J. Stecklein et ses collègues, 2004 : ce que coûte une erreur selon l’étape où on la trouve.', 'https://ntrs.nasa.gov/citations/20100036670'],
['M. Barsalou, 2022', 'La nouvelle AMDEC de l’automobile et sa priorité d’action, dans Management and Production Engineering Review.', 'https://journals.pan.pl//Content/125641/PDF/6_833_int.pdf'],
['Firgelli, vérins au froid', 'Pourquoi un vérin électrique demande plus de courant quand il gèle.', 'https://www.firgelliauto.com/blogs/news/why-linear-actuators-draw-more-current-in-cold-temperatures'],
['The Engineering ToolBox', 'Coefficients de dilatation du bronze, de l’acier et de l’aluminium.', 'https://www.engineeringtoolbox.com/linear-expansion-coefficients-d_95.html'],
['Exemple du moteur de portail', 'Inventé pour le cours : le fabricant, les masses, les distances, les coûts, les notes de l’AMDEC, les retours du premier hiver, les mesures au froid, les niveaux de bruit et les durées de vie. Le reste vient des sources ci-dessus, ou d’un calcul montré.', '']
];
