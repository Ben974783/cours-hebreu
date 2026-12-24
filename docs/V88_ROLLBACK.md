# V88 : retour en arrière

| Version | Commit |
|---|---|
| 87, en ligne avant la V88 | `5f2a9be` |
| 88 | branche `v88` |

Tant que `v88` n'est pas fusionnée, il n'y a rien à annuler.

## Si la V88 est publiée et pose problème
1. Ne supprime pas l'application de l'écran d'accueil et n'efface pas les données du site.
2. Exporte une sauvegarde.
3. Annule la fusion par un nouveau commit (`git revert -m 1 <commit de fusion>`), sans réécrire l'historique.
4. Passe le numéro de version à **89** dans `version.js`, puis `node outils/liste.js`. La version 87 reprendrait le même nom de cache et de fichiers.
5. `sh tests/run_all.sh`, puis pousse `main`.

La progression et la clé gardent le même format : la V87 les relit telles quelles.
