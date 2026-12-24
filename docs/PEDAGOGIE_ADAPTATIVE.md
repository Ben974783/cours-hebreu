# Hébreu au quotidien V90 : apprentissage adaptatif

Tout est calculé sur l'appareil, sans IA ni réseau. Aucun contenu supprimé, aucun identifiant modifié, aucun texte hébreu nouveau.

Documents liés : `V90_MOTEUR_RECOMMANDATION.md`, `V90_MEMORISATION.md`, `V90_MIGRATION.md`, `V90_TESTS.md`, `V90_CHANGELOG.md`, `V90_RETOUR_ARRIERE.md`.

## 1. Audit préalable

| Besoin | Existait en V89 | Ce que fait la V90 |
|---|---|---|
| Historique, fréquence d'erreurs | Compteurs par compétence et par type d'erreur, `k` (échecs) par mot | Ajoute un historique par mot (premier essai) |
| Temps de réponse | Moyenne par type de question | Ajoute la moyenne par mot |
| Répétition espacée | Boîtes 0 à 4, jusqu'à 180 jours, ordre par retard relatif | Conservée. Ajoute mots à risque, révision anticipée, intervalle raccourci |
| Séances | 5, 10, 15 min, neuf objectifs, reprise après interruption | Conservées. Ajoute le programme du jour 5, 15, 30, 45 min avec la raison de chaque activité |
| Compétences | Sept, avec états observés | Ajoute « Hébreu professionnel » et un suivi (régularité, rétention, risques) |
| Carnet d'erreurs | Liste par règle | Écran dédié : réponse, explication, règle, exemple, exercice, date de révision |
| Exercices | QCM, écoute, trous, ordre, écriture, paires, conjugaison, dialogues, textes | Ajoute la dictée et le repérage d'erreur |
| Professionnel | 12 dialogues, fiches de travail | Ajoute 11 domaines (vocabulaire du cours) |
| Professeur IA | Conversation, scènes, écrit, bilan | Ajoute « Demander au prof » dans le carnet |

## 2. Ce qui répond à chaque point de la demande

- **Moteur** : `adaptatif.js`, au-dessus de `pedago.js`, `seances.js` et `revision.js`.
- **Préférences** : objectif (déjà présent) et temps disponible (nouveau, mémorisé).
- **Programme quotidien** : en tête de « Ma séance » (lien depuis l'accueil et « Réviser »).
- **Cartographie** : « Mes compétences », huit lignes avec les états « non évaluée », « découverte », « en cours », « fragile », « acquise », « à revoir ». Aucun niveau CECRL n'est attribué.
- **Carnet** : `#/carnet`, accessible depuis « Mes compétences ».
- **Entrées non vérifiées** : jamais dans un exercice noté (contrôlé par test).

## 3. Limites et choix assumés

1. **Domaines professionnels partiels.** Aucun nouveau dialogue hébreu n'a été rédigé : sans relecture, il n'aurait pas dû servir à des exercices notés. Les 11 domaines réutilisent le vocabulaire du cours, triés d'après la traduction française (tri automatique, imparfait). « Intelligence artificielle » est très pauvre et n'a pas de dialogue dédié.
2. **Dialogues existants** : rédigés par une IA, mots contrôlés, phrases non relues par un hébraïsant (inchangé).
3. **Expression orale** : pas dans la séance notée. Le programme renvoie vers le prof (avec clé) ou l'enregistrement comparé (sans clé).
4. **Prononciation** : non classée, car non évaluable de façon fiable.
5. **Expression libre** : corrigée par le prof IA seulement ; sans IA, l'écrit noté reste la traduction et la dictée.
6. **Fiabilité de Gemini** : la réponse du cours reste la référence. L'explication est marquée « non validée » et les mots de son exemple sont comparés au corpus. Ce contrôle porte sur les mots, pas sur la justesse de la phrase ni de l'explication. **Non testé avec le vrai Gemini.**
7. **Erreurs de conjugaison et de phrases** : gardées pour les 30 plus récentes.
8. **Dictée et écoute** : seulement si l'appareil a une voix hébraïque.
9. **Contenus non chargés hors connexion** : le programme se construit avec ce qui est disponible.
10. **Efficacité sur la mémoire** : aucune mesure réelle. Les seuils sont des choix raisonnés, pas des résultats validés.
