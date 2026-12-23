/* entrainement.js — mémo, lexique, normes, sources, et une petite page d'exercices facultatifs.
   EXERCICES : { t: titre, i: image, h: énoncé, sol: [la solution, étape par étape], ou: section du cours }. Rien n'est noté : l'énoncé, puis la solution à déplier. */
window.EXERCICES = [
{ t: 'Trouver le besoin', i: 'velo', ou: 'besoin-1', h: '<p>Un atelier de vélos demande : « Il nous faut un pied avec un vérin électrique. » Quel besoin peut se cacher derrière ?</p>', sol: ['Le pied électrique est une solution. On demande pourquoi : « Pour monter le vélo à hauteur. »', 'Pourquoi ? « Pour travailler debout. » Pourquoi ? « Parce qu’on a mal au dos à force de se pencher. »', 'Le besoin : <b>réparer un vélo sans se faire mal au dos</b>. Un crochet au plafond ou un établi plus haut y répondent aussi.'] },
{ t: 'Écrire une bête à cornes', i: 'sac', ou: 'bete-a-cornes-1', h: '<p>Écris les trois réponses de la bête à cornes pour un <b>sac à dos</b>.</p>', sol: ['À qui ? À la personne qui se déplace.', 'Sur quoi ? Sur ses affaires. Pas sur les bretelles : ce sont des pièces du sac.', 'Dans quel but ? <b>Transporter ses affaires en gardant les mains libres.</b>'] },
{ t: 'Calculer un prix accepté', i: 'chariot', ou: 'criteres-2', h: '<p>Un chariot doit peser 12 kg au plus, limite 15 kg, avec un taux d’échange de 2 € par kg. Le client accepte 90 € à 12 kg. Quel prix accepte-t-il pour un chariot de 13,5 kg ?</p>', sol: ['13,5 kg reste sous la limite de 15 kg : on peut négocier.', 'Dépassement : 13,5 − 12 = 1,5 kg.', 'Baisse du prix : 1,5 × 2 = 3 €. Prix accepté : 90 − 3 = <b>87 €</b>.'] },
{ t: 'Calculer un poids', i: 'balance', ou: 'cahier-3', h: '<p>Après un tri croisé, FP1 a 9 points, FC1 en a 5, FC2 en a 4 et FC3 en a 2. Quel est le poids de FC1 ?</p>', sol: ['Total : 9 + 5 + 4 + 2 = 20 points.', 'FC1 : 5 ÷ 20 × 100 = <b>25 %</b>.', 'Contrôle : 45 + 25 + 20 + 10 = 100 %.'] },
{ t: 'Calculer une note', i: 'calcul', ou: 'choix-2', h: '<p>Trois critères ont pour poids 5, 3 et 2. Une solution reçoit les notes 4, 2 et 3. Quelle est sa note finale ?</p>', sol: ['Notes multipliées par les poids : 4 × 5 + 2 × 3 + 3 × 2 = 20 + 6 + 6 = 32.', 'Somme des poids : 5 + 3 + 2 = 10.', 'Note finale : 32 ÷ 10 = <b>3,2 sur 4</b>.'] }
];

/* [nom, 'vig' | 'ann' | 'mix', état affiché, de quoi elle parle, ce qu'il faut citer, citée par le référentiel pour ce module] */
window.NORMES = [
['NF X50-100', 'ann', 'annulée', 'Analyse fonctionnelle, caractéristiques fondamentales. Dernière édition : novembre 2011.', 'L’AFNOR n’indique pas de remplaçante. Appuie-toi sur NF EN 12973 et NF EN 1325.', 1],
['NF X50-151', 'ann', 'annulée', 'Expression du besoin et cahier des charges fonctionnel. Dernière édition : septembre 2007.', 'Remplacée par <b>NF EN 16271</b> en février 2013.', 1],
['NF EN 16271', 'vig', 'en vigueur', 'Expression fonctionnelle du besoin et cahier des charges fonctionnel. Février 2013.', 'C’est <b>la</b> norme à citer pour ton cahier des charges.', 1],
['FD X50-101', 'vig', 'en vigueur', 'L’analyse fonctionnelle, outil interdisciplinaire de compétitivité. Décembre 1995.', 'C’est un fascicule de documentation : un guide, pas une norme.', 1],
['NF EN 1325-1', 'ann', 'annulée', 'Vocabulaire de l’analyse de la valeur et de l’analyse fonctionnelle. Novembre 1996.', 'Remplacée par <b>NF EN 1325</b>, avril 2014.', 1],
['ISO/TR 14062', 'mix', 'retirée par l’ISO', 'Intégrer l’environnement dans la conception. Publiée en 2002, retirée le 8 octobre 2020.', 'La version française XP ISO/TR 14062 reste affichée en vigueur par l’AFNOR. Plus récente sur ce sujet : <b>NF EN IEC 62430</b>, décembre 2019.', 1],
['NF EN 1325', 'vig', 'en vigueur', 'Management par la valeur : vocabulaire. Avril 2014.', 'Pour définir tes termes.', 0],
['NF EN 12973', 'vig', 'en vigueur', 'Management par la valeur. Janvier 2020.', 'Pour la démarche générale et ses outils.', 0],
['NF X50-152', 'vig', 'en vigueur', 'Analyse de la valeur, caractéristiques fondamentales. Septembre 2007.', 'Pour l’analyse de la valeur.', 0],
['NF EN IEC 62430', 'vig', 'en vigueur', 'Éco-conception : principes, exigences et recommandations. Décembre 2019.', 'Pour l’éco-conception, traitée avec la compétence&nbsp;5.', 0]
];

/* [titre, texte, section du cours] ; l'image est celle du chapitre */
window.MEMO = [
['Bête à cornes', '<ol><li>À qui rend-il service ?</li><li>Sur quoi agit-il ?</li><li>Dans quel but ?</li></ol><p>Contrôle : pourquoi le besoin existe, ce qui peut le faire disparaître ou évoluer.</p>', 'bete-a-cornes-1'],
['Pieuvre', '<p><b class="code fp">FP</b> relie <b>deux</b> milieux à travers le produit.</p><p><b class="code fc">FC</b> relie le produit à <b>un seul</b> milieu.</p><p>Une par phase de vie.</p>', 'pieuvre-2'],
['Écrire une fonction', '<p><b>Verbe à l’infinitif + complément.</b></p><p>Jamais de pièce, de matière ni de cote.</p>', 'pieuvre-4'],
['Caractériser', '<p><b>Critère</b> : ce qu’on mesure.<br><b>Niveau</b> : la valeur attendue.<br><b>Flexibilité</b> : F0 impératif, F1 faible, F2 moyenne, F3 forte.</p><p>Limite d’acceptation, taux d’échange.</p>', 'criteres-1'],
['FAST', '<p>Vers la droite : <b>comment ?</b><br>Vers la gauche : <b>pourquoi ?</b></p><p>Fonction de service, fonctions techniques, solutions.</p>', 'fast-1'],
['Cahier des charges', '<p>Contexte, besoin, cadre, fonctions, règles, options, validation.</p><p>Il dit <b>quoi</b>, jamais <b>comment</b>. Norme : NF EN 16271.</p>', 'cahier-1'],
['Tri croisé', '<p>Poids = points de la fonction ÷ total des points × 100</p><p>Duel : 1 un peu, 2 nettement, 3 beaucoup.</p>', 'cahier-3'],
['Créativité', '<p><b>Brainstorming</b> : produire, puis juger.<br><b>Tableau morphologique</b> : une solution par fonction, on multiplie.<br><b>TRIZ</b> : trouver la contradiction, essayer les 40 principes.</p>', 'idees-1'],
['Protections', '<p>Brevet : 20 ans.<br>Certificat d’utilité : 10 ans.<br>Marque : 10 ans, renouvelable.<br>Dessin ou modèle : 5 à 25 ans.</p><p>Pas de publication avant le dépôt.</p>', 'brevets-1'],
['Analyse de la valeur', '<p>Valeur = service rendu comparé au coût.</p><p>Chercher les fonctions peu importantes qui coûtent beaucoup.</p>', 'valeur-2'],
['Matrice de choix', '<p>Note = somme des (note × poids) ÷ somme des poids</p><p>Éliminer d’abord ce qui rate une exigence F0.</p>', 'choix-2'],
['Avant-projet', '<p>Architecture, nomenclature, composants, coût, risques.</p><p>Exigences en face des résultats, avec ce qui reste à prouver.</p>', 'avant-projet-1']
];

window.LEXIQUE = [
['AMDEC', 'Analyse des modes de défaillance, de leurs effets et de leur criticité. On cherche ce qui peut casser avant que ça casse.'],
['Analyse de la valeur', 'Méthode qui compare ce qu’une fonction apporte à ce qu’elle coûte.'],
['APTE', 'Méthode française d’analyse du besoin. Elle a donné la bête à cornes et la pieuvre.'],
['Avant-projet', 'Étape où une ou plusieurs solutions existent en esquisses ou en maquette, avant la conception détaillée.'],
['Besoin', 'Ce qui manque à quelqu’un, ou ce qu’il désire. Il existe sans le produit.'],
['Bête à cornes', 'Schéma qui répond à trois questions : à qui le produit rend service, sur quoi il agit, dans quel but.'],
['CdCF', 'Cahier des charges fonctionnel : le document qui exprime le besoin en fonctions.'],
['Contradiction', 'Dans TRIZ, situation où améliorer un point en dégrade un autre.'],
['Critère d’appréciation', 'Ce qu’on mesure ou observe pour juger si une fonction est remplie.'],
['Donneur d’ordre', 'La personne ou l’entreprise qui commande et qui paie.'],
['FAST', 'De l’anglais Function Analysis System Technique. Diagramme qui relie les fonctions aux solutions.'],
['Flexibilité', 'Marge de négociation sur un niveau, de F0 (nulle) à F3 (forte).'],
['Fonction contrainte', 'Condition que le produit doit respecter vis-à-vis d’un milieu extérieur.'],
['Fonction de service', 'Action attendue du produit par l’utilisateur.'],
['Fonction principale', 'Fonction qui relie deux milieux à travers le produit. Sa raison d’être.'],
['Fonction technique', 'Action interne au produit, au service d’une fonction de service.'],
['Interface', 'Endroit où deux pièces se touchent.'],
['Jeu', 'Petit espace laissé entre deux pièces pour qu’elles se montent ou bougent.'],
['Limite d’acceptation', 'Valeur au-delà de laquelle le client considère le besoin non satisfait.'],
['Matière d’œuvre', 'Ce que le produit transforme, déplace ou change : une pièce, de l’eau, une zone sombre, une information.'],
['Milieu extérieur', 'Personne, objet ou règle en relation avec le produit, et qui n’en fait pas partie.'],
['Niveau', 'Valeur attendue pour un critère.'],
['Nomenclature', 'Liste des pièces d’un ensemble : repère, nom, quantité, matière.'],
['Pieuvre', 'Schéma qui place le produit au centre et relie les milieux extérieurs par des fonctions.'],
['Revendications', 'Partie d’un brevet qui définit exactement ce qui est protégé.'],
['Taux d’échange', 'Variation de prix acceptée par le client quand un niveau change.'],
['TRIZ', 'Méthode d’invention russe, tirée de l’étude des brevets : contradictions et 40 principes.'],
['Variante', 'Autre solution proposée pour le même besoin.']
];

window.SOURCES = [
['Référentiel du CQPM MQ 1989 0056', 'Compétences 1, 2 et 3 : résultats attendus, méthodes et documents cités. CPNEFP de la métallurgie, 6 juillet 2023.', ''],
['Boutique AFNOR', 'État des normes NF X50-100, NF X50-151, NF X50-152, NF EN 16271, NF EN 1325, NF EN 12973, NF EN IEC 62430, FD X50-101 et XP ISO/TR 14062.', 'https://www.boutique.afnor.org/fr-fr/norme/nf-en-16271/management-par-la-valeur-expression-fonctionnelle-du-besoin-et-cahier-des-charges-fonctionnel/fa164075/1322'],
['ISO', 'Retrait de l’ISO/TR 14062 le 8 octobre 2020.', 'https://www.iso.org/standard/33020.html'],
['Éduscol STI', 'Analyse fonctionnelle du besoin : fonctions de service, critères, classes de flexibilité F0 à F3, phases de vie.', 'https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/ressources/pedagogiques/7197/7197-analyse-fonctionnelle-du-besoin-ensps.pdf'],
['Éduscol STI', 'Liste des 40 principes de TRIZ.', 'https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/ressources/pedagogiques/6513/6513-annexe-liste-des-40-principes-de-triz-ensps.pdf'],
['INPI', 'Nouveauté d’une invention et durée du certificat d’utilité.', 'https://www.inpi.fr/node/166'],
['Direction générale des Entreprises', 'Durée des brevets, marques, dessins et modèles.', 'https://www.entreprises.gouv.fr/espace-entreprises/s-informer-sur-la-reglementation/la-propriete-industrielle'],
['Energizer', 'Fiche technique de la pile alcaline AA E91 : taille et masse. L’énergie de 2 Wh est une hypothèse du cours, pas une valeur de cette fiche.', 'https://data.energizer.com/pdfs/E91_Max_NA.pdf'],
['Wikipédia en anglais, « Flashlight »', 'Brevet américain n° 617 592 de David Misell, accordé le 10 janvier 1899.', 'https://en.wikipedia.org/wiki/Flashlight'],
['Exemple de la lampe de poche', 'Inventé pour le cours : le client, les niveaux demandés, les votes, les notes, les masses, les cotes et les coûts. La fiche de la pile est la seule donnée réelle.', '']
];
