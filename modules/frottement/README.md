# Frottement

Cours en 12 chapitres sur l'adhérence et le frottement, chaque étape avec un schéma 3D réglable et des formules calculées en direct, puis 12 exercices corrigés, un quiz et une fiche mémo.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/frottement/
- **Ton** : tutoiement, une étape = une idée
- **Origine** : artefact « Le frottement en mécanique », version du 22/12/2026

## Fichiers, dans l'ordre de chargement

| Fichier | Rôle |
|---|---|
| `index.html` | cadre de la page et styles, presque pas de texte |
| `calculs.js` | **toutes les formules** (`CALC`), au même endroit |
| `moteur.js` | cadre 3D commun, code couleur (`COL`), nombres (`fr`) |
| `schemas1.js`, `schemas2.js`, `schemas3.js` | les schémas 3D (`SCHEMAS`) |
| `cours.js` | les 12 chapitres (`CHAPITRES`), les réglages (`REGLAGES`), les sources (`SOURCES`) |
| `entrainement.js` | exercices, quiz, mémo et pièges |
| `page.js` | navigation, panneau, réglages |
| `vignettes/<chapitre>.webp` | image de chaque chapitre au sommaire |

Avant eux : KaTeX 0.16.9 et three.js 0.149.0, depuis jsDelivr.

## Couleurs

Bleu et blanc partout ; les couleurs vives sont réservées aux forces.

| Couleur | Grandeur | Dans une formule |
|---|---|---|
| Bleu `#1b62e6` | charge, poids P | `\cP{…}` |
| Rouge `#e0281b` | appui R | `\cR{…}` |
| Orange `#f57a00` | part du poids qui entraîne, T | `\cT{…}` |
| Vert `#0a9a55` | frottement F_f | `\cF{…}` |
| Violet `#7a3cf0` | cône, angle φ, action totale du sol S | `\cS{…}` |
| Rose `#dd1880` | résultante F_r, limite, résultat | `\cX{…}` |
| Encre `#17233d` | effort appliqué par l'utilisateur, F | sans macro |

Ces couleurs existent deux fois : dans `COL` (`moteur.js`, pour la 3D) et dans les variables CSS de `index.html` (pour le texte). Garde-les d'accord.

## Notations

μ coefficient de frottement (μs adhérence, μd glissement), φ angle de frottement avec tan φ = μ, α pente, **β angle de gorge** d'une courroie (le module Courroies l'appelle α). Forces en N, longueurs en mm, g = 10 m/s² pour des calculs simples.

## À garder tel quel

- Les identifiants des chapitres : `adherence`, `cone`, `pente`, `arc-boutement`, `coin`, `vis`, `serrage`, `palier`, `freins`, `courroie`, `roulement`, `lubrification`. Chacun sert d'adresse (`#pente-2` = chapitre pente, étape 2), de nom de vignette et de clé de progression.
- La clé du navigateur `frottement-2`.

## Pour modifier

- Une formule se corrige dans `calculs.js` : le cours et les schémas s'en servent. Relis ensuite les exercices, leurs corrigés et le mémo dans `entrainement.js`, où des formules et des nombres sont écrits à la main.
- Une étape est un objet de `CHAPITRES` : `t` titre, `h` texte, `reg` réglages visibles, `s` état du schéma, `f` formule calculée.
- Deux liens sortent du module : l'accueil (`../../index.html`, par le bouton `#retour-accueil` commun à tous les modules) et le module Courroies (`../courroies-chaines/index.html`).
