# Audit du coach (V91, 24 décembre 2026)

Méthode : lecture du code de la branche V90 et de la documentation officielle de Gemini. Aucun appel réel à Gemini.

## Ce qui existait déjà et a été gardé
| Domaine | État avant V91 |
|---|---|
| Voix | Gemini Live (WebSocket), voix homme/femme, débit, patience, interruption, reprise de session, 5 reconnexions, messages micro refusé ou absent |
| Écrit | Mode messagerie, même consigne, 10 derniers échanges envoyés |
| Situations | 20 (quotidien et travail), correction intensive, immersion, sujets libres |
| Corrections | Une à la fois, 3 intensités, contradiction détectée, « présente dans ton cours » ou « non validée » |
| Bilan | Durée, réponses, mots employés, erreurs, mots nouveaux, 3 phrases |
| Clé | Sur l'appareil, durée au choix, test réel, remplacement, suppression, hors sauvegardes |
| Prononciation | Écouter, s'enregistrer, comparer, avis facultatif, sans note |

## Lacunes constatées
1. Aucune garde contre une correction fausse sur les nombres.
2. Aucune indication de doute du modèle.
3. Les erreurs du prof n'entraient pas dans le carnet de révision.
4. Pas de réglage de difficulté, de part du français, de durée, d'objectif, ni de correction différée.
5. Situations manquantes : administratif, management, direction, IA, cybersécurité, entretien, équipe israélienne ; pas de cours structuré.
6. Micro pouvant rester ouvert sans parole.
7. Aucun compteur de consommation hors mesures vocales.
8. Aucun corpus de référence pour mesurer la fiabilité.

## Choix vocal
Gemini Live est conservé : c'est le seul échange audio déjà intégré et compatible avec une clé personnelle dans le navigateur. La reconnaissance vocale du navigateur n'a pas été testée et n'a pas été ajoutée. La compatibilité Safari, Chrome mobile et micro réel n'a pas été testée pour la V91.
