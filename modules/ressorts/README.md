# Ressorts

Cours et outils sur les ressorts : 14 familles en 3D, raideur, contraintes, six types détaillés, matériaux, vérifications, dimensionnement, dessin, montage, mémo et 17 exercices.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/ressorts/
- **Ton** : vouvoiement, dense et exact, comme un manuel de bureau d'études
- **Origine** : artefact « Les ressorts en mécanique », version du 17/12/2026

## Fichiers, dans l'ordre de chargement

| Fichier | Rôle |
|---|---|
| `index.html` | texte, styles et formules déjà mises en forme |
| `mx.js` | écriture des formules, dictionnaire des lettres (`MX.SY`), fiches de calcul (`MX.F`), mémo |
| `kit.js` | outils communs (`K`) : thème, animation, moteur 3D unique, dessin 2D, graphes |
| `scenes.js` | les ressorts en 3D (`S`) |
| `data.js` | fils, matières, familles et exercices (`D`) |
| `labs.js`, `labs2.js`, `labs3.js` | laboratoires et calculateurs (`L`) |
| `page.js` | onglets, définitions au toucher, mémo, exercices |

Avant eux : three.js 0.149.0, depuis jsDelivr.

## Couleurs

| Couleur | Sens, dans toutes les figures |
|---|---|
| Orange (`--F`) | effort |
| Vert (`--S`) | flèche (déplacement) |
| Violet (`--M`) | couple |
| Carmin (`--car`) | limite à ne pas dépasser |

## Notations

- N et mm partout, donc N/mm pour une raideur et MPa pour une contrainte.
- F effort, s flèche, k raideur, L₀ longueur libre, D diamètre moyen, d diamètre du fil, w = D/d, τ et σ contraintes.
- E = 206 000 MPa et G = 81 500 MPa pour l'acier à ressort. Ces deux valeurs sont écrites dans `data.js`, `mx.js` et les trois `labs` : elles changent ensemble ou pas du tout.

## À garder tel quel

- **Les formules existent en double.** `index.html` contient le rendu des fiches et du mémo de `mx.js` (blocs de classe `fm` et `mg`). Une correction se fait aux deux endroits, puis `MX.check()` doit rendre une liste vide.
- Les adresses : `panorama`, `memo`, `raideur`, `contraintes`, `types`, `materiaux`, `verifier`, `dimensionner`, `dessiner`, `montage`, `exercices`, et les six ressorts `compression`, `traction`, `torsion`, `lames`, `belleville`, `elastomeres`.
- Les titres des exercices de `D.X` : ils servent de clé pour la progression enregistrée.
- Les clés du navigateur `ressorts-type`, `ressorts-memo`, `ressorts-exercices`, `ressorts-atelier`, `ressorts-besoin`.

## Pour modifier

- Un laboratoire est une fonction `L.<nom>`, appelée par `data-lab="<nom>"`.
- La lettre d'une nouvelle formule doit exister dans `MX.SY`, sinon elle s'affiche sans définition.
- Un exercice accepte 3 % d'écart autour de la bonne réponse.
