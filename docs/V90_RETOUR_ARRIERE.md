# Retour arrière (V90 vers V89 ou V88)

**Avant de publier** : exporter une sauvegarde depuis « Réglages ».

La V90 n'est pas publiée. Si elle l'est puis doit être retirée :

1. `git revert -m 1 <commit de fusion de la V90>` sur `main`.
2. Dans `version.js`, donner un numéro **supérieur** (par exemple 91), puis `node outils/liste.js`. Sans cela, les appareils garderaient les fichiers en cache.
3. Commit, puis `git push`. GitHub Pages republie ; l'application se met à jour à la réouverture.

## Effet sur la progression
Testé (retour direct aux fichiers V89) : mots, leçons, erreurs, série et clé conservés. La version précédente **ignore puis efface** au premier enregistrement les champs propres à la V90 (historique par mot, carnet des phrases, suivi professionnel) et les erreurs de type « temps verbal » ou « binyan ». La sauvegarde exportée avant permet de les retrouver.
