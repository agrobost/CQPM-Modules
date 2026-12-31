# Impression 3D

Guide d'impression 3D pour débutant, en onze onglets. D'abord le cours : comment une imprimante travaille, dix familles de filaments, comment dessiner une pièce qui s'imprime bien, les 22 motifs de remplissage de Bambu Studio en 3D, couche par couche, les logiciels marque par marque et les formats de fichier, le budget et les premiers essais, le recyclage du fil. Puis le guide d'achat : les critères qui font le prix, dix-huit machines comparées, un questionnaire. Un lexique et les sources pour finir.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/filaments/
- **Ton** : tutoiement, conseils directs
- **Origine** : artefact « Choisir son imprimante 3D », version du 30/12/2026. Il remplace « Filaments et remplissage » et en reprend les fiches, le comparateur, le choix par usage et les motifs.

## Fichiers

| Fichier | Contenu |
|---|---|
| `index.html` | toute la page : textes, dessins SVG, données et calculs, réglages des deux vues 3D |
| `motifs.js` | les trajets de la buse pour les 22 motifs, en millimètres. Aucun affichage |
| `vue3d.js` | les outils communs aux deux vues 3D : caméra, gestes, cordons de plastique |
| `remplissage3d.js` | la pièce d'essai de l'onglet Remplissage |
| `imprimante3d.js` | l'imprimante de l'onglet Comprendre |
| `dessiner.js` | l'onglet Dessiner : les cotes du support de capteur (`SUPPORT`), ses dessins à plat (`DESSINS`), puis les six règles et leurs calculs |
| `dessiner3d.js` | le même support en 3D, fil par fil, dans ses deux versions |
| `three.min.js` | la bibliothèque 3D, version 0.149.0 figée, et sa licence MIT dans `three-licence.txt` |
| `polices/` | les deux polices, hébergées ici, et leurs licences (SIL Open Font License) |

La page ne charge rien depuis un autre site. Seuls les liens vers les sources en sortent.

La 3D se charge quand on ouvre l'onglet. Sans WebGL, la page garde l'imprimante en SVG (`#imp`) et le motif vu de dessus (`#cv`) : ces deux dessins servent aussi pendant le chargement, ne les supprime pas. L'onglet Dessiner montre alors le support à plat (`#des-2`).

## Couleurs

- Framboise (`--hot`, `--f1`) : le fil imprimé, la sélection, et Bambu Lab dans le comparatif.
- Bleu (`--blue`) : les autres marques.
- Jaune (`--sun`) et graphite (`--m1` à `--m3`) : le décor de la page et le châssis des machines. Dans le face-à-face, le fond jaune marque la meilleure valeur de la ligne.
- Vert, orange, framboise sous « Sur quelles Bambu Lab » : oui, avec réserves, non. Le mot est toujours écrit.
- Dans la pièce d'essai, une couleur par type de ligne, comme dans l'aperçu d'un slicer : orange = paroi extérieure, jaune = paroi intérieure, framboise = remplissage, violet = couches pleines.
- Dans « ce que contient chaque fichier », le bleu montre une pièce encore modifiable et le framboise la pièce imprimée. Le 3MF est en deux couleurs, parce qu'il les garde. Dessous, la même bague ouverte dans deux fenêtres de slicer montre ce que l'on reçoit en STL puis en 3MF : un cadre en pointillé est une information absente du fichier.
- Dans l'onglet Dessiner, le jaune marque ce qui n'est pas porté : la partie d'un fil qui est dans le vide, ou un vide entre deux fils. Dans l'angle et au pied du clip, il montre l'endroit le plus chargé. Vert, orange, framboise sous le clip : souvent, une fois, trop.
- Chaque filament a sa couleur de bobine (`c`) : elle l'identifie dans toute la page.

## Données, dans les deux scripts

| Tableau | Contenu |
|---|---|
| `MACH` | les 18 machines : prix, volume, système de couleurs, températures, suivi, points forts, limites. Le tableau, le face-à-face, les fiches, le questionnaire et la frise du suivi en sortent |
| `SOFT` | la note de facilité du logiciel, par marque |
| `FIL` | les filaments : prix, température, notes de 1 à 5, compatibilité série P, X2D et série H (`k3`) |
| `CR` | les critères du comparateur de filaments |
| `USA` | les usages (« Ta pièce doit… ») et le filament conseillé |
| `GR`, `MO` | les quatre usages, puis les motifs de remplissage : usage (`g`), nom anglais du slicer (`e`), notes de 1 à 5. L'ordre du tableau est celui de l'affichage, les plus utiles en premier |

Le questionnaire classe les machines avec la fonction `choisir`. Les coûts et les durées sont calculés dans le bloc de leur onglet.

## À garder tel quel

- Les adresses des onze onglets : `comprendre`, `materiaux`, `dessiner`, `remplissage`, `logiciels`, `demarrer`, `recycler`, `criteres`, `comparatif`, `choisir`, `lexique`. L'ordre est celui du menu ; dans le fichier, les onglets sont dans un autre ordre, sans conséquence.
- Les ancres des six règles de dessin : `couches`, `angles`, `vide`, `jeux`, `inserts`, `clips`, puis `memo-dessin`.
- L'ancre `formats` : la partie sur les formats de fichier, dans l'onglet Logiciels.
- Les ancres `comparer` et `imprimante` : ce sont des adresses de l'ancienne page. Elles ouvrent le comparateur de filaments et la fiche de la X2D. L'ancien `choisir` parlait du filament, le nouveau parle de la machine.
- Les identifiants `id` des machines, des filaments et des motifs : les autres tableaux les citent.
- Les clés du navigateur : `filaments.reglages` et celles qui commencent par `fil.`

## Pour modifier

- Les prix des machines ont été relevés du 2 au 31 décembre 2026. La Snapmaker U1 et la Creator 5 Pro sont à leur prix du 1er janvier 2027, les Bambu Lab à leur prix de fin d'année, valable jusqu'au 5 janvier 2027. Si tu en changes un, change aussi sa `date` dans `MACH`, et la source dans l'onglet Lexique.
- Les prix sont aussi écrits en toutes lettres dans « L'avis du guide, cas par cas » et dans « Avant de payer » : relis ces textes quand `MACH` change.
- « Avant de payer », à la fin de l'onglet Choisir, cite des stocks et des promotions qui expirent le 5 janvier 2027 : c'est le premier passage à relire.
- Les titres du comparateur de filaments sont des conclusions (« Le PLA reste le plus facile ») : relis-les quand une note change.
- Ce que chaque logiciel ouvre a été relevé le 30 décembre 2026 : les liens sont dans l'onglet Lexique, sous « Formats de fichier ».
- La bague des formats est calculée par `bague` : cotes en mm au début du bloc. L'écart affiché est la flèche de la corde, 30 × (1 − cos(180° / facettes)), et la pièce compte 12 triangles par facette.
- **La pièce d'essai** mesure 50 × 34 × 16 mm, percée d'un trou de 12 mm : couches de 0,2 mm, lignes de 0,45 mm, deux parois, trois couches pleines dessous et cinq dessus. Le poids affiché vient de la longueur des cordons, avec du PLA à 1,24 g/cm³.
- **Les motifs** suivent la définition des slicers : la densité est la part du volume remplie. Une famille de lignes est espacée de e/d, deux familles de 2e/d, trois familles de 3e/d, avec e = 0,45 − 0,2 × (1 − π/4) = 0,407 mm. La période de la gyroïde (2,43 e/d) est réglée pour retrouver cette densité.
- **La liste des motifs** est celle de Bambu Studio, relevée sur son wiki le 30 décembre 2026. Les vignettes du choix sont dessinées par la page avec les mêmes trajets : le cadrage de chacune est dans `VUES`.
- **Motifs à ne pas « simplifier »** : le cubique glisse de z/√2 par couche, avec le même sens pour ses trois familles à 120° (sinon ce ne sont plus des cubes) ; le cubique adaptatif garde les seuls cubes que traverse la surface, et se montre sur une pièce 2,5 fois plus grande, sans quoi il se confond avec le cubique ; l'éclair part du dessous du toit et recule de 0,2 × tan 40° par couche en descendant.
- **Nid d'abeille 3D et hachures croisées** partagent les mêmes lignes ondulées en trapèze (`vagues`). Leurs traits obliques tombent aux mêmes endroits dans les deux sens : c'est ce qui permet de passer de l'un à l'autre sans rien poser dans le vide. Leur pas est de 1,104 e/d, parce qu'une ligne ondulée est en moyenne 10,4 % plus longue qu'une ligne droite.
- **Le cubique de soutien** est un cubique adaptatif qui ne regarde que le dessous du toit. Il se montre lui aussi sur la pièce 2,5 fois plus grande.
- **Réglages choisis ici**, que le slicer laisse libres : zigzag tourné de 5° par couche, zigzag décalé de 0,4 mm par couche, peau de 3 mm et recouvrement de 1,5 mm pour le zigzag verrouillé, treillis 2D penché à 45°, hachures droites puis ondulées sur une même hauteur.
- Les raccords des trois zigzags le long des parois sont dessinés mais pas pesés : dans un slicer les autres motifs en ont aussi, et la page ne les dessine pas.
- À 100 %, six motifs existent encore, d'après le wiki Bambu Lab : concentrique, rectiligne, rectiligne aligné, Hilbert, Archimède et octagramme (`PLEINS`). Les autres deviennent des lignes droites serrées.
- **L'imprimante 3D** est une machine de principe, pas la copie d'un modèle. Un trait y vaut une dizaine de couches réelles.
- Les notes de motifs viennent du wiki OrcaSlicer. Solidité : Low 1, Normal-Low 2, Normal 3, Normal-High 4, High 5. Vitesse, d'après le temps : Extra-Low 5, Low 4,5, Normal-Low 4, Normal 3, Normal-High 2,5, High 2, Extra-High 1,5, Ultra-High 1. Économie, d'après la matière : Ultra-Low 5, Low 4, Normal-Low 3,5, Normal 3, Normal-High 2,5, High 2, Ultra-High 1.
- **Le support de capteur** de l'onglet Dessiner est inventé pour l'exemple : paroi de 5 mm, largeur 30 mm, capteur M12 à 40 mm au-dessus de la semelle. Ses cotes sont dans `SUPPORT`, en haut de `dessiner.js` : la 3D, les dessins à plat et les calculs en sortent.
- **L'effort supporté** suit F = R·b·e² / (6·L·K). R est la contrainte au seuil du PETG Prusament (47 MPa le long des fils, 30 MPa entre les couches) et K vient de la courbe du guide Bayer, figure 9. À la main : 30 × 30 × 25 / (240 × 3,05) = 31 N pour la version ratée, 47 × 30 × 25 / (240 × 1,42) = 103 N pour la version corrigée.
- **Le porte-à-faux** compte un fil de 0,45 mm de large et une couche de 0,2 mm : dépassement = 0,2 × tan(pente). Le trou rond de 7 mm vient du même angle : 0,71 × 7 = 5 mm de pont.
- **Les jeux** sont comptés sur le diamètre. Certains guides cités les donnent par côté : multiplie-les par deux avant de comparer.
- **Les inserts** : profondeur du trou = longueur de l'insert + 2 pas de vis, bossage = 2 fois le diamètre de l'insert, d'après SPIROL.
- **Le clip** suit ε = 1,5·h·y / L², limité à 70 % de l'allongement au seuil, puis à 60 % de cette valeur pour un usage répété, d'après Bayer.
- Une machine de plus ou de moins : le nombre 18 et « neuf rivales » sont écrits dans les textes et dans le script.
