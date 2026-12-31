# Matériaux

Cours complet sur les matériaux, de zéro au CQPM : 9 parties, 55 leçons, exercices corrigés, quiz, examen blanc, 99 fiches, mémo et glossaire.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/materiaux/
- **Ton** : tutoiement, français simple, un exemple par idée
- **Origine** : artefact « Module matériaux CQPM », version du 22/12/2026

## Fichiers, dans l'ordre de chargement

| Fichier | Rôle |
|---|---|
| `index.html` | texte des leçons et styles |
| `donnees.js` | fiches (`FI`), glossaire (`GLO`), lettres des formules (`LETTRES`), tableaux de valeurs |
| `cours.js` | programme (`PROG`), questions des leçons (`QB`), exercices (`EXOS`) |
| `decodeur.js` | lecture d'un nom : `decode("42CrMo4")` |
| `app.js` | navigation, recherche, graphiques, calculateurs, jeux, progression |
| `courbes.json` | courbes par fiche, lues par `fetch` à l'ouverture (demande un serveur, même local) |

Aucune bibliothèque externe.

## Couleurs

Une couleur par famille de matériaux, la même dans les fiches, les dessins et les graphiques.

| Code | Famille |
|---|---|
| `fe` bleu | aciers et fontes |
| `nf` orange | alu, cuivre, titane et autres métaux |
| `po` violet | plastiques |
| `el` vert d'eau | caoutchoucs |
| `ce` jaune | céramiques, verre, béton |
| `co` rose | composites |
| `bo` vert | bois et papier |

Le bandeau est bleu de Prusse. Le carmin (`--car`) signale un danger ou une erreur.

## Notations

- Le tableau `LETTRES` de `donnees.js` fait foi : lettre, lecture, sens, unité. Re, Rm, Rp0,2, A, E, G, σ, τ, ε, Mf, Mt, λ…
- Contrainte à ne pas dépasser : Rpe = Re ÷ s, avec s coefficient de sécurité.
- Noms de matériaux écrits comme dans la norme : S235JR, 42CrMo4, X5CrNi18-10, EN AW-6082.

## À garder tel quel

- L'identifiant d'une leçon est le même dans `PROG` (`i`), dans `index.html` (`c-<id>`) et dans l'adresse `#<id>`. Il sert aussi de clé de progression.
- L'identifiant d'une fiche est le même dans `FI` (`i`), dans `courbes.json` (`i`) et dans l'adresse `#fiche-<id>`.
- Dans `QB`, la bonne réponse est toujours écrite en premier : la page mélange l'ordre à l'affichage.
- Les clés du navigateur `module-mat` et `module-mat-as`.

## Pour modifier

- Nouvelle leçon : une entrée dans `PROG`, une section `c-<id>` dans `index.html`, ses questions dans `QB`. Le nombre de leçons s'affiche tout seul ; « Neuf parties », dans l'introduction, est écrit à la main.
- Nouvelle fiche : une ligne dans `FI`, avec les champs décrits en tête de `donnees.js`. Chaque valeur vient d'une norme ou d'un catalogue ; la partie Sources de la page les cite.
- La page renvoie vers le module Impression 3D (`filaments`) pour les prix et les réglages d'impression.
