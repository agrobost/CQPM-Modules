# Filaments et remplissage

Guide d'impression 3D : dix familles de filaments, comparateur, choix selon l'usage, dix motifs de remplissage tracés couche par couche, et repères d'achat pour une imprimante Bambu Lab X2D.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/filaments/
- **Ton** : tutoiement, conseils directs
- **Origine** : artefact « Filaments et remplissage », version du 14/12/2026

## Fichiers

Un seul fichier, `index.html`. Tracés en canvas 2D, aucune bibliothèque externe.

## Couleurs

- Vermillon `#ff4a1c` : accent, sélection et tracé en cours.
- Vert, orange, rouge (`--ok`, `--warn`, `--no`) : imprimable sur la X2D, imprimable avec réserves, impossible.
- Chaque filament a sa couleur de bobine (`c`) : elle l'identifie dans toute la page.

## Données, en haut du script

| Tableau | Contenu |
|---|---|
| `M` | les filaments : prix, température, notes de 1 à 5, avis pour la X2D |
| `CR` | les critères du comparateur |
| `S` | les usages et le filament conseillé |
| `PT` | les motifs de remplissage et leurs notes |

## À garder tel quel

- Les adresses `materiaux`, `comparer`, `choisir`, `remplissage`, `imprimante`. Le module Matériaux renvoie vers cette page.
- Les identifiants `id` des filaments et des motifs : `S` les cite.
- Les clés du navigateur qui commencent par `fil.`

## Pour modifier

- Les prix, températures et notes ont été relevés en décembre 2026. Si tu en changes un, change aussi la date affichée et la source en bas de page.
- Les titres du comparateur sont des conclusions (« Le PLA reste le plus facile ») : relis-les quand une note change.
- Les notes de motifs viennent du wiki OrcaSlicer, sauf la gyroïde, qui est une estimation signalée comme telle.
