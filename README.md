# CQPM Modules

Cours de mécanique interactifs, en français, pour préparer un CQPM de technicien ou de concepteur en bureau d'études.

**Le site : https://agrobost.github.io/CQPM-Modules/**

## Les modules

| Module | Contenu | Dossier et fiche |
|---|---|---|
| [Engrenages](https://agrobost.github.io/CQPM-Modules/modules/engrenages/) | 16 types animés, calcul complet d'une dent et de son arbre, exercices | [`engrenages`](modules/engrenages/README.md) |
| [Mécanismes](https://agrobost.github.io/CQPM-Modules/modules/mecanismes/) | 14 mécanismes animés, dont les quatre bases avec leur calcul | [`mecanismes`](modules/mecanismes/README.md) |
| [Composants mécaniques](https://agrobost.github.io/CQPM-Modules/modules/composants/) | Une ligne d'arbre de treuil complète, en 3D : arbre, roulements, clavettes, accouplement, visserie, circlips, joints, graissage, moteurs et montage, en 18 chapitres | [`composants`](modules/composants/README.md) |
| [Courroies et chaînes](https://agrobost.github.io/CQPM-Modules/modules/courroies-chaines/) | Cours et quiz | [`courroies-chaines`](modules/courroies-chaines/README.md) |
| [Torseurs et liaisons](https://agrobost.github.io/CQPM-Modules/modules/torseurs/) | Cours en 26 chapitres, dont le schéma cinématique et la résolution graphique | [`torseurs`](modules/torseurs/README.md) |
| [Ressorts](https://agrobost.github.io/CQPM-Modules/modules/ressorts/) | Cours 3D et 17 exercices | [`ressorts`](modules/ressorts/README.md) |
| [Matériaux](https://agrobost.github.io/CQPM-Modules/modules/materiaux/) | 55 leçons, dont la résistance des matériaux (RDM), 99 fiches et un examen blanc | [`materiaux`](modules/materiaux/README.md) |
| [Impression 3D](https://agrobost.github.io/CQPM-Modules/modules/filaments/) | Matières, règles de dessin, logiciels, recyclage et 18 machines comparées | [`filaments`](modules/filaments/README.md) |
| [CAO, simulation et PDM](https://agrobost.github.io/CQPM-Modules/modules/cao-simulation-pdm/) | Modèle 3D, éléments finis et gestion des révisions, en 20 chapitres, sur une seule pièce suivie du premier trait à la version validée | [`cao-simulation-pdm`](modules/cao-simulation-pdm/README.md) |
| [Cotation et tolérances](https://agrobost.github.io/CQPM-Modules/modules/tolerances-geometriques/) | Lire un plan (coupes, sections, filetages, plan d'ensemble), ajustements, chaînes de cotes, tolérances géométriques, états de surface, dessin complet et quiz | [`tolerances-geometriques`](modules/tolerances-geometriques/README.md) |
| [Procédés de fabrication](https://agrobost.github.io/CQPM-Modules/modules/procedes-fabrication/) | 136 procédés animés en 15 familles, dont 12 en 3D ; choix, comparaison, coûts et règles de dessin | [`procedes-fabrication`](modules/procedes-fabrication/README.md) |
| [Frottement](https://agrobost.github.io/CQPM-Modules/modules/frottement/) | Cours 3D en 12 chapitres, exercices et quiz | [`frottement`](modules/frottement/README.md) |
| [Du besoin à la solution](https://agrobost.github.io/CQPM-Modules/modules/besoin-solution/) | Analyse fonctionnelle, cahier des charges et choix d'une solution : cours en 11 chapitres, mémo et fiche de projet | [`besoin-solution`](modules/besoin-solution/README.md) |
| [Planifier son projet](https://agrobost.github.io/CQPM-Modules/modules/planifier-projet/) | Découpage, PERT, Gantt, budget, revues et suivi : cours en 11 chapitres, mémo et planning à remplir | [`planifier-projet`](modules/planifier-projet/README.md) |
| [Qualité et éco-conception](https://agrobost.github.io/CQPM-Modules/modules/qualite-eco-conception/) | Preuves, AMDEC, résolution de problème, cycle de vie et bilan carbone : cours en 12 chapitres, mémo et fiche de projet | [`qualite-eco-conception`](modules/qualite-eco-conception/README.md) |

## Comment c'est rangé

- `index.html` : la page d'accueil. Elle range les modules selon les six compétences du CQPM Concepteur modélisateur (MQ 1989 0056), de C1 à C6.
- `modules/<nom>/` : un dossier par module, avec tous ses fichiers et sa fiche `README.md`. Rien n'est partagé entre deux modules : chacun peut avancer sur le sien sans gêner les autres.
- `AGENTS.md` : le contexte et les règles à donner aux IA.

## Modifier un module

1. Lis la fiche du module : elle dit ce que veulent dire ses couleurs et ses notations, et ce qui ne doit pas bouger.
2. Crée une branche à partir de `main`, par exemple `ressorts/exercice-raideur`.
3. Modifie les fichiers du module, puis regarde le résultat sur ton ordinateur : lance `python3 -m http.server 8000` à la racine (sous Windows : `py -m http.server 8000`) et ouvre http://localhost:8000/. Un double-clic sur `index.html` suffit aussi, sauf pour les courbes des matériaux.
4. Ouvre une pull request. Une fois fusionnée dans `main`, le site se met à jour tout seul en quelques minutes.

Pour ajouter un module, suis la liste d'[AGENTS.md](AGENTS.md#ajouter-un-module).

## Travailler avec une IA

[AGENTS.md](AGENTS.md) explique le projet aux IA, pour qu'elles ne cassent ni le sens des cours ni les liens. Claude Code, Codex, GitHub Copilot, Gemini CLI, Antigravity et Mistral Vibe le lisent tout seuls quand on ouvre le dépôt. Avec une IA de discussion, commence par lui donner `AGENTS.md` et la fiche du module.
