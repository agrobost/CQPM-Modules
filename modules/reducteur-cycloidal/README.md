# Réducteur cycloïdal

Maquette 3D animée d'un réducteur cycloïdal de rapport 11:1 à imprimer en 3D, posé sur un socle de 70 × 70 mm : vue éclatée, couleurs, liste des pièces, ordre de montage, réglages d'impression.

- **En ligne** : https://agrobost.github.io/CQPM-Modules/modules/reducteur-cycloidal/
- **Ton** : tutoiement, notice de montage courte
- **Origine** : artefact « Réducteur cycloïdal 11:1 », version du 08/12/2026

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | page, styles et script |
| `parts.json` | maillage des cinq pièces (1 Mo), encodé en base64 : ne pas l'ouvrir ni le modifier à la main |

`parts.json` est lu par `fetch` : la page demande un serveur, même local. three.js 0.147.0 vient de jsDelivr avec `OrbitControls` et `BufferGeometryUtils` en version `examples/js`. Ce dossier n'existe plus dans les versions récentes : ne change pas de version.

## Couleurs

Page toujours sombre. L'orange `#ff6a13` est la couleur d'accent : disque et molette par défaut, bouton principal, rapport 11:1. Le visiteur peut changer la couleur de chaque pièce.

## À garder tel quel

- Les cinq identifiants `base`, `disc`, `plate`, `rotor`, `cap` : ils relient `parts.json`, `GROUPS`, `DEF` et les couleurs enregistrées.
- La cinématique `K = {E: 1.75, LOB: 11, ZD: 6.6}` : excentricité 1,75 mm, 11 lobes. Le texte en dépend : 11 tours de molette donnent un tour de sortie en sens inverse, avec 12 colonnes et 6 doigts.
- La clé `cyclo-cols` du navigateur (couleurs choisies).

## Pour modifier

Les fichiers STL cités dans la page (`1_socle_70x70.stl` à `5_capuchon.stl`, et `0_assemblage_apercu.stl`) ne sont pas dans ce dépôt. Une pièce modifiée en CAO demande un nouveau `parts.json` et une relecture du texte.
