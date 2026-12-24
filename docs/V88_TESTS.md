# V88 : tests

## Exécutés (Chromium uniquement)
- `sh tests/run_all.sh` : 17 séries, toutes réussies.
- Accessibilité (`tests/accessibilite.js`, axe-core) : 344 écrans, aucun débordement, aucune zone de moins de 44 px, aucune erreur.
- Mise à jour V87 → V88 à la même adresse, service worker actif : progression, clé, ancien cache retiré, hors ligne.
- PDF : 170 documents, toutes les pages ; navigateur ancien simulé (fonctions récentes retirées) : 170 premières pages.

- Contrôles automatiques GitHub (Ubuntu, Chromium) : mêmes séries et accessibilité sur la branche `v88`. Le contrôle de mise en page mesure le texte sans « hinting » pour donner le même résultat d'une machine à l'autre.

## Gemini SIMULÉ
`v88.js`, `prof.js`, `v87.js`, `prof_v87.js`, `resilience.js` : formats de réponse, saturation, clé refusée, coupures, micro.

## Gemini RÉEL (clé de test)
- Modèles trouvés ; phrase juste non corrigée ; faute de préposition corrigée ; transcription douteuse non corrigée ; voix : réponses en hébreu, premier son entre 0,6 et 1 s.
- Écrit, 10 situations : toutes lues après correction du format. Préposition, genre, passé et pluriel corrigés ; immersion et niveaux respectés.
- **Limites constatées**
  - Une correction **fausse** sur « יש לי שני אחות ». Après renforcement de la consigne, 3 essais : 2 justes, 1 encore faux.
  - À la voix, une faute n'est pas corrigée quand la réponse est hors sujet.
  - Un essai avec transcription vide au premier tour.
- Refus du micro : message et lien vers l'écrit présents dans le code ; non essayé sur appareil.

## Non exécutés
Firefox, Safari, iPhone, iPad, Android réels, application installée, micro réel, lecteur d'écran.

## Recette manuelle (iPhone ou iPad)
1. Avant mise à jour : Réglages › Sauvegardes › créer une sauvegarde.
2. Après publication, ouvrir l'application deux fois ; Réglages affiche la version 88. Série, mots appris et favoris sont là.
3. Prof IA : la clé gardée est toujours acceptée.
4. Ouvrir un PDF de chaque niveau.
5. Mode avion : accueil, une leçon, le dictionnaire.
6. Conjugueur : sept familles ; exercice sur les passifs.
7. Prof : une réponse écrite, une réponse à voix haute, puis refuser le micro.
8. Régler la taille du texte au maximum et parcourir l'accueil.
Sur Android, refaire 2 à 7 dans Chrome.
