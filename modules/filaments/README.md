# Choisir son imprimante 3D

Guide d'impression 3D pour débutant, en dix onglets : comment une imprimante travaille, dix familles de filaments, les critères qui font le prix, les logiciels marque par marque et les formats de fichier, dix-huit machines comparées, un questionnaire, le budget et les premiers essais, dix motifs de remplissage tracés couche par couche, le recyclage du fil, un lexique et les sources.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/filaments/
- **Ton** : tutoiement, conseils directs
- **Origine** : artefact « Choisir son imprimante 3D », version du 30/12/2026. Il remplace « Filaments et remplissage » et en reprend les fiches, le comparateur, le choix par usage et les motifs.

## Fichiers

| Fichier | Contenu |
|---|---|
| `index.html` | toute la page : textes, dessins SVG, tracés en canvas 2D, données et calculs |
| `polices/` | les deux polices, hébergées ici, et leurs licences (SIL Open Font License) |

La page ne charge rien depuis un autre site. Seuls les liens vers les sources en sortent.

## Couleurs

- Framboise (`--hot`, `--f1`) : le fil imprimé, la sélection, et Bambu Lab dans le comparatif.
- Bleu (`--blue`) : les autres marques.
- Jaune (`--sun`) et graphite (`--m1` à `--m3`) : le décor de la page et le châssis des machines. Dans le face-à-face, le fond jaune marque la meilleure valeur de la ligne.
- Vert, orange, framboise sous « Sur quelles Bambu Lab » : oui, avec réserves, non. Le mot est toujours écrit.
- Dans « ce que contient chaque fichier », le bleu montre une pièce encore modifiable et le framboise la pièce imprimée. Le 3MF est en deux couleurs, parce qu'il les garde.
- Chaque filament a sa couleur de bobine (`c`) : elle l'identifie dans toute la page.

## Données, dans les deux scripts

| Tableau | Contenu |
|---|---|
| `MACH` | les 18 machines : prix, volume, système de couleurs, températures, suivi, points forts, limites. Le tableau, le face-à-face, les fiches, le questionnaire et la frise du suivi en sortent |
| `SOFT` | la note de facilité du logiciel, par marque |
| `FIL` | les filaments : prix, température, notes de 1 à 5, compatibilité série P, X2D et série H (`k3`) |
| `CR` | les critères du comparateur de filaments |
| `USA` | les usages (« Ta pièce doit… ») et le filament conseillé |
| `MO` | les motifs de remplissage et leurs notes |

Le questionnaire classe les machines avec la fonction `choisir`. Les coûts et les durées sont calculés dans le bloc de leur onglet.

## À garder tel quel

- Les adresses des dix onglets : `comprendre`, `materiaux`, `criteres`, `logiciels`, `comparatif`, `choisir`, `demarrer`, `remplissage`, `recycler`, `lexique`.
- L'ancre `formats` : la partie sur les formats de fichier, dans l'onglet Logiciels.
- Les ancres `comparer` et `imprimante` : ce sont des adresses de l'ancienne page. Elles ouvrent le comparateur de filaments et la fiche de la X2D. L'ancien `choisir` parlait du filament, le nouveau parle de la machine.
- Les identifiants `id` des machines, des filaments et des motifs : les autres tableaux les citent.
- Les clés du navigateur : `filaments.reglages` et celles qui commencent par `fil.`

## Pour modifier

- Les prix des machines ont été relevés du 2 au 30 décembre 2026. Si tu en changes un, change aussi sa `date` dans `MACH`, et la source dans l'onglet Lexique.
- Les prix sont aussi écrits en toutes lettres dans « L'avis du guide, cas par cas » et dans « Avant de payer » : relis ces textes quand `MACH` change.
- « Avant de payer » cite des stocks et des promotions qui expirent dès le 31 décembre 2026 : c'est le premier passage à relire.
- Les titres du comparateur de filaments sont des conclusions (« Le PLA reste le plus facile ») : relis-les quand une note change.
- Ce que chaque logiciel ouvre a été relevé le 30 décembre 2026 : les liens sont dans l'onglet Lexique, sous « Formats de fichier ».
- La bague des formats est calculée par `bague` : cotes en mm au début du bloc. L'écart affiché est la flèche de la corde, 30 × (1 − cos(180° / facettes)), et la pièce compte 12 triangles par facette.
- Les notes de motifs viennent du wiki OrcaSlicer, sauf la gyroïde, qui est une estimation signalée comme telle.
- Une machine de plus ou de moins : le nombre 18 et « neuf rivales » sont écrits dans les textes et dans le script.
