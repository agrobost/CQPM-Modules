# Planifier son projet

Cours en 11 chapitres et 56 sections : découper une étude, estimer les durées et le budget, construire le réseau PERT et le Gantt, puis suivre, animer les revues et réagir quand le planning glisse. Chaque section explique une idée et la montre sur un schéma, souvent à manipuler. Il couvre la compétence 6 du CQPM Concepteur modélisateur (MQ 1989 0056), et la partie de la compétence 5 qui parle des tâches, des responsables et du budget. S'y ajoutent un mémo, une page « Mon planning » qui calcule le réseau de l'élève, et 5 exercices facultatifs.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/planifier-projet/
- **Ton** : tutoiement ; un collègue qui explique, jamais un examinateur
- **Origine** : écrit pour ce dépôt en décembre 2026, sans artefact claude.ai

Même fonctionnement que le module « Du besoin à la solution », dont il reprend la méthode et le moteur de portail. Ce sont des copies : aucun fichier n'est partagé.

## Un cours, pas un contrôle

- **Le texte explique tout.** Aucun QCM, aucun quiz, aucun score, aucune coche de réussite.
- **Un schéma montre.** On peut y toucher pour voir un effet, jamais pour répondre à une question.
- **Les exercices restent à part**, peu nombreux, avec leur solution à déplier. Rien n'est noté ni enregistré.
- **Un seul exemple, du départ à la livraison** : l'étude du moteur de portail. Aucun objet pris dans les projets de l'équipe.

## Fichiers, dans l'ordre de chargement

| Fichier | Rôle |
|---|---|
| `index.html` | cadre de la page et styles, presque pas de texte |
| `calcul.js` | **tous les calculs**, sans dessin (`CALCUL`) : réseau, marges, chemins, calendrier, tirages au hasard |
| `etude.js` | **l'étude suivie dans le cours** (`ETUDE`) : équipe, 17 tâches, coûts, jalons, risques, incidents, décisions |
| `dessins.js` | outils de dessin en SVG (`DES`) : texte mesuré, liens, dessin qui suit la largeur |
| `images.js` | les petites images de 64 × 64 : `pic('calendrier')` en renvoie une |
| `verin.js` | le moteur de portail, en coupe et vu de dessus (`VERIN`) |
| `vignettes.js` | la grande illustration de chaque chapitre |
| `diagrammes.js` | l'organigramme des tâches, le réseau PERT et le Gantt (`DIA`) |
| `outils.js` | petites fonctions communes (`K`) et présentations sans sujet (`OUTILS`) |
| `outils-decouper.js` | les schémas des chapitres 1 à 4 |
| `outils-planifier.js` | les schémas des chapitres 5 à 8 |
| `outils-piloter.js` | les schémas des chapitres 9 à 11 |
| `cours.js` | les 3 parties (`PARTIES`) et les 11 chapitres (`CHAPITRES`) |
| `entrainement.js` | mémo, lexique, normes, sources, exercices |
| `planning.js` | la page « Mon planning » |
| `page.js` | adresses, accueil, chapitres, dernier chapitre lu |

Aucune bibliothèque. Un double-clic sur `index.html` suffit pour l'essayer.

## Couleurs

| Couleur | Sens, dans tous les schémas | Variables |
|---|---|---|
| Bleu | une tâche | `--tac*` |
| Corail | le chemin critique, et ce qui repousse la fin | `--cri*` |
| Hachures grises | une marge : du temps libre, pas du travail | `--mar*` |
| Vert | fait, validé, réserve du projet, date promise | `--fai*` |
| Ocre | de l'argent | `--arg*` |
| Losange noir (blanc en thème sombre) | un jalon | `.jn` |
| Vert sapin | haut de page et boutons, aucun sens technique | `--tete` |

Le jaune est réservé au moteur de portail et à ses pièces. Une tâche critique se reconnaît aussi sans la couleur : cadre épais dans le réseau, barre pleine dans le Gantt.

## Notations

- **Les jours sont des jours ouvrés écoulés** depuis le départ : 0 est le premier matin, 5 est le soir du cinquième jour. Une tâche qui commence « à 20 » commence donc le matin du jour 21. Cette convention évite tous les « plus un ».
- **Les tâches portent une lettre**, de A à T, sans I, J ni O : on les confond avec 1, avec les jalons J1 à J5, et avec 0.
- Dans une case du réseau : début au plus tôt, durée, fin au plus tôt en haut ; début au plus tard, marge totale, fin au plus tard en bas.
- Trois durées estimées : o (si tout va bien), m (la plus probable), p (si tout va mal).
- Les liens s'écrivent FD, DD, FF, comme dans les logiciels, avec un décalage en jours.

## L'exemple : l'étude du moteur de portail

Départ le lundi 4 janvier 2027, date promise le lundi 19 avril 2027 (jour 75), 40 000 €.

| Moment | Fin prévue | Chemin critique |
|---|---|---|
| Planning de référence | jour 70, 37 500 € et 2 500 € de réserve | A B C E F G K M R S T |
| Jour 40, le 26 février | jour 74 | A B C E L R S T |
| Après la revue : transport express et usinage en deux lots | jour 70 | A B C E L R S T |
| À la livraison, après la fuite | jour 72, 39 740 € | A B C E L R S T |

| Nature | Quoi | Où |
|---|---|---|
| **Inventé pour le cours**, et la page le dit | le client, l'équipe, les durées, les charges, les tarifs, les achats, les risques, les incidents | `etude.js` |
| **Pris dans le module « Du besoin à la solution »** | le vérin, ses fonctions, ses niveaux, 1 500 N, 90 € de fabrication, 70 000 manœuvres | `verin.js`, `outils-piloter.js`, `cours.js` |
| **Pris dans une source**, citée dans `SOURCES` | méthode PERT, formule des trois estimations, étude sur l'optimisme, valeur acquise, jours fériés, normes | `entrainement.js` |
| **Calculé** | dates, marges, chemins, budgets, plan de charge, valeur acquise, chances de tenir la date, effet de chaque décision | `calcul.js` et `etude.js` |

**Si tu changes une durée, un lien ou un coût, tous les schémas suivent, mais pas les phrases.** Relis alors les chapitres `ordre` à `derive` dans `cours.js`, les textes sous les schémas et le bilan : beaucoup citent un nombre écrit à la main.

Les tirages au hasard (4 000) partent toujours de la même graine : le résultat est le même à chaque visite.

## À garder tel quel

- Les identifiants des chapitres : `promesse`, `taches`, `durees`, `budget`, `ordre`, `pert`, `gantt`, `charge`, `suivi`, `revues`, `derive`. Chacun sert d'adresse (`#pert` = le chapitre, `#pert-3` = sa troisième section).
- Les adresses `#mon-planning`, `#memo`, `#lexique`, `#normes`, `#sources`, `#exercices`.
- Les clés du navigateur `planifier-projet-progression` (le dernier chapitre ouvert, rien d'autre) et `planifier-projet-planning` (les tâches de l'élève).
- Les valeurs du moteur de portail : elles doivent rester égales à celles du module « Du besoin à la solution ».

## Pour modifier

- Un chapitre est un objet de `CHAPITRES` : `intro`, les sections `et`, puis `retenir` et `dossier`. Une section : `t` titre, `h` texte, `o` nom du schéma, `s` son état, `plus` texte à déplier.
- Un schéma est une fonction `OUTILS.nom(boite, s)`. Il se redessine quand la largeur change : passe par `DES.toile`, et vérifie à 390 px.
- `diagrammes.js` ne calcule rien. Une date fausse se corrige dans `calcul.js` ou `etude.js`, jamais dans le dessin.
- L'état des normes (`NORMES`) porte sa date de vérification. Revérifie sur les sites de l'AFNOR et de l'ISO avant d'y toucher, et change la date.
- Les images des membres de l'équipe varient : écris « le concepteur » ou « cette personne », sans supposer il ou elle.
