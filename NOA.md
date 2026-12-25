# Noa (chantier 6)

## V104 : synchronisation V62
`noa/v62/` (modules et atlas compact du kit), branchée sur `noaParle` et `noaTais`. Ne joue aucun son, n'ouvre pas le micro, n'appelle aucun service. Objectif 95/100 du kit non mesuré.

## V102 : V40 par défaut
Décocher « Moteur V40 » revient aux réglages précédents (V9, V12 ou V7).

## V101 : moteur V40 en essai
`noa/v40/` (modules et liste d'images du kit) + images existantes de `noa/v7/`. 76 tests du kit passés. Essai désactivé par défaut. Pas d'essai sur téléphone réel.

## V98 : moteur V12 en essai
`noa/v12/avatar-v12.js` (kit V12), chargé seulement si « Essai V12 » est coché ; repli sur V9 puis V7. Mêmes images que V7. Désactivé par défaut : la mesure du kit le donne un peu moins fluide que le V9. Non repris : SpeechBridge et VoiceDialogue (Gemini ne fournit aucun minutage de sons ; l'animation par le volume est conservée), studio d'import, tenues importées.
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
La voix des cours ne donne pas le minutage des sons. **En conversation**, la bouche s'ouvre selon le volume de la voix de Gemini : mouvement approximatif, les formes ne correspondent pas aux sons (demandé par Benjamin le 24/12/2026 ; réglage « Bouche animée par la voix »). Ailleurs (exercices, leçons), elle reste au repos. La démonstration (Réglages → Noa) a sa propre piste de poses ; sa prononciation hébraïque n'a **pas été validée**.

## Charge sur l'appareil
Image de 400 px ; 12 images par seconde à côté d'un exercice, 15 en conversation, 24 quand elle parle ; rien hors écran.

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
