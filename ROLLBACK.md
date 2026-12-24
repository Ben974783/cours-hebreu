# Revenir en arrière
1. Sur GitHub, ouvrir la demande de fusion publiée et choisir **Revert**, puis fusionner la demande créée.
2. Attendre la fin de la publication, puis fermer et rouvrir l’application (avec du réseau).
3. Vérifier le numéro de version dans Réglages.

**La progression reste sur l’appareil.** `tests/migration.js` le vérifie dans Chromium : après un passage à la nouvelle version puis un retour à la version en production, aucun mot, leçon, favori, réglage ni jour n’est perdu. Les champs ajoutés par une version récente (carnet, programme adaptatif) peuvent être ignorés par une ancienne ; ne compte pas les retrouver après un retour en arrière suivi d’une utilisation prolongée.

Avant une publication importante : exporter une sauvegarde (Réglages → Sauvegardes). Essai non fait sur iPhone.
