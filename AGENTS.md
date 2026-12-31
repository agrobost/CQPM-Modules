# CQPM Modules : contexte et règles pour les IA

Tu aides une personne de l'équipe à travailler sur ce dépôt. Avant de modifier quoi que ce soit, lis ce fichier en entier, puis la fiche `modules/<nom>/README.md` du module concerné. Réponds et écris en français.

## Le projet

Un site de cours de mécanique, en français, pour préparer un CQPM de technicien ou de concepteur en bureau d'études. L'accueil montre une icône par module. Chaque module est une page autonome avec son cours, ses animations, ses calculs et ses exercices.

- **Site** : https://agrobost.github.io/CQPM-Modules/
- **Mise en ligne** : GitHub Pages publie la branche `main` telle quelle. Ce qui arrive sur `main` est public quelques minutes plus tard.
- **Technique** : HTML, CSS et JavaScript écrits à la main. Pas de framework, pas de npm, pas d'étape de construction.
- **Équipe** : plusieurs personnes y travaillent en même temps, chacune avec son IA.

## Les règles à ne jamais enfreindre

1. **Un changement, un module.** Reste dans le dossier du module demandé. Si la demande en touche plusieurs, fais une branche par module.
2. **Garde le sens des couleurs, des lettres et des mots.** Dans un module, chaque couleur et chaque lettre désigne une grandeur précise. Les codes changent d'un module à l'autre et c'est voulu : n'harmonise jamais deux modules.
3. **Fais la plus petite modification possible.** Pas de réécriture, de reformatage, de découpage de fichier ni de framework. Les fichiers sont longs : cherche le passage, modifie-le sur place, et ne régénère jamais un fichier entier de mémoire.
4. **Ne renomme rien de ce qui sert d'adresse** : dossiers, fichiers, `id`, ancres `#…`, clés `localStorage`. Des liens et la progression enregistrée des élèves en dépendent.
5. **N'invente aucune donnée technique.** Une valeur, une norme ou une formule vient d'une source citée ou d'un calcul que tu montres. Dans le doute, demande à la personne.
6. **Écris des liens relatifs**, avec `index.html` en toutes lettres. Le site vit sous `/CQPM-Modules/` : un lien qui commence par `/` est cassé.
7. **Ne pousse jamais directement sur `main`.** Une branche et une pull request par changement. C'est une personne qui décide de fusionner, pas toi.
8. **Ne touche pas aux artefacts claude.ai d'origine.** Le dépôt en est une copie indépendante, et le travail se fait ici.

## Où se trouve quoi

```
index.html              accueil : les six compétences du CQPM, plan d'ensemble animé et une icône par module
icone/                  icône du site : icone.svg (le dessin) et ses deux copies PNG, à refaire si le dessin change
AGENTS.md               ce fichier ; CLAUDE.md et GEMINI.md y renvoient
README.md               présentation pour les humains
modules/<nom>/
  index.html            la page du module
  README.md             sa fiche : fichiers, couleurs, notations, ce qui ne doit pas bouger
  *.js, *.json, images  ses fichiers à lui, s'il en a
```

Aucun fichier n'est partagé entre deux modules. C'est un choix : deux personnes sur deux modules ne se gênent jamais, et une erreur ne casse qu'une page. Ne crée pas de dossier commun de styles ou de scripts.

## Les modules

« On dit » indique comment la page s'adresse au lecteur. Garde le même ton dans tout nouveau texte.

| Dossier | On dit | Repères à ne pas confondre |
|---|---|---|
| `engrenages` | vous | orange = roue menante, acier = roue menée, jaune = efforts ; entraxe a ; i = z2/z1 ; un treuil suivi dans trois onglets de calcul, ses données sourcées sont dans la fiche |
| `mecanismes` | tu | orange = entrée, bleu = sortie, hachures = pièce fixe ; numéros de la nomenclature ; quatre bases avec leur calcul, dont les lettres changent d'un onglet à l'autre |
| `composants` | tu | page « Composants mécaniques » ; bleu = ce qui tourne, gris = ce qui est fixe, laiton = le composant étudié, orange = l'effort, bordeaux = le cadre du catalogue ; repères 1 à 16 = la nomenclature du treuil ; L, d et C changent de sens selon la formule, qui les définit ; un cours sans QCM ni score ; cotes de catalogue dans `donnees.js`, sourcées |
| `courroies-chaines` | vous | corail = efforts et résultats ; entraxe E ; r = n2/n1 et i = n1/n2 ; angle de gorge α |
| `torseurs` | tu | page « Torseurs et liaisons » ; orange-rouge = force, violet = moment, bleu-vert = vitesse, rose = rotation ; {T 1→2} = action de 1 sur 2 ; dans le schéma cinématique, une couleur par groupe de pièces, 0 = bâti ; données dans `portail.js` ; résolution graphique : tracés à l'échelle, I = point de concours, S = pôle |
| `ressorts` | vous | orange = effort, vert = flèche, violet = couple ; formules écrites à deux endroits |
| `materiaux` | tu | une couleur par famille de matériaux ; lettres définies dans `LETTRES` ; ses neuf chapitres s'appellent des parties, « module » est réservé aux pages du site |
| `filaments` | tu | page « Impression 3D » ; framboise = fil imprimé et Bambu Lab, bleu = autres marques ; sous les fiches de filaments, vert, orange, framboise = oui, avec réserves, non ; dans l'onglet Dessiner, jaune = fil dans le vide ou endroit chargé ; un seul tableau `MACH` pour les 18 machines ; prix datés |
| `cao-simulation-pdm` | tu | bleu = libre ou en travail, ambre = en cours, vert = fixé ou validé, rouge = problème, violet = effort ; du bleu au rouge en 9 bandes = contrainte ; version 1, 2, 3 = pas de travail, révision A, B = validée ; une seule pièce, la patte MP-014 ; `patte3d.js` est généré ; un cours sans QCM ni score |
| `tolerances-geometriques` | tu | page « Cotation et tolérances », avec une partie « Lire un plan » (coupes, filetages, plan d'ensemble) ; orange = condition fonctionnelle (jeu, serrage, effort), bleu = zone de tolérance, rouge = hors tolérance, vert = plan de coupe ; vocabulaire ISO exact |
| `procedes-fabrication` | tu | bleu = la pièce, orange = chaud, fondu ou énergie, gris = outil, moule ou machine, rose = matière ajoutée, bleu clair = eau, air ou gaz, blanc = mouvement ; une fiche par procédé dans les fichiers `f-*.js` ; un cours sans QCM ni score ; chaque chiffre porte sa source |
| `frottement` | tu | une couleur par force ; formules dans `calculs.js` ; angle de gorge β |
| `besoin-solution` | tu | jaune = produit et solution, bleu = fonction principale FP, gris = contrainte FC, vert = besoin et but ; F0 à F3 = flexibilité ; un cours sans QCM ni score ; exemple du moteur de portail, données inventées et calculs sourcés |
| `planifier-projet` | tu | bleu = tâche, corail = chemin critique, hachures = marge, vert = fait ou date promise, ocre = argent, losange noir = jalon ; jours ouvrés écoulés ; un cours sans QCM ni score ; dates calculées dans `calcul.js` |
| `qualite-eco-conception` | tu | jaune = produit, bleu = preuve, rouge = défaillance, vert = environnement ; quatre couleurs fixes pour les étapes de la vie ; F = fréquence dans l'AMDEC ; un cours sans QCM ni score ; données et calculs dans `produit.js`, normes datées |

Exemples de pièges : le violet est un moment dans Torseurs, un couple dans Ressorts, le cône de frottement dans Frottement. L'entraxe s'écrit a dans Engrenages et E dans Courroies. Les deux sont justes.

## L'accueil suit le référentiel

L'accueil range les modules selon les six compétences du CQPM Concepteur modélisateur (MQ 1989 0056). Tout module a sa place dans une compétence : pas de rubrique « divers » ou « hors plan ».

| Compétence | Sur l'accueil | Modules |
|---|---|---|
| C1, C2, C3 | Analyse fonctionnelle, Cahier des charges, Solutions techniques | `besoin-solution` ; les trois titres ouvrent ses chapitres `#besoin`, `#cahier` et `#idees` |
| C4 Conception détaillée | Transmettre le mouvement | `engrenages`, `courroies-chaines`, `mecanismes`, `composants` |
| | Calculer les efforts | `torseurs`, `frottement`, `ressorts`, et la ligne « Résistance des matériaux », qui ouvre la partie 7 de `materiaux` (`#rdm`) |
| | Définir la pièce | `materiaux`, `tolerances-geometriques`, `procedes-fabrication` |
| | Modéliser et prototyper | `filaments`, `cao-simulation-pdm` |
| C5 et C6 | Pendant toute l'étude | `qualite-eco-conception` (C5), `planifier-projet` (C6) |

Un carré blanc porte une compétence (C4). Un rond porte le repère d'une pièce du plan (4). C1 à C4 sont les étages d'un arbre, de plus en plus gros ; C5 et C6 sont sous une cote, car elles couvrent toute l'étude. N'annonce sur l'accueil aucun module qui n'existe pas encore. Une seule ligne ouvre une partie d'un module : « Résistance des matériaux » (`data-m="rdm"`). Elle a son repère et sa pièce sur le plan, mais elle ne compte pas dans le nombre de modules.

## Conventions communes

- **Public** : des personnes en formation. Français simple, phrases courtes, un exemple par idée, et le terme exact du métier.
- **Nombres** : virgule décimale, espace insécable avant l'unité, unités du bureau d'études (mm, N, MPa, N·m, tr/min).
- **Apparence** : dans la plupart des modules, un commentaire en tête du premier `<style>` résume l'intention graphique (VOICE, IDEA, PICTURE, COLOUR, TYPE, LAYOUT). Lis-le avant de toucher à l'apparence.
- **Clair et sombre** : les couleurs passent par des variables CSS avec `light-dark()`. Toute nouvelle couleur doit être lisible dans les deux. Une page fait exception : l'accueil reste bleu.
- **Téléphone et ordinateur** : tout doit tenir à 390 px de large, sans défilement horizontal de la page.
- **Accessibilité** : une animation respecte `prefers-reduced-motion`, un réglage s'utilise aussi au clavier, un dessin a un `aria-label`, une couleur n'est jamais seule à porter une information.
- **Bouton de retour** : chaque module porte le même bouton « Retour à l'accueil » (`#retour-accueil`), volontairement discret : une petite maison au trait, sans fond, dans la couleur du texte de la barre, au début du menu ou à gauche du titre. Il n'ajoute pas de barre et ne change pas le menu. Le bouton et son style sont copiés dans chaque page. Seule la partie « Sa place ici » est propre au module ; le reste change dans tous les modules à la fois, ou pas du tout. C'est la seule exception à la règle 1.
- **Bibliothèques** : three.js et KaTeX viennent de cdnjs ou jsDelivr, à une version figée. Ne la change pas : les versions récentes de three.js ont supprimé des fonctions utilisées ici. Dans `filaments`, `procedes-fabrication` et `cao-simulation-pdm`, three.js est rangé dans le dossier du module. Si la 3D ne charge pas, un message ou un dessin à plat prend sa place, et le cours reste lisible.
- **Mémoire du navigateur** : tous les modules partagent le même `localStorage`. Une nouvelle clé commence par le nom du module.
- **Restes de claude.ai** : la balise `claude:search` et le code `window.claude` ne font rien ici. Laisse-les.
- **Fichier généré** : `materiaux/courbes.json` et `cao-simulation-pdm/patte3d.js` contiennent des données calculées. Ne les modifie pas à la main.

## Un beau site

Le site doit être beau, bien illustré, bien structuré et bien organisé. C'est une exigence, au même titre que l'exactitude. Elle porte sur ce que tu crées et sur ce qu'on te demande de changer. Elle ne t'autorise pas à refaire l'apparence du reste (règle 3) : si un passage te paraît en dessous, signale-le à la personne.

- **Le niveau à atteindre** : avant de dessiner, ouvre l'accueil (le plan d'ensemble), `mecanismes` (la vis à billes), `frottement` et `ressorts` (les pièces en 3D). Égale leur soin sans copier leur style : chaque module garde le sien.
- **Une belle illustration** montre le vrai objet, qu'on reconnaît sans lire la légende : bonnes proportions, volume, matière, repères lisibles. Chaque idée importante a la sienne. Un mot dans un rectangle n'est pas une illustration.
- **Un diagramme** (bête à cornes, pieuvre, FAST, organigramme) demande autant de soin qu'une pièce : formes alignées, espaces réguliers, traits qui s'arrêtent au bord des formes, aucun texte touché ni recouvert, et l'objet étudié dessiné, pas seulement nommé.
- **Une animation** sert quand le mouvement explique : une pièce qui tourne, un effort qui augmente, un montage étape par étape. Sinon, une image fixe suffit. Pas de mouvement pour décorer.
- **Une page bien organisée** traite une idée par section, sous un titre qui dit cette idée, avec le dessin tout près du texte qu'il explique. Le menu montre tout le contenu du module. Pas de long bloc de texte sans image.

## Vérifier avant de proposer

1. Lance un serveur à la racine du dépôt : `python3 -m http.server 8000` (sous Windows : `py -m http.server 8000`), puis ouvre http://localhost:8000/.
2. Ouvre le module depuis l'accueil, puis chaque onglet ou étape que tu as touché. La console du navigateur ne doit montrer aucune erreur.
3. Regarde la page en 390 px de large et en 1280 px, en thème clair et en thème sombre. Si tu as touché à l'apparence, fais des captures d'écran, regarde-les vraiment et compare-les aux pages citées dans « Un beau site ». Un texte recouvert, un trait qui dépasse ou un dessin pauvre se corrige avant de proposer.
4. Refais à la main au moins un calcul que tu as modifié.
5. Relis `git diff` : il ne montre que ce qui était demandé, et aucun lien vers `claude.ai/artifact`.
6. Si tu as changé un nom, un fichier, une couleur ou une notation, mets à jour la fiche du module.

Si tu ne peux pas lancer un navigateur, dis-le dans la pull request au lieu d'écrire que c'est testé.

## Ajouter un module

1. Crée `modules/<nom>/`, en français, en minuscules, sans accent, avec des tirets (`roulements`, `cotation-iso`).
2. Mets-y `index.html` et tous ses fichiers. Reprends l'en-tête d'un module existant : `lang="fr"`, `viewport`, `<title>`, thème clair et sombre. Reprends aussi son bouton de retour, du commentaire « Retour à l'accueil » jusqu'au lien `#retour-accueil`, et adapte « Sa place ici ». Pour un module de méthode, pars de `modules/besoin-solution` : c'est un cours qui explique et montre, sans QCM ni score, avec un vrai produit mécanique étudié en entier comme exemple. La fin de sa fiche dit quoi garder et quoi réécrire.
3. Écris `modules/<nom>/README.md` sur le plan des autres fiches.
4. Dans `index.html` à la racine, copie un `<li>` existant dans la compétence qui convient (voir « L'accueil suit le référentiel ») : `data-m` = nom du dossier, `--c` = couleur de la pièce désignée, `href="modules/<nom>/index.html"`, une icône SVG de 120 × 120 qui montre le sujet, le nom en `<b>`, et dans `<small>` ce que la page contient vraiment. Les `id` d'un SVG doivent être uniques dans la page. En C4, chaque module désigne une pièce du plan d'ensemble : ajoute-lui un repère (groupe `bl`) avec le même `data-m`, et le même numéro dans le `rep` de sa ligne. Les numéros suivent l'ordre des lignes.
5. Dans la même page, mets à jour le nombre de modules et la date du cartouche `<dl>`, et le résumé `claude:search`.
6. Ajoute une ligne au tableau de `README.md` et à celui de ce fichier.

## Travailler à plusieurs

- Pars toujours de `main` à jour. Nomme la branche `<module>/<sujet>`, par exemple `ressorts/exercice-raideur`.
- Avant de commencer, regarde les pull requests ouvertes : une seule personne à la fois sur un module.
- Message de commit et titre de pull request en français, qui disent ce qui change pour le lecteur du cours.
- Dans la pull request : ce qui change, pourquoi, la source des données, ce que tu as vérifié, et une capture d'écran si l'apparence change.
- Conflit dans `index.html` à la racine : garde les `<li>` des deux côtés, puis recompte les pages.
