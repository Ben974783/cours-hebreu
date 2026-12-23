# V87 : retour en arrière

## Repères

| Étiquette | Version | Commit |
|---|---|---|
| `v84-reference` | 84 | `0ff8921` |
| `v86-reference` | 86, en ligne au moment de la livraison | `90f1221` |

La V87 est sur la branche `v87`. Tant qu'elle n'est pas fusionnée, il n'y a rien à annuler.

## Si la V87 est publiée et pose problème

1. Ne supprime pas l'application de ton écran d'accueil et n'efface pas les données du site : ta progression y est.
2. Exporte une sauvegarde : Réglages › Sauvegardes › Créer une sauvegarde.
3. Sur `main`, annuler la fusion par un nouveau commit, sans réécrire l'historique :

```sh
git checkout main && git pull
git revert -m 1 <commit de fusion de la V87>
```

4. Monter le numéro de version (88) dans `version.js`, puis `node outils/liste.js`. **C'est nécessaire** : un numéro déjà vu par les appareils ne déclenche pas de nouvelle installation propre.
5. `sh tests/run_all.sh`, puis pousser `main`.

Les tests `v87*`, `pedagogie`, `linguistique`, `prof_v87` et `resilience` disparaissent avec le retour en arrière.

## Ce que devient la progression

La V86 relit les données de la V87 : mots, dates, leçons, favoris et réglages. Elle ignore les compétences, les verbes suivis et les intervalles au-delà de 21 jours : à la prochaine réussite, ces mots repassent à 21 jours. Contrôle réel : `tests/resilience.js` pour le sens V84-V85-V86 vers V87, et essai V87 vers V86 décrit dans `V87_RECETTE.md`.

La clé Gemini enregistrée sur l'appareil reste lisible par la V86.
