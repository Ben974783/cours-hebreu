# Algorithmes de mémorisation (V90)

## Règle conservée
Boîtes 0 à 4 : immédiat, 1, 3, 7, 21 jours, puis 45, 90, 180 jours pour un mot encore réussi sans la phonétique. Une erreur renvoie en boîte 0. Réussir en avance ne fait pas avancer la boîte.

## Comparaison avec SM-2 et FSRS
`node outils/simu_revision.js` (exécuté le 24/12/2026). C'est une **simulation** avec une mémoire artificielle : elle compare des règles, elle ne prédit rien sur une personne.

| Scénario « 5 mots/jour » | Révisions/jour | Réussite | Mots sus | Part sue |
|---|---|---|---|---|
| Règle actuelle (ordre + frein) | 28,8 | 75 % | 447 | 91 % |
| SM-2 (ordre + frein) | 30,4 | 79 % | 443 | 95 % |
| FSRS-5 (sans ordre ni frein) | 37,0 | 55 % | 557 | 93 % |
| SM-2 (sans ordre ni frein) | 38,2 | 54 % | 560 | 93 % |

Dans les trois scénarios, l'ordre de passage et la limitation des nouveautés comptent bien plus que l'algorithme. SM-2 avec ces deux règles fait un peu mieux en réussite et un peu moins en nombre de mots, pour plus de révisions dans le premier scénario.

**Décision : ne pas changer d'algorithme.** Le gain simulé est faible, et SM-2 comme FSRS demandent un historique par mot qui n'existait pas : l'initialiser reviendrait à l'inventer. La V90 commence à enregistrer cet historique ; la question pourra être rouverte sur des données réelles.

## Ajouts (non simulés)
- **Mot à risque** : raté 3 fois ou plus (« oublié plusieurs fois »), raté 2 fois et peu consolidé, moins de 60 % de premiers essais réussis sur 3 au moins (« fragile »), ou réponse deux fois plus lente que ta moyenne (« hésitant »).
- **Révision anticipée** : mot à risque dont l'échéance est dans 3 jours au plus, non vu depuis 12 h. La boîte n'avance pas ; une erreur le remet en boîte 0.
- **Intervalle raccourci** : boîtes 3 et 4, −30 % si moins de 60 % de premiers essais réussis sur 4 au moins.
- **Reconnaissance et production** : comptées séparément par mot. Un mot reconnu deux fois et jamais écrit est proposé à l'écrit.
- **Premier essai et reprises** : seuls les premiers essais entrent dans l'historique par mot et les compteurs de compétences professionnelles ; les reprises sont comptées à part. Comme avant, une reprise réussie dans la séance replace le mot en boîte 1.
- **Rétention** : part des premiers essais réussis quand le mot n'avait pas été vu depuis 7 jours ou plus. Affichée à partir de 10 mesures. Ce n'est pas une prévision.
- **Erreurs sans mot** (phrases, conjugaisons) : la même question revient à J+1, J+3, J+7 ; trois réussites la retirent.
