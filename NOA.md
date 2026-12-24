# Noa (chantier 6, première couche)
Personnage adulte fictif. Images générées par IA, fournies par Benjamin (planche des quatre tenues et boucle d'accueil du kit), qui les publie sous sa responsabilité ; aucune autre licence n'est déclarée.

## Fait
- `noa.js` : affichage seulement ; le professeur Gemini, la progression et le moteur adaptatif ne changent pas.
- Quand Noa est affichée, l'interlocutrice est Noa (nom et voix féminine). Désactivée, le réglage « Je parle avec » s'applique de nouveau.
- États reliés au moteur vocal (`pfState`) : connexion, écoute, parole, réflexion, micro coupé, hors connexion ; en mode écrit : réflexion, erreur, fin.
- Dressing : choix manuel, selon l'activité, ou une tenue par jour. Préférences dans les réglages, donc dans les sauvegardes.
- Tailles : portrait compact (accueil), mi-corps (conversation), plein écran.

## Pas fait
- Aucun modèle 3D, `NOA.glb`, rig, gestes, expressions ou synchronisation des lèvres. La « parole » est un halo et des barres animées.
- États correction, encouragement et félicitations : le moteur ne les signale pas de façon fiable.
- Environnements interchangeables : le décor fait partie des images.
- Le reste du chantier 6 (tableau de bord, navigation, dictionnaire visuel, scènes, grammaire visuelle, exercices).

## Brancher un rendu 3D plus tard
Ajouter une entrée à `NOA_RENDUS` avec `html(forme, tenue, état)` et `etat(élément, état)`, la charger à la demande, et garder le rendu 2D en secours.

## Essai
`node tests/noa.js` (événements du moteur simulés). Aucune conversation réelle ni appareil physique.
