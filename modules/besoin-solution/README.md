# Du besoin à la solution

Cours en 11 chapitres et 58 sections sur l'analyse fonctionnelle, le cahier des charges et le choix d'une solution. Chaque section explique une idée et la montre sur un schéma, souvent à manipuler. Il couvre les compétences 1, 2 et 3 du CQPM Concepteur modélisateur (MQ 1989 0056). S'y ajoutent un mémo, une feuille « Mon projet » à remplir et une petite page de 8 exercices facultatifs.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/besoin-solution/
- **Ton** : tutoiement ; un collègue qui explique, jamais un examinateur
- **Origine** : écrit pour ce dépôt en décembre 2026, sans artefact claude.ai

Ce module sert aussi de **modèle** pour les prochains modules de méthode : voir « Reprendre ce modèle » à la fin.

## Un cours, pas un contrôle

C'est la demande d'origine, à respecter dans toute modification :

- **Le texte explique tout.** Aucun QCM, aucun quiz, aucune phrase à classer, aucun score, aucune coche de réussite dans le cours.
- **Un schéma montre.** On peut y toucher pour voir un effet, jamais pour répondre à une question. Il a déjà du sens avant qu'on y touche.
- **Les exercices restent à part**, dans une seule page, peu nombreux, avec leur solution à déplier. Rien n'y est noté ni enregistré, et rien n'y renvoie comme à une étape obligatoire.
- **L'exemple suivi est un vrai produit mécanique**, avec des efforts, des calculs et des choix qu'on peut défendre devant un jury : le moteur de portail, du premier chapitre au dernier. Le cours explique le mécanisme avant de s'en servir. Un objet du quotidien (parapluie, cafetière, chaise) reste bienvenu pour une comparaison courte.
- **Aucun objet pris dans un autre module** ni dans les projets de l'équipe.

## Fichiers, dans l'ordre de chargement

| Fichier | Rôle |
|---|---|
| `index.html` | cadre de la page et styles, presque pas de texte |
| `portail.js` | **les calculs du moteur de portail** (`PORTAIL`) : implantation, efforts, calcul des vis, fonctions, solutions, arbres du FAST |
| `dessins.js` | outils de dessin en SVG (`DES`) : texte mesuré, trait de croquis, dessin qui suit la largeur |
| `images.js` | les petites images de 64 × 64 (`PIC`) des objets et des personnes : `pic('velo')` en renvoie une |
| `pieces.js` | les pièces mécaniques (`pic3`, cases de 120 × 80), les images du portail, et le vérin (`VERIN`) : en coupe, et vu de dessus sur le portail |
| `vignettes.js` | la grande illustration de chaque chapitre, reprise au sommaire et dans le mémo (`VIGNETTES`) |
| `diagrammes.js` | la bête à cornes et la pieuvre (`DIA`) |
| `outils.js` | présentations qui ne connaissent pas le sujet (`OUTILS`) : comparer, blocs, reecrire, tableau |
| `exemple.js` | **ce que l'étude a décidé** (`EXEMPLE`) : milieux, critères, tri croisé, solutions notées, nomenclature, interfaces, coûts |
| `outils-besoin.js` | les schémas des chapitres 1 à 4 et 6 : besoin, matière d'œuvre, critères, cahier des charges, tri croisé, seuil de rentabilité |
| `outils-solution.js` | les schémas des chapitres 7 à 11 : tri des idées, tableau morphologique, brevet, valeur, matrice, implantation, coupe et jeux |
| `outils-fast.js` | les schémas du chapitre 5, le FAST : arbres, effort du vent, choix de la vis, FAST retenu, schéma cinématique, AMDEC |
| `cours.js` | les 3 parties (`PARTIES`) et les 11 chapitres (`CHAPITRES`) |
| `entrainement.js` | exercices facultatifs, mémo, lexique, normes, sources |
| `projet.js` | la feuille « Mon projet » |
| `page.js` | adresses, accueil, chapitres, dernier chapitre lu |

Aucune bibliothèque. Un double-clic sur `index.html` suffit pour l'essayer.

## Couleurs

| Couleur | Sens | Variables |
|---|---|---|
| Jaune | le produit, ses pièces, la solution | `--amb-*`, texte `--so` |
| Bleu | fonction principale FP, fonctions techniques, et les milieux qu'une FP relie | `--fp`, `--blu-*` |
| Gris | fonction contrainte FC, et les milieux qu'elle touche | `--fc`, `--gri-*` |
| Vert | besoin, but à atteindre | `--be`, `--ver-*` |
| Bleu nuit | fond des titres et boutons, aucun sens technique | `--nuit` |

Le vert et le rouge disent aussi « convient » ou « ne convient pas », toujours avec un signe. Dans les images, un objet jaune est toujours le vérin ou une de ses pièces : les autres objets sont bleus, métal, pierre ou bois. Seule la lumière des phares est jaune aussi, sur l'accueil et les illustrations de nuit.

## Dessins

- Tout est en SVG, écrit dans le code : aucune image à télécharger, et le trait suit le thème clair ou sombre.
- Chaque idée a son image, et chaque chapitre son illustration. Un objet se dessine dans `images.js` (case de 64 × 64), une pièce mécanique dans `pieces.js` (case de 120 × 80), avec les mêmes dégradés (`g-j` jaune, `g-m` métal, `g-b` bleu…) et le même trait.
- Dans un schéma, une matière coupée garde ses hachures : passe le dessin par `VERIN.mat`, qui remplace les noms de matière par les bons motifs. Sans lui, la pièce sort en noir.
- Les diagrammes se recalculent selon la largeur : `toile` redessine quand la place change, et `texte` coupe les lignes pour rester dans sa forme. Rien ne doit toucher un texte.
- La bête à cornes garde un trait « à la main » léger. La pieuvre et le FAST ont un trait net.

## Notations

FP1, FP2 : fonctions principales. FC1 à FC5 : fonctions contraintes. F0 à F3 : flexibilité, de nulle à forte. **F n'est pas une force ici** : dans le chapitre du FAST, un effort s'écrit en toutes lettres, « Vent » ou « Vérin », sans lettre F. Le poids d'une fonction est son importance dans le tri croisé, pas une masse.

## L'exemple : un moteur de portail

Un vérin électrique ouvre un vantail de 2 m. Le cours le suit de la première phrase du client au dossier d'avant-projet.

| Nature | Quoi | Où |
|---|---|---|
| **Inventé pour le cours**, et la page le dit | le client, le relevé des gestes, les niveaux demandés, l'implantation, les votes, les notes, les coûts, les quantités, l'AMDEC | `exemple.js`, `portail.js` |
| **Pris dans une source**, citée dans `SOURCES` | frottement, fond de filet et marge au flambage, forme d'une plaque face au vent, effort de choc admis, indices IP, charges des roulements, brevet EP 1 503 019, normes | `entrainement.js` |
| **Calculé** | course, bras de levier, effort du vent, vis, puissance, poids, moyennes, seuils | `portail.js` et les schémas |

Les calculs viennent de `D.geo`, `D.vent` et `D.vis`, et les dessins lisent les mêmes cotes. Si tu changes une entrée, relis les textes qui la commentent dans `cours.js`, `portail.js` et `entrainement.js` : ils sont écrits à la main.

Un autre module peut reprendre ce moteur de portail comme exemple. Il en fait une copie, et garde les mêmes valeurs.

## À garder tel quel

- Les identifiants des chapitres : `besoin`, `bete-a-cornes`, `pieuvre`, `criteres`, `fast`, `cahier`, `idees`, `brevets`, `valeur`, `choix`, `avant-projet`. Chacun sert d'adresse (`#pieuvre` = le chapitre, `#pieuvre-3` = sa troisième section) et de clé dans « Mon projet ».
- Les adresses `#exercices`, `#mon-projet`, `#memo`, `#lexique`, `#normes`, `#sources`.
- Les clés du navigateur `besoin-solution-progression` (le dernier chapitre ouvert, rien d'autre) et `besoin-solution-projet`.
- L'ordre de la liste `dossier` d'un chapitre : la feuille « Mon projet » retient les positions. Ajoute les nouvelles lignes à la fin.

## Pour modifier

- Un chapitre est un objet de `CHAPITRES` : `intro`, les sections `et`, puis `retenir` et `dossier`. Une section : `t` titre, `h` texte, `o` nom du schéma, `s` son état, `plus` texte à déplier.
- Les votes (`duels`), les notes (`solutions`) et les coûts (`nomenclature`) sont dans `exemple.js`. Les poids, les moyennes et les parts se calculent tout seuls. Les textes qui les commentent, eux, sont écrits à la main : relis les chapitres `cahier`, `valeur`, `choix` et `avant-projet`.
- Le vérin est dessiné une seule fois en coupe et une seule fois vu de dessus, dans `VERIN`. Les interfaces (`interfaces`, dans `exemple.js`) suivent les repères de la coupe, de gauche à droite : déplace les deux ensemble.
- L'état des normes (`NORMES`) porte sa date de vérification. Revérifie sur la boutique AFNOR avant d'y toucher, et change la date.
- Une solution du FAST est une ligne de `sol` dans `portail.js` (nom, raison), et un arbre une entrée de `fast`. Dans une branche, 1 = retenue, 0 = écartée, 2 = en option. Chaque solution a son dessin du même nom dans `pieces.js`.
- L'AMDEC n'a volontairement qu'une section (`fast-11`) : elle appartient à la compétence 5.

## Reprendre ce modèle

Pour un nouveau module de méthode :

1. Copie le dossier sous son nouveau nom, puis suis « Ajouter un module » dans [AGENTS.md](../../AGENTS.md#ajouter-un-module).
2. **Garde** `outils.js`, `page.js`, `dessins.js` et les images de `images.js` qui te servent. Ce sont des copies : chaque module a la sienne, on ne partage aucun fichier. Dans `page.js`, change la clé `CLE`, le titre et le grand dessin de l'accueil (`heros`).
3. **Réécris** `exemple.js`, `cours.js` et `entrainement.js`. Remplace `portail.js`, `pieces.js`, `vignettes.js`, `diagrammes.js` et les trois autres `outils-*.js` par les calculs et les dessins du nouveau sujet : une illustration par chapitre, et l'objet étudié dessiné, pas seulement nommé. Retire `projet.js` s'il ne sert pas.
4. **Choisis un autre produit mécanique** comme exemple, qu'on trouve dans le commerce, sans rapport avec les projets de l'équipe, et assez riche pour des calculs et de vrais choix. S'il est inventé, dis-le.
5. **Choisis d'autres couleurs** : une par notion du sujet, écrites dans la fiche avant de commencer. Change aussi le bleu nuit des titres, pour qu'on reconnaisse le module.
6. **Suis « Un cours, pas un contrôle »** ci-dessus : c'est ce qui fait la méthode, avec quatre à six sections par chapitre, un seul exemple suivi du début à la fin, une source datée pour chaque norme, « À retenir » et « Pour ton rapport » en fin de chapitre.
