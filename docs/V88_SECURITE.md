# V88 : sécurité

## Clé Gemini
- Inchangé : saisie sur chaque appareil ; oubliée à la fermeture par défaut ; gardée sur l'appareil seulement sur choix explicite.
- Conservée par la mise à jour V87 → V88 (essai réel dans Chromium, clé factice).
- La clé de test fournie pour la V88 n'est ni dans les fichiers ni dans l'historique Git (recherche exacte). **À révoquer dans Google AI Studio.**
- CI : refuse un dépôt contenant une chaîne au format `AIza…` ou `AQ.…` (hors `tests/` et `lib/`).

## Clés refusées
| Cas | Résultat |
|---|---|
| Clé inventée format `AIza` (service réel) | 400, message « Clé refusée par Gemini » |
| Clé inventée format `AQ.` (service réel) | 401, même message |
| Clé expirée ou révoquée | **non testé** (il faut révoquer une vraie clé) |
| Quota, saturation, coupure réseau | simulés seulement |

## Option : serveur à jetons temporaires (étude, rien déployé)
Sans compte utilisateur, un petit serveur détiendrait la clé et délivrerait des jetons courts.
- D'après [la documentation Google](https://ai.google.dev/gemini-api/docs/live-api/ephemeral-tokens) (en préversion) : les jetons ne servent **qu'à la voix** (Live API) ; par défaut 1 minute pour ouvrir la séance, 30 minutes d'échange, un usage.
- L'écrit passerait donc par le serveur lui-même (relais).
- La documentation précise que le jeton ne vaut que par l'authentification du serveur. Sans compte, n'importe qui connaissant l'adresse pourrait consommer le quota : il faudrait au minimum un code personnel et une limite de débit.
- Coût : un hébergement à maintenir.

**Recommandation :** pour un usage personnel, garder la clé saisie sur l'appareil.

## PDF.js
Passé à 6.5.438. 170 documents, 548 pages affichées sans erreur ; première page identique à l'ancien lecteur sur les 170.
