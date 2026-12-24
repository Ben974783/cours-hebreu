# Tests
    export NODE_PATH=$(npm root -g)
    sh tests/run_all.sh                 # toute la suite (une dizaine de minutes)
    node tests/<nom>.js                 # un seul test (serveur local sur 8123)

| Besoin | Tests |
|---|---|
| Règles (révision, réponses, niqqud, conjugaison, données abîmées, fusion) | `unitaires`, `unit_reponses` |
| Moteur pédagogique | `pedagogie`, `pedagogie_adaptative` |
| Parcours à l’écran | `interface`, `fonctions`, `v85`–`v88`, `parcours_pages`, `interface_v87` |
| Professeur et coach (réponses simulées) | `prof`, `prof_v87`, `coach_v91`, `recette_coach` |
| Sauvegarde, stockage, deux onglets | `resilience` |
| Mise à jour depuis V84, V86, V87, V88, V90 puis retour à la production | `migration` |
| Hors ligne | `hors_ligne`, `migration` |
| Langue | `linguistique`, `qualite_linguistique`, `qa_exercices`, `outils/qualite.js` |
| Pannes de Gemini et adresses piégées (V98) | `chantier8` |
| Sécurité | `securite`, `outils/verifier_secrets.py`, `outils/dependances.js` |
| Contenu intact, versions cohérentes | `donnees` |
| Moteurs et appareils simulés | `navigateurs` (`NAVIGATEURS=chromium,firefox,webkit`) |
| Accessibilité automatique | `accessibilite` (`AXE=/chemin/axe.min.js`) |
| Performances en laboratoire | `performance` (`--ref` pour refaire la référence) |

Sur GitHub, chaque envoi lance ces contrôles ; le résumé de l’exécution donne le résultat et la durée par test.

`node outils/qualite.js --rapport` régénère le rapport linguistique ; `--ref` accepte les anomalies actuelles comme connues (après examen seulement).

## Ce qui n’est pas testé
- Aucun appareil physique (iPhone, iPad, Android), ni Safari lui-même.
- Aucun lecteur d’écran.
- Gemini avec une vraie clé : réponses simulées (`tests/gemini_*` ne tournent qu’avec une clé fournie exprès, jamais en CI).
- Vrai micro et vraie voix.
- Qualité de la langue : les contrôles sont structurels, pas une relecture par un spécialiste.
