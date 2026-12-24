# V88 — changements depuis la V87 (`5f2a9be`)

Aucune leçon, fiche ou entrée de dictionnaire supprimée. Format de la progression inchangé.

## Hébreu
- Conjugueur : **sept binyanim**. Pou'al et houf'al ajoutés avec explications, trois verbes (בוטל, צולם, הוזמן), tableaux et exercices. Formes relevées dans les tableaux de Pealim.
- 24 entrées « à vérifier » confirmées sur Pealim ; elles reviennent dans les exercices.

## Professeur IA
- Réponse de Gemini au format inattendu (objet au lieu de liste) : lue au lieu d'afficher « Réponse illisible ».
- Écrit : si un modèle est saturé ou indisponible, jusqu'à trois modèles sont essayés.
- Consignes de correction renforcées (genre, nombre, verbe, préposition ; vérifier avant de corriger).

## Interface
- Accueil : « Conseillé maintenant » ; rappel discret si aucune sauvegarde ou si le prof n'est pas configuré.
- Conversation : mode d'emploi replié, « Écrire plutôt que parler » remonté.
- Fiches de vocabulaire plus lisibles.
- Accueil : la tuile « Apprendre » affiche le niveau puis le compte sur deux lignes (le texte était à la limite de la largeur).

## Technique
- Démarrage : scripts préchargés en parallèle.
- PDF.js mis à jour (6.5.438), avec compléments pour les navigateurs pas à jour.
- Tests : `tests/v88.js`, repère d'index du dictionnaire, tolérance visuelle de 12 px partout, contrôle CI étendu au format de clé « AQ. ».
