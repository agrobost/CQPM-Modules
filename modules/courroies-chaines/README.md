# Courroies et chaînes

Cours complet sur les transmissions par lien flexible, en neuf chapitres : types, cinématique, efforts, dimensionnement, montage, représentation, puis mémo et quiz.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/courroies-chaines/
- **Ton** : vouvoiement, précis, avec des calculs menés pas à pas
- **Origine** : artefact « Courroies et chaînes », version du 04/12/2026

## Fichiers

Un seul fichier, `index.html`. Figures en SVG, aucune bibliothèque externe.

## Couleurs

| Couleur | Sens |
|---|---|
| Bleu cyanotype `#0f4c8a` | fond des planches, trait blanc |
| Corail `#ff8a7a` | efforts et résultats clés, sur fond bleu |
| Rouge `#d7261e` | la même chose, sur fond papier |

## Notations

- 1 = roue d'entrée, 2 = roue de sortie. d1, d2 diamètres primitifs ; **Z1, Z2 en majuscule** ; **E entraxe** ; θ angle d'enroulement ; p pas ; X nombre de maillons.
- T brin tendu, t brin mou, T₀ tension de pose, Fu = T − t effort utile.
- α angle de gorge, f coefficient de frottement, f′ = f / sin(α/2).
- **r = n2/n1** en mécanique, **i = n1/n2** dans les catalogues. Écris toujours la définition à côté du nombre.

Ces lettres ne sont pas celles du module Engrenages (entraxe a, dents z). C'est voulu : chaque module suit les documents de son métier.

## À garder tel quel

- Les identifiants des chapitres : `essentiel`, `courroies`, `chaines`, `cinematique`, `efforts`, `dimensionner`, `montage`, `representer`, `memo`. Le module Frottement renvoie vers cette page.
- Leur ordre dans le tableau `order` du script.

## Pour modifier

Un calcul existe à deux endroits : l'exemple rédigé dans le texte et le calculateur dans le script. Une correction doit garder les deux d'accord. Les coefficients de catalogue viennent des sources citées dans la page.
