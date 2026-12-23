# V87 : tests pédagogiques

`node tests/pedagogie.js` : 70 contrôles, exécutés dans Chromium, sans réseau ni IA. Tous réussis.

| Demande | Contrôle |
|---|---|
| Débutant sans historique | tout est « Non évaluée », conjugaison au présent seulement |
| Apprenant avancé | mots de 30 leçons, neuf objectifs, séances de 5 et 15 minutes |
| Même erreur répétée | comptée, confirmée à la deuxième, proposée en priorité |
| Réponse juste mais différente | 9 cas acceptés, plus un synonyme réel du cours |
| Réponse fausse | 8 cas refusés, dont genre précisé, accord à moitié fait, voyelles d'un autre mot |
| Notion acquise, notion fragile | intervalles 45, 90, 180 jours ; intervalle raccourci |
| Séance interrompue | reprise à la même question, observations gardées |
| Hors connexion, sans Gemini | séances générale, conjugaison et professionnelle |
| Ancienne sauvegarde | mots, dates, leçons, favoris, erreurs inchangés ; compétences vides, rien d'inventé |
| Conjugaison | 720 questions tirées : une seule bonne réponse, aucune forme non attestée ; 164 verbes classés |
| Professionnel | 12 dialogues complets, exercices valides |

`tests/v85.js` a été adapté à un point : l'entraînement par compétence a changé d'écran. L'assertion est plus stricte (quatre compétences au lieu de deux, quatre questions au moins).

**Non testé :** l'effet réel sur l'apprentissage. La simulation des intervalles compare des règles entre elles, elle ne mesure pas une personne.
