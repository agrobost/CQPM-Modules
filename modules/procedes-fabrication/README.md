# Procédés de fabrication

136 façons de faire une pièce, chacune sur une fiche avec son dessin animé. Les procédés sont rangés en 15 familles et 7 gestes : enlever, mouler, déformer, construire, assembler, traiter, et les métiers voisins (verre, céramique, bois, électronique). Douze procédés se voient aussi en 3D. S'y ajoutent de quoi choisir un procédé, en comparer deux, calculer un coût, dessiner une pièce fabricable, un exemple complet et un lexique.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/procedes-fabrication/
- **Ton** : tutoiement ; un collègue d'atelier qui montre ses machines
- **Origine** : écrit pour ce dépôt en décembre 2026, sans artefact claude.ai

## Un cours, pas un contrôle

Aucun QCM, aucun score, rien d'enregistré sur l'élève. On vient chercher un procédé, on le regarde faire, on lit quand le choisir et ce qu'il change sur le dessin de la pièce.

## Fichiers, dans l'ordre de chargement

| Fichier | Rôle |
|---|---|
| `index.html` | cadre de la page et styles, presque pas de texte |
| `dessin.js` | outils de dessin en SVG (`K`) : couleurs, formes, flammes, vis, temps. Crée la liste `PROCEDES` |
| `f-usinage.js`, `f-abrasion.js`, `f-etincelle.js`, `f-decoupe.js`, `f-fonderie.js`, `f-plasturgie.js`, `f-forge.js`, `f-tolerie.js`, `f-poudres.js`, `f-additif.js`, `f-composites.js`, `f-assemblage.js`, `f-thermique.js`, `f-surfaces.js`, `f-voisins.js` | les 136 fiches, une famille par fichier |
| `familles.js` | les 7 gestes, les 15 familles avec leur tableau « Lequel prendre », et les mots des classes (matières, formes, quantités, précision) |
| `sources.js` | les sources citées, par clé |
| `page.js` | adresses, lecteur d'animations, recherche, accueil, familles, fiches |
| `vue3d.js` | le bouton « À plat / En 3D » et les douze scènes |
| `choisir.js` | « Choisir » : quatre questions, et la liste des procédés qui restent, parmi les 82 qui donnent sa forme à une pièce |
| `comparer.js` | « Comparer » : deux procédés côte à côte, et les échelles communes |
| `couts.js` | « Coûts » : la formule, trois cas, et des champs à remplir |
| `dessiner.js` | « Dessiner » : 17 règles (à éviter, mieux) et une équerre refaite de cinq façons |
| `exemple.js` | « Exemple » : le moteur de portail, pièce par pièce |
| `lexique.js` | les mots de l'atelier |
| `three.min.js` | la bibliothèque 3D, version 0.149.0 figée, chargée au premier clic sur « En 3D », et sa licence MIT dans `three-licence.txt` |

## Couleurs

Une seule clé pour tous les dessins, à plat et en 3D. Elle est écrite sur l'accueil du module.

| Couleur | Sens |
|---|---|
| Bleu | la pièce |
| Orange | ce qui est chaud, fondu, ou l'énergie (arc, laser, étincelle) |
| Gris | l'outil, le moule, la machine |
| Rose | la matière qu'on ajoute (fil de soudure, colle, résine, couche de protection) |
| Bleu clair | l'eau, l'air, les gaz |
| Blanc | le mouvement |

Le vert de la barre et des boutons est la couleur des machines-outils. Il n'a aucun sens technique. Les dessins sont toujours sur fond sombre, en thème clair comme en thème sombre. Dans « Comparer » et « Coûts », bleu et orange désignent le premier et le deuxième procédé ; la deuxième courbe est aussi en tirets.

## Une fiche

Chaque fiche est un appel `P({…})`. Pour en ajouter une, copie une voisine de la même famille.

| Champ | Contenu |
|---|---|
| `id`, `n`, `a` | l'adresse (`#tournage`), le nom, les autres noms (la recherche les trouve) |
| `k: 1` | procédé à connaître d'abord : 60 sur 136 |
| `q` | la fiche en une phrase |
| `d`, `v` | durée de l'animation en secondes, et l'instant montré quand elle est à l'arrêt |
| `s` | les étapes : `[instant de 0 à 1, texte]` |
| `ex` | ce qu'on fabrique ainsi |
| `m`, `fo`, `qt` | matières, formes et quantités, par codes ; les codes sont dans `familles.js` (`MOTS`) |
| `px`, `ou` | classe de précision (1 à 4) et d'outillage (0 à 3) |
| `ra` | plage de rugosité Ra en µm, seulement si une source la donne |
| `c` | chiffres : `[nom, valeur, 'clés de sources']` |
| `oui`, `non`, `be` | atouts, limites, conseils pour dessiner la pièce |
| `cf` | à ne pas confondre : `[id, la différence]` |
| `li` | liens vers les autres modules |
| `src` | clés des sources ; `wk:Page` renvoie à la page anglaise de Wikipédia |
| `dessin(t, s)` | renvoie le SVG, dans un cadre de 480 × 300 ; `t` avance de 0 à 1, `s` compte les secondes |

## D'où viennent les chiffres

| Nature | Quoi |
|---|---|
| **Pris dans une source**, numérotée sur la fiche | rugosités, épaisseurs, parois, tolérances, températures, débits, délais |
| **Repères du cours**, et la page le dit en bas | les classes de quantité (moins de 10, 10 à 500, 500 à 10 000, plus), de précision et d'outillage. Elles servent à trier, un devis les confirme |
| **Inventé pour le cours**, et la page le dit | deux des trois cas de « Coûts », le moteur de portail et ses 2 000 vérins par an |
| **Calculé** | les courbes de coût et leur croisement. Le premier cas vient de l'université de Cambridge : (2 000 − 100) ÷ (0,40 − 0,17) = 8 261 pièces |

Quand une source ne donne pas de chiffre sûr, la fiche n'en met pas. N'en ajoute pas de mémoire.

## Les liens avec les autres modules

Ce module ne refait pas les autres cours : l'impression 3D par dépôt de fil est détaillée dans « Choisir son imprimante 3D », les matières dans « Matériaux », les ajustements et la rugosité dans « Cotation et tolérances ». Le moteur de portail est celui de « Du besoin à la solution » et de « Qualité et éco-conception » : si une pièce y change de matière, change-la aussi dans `exemple.js`.

## À garder tel quel

- Les `id` des 136 fiches : ce sont des adresses, et les fiches se citent entre elles.
- Les adresses `#accueil`, `#f-<famille>`, `#g-<geste>`, `#choisir`, `#comparer`, `#couts`, `#dessiner`, `#exemple`, `#lexique`.
- La clé du navigateur `procedes-fabrication-recherche` (le dernier mot cherché, effacé à la fermeture de l'onglet).
- La version de three.js.

## Pour modifier

- Une animation doit se comprendre sans le son des mots : regarde-la à l'arrêt, au milieu et à la fin, et vérifie qu'aucun mot ne touche un trait.
- Une scène 3D suit les mêmes instants que les étapes de la fiche. Si tu changes `s`, relis la scène du même nom dans `vue3d.js`.
- Si tu ajoutes ou retires une fiche, change le nombre 136 dans l'accueil du site, dans `claude:search` et dans ce fichier. Sur la page, il est compté tout seul.
- Si une machine ne peut pas afficher la 3D, le dessin à plat reste en place et un message le dit.
