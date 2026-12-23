# V86 — conversation avec le prof
- Traduction demandée dès que le texte du prof est complet (`generationComplete`), pendant qu'il parle encore, et affichée phrase par phrase.
- Modèle texte saturé ou lent : passage immédiat au suivant (5 au plus), nouvel essai automatique, bouton « Traduire maintenant ».
- Silence accepté : 1,2 / 2,5 / 4,5 s (avant : 0,8 / 1,3 / 2,2). Bouton « J'ai fini » pour une réponse immédiate. Micro moins sensible aux voix autour.
- Transcription guidée vers l'hébreu et le français, avec les mots de la leçon. Un texte dans une autre langue n'est plus affiché : la phrase est retrouvée d'après l'enregistrement (envoyé à Gemini, gardé en mémoire seulement), sinon « Phrase mal entendue ».
- Tests : `tests/v86.js`, contre un faux serveur Gemini.
