# Engrenages

Tous les types d'engrenages, un par onglet : animation 3D ou 2D, formules, avantages, limites, puis un comparatif et des exercices corrigés. Avant eux, trois onglets font un calcul complet sur un treuil à manivelle : l'effort sur la dent, l'effort sur l'arbre, le choix du module.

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
| Blanc | cotes, axes, et cadre du module à prendre |
| Brun `#8a2f04` | partie durcie d'une dent, seulement dans la figure des quatre traitements |

## Notations

- Repères : 0 bâti, 1 pignon, 2 roue.
- m module, z nombre de dents, d diamètre primitif, d_a diamètre de tête, d_f diamètre de pied, p pas, b largeur, **a entraxe**, α = 20° angle de pression, β angle d'hélice.
- **i = ω1/ω2 = n1/n2 = z2/z1** (ISO 1122-1) : plus grand que 1 pour un réducteur, avec un signe moins si le sens s'inverse. **u = z2/z1** est toujours ≥ 1. Ce sont deux grandeurs différentes.
- Efforts sur la dent : F_t tangentiel, F_r radial, F_n total le long de la ligne d'action, F_a axial. C1 couple du pignon, C2 couple de la roue.
- Arbre : L entre paliers A et B, x du palier A au pignon, R_A et R_B réactions, M_f moment fléchissant, M_i moment idéal, d diamètre.
- Dent : h hauteur, e épaisseur au cercle primitif, k = b/m, R_pe = R_e/s, K_v facteur de vitesse, σ contrainte au pied, σ_H pression de Hertz.

## À garder tel quel

- Les identifiants des 23 sections : `bases`, `effort-dent`, `effort-arbre`, `choix-module`, `droit`, `helicoidal`, `chevrons`, `interieur`, `cremaillere`, `conique-droit`, `conique-spiral`, `hypoide`, `vis-sans-fin`, `gauche`, `epicycloidal`, `harmonique`, `cycloidal`, `non-circulaire`, `croix-de-malte`, `magnetique`, `autres`, `comparatif`, `exercices`. Ce sont les adresses `#…` de la page.
- Leur ordre : il commande les boutons Précédent et Suivant.
- Le plan commun des fiches : Principe, Pour le bureau d'études, Schéma cinématique, Avantages, Limites, Où on le trouve, Le saviez-vous ? Une exception : l'onglet Croix de Malte est court, sa fiche complète et ses formules sont dans `mecanismes`.

## Le treuil des trois onglets de calcul

- **Du catalogue haacon, Tango 500 (p. 51)** : 500 kg, câble de 5 mm, tambour de 60 mm, effort de 200 N, manivelle de 250 mm, 46 mm de câble par tour, rapport 4,5, carter de 170 mm.
- **Choisi pour l'exemple** : 18 et 81 dents, module 3, largeur 30 mm, arbre de 22 mm, 130 mm entre paliers, pignon à 25 mm du palier A. Le catalogue ne donne pas les dents du vrai treuil.
- **Aciers** : C45 et 42CrMo4 d'après les fiches Saarstahl, avec R_e selon le diamètre (430 MPa de 16 à 40 mm, 370 de 40 à 100 mm pour le C45 trempé et revenu).
- **Limites** : le pignon penche de 0,5 mm par mètre au plus (Shigley, tableau 7-2). Pression admise de 280, 610, 690 et 1 400 MPa : ce sont les couples du catalogue KHK 2025 remis dans la formule de Hertz de la page, pour le module 3, 20 dents, 30 mm de large.
- **Dans le code** : `DENT` et `ARBRE` calculent, `ACIER` contient les aciers. Un nombre changé dans le texte se change aussi là, et l'inverse.

## Pour modifier

- Une vue 3D est une fonction `SC['<nom>']`, appelée par `data-scene="<nom>"`. Une vue 2D est un objet `A2.<nom>`, appelé par `data-anim="<nom>"`. Une figure fixe est une fonction `FIG.<nom>`, appelée par `<svg data-fig="<nom>">` dans une `<figure class="figf">`.
- Dans la scène `treuil`, les boutons `data-vue` changent de cadrage et de légende. Les étiquettes sont du texte accroché à la scène (`S.etiq`).
- Un nouvel onglet demande trois choses : un lien dans le menu `#tabs`, une `section` de classe `tab` au bon endroit, et sa vue dans `SC` ou `A2`.
