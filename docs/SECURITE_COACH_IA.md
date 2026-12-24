# Sécurité et confidentialité du coach (V91)

Architecture inchangée : GitHub Pages, aucun serveur, clé personnelle saisie sur chaque appareil.

## Données envoyées à Google
Voix ou texte, niveau, mots de la leçon, genre grammatical, erreurs récentes, objectif facultatif (nouveau). Un enregistrement de prononciation seulement si tu demandes un avis.

## Données gardées sur l'appareil
Derniers échanges et erreurs (6 mois au plus), dernier bilan, carnet, mesures et compteur du jour. « Effacer mes conversations » vide les conversations, les mesures et le compteur ; le carnet, que tu as rempli toi-même, reste. La clé, les mesures et le compteur ne sont pas dans les sauvegardes ; le carnet et les erreurs y sont.

## Micro
Ouvert seulement après un geste ; état affiché ; coupé en quittant l'écran ; nouveau : pause après 2 minutes sans parole.

## Risques résiduels d'une clé dans le navigateur
- Quelqu'un qui utilise ton appareil déverrouillé, une extension malveillante ou une faille de la page peut la lire.
- La voix en direct envoie la clé dans l'adresse de la connexion chiffrée.
- Google propose des jetons éphémères, mais ils demandent un serveur : incompatible avec ton choix sans backend.
Réduire le risque : clé dédiée, restreinte à l'API Gemini, révocable, sans facturation si tu veux plafonner le coût.

## Conditions de Google
La page [Conditions](https://ai.google.dev/gemini-api/terms) indique que pour des utilisateurs de l'Espace économique européen, de Suisse ou du Royaume-Uni, seuls les services payants peuvent être utilisés pour mettre à disposition un client d'API, et que les règles de données des services payants s'appliquent aussi au quota gratuit dans ces régions. Je ne suis pas juriste : à lire et trancher par toi, puisque tu es en France avec une clé gratuite.

## Page de recette
Fichier local, clé en mémoire seulement, envoyée en en-tête à Google, retirée de l'export. La clé que tu as écrite dans la conversation doit être révoquée.
