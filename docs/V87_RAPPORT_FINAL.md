# V87 : rapport final

Branche `v87`, 23 décembre 2026. **Non publiée.** `main` n'a pas bougé (V86, `90f1221`).

## Résultat par chantier

| Chantier | État | Détail |
|---|---|---|
| 1. Langue | traité ; 941 entrées restent à confirmer par un humain | `V87_registre_linguistique.csv`, `V87_elements_non_verifies.csv`, `V87_statuts_corpus.csv` |
| 2. Apprentissage adaptatif | traité | `V87_PEDAGOGIE.md`, `V87_MOTEUR_ADAPTATIF.md`, `V87_COMPETENCES.md`, `V87_TESTS_PEDAGOGIQUES.md` |
| 3. Prof IA | traité ; **vrai Gemini non testé** | `V87_PROF_IA.md` et les quatre documents liés |
| 4. Sécurité, sauvegardes, hors connexion | traité ; clé dans l'adresse de connexion vocale : limite de Google sans serveur | `V87_SECURITE.md` et les cinq documents liés |
| 5. Interface | traité ; lecteurs d'écran non essayés | `V87_UX_UI.md`, `docs/img/v87/` |
| 6. Performances | objectifs atteints en simulation | `V87_PERFORMANCES.md` |
| 7. Recette | suites réussies ; aucun appareil réel | `V87_RECETTE.md` |

## Langue : chiffres exacts

| | |
|---|---|
| Entrées du corpus | 16 162, aucune perdue |
| Entrées modifiées depuis la V86 | 277 |
| Statut « Correct et vérifié » | 14 982 |
| Statut « Corrigé et vérifié » | 239 |
| Statut « À confirmer par un spécialiste » | 769 |
| Statut « Source indisponible » | 172 |
| Signalements hérités de la V85 | 796, tous dotés d'un statut |

**Ce que « vérifié » veut dire ici :** la forme a été retrouvée dans un corpus vocalisé ou dans UniMorph, ou relue par une IA avec son contexte. **Aucun hébraïsant n'a relu le corpus.** Les ateliers et dialogues longs n'ont eu qu'un contrôle automatique. L'écart entre 277 entrées modifiées et 239 « corrigées » vient des entrées modifiées qui restent à confirmer.

## Fichiers modifiés

| Fichier | Motif | Tests | Risque |
|---|---|---|---|
| `data.js`, `fiches1-3.js`, `fiches_pro.js`, `inter_data4,5,6,9.js`, `plus_data10.js`, `avance_data1,2,4.js`, `themes.js`, `dico_plus.js`, `dico_conj.js` | corrections linguistiques, statuts | `linguistique`, `donnees` | faible |
| `base.js` | écriture contrôlée, copie de secours, données illisibles, deux onglets | `resilience`, `v85`, `fonctions` | moyen : cœur de la progression |
| `revision.js` | intervalles longs, ordre de révision | `pedagogie` | faible |
| `questions.js` | index par leçon | `qa_exercices` | faible |
| `exercices.js`, `reponses.js` (nouveau) | correction, « Refaire », réponses acceptées | `pedagogie`, `unit_reponses` | moyen : une tolérance pourrait accepter une réponse fausse |
| `pedago.js`, `seances.js` (nouveau) | observations, séances, compétences, bilan | `pedagogie`, `v85` | faible |
| `conjug.js`, `pro_data.js` (nouveaux) | conjugaison en contexte, dialogues | `pedagogie` | faible ; dialogues non relus par un humain |
| `prof.js`, `prof_ia.js`, `prof_voix.js`, `prof_ecrit.js`, `prof_scenes.js`, `prof_libre.js`, `prof_situations.js`, `prononcer.js` (trois nouveaux) | prof | `prof`, `v86`, `v87`, `prof_v87` | **moyen : vrai Gemini non testé** |
| `centre.js` (nouveau), `reglages.js`, `offline.js`, `pdf_tailles.js` (nouveau) | données, téléchargements, diagnostic | `resilience` | faible |
| `sw.js`, `app.js`, `packs.js`, `index.html`, `version.js` | mises à jour, chargement, premier affichage | `hors_ligne`, `resilience` | moyen : premier lancement après publication |
| `dico.js`, `pages.js`, `ui.js`, `niveaux.js`, `design.css` | interface | `interface`, `interface_v87`, `accessibilite` | faible |
| `audio.js`, `pdfview.js` | voix, PDF | `prof_v87`, `resilience` | faible |
| `outils/`, `tests/`, `.github/workflows/tests.yml` | fabrication et contrôles | | nul pour l'utilisateur |

## Conditions de livraison de la mission

| Condition | Remplie |
|---|---|
| Fonctionnalités préservées | oui ; trois commandes déplacées (interlocuteur, aide à la lecture, clé) |
| Tous les chantiers traités | oui |
| Signalements linguistiques dotés d'un statut | oui |
| Aucune anomalie critique connue sans mesure | oui |
| Aucun test critique en échec | oui |
| Sauvegardes historiques compatibles | oui, V84, V85, V86 |
| Aucun secret dans le dépôt | oui |
| Limites documentées | oui |
| Validation humaine et appareils réels | **non** : la V87 n'est donc pas « intégralement validée » |

## Recommandation

**Publier après un essai court sur ton iPhone, pas avant.** Les suites passent et le retour en arrière est vérifié. Mais trois points ne peuvent être jugés que par toi : la voix avec le vrai Gemini, l'enregistrement dans iCloud Drive, et la mise à jour de l'application installée. La liste est dans `V87_RECETTE.md`.

Retour en arrière : `V87_ROLLBACK.md`.
