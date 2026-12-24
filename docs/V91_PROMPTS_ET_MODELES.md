# Consignes et modèles (V91)

## Modèles (choisis parmi ceux que ta clé propose)
- Voix : gemini-3.8-live, sinon gemini-3.1-flash-live-preview, sinon gemini-2.5-flash-native-audio-preview-12-2025.
- Texte : gemini-3.5-flash-lite, puis 3.1-flash-lite, 3.8-flash, 3.6-flash.
Liste officielle : [Models](https://ai.google.dev/gemini-api/docs/models). Les disponibilités réelles avec ta clé n'ont pas été revérifiées.

## Consignes (source de vérité : le code)
| Consigne | Fichier |
|---|---|
| Personnage, niveau, genre, déroulé | `pfPrompt`, prof_ia.js |
| Règles de base et de correction | `PF_RULES` (prof_ia.js), `PF_FIAB` (prof_fiab.js, version 91.1) |
| Réglages (difficulté, français, correction différée, objectif) | `pfReglages`, prof_fiab.js |
| Situations, cours, immersion | prof_situations.js |
| Annotation de l'oral | `PF_ANN`, prof_ia.js |
| Format du mode écrit | `PW_FMT`, prof_ecrit.js |
