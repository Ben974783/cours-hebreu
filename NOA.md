# Noa (chantier 6)
Personnage adulte fictif. Images générées par IA, fournies par Benjamin (kit « Noa Ivoire V7 » préparé avec ChatGPT), qui les publie sous sa responsabilité ; aucune autre licence n'est déclarée.

## Ce que c'est
Une **animation photographique en 2,5D** : un portrait et 30 formes de bouche photographiées, déformés à l'écran. Ce n'est pas un modèle 3D (pas de `NOA.glb`, pas de rig, pas de rotation).

## Parties
| partie | où |
|---|---|
| affichage | `noa.js` : `NOA_RENDUS`, `noaConv`, `noaCote` |
| animation faciale | `noa/v7/avatar-v6.js`, `avatar-v7.js`, `avatar-v9.js` (copies exactes des kits), derrière `NOA_MOTEURS` ; V9 par défaut, réglage « Bouche lissée » pour revenir à V7 |
| voix | `audio.js`, `prof_voix.js` (existants) |
| synchronisation | `noaSynchro` : une piste ne sert qu'avec son propre enregistrement |
| états pédagogiques | `NOA_PEDA` |
| préférences | `noaPref` (réglages, donc dans les sauvegardes) |
| images | `img/noa/`, `noa/v7/`, `NOA_ANIM` (tenue → moteur et dossier) |

Un autre moteur (neuronal, 3D) s'ajoute à `NOA_MOTEURS` avec les mêmes fonctions : `pose`, `intensite`, `jouer`, `taire`, `pause`, `reprendre`, `detruire`. La version neuronale « V8 » n'est pas utilisée.

## Lèvres
La voix des cours (voix de l'appareil, conversation Gemini) ne donne pas le minutage des sons : **la bouche reste au repos**. Seule la démonstration (Réglages → Noa) anime les lèvres, avec la piste du kit. Sa prononciation hébraïque n'a **pas été validée** : à faire valider par une personne qualifiée avant tout usage pédagogique.

## Chargement et hors connexion
Rien n'est téléchargé à l'accueil. Au premier exercice, à la première leçon ou conversation : environ 3 Mo, gardés ensuite dans le cache `noa-v7` (hors connexion). La démonstration ajoute environ 130 Ko. Un changement de moteur ou d'image doit prendre un **nouveau dossier** (`noa/v8/`), car celui-ci n'est jamais retéléchargé.

## Replis
Mouvement réduit, mode économie, « économiseur de données » ou animations désactivées : portrait fixe, rien à télécharger. Sans WebGL : moteur V6 (bouche et clignements seulement). Image manquante : portrait fixe.

## Pas fait
- Animation des trois autres tenues (elles restent en images fixes).
- Synchronisation des lèvres avec la voix des cours.
- Essai sur iPhone, iPad, Android réels ou Safari ; mesure de fluidité sur appareil.
- Le reste du chantier 6 (tableau de bord, navigation, dictionnaire visuel, scènes, grammaire visuelle, exercices).

## Retour en arrière
Réglage immédiat, sans publication : Réglages → Noa → « Animations » ou « Afficher Noa ». Pour retirer la version : voir `ROLLBACK.md`.

## Essais
`node tests/noa.js`, `node tests/noa_vie.js` (Chromium, moteur de conversation simulé). Aucune conversation réelle.
