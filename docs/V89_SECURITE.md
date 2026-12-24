# V89 — Rapport de sécurité (24 décembre 2026)

Architecture conservée : GitHub Pages, aucun serveur, aucune authentification, clé Gemini personnelle saisie sur chaque appareil.

## Contrôles et résultats
| Point | Contrôle réellement exécuté | Résultat |
|---|---|---|
| Secrets dans le dépôt et l’historique | `python3 outils/verifier_secrets.py --historique` : 443 fichiers, 1 183 objets de l’historique ; texte des 170 PDF (une fois) | Aucun secret. Seules deux fausses clés de test |
| Détection avant publication | Nouveau script, exécuté par GitHub sur toutes les branches, `main` comprise (`.github/workflows/secrets.yml`) | En place |
| Clé hors de son emplacement | `tests/securite.js` : sauvegarde, rapport de diagnostic, stockage, page, console, adresses HTTP ; caches après mise à jour | Absente partout |
| Conservation après mise à jour | Passage réel V88 → V89 par le service worker, clé fictive et 4 000 mots | Clé et progression identiques |
| Remplacer, supprimer | `tests/resilience.js`, `tests/securite.js` | Fonctionnent ; suppression sans trace |
| Injections (XSS) | Sauvegarde piégée (21 écrans), réponses piégées de l’IA, messages d’erreur piégés | Aucun élément injecté |
| CSP | Directives et blocage effectif d’un script injecté et d’un envoi vers un autre site | Conforme ; ajout de `frame-src 'none'` et `upgrade-insecure-requests` |
| Erreurs et quotas | 400, 403, 429, 500, réseau coupé (Gemini **simulé**) | Messages en français, sans clé |
| Dépendances | PDF.js 6.5.438 : identique à la version officielle « legacy », dernière publiée, `npm audit` : 0 alerte | Rien à mettre à jour |

## Défaut trouvé et corrigé
Une sauvegarde trafiquée pouvait bloquer l’écran « Bilan de séance ». Le contenu relu est désormais contrôlé.

## Protections GitHub vues depuis le dépôt
- Secret scanning : activé. Push protection : activée.
- Dependabot security updates : **désactivé** ; alertes Dependabot : **désactivées**. À vérifier dans Settings → Code security.
- Les alertes du secret scanning n’ont pas pu être lues depuis la session de travail.
- Dependabot ne peut pas surveiller PDF.js : le fichier est copié dans le dépôt, sans manifeste. Son suivi reste manuel.

## Risques résiduels de l’architecture cliente
1. **Même adresse, mêmes données.** Tout autre site publié sous `ben974783.github.io` peut lire le stockage de l’application, donc la clé gardée. N’y publiez que du code de confiance.
2. **Appareil déverrouillé** : une personne qui l’utilise peut lire la clé. Sur un appareil partagé, choisir « Jusqu’à la fermeture ».
3. **Compte GitHub** : qui peut modifier le dépôt peut publier un code qui vole la clé. Activer la double authentification.
4. **Mode vocal** : Google impose la clé dans l’adresse de la connexion (chiffrée). En cas d’échec, le navigateur peut l’afficher dans sa console technique.
5. La CSP est posée par la page : elle ne peut pas interdire l’affichage dans un cadre (`frame-ancestors`) ; les styles en ligne restent autorisés.
6. Un envoi direct sur `main` est publié même si un contrôle échoue. Une règle de protection de branche, réglable sur GitHub, l’empêcherait.
7. La détection de clés reconnaît des formats connus ; elle ne garantit pas tous les secrets. Une clé exposée se révoque.

## Non testé
Vrai Gemini avec votre clé (jamais demandée), iPhone réel et Safari, blocage réel d’un envoi par la push protection.
