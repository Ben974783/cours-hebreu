# Données enregistrées
Tout est dans le stockage local du navigateur.

| Clé | Contenu |
|---|---|
| `hebreu-quotidien-v1` | progression (format 3 : `items`, `done`, `days`, `streak`, `set`, `hist`, `fav`, `favd`, `prof`, `ped`…) |
| `…-secours` | copie quotidienne |
| `…-corrompu` | données illisibles mises de côté, jamais effacées en silence |
| `…-avant-restauration` | copie avant une restauration |
| `…-rev` | numéro d’écriture (deux onglets) |
| `hebreu-gemini` | clé, hors progression |

## Règles
- Le nom de la clé principale ne change pas.
- Ajouter un champ : valeur par défaut dans `fresh()`, contrôle dans `normalise()`, réunion dans `mergeProg()`. Aucune conversion destructive.
- Les identifiants de mots ne changent jamais (`tests/ref_ids.txt`).
- Un changement incompatible demanderait un nouveau `VER` et une conversion testée ; aucun n’a été nécessaire.

Compatibilité vérifiée par `tests/migration.js` (V84, V86, V87, V88, V90) et `tests/unitaires.js` (anciens fichiers, fichiers abîmés ou d’une version future).
