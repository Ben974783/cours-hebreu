# V87 : interface

L'identité de la V78 est conservée : barre bleu nuit, carte bleue, police Rubik, cartes blanches. Rien n'est reconstruit.

## Système de design (`design.css`)

| Élément | Règle |
|---|---|
| Couleurs | `--accent` (action), `--good`, `--warn`, `--bad` (états), `--masc`, `--fem` (genre), `--bg`, `--surface`, `--soft`, `--line` ; mêmes noms en clair et en sombre |
| Texte | Rubik ; hébreu en Rubik ou Frank Ruhl, au choix ; tailles `--fs-s` à `--fs-xl` ; hébreu réglable de 90 à 140 % |
| Espacement | 4, 8, 12, 16, 24 (`--e1` à `--e5`) |
| Rayons | cartes 18, commandes 14, pastilles arrondies |
| Boutons | un seul bouton plein par écran ; les autres sont contourés |
| États | toujours un signe et un mot, jamais la couleur seule : ✓ Acquise, ! Fragile, ↻ À revoir |
| Icônes | un seul jeu, tracé de 2 px |
| Mouvement | court, supprimé si le système demande moins d'animations |

## Accueil

Ordre : reprendre, révision du jour, séance adaptée, apprendre / réviser / parler, prof, progression, outils. Une seule action pleine : la carte bleue. Deux colonnes à partir de 1 000 px. Le choix de l'interlocuteur a quitté l'accueil ; il reste dans « Choisir une autre scène » et dans Réglages.

## Dictionnaire

Ajouté : « Ajouter à mes révisions », mots qui s'écrivent avec les mêmes lettres, famille du verbe (binyan), filtres par pluriel et par famille, entraînement sur un verbe, formes de verbe non attestées marquées « à vérifier ».
Conservé : recherche en français, hébreu avec ou sans voyelles, phonétique, formes conjuguées, favoris, exemples tirés du cours. Genre et pluriel ne sont affichés que s'ils ont une source.

## Exercices

Type d'erreur et explication courte visibles sans rien ouvrir ; bouton « Refaire cette question » ; pastille « ↻ Nouvel essai » ; la correction remonte au-dessus du bouton « Continuer » si elle est cachée ; touches 1 à 6 sur ordinateur.

## Prof

Interlocuteur, situation, niveau et état en tête ; barre du micro liée au vrai signal ; correction avec type et phrase ; français masqué en immersion.

## Accessibilité

Visée : WCAG 2.2 AA. Contrôle automatique (axe-core 4.10.2) sur 43 écrans, quatre largeurs (320, 393, 820, 1 440 px), clair et sombre, soit 344 contrôles : aucune anomalie ; un débordement à 320 px dans Réglages, corrigé ; aucun débordement restant, aucune commande de moins de 44 px. Parcours au clavier contrôlé sur l'accueil.

**Non fait :** essai avec VoiceOver, TalkBack ou NVDA ; essai par une personne malvoyante. Un contrôle automatique ne couvre qu'une partie des critères : je ne déclare donc pas l'application conforme.

## Captures

`docs/img/v87/` : écrans réels, données fictives, téléphone clair et sombre, tablette. Dossier `avant/` : mêmes écrans en V86.
