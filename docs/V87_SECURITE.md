# V87 : sécurité

Voir aussi `V87_CONFIDENTIALITE.md`, `V87_SAUVEGARDES.md`, `V87_HORS_LIGNE.md`, `V87_DIAGNOSTIC.md`, `V87_TESTS_RESILIENCE.md`.

## Clé Gemini : cycle de vie

1. **Configuration sur chaque appareil** : écran en trois étapes, champ masqué. Rien n'est transféré d'un appareil à l'autre.
2. **Test réel avant enregistrement** : la clé est envoyée à Google dans un en-tête, les modèles sont lus, puis une conversation vocale est ouverte et refermée, sans son ni texte. Si une étape échoue, la clé n'est pas enregistrée et la raison est affichée (clé refusée, limite atteinte, modèle indisponible, réseau).
3. **Durée** : jusqu'à la fermeture par défaut (`sessionStorage`). « La garder sur cet appareil » demande un choix explicite (`localStorage`). Il n'y a jamais deux copies. Une mise à jour normale de l'application la conserve.
4. **Gestion** : Réglages › Ma clé Gemini : tester, changer la durée, remplacer, supprimer.
5. **Exclusions testées** : sauvegarde, rapport de diagnostic, mesures, page affichée, console.

**Changement pour toi :** une clé déjà gardée sur ton appareil en V86 y reste.

### Limite qui demeure

L'adresse de connexion à la voix contient la clé (`?key=`) : c'est la méthode que Google prévoit pour une connexion directe depuis un navigateur. Google recommande des **jetons éphémères**, créés par un serveur qui garde la vraie clé (ai.google.dev, « Ephemeral tokens » : session à ouvrir dans la minute, 30 minutes d'usage). GitHub Pages ne sert que des fichiers : il ne peut pas créer ces jetons.
**Aucune page web ne peut rendre une clé inaccessible à l'appareil qui s'en sert.** Quelqu'un qui utilise ton navigateur déverrouillé, ou une extension malveillante, peut la lire.
Conseils : une clé réservée à cette application, sans facturation activée ; la supprimer dans Google AI Studio au moindre doute.

### Architecture optionnelle, non réalisée

Une fonction serveur (Cloudflare Workers ou équivalent) garde la clé, vérifie une connexion de l'utilisateur et délivre un jeton éphémère. Coût : souvent nul à cet usage, mais un compte, une authentification et un entretien en plus. À décider par toi.

## Anomalies trouvées et corrigées

| Gravité | Anomalie | Correction |
|---|---|---|
| Élevée | Après des données illisibles, l'application repartait de zéro et écrasait la progression au premier exercice | Rien n'est écrit tant que tu n'as pas choisi ; écran de récupération |
| Élevée | Un échec d'enregistrement n'était signalé que sur l'accueil | Bandeau permanent sur tous les écrans, avec export |
| Élevée | Restauration : l'échec de la copie de l'état actuel était ignoré | La restauration ne commence pas ; ce qui est écrit est relu ; retour en arrière en cas d'échec |
| Moyenne | Deux onglets ouverts : le dernier effaçait le travail de l'autre | Chaque écriture porte un numéro ; les deux progressions sont réunies |
| Moyenne | Un onglet resté sur l'ancienne version pouvait recevoir des fichiers de la nouvelle | Chaque version est servie par son propre cache, effacé quand plus rien ne l'utilise |
| Moyenne | Clé gardée par défaut | Temporaire par défaut |
| Faible | Réglages importés sans contrôle de type ni de taille | Types, bornes et longueurs contrôlés |
| Faible | Sans voix hébraïque, le navigateur pouvait lire l'hébreu avec une autre voix | Rien n'est lu, un message l'explique |

Aucune injection HTML n'a été trouvée : les textes importés, les réponses de Gemini et les paramètres d'adresse sont échappés ou comparés à des listes fixes. Des tests le vérifient.

## Politique de sécurité du contenu

Inchangée : scripts du site seulement, connexions vers le site et vers `generativelanguage.googleapis.com` seulement, aucun objet intégré, aucun envoi de formulaire. `style-src` garde `'unsafe-inline'`, nécessaire aux barres de progression : risque faible, scripts exclus. `frame-ancestors` ne peut pas être défini depuis une page GitHub Pages.

## Dépendances

Une seule bibliothèque embarquée : PDF.js, dans `lib/`. Polices embarquées. Aucun script externe. 

PDF.js embarqué : version 3.11.174, concernée par la faille CVE-2024-4367 (code exécuté par une police piégée dans un PDF ; corrigée dans la 4.2.67). Le risque est faible ici : seuls les PDF du cours sont ouverts, et la politique de sécurité interdit `eval`. La parade officielle (`isEvalSupported: false`) est maintenant activée. La mise à jour vers une version 4 demande de vérifier Safari sur les anciens iPhone : reportée.

## Risques résiduels

- Le stockage d'un navigateur peut être vidé par le système ou par l'utilisateur. Seule une sauvegarde exportée protège vraiment.
- Le contrôle d'intégrité d'une sauvegarde détecte un fichier abîmé, pas une falsification volontaire.
- Un accès physique à l'appareil déverrouillé donne accès à tout.
