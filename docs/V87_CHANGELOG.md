# Version 87

Branche `v87`, à partir de la V86 (`90f1221`). Non publiée.

## 1. Langue
- 277 entrées modifiées par rapport à la V86 : 110 en hébreu, 171 en français, 17 en phonétique (une entrée peut compter deux fois). Aucune supprimée : 16 162 avant et après.
- Textes corrigés dans cinq leçons : Faux débutant 46 et 49, Intermédiaire 22 et 26, Avancé 1.
- 941 entrées non confirmées : toujours lisibles, marquées, mais jamais notées ni proposées en révision.
- Passé « vous » de « pouvoir » (יְכָלְתֶּם), infinitif « fêter » (לַחְגֹּג), titre de la fiche « Facturation » (חֶשְׁבּוֹנִיּוֹת) corrigés.

## 2. Apprentissage
- Séances par objectif (neuf) et par durée ; sept compétences avec un état et le nombre de réponses ; bilan détaillé.
- Onze types d'erreur, et « non déterminé » quand rien ne permet de trancher ; explication courte, exemple du cours, « Refaire cette question ».
- Réponses acceptées élargies avec garde-fous ; voyelles écrites prises en compte.
- Conjuguer en contexte : personne, temps, infinitif, impératif, binyan.
- Hébreu professionnel : douze situations.
- Révision : ordre plus efficace quand il y a du retard ; 45, 90 et 180 jours après 21.

## 3. Prof
- Leçon, vocabulaire et discussion libre séparés ; correction intensive, immersion, prononciation ; vingt situations.
- Trois intensités de correction ; type d'erreur ; « Me la faire répéter » ; traduction échouée relançable ; transcription incertaine signalée.
- Exercices conseillés dans le bilan ; effacement des conversations.

## 4. Données et sécurité
- Clé Gemini par appareil, testée avant d'être enregistrée, temporaire par défaut.
- Écrans Sauvegardes, Contenus téléchargés, Diagnostic, Sécurité et confidentialité, Récupération.
- Copie de secours quotidienne ; échecs d'enregistrement signalés ; deux onglets réunis ; mises à jour sans mélange de versions.

## 5. Interface
- Accueil réordonné ; dictionnaire enrichi ; raccourcis clavier ; voir `V87_UX_UI.md`.

## 6. Performances
- Premier affichage deux fois plus rapide ; outils chargés à la demande ; voir `V87_PERFORMANCES.md`.

## Bugs corrigés
1. Progression écrasée après des données illisibles.
2. Échec d'enregistrement affiché seulement sur l'accueil.
3. Restauration lancée même si la copie de l'état actuel avait échoué.
4. Deux onglets : le dernier effaçait l'autre.
5. Onglet ancien servi avec les fichiers d'une nouvelle version.
6. « Lecture A » et « Lecture C » de la voix muettes ou fausses depuis la V85.
7. Hébreu lu par une autre voix quand aucune voix hébraïque n'est installée.
8. Durée du bilan du prof comptant les pauses.
9. Traduction complète remplacée par une version plus courte.
10. Traduction échouée impossible à relancer, sauf la dernière.
11. Mots douteux jamais écartés des séries du prof (comparaison toujours fausse).
12. Formes de verbe non attestées posées en question dans l'atelier des verbes.
13. Préparation d'une séance de 10 minutes : près de 4 fois plus rapide.
14. Faille connue de PDF.js neutralisée (`isEvalSupported`).
