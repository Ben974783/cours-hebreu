# Clé Gemini : usage personnel ou petit serveur

Étude seulement : rien n'est déployé.

## Aujourd'hui : ta clé, sur ton appareil
La clé est dans le stockage du navigateur (ou jusqu'à la fermeture seulement, si tu décoches « Garder la clé »). Elle n'est ni dans le dépôt, ni dans la sauvegarde. Elle part vers Google : dans un en-tête pour le texte, dans l'adresse de la connexion pour la voix (imposé par le navigateur).
Risques : quelqu'un qui a ton appareil déverrouillé, ou un script malveillant dans la page (la politique de sécurité interdit désormais les scripts en ligne).
À faire chez Google : une clé réservée à cette application, limitée à l'API Gemini, sans facturation activée.

## Option : jetons temporaires
Google propose des jetons courts pour l'API Live, encore en préversion : 1 minute pour ouvrir la session et 30 minutes d'usage par défaut, nombre de sessions limité, modèle et configuration verrouillables. Source : https://ai.google.dev/gemini-api/docs/ephemeral-tokens (copie du 2 novembre 2026).
1. L'application demande un jeton à un petit serveur, en prouvant qui tu es.
2. Le serveur garde la vraie clé, crée le jeton (`auth_tokens`) avec un usage unique et le modèle imposé.
3. L'application ouvre la voix avec le jeton (`access_token`), sans jamais voir la clé.
Limites : ces jetons ne couvrent que la voix. Le nikoud, les corrections, le bilan et le mode écrit devraient passer par le serveur.
Il faut donc une fonction hébergée, une authentification, une limite par jour et une surveillance.

## Avis
Pour toi seul, la clé personnelle suffit. Le serveur devient nécessaire dès qu'une autre personne utilise l'application avec ta clé.
