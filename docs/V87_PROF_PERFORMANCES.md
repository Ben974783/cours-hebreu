# V87 : performances du prof

## Ce qui est mesuré

À chaque séance, sur l'appareil, sans aucun texte : délai entre la fin de ta voix et le premier son du prof, délai de transcription, délai avant la première phrase traduite, durée complète de la traduction, reconnexions, traductions échouées, nombre de requêtes texte, jetons annoncés par Gemini. Les 30 dernières séances sont gardées ; Réglages › Diagnostic affiche la médiane des 10 dernières.

## Résultats

**Aucune mesure avec le vrai Gemini** : pas de clé et pas d'accès à Google dans l'environnement de développement. Les délais obtenus avec le faux serveur ne valent que pour l'application elle-même :

| Étape, faux serveur | Médiane observée |
|---|---|
| Traduction affichée après réception | 5 à 20 ms |
| Reconnexion après une coupure | moins de 1,5 s |

Les vrais délais s'afficheront dans Diagnostic après tes premières séances. À comparer avec la V86, où tu avais signalé des traductions trop tardives.

## Requêtes

- Une requête de traduction par tour, comme en V86. Une seconde seulement si le prof a continué à parler après la première.
- Traduction échouée : trois essais au plus, puis à ta demande.
- Test de la clé : une lecture de la liste des modèles et une ouverture vocale, sans texte ni son.
- Avis de prononciation : une requête, à ta demande.
- Consigne de départ : trois points fragiles et quatre verbes au plus, pas d'historique complet.
- Modèles inchangés.

## Chargement

Le moteur du prof (consigne, voix, écrit, prononciation) n'est plus chargé à l'accueil, mais à l'ouverture d'un écran qui en a besoin.
