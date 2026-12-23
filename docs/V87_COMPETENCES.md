# V87 : tableau des compétences

Sept compétences : vocabulaire, lecture, compréhension orale, expression écrite, expression orale, grammaire, conjugaison. Chaque réponse compte pour **une seule** compétence, la plus directement testée.

| Question | Compétence |
|---|---|
| mot seul en QCM, paires | Vocabulaire |
| phrase à comprendre, texte | Lecture |
| écoute | Compréhension orale |
| écriture d'un mot ou d'une phrase | Expression écrite |
| phrase à compléter, remise en ordre | Grammaire |
| forme de verbe | Conjugaison |
| réponses au prof | Expression orale |

| État | Critère, sur les 30 dernières réponses |
|---|---|
| Non évaluée | moins de 5 réponses |
| Découverte | 5 à 9 réponses, trop peu pour conclure |
| Fragile | au moins 10 réponses, moins de 60 % justes |
| En cours d'acquisition | au moins 10 réponses, entre les deux |
| Acquise | au moins 15 réponses, 85 % justes, dont 60 % sans la phonétique |
| À revoir | acquise, mais pas travaillée depuis plus de 21 jours |

L'écran affiche « 10 justes sur les 12 dernières », pas un pourcentage, et ne donne aucun niveau CECRL. **L'expression orale n'a pas de note** : rien dans l'application ne peut l'évaluer de façon fiable. Elle va de « Non évaluée » à « En cours », selon le nombre de réponses au prof.

État d'un mot : non évalué (jamais vu) ; découvert (boîte 0 ou 1) ; en cours (boîte 2) ; fragile (raté au moins deux fois et pas consolidé) ; acquis (boîte 3 ou 4) ; à revoir (acquis et arrivé à échéance).

Ces seuils sont des choix de conception, pas des normes : ils se changent dans `seances.js` (`pedState`, `pedEtat`).
