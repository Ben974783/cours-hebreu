# V87 : moteur adaptatif

Tout est calculé sur l'appareil, sans IA et sans réseau. Fichiers : `pedago.js` (observations, classement), `revision.js` (dates), `seances.js` (séances, compétences, bilan), `reponses.js` (réponses acceptées), `conjug.js` (conjugaison).

## Données enregistrées (`S.ped`)

| Champ | Contenu | Depuis |
|---|---|---|
| `sk`, `or`, `te`, `err`, `ms` | 20 dernières réponses par ancienne compétence, réponses au prof, erreurs par type, mots à reprendre, temps moyen | V85, inchangés |
| `ob` | 30 dernières réponses par compétence : 0 raté, 1 réussi sans aide, 2 réussi avec la phonétique | V87 |
| `ot` | date du dernier exercice de chaque compétence | V87 |
| `vb` | par verbe : ratés, réussis, date | V87 |
| `rec` | 120 dernières questions posées | V87 |
| `mt` | temps moyen par type de question | V87 |
| `err[].n` | nombre de fois où la même erreur a été faite sur le même mot | V87 |

Les champs V87 sont **vides** pour un utilisateur existant : aucun historique n'est reconstitué. Une ancienne sauvegarde se relit sans perte (testé).

## Révision espacée : comparaison avant changement

`outils/simu_revision.js` compare la règle actuelle (A), une version prolongée (B) et FSRS-5 avec ses paramètres publics par défaut (C). La mémoire simulée est une loi à demi-vie, différente de FSRS. C'est une simulation : elle compare des règles, elle ne prédit pas les résultats d'une personne.

```

Régulier : 5 mots/jour, 45 par jour au plus (nouveaux mots pendant 120 jours, mesure au jour 240, moyenne de 20 tirages)
  A actuelle    révisions/jour  37.6 · réussite 52 % · mots sus à la fin 534 (89 %) · retard moyen 187.2 mots
  B prolongée   révisions/jour  37.0 · réussite 58 % · mots sus à la fin 553 (92 %) · retard moyen 115.5 mots
  B + ordre     révisions/jour  33.9 · réussite 74 % · mots sus à la fin 542 (90 %) · retard moyen 38.8 mots
  B + frein     révisions/jour  27.6 · réussite 73 % · mots sus à la fin 430 (91 %) · retard moyen 12.8 mots
  B + les deux  révisions/jour  28.8 · réussite 75 % · mots sus à la fin 447 (91 %) · retard moyen 12.9 mots
  C FSRS-5      révisions/jour  37.0 · réussite 55 % · mots sus à la fin 557 (93 %) · retard moyen 106.8 mots

Chargé : 6 mots/jour, 15 par jour au plus (nouveaux mots pendant 120 jours, mesure au jour 240, moyenne de 20 tirages)
  A actuelle    révisions/jour  12.7 · réussite 7 % · mots sus à la fin 60 (8 %) · retard moyen 439.2 mots
  B prolongée   révisions/jour  12.7 · réussite 7 % · mots sus à la fin 59 (8 %) · retard moyen 437.2 mots
  B + ordre     révisions/jour  12.7 · réussite 71 % · mots sus à la fin 212 (29 %) · retard moyen 339.3 mots
  B + frein     révisions/jour   9.9 · réussite 68 % · mots sus à la fin 148 (91 %) · retard moyen 11.0 mots
  B + les deux  révisions/jour  10.1 · réussite 72 % · mots sus à la fin 155 (91 %) · retard moyen 10.0 mots
  C FSRS-5      révisions/jour  12.5 · réussite 5 % · mots sus à la fin 47 (7 %) · retard moyen 430.1 mots

Léger : 2 mots/jour, 15 par jour au plus (nouveaux mots pendant 120 jours, mesure au jour 240, moyenne de 20 tirages)
  A actuelle    révisions/jour  10.2 · réussite 25 % · mots sus à la fin 97 (41 %) · retard moyen 98.7 mots
  B prolongée   révisions/jour  10.2 · réussite 21 % · mots sus à la fin 96 (40 %) · retard moyen 95.9 mots
  B + ordre     révisions/jour  10.1 · réussite 69 % · mots sus à la fin 170 (71 %) · retard moyen 47.6 mots
  B + frein     révisions/jour   7.7 · réussite 68 % · mots sus à la fin 118 (92 %) · retard moyen 6.2 mots
  B + les deux  révisions/jour   8.2 · réussite 71 % · mots sus à la fin 124 (91 %) · retard moyen 6.3 mots
  C FSRS-5      révisions/jour  10.1 · réussite 18 % · mots sus à la fin 92 (38 %) · retard moyen 93.9 mots
```

**Lecture.** Quand le nombre de révisions dépasse ce qu'on peut faire, l'ordre de passage compte bien plus que l'algorithme. FSRS n'apporte pas d'avantage net ici ; il demande une stabilité et une difficulté par mot, que l'historique actuel (boîte et date) ne permet pas de reconstituer sans inventer.

**Décision.**
1. Les boîtes et les intervalles 1, 3, 7, 21 jours sont conservés. Aucune date enregistrée n'est recalculée.
2. Un mot consolidé et encore réussi **sans la phonétique** revient à 45, 90, puis 180 jours, au lieu de 21 jours sans fin. Raté au moins trois fois : intervalle réduit de 30 %.
3. L'ordre de révision est le retard rapporté à l'intervalle prévu, le plus rattrapable d'abord (`dueOrder`).
4. Pas de mot nouveau dans une séance générale quand plus de 30 mots sont en retard. Les leçons restent libres.

FSRS reste possible plus tard : il faudrait d'abord enregistrer l'historique des réponses par mot.

## Construction d'une séance

Objectif et durée (5, 10 ou 15 min) choisis dans « Ma séance ».

1. Mots en retard (60 % au plus en révision générale).
2. Difficultés confirmées (même erreur au moins deux fois), puis erreurs isolées (20 %).
3. Mots nouveaux de la leçon en cours (20 % au plus, aucun en cas de retard important).
4. Mots connus les moins solides, en évitant ceux des 60 dernières questions.
5. En révision générale : deux questions de grammaire ou de conjugaison en plus si la compétence est « Fragile ».

| Objectif | Questions |
|---|---|
| Vocabulaire | mots : QCM dans les deux sens, écoute, écriture à partir d'un bon niveau |
| Grammaire | phrases à compléter des leçons vues, remise en ordre |
| Conjugaison | voir plus bas |
| Compréhension orale | écoute seule (il faut une voix hébraïque sur l'appareil) |
| Lecture | phrases, brèves de l'atelier « Médias » ouvertes à ton niveau |
| Expression écrite | saisie au clavier, du plus court au plus long |
| Conversation | choisir la réplique qui dit ce que tu veux répondre, à partir des dialogues des leçons vues |
| Hébreu professionnel | fiches de travail et douze dialogues |

La durée est estimée avec tes propres temps par type de question dès cinq réponses, sinon avec des valeurs de départ. Une réponse lente n'est jamais une erreur.

## Conjugaison

55 verbes courants avec un contexte vérifié. Questions : trouver la forme, changer la personne, changer le temps, infinitif après « vouloir », impératif (23 verbes), binyan (niveaux Intermédiaire plus et Avancé). Les temps proposés suivent le niveau ; on peut les changer.
Sur 3 440 formes du dictionnaire, 294 n'ont été retrouvées ni dans le corpus vocalisé ni dans UniMorph : elles restent visibles dans le dictionnaire mais ne sont **jamais posées en question** (`CJ_NV`). L'atelier « Les verbes en pratique » suit la même règle.
