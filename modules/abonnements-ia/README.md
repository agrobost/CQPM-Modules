# Abonnements IA

Comparatif neutre de cinq abonnements IA pour étudiants en France (ChatGPT, Claude, Gemini, Mistral, Perplexity) : matrice de 25 critères, fiches, tarifs, aide au choix, méthode et sources.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/abonnements-ia/
- **Ton** : vouvoiement, neutre, style infographie de quotidien
- **Origine** : artefact « Comparatif abonnements IA », version du 09/12/2026

## Fichiers

Un seul fichier, `index.html`. Aucune bibliothèque externe.

## Couleurs

Page toujours sombre, fond marine.

| Couleur | Sens |
|---|---|
| Turquoise `#4fc1c6` | inclus |
| Bleu `#4a5ee2` | limité ou partiel |
| Case vide | absent |
| Rouge `#e8452c` | indisponible en France |
| Jaune `#f7e463` | repère, sélection |

Chaque état a aussi un signe (●, ◐, –, ✕) : la couleur seule ne suffit pas.

## Données, dans le script

| Tableau | Contenu |
|---|---|
| `PV` | les cinq services : textes, cinq points forts, cinq limites, offre étudiante, sources |
| `PL` | les offres et leurs prix |
| `ROWS` | les 25 critères : pour chaque service, quatre notes (gratuit, petit budget, standard, premium) et une explication |
| `NEEDS`, `PROF`, `BUD` | usages, profils et budgets de l'aide au choix |

Notes : `1` inclus, `.5` limité, `0` absent, `"x"` indisponible en France.

## À garder tel quel

- La neutralité : mêmes critères pour tous, cinq points forts et cinq limites chacun, ordre alphabétique, aucune note globale. La mention « préparé avec Claude » reste visible.
- Les adresses `matrice`, `fiches`, `tarifs`, `choix`, `methode`.
- La clé du navigateur `cmpIA.v1`.

## Pour modifier

- Une information change : mets à jour la donnée, sa source, et la date « Vérifié le 9 décembre 2026 » partout où elle apparaît. N'écris jamais un prix ou un quota de mémoire.
- L'offre étudiante de Google se termine le 31/12/2026 (`DEADLINE`) : la page adapte alors une partie des textes toute seule, le reste est à relire.
