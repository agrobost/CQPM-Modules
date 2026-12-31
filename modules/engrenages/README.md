# Engrenages

Tous les types d'engrenages, un par onglet : animation 3D ou 2D, formules, avantages, limites, puis un comparatif et des exercices corrigés.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/engrenages/
- **Ton** : vouvoiement, précis et calme, comme une fiche de bureau d'études
- **Origine** : artefact « Types d'engrenages », version du 03/12/2026

## Fichiers

Un seul fichier, `index.html` : styles, puis texte, puis script. La bibliothèque three.js r128 se charge depuis cdnjs à la première vue 3D ; si elle manque, un message remplace la vue et le texte reste lisible.

## Couleurs

| Couleur | Sens |
|---|---|
| Orange `#ff6a1a` | roue menante |
| Acier `#dbe2e9` | roue menée |
| Jaune `#ffd23f` | efforts et repères |
| Cobalt `#1d46c8` | fond des vues animées |

## Notations

- Repères : 0 bâti, 1 pignon, 2 roue.
- m module, z nombre de dents, d diamètre primitif, d_a diamètre de tête, d_f diamètre de pied, p pas, b largeur, **a entraxe**, α = 20° angle de pression, β angle d'hélice.
- **i = ω1/ω2 = n1/n2 = z2/z1** (ISO 1122-1) : plus grand que 1 pour un réducteur, avec un signe moins si le sens s'inverse. **u = z2/z1** est toujours ≥ 1. Ce sont deux grandeurs différentes.

## À garder tel quel

- Les identifiants des 20 sections : `bases`, `droit`, `helicoidal`, `chevrons`, `interieur`, `cremaillere`, `conique-droit`, `conique-spiral`, `hypoide`, `vis-sans-fin`, `gauche`, `epicycloidal`, `harmonique`, `cycloidal`, `non-circulaire`, `croix-de-malte`, `magnetique`, `autres`, `comparatif`, `exercices`. Ce sont les adresses `#…` de la page.
- Leur ordre : il commande les boutons Précédent et Suivant.
- Le plan commun des fiches : Principe, Pour le bureau d'études, Schéma cinématique, Avantages, Limites, Où on le trouve, Le saviez-vous ? Une exception : l'onglet Croix de Malte est court, sa fiche complète et ses formules sont dans `mecanismes`.

## Pour modifier

- Une vue 3D est une fonction `SC['<nom>']`, appelée par `data-scene="<nom>"`. Une vue 2D est un objet `A2.<nom>`, appelé par `data-anim="<nom>"`.
- Un nouvel onglet demande trois choses : un lien dans le menu `#tabs`, une `section` de classe `tab` au bon endroit, et sa vue dans `SC` ou `A2`.
