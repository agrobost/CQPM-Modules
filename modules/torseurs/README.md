# Torseurs

Cours en 12 chapitres sur les torseurs, de la force au torseur cinématique, avec des laboratoires 3D, une fiche mémo, les pièges classiques, un quiz, un glossaire et des pages facultatives.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/torseurs/
- **Ton** : tutoiement, une idée à la fois
- **Origine** : artefact « Les torseurs en mécanique », version du 11/12/2026

## Fichiers, dans l'ordre de chargement

| Fichier | Rôle |
|---|---|
| `index.html` | tout le texte du cours et les styles |
| `kit.js` | outils communs (`K`) : formules KaTeX, nombres, moteur 3D |
| `scenes.js` | laboratoires 3D et calculateurs (`S`) |
| `page.js` | menu, progression, adresses, quiz |

Avant eux : three.js 0.149.0, KaTeX 0.16.9 et son module auto-render, depuis jsDelivr.

## Couleurs

Une couleur par grandeur, la même dans le texte, les formules et la 3D.

| Couleur | Grandeur | Dans une formule |
|---|---|---|
| Orange-rouge (`--F`) | force, résultante | `\cF{…}`, `\vF`, `\vR` |
| Violet (`--M`) | moment | `\cM{…}` |
| Bleu-vert (`--V`) | vitesse | `\cV{…}` |
| Rose (`--W`) | vitesse de rotation | `\cW{…}` |

## Notations

- {T 1→2} est l'action de 1 sur 2. X, Y, Z pour la résultante ; L, M, N pour le moment.
- Le point de réduction est toujours écrit : un torseur sans son point ne veut rien dire.
- BABAR : M_B = M_A + BA ∧ R.
- 11 liaisons, symboles de la NF EN ISO 3952.
- Nouvelle formule : utilise les macros de `kit.js` (`\cF`, `\cM`, `\T`, `\Tc`, `\Nm`…), jamais une couleur écrite à la main.

## À garder tel quel

- L'identifiant de chaque section de classe `view` : c'est à la fois l'adresse `#…` et la progression enregistrée.
- Les attributs `data-kind`, `data-group`, `data-title`, `data-desc` : ils construisent le menu et le numéro de chapitre.
- Les clés du navigateur `torseurs-progression`, `torseurs-pv`, `torseurs-tr`.

## Pour modifier

Un laboratoire est une fonction `S.lab…` de `scenes.js`, reliée à sa section dans la table `INIT` de `page.js`.
