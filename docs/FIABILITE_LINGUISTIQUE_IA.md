# Fiabilité des corrections (V91)

**La fiabilité réelle de Gemini n'a pas été mesurée.** Les tests automatiques utilisent des réponses simulées : ils vérifient l'application, pas l'hébreu de l'IA.

## Ce que fait l'application
- Consigne renforcée (version 91.1) : ordre de vérification, variantes acceptées, voyelles jamais exigées, règle des nombres, aveu du doute.
- Correction marquée « doute » par le modèle : affichée avec avertissement, ni comptée ni proposée au carnet. Cette certitude est déclarée par le modèle, elle n'est pas mesurée.
- Contrôle local des nombres : paires « 2 à 10 + nom » pour 30 noms courants. Il ne crée jamais de correction, il signale celles qui accordent mal. Non couvert : 11 à 19, « 8 », tout autre nom. Vérifié sur tout le corpus du cours : rien signalé à tort.
- À l'écrit sans voyelles, une « correction » identique à la phrase tapée est écartée.
- Carnet : seulement sur ton geste. Ces exercices ne modifient pas les scores de maîtrise.

## Corpus de référence (`tests/corpus_prof.json`, 210 cas)
Tiré des phrases du cours ; chaque cas garde l'identifiant de sa source. Les fautes sont fabriquées mécaniquement (nombre, אֶת, sujet/verbe, genre), la réponse attendue est la phrase d'origine. S'ajoutent des phrases correctes, des transcriptions douteuses et le cas « deux sœurs ».

Limites :
- Relu par moi (une IA), pas par un enseignant.
- Pour un accord sujet/verbe ou de genre, corriger le verbe au lieu du sujet est aussi valable : le résultat est classé « autre correction, à examiner ».
- Les phrases sans voyelles gardent parfois une graphie défective (חם pour חֹם).
- Peu de variantes acceptables, pas de cas d'idiomes fautifs.
- La justesse des explications ne se note pas automatiquement : à relire dans le fichier de résultats.

## Mesures de la recette
Corrections exactes, erreurs manquées, fausses corrections, autres corrections, réponses inexploitables, répétitions du cas « deux sœurs » (5 fois). La recette utilise le mode écrit : elle ne dit rien de l'oral.

## À faire vérifier dans le cours (non modifié)
- `vocaequitation-0-185` : « הִמּוּרִים עַל שְׁלוֹשָׁה הַסּוּסִים » ; la forme attendue en langue soignée serait « שְׁלוֹשֶׁת הַסּוּסִים ». Écarté du corpus.
