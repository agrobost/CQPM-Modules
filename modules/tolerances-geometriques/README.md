# Cotation et tolérances

Cours sur la lecture de plan (coupes, sections, filetages, plan d'ensemble), puis sur la cotation fonctionnelle : ajustements ISO 286, chaînes de cotes, tolérances géométriques, états de surface, puis un dessin de définition complet. Le fil rouge est le vérin d'un moteur de portail. Des pièces contrôlées au comparateur sur un marbre illustrent la géométrie, et un quiz termine le module.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/tolerances-geometriques/
- **Ton** : tutoiement, précis comme un laboratoire de métrologie
- **Origine** : artefact « Tolérances géométriques animées », version du 26/11/2026, complété le 29/12/2026, partie « Lire un plan » ajoutée le 31/12/2026. Le dossier garde son nom d'origine, car des liens en dépendent.

## Fichiers

| Fichier | Contenu |
|---|---|
| `index.html` | la page, tous les textes, et les animations de la partie Géométrie |
| `iso286.js` | écarts et tolérances ISO 286 : arbres d à s, alésages D à H et JS, qualités 5 à 13, de 1 à 120 mm |
| `trait.js` | le trait du dessin technique : cotes, cadres, références, symboles de rugosité, hachures |
| `verin.js` | les pièces du vérin, dessinées en coupe et à l'échelle |
| `cotation.js` | les boutons à choix et les animations communs aux fichiers suivants |
| `solide.js` | petit moteur de volumes en SVG : pièces de révolution, prismes et filets, ouverts par un plan de coupe et hachurés |
| `plan.js`, `coupes.js`, `filets.js`, `ensemble.js` | la partie « Lire un plan » : la coupe et ce qu'on ne coupe pas, les cinq coupes et les sections, les filetages, le plan d'ensemble |
| `fonction.js`, `ajustements.js`, `chaines.js`, `etats.js`, `dessin.js` | un fichier par partie du menu |

L'ordre des `<script>` à la fin de la page compte : `iso286`, `trait`, `verin` et `cotation` d'abord, puis `solide` et `plan` avant `coupes`, `filets` et `ensemble`. Dessins en SVG, aucune bibliothèque externe.

## Couleurs

| Couleur | Sens |
|---|---|
| Orange (`--fn`) | la condition fonctionnelle : jeu, serrage, effort, surface fonctionnelle |
| Bleu (`--zone`) | zone de tolérance, et cotation choisie sur le dessin |
| Rouge (`--bad`) | hors tolérance, refusé |
| Vert (`--cou`) | le plan de coupe, sa trace et sa lettre, et rien d'autre |
| Bronze (`--bro`) | la bague, les rondelles et l'écrou en bronze |
| Gris acier (`--steel`, `--aci`) | la pièce en acier |
| Gris clair (`--alu`) | le carter et le nez en aluminium |
| Granit (`--granite`, `--stone`) | le marbre de contrôle et le bandeau |

## Notations

- Normes citées : ISO 128-3, ISO 6410-1, ISO 6433, ISO 286, ISO 14405, ISO 1101, ISO 5459, ISO 8015, ISO 21920, ISO 2768 (édition 2026) et ISO 22081. Leur état est donné sur la page « Relire et sources ». Cotes en mm, écarts en µm.
- Vocabulaire à respecter mot pour mot : élément tolérancé, élément de référence, référence spécifiée, zone de tolérance, cote théoriquement exacte (« cote encadrée » au premier emploi), exigence de l'enveloppe, du maximum et du minimum de matière. Une **taille** se mesure entre deux surfaces face à face ; le reste est une **distance**.
- Chaîne du palier : J = L − T − e − B − s (jeu, collerette à gorge, butée, âme du carter, roulement, circlip). Chaîne de la chape : Ja = a − b − 2c (ouverture, patte, rondelle).
- Dans `verin.js` et `dessin.js`, x = 0 est la face de la collerette de la vis, et x est négatif vers le moteur.
- Partie « Lire un plan » : dans `solide.js`, x suit l'axe du vérin, y va vers le lecteur, z monte. Le plan de coupe est y = c, et on garde la matière derrière lui. Deux pièces d'aluminium qui se touchent prennent `m-alu` et `m-alur`, hachures opposées. Une vis, un arbre plein, une bille ou une clavette ne sont jamais hachurés dans leur longueur.
- Les 14 symboles sont des dessins `<symbol>` réutilisés partout (`s-flat`, `s-circ`, `s-par`…), comme les lettres entourées E, M, L, P (`m-E`, `m-M`…). Ne les remplace pas par des caractères Unicode, mal affichés sur certains appareils.
- Les défauts sont très exagérés à l'écran : la page le dit, garde cette mention.

## D'où viennent les valeurs

- ISO 286 : calculées dans `iso286.js` et comparées aux tableaux publiés.
- Portées, logements et rugosités des roulements : manuel de maintenance SKF. Tolérances des roulements : ISO 492 et ISO 199.
- Circlip et gorge : DIN 471 (Seeger). Cales : DIN 988. Dégagement : DIN 509. Perte de serrage : DIN 7190.
- Filetage M10 : ISO 68-1 et ISO 724. Vis CHC : ISO 4762. Clavette 4 × 4 : ISO 773.
- Bague : ISO 4379 et catalogue SKF. Tige chromée : fiche UGICHROM.
- Données de l'exemple, donc inventées et annoncées comme telles : limites de jeu, efforts, Ø12 h6 et son battement, zone générale de 0,3, longueurs de la vis.

Une même valeur sert à plusieurs endroits. Si tu changes une cote de la vis, change `verin.js`, `plan.js` (profils `P.vis` et `P.carter`), `dessin.js`, `chaines.js`, la page de la chaîne du palier et celle de la vis dans Géométrie.

## À garder tel quel

- Les adresses `fonction-…`, `plan-…`, `ajustements-…`, `chaines-…`, `cours-…`, `ex-…`, `etats-…`, `dessin-…` et `quiz`, et celles des exemples (`planeite`, `parallelisme`…) : des liens renvoient vers elles.
- L'ordre des sections `.view` : il construit les liens « chapitre précédent » et « chapitre suivant ».
- L'onglet Géométrie porte deux rangées, le cours (`data-g="cours"`) et ses exemples (`data-g="ex"`).

## Pour modifier

- Chaque animation de la partie Géométrie est un objet ajouté à `scenes`. Le verdict (`verdict(…)`) affiche des nombres qui décrivent le défaut dessiné : si tu changes le dessin, la tolérance du cadre ou le verdict, change les trois.
- Une pièce du plan d'ensemble est une ligne de `N`, dans `ensemble.js` : repère, nombre, nom, matière, référence, sélecteur dans le dessin, point visé, rôle. Les repères suivent l'ordre des pièces de gauche à droite, pour que leurs traits ne se croisent pas.
- Les dix cotations du dessin complet sont les entrées de `S`, dans `dessin.js` : `t` titre, `g` tracé, `s` surfaces visées, `v` cadrage au téléphone, `p` pourquoi, `c` valeur, `m` contrôle.
- Une question du quiz est une entrée de `Q` : `q` question, `o` réponses, `a` numéro de la bonne (0 pour la première), `e` explication.
