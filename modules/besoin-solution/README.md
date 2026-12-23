# Du besoin à la solution

Cours en 11 chapitres et 40 sections sur l'analyse fonctionnelle, le cahier des charges et le choix d'une solution. Chaque section explique une idée et la montre sur un schéma, souvent à manipuler. Il couvre les compétences 1, 2 et 3 du CQPM Concepteur modélisateur (MQ 1989 0056). S'y ajoutent un mémo, une feuille « Mon projet » à remplir et une petite page de 5 exercices facultatifs.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/besoin-solution/
- **Ton** : tutoiement ; un collègue qui explique, jamais un examinateur
- **Origine** : écrit pour ce dépôt en décembre 2026, sans artefact claude.ai

Ce module sert aussi de **modèle** pour les prochains modules de méthode : voir « Reprendre ce modèle » à la fin.

## Un cours, pas un contrôle

C'est la demande d'origine, à respecter dans toute modification :

- **Le texte explique tout.** Aucun QCM, aucun quiz, aucune phrase à classer, aucun score, aucune coche de réussite dans le cours.
- **Un schéma montre.** On peut y toucher pour voir un effet, jamais pour répondre à une question. Il a déjà du sens avant qu'on y touche.
- **Les exercices restent à part**, dans une seule page, peu nombreux, avec leur solution à déplier. Rien n'y est noté ni enregistré, et rien n'y renvoie comme à une étape obligatoire.
- **Les exemples viennent du quotidien** : lampe de poche, parapluie, cafetière, chaise. Pas de mécanisme à connaître avant de commencer, et pas d'objet pris dans un autre module.

## Fichiers, dans l'ordre de chargement

| Fichier | Rôle |
|---|---|
| `index.html` | cadre de la page et styles, presque pas de texte |
| `exemple.js` | **les données de l'exemple** (`EXEMPLE`) : milieux, fonctions, tri croisé, solutions notées, nomenclature, coûts |
| `lampe.js` | la lampe de poche, allumée ou en vue éclatée, dessinée en canvas 2D (`Lampe`) |
| `outils.js` | présentations qui ne connaissent pas le sujet (`OUTILS`) : comparer, blocs, reecrire, tableau |
| `outils-besoin.js` | schémas propres au sujet : pieuvre, FAST, tri croisé, matrice de choix, TRIZ, brevet, valeur… |
| `cours.js` | les 3 parties (`PARTIES`) et les 11 chapitres (`CHAPITRES`) |
| `entrainement.js` | exercices facultatifs, mémo, lexique, normes, sources |
| `projet.js` | la feuille « Mon projet » |
| `page.js` | adresses, accueil, chapitres, dernier chapitre lu |

Aucune bibliothèque. Un double-clic sur `index.html` suffit pour l'essayer.

## Couleurs

| Couleur | Sens | Variable |
|---|---|---|
| Rose | besoin, milieux extérieurs | `--be` |
| Bleu | fonction principale, FP | `--fp` |
| Ambre | fonction contrainte, FC | `--fc` |
| Violet | solution, pièce du produit | `--so` |
| Vert citron | fond et repères de la page, aucun sens technique | `--citron` |

Ce qui n'a pas ce sens (exigence, option, brevet, marque…) reste noir. Le vert et le rouge disent « convient » ou « ne convient pas », toujours avec un signe.

## Notations

FP1, FP2 : fonctions principales. FC1 à FC4 : fonctions contraintes. F0 à F3 : flexibilité, de nulle à forte. **F n'est pas une force ici.** Le poids d'une fonction est son importance dans le tri croisé, pas une masse.

## Un exemple inventé

L'objet suivi est une lampe de poche à une pile AA, pour les coupures de courant. **Tout est inventé pour le cours** : le client, les niveaux demandés, les votes, les notes, les masses, les cotes et les coûts. La page le dit au chapitre 1 et sous chaque schéma chiffré.

Deux exceptions, avec leur source dans `SOURCES` : la taille et la masse de la pile AA, et la date du brevet de 1899. L'énergie de 2 Wh par pile est une hypothèse, écrite comme telle.

## À garder tel quel

- Les identifiants des chapitres : `besoin`, `bete-a-cornes`, `pieuvre`, `criteres`, `fast`, `cahier`, `idees`, `brevets`, `valeur`, `choix`, `avant-projet`. Chacun sert d'adresse (`#pieuvre` = le chapitre, `#pieuvre-3` = sa troisième section) et de clé dans « Mon projet ».
- Les adresses `#exercices`, `#mon-projet`, `#memo`, `#lexique`, `#normes`, `#sources`.
- Les clés du navigateur `besoin-solution-progression` (le dernier chapitre ouvert, rien d'autre) et `besoin-solution-projet`.
- L'ordre de la liste `dossier` d'un chapitre : la feuille « Mon projet » retient les positions. Ajoute les nouvelles lignes à la fin.

## Pour modifier

- Un chapitre est un objet de `CHAPITRES` : `intro`, les sections `et`, puis `retenir` et `dossier`. Une section : `t` titre, `h` texte, `o` nom du schéma, `s` son état, `plus` texte à déplier.
- Les votes (`duels`), les notes (`solutions`) et les coûts (`nomenclature`) sont dans `exemple.js`. Les poids, les moyennes et les parts se calculent tout seuls. Les textes qui les commentent, eux, sont écrits à la main : relis `cahier-3`, `valeur-2`, `choix-2`, `choix-3`, `avant-projet-1`, `avant-projet-3` et `avant-projet-4`.
- Les cotes de la lampe sont dans `COTES`, au début de `lampe.js`. Les interfaces (`jeux`) les reprennent.
- L'état des normes (`NORMES`) porte sa date de vérification. Revérifie sur la boutique AFNOR avant d'y toucher, et change la date.
- L'AMDEC n'a volontairement qu'une section (`fast-3`) : elle appartient à la compétence 5.

## Reprendre ce modèle

Pour un nouveau module de méthode :

1. Copie le dossier sous son nouveau nom, puis suis « Ajouter un module » dans [AGENTS.md](../../AGENTS.md#ajouter-un-module).
2. **Garde** `outils.js` et `page.js`. Ce sont des copies : chaque module a la sienne, on ne partage aucun fichier. Dans `page.js`, change la clé `CLE`, le titre et le grand dessin de l'accueil (`HEROS`).
3. **Réécris** `exemple.js`, `cours.js` et `entrainement.js`. Remplace `outils-besoin.js` et `lampe.js` par les schémas du nouveau sujet. Retire `projet.js` s'il ne sert pas.
4. **Choisis un autre objet simple** comme exemple, connu de tous et sans rapport avec les projets de l'équipe. S'il est inventé, dis-le.
5. **Choisis d'autres couleurs** : une par notion du sujet, écrites dans la fiche avant de commencer. Change aussi la couleur de fond, pour qu'on reconnaisse le module.
6. **Suis « Un cours, pas un contrôle »** ci-dessus : c'est ce qui fait la méthode, avec deux à cinq sections par chapitre, un seul exemple suivi du début à la fin, une source datée pour chaque norme, « À retenir » et « Pour ton rapport » en fin de chapitre.
