# Rapport des tests (V90)

Exécutés le 24/12/2026 dans Chromium (Playwright), sur progression fictive.

## Réellement exécutés
| Scénario demandé | Contrôle |
|---|---|
| Nouvel utilisateur | `tests/pedagogie_adaptative.js` |
| Utilisateur avancé (5, 15, 30, 45 min) | idem |
| Nombreuses erreurs, carnet | idem |
| Interruption de plusieurs semaines | idem (dates reculées de 35 jours) |
| Séance interrompue puis reprise après rechargement | idem |
| Hors ligne (service worker, réseau coupé) | idem |
| Clé absente, clé refusée, réponse hostile | idem |
| Migration V89 vers V90 et retour arrière, service worker réel, 4 000 mots | script ponctuel, hors dépôt |
| Conservation, fusion, entrées anormales | `tests/pedagogie_adaptative.js` |
| Cohérence des recommandations | idem |
| Non-régression linguistique | `qualite_linguistique`, `linguistique`, `v88` |
| Suite de non-régression et accessibilité | `tests/run_all.sh`, `tests/accessibilite.js` |

La suite complète a d'abord signalé un échec de mise en page : l'accueil et « Réviser » se décalent d'environ 20 px à cause du nouveau lien, et « Ma séance » et « Mes compétences » ont du contenu en plus. Ces changements sont voulus ; les repères `tests/ref_visuel.json` ont été mis à jour après comparaison.

## Simulés
- Réponses de Gemini (fabriquées, clé fictive).
- « Mobile » : écran 393 px et processeur ralenti 4 fois (programme de 45 min : environ 1,2 s ; carnet : 0,02 s ; progression : 0,4 Mo).
- Comparaison des algorithmes : mémoire artificielle.

## Non exécutés
- Vrai Gemini (aucune clé demandée).
- iPhone, iPad, Safari réels ; voix hébraïque réelle pour la dictée.
- Efficacité pédagogique sur une personne.
- Relecture des dialogues par un hébraïsant.
