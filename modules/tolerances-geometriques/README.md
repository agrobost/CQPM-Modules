# Tolérances géométriques

Cours sur les tolérances géométriques, exemples animés de pièces contrôlées au comparateur sur un marbre, et quiz.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/tolerances-geometriques/
- **Ton** : tutoiement, précis comme un laboratoire de métrologie
- **Origine** : artefact « Tolérances géométriques animées », version du 26/11/2026

## Fichiers

Un seul fichier, `index.html`. Dessins en SVG, aucune bibliothèque externe.

## Couleurs

| Couleur | Sens |
|---|---|
| Bleu (`--zone`) | zone de tolérance |
| Rouge (`--bad`) | hors tolérance |
| Gris acier (`--steel`) | la pièce |
| Granit (`--granite`, `--stone`) | le marbre de contrôle et le bandeau |

## Notations

- Normes citées : ISO 1101, ISO 5459, ISO 8015, ISO 2768. Cotes en mm.
- Vocabulaire à respecter mot pour mot : élément tolérancé, élément de référence, référence spécifiée, zone de tolérance, cote théoriquement exacte, exigence de l'enveloppe, du maximum et du minimum de matière.
- Les 14 symboles sont des dessins `<symbol>` réutilisés partout (`s-flat`, `s-circ`, `s-par`…), comme les lettres entourées E, M, L, P (`m-E`, `m-M`…). Ne les remplace pas par des caractères Unicode, mal affichés sur certains appareils.
- Les défauts sont très exagérés à l'écran : la page le dit, garde cette mention.

## À garder tel quel

- Les adresses `cours-…`, `ex-…` et `quiz`, et celles des exemples (`planeite`, `parallelisme`…) : le tableau des symboles renvoie vers elles.
- L'ordre des sections `.view` : il construit les liens « chapitre précédent » et « chapitre suivant ».

## Pour modifier

- Chaque animation est un objet ajouté à `scenes`. Le verdict (`verdict(…)`) affiche des nombres qui décrivent le défaut dessiné : si tu changes le dessin, la tolérance du cadre ou le verdict, change les trois.
- Une question du quiz est une entrée de `Q` : `q` question, `o` réponses, `a` numéro de la bonne (0 pour la première), `e` explication.
