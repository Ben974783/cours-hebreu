# V87 : performances

Mesures faites dans la même machine virtuelle, à la suite, sur les trois versions servies avec la même compression. Chromium 158 sans écran. **Aucun téléphone réel.** Ces chiffres comparent les versions entre elles ; ils ne prédisent pas la durée sur ton iPhone.

## Lighthouse (mobile simulé, médiane de 5 passages)

| | V84 | V86 | V87 |
|---|---|---|---|
| Performance | 59 | 81 | **98** |
| Accessibilité | 100 | 100 | 100 |
| Bonnes pratiques | 100 | 100 | 100 |
| Premier affichage | 7,1 s | 3,6 s | **1,9 s** |
| Plus grand élément | 7,1 s | 3,8 s | 2,0 s |
| Blocage | 40 ms | 0 ms | 38 ms |
| Poids reçu | 864 Ko | 381 Ko | 369 Ko |

Passages bruts, performance : V84 60/59/59/59/60 ; V86 81/78/83/81/79 ; V87 98/98/98/100/99.

**À lire avec prudence.** Le gain de Lighthouse vient surtout d'un premier écran affiché avant les scripts (titre, « Shalom ! », emplacement de la carte). L'accueil **utilisable** progresse moins :

## Accueil utilisable (réseau 1,6 Mbit/s, processeur ralenti 4 fois, cache vide, médiane de 5)

| Cas | V84 | V86 | V87 |
|---|---|---|---|
| Nouvel utilisateur | 12,7 s | 7,6 s | 7,1 s |
| Faux débutant en cours | 12,7 s | 7,6 s | 7,1 s |
| Mots de tous les niveaux | 12,7 s | 11,2 s | 10,3 s |

Ensuite, l'application démarre depuis son cache et ne dépend plus du réseau.

## Dans l'application (processeur ralenti 4 fois)

| Opération | V86 | V87 |
|---|---|---|
| Préparer une séance de 10 minutes | 1 046 ms | **290 ms** |
| Préparer une révision de 15 mots | 145 ms | **19 ms** |
| Construire l'index du dictionnaire (une fois) | 539 ms | 590 ms |
| Une recherche dans le dictionnaire | 23 ms | 24 ms |
| Enregistrer | 2,3 ms | 2,3 ms |

L'index du dictionnaire est un peu plus long à construire : il repère aussi les homonymes.

## Ce qui a été fait

- Mesure d'abord : les nouveautés avaient ajouté 61 Ko compressés au démarrage.
- Dictionnaire, conjugaison, moteur du prof, ateliers et centre de données chargés seulement par les écrans qui en ont besoin : de 46 à 33 fichiers au démarrage, de 328 à 248 Ko compressés (V86 : 267).
- Propositions des exercices tirées d'un index par leçon, au lieu de parcourir 16 162 mots à chaque question.
- Aucun outil extérieur ajouté.

Reste le plus lourd : `data.js` (68 Ko compressés), nécessaire à l'accueil. Le découper toucherait aux identifiants des mots : reporté.
