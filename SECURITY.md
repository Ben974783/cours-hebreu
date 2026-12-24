# Sécurité
## Clé Gemini (une clé par appareil)
Enregistrée dans le navigateur (`hebreu-gemini`), jamais dans la progression, les sauvegardes, le dépôt ni les journaux. Envoyée seulement à Google. Toute personne ayant accès à l’appareil ou au profil du navigateur peut la lire : utiliser une clé dédiée, avec un plafond, et la révoquer au moindre doute. Une clé collée dans une conversation ou un courriel doit être considérée comme exposée.

## Protections
- Politique de contenu (CSP) : scripts de l’application seulement ; connexions limitées à l’application et à Google (Gemini).
- Aucun serveur : rien à attaquer côté hébergement en dehors du compte GitHub (activer la double authentification).
- Données importées et réponses de l’IA contrôlées et échappées (`tests/securite.js`).
- Recherche de clés à chaque envoi, historique compris.
- PDF.js : empreintes vérifiées à chaque exécution ; recherche de failles publiées chaque semaine (flux « Dépendances », actif une fois sur `main`). La faille CVE-2026-16633 touche les versions 5.6.83 à 6.2.107 ; la version embarquée est 6.5.438.

## Ajouts V98
- Requêtes à Google : redirection refusée, sans cookies ni cache ; réponse en continu plafonnée à 200 000 caractères.
- Un motif d'erreur renvoyé par Google est affiché après retrait de la clé.
- Pannes simulées (`tests/chantier8.js`) : 401, 403, 404, 429, 500, 503, coupure, vide, illisible, trop longue, redirection, réponse et adresses piégées.
- Secret scanning et push protection : activés (lu sur GitHub le 24/12/2026). Les alertes elles-mêmes ne sont pas lisibles depuis la session.

## Risque propre à la clé dans le navigateur
Une clé utilisée par une page web ne peut pas être totalement protégée : qui contrôle l'appareil, le navigateur ou le code publié peut la lire. La saisie masquée et la conservation limitée à la session réduisent ce risque sans le supprimer.

## Risques restants
- Alertes et mises à jour Dependabot désactivées (réglage GitHub).
- Mode vocal : Google impose la clé dans l'adresse de la connexion chiffrée.
- Tout autre site publié sous `ben974783.github.io` partage le même stockage.
- `style-src` autorise les styles en ligne.
- Branche `main` non protégée tant que le réglage de [DEPLOYMENT.md](DEPLOYMENT.md) n’est pas fait.
- Le contrôle d’intégrité d’une sauvegarde détecte un fichier abîmé, ce n’est pas une signature.
