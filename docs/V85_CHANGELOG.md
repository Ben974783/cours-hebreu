# V85 — changements, fichier par fichier

Référence : V84 (commit 0ff8921, étiquette locale `v84-reference`). Branche : `v85`. Rien n'est publié tant que `main` n'est pas mise à jour.

## Ce qui ne change pas
Identifiants des 16 161 entrées, format et clé de la sauvegarde (`hebreu-quotidien-v1`), adresses `#/…`, 170 PDF, 171 leçons, 133 fiches, tests, révision à J+1, 3, 7, 21, ateliers, vidéos en fin de leçon, thème sombre, choix des genres du prof.

## Contenu
| Fichiers | Changement |
|---|---|
| data, debutant, fiches1-3, fiches_pro, inter_data11, plus_data1/7/10, avance_data1-4, ateliers_data1 | 346 entrées et 160 occurrences dans les textes corrigées (`V85_registre_corrections.csv`, `V85_registre_textes.csv`). Une entrée ajoutée : `vocaguil-0-25`, « dix ans, dix années ». |
| phonetique.js (nouveau) | Une convention à l'écran : sh = שׁ, h' = ח, kh = כ, ts = צ, ou. Conversion en mémoire, mot à mot, seulement si l'hébreu lève l'ambiguïté ; les fichiers gardent la transcription d'origine. Recherche tolérante (« chalom », « khaver »). Exception : le niveau Débutant garde « ch », car ses leçons épellent les mots ainsi. |
| dico_plus.js (nouveau) | Genre et catégorie de 524 mots, pluriel de 88, depuis des corpus publics (voir l'en-tête du fichier). |

## Socle
| Fichier | Rôle |
|---|---|
| app.js | Routeur, navigation, événements, démarrage. Le reste a été découpé, sans réécriture, dans les fichiers suivants. |
| base.js | Progression : lecture, contrôle de chaque valeur, écriture. |
| audio.js, revision.js, questions.js, exercices.js, pages.js, reglages.js | Parties de l'ancien app.js. |
| packs.js, niveaux_meta.js (nouveaux) | Niveaux et fiches chargés quand un écran ou ta progression en a besoin. |
| sw.js | Si un fichier critique manque, la mise à jour échoue et l'ancienne version reste. Fichiers de la version : cache d'abord. |
| version.js, outils/ | Numéro de version (affiché dans Réglages), listes de fichiers fabriquées et contrôlées. |
| index.html | Politique de sécurité sans script en ligne. |

## Corrections de bugs
- Message de pause : « reprends-le depuis Aujourd'hui » → l'accueil et le bouton « Continuer ».
- Restauration : la séance en pause n'est plus effacée. S'il y en a deux, l'application demande laquelle garder.
- Import : fichiers de plus de 8 Mo, clés dangereuses, balises et types faux écartés.
- QCM : une phrase est proposée avec d'autres phrases, plus avec des mots isolés, quand la source en contient assez.
- Conjugaison et prof : le dessin montre un homme ou une femme selon l'interlocuteur annoncé.

## Écrans
- Accueil : reprise en premier, puis Apprendre, Réviser, Parler, la séance adaptée et le prof. Deux colonnes à partir de 1000 px.
- Hébreu plus grand dans les leçons, les mots, les questions ; cibles d'au moins 44 px.
- Huit scènes redessinées (scenes.js).
- Dictionnaire : mots des niveaux Intermédiaire à Avancé ajoutés, fiche par mot, exemples du cours, favoris, filtres.

## Pédagogie (pedago.js)
Séances de 5, 10, 15 min ; huit types d'erreur avec règle ; révision ciblée ; quatre compétences ; aide progressive (phonétique puis voyelles retirées pendant la question, rendues après).

## Prof
| Fichier | Rôle |
|---|---|
| prof_scenes.js, prof_ia.js, prof_voix.js, prof.js | Ancien prof.js découpé. Étapes par scène, erreurs fréquentes reprises d'abord, contradiction signalée, bouton « Interrompre », 5 essais de reconnexion, attente du réseau, débit et patience réglables, bilan chiffré, phrases à refaire. |
| prof_ecrit.js (nouveau) | Conversation écrite, sans micro. |

Une correction porte « Forme présente dans ton cours » quand le mot vocalisé existe à l'identique dans l'application, sinon « non validée ». Cela confirme la forme, jamais le jugement de l'IA.
