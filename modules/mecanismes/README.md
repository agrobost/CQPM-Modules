# Mécanismes

Quatorze mécanismes animés, numérotés comme sur un plan.

- **Les bases**, avec leur calcul : bielle-manivelle, came, quatre barres, genouillère.
- **Les inventions** : vis à billes, croix de Malte, moteur Wankel, jambe de Jansen, joint homocinétique, variateur CVT, roue libre, échappement, régulateur à boules, serrure à goupilles.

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
- Le plan commun : nomenclature, Comment ça marche, Fiche technique, On le trouve dans, À savoir. Les quatre bases ont en plus « Le calcul », juste avant la fiche technique.

## Les quatre bases

Leurs courbes et leurs nombres sont calculés dans `MECH['<clé>']`, jamais écrits à la main. Les données de départ :

| Mécanisme | Données | Origine |
|---|---|---|
| Bielle-manivelle | r = 36 mm, L = 120 mm, couple constant de 18 N·m | exemple |
| Came | levée 10 mm en 65°, palier 16°, rayon de base 20 mm, galet de 8 mm, masse 0,1 kg, ressort 250 N + 30 N/mm | exemple |
| Quatre barres | cotes A, C, I, P, H, G et trois rayons de manivelle du chevalet C-228D-213-86 | notice Rimera |
| | charge de 60 kN à la montée et 30 kN à la descente | exemple |
| Genouillère | biellettes de 160 mm pour la presse, embout de 200 N/mm pour la sauterelle | exemple |

La came est suivie à sa vraie vitesse, pas à pas : si le ressort perd, la soupape décolle et retombe. Les contrepoids du chevalet sont réglés pour que le couple maximal soit le plus petit possible. Le dessin, lui, bouge toujours au ralenti.

Lettres : r, L, C, F, N et β (bielle), h, β, ω et ψ (came), a, b, c, d et μ (quatre barres), F, N, T et α (genouillère). La même lettre peut changer de sens d'un onglet à l'autre.

## Pour modifier

`MECH['<clé>']` contient la taille du dessin (`vw`, `vh`), l'état de départ (`init`), l'avance dans le temps (`step`), le dessin (`draw`), les valeurs affichées (`hud`) et les réglages (`controls`). Un nouveau mécanisme demande un onglet, un article sur le même plan et son entrée `MECH`. Le sommaire du bandeau se remplit tout seul à partir des onglets.

Pour les bases, trois ajouts facultatifs :

- `calc(S)` renvoie des nombres déjà mis en forme. Chaque `<span data-v="nom">` de l'article affiche le sien et suit les réglages.
- `<button class="voir" data-regle='{"L":180}'>` règle le dessin depuis le texte. Un second appui remet les valeurs de `state`.
- `si: S => …` dans un réglage le cache quand il ne sert pas, `reg: true` range les curseurs sur deux colonnes, `on(S, clé)` et `sync(S)` relient un curseur au mouvement.

Les épures de « Le calcul » sont des SVG écrits dans l'article (classe `epure`). Elles reprennent les couleurs du module.
