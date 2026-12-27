# Refonte UX/UI — version 1.14 (candidate, non publiée)

Rapport court ; le détail des résultats est dans la matrice ci-dessous.

## Écrans : ancien → nouveau (adresses inchangées)
| Adresse | Changement | Comportements conservés |
|---|---|---|
| `#/` | reprise et Noa côte à côte, leçons restantes, cinq parcours, révision | reprise d’exercice, dernière leçon, séances, prof, outils |
| `#/cours`, `#/niveaux` | cinq parcours avec progression et « Voir le programme » | test de niveau, objectifs, hébreu pro, ateliers |
| `#/cours/faux`, `#/debutant`, `#/inter`, `#/plus`, `#/avance` | deux reprises distinctes, filtres comptés | modules, tests, verrouillage, position au retour |
| leçons | fil d’Ariane (ordinateur) | contenu, exercices, « Voir toutes les leçons » |
| `#/reviser` | série et trois accès rapides | séances, cartes, compétences, activité |
| `#/mots`, `#/vocab…`, `#/dico`, PDF | charte ; barre de découverte par thème | recherche, fiches, photos, audio, PDF |
| `#/reglages` et sous-pages, `#/sync` | charte, repères visuels | tous les réglages, sauvegardes, Drive, Gemini |
| exercices | menu visible, confirmation avant de sortir | scores, corrections, pause, clavier |

## Décisions
- Refonte par la feuille `design.css` et des retouches ciblées ; aucune dépendance ajoutée.
- Logo : l’icône officielle de l’application. Portrait et photos existants conservés.
- Pas d’étapes « Cours / Vocabulaire / Exercices / Bilan » : une leçon est une page continue.
- Pas d’interrupteurs ni de compteurs des maquettes sans fonction réelle (rappel quotidien, séries de thèmes, etc.).
- Le menu s’efface pendant un exercice quand le clavier est ouvert ou sur un écran de moins de 600 px de haut (« Quitter » reste là).
- Fil d’Ariane à partir de 900 px ; en dessous, le bouton retour suffit.

## Recette
| Point | Résultat | Preuve ou procédure |
|---|---|---|
| Routes principales à 320, 390, 768, 1024, 1440 px sans débordement ni erreur | PASS | captures automatiques (navigateur Chromium simulé) |
| Niveaux, filtres, tests verrouillés, trophées | PASS | `tests/niveaux.js`, `tests/suivi.js` |
| Menu pendant un exercice (rester / pause) | PASS | `tests/suivi.js` |
| Clavier : question, réponse et « Vérifier » visibles | PASS | `tests/clavier.js` |
| Compatibilité des données des versions précédentes | voir CI | `tests/migration.js` |
| Synchronisation Drive (Google simulé) | voir CI | `tests/sync.js` ; code non modifié |
| Contraste et libellés (axe, clair et sombre, 7 écrans) | PASS | `tests/suivi.js` avec axe |
| Vrais iPhone, iPad, Safari, PWA installée | NON TESTÉ | ouvrir chaque menu, faire une leçon, couper le réseau, rouvrir |
| Vrai compte Google sur deux appareils | NON TESTÉ | pastille verte sur les deux après une leçon |
| Lecteur d’écran, zoom 200 % | NON TESTÉ | VoiceOver ; zoom du navigateur |
| Note sur 100 | NON ÉVALUÉE | demande un audit indépendant |

## Déploiement et retour arrière
1. Après accord : fusion de la branche `v114` dans `main` ; GitHub Pages publie en quelques minutes.
2. Retour arrière : `git revert -m 1 <commit de publication>`, puis augmenter le numéro de version (`version.js`, `sw.js`, `index.html`) pour que les appareils rechargent. La progression n’est pas touchée : aucun format n’a changé.
