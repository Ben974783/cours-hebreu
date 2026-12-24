# Moteur de recommandation (V90)

Fonction : `adPlan(minutes)` dans `adaptatif.js`. Déterministe dans ses règles ; le choix des questions comporte une part de tirage.

## Données utilisées
Boîte, échéance et échecs par mot ; historique par mot ; 30 dernières réponses et date par compétence ; erreurs ouvertes ; leçon en cours ; objectif ; temps choisi ; temps moyen par type de question ; présence d'une voix hébraïque.

## Ordre des blocs
1. **Révisions prioritaires** : mots échus, les plus rattrapables d'abord. Jusqu'à 40 % du temps (60 % pour 5 min), puis le temps resté libre.
2. **Mots à risque** : jusqu'à 12 %.
3. **Erreurs à consolider** : questions du carnet arrivées à leur date, jusqu'à 12 %.
4. **Nouveau vocabulaire** : leçon en cours, jusqu'à 15 %. Aucun si plus de 30 mots sont en retard. Seul bloc tant que moins de 4 mots ont été vus.
5. **Compétences** : 1 (5 min), 3 (15 min) ou 5 (30 et 45 min), parmi grammaire, conjugaison, compréhension écrite, compréhension orale, expression écrite.

## Priorité d'une compétence
Fragile 5, à revoir 4, non évaluée 3, découverte 2, en cours 1, acquise 0. +3 si c'est l'objectif choisi, +0,5 si pas travaillée depuis 3 jours. Le temps restant est partagé entre les compétences retenues.

## Explications affichées
Chaque bloc porte sa raison, visible avant de commencer et au-dessus de chaque question.

## Durée
Estimée avec tes temps moyens par type de question (valeurs de départ sinon). Si le contenu disponible ne remplit pas la durée, l'écran le dit.

## Interruption
La séance est enregistrée après chaque réponse (mécanisme existant) ; « Reprendre mon programme » revient à la même question.
