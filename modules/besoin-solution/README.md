# Du besoin à la solution

Cours en 11 chapitres et 39 étapes sur l'analyse fonctionnelle, le cahier des charges et le choix d'une solution, avec un outil à manipuler à chaque étape, puis 14 exercices corrigés, un quiz de 21 questions, un mémo et une feuille « Mon projet » à remplir. Il couvre les compétences 1, 2 et 3 du CQPM Concepteur modélisateur (MQ 1989 0056).

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/besoin-solution/
- **Ton** : tutoiement, une étape = une idée = un écran
- **Origine** : écrit pour ce dépôt en décembre 2026, sans artefact claude.ai

Ce module sert aussi de **modèle** pour les prochains modules de méthode : voir « Reprendre ce modèle » à la fin.

## Fichiers, dans l'ordre de chargement

| Fichier | Rôle |
|---|---|
| `index.html` | cadre de la page et styles, presque pas de texte |
| `exemple.js` | **les données de l'exemple** (`EXEMPLE`) : milieux, fonctions, tri croisé, solutions notées, volumes, nomenclature |
| `reducteur.js` | le réducteur en vue éclatée animée, dessiné en canvas 2D aux vraies cotes (`Reducteur`) |
| `outils.js` | outils qui ne connaissent pas le sujet (`OUTILS`) : trier, cartes, choisir, corriger, nombre, ordonner, tableau |
| `outils-besoin.js` | outils propres au sujet : pieuvre, FAST, tri croisé, matrice de choix, TRIZ, brevet, valeur… |
| `cours.js` | les 3 parties (`PARTIES`) et les 11 chapitres (`CHAPITRES`), avec les preuves à mettre dans le dossier |
| `entrainement.js` | exercices, quiz, mémo, lexique, normes, sources |
| `projet.js` | la feuille « Mon projet » |
| `page.js` | adresses, accueil, étapes, exercices, quiz, progression |

Aucune bibliothèque. Un double-clic sur `index.html` suffit pour l'essayer.

## Couleurs

| Couleur | Sens | Variable |
|---|---|---|
| Rose | besoin, milieux extérieurs | `--be` |
| Bleu | fonction principale, FP | `--fp` |
| Ambre | fonction contrainte, FC | `--fc` |
| Violet | solution, pièce du produit | `--so` |
| Vert citron | fond et repères de la page, aucun sens technique | `--citron` |

Un bouton dont les réponses n'ont pas ce sens (exigence, option, brevet, marque…) reste noir. Le vert et le rouge disent juste ou faux, toujours avec un signe.

## Notations

FP1, FP2 : fonctions principales. FC1 à FC4 : fonctions contraintes. F0 à F3 : flexibilité, de nulle à forte. **F n'est pas une force ici.** Le poids d'une fonction est son importance dans le tri croisé, pas une masse.

## Réel ou inventé

L'exemple suivi est le [réducteur cycloïdal 11:1](../reducteur-cycloidal/README.md), un projet d'impression 3D. Deux sortes de données, à ne jamais mélanger :

- **Réel** : cotes, pièces, jeux et réglages, relevés dans le module `reducteur-cycloidal`. Les volumes de matière sont calculés sur sa maquette 3D (pièces pleines). La page affiche « Vrai réducteur ».
- **Inventé** : le centre de formation, le besoin, les niveaux demandés, les votes et les notes. La page affiche « Inventé pour le cours ». Le prix de 26 €/kg est une hypothèse, réglable.

Si une cote change dans `reducteur-cycloidal`, reprends-la dans `exemple.js` et `reducteur.js`.

## À garder tel quel

- Les identifiants des chapitres : `besoin`, `bete-a-cornes`, `pieuvre`, `criteres`, `fast`, `cahier`, `idees`, `brevets`, `valeur`, `choix`, `avant-projet`. Chacun sert d'adresse (`#pieuvre-3` = chapitre pieuvre, étape 3), de clé de progression et de clé de preuve.
- Les adresses `#exercices`, `#exercice-<n>`, `#quiz`, `#mon-projet`, `#memo`, `#lexique`, `#normes`, `#sources`.
- Les clés du navigateur `besoin-solution-progression` et `besoin-solution-projet`.
- L'ordre des preuves (`dossier`) d'un chapitre : la feuille « Mon projet » retient leur position. Ajoute les nouvelles à la fin.

## Pour modifier

- Une étape est un objet de `CHAPITRES` : `t` titre, `h` texte, `o` nom de l'outil, `s` état de l'outil, `plus` texte à déplier.
- Le tri croisé (`duels`) et les notes (`solutions`) sont dans `exemple.js`. Les poids et les moyennes se calculent tout seuls. Les textes qui les commentent, eux, sont écrits à la main : relis `choix-2`, `choix-3`, `valeur-2` et `avant-projet-4`.
- Dans le quiz, la bonne réponse est écrite en premier et la page mélange.
- L'état des normes (`NORMES`) porte sa date de vérification. Revérifie sur la boutique AFNOR avant d'y toucher, et change la date.
- Pour contrôler le dessin du réducteur, tape `Reducteur.controle()` dans la console : le jeu entre le disque et les colonnes doit rester à 0,25 mm.
- L'AMDEC n'a volontairement qu'une étape (`fast-3`) : elle appartient à la compétence 5.

## Reprendre ce modèle

Pour un nouveau module de méthode :

1. Copie le dossier sous son nouveau nom, puis suis « Ajouter un module » dans [AGENTS.md](../../AGENTS.md#ajouter-un-module).
2. **Garde** `outils.js` et `page.js`. Ce sont des copies : chaque module a la sienne, on ne partage aucun fichier. Dans `page.js`, change la clé `CLE`, le titre et le grand dessin de l'accueil (`HEROS`).
3. **Réécris** `exemple.js`, `cours.js` et `entrainement.js`. Remplace `outils-besoin.js` par les outils du nouveau sujet. Retire `reducteur.js` et `projet.js` s'ils ne servent pas.
4. **Choisis d'autres couleurs** : une par notion du sujet, écrites dans la fiche avant de commencer. Change aussi la couleur de fond, pour qu'on reconnaisse le module.
5. Ce qui fait la méthode : trois à cinq étapes par chapitre, un outil qui réagit à chaque étape, un seul exemple suivi du début à la fin, une étiquette sur ce qui est inventé, une source datée pour chaque norme, et la liste des preuves pour le dossier en fin de chapitre.
