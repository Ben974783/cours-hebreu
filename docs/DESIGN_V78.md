# Interface v78 — modernisation d'après les maquettes (branche `design-v78`)

Base : branche `audit-v77` (corrections linguistiques et exercices v77 incluses). Production (`main`, v76) non modifiée.

## Design system
- **Couleurs** : bleu nuit `#0E3354` pour les barres de titre (avec vague), bleu vif `#1662E3` pour l'action, vert `#137A47` / `#1E9E5C` pour la réussite, fond `#F2F5FA`, cartes blanches. Version sombre complète (mêmes rôles, contrastes AA).
- **Formes** : cartes arrondies 18 px avec ombre légère, contrôles 14 px, pilules, boutons pleine largeur de 52 px.
- **Typographie** : Inter (interface, titres en 800) ; hébreu en police moderne sans empattement par défaut, comme sur les maquettes. Nouveau réglage « Police de l'hébreu » pour revenir à la police classique Frank Ruhl.
- Tout est dans `design.css`, chargé après `style.css` : apparence uniquement.

## Navigation
- Barre du bas à 4 onglets : **Accueil, Apprendre, Réviser, Mots** (icônes redessinées). Les **Réglages** sont dans la barre de titre (roue dentée) sur iPhone et iPad, et dans la colonne de gauche sur ordinateur.
- Les adresses existantes (`#/`, `#/cours`, `#/vocab`, `#/reglages`…) sont inchangées. Une seule nouvelle : `#/reviser`.

## Écrans
- **Accueil** : « Bonjour », carte bleue « Reprendre ma leçon » (ou l'exercice en pause, la première leçon, la leçon suivante selon la situation réelle), carte « Révision du jour » avec le vrai nombre de mots, carte « Votre progression » (% du niveau en cours, leçons terminées, mots vus, niveau). Liens « Entraînement libre », « Mes mots difficiles », rappel de sauvegarde conservés.
- **Apprendre / parcours** : en tête de chaque niveau, carte d'avancement (n / N leçons, %, « Prochaine étape · Continuer ») ; sur iPhone, modules en frise verticale avec pastilles cochées en vert, module en cours mis en avant. Sur iPad, la vue en deux colonnes existante est conservée.
- **Réviser** (nouveau) : révision du jour, **révision en cartes** (« À revoir » / « Je connais »), tuiles Mots consolidés / À revoir / Leçons terminées, **activité de la semaine** (séances terminées par jour, données réelles), « À consolider » (mots difficiles, verbes à revoir, phrases à revoir) et « Révision ciblée ». L'explication des chiffres (série, paliers) y est déplacée.
- **Exercices** : propositions alignées avec un rond à droite (coche verte / croix rouge après réponse), bandeau de correction coloré, bouton « Continuer › ».
- **Mots / dictionnaire** : titre « Mots », filtres en pilules, lignes avec écoute à gauche, français au centre, hébreu à droite.

## Données
Aucune donnée pédagogique modifiée par cette version ; tous les textes hébreux affichés viennent du corpus v77. Les chiffres viennent de la progression enregistrée (`S.items`, `S.done`, `S.days`, `S.streak`). Format de sauvegarde inchangé (un réglage ajouté : `hefont`).

## Fichiers
| Fichier | Changement |
|---|---|
| `design.css` (nouveau) | design system complet (clair/sombre), barres de titre, accueil, parcours, Réviser, exercices, mots |
| `ui.js` (nouveau) | barre de titre des écrans principaux, carte d'avancement des niveaux, écran Réviser, révision en cartes |
| `app.js` | navigation 4 onglets + réglages, route `#/reviser`, nouvel accueil, « Continuer », réglage de police, actions Réviser |
| `niveaux.js`, `dico.js` | titres « Apprendre » et « Mots » |
| `index.html`, `sw.js` | chargement de `design.css` et `ui.js`, cache `hebreu-v78` |
| `tests/interface.js` (nouveau) | onglets, réglages accessibles, chiffres de Réviser = données réelles, cartes, police |

## Tests
`sh tests/run_all.sh` : voir `docs/resultats_tests_v78.txt`. Simulation Chromium iPhone / iPad / ordinateur, clair et sombre ; accessibilité axe-core WCAG A/AA sur 11 écrans : 0 violation. Non testé sur appareil réel.

## Retour arrière
Ne pas fusionner `design-v78` (la v77 seule reste possible en fusionnant `audit-v77`), ou après fusion : `git revert` du commit v78, puis cache `hebreu-v79`.
