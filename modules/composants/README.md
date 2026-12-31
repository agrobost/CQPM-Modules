# Composants mécaniques

Choisir les composants du commerce d'une ligne d'arbre, jusqu'à leur référence. Un seul produit suivi du début à la fin : l'arbre d'entrée d'un treuil de 500 kg, avec ses 16 repères. 18 chapitres en 7 parties, un mémo, un lexique et les sources. C'est un cours : pas de QCM, pas de score.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/composants/
- **Ton** : tutoiement, une page = un composant, qui finit par sa ligne de nomenclature

## Fichiers, dans l'ordre de chargement

| Fichier | Rôle |
|---|---|
| `index.html` | styles, textes des chapitres, mémo, lexique, sources |
| `kit.js` | outils communs (`K`) : vue 3D orientable, dessins SVG, curseurs, choix, animations |
| `formes.js` | les pièces en 3D (`F`) : roulements, vis, clavettes, circlips, joints, moteur |
| `donnees.js` | **les cotes de catalogue** (`D`) : roulements, clavettes, vis, circlips, accouplements, motoréducteurs |
| `treuil.js` | la ligne d'arbre (`L`) : coupe à l'échelle, montage 3D, nomenclature `L.NOM` |
| `ch-ligne.js` | accueil, ligne d'arbre, étages de l'arbre, vignettes |
| `ch-paliers.js` | coussinets et roulements |
| `ch-liaisons.js` | clavettes, serrages, accouplement, visserie, circlips |
| `ch-fluides.js` | joints, graissage, moteurs, motoréducteur, montage |
| `page.js` | sommaire, navigation, adresses |

Avant eux : three.js 0.149.0, depuis jsDelivr. Sans lui, un message prend la place des vues 3D. Les coupes et les calculs restent.

## Couleurs

| Couleur | Sens |
|---|---|
| Bleu | ce qui tourne |
| Gris | ce qui est fixe |
| Laiton | le composant étudié dans la page |
| Orange | l'effort |
| Bordeaux | le cadre du catalogue : titres, boutons, repères |
| Vert, rouge | un résultat qui convient, qui ne convient pas, toujours avec un mot |

Dans le chapitre des moteurs, orange = bobine alimentée, bordeaux = aimant nord, gris clair = aimant sud. Une légende le dit.

## Notations

- Repères 1 à 16 : les lignes de `L.NOM`, les mêmes dans la vue 3D, les coupes et la nomenclature.
- Palier A : côté moteur, bloqué. Palier B : l'autre, libre.
- Roulement : C et C₀ charges du catalogue, P charge équivalente, L₁₀ₕ durée en heures. Ailleurs, C est un couple. Chaque formule rappelle ses lettres.
- Efforts en N, longueurs en mm, pressions en MPa, couples en N·m, vitesses en tr/min.

## Les données du treuil

500 kg à lever, 50 N·m sur l'arbre et 46 mm de montée par tour : ces valeurs viennent du treuil du module Engrenages (`#effort-arbre`). Elles donnent 1 592 N sur le palier A et 379 N sur le palier B. La motorisation, le bâti et les couvercles sont inventés pour l'exercice.

Changer une cote de l'arbre demande de reprendre `treuil.js` (coupe et 3D), `L.NOM`, puis les textes et le mémo, où les résultats sont écrits à la main.

## À garder tel quel

- Les identifiants des chapitres : `ligne`, `arbre`, `glisser-rouler`, `familles`, `reference`, `choisir-roulement`, `monter-roulement`, `clavette`, `sans-clavette`, `accouplement`, `visserie`, `serrage-vis`, `arret-axial`, `joints`, `graissage`, `moteurs`, `motoreducteur`, `nomenclature`, `memo`, `lexique`, `sources`. Les sources s'appellent `s1` à `s22`.
- Les cotes de `donnees.js` : chacune vient d'un catalogue de la page Sources. Une valeur se change avec sa source.

## Pour modifier

- Un chapitre est une `<section class="view">` de `index.html`. `data-g` donne sa partie, `data-title` et `data-desc` son titre au sommaire.
- Un dessin est un élément `data-fig="nom"` : la fonction `C.nom` le remplit à l'ouverture du chapitre.
- La phrase sur la directive Machines (source 21) est à relire après le 20 janvier 2027, date du règlement (UE) 2023/1230.
- Liens sortants : l'accueil (`#retour-accueil`), Engrenages, Mécanismes, Matériaux, Cotation et tolérances, Torseurs et liaisons, Frottement.
