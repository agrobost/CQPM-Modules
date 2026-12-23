# Du besoin à la solution

Cours en 11 chapitres et 51 sections sur l'analyse fonctionnelle, le cahier des charges et le choix d'une solution. Chaque section explique une idée et la montre sur un schéma, souvent à manipuler. Il couvre les compétences 1, 2 et 3 du CQPM Concepteur modélisateur (MQ 1989 0056). S'y ajoutent un mémo, une feuille « Mon projet » à remplir et une petite page de 5 exercices facultatifs.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/besoin-solution/
- **Ton** : tutoiement ; un collègue qui explique, jamais un examinateur
- **Origine** : écrit pour ce dépôt en décembre 2026, sans artefact claude.ai

Ce module sert aussi de **modèle** pour les prochains modules de méthode : voir « Reprendre ce modèle » à la fin.

## Un cours, pas un contrôle

C'est la demande d'origine, à respecter dans toute modification :

- **Le texte explique tout.** Aucun QCM, aucun quiz, aucune phrase à classer, aucun score, aucune coche de réussite dans le cours.
- **Un schéma montre.** On peut y toucher pour voir un effet, jamais pour répondre à une question. Il a déjà du sens avant qu'on y touche.
- **Les exercices restent à part**, dans une seule page, peu nombreux, avec leur solution à déplier. Rien n'y est noté ni enregistré, et rien n'y renvoie comme à une étape obligatoire.
- **L'exemple suivi est un vrai produit mécanique**, avec des efforts, des calculs et des choix qu'on peut défendre devant un jury : le moteur de portail. Le cours explique le mécanisme avant de s'en servir. Un objet du quotidien (parapluie, cafetière, chaise) reste bienvenu pour une comparaison courte.
- **Aucun objet pris dans un autre module** ni dans les projets de l'équipe.

## Fichiers, dans l'ordre de chargement

| Fichier | Rôle |
|---|---|
| `index.html` | cadre de la page et styles, presque pas de texte |
| `exemple.js` | **les données de l'exemple** (`EXEMPLE`) : milieux, fonctions, tri croisé, solutions notées, nomenclature, coûts |
| `portail.js` | **les données du moteur de portail** (`PORTAIL`) : implantation, efforts, calcul des vis, fonctions, solutions, arbres du FAST |
| `dessins.js` | outils de dessin en SVG (`DES`) et la lampe de poche en pièces (`LampeSVG`) : assemblée ou éclatée |
| `images.js` | 82 petites images de 64 × 64 (`PIC`) : `pic('bougie')` en renvoie une |
| `pieces.js` | les pièces mécaniques (`pic3`, cases de 120 × 80) et le vérin (`VERIN`) : en coupe, et vu de dessus sur le portail |
| `vignettes.js` | la grande illustration de chaque chapitre, reprise au sommaire et dans le mémo (`VIGNETTES`) |
| `diagrammes.js` | les trois diagrammes de la méthode (`DIA`) : bête à cornes, pieuvre, FAST ; et la lampe éclatée avec ses repères |
| `outils.js` | présentations qui ne connaissent pas le sujet (`OUTILS`) : comparer, blocs, reecrire, tableau |
| `outils-besoin.js` | les schémas des autres chapitres : tri croisé, balance, tableau morphologique, lampe en coupe, matrice de choix, valeur… |
| `outils-fast.js` | les schémas du chapitre du FAST : arbres, effort du vent, choix de la vis, FAST retenu, schéma cinématique, AMDEC |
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

Le vert et le rouge disent aussi « convient » ou « ne convient pas », toujours avec un signe. Dans les images, un objet jaune est toujours une lampe ou une pièce de lampe : les autres objets sont bleus, métal, bois ou carton.

## Dessins

- Tout est en SVG, écrit dans le code : aucune image à télécharger, et le trait suit le thème clair ou sombre.
- Chaque idée a son image, et chaque chapitre son illustration. Une nouvelle image se dessine dans `images.js`, dans une case de 64 × 64, avec les mêmes dégradés (`g-j` jaune, `g-m` métal, `g-b` bleu…) et le même trait.
- Les diagrammes se recalculent selon la largeur : `toile` redessine quand la place change, et `texte` coupe les lignes pour rester dans sa forme. Rien ne doit toucher un texte.
- La bête à cornes garde un trait « à la main » léger. La pieuvre et le FAST ont un trait net.

## Notations

FP1, FP2 : fonctions principales. FC1 à FC5 : fonctions contraintes. F0 à F3 : flexibilité, de nulle à forte. **F n'est pas une force ici** : dans le chapitre du FAST, un effort s'écrit en toutes lettres, « Vent » ou « Vérin », sans lettre F. Le poids d'une fonction est son importance dans le tri croisé, pas une masse.

## Deux exemples, pendant le changement

Le chapitre `fast` étudie un moteur de portail. Les dix autres suivent encore une lampe de poche, qui sera remplacée par le moteur de portail.

**Le moteur de portail.** Le client, les niveaux demandés, l'implantation et les notes de l'AMDEC sont inventés, et la page le dit. Les coefficients et les limites viennent de sources citées dans `SOURCES` : frottement, fond de filet et marge au flambage, forme d'une plaque face au vent, effort de choc admis. Tous les résultats se calculent dans `portail.js` (`D.geo`, `D.vent`, `D.vis`), et les dessins lisent les mêmes cotes. Si tu changes une entrée, relis les textes de `cours.js` et de `portail.js` qui la commentent.

**La lampe de poche.** L'objet suivi est une lampe de poche à une pile AA, pour les coupures de courant. **Tout est inventé pour le cours** : le client, les niveaux demandés, les votes, les notes, les masses, les cotes et les coûts. La page le dit au chapitre 1 et sous chaque schéma chiffré.

Deux exceptions, avec leur source dans `SOURCES` : la taille et la masse de la pile AA, et la date du brevet de 1899. L'énergie de 2 Wh par pile est une hypothèse, écrite comme telle.

## À garder tel quel

- Les identifiants des chapitres : `besoin`, `bete-a-cornes`, `pieuvre`, `criteres`, `fast`, `cahier`, `idees`, `brevets`, `valeur`, `choix`, `avant-projet`. Chacun sert d'adresse (`#pieuvre` = le chapitre, `#pieuvre-3` = sa troisième section) et de clé dans « Mon projet ».
- Les adresses `#exercices`, `#mon-projet`, `#memo`, `#lexique`, `#normes`, `#sources`.
- Les clés du navigateur `besoin-solution-progression` (le dernier chapitre ouvert, rien d'autre) et `besoin-solution-projet`.
- L'ordre de la liste `dossier` d'un chapitre : la feuille « Mon projet » retient les positions. Ajoute les nouvelles lignes à la fin.

## Pour modifier

- Un chapitre est un objet de `CHAPITRES` : `intro`, les sections `et`, puis `retenir` et `dossier`. Une section : `t` titre, `h` texte, `o` nom du schéma, `s` son état, `plus` texte à déplier.
- Les votes (`duels`), les notes (`solutions`) et les coûts (`nomenclature`) sont dans `exemple.js`. Les poids, les moyennes et les parts se calculent tout seuls. Les textes qui les commentent, eux, sont écrits à la main : relis `cahier-3`, `valeur-2`, `choix-2`, `choix-3`, `avant-projet-1`, `avant-projet-3` et `avant-projet-4`.
- Les cotes de la lampe sont dessinées à deux endroits : la vue éclatée (`LampeSVG.pieces`, dans `dessins.js`) et la coupe (`O.coupe`, dans `outils-besoin.js`). Les interfaces (`jeux`) les reprennent, dans l'ordre des repères de la coupe, de gauche à droite.
- L'état des normes (`NORMES`) porte sa date de vérification. Revérifie sur la boutique AFNOR avant d'y toucher, et change la date.
- Une solution du FAST est une ligne de `sol` dans `portail.js` (nom, raison), et un arbre une entrée de `fast`. Dans une branche, 1 = retenue, 0 = écartée, 2 = en option. Chaque solution a son dessin du même nom dans `pieces.js`.
- L'AMDEC n'a volontairement qu'une section (`fast-11`) : elle appartient à la compétence 5.

## Reprendre ce modèle

Pour un nouveau module de méthode :

1. Copie le dossier sous son nouveau nom, puis suis « Ajouter un module » dans [AGENTS.md](../../AGENTS.md#ajouter-un-module).
2. **Garde** `outils.js`, `page.js`, `dessins.js` (sans `LampeSVG`) et les images de `images.js` qui te servent. Ce sont des copies : chaque module a la sienne, on ne partage aucun fichier. Dans `page.js`, change la clé `CLE`, le titre et le grand dessin de l'accueil (`heros`).
3. **Réécris** `exemple.js`, `cours.js` et `entrainement.js`. Remplace `vignettes.js`, `diagrammes.js` et `outils-besoin.js` par les dessins du nouveau sujet : une illustration par chapitre, et l'objet étudié dessiné, pas seulement nommé. Retire `projet.js` s'il ne sert pas.
4. **Choisis un autre produit mécanique** comme exemple, qu'on trouve dans le commerce, sans rapport avec les projets de l'équipe, et assez riche pour des calculs et de vrais choix. S'il est inventé, dis-le.
5. **Choisis d'autres couleurs** : une par notion du sujet, écrites dans la fiche avant de commencer. Change aussi le bleu nuit des titres, pour qu'on reconnaisse le module.
6. **Suis « Un cours, pas un contrôle »** ci-dessus : c'est ce qui fait la méthode, avec deux à cinq sections par chapitre, un seul exemple suivi du début à la fin, une source datée pour chaque norme, « À retenir » et « Pour ton rapport » en fin de chapitre.
