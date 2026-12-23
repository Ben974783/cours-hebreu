# V87 : architecture du prof

## Avant (V86) et après (V87)

| Sujet | V86 | V87 |
|---|---|---|
| Moteur vocal | WebSocket Gemini Live, micro en AudioWorklet | inchangé |
| Fin de tour | détection de parole de Gemini, silence réglable, « J'ai fini » | inchangée : un seul mécanisme. L'application affiche « Je t'ai entendu, un instant… » mais ne décide jamais de la fin d'un tour |
| Traduction | en flux, pendant que le prof parle | idem, avec un numéro par échange, une version incomplète qui ne remplace plus un texte complet, et un bouton pour relancer chaque traduction échouée |
| Transcription douteuse | retrouvée d'après la voix | en plus : l'IA signale une phrase incertaine ; aucune correction n'en sort |
| Corrections | phrase, règle | type d'erreur commun aux exercices, trois intensités, « Me la faire répéter » |
| Modes | leçon, vocabulaire, discussion libre, écrit | en plus : correction intensive, immersion, prononciation, 20 situations |
| Mémoire | erreurs relevées par le prof | en plus : points fragiles des exercices, résumés en quelques mots |
| Durée du bilan | temps écoulé, pauses comprises | temps réellement passé en conversation |
| Mesures | aucune | délais et compteurs, sans contenu, sur l'appareil |

## Fichiers

| Fichier | Rôle |
|---|---|
| `prof_scenes.js` | scènes, réglages, clé, normalisation des données |
| `prof_libre.js` | leçon, vocabulaire, discussion libre |
| `prof_situations.js` (nouveau) | 20 situations, modes, intensité des corrections, mémoire transmise |
| `prof_ia.js` | consigne, modèle texte, traduction, contrôle des corrections |
| `prof_voix.js` | WebSocket, micro, son, reconnexion, mesures, bilan |
| `prof_ecrit.js` | conversation écrite |
| `prononcer.js` (nouveau) | écoute, enregistrement local, comparaison |
| `prof.js` | écrans et gestes |

## Paramètres vérifiés dans la documentation de Google

Pages lues : `ai.google.dev/gemini-api/docs/live-api/capabilities`, `ai.google.dev/api/live`, `ai.google.dev/gemini-api/docs/models` (copies du 2 novembre 2026).

- `automaticActivityDetection` : `silenceDurationMs`, `prefixPaddingMs`, sensibilités de début et de fin. Utilisés tels quels.
- `audioStreamEnd` : envoyé par « J'ai fini » ; la documentation le décrit comme un signal de fin immédiate.
- `inputAudioTranscription` : `languageCodes` (indices) et `customVocabulary`.
- `sessionResumption`, `goAway`, `contextWindowCompression`, `usageMetadata` : utilisés.
- Modèle vocal : `gemini-3.8-live`, stable. Modèles texte : `gemini-3.5-flash-lite`, puis `gemini-3.1-flash-lite`, `3.8-flash`, `3.6-flash`. Aucun changement de modèle en V87.
- Audio proactif et dialogue affectif : non activés, faute de pouvoir en mesurer l'effet ici.

## États affichés

Prêt, Prêt à reprendre, En pause, Interrompu (hors conversation) ; Connexion, À toi de parler, Je t'ai entendu, Le prof réfléchit, Le prof parle, Reconnexion, Hors connexion, Micro coupé (pendant) ; « Traduction… » à côté de la phrase concernée ; « Séance terminée ». La barre du micro suit le niveau réel du signal ; elle est à zéro quand le micro est coupé.
