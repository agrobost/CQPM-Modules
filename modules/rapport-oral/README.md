# Rapport et oral

Cours en 10 chapitres et 44 sections : ce que la commission regarde, le choix du sujet, ce qu'il faut garder pendant le stage, le plan du rapport, les preuves, la présentation et les questions. S'y ajoutent une liste à emporter en stage, qui s'imprime sur deux pages, un rapport modèle de 34 pages à feuilleter, et un mémo. Le module couvre les six compétences du CQPM Concepteur modélisateur (MQ 1989 0056) du côté de la preuve : comment montrer qu'on les a.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/rapport-oral/
- **Ton** : tutoiement ; quelqu'un qui a déjà écrit un rapport et qui aide, jamais un examinateur
- **Origine** : écrit pour ce dépôt en décembre 2026, sans artefact claude.ai

Même fonctionnement que les trois autres modules de méthode, « Du besoin à la solution », « Planifier son projet » et « Qualité et éco-conception ». Ce sont des copies : aucun fichier n'est partagé.

## Un cours, pas un contrôle

- **Le texte explique tout.** Aucun QCM, aucun score. Les cases de la liste servent à préparer le stage, pas à noter l'élève.
- **Un dessin montre.** On peut y toucher pour voir un effet, jamais pour répondre à une question.
- **Un seul exemple, du besoin à l'oral** : l'étude du moteur de portail. Aucun objet, aucune entreprise ni aucun centre de formation pris dans la vie de l'équipe.
- **Ce qui dépend du centre est dit** : le référentiel ne fixe ni plan, ni nombre de pages, ni durée d'oral. La page renvoie l'élève aux consignes de son centre.

## Fichiers, dans l'ordre de chargement

| Fichier | Rôle |
|---|---|
| `index.html` | cadre de la page et styles, un bloc par partie du cours, presque pas de texte |
| `moteur.js` | **les données et les calculs de l'exemple** (`MOTEUR`) : vent, vis, fonctions, coûts, AMDEC, tâches, CO₂ |
| `dessins.js` | outils de dessin en SVG (`DES`) : texte mesuré, dessin qui suit la largeur |
| `images.js` | les petites images de 64 × 64 : `pic('carnet')` en renvoie une |
| `verin.js` | le vérin en coupe, avec ses dix repères, et l'implantation vue de dessus (`VERIN`) |
| `scenes.js` | les grands dessins (`SCENES`) : le portail, les papiers du stage, la chemise de l'accueil |
| `vignettes.js` | la grande illustration de chaque chapitre |
| `outils.js` | petites fonctions communes (`K`) et présentations sans sujet (`OUTILS`) |
| `pages.js` | **le rapport modèle** (`RAPPORT`) : 17 pages dessinées sur 34, et la visionneuse |
| `outils-1.js` à `outils-4.js` | les dessins des parties 1 à 4 |
| `cours-1.js` à `cours-4.js` | les textes des parties 1 à 4 (`CHAPITRES`) ; `PARTIES` est dans `cours-1.js` |
| `fin.js` | mémo, lexique, sources |
| `liste.js` | la page « La liste », à l'écran et à l'impression |
| `page.js` | adresses, accueil, chapitres, dernier chapitre lu |

Aucune bibliothèque. Un double-clic sur `index.html` suffit pour l'essayer.

## Couleurs

| Couleur | Sens, dans tous les dessins | Variables |
|---|---|---|
| Bleu | noter ; ce qui est écrit au stylo bleu est une note prise à la main | `--not*` |
| Magenta | photographier | `--pho*` |
| Ocre | demander | `--dem*` |
| Vert | faire valider ; tenu | `--val*` |
| Jaune | le moteur de portail et ses pièces | `--mot*` |
| Rouge | à éviter, niveau non tenu | `--no*` |
| Grenat | la chemise du dossier, les titres du rapport, les boutons ; aucun sens technique | `--che*`, `--acc` |

Un geste ne se reconnaît jamais à sa seule couleur : il porte toujours son icône et son nom. Les pages du rapport et les photos restent claires en thème sombre, car ce sont des feuilles de papier (classe `.clair`).

## L'exemple : le rapport de l'étude du moteur de portail

L'élève imaginaire est le concepteur de l'étude. Les chiffres sont ceux des trois autres modules de méthode, et doivent le rester.

| Quoi | Valeur | Module d'origine |
|---|---|---|
| Vent de 40 km/h, pour ouvrir | 75,6 Pa, 290 N, 290 N·m, 1 441 N, retenu 1 500 N | besoin-solution |
| Vent de 60 km/h, portail fermé | 3 243 N, retenu 3 300 N | besoin-solution |
| Vis Tr 20 × 4 et Tr 16 × 4 | 11,1 et 3,4 fois l'effort, pour 6 demandées ; 71 W | besoin-solution |
| Coût | 85, puis 93, puis 88 €, budget 90 € | besoin-solution, qualite-eco-conception |
| Planning | du 4 janvier au 14 avril 2027, promis le 19 avril ; 39 740 € sur 40 000 € | planifier-projet |
| Essai de sécurité | 392 N, puis 371 N, à 15 N près, pour 400 N | qualite-eco-conception |
| Bilan carbone | 76,5 kg de CO₂ équivalent | qualite-eco-conception |

| Nature | Quoi | Où |
|---|---|---|
| **Inventé pour le cours**, et la page le dit | le client, l'équipe, les dates, les coûts, les essais | `moteur.js`, `pages.js` |
| **Calculé** | efforts du vent, flambage, puissance, minutes de l'oral, erreur d'échelle d'une photo, arrondi d'un résultat | `moteur.js`, `outils-2.js` à `outils-4.js` |
| **Pris dans une source**, citée dans `SOURCES` | le référentiel, la longueur d'un rapport de BTS, le secret et le brevet, la taille des lettres d'une diapositive | `fin.js` |

**Si tu changes une valeur dans `moteur.js`, les dessins suivent, mais pas les phrases.** Cherche alors l'ancien nombre dans `cours-*.js` et `pages.js`.

## À garder tel quel

- Les identifiants des chapitres : `jury`, `sujet`, `stage`, `photos`, `secret`, `plan`, `page`, `preuves`, `oral`, `questions`. Chacun sert d'adresse (`#oral` = le chapitre, `#oral-3` = sa troisième section).
- L'ordre des sections : les pages du modèle et la liste renvoient à un numéro de section.
- Les adresses `#liste`, `#modele`, `#modele-21` (une page du rapport), `#memo`, `#lexique`, `#sources`.
- Les clés du navigateur `rapport-oral-progression` (le dernier chapitre ouvert, rien d'autre) et `rapport-oral-liste` (les cases cochées et les deux dates de stage). Le nom court de chaque case, dans `liste.js`, sert de clé.
- Les numéros des 34 pages du rapport : ils sont cités dans les chapitres.

## Pour modifier

- Un chapitre est un objet de `CHAPITRES` : `intro`, les sections `et`, puis `retenir` et `faire`. Une section : `t` titre, `h` texte, `o` nom du dessin, `s` son état, `plus` texte à déplier.
- Un dessin est une fonction `OUTILS.nom(boite, s)`. Elle peut renvoyer une fonction d'arrêt, appelée quand on quitte la page.
- `K.txt()` ajoute les espaces insécables dans le texte. Dans un dessin SVG, écris-les toi-même.
- Dans un style, vise les enfants directs (`.x>li>p`) : une page du rapport ou une petite image posée à l'intérieur hériterait sinon de la règle.
- La liste tient sur deux pages A4. Vérifie l'aperçu avant impression quand tu y ajoutes une ligne.
