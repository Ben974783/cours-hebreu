# V88 : rapport final

**État : prête sur la branche `v88`, non publiée.** Recette faite dans Chromium seulement.

## Par chantier
| # | Chantier | Fait | Reste |
|---|---|---|---|
| 1 | Linguistique | Sept binyanim ; 24 entrées confirmées ; registres CSV | 932 éléments non vérifiés ; dialogues, ateliers et contenus professionnels non relus |
| 2 | Professeur IA | Recette réelle écrit et voix ; deux défauts de lecture ou d'indisponibilité corrigés | L'IA peut encore mal corriger ; voix hors sujet non corrigée ; micro réel non essayé |
| 3 | Sécurité | Clé conservée ; PDF.js à jour ; étude des jetons temporaires | Clé expirée ou révoquée non testée |
| 4 | Interface | Conseil du moment, rappels, conversation allégée, fiches | Jugement visuel sur appareil réel |
| 5 | Performances | Accueil utilisable 3 à 5 s plus tôt en laboratoire | Gain non mesuré en production |
| 6 | Recette | Voir `V88_TESTS.md` | Safari, Firefox, iPhone, iPad, Android |
| 7 | Livraison | Ces documents et deux CSV | Validation puis publication |

## Registre linguistique (`V88_REGISTRE_LINGUISTIQUE.csv`, 1019 lignes)
- 87 « Correct et vérifié » : 24 entrées existantes et 63 formes passives ajoutées.
- 756 « À confirmer par un spécialiste », 176 « Source indisponible ».
- Aucune validation par un spécialiste ou un natif. Une orthographe reconnue par un correcteur ne vaut pas validation.
- À traiter en premier : נִיצָב, traduit « hauteur du triangle » ; Pealim donne « perpendiculaire ; vertical ». Non modifié.

## Décisions techniques
- Pas de regroupement des scripts : le préchargement suffit sans changer la construction.
- Aucune infrastructure externe.
- Compléments JavaScript pour PDF.js (`lib/pdf.compat.mjs`) : sans eux, le nouveau lecteur n'ouvrait aucun document sur un navigateur privé des fonctions récentes.

## Fichiers modifiés
`conjug.js`, `dico.js`, `pedago.js`, `reponses.js` (passifs) ; `fiches1-3.js` (statuts) ; `prof_ia.js`, `prof_situations.js`, `prof.js` ; `seances.js`, `pages.js`, `style.css` ; `pdfview.js`, `sw.js`, `lib/` ; `outils/liste.js`, `index.html`, `version.js` ; `tests/`, `.github/workflows/tests.yml`.
