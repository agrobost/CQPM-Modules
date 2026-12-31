# Torseurs et liaisons

Cours en 26 chapitres et sept parties, de la force au torseur cinématique, avec le schéma cinématique au milieu, puis la résolution graphique tracée à l'échelle : laboratoires 3D, fiche mémo, pièges classiques, quiz, glossaire, sources et pages facultatives.

Les chapitres du schéma cinématique suivent un seul exemple, le moteur de portail des modules « Du besoin à la solution » et « Cotation et tolérances ». Ils expliquent et montrent, sans QCM ni score.

La partie 6, « La résolution graphique », fait pareil avec des tracés pas à pas : une élingue, une potence, le vantail du portail et l'arbre de treuil de `exercice`. Chaque tracé finit par une comparaison avec le calcul.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/torseurs/
- **Ton** : tutoiement, une idée à la fois
- **Origine** : artefact « Les torseurs en mécanique », version du 11/12/2026, complété le 29/12/2026 par le schéma cinématique (parties 4 et 5, et les mouvements), puis le 31/12/2026 par la résolution graphique (partie 6)

## Fichiers, dans l'ordre de chargement

| Fichier | Rôle |
|---|---|
| `index.html` | tout le texte du cours et les styles |
| `kit.js` | outils communs (`K`) : formules KaTeX, nombres, moteur 3D |
| `scenes.js` | laboratoires 3D et calculateurs (`S`) |
| `dessin.js` | dessin au trait (`D2`) : flèches, numéros, et les 11 symboles de liaison de face, en bout et dans l'espace |
| `portail.js` | **données et calculs du moteur de portail** (`PO.D`), sa coupe et son schéma vu de dessus |
| `portail3d.js` | le même moteur en 3D, avec le schéma en calque, et les symboles en 3D (`S3`) |
| `cinematique.js` | chapitres `schema`, `symboles`, `classes`, `graphe`, `tracer` (`SC`) |
| `lecture.js` | chapitre `lire` : compresseur, étau, essuie-glace, symboles des transmissions, réducteur |
| `calculs.js` | chapitres `efforts-verin`, `vitesses-verin`, `mobilite` |
| `graphique.js` | la feuille quadrillée, la règle et le déroulé pas à pas (`SG`) ; chapitres `force-dessinee` et `deux-forces` |
| `epures.js` | chapitres `trois-forces`, `vantail-graphique` et `funiculaire` : `SG.potence`, `SG.vantail`, `SG.esquisse`, `SG.funiculaire`, `SG.corde` |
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

Dans les chapitres du schéma cinématique, une couleur par groupe de pièces, toujours avec son numéro :

| Couleur | Groupe |
|---|---|
| Gris (`--c0`) | 0, pilier, le bâti |
| Bleu (`--c1`) | 1, corps du vérin |
| Ocre (`--c2`) | 2, vis |
| Vert (`--c3`) | 3, tige |
| Brun (`--c4`) | 4, vantail |

`--p0` à `--p4` remplissent les pièces, `--s0` à `--s4` les colorent en 3D. Dans la planche des symboles et les liaisons en 3D : gris = pièce fixe, bleu = pièce mobile. Dans `lire`, chaque machine reprend 0 à 3 dans le même ordre.

Dans la partie 6, les forces restent orange-rouge et les pièces gardent leur numéro (potence : 0 mur, 1 poutre, 2 tirant, 3 palan). Trait mixte noir = droite d'action. Trait bleu = construction (point de concours, rayons, funiculaire). Violet = le moment fléchissant lu sur le funiculaire.

## Notations

- {T 1→2} est l'action de 1 sur 2. X, Y, Z pour la résultante ; L, M, N pour le moment.
- Le point de réduction est toujours écrit : un torseur sans son point ne veut rien dire.
- BABAR : M_B = M_A + BA ∧ R.
- 11 liaisons, symboles de la NF EN ISO 3952. Noms d'atelier (rotule, linéaire annulaire…), le nom récent à côté.
- Moteur de portail : O gond, A attache du pilier, B palier de la vis, C écrou, D guidage de la tige, E chape du vantail. Vue de dessus, x suit le vantail fermé, y va vers la cour.
- Résolution graphique : dynamique = les forces bout à bout ; I = point de concours ; a, b, c = points du dynamique ; S = pôle (pas P, qui est la charge). « Force », « droite d'action », « norme » : pas « support » ni « module ».
- h = m + Is − 6(n − 1), avec n groupes, bâti compris.
- Nouvelle formule : utilise les macros de `kit.js` (`\cF`, `\cM`, `\T`, `\Tc`, `\Nm`…), jamais une couleur écrite à la main.

## À garder tel quel

- Les données de `PO.D` : implantation, vis Tr 20×4, 18 mm/s, vent, 1 500 N et 3 300 N sont les mêmes dans « Du besoin à la solution » et « Cotation et tolérances ». Si l'une change, tout change. Seule la vitesse du moteur, 3 000 tr/min, est propre à ce module.
- Le corps du vérin est le groupe 1 ici, et le bâti 0 dans « Du besoin à la solution » : c'est voulu, et expliqué dans `classes`.
- Le réducteur du moteur est un ensemble acheté : il reste blanc sur la coupe.
- L'identifiant de chaque section de classe `view` : c'est à la fois l'adresse `#…` et la progression enregistrée.
- Les attributs `data-kind`, `data-group`, `data-title`, `data-desc` : ils construisent le menu et le numéro de chapitre.
- Les échelles des tracés (potence : 1:20 et 1 cm = 500 N ; vantail : 1:20 et 1 cm = 200 N ; treuil : 1:2 et 1 cm = 300 N) : la feuille est dimensionnée pour elles, sur téléphone aussi. Une lecture à la règle est arrondie au millimètre, comme une vraie.
- Les données du vantail viennent de `PO.D`, celles du treuil sont les mêmes que dans `exercice`.
- Le lien vers https://schema-cinematique.com/ dans `schema`, `tracer`, `mobilite` et `sources`. Ce que le cours en dit a été essayé le 30/12/2026, version gratuite : si le site change, refais l'essai avant de changer le texte.
- Les clés du navigateur `torseurs-progression`, `torseurs-pv`, `torseurs-tr`.

## Pour modifier

Un laboratoire est une fonction `S.lab…` de `scenes.js`, reliée à sa section dans la table `INIT` de `page.js`. Les chapitres du schéma cinématique font pareil avec `SC.…`.

Un tracé est une fonction `SG.…` : une liste d'étapes `E`, un dessin `des(largeur, étape, avancement)`, un texte et un tableau par étape, et des curseurs. `SG.epure` fait le reste (boutons, clavier, mouvement réduit). Les longueurs sont en centimètres de papier : multiplie par `u`.

Pour un symbole : `D2.sym('piv', x, y, angle, 'c1', 'c2')`, avec `enc`, `piv`, `gli`, `hel`, `pgl`, `sdo`, `rot`, `apl`, `lan`, `lre` ou `pon`. La première couleur est celle du groupe qui entoure ou qui porte.

Pour contrôler l'hyperstatisme, dans la console : `SC.compte('pz', 'pz')` donne Is = 29, m = 1, h = 6.
