# Audit, chantiers 7 et 8 : V98 candidate (24 décembre 2026)

Point de départ : V97 (`5933e83`). Production : V95 (`b02295b`). La V98 a été publiée le 24 décembre 2026, avec l'accord de Benjamin (`2de4a37`).

## Linguistique
16 162 entrées inventoriées (`docs/V98_INVENTAIRE.csv`). 70 transcriptions, 4 textes hébreux et 1 traduction corrigés. 917 entrées non confirmées (905 + 12), jamais notées. 372 divergences relues par une IA ; 370 après corrections, toujours listées. 295 alertes automatiques restantes. Détail : [rapport linguistique](RAPPORT_LINGUISTIQUE.md).

Statuts : 15 224 entrées en vérification automatique structurelle, 917 ambiguës à vérifier, 21 en validation documentaire (V88), **0 validée par un spécialiste humain**. Une entrée « vérification automatique » reste notée dans les exercices : c'est le principal risque restant.

## Sécurité : ce qui a été trouvé
| Gravité | Constat | État |
|---|---|---|
| Moyenne | Une adresse inventée (`#/constructor`, `#/__proto__`) vidait l'écran | Corrigé |
| Faible | Un motif d'erreur renvoyé par Google pouvait citer la clé | Corrigé |
| Faible | Redirections suivies, réponse en continu sans limite de taille | Corrigé |
| Faible | Consigne sans mise en garde contre les instructions contenues dans la transcription | Ajoutée (ne garantit pas le comportement du modèle) |

Aucune vulnérabilité critique ou élevée trouvée. Aucun secret détecté dans les fichiers ni dans l'historique Git.

## Anomalies et risques restants
| Sujet | Détail |
|---|---|
| Langue non validée | Aucun spécialiste humain ; dictionnaires externes non consultés |
| Alertes phonétiques | 295, `docs/V98_ANOMALIES_RESIDUELLES.csv` |
| Forme finale manquante | `i25.dialogue` (connue, non modifiée) |
| Clé dans le navigateur | Lisible par qui contrôle l'appareil, le navigateur ou le code publié |
| Autres sites `ben974783.github.io` | Même stockage |
| GitHub | `main` non protégée ; Dependabot désactivé ; alertes Secret Scanning non lisibles d'ici |
| Dépendance PDF.js | Empreintes conformes ; base des failles (OSV) injoignable cette fois |

## Contrôles impossibles ici
Vraie clé Gemini, vrai micro et vraie voix, iPhone, iPad, Safari, lecteur d'écran, spécialiste de l'hébreu, site en ligne.

## Noa V12 (kit)
Intégré : le moteur, en essai désactivé par défaut, avec repli. Non intégré : SpeechBridge et VoiceDialogue (aucun minutage de sons fourni par Gemini), studio d'import, tenues importées. Fichiers : `noa/v12/avatar-v12.js`, `noa.js`, `sw.js`. Retour : décocher « Essai V12 ». Fluidité mesurée par le kit : V12 10,81 contre V11 10,04 (plus bas = plus fluide) ; son auto-évaluation est de 66/100, non vérifiée ici.

## Tests exécutés
- Suite complète (`tests/run_all.sh`) : réussie.
- Accessibilité automatique : 360 écrans, aucun échec signalé.
- Performances : un premier passage a échoué (programme du jour : 511 ms, seuil 463), à cause d'une recherche ajoutée aux exercices. Elle a été allégée ; second passage réussi (348 ms, référence 163).
- Exercices : trois passages, aucune mauvaise réponse de même sens.

## Notes (barème interne, jugement de l'auteur des corrections : indicatif)
| Linguistique | Max | Avant | Après |
|---|--:|--:|--:|
| Inventaire et contrôles automatiques | 20 | 16 | 19 |
| Relecture du contenu | 25 | 8 | 12 |
| Sources externes | 25 | 2 | 2 |
| Réponses notées fiables | 20 | 14 | 16 |
| Validation humaine | 10 | 0 | 0 |
| **Total** | **100** | **40** | **49** |

| Sécurité | Max | Avant | Après |
|---|--:|--:|--:|
| Secrets | 20 | 19 | 19 |
| Gestion de la clé | 20 | 15 | 16 |
| Injections et contenus non fiables | 20 | 15 | 18 |
| Robustesse face aux pannes | 20 | 14 | 17 |
| Dépôt, dépendances | 10 | 6 | 6 |
| Vérification en conditions réelles | 10 | 2 | 2 |
| **Total** | **100** | **71** | **78** |

**95/100 n'est atteint dans aucun des deux domaines.** Il faudrait : en langue, une relecture par un spécialiste (en commençant par les 917 entrées) ; en sécurité, des essais réels et, pour protéger vraiment la clé, un serveur intermédiaire (exclu à ta demande).

## Retour en arrière
Rien à faire tant que la V98 n'est pas publiée. Après publication : revenir au commit `b02295b` (voir [ROLLBACK.md](ROLLBACK.md)). La progression n'a pas changé de format.

## Actions restantes (à toi)
1. Essayer Gemini et Noa sur iPhone et iPad.
2. Protéger la branche `main` et activer les alertes Dependabot sur GitHub.
3. Faire relire un échantillon par un hébraïsant.
