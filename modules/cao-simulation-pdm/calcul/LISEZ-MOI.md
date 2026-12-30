# Refaire les calculs enregistrés

Ces fichiers ne sont pas chargés par la page. Ils servent à refaire les données calculées une fois pour toutes. Il faut Python avec `numpy`, `scipy`, `pyamg` et `gmsh`.

| Fichier | Ce qu'il fait |
|---|---|
| `patte.py` | la géométrie de la patte, son maillage en tétraèdres à 10 nœuds, le calcul élastique et les contraintes |
| `export.py` | lance le calcul pour une révision et écrit la peau de la pièce, ses déplacements et ses contraintes en JSON |
| `topologie.py` | l'optimisation topologique du chapitre « Les études », dont les sept images sont dans `o-etudes.js` |

Depuis ce dossier :

```
python export.py . B 8 4.4 1.2 vis,pose B.json
python export.py . A 0 4.4 1.2 vis A.json
```

Dans l'ordre : dossier de `patte.py`, nom, rayon du congé, taille des éléments loin du pied, taille au pied, cas d'appui, fichier à écrire. `patte3d.js` contient ces deux JSON : `window.PATTE3D={"A":…,"B":…};`, sous un commentaire qui décrit chaque champ.

La courbe de convergence du chapitre « Le maillage » vient de `patte.py`, avec 3, 2, 1,2, 0,8 et 0,55 mm au pied.
