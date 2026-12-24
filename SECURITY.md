# Sécurité
## Clé Gemini (une clé par appareil)
Enregistrée dans le navigateur (`hebreu-gemini`), jamais dans la progression, les sauvegardes, le dépôt ni les journaux. Envoyée seulement à Google. Toute personne ayant accès à l’appareil ou au profil du navigateur peut la lire : utiliser une clé dédiée, avec un plafond, et la révoquer au moindre doute. Une clé collée dans une conversation ou un courriel doit être considérée comme exposée.

## Protections
- Politique de contenu (CSP) : scripts de l’application seulement ; connexions limitées à l’application et à Google (Gemini).
- Aucun serveur : rien à attaquer côté hébergement en dehors du compte GitHub (activer la double authentification).
- Données importées et réponses de l’IA contrôlées et échappées (`tests/securite.js`).
- Recherche de clés à chaque envoi, historique compris.
- PDF.js : empreintes vérifiées à chaque exécution ; recherche de failles publiées chaque semaine (flux « Dépendances », actif une fois sur `main`). La faille CVE-2026-16633 touche les versions 5.6.83 à 6.2.107 ; la version embarquée est 6.5.438.

## Risques restants
- `style-src` autorise les styles en ligne.
- Branche `main` non protégée tant que le réglage de [DEPLOYMENT.md](DEPLOYMENT.md) n’est pas fait.
- Le contrôle d’intégrité d’une sauvegarde détecte un fichier abîmé, ce n’est pas une signature.
