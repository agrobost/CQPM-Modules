# Mécanismes de génie

Dix mécanismes animés, numérotés comme sur un plan : vis à billes, joint homocinétique, variateur CVT, croix de Malte, échappement, moteur Wankel, jambe de Jansen, roue libre, régulateur à boules, serrure à goupilles.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/mecanismes/
- **Ton** : tutoiement (« Suis la bille jaune »), curieux et concret
- **Origine** : artefact « Mécanismes de génie », version du 10/12/2026

## Fichiers

Un seul fichier, `index.html`. Dessins en canvas 2D, aucune bibliothèque externe.

## Couleurs

| Couleur | Sens |
|---|---|
| Orange (`--c-in`) | pièce d'entrée |
| Bleu (`--c-out`) | pièce de sortie |
| Hachures (`--c-fix`) | pièce fixe |
| Jaune (`--yel`) | bandeau, numéro sélectionné et bille repère à suivre des yeux |

Les dessins lisent ces variables CSS : change une couleur dans `:root`, pas dans le code du dessin.

## À garder tel quel

- La clé de chaque mécanisme, par exemple `vis-a-billes`. Elle est la même dans l'onglet (`t-<clé>`, `data-key`), l'article (`m-<clé>`, `data-key`), le script (`MECH['<clé>']`) et l'adresse `#<clé>`.
- Les numéros de la nomenclature (`data-n`) : ils correspondent aux bulles du dessin (`balloons`).
- Le plan commun : nomenclature, Comment ça marche, Fiche technique, On le trouve dans, À savoir.

## Pour modifier

`MECH['<clé>']` contient la taille du dessin (`vw`, `vh`), l'état de départ (`init`), l'avance dans le temps (`step`), le dessin (`draw`), les valeurs affichées (`hud`) et les réglages (`controls`). Un nouveau mécanisme demande un onglet, un article sur le même plan et son entrée `MECH`.
