# Tests du coach (V91)

## Réels (dans Chromium, sur cette machine)
- Suite de non-régression complète, puis relance des tests touchés (mise en page, situations, coach, prof, accessibilité).
- Accessibilité : aucune erreur JavaScript, aucune zone tactile sous 44 px.
- Page de recette ouverte depuis un fichier : un vrai appel à Google avec une clé fictive, refusé par Google avec un message lisible. Aucun texte évalué.

## Simulés (Gemini et micro fabriqués)
- `tests/coach_v91.js` (31 vérifications) : contrôle des nombres, tri des corrections, consigne, mode écrit, carnet, 429, compteur, effacement, arrêt du micro.
- `tests/recette_coach.js` : classement des résultats et absence de la clé dans l'export.
- `tests/prof.js`, `prof_v87.js` : moteur vocal, micro refusé, coupures, clé.

## Non exécutés
- Aucun appel réel à Gemini avec une clé valide : fiabilité linguistique, variabilité, latence et consommation non mesurées.
- Micro réel, voix réelle, iPhone, Safari, Chrome mobile.
- Service worker : mise à jour V90 vers V91 et retour arrière non rejoués.
- Quota dépassé réel, réseau instable réel.

## Changements de tests
`prof_v87.js` attend 27 situations au lieu de 20 (ajouts). Repères de mise en page régénérés : 4 écarts, sur « Discussion libre » et « Réglages » (nouveaux choix).
