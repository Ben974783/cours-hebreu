# Architecture
Scripts classiques partageant des noms globaux : pas de framework, pas d’étape de construction, pas de dépendance à l’exécution autre que PDF.js (`lib/`).

| Domaine | Fichiers |
|---|---|
| Configuration, version | `version.js`, `packs.js` |
| Socle et stockage | `base.js` (lecture, contrôle, écriture de la progression) |
| Sauvegardes, restauration, diagnostic | `centre.js`, `reglages.js` |
| Données linguistiques | `data.js`, `fiches*.js`, `inter_data*.js`, `plus_data*.js`, `avance_data*.js`, `ateliers_data*.js`, `pro_data.js`, `dico_conj.js`, `dico_plus.js`, `verbes_gen.js` |
| Répétition espacée | `revision.js` |
| Questions et réponses | `questions.js`, `reponses.js`, `exercices.js`, `conjug.js` |
| Moteur pédagogique | `pedago.js`, `seances.js`, `adaptatif.js` |
| Professeur IA (écrit) | `prof_ia.js`, `prof_ecrit.js`, `prof_fiab.js` |
| Coach vocal | `prof_voix.js`, `prof-micro.js`, `prononcer.js`, `audio.js` |
| Interface | `app.js` (routeur), `ui.js`, `pages.js`, `niveaux.js`, `inter.js`, `debutant.js`, `themes.js`, `dico.js`, `*.css` |
| Hors ligne | `sw.js`, `offline.js`, `pdfview.js` |

**Chargement** : au démarrage, les scripts listés dans `index.html` ; les contenus lourds à la demande (`packs.js`). `node outils/liste.js` réécrit les listes de `index.html` et `sw.js` à partir de `version.js`.

## Dette connue (non traitée, volontairement)
Aucune réécriture : le code fonctionne et les tests couvrent les parcours principaux.
- Noms globaux : tout peut appeler tout. Un découpage en modules ES toucherait tous les fichiers pour un bénéfice faible aujourd’hui.
- Lignes très longues dans plusieurs fichiers : relecture des différences difficile.
- Interface et logique mêlées dans `exercices.js`, `pages.js`, `seances.js`, `prof.js`.
- Deux feuilles de style superposées (`style.css`, `design.css`).
- Ni `package.json` ni verrou de versions pour les outils de test (versions fixées dans le flux CI).

Règle pour la suite : séparer un fichier seulement quand on doit déjà le modifier, avec les tests au vert avant et après.
