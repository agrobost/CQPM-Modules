# CAO, simulation et PDM

Un cours en 20 chapitres sur les trois outils numériques du bureau d'études. **CAO** : modèle 3D, esquisse, fonctions, arbre de construction, assemblage, mise en plan, fichiers d'échange. **Simulation** : choix d'une étude, éléments finis, mise en données, maillage, lecture et contrôle d'un résultat, mouvement. **PDM** : coffre, versions et révisions, validation, nomenclature, modification, et la place du PDM à côté du PLM et de l'ERP. S'y ajoutent un mémo, les noms des fonctions dans plusieurs logiciels, un lexique et les sources.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/cao-simulation-pdm/
- **Ton** : tutoiement ; un collègue de bureau d'études assis à côté du lecteur
- **Origine** : écrit pour ce dépôt en décembre 2026, sans artefact claude.ai

## Un cours, pas un contrôle

Aucun QCM, aucun score. Une seule pièce est suivie du début à la fin : la patte du vantail (MP-014), celle qui relie le vérin au portail dans le moteur de « Du besoin à la solution ». On la dessine, on la calcule, on la range.

## Fichiers, dans l'ordre de chargement

| Fichier | Rôle |
|---|---|
| `index.html` | cadre de la page et styles, presque pas de texte |
| `base.js` | typographie, réglages, boutons, horloge des animations, dessin SVG (`B`) |
| `solides.js` | fabrique des volumes en triangles (`SOL`), et la patte avec ses cotes et sa masse (`PATTE`) |
| `vue.js` | la fenêtre 3D (`V3.vue`) : un seul moteur WebGL pour toutes les vues d'une page |
| `o-esquisse.js`, `o-fonctions.js`, `o-arbre.js`, `o-assemblage.js`, `o-plan.js` | les outils de la partie CAO ; le solveur de contraintes d'esquisse est dans le premier |
| `delaunator.min.js`, `ef.js` | la triangulation (version 5.0.1 figée, licence ISC à côté) et le calcul par éléments finis à plat, qui tourne dans la page |
| `o-etudes.js`, `o-calcul.js`, `o-resultats.js`, `o-mouvement.js` | les outils de la partie simulation |
| `o-pdm.js`, `o-pdm2.js` | les outils de la partie PDM |
| `c-cao.js`, `c-simu.js`, `c-pdm.js` | **les textes des 20 chapitres**, section par section |
| `annexes.js` | mémo, logiciels, lexique, sources |
| `page.js` | ordre des chapitres, adresses, accueil du module |
| `three.min.js` | la bibliothèque 3D, version 0.149.0 figée, chargée à la première vue, et sa licence MIT à côté |
| `patte3d.js` | le calcul 3D de la patte, **généré** : ne le modifie pas à la main. Chargé seulement où il sert |
| `images/` | une vignette par chapitre, sur fond transparent, tirée des vues de la page ; elle remplace aussi la 3D quand elle ne s'affiche pas |
| `calcul/` | les programmes Python qui refont `patte3d.js` et l'optimisation topologique. La page ne les charge pas |

Un chapitre est un objet : son titre, son introduction, ses sections (`t` le titre, `h` le texte, `o` le nom de l'outil), puis « À retenir », « Pour ton rapport » et « Pour aller plus loin ». Pour changer un texte, seuls les fichiers `c-*.js` sont utiles.

## Couleurs

La page est grise. Une couleur a toujours un sens, le même en 3D, dans les schémas et dans les textes.

| Couleur | Sens |
|---|---|
| Bleu | libre, en travail : ça peut encore bouger |
| Ambre | ce qu'on est en train de faire ou de choisir ; « à vérifier » dans le PDM |
| Vert | fixé, appuyé, validé, exact |
| Rouge | problème, obsolète |
| Violet | effort |
| Du bleu au rouge, en 9 bandes | la contrainte dans la matière. Le rouge veut dire « haut de l'échelle », pas « danger » |

Chaque état a aussi un mot, une forme ou un cadenas : la couleur n'est jamais seule.

## Mots et notations

| Terme | Sens |
|---|---|
| Version | un pas de travail, numéroté tout seul : 1, 2, 3 |
| Révision, ou indice | une version validée, avec une lettre : A, B |
| Extraire, archiver | réserver un fichier du coffre, le rendre |
| `MP-…`, `QC-…` | pièce fabriquée, pièce achetée |
| A, B, C dans un cadre de tolérance | les références du plan : la face posée et les deux plans milieux. Rien à voir avec les révisions |
| s | coefficient de sécurité : limite élastique ÷ contrainte |
| x, y, z | x suit le vantail, y s'éloigne du vantail, z monte ; à l'écran, y est vers le haut |

La révision A de la patte a un angle vif au pied, la révision B un congé de 8 mm. Les chapitres « Le maillage », « Lire un résultat », « Versions et révisions » et « La modification » racontent la même histoire : si tu changes l'une, relis les autres.

## D'où viennent les chiffres

| Nature | Quoi |
|---|---|
| **Calculé hors de la page** | la patte en 3D : Gmsh, tétraèdres à 10 nœuds, E = 210 000 MPa. Avec 3 300 N à 9,09° : 124 MPa dans le congé, 0,03 mm, réactions égales à l'effort |
| **Calculé dans la page** | l'esquisse et ses libertés, les masses, le jeu de la chape, la barre et la poutre, la patte à plat et dix des douze « calculs faux », le mouvement du portail, les quantités de la nomenclature |
| **Pris dans une source**, citée dans la page « Sources » | profilé T 60 × 60 × 7, limite élastique du S235, trous de passage, cartouche ISO 7200, couleurs d'esquisse, règle « forme, montage, fonction » |
| **Repris d'un autre module** | l'implantation du vérin et le vent, dans `besoin-solution` |
| **Inventé pour le cours**, et la page le dit | la patte, les personnes, les dates, la fissure à 31 000 mouvements, les 60 kg du vantail, le coefficient minimal de 1,5 |
| **Images d'idée**, et la page le dit | les animations du chapitre « Les études », sauf l'optimisation topologique |

Contrôle à la main de la patte : moment 3 259 × 26 = 84 700 N·mm, module 7 × 34² ÷ 6 = 1 349 mm³, flexion 62,8 MPa, plus 2,2 MPa de traction, soit 65 MPa sans le congé.

## Les liens avec les autres modules

Le cours ne refait pas les autres : les liaisons sont dans « Torseurs et liaisons », les tolérances dans « Cotation et tolérances », les matières dans « Matériaux », l'impression dans « Choisir son imprimante 3D », l'AMDEC dans « Qualité et éco-conception ». Si l'implantation du vérin ou le vent change dans `besoin-solution`, change aussi `o-mouvement.js` et les cas de charge.

## À garder tel quel

- Les adresses : `#accueil`, le nom de chaque chapitre (`#esquisse`), sa section (`#esquisse-2`), `#memo`, `#logiciels`, `#lexique`, `#sources`. Si tu ajoutes une section au milieu d'un chapitre, les numéros suivants bougent : cherche les liens.
- La clé du navigateur `cao-simulation-pdm:dossier` (les cases cochées du mémo).
- Les versions de three.js et de delaunator.

## Pour modifier

- Une vue 3D se crée avec `V3.vue(élément, réglages, v => …)`. Elle s'arrête seule quand elle sort de l'écran.
- Passe les textes affichés par `fr()` : il pose les espaces insécables et les apostrophes.
- Les noms des fonctions et les extensions de fichiers changent avec les logiciels : la page « Logiciels » est à relire de temps en temps.
- Sans WebGL, la vignette du chapitre prend la place de la vue et un message le dit.
