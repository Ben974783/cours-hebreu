# V87 : recette

## Suites automatiques

`sh tests/run_all.sh` : **réussie** : 691 contrôles, plus l'examen des exercices et de 240 pages, aucun échec. Chromium 158, 23 décembre 2026.

La même suite et l'accessibilité passent aussi sur GitHub à chaque envoi sur une branche (`.github/workflows/tests.yml`). Au premier passage, les repères visuels ont échoué à cause des polices du système de GitHub ; la tolérance en hauteur y est plus large (60 px au lieu de 12).

| Suite | Objet | Nature |
|---|---|---|
| `donnees`, `linguistique` | contenu, identifiants, corrections | données réelles |
| `pedagogie` (70), `unit_reponses`, `qa_exercices` | moteur, réponses, exercices de tous les niveaux | automatique |
| `fonctions`, `interface`, `interface_v87`, `parcours_pages` (240 pages) | parcours, dictionnaire, favoris, clavier, repères visuels | automatique |
| `prof`, `v85`, `v86`, `v87`, `prof_v87` (47) | prof oral et écrit | **Gemini simulé, micro factice** |
| `resilience` (101), `hors_ligne` | sauvegardes, clé, stockage, mises à jour | automatique et simulé |
| `accessibilite` | axe-core, 344 combinaisons d'écrans | automatique |
| `gemini_reel` | vrai Gemini | **non exécuté**, pas de clé |

Pendant le chantier, des tests ont échoué et ont été corrigés. Quatre tests anciens ont été adaptés, parce qu'un écran a changé de place, sans retirer d'assertion :

| Test | Changement |
|---|---|
| `v85` | entraînement par compétence : écran « Mes compétences », quatre compétences contrôlées au lieu de deux |
| `v85`, `prof` | la clé est maintenant testée à l'enregistrement : cette ouverture est contrôlée à part |
| `prof` | choix de l'interlocuteur dans « Choisir une scène » ; suppression de la clé dans « Ma clé Gemini » |
| `v87` | le moteur du prof est chargé avant l'appel direct de ses fonctions |

## Parcours

Accueil, niveaux, leçons, révisions, QCM, cartes, écoute, paires, dictionnaire, recherche en trois écritures, favoris, conjugaison, progression, séances, prof écrit et vocal (simulé), sauvegarde, restauration, hors connexion, PDF, réglages, thème sombre, clavier : couverts par les suites ci-dessus.

## Retour en arrière

Essai V87 vers V86 : une progression V87 ouverte par la V86 garde les mots, dates, leçons, favoris et erreurs à l'identique, sans erreur. La V86 accepte aussi un fichier de sauvegarde V87. Une situation de prof propre à la V87, en cours, est ignorée par la V86.

## Appareils

| Environnement | État |
|---|---|
| Chromium 158, tailles téléphone, tablette, ordinateur | testé |
| Chrome, Edge sur ordinateur | non testé ; même moteur |
| Safari, iPhone, iPad, Mac | **non testé** : aucun appareil disponible |
| Firefox | **non testé** |
| Android réel, Windows réel | **non testé** |
| Application installée sur l'écran d'accueil | **non testé** ; le service hors connexion l'est |

Une fenêtre de la taille d'un iPhone n'est pas un iPhone : le son, le micro, le clavier et l'installation se comportent autrement.

## À vérifier sur ton iPhone (15 minutes)

1. L'application s'ouvre, tes mots et ta série sont là.
2. Réglages › Sauvegardes : crée une sauvegarde dans iCloud Drive, puis « Consulter ».
3. Réglages › Ma clé Gemini › Tester la connexion.
4. Une conversation de trois minutes ; coupe la parole au prof ; verrouille l'écran ; reprends.
5. Prononciation : enregistre-toi, réécoute-toi.
6. Mode avion : une leçon, une séance, le dictionnaire.
