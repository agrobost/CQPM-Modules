/* entrainement.js — mémo, lexique, normes, sources, et une petite page d'exercices facultatifs.
   EXERCICES : { t: titre, i: image, h: énoncé, sol: [la solution, étape par étape], ou: section du cours }. Rien n'est noté : l'énoncé, puis la solution à déplier. */
window.EXERCICES = [
{ t: 'De la charge à la date', i: 'sablier', ou: 'durees-2', h: '<p>Une tâche demande 6 jours de travail. La personne y consacre 60 % de son temps. Elle commence le lundi 11 janvier 2027. Trouve le jour de fin.</p>', sol: ['Durée : 6 ÷ 0,6 = <b>10 jours ouvrés</b>.', 'Du lundi 11 au vendredi 15 janvier : 5 jours. Du lundi 18 au vendredi 22 : 5 autres.', 'La tâche finit le <b>vendredi 22 janvier</b>.'] },
{ t: 'Trois estimations', i: 'de', ou: 'durees-3', h: '<p>Une tâche dure 4 jours si tout va bien, 6 jours le plus souvent, et 14 jours si tout va mal. Calcule la durée à retenir et l’écart type.</p>', sol: ['Durée : (4 + 4 × 6 + 14) ÷ 6 = 42 ÷ 6 = <b>7 jours</b>.', 'Écart type : (14 − 4) ÷ 6 = <b>1,7 jour</b>.', 'On retient un jour de plus que la durée la plus probable, parce que le mauvais cas est loin.'] },
{ t: 'Un petit réseau', i: 'pert', ou: 'pert-3', h: '<p>Trouve la durée du projet, les marges totales et le chemin critique.</p><table class="mini-t"><thead><tr><th>Tâche</th><th>Durée</th><th>Attend</th></tr></thead><tbody><tr><td>A</td><td>3</td><td>rien</td></tr><tr><td>B</td><td>5</td><td>A</td></tr><tr><td>C</td><td>2</td><td>A</td></tr><tr><td>D</td><td>4</td><td>B, C</td></tr><tr><td>E</td><td>3</td><td>C</td></tr><tr><td>F</td><td>2</td><td>D, E</td></tr></tbody></table>', sol: ['Aller : A finit à 3, B à 8, C à 5. D attend B et C, donc 8, et finit à 12. E finit à 8. F attend D et E, donc 12, et finit à <b>14</b>.', 'Retour : F commence au plus tard à 12, D à 8, E à 9, B à 3. C doit finir avant 8 et avant 9 : on garde 8, donc elle commence au plus tard à 6. A commence à 0 : le compte est bon.', 'Marges totales : <b>C : 3 jours, E : 4 jours</b>, zéro pour les autres.', 'Chemin critique : <b>A, B, D, F</b>.'] },
{ t: 'Payer pour aller plus vite', i: 'budget', ou: 'derive-3', h: '<p>Dans le réseau de l’exercice précédent, on propose de payer 600 € pour que B passe de 5 jours à 1 jour. Calcule combien le projet gagne vraiment.</p>', sol: ['Avec B à 1 jour, le chemin A, B, D, F fait 3 + 1 + 4 + 2 = 10 jours.', 'Mais le chemin A, C, D, F fait toujours 3 + 2 + 4 + 2 = <b>11 jours</b>. C’est lui qui commande maintenant.', 'Le projet passe de 14 à 11 jours : on gagne <b>3 jours, pas 4</b>. Demander 2 jours pour B suffit, et coûte sans doute moins cher.'] },
{ t: 'Lire une valeur acquise', i: 'courbes', ou: 'suivi-4', h: '<p>Un projet a un budget de 10 000 €. À mi-parcours, la valeur prévue est de 6 000 €, la valeur acquise de 5 000 €, et on a dépensé 5 500 €. Calcule les deux écarts, puis le coût final si le dérapage continue.</p>', sol: ['Écart de coût : 5 000 − 5 500 = <b>−500 €</b>. Le travail fait a coûté trop cher.', 'Écart de délai : 5 000 − 6 000 = <b>−1 000 €</b>. On a fait moins de travail que prévu.', 'Coût final : 10 000 × 5 500 ÷ 5 000 = <b>11 000 €</b>.', 'Pour savoir de combien de jours la fin recule, il faut regarder le chemin critique.'] }
];

/* l'état des normes, vérifié sur les boutiques AFNOR et ISO le 29 décembre 2026 : [nom, sujet, état, adresse] */
const AF = 'https://www.boutique.afnor.org/en-gb/standard/';
window.NORMES = { note: 'Le référentiel ne cite aucune norme pour le planning. Celles-ci servent à appuyer ton vocabulaire. État vérifié le 29 décembre 2026 sur les sites de l’AFNOR et de l’ISO : contrôle-le avant de remettre ton rapport.', L: [
  ['NF X50-115', 'Management de projet, présentation générale. Décembre 2017.', '<b>En vigueur.</b> Remplace le FD X50-115 de 2001.', AF + 'nf-x50115/project-and-program-management-general-presentation/fa187995/79918'],
  ['FD X50-138', 'Management des délais : organisation, planification, coordination. Avril 2006.', '<b>En vigueur.</b> C’est le plus proche de ce module.', AF + 'fd-x50138/project-management-timerelated-management-organisation-planing-coordination/fa135774/27249'],
  ['FD X50-137', 'Management des coûts. Avril 2006.', '<b>En vigueur.</b>', 'https://www.boutique.afnor.org/standard/fd-x50-137/project-management-cost-management/article/657111/fa135773'],
  ['FD X50-117', 'Management des risques d’un projet. Avril 2003.', '<b>Annulé.</b> Ne plus le citer.', AF + 'fd-x50117/project-management-risk-management-management-of-the-risks-of-a-project/fa122238/21433'],
  ['NF ISO 21502', 'Lignes directrices sur le management de projet. Juin 2021.', '<b>En vigueur.</b>', AF + 'nf-iso-21502/project-programme-and-portfolio-management-guidance-on-project-management/fa200315/237994'],
  ['ISO 21511', 'Organigramme des tâches (<i>WBS</i>). Mai 2018.', '<b>En vigueur.</b>', AF + 'iso-215112018/work-breakdown-structures-for-project-and-programme-management/xs130679/128838'],
  ['ISO 21508', 'Valeur acquise. Deuxième édition, février 2026.', '<b>En vigueur.</b> L’édition de 2018 est annulée.', 'https://www.iso.org/fr/standard/87899.html']
] };

/* [titre, texte, section du cours] ; l'image est celle du chapitre */
window.MEMO = [
['Les mots', '<p><b>Charge</b> : du travail.<br><b>Durée</b> : du temps de calendrier.<br><b>Délai</b> : de l’attente.<br><b>Jalon</b> : un instant, une décision.</p>', 'promesse-2'],
['Organigramme des tâches', '<p>Projet, lots, tâches. 100 % du travail, pilotage compris.</p><p>Chaque tâche : <b>un résultat, un responsable, un budget</b>. Relu par l’équipe.</p>', 'taches-1'],
['Durées', '<p><b>durée = charge ÷ disponibilité</b></p><p>Trois estimations : (o + 4 m + p) ÷ 6<br>Écart type : (p − o) ÷ 6</p>', 'durees-2'],
['Budget', '<p><b>jours de travail × tarif + achats</b></p><p>Trop cher : on change le travail, pas le chiffre.</p>', 'budget-1'],
['Antériorités', '<p>De quoi ai-je besoin pour commencer ? On écrit l’antécédent <b>immédiat</b>.</p><p>À chercher : le lien en trop, la boucle, le bout perdu.</p>', 'ordre-2'],
['PERT', '<p>Aller : le <b>plus grand</b>, puis + durée.<br>Retour : le <b>plus petit</b>, puis − durée.</p><p>Marge totale = début tard − début tôt.<br>Chemin critique : le plus long, marge nulle.</p>', 'pert-3'],
['Gantt', '<p>Longueur = durée. Place = date.</p><p>Une page, un vrai calendrier, les jalons, la légende, la version.</p>', 'gantt-2'],
['Réserve et risques', '<p><b>probabilité × jours perdus</b>, puis la somme.</p><p>La réserve se place à la fin, et tout le monde la voit.</p>', 'charge-3'],
['Suivi', '<p>On demande le <b>reste à faire</b>.</p><p>Écart de coût = acquis − dépensé<br>Écart de délai = acquis − prévu<br>Coût final = budget × dépensé ÷ acquis</p><p>Et la qualité, fonction par fonction.</p>', 'suivi-1'],
['Revue de projet', '<p>Avant : agendas, salle, ordre du jour, tableau de bord.<br>Pendant : des faits, puis des décisions.<br>Après : une page, <b>qui, quoi, pour quand</b>.</p>', 'revues-3'],
['Dérive', '<ol><li>Alerter : fait, effet, solutions, demande.</li><li>Agir sur le chemin critique.</li><li>Faire valider.</li><li>Changer la version, garder l’ancienne.</li></ol>', 'derive-2']
];

window.LEXIQUE = [
['Antécédent', 'Tâche dont le résultat est nécessaire pour commencer la suivante. On dit aussi « prédécesseur ».'],
['Au plus tôt, au plus tard', 'Première et dernière date possibles d’une tâche, sans repousser la fin du projet.'],
['Avancement', 'Part du travail déjà faite. Se calcule avec le reste à faire.'],
['Charge', 'Quantité de travail, en heures ou en jours de travail. On dit aussi « effort ».'],
['Chemin critique', 'Le plus long chemin du réseau. Il donne la durée du projet. En anglais, <i>critical path</i>.'],
['Chevauchement', 'Commencer une tâche avant la fin de la précédente.'],
['Coût réel', 'Argent dépensé pour le travail fait. Ancien sigle : CRTE.'],
['Délai', 'Temps d’attente avant d’obtenir quelque chose, sans y travailler.'],
['Disponibilité', 'Part de son temps qu’une personne donne vraiment au projet.'],
['Durée', 'Nombre de jours ouvrés entre le début et la fin d’une tâche.'],
['Gantt', 'Planning en barres sur un calendrier.'],
['Indice de coût, indice de délai', 'Valeur acquise divisée par le coût réel, ou par la valeur prévue. Sous 1, on dérape. En anglais, <i>CPI</i> et <i>SPI</i>.'],
['Jalon', 'Instant où l’on vérifie un livrable et où l’on décide. En anglais, <i>milestone</i>.'],
['Jour ouvré', 'Jour réellement travaillé dans l’entreprise. À ne pas confondre avec le jour ouvrable, qui compte aussi le samedi.'],
['Lissage', 'Déplacer une tâche dans sa marge pour alléger une semaine trop pleine.'],
['Livrable', 'Résultat vérifiable d’une tâche ou d’un lot.'],
['Lot', 'Groupe de tâches qui mène à un résultat important.'],
['Marge libre', 'Glissement possible sans gêner la tâche suivante.'],
['Marge totale', 'Glissement possible sans repousser la fin du projet.'],
['Nivellement', 'Mettre deux tâches l’une après l’autre parce qu’une personne ne peut pas faire les deux, quitte à finir plus tard.'],
['Organigramme des tâches', 'Arbre qui découpe tout le travail du projet. En anglais, <i>WBS</i>.'],
['PERT', '<i>Program Evaluation and Review Technique</i>. Réseau des tâches et de leurs liens, avec trois estimations de durée.'],
['Plan de charge', 'Travail demandé à chaque personne, semaine par semaine.'],
['Planning de référence', 'La version validée, qu’on ne modifie plus. Elle sert à mesurer les écarts. En anglais, <i>baseline</i>.'],
['RACI', 'Tableau des rôles : réalise, approuve, consulté, informé.'],
['Reste à faire', 'Travail ou jours encore nécessaires pour finir une tâche.'],
['Réserve', 'Jours et euros gardés pour les risques, à la fin du projet.'],
['Rétroplanning', 'Planning calculé en partant de la date de fin.'],
['Revue de projet', 'Réunion où l’on compare le projet à ses objectifs, et où l’on décide.'],
['Tâche fictive', 'Flèche en pointillé, de durée nulle, qui montre un lien dans un réseau dessiné avec des étapes.'],
['Valeur acquise', 'Budget du travail vraiment fait. Ancien sigle : CBTE.'],
['Valeur prévue', 'Budget du travail qui devait être fait à cette date. Ancien sigle : CBTP.']
];

/* [nom, ce qu'on y a pris, adresse] */
window.SOURCES = [
['MQ 1989 0056', 'Référentiel du CQPM Concepteur modélisateur, 6 juillet 2023 : méthode et résultats attendus des compétences 5 et 6.', ''],
['Planification et ordonnancement', 'Université de Constantine : potentiel-étapes, potentiel-tâches, tâche fictive, marge totale et marge libre.', 'https://fac.umc.edu.dz/ista/pdf/cours/PLANIFICATION_et_Ordonnancement-2.pdf'],
['PERT', 'Origine de la méthode (1958, publiée en 1959) et formule des trois estimations.', 'https://en.wikipedia.org/wiki/PERT'],
['Project network models, past, present, future', 'Project Management Institute : la place de Bernard Roy et de sa « méthode des potentiels ».', 'https://www.pmi.org/learning/library/project-network-models-past-present-future-5685'],
['PERT 21', 'Trietsch et Baker : pourquoi le PERT classique est trop optimiste quand plusieurs chemins se rejoignent.', 'https://faculty.tuck.dartmouth.edu/images/uploads/faculty/principles-sequencing-scheduling/PERT21.pdf'],
['Diagramme de Gantt', 'Henry Gantt, entre 1910 et 1915, et Karol Adamiecki dès 1896.', 'https://en.wikipedia.org/wiki/Gantt_chart'],
['Exploring the planning fallacy', 'Buehler, Griffin et Ross, 1994 : les étudiants et leur mémoire, 33,9 jours prévus et 55,5 jours réels en moyenne.', 'https://bear.warrington.ufl.edu/brenner/mar7588/Papers/buehler-et-al-1994.pdf'],
['The Mythical Man-Month', 'Frederick Brooks, 1975 : ajouter du monde à un projet en retard le retarde encore plus.', ''],
['Règle des 90-90', 'Tom Cargill, Bell Labs, citée par Jon Bentley en 1985.', ''],
['La valeur acquise', 'IUT de Caen : CBTP, CBTE, CRTE, écarts et indices.', 'https://iutcaen.unicaen.fr/dokuc3/_media/departement_info/personnels/pb/r3.10/valeur_acquise.pdf'],
['Jours fériés 2027', 'WebLex. Le lundi de Pâques tombe le 29 mars.', 'https://www.weblex.fr/chiffres-cles/date-des-jours-feries-annee-2027'],
['Moteur de portail', 'Le produit, ses fonctions et ses niveaux viennent du module « Du besoin à la solution ». L’étude, l’équipe, les durées, les tarifs et les incidents sont inventés pour ce cours.', '']
];
