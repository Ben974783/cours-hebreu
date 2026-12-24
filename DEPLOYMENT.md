# Publier une version
Rien n’est publié sans ton accord : la publication est la fusion dans `main`, que GitHub Pages met en ligne.

1. Travailler sur une branche (`vNN`).
2. Changer le numéro dans `version.js`, puis `node outils/liste.js && node outils/meta.js`.
3. Ajouter la version dans `CHANGELOG.md`.
4. `sh tests/run_all.sh`, envoyer la branche, attendre les contrôles verts.
5. Essayer la version (préproduction : servir la branche en local).
6. Fusionner dans `main` (ta validation).
7. Poser l’étiquette : `git tag vNN && git push origin vNN`.
8. Mettre `PROD` dans `tests/migration.js` au commit publié.

Il n’existe pas de préproduction en ligne : un essai sur téléphone avant publication demande un hébergement séparé, à décider.

## Protéger `main` (à faire par toi, une fois)
Sur github.com, dépôt `cours-hebreu` :
1. **Settings → Rules → Rulesets → New ruleset → New branch ruleset**.
2. Nom : `main protégée`. **Enforcement status : Active**.
3. **Target branches → Add target → Include default branch**.
4. Cocher **Restrict deletions** et **Block force pushes**.
5. Cocher **Require a pull request before merging**, et laisser **Required approvals à 0** (sinon tu ne pourrais pas fusionner tes propres modifications).
6. Cocher **Require status checks to pass**, puis ajouter `tests`, `navigateurs` et `secrets` (ils n’apparaissent qu’après avoir tourné au moins une fois).
7. **Create**.

À vérifier aussi : **Settings → Pages** publie bien la branche `main` (réglage non lisible depuis mon environnement) ; **Settings → Code security** : « Dependabot security updates » apparaît désactivé. Sans fichier de dépendances dans le dépôt, il aurait de toute façon peu d’effet.
