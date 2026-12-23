# V85 — tests, mesures, limites, retour en arrière

## Tests exécutés le 23 décembre 2026 (Chromium, sur ordinateur)
| Suite | Résultat |
|---|---|
| `sh tests/run_all.sh` : données, réponses, fonctions, interface, prof, V85, hors-ligne, exercices, pages | tout passe ; 240 pages parcourues, 0 problème |
| `tests/accessibilite.js` (axe-core, WCAG A et AA) : 26 écrans, 3 tailles, clair et sombre | 156 contrôles, 0 violation, aucune cible sous 44 px, clavier vérifié sur l'accueil |
| `tests/hors_ligne.js` : vrai service worker | installation et mise à jour incomplètes refusées, 5 niveaux hors ligne, retour en arrière |

Le prof est testé contre un FAUX serveur Gemini et un micro simulé.

## Mesures (réseau et processeur ralentis, serveur local compressé)
| | V84 | V85 |
|---|---|---|
| Lighthouse mobile, performance (médiane de 3) | 60 | 82 |
| Lighthouse, accessibilité / bonnes pratiques | 100 / 100 | 100 / 100 |
| Premier affichage (Lighthouse) | 6,8 s | 3,6 s |
| Accueil visible, nouvel utilisateur ou Faux débutant (médiane de 5) | 12,8 s | 7,7 s |
| Accueil visible, mots appris dans tous les niveaux | 12,8 s | 11,2 s |
| Données reçues, Faux débutant / tous niveaux | 822 Ko / 822 Ko | 336 Ko / 866 Ko |

Conditions volontairement dures (1,6 Mbit/s, processeur 4 fois plus lent) : ce sont des comparaisons, pas les temps de ton iPhone. Si tu as appris des mots dans tous les niveaux, le gain est faible au premier lancement.

## Non testé
Vrais iPhone, iPad, Android, Safari ; vrai Gemini ; qualité de la voix ; lecteur d'écran.

## Linguistique : ce qui a été relu
- Contrôles automatiques sur toutes les entrées : finales, dagesh, voyelles doubles, nikoud comparé à la phonétique et à un corpus vocalisé, nombre français/hébreu.
- Lus en entier : dialogues et phrases Faux débutant, fiches professionnelles.
- NON relus ligne à ligne : textes et traductions Débutant, Intermédiaire, Intermédiaire plus, Avancé, et la plupart des fiches.
- `V85_elements_non_verifies.csv` : 796 lignes à montrer à un hébraïsant.
- Le registre linguistique V79 de ChatGPT n'était pas accessible.

## Avant de publier : sauvegarder
Réglages › « Sauvegarder dans Fichiers (iCloud Drive) », sur chaque appareil.

## Publier
Fusionner `v85` dans `main`. GitHub Pages met le site à jour en quelques minutes ; l'application se met à jour au lancement suivant.

## Revenir à la V84
1. `git revert` de la fusion sur `main` (ou restaurer le commit 0ff8921), puis envoyer.
2. Ouvrir l'application deux fois avec une connexion.
La progression reste lisible par la V84. Celle-ci ignore seulement les nouveautés : favoris du dictionnaire, compétences et erreurs par règle seraient perdus. Restaurer la sauvegarde si besoin.
