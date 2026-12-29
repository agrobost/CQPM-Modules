# Qualité et éco-conception

Cours en 12 chapitres et 70 sections sur la démarche qualité en conception et sur l'éco-conception. Chaque section explique une idée et la montre sur un schéma, souvent à manipuler. Il couvre la compétence 5 du CQPM Concepteur modélisateur (MQ 1989 0056) et prépare la question du jury sur l'impact environnemental. S'y ajoutent un mémo, une feuille « Mon projet » qui calcule une AMDEC et un bilan matière, et une petite page de 6 exercices facultatifs.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/qualite-eco-conception/
- **Ton** : tutoiement ; un collègue qui explique, jamais un examinateur
- **Origine** : écrit pour ce dépôt en décembre 2026, sans artefact claude.ai, sur le modèle de « Du besoin à la solution »

## Un cours, pas un contrôle

C'est la demande d'origine, à respecter dans toute modification :

- **Le texte explique tout.** Aucun QCM, aucun score, aucune coche de réussite.
- **Un schéma montre.** On peut y toucher pour voir un effet, jamais pour répondre à une question. Il a déjà du sens avant qu'on y touche.
- **Les exercices restent à part**, dans une seule page, avec leur solution à déplier. Rien n'est noté ni enregistré.
- **Aucun objet pris dans les projets de l'équipe.**

## Un seul cours, pas deux

La qualité et l'environnement suivent la même histoire. Un vérin de portail est vendu, il tombe en panne au premier hiver, on trouve la cause, on corrige, on mesure ce qu'il coûte à la planète, puis on décide la version 2.

| Partie | Chapitres | Ce qui la relie au reste |
|---|---|---|
| 1. Prévenir | `qualite`, `preuves`, `amdec` | l'essai d'endurance donnera les durées de vie de la partie 3 |
| 2. Corriger | `enquete`, `corriger`, `tracer` | un vérin regraissé, ce sont des kilomètres ; une graisse trop fluide finit dans le sol |
| 3. Regarder toute la vie | `cycle`, `bilan`, `reduire`, `durer` | faire durer est une décision de qualité et d'environnement |
| 4. Décider | `textes`, `version-2` | chaque progrès pour l'environnement repasse par l'AMDEC |

Garde ces liens quand tu modifies un chapitre : c'est ce qui empêche le module de se couper en deux.

## Fichiers, dans l'ordre de chargement

| Fichier | Rôle |
|---|---|
| `index.html` | cadre de la page et styles, presque pas de texte |
| `produit.js` | **toutes les données et tous les calculs** (`PRODUIT`) : vérin, essais, AMDEC, premier hiver, courant au froid, bilan, tubes, pistes de la version 2 |
| `dessins.js` | outils de dessin en SVG (`DES`) : texte mesuré, dessin qui suit la largeur |
| `images.js` | les petites images de 64 × 64 (`PIC`) : `pic('camion')` en renvoie une |
| `pieces.js` | les pièces mécaniques (`pic3`, cases de 120 × 80), le vérin en coupe ou vu de dessus (`VERIN`), le coffret ouvert (`COFFRET`) |
| `vignettes.js` | l'illustration de chaque chapitre, reprise au sommaire et dans le mémo |
| `outils.js` | présentations qui ne connaissent pas le sujet (`OUTILS`) : comparer, reecrire, tableau |
| `outils-communs.js` | aides partagées par les schémas (`H`) : curseur, boutons, barres, jauges, repères du vérin |
| `outils-qualite.js` | les schémas des chapitres 1 à 3 |
| `outils-enquete.js` | les schémas des chapitres 4 à 6 |
| `outils-cycle.js` | les schémas des chapitres 7 à 10 |
| `outils-decision.js` | les schémas des chapitres 11 et 12, et l'état des normes |
| `cours-prevenir.js`, `cours-corriger.js`, `cours-cycle.js`, `cours-decider.js` | les 4 parties (`PARTIES`) et les 12 chapitres (`CHAPITRES`) |
| `entrainement.js` | exercices facultatifs, mémo, lexique, normes, sources |
| `projet.js` | la feuille « Mon projet » |
| `page.js` | adresses, accueil, chapitres, dernier chapitre lu |

Aucune bibliothèque. Un double-clic sur `index.html` suffit pour l'essayer.

## Couleurs

| Couleur | Sens | Variables |
|---|---|---|
| Jaune | le produit et ses pièces | `--amb-*`, texte `--so` |
| Bleu | la preuve, ce qu'on apprend | `--fp`, `--blu-*` |
| Rouge | la défaillance, la limite dépassée | `--no`, `--rou-*` |
| Vert | l'environnement, ce qui va dans le bon sens | `--be`, `--ok`, `--ver-*` |
| Pétrole | fond des titres et boutons, aucun sens technique | `--nuit` |
| Brun, violet, turquoise, prune | les quatre étapes de la vie : fabriquer, livrer et poser, utiliser, fin de vie | `--e1` à `--e4` |
| Six teintes de matière | aluminium, acier, cuivre et bronze, plastique, carte électronique, carton | `--m1` à `--m6` |
| Trois rouges | criticité faible, moyenne, forte | `--c1` à `--c3` |

Une étape de la vie garde sa couleur dans tous les schémas. Une couleur n'est jamais seule : il y a toujours un mot, un signe ou une valeur à côté. Attention, le bleu et le vert n'ont pas le même sens que dans « Du besoin à la solution ».

## Notations

G, F, D : gravité, fréquence, non-détection, de 1 à 4. Criticité C = G × F × D ; on agit à partir de 16, ou dès que G vaut 4. **F n'est pas une force ici** : un effort s'écrit en toutes lettres. CO2e : équivalent CO2, en kg. Un **cycle** est une ouverture et une fermeture, donc deux manœuvres : 36 500 cycles font les 73 000 manœuvres du module « Du besoin à la solution ».

## L'exemple : le moteur de portail

C'est une copie de celui de « Du besoin à la solution », avec les mêmes cotes, le même coût de 85 €, le même budget de 90 € et la même AMDEC de départ. Si une de ces valeurs change là-bas, change-la ici dans une autre branche.

| Nature | Quoi | Où |
|---|---|---|
| **Inventé pour le cours**, et la page le dit | le fabricant, les masses, les coûts, les notes de l'AMDEC, les 78 retours du premier hiver, les mesures au froid, les durées de vie, les distances | `produit.js` |
| **Pris dans une source**, citée dans `SOURCES` | émissions par kilo, par kilowattheure et par kilomètre (Base Carbone de l'ADEME, Ember), roche par kilo de métal (USGS), veille d'un moteur du commerce, règle du bruit, textes européens | `produit.js`, `entrainement.js` |
| **Calculé** | taille des essais, criticités, retours attendus, bilan, plages de doute, rigidité des tubes, version 2 | `produit.js` |

Le cours et les dessins lisent ces calculs. Les phrases qui les commentent, les exercices et le mémo contiennent aussi des nombres écrits à la main : si tu changes une donnée, relis les quatre fichiers `cours-*.js` et `entrainement.js`.

## Des données qui vieillissent

- **L'état des normes** (`NORMES`) et **les textes européens** (chapitre 11) ont été vérifiés en décembre 2026. Plusieurs dates tombent en 2027. Revérifie sur la boutique AFNOR et sur EUR-Lex avant d'y toucher, et change la date de vérification.
- **Les facteurs d'émission** changent chaque année. S'ils bougent, le bilan se recalcule tout seul, mais pas les phrases.
- Le référentiel du CQPM cite l'ISO/TR 14062, retirée par l'ISO en 2020. Le cours le dit et renvoie à la NF EN IEC 62430. Ne « corrige » pas ce passage.

## À garder tel quel

- Les identifiants des chapitres : `qualite`, `preuves`, `amdec`, `enquete`, `corriger`, `tracer`, `cycle`, `bilan`, `reduire`, `durer`, `textes`, `version-2`. Chacun sert d'adresse (`#amdec` = le chapitre, `#amdec-3` = sa troisième section) et de clé dans « Mon projet ».
- Les adresses `#exercices`, `#mon-projet`, `#memo`, `#lexique`, `#normes`, `#sources`.
- Les clés du navigateur `qualite-eco-conception-progression` (le dernier chapitre ouvert, rien d'autre) et `qualite-eco-conception-projet`.
- L'ordre de la liste `dossier` d'un chapitre : « Mon projet » retient les positions. Ajoute les nouvelles lignes à la fin.

## Pour modifier

- Un chapitre est un objet de `CHAPITRES` : `intro`, les sections `et`, puis `retenir` et `dossier`. Une section : `t` titre, `h` texte, `o` nom du schéma, `s` son état, `plus` texte à déplier.
- Une ligne d'AMDEC est un objet de `AMDEC` dans `produit.js` : `n` les notes de départ, `ap` les notes après l'action, `pc` la pièce repérée sur la coupe.
- Une piste de la version 2 est un objet de `PISTES` : `b` ce qui change dans le bilan, `eur` le surcoût, `sem` les semaines d'essais. `CHOIX` donne celles que le cours retient.
- Le vérin est dessiné une seule fois en coupe et une seule fois vu de dessus, dans `VERIN`. Une matière coupée garde ses hachures ; un axe, une vis et une bille ne sont jamais coupés.
- Les schémas se recalculent selon la largeur. Après une modification, pousse chaque curseur au minimum et au maximum, à 390 px et à 1280 px : c'est là que les textes se touchent.
