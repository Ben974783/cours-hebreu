# Hébreu au quotidien — audit et livraison v77 (branche `audit-v77`)

Date : 20 décembre 2026. Base auditée : `main` au commit `5ed4636` (cache `hebreu-v76`), identique à la production.
La production (`main`, GitHub Pages) **n'est pas modifiée**. Tout est sur la branche `audit-v77`.

## 1. Audit de l'existant (fichier par fichier)

| Fichier(s) | Rôle | Constat |
|---|---|---|
| `index.html` | page unique, 70 scripts chargés dans l'ordre | pas de politique de sécurité (CSP) → ajoutée |
| `app.js` (111 Ko) | moteur : routes, quiz, révision espacée (boîtes de Leitner J+1/3/7/21), sauvegarde | distracteurs pouvant être d'autres bonnes réponses ; tiret hébreu (maqaf) mal traité en saisie ; orthographe pleine refusée ; erreurs non expliquées ; restauration de sauvegarde non annulable |
| `data.js`, `debutant.js`, `inter_data*.js`, `plus_data*.js`, `avance_data*.js` | 171 leçons (10 Débutant, 41 Faux débutant, 50 Intermédiaire, 50 Intermédiaire plus, 20 Avancé) | quelques vocalisations fautives (voir registre) |
| `fiches1-3.js`, `fiches_pro.js` | 12 740 mots de lexique, dont 672 marqués « hébreu à vérifier » (`q:2`) dès la conversion des PDF | la majorité des erreurs de vocalisation trouvées sont ici |
| `dico.js`, `dico_conj.js`, `verbes_gen.js` | dictionnaire et conjugaisons | 1 erreur de dagesh (`לְהִיּמָצֵא`) |
| `ateliers*.js`, `niveaux.js`, `inter.js`, `themes.js`, `videos.js`, `offline.js`, `pdfview.js` | ateliers, niveaux, thèmes, vidéos, hors-ligne, lecteur PDF | pas d'anomalie bloquante |
| `sw.js` | cache hors-ligne : réseau d'abord, cache ensuite ; PDF dans un cache séparé jamais vidé | correct ; liste de fichiers vérifiée automatiquement par un test |
| `lib/pdf*.js` | pdf.js local (pas de CDN) | aucune dépendance externe à l'exécution |
| `pdf/` | 170 PDF (158 Mo) | tous présents, aucun modifié |

Corpus : **16 161 entrées** (12 740 mots, 2 997 phrases, 424 formes verbales). Même total que l'audit ChatGPT V79 que tu cites ; son registre n'a pas pu être lu (lien inaccessible depuis mon espace de travail), il n'est donc **pas intégré**.

Sauvegardes : clé `hebreu-quotidien-v1` inchangée ; format inchangé (un seul champ facultatif ajouté par mot : `k`, nombre d'erreurs) ; les sauvegardes de la version actuelle se relisent sans perte (testé).

Sécurité : aucune requête vers un autre site, aucun script externe, contenu affiché échappé ; import de sauvegarde validé champ par champ. Ajout d'une CSP stricte (tout en local).

Compatibilité : nécessite Safari / iOS 15.4+ et Chrome / Android 105+ (sélecteur CSS `:has()`, déjà utilisé avant cette version). Aucune nouvelle API exigeante ajoutée.

Accessibilité : contrôle axe-core (WCAG 2 A/AA) sur 9 écrans, thèmes clair et sombre, largeur iPhone : **0 violation** (avant comme après).

Performance : ~2,5 Mo de JavaScript chargés au démarrage (dont 840 Ko de lexique dans `fiches1-3.js`), mis en cache après la première visite. Pas modifié dans cette livraison : un chargement différé des fiches est possible mais touche au démarrage de toute l'appli ; je le laisse en recommandation.

## 2. Corrections linguistiques

Méthode :
1. contrôles automatiques sur les 16 161 entrées : lettre finale au milieu d'un mot, lettre non finale en fin de mot, dagesh dans une gutturale, deux voyelles sur une lettre, points mal placés, latin dans l'hébreu, champs vides ;
2. recherche des **incohérences** : même mot et même sens écrits avec deux vocalisations différentes (119 cas) ;
3. chaque forme retenue a été **vérifiée sur Pealim** (lien de la recherche dans le registre). Quand Pealim ne connaît pas le mot, la correction n'a pas été faite, sauf une, fondée sur une règle de grammaire normative (deux chva en début de mot).

Résultat :
- **79 entrées** du corpus corrigées (`docs/registre_corrections_linguistiques.csv`, avant / après / source, par identifiant) ;
- **100 occurrences** corrigées dans les fichiers, y compris dans les textes de leçons, dialogues, phrases à trous et options de QCM (`docs/registre_corrections_textes.csv`) ;
- les transcriptions françaises liées ont été réalignées quand elles reflétaient l'erreur (ex. `nahague` → `néhague`, `arevut` → `arvout`).

Exemples : `הַנָּחָה` (= hypothèse) → `הֲנָחָה` (réduction) ; `פִּרְעוֹן`-type erreurs écartées ; `רָאשׁוֹן` → `רִאשׁוֹן` ; `תַּעֲשִׁיָּה` → `תַּעֲשִׂיָּה` ; `מוֹסָךְ` → `מוּסָךְ` ; `לְהֶפֶךְ` → `לְהֵפֶךְ` ; `חֲדַר אוֹכֵל` → `חֲדַר אוֹכֶל` ; `רַעְיוֹן` → `רַעֲיוֹן` ; `מְאֻחָּר` → `מְאֻחָר`.

Cas où j'avais un doute et où la vérification m'a **contredit** (donc rien changé ou changé dans l'autre sens) : `נָמֵל` / `נָמָל` (Pealim donne les deux), `נַהָג` (pluriel `נַהָגִים` attesté), `רַעֲיוֹן` (c'est `רַעְיוֹן` qui était fautif), `אֲתַר` (correct à l'état construit : `אֲתַר נְסִיעוֹת`).

### Non vérifié (à ne pas considérer comme validé)
Liste complète dans `docs/elements_non_verifies.csv` (783 lignes) :
- **672** mots des fiches déjà marqués « hébreu à vérifier » à l'origine — non revus un par un ;
- **75** paires de vocalisations différentes pour un même sens, non tranchées (Pealim sans résultat, ou les deux formes plausibles : `פֶּטֶל`, `מִדְרָחוֹב`, `פֵּרָעוֹן`, `תֶּרֶד`, `אֲבִיזָר`, `זַעֲזוּעַ`, sigles…) ;
- **8** dagesh dans un ר (`יִרּוּט`, `לְיַרֵּט`, `הִתְכַּרַּנּוּ`) ;
- **28** mots étrangers ou sigles terminés par une lettre non finale (`סִירוֹפּ`, `מַעַ"מ`…) : règle de l'Académie à confirmer.
- Je n'ai **pas** relu manuellement la grammaire, la syntaxe, les registres de langue ni les traductions françaises des 16 161 entrées : seuls les contrôles décrits ci-dessus ont été faits. Le vocabulaire B2B / informatique existant (`fiches_pro.js`) n'a été vérifié que sur les points signalés (`מֻפִּיץ` → `מֵפִיץ`). Je n'ai pas ajouté de nouveau contenu linguistique, pour ne rien inventer sans preuve.

## 3. Exercices

| Problème | Avant (1 tirage par entrée, 16 161 questions) | Après |
|---|---|---|
| distracteur au même sens que la bonne réponse (2 bonnes réponses) | 61 | 0 |
| distracteur homographe (même orthographe, même son à l'écoute) | 12 | 0 |
| deux options identiques | 4 | 0 |
| phrases à trous avec deux options identiques (950 phrases) | 30 | 0 |
| associations ambiguës (400 tirages) | 0 | 0 |

- **Saisie hébraïque** : le tiret hébreu `־` compte maintenant comme une espace (« בית ספר » était refusé pour « בֵּית־סֵפֶר ») ; l'**orthographe pleine** est acceptée selon des règles précises (ו pour o/ou, י pour i, doublement de ו/י consonnes), avec un message « Accepté » ; un mot réellement différent reste refusé (« שר » n'est jamais accepté pour « שִׁיר »). Nikud, lettres finales, ponctuation et marques de direction étaient déjà ignorés.
- **Accents français** : les seules saisies sont en hébreu ; les comparaisons de sens en français ignorent déjà accents et majuscules.
- **Formes verbales** : grille fixe livrée en v73, inchangée.

## 4. Pédagogie

- **Explication des erreurs** : après une mauvaise réponse en QCM, « Tu as choisi X : en hébreu, c'est Y » (ou « … qui veut dire Y ») ; alerte « genre ou nombre » quand seule la terminaison diffère.
- **Révisions ciblées** : « Refaire ces mots maintenant » à la fin de chaque séance ; « Mes mots difficiles » (mots ratés au moins deux fois et pas encore consolidés) sur l'écran Aujourd'hui.
- **Progression adaptative** : la révision du jour passe d'abord les mots les plus souvent ratés, puis les plus en retard. La répétition espacée (J+1/3/7/21) est inchangée.
- Compréhension orale et dialogues : déjà présents (atelier oral, dialogues de leçon) ; pas de nouveau contenu ajouté (voir « non vérifié »).

## 5. Sauvegardes, hors-ligne, sécurité

- Restaurer une sauvegarde garde une copie de l'état précédent ; bouton « Annuler la dernière restauration » dans Réglages.
- Cache hors-ligne `hebreu-v77` ; un test vérifie que chaque script de la page est bien mis en cache et que chaque fichier du cache existe.
- CSP : `default-src 'self'` (scripts, styles, polices, images, PDF uniquement depuis l'appli). Lecteur PDF testé : rendu OK, aucune violation.

## 6. Changelog fichier par fichier

| Fichier | Changement |
|---|---|
| `app.js` | distracteurs sans autre bonne réponse (`glossParts`, `sameSense`, `distract`), associations et phrases à trous dédoublonnées, saisie : maqaf + orthographe pleine (`pleneRe`, `plene`), explication des erreurs, compteur d'erreurs `k`, « mots difficiles », « refaire mes erreurs », révision triée par difficulté, copie de sécurité + annulation de restauration |
| `index.html` | balise CSP |
| `sw.js` | cache `hebreu-v77` |
| `data.js`, `debutant.js`, `dico_conj.js`, `fiches1.js`, `fiches2.js`, `fiches3.js`, `fiches_pro.js`, `inter_data3/5/8.js`, `plus_data1/5/7/9.js`, `avance_data2/3.js` | corrections de vocalisation et de transcription (registres CSV) |
| `tests/` (nouveau) | `donnees.js`, `unit_reponses.js`, `fonctions.js`, `qa_exercices.js`, `parcours_pages.js`, `run_all.sh`, `ref_ids.txt` |
| `docs/` (nouveau) | ce rapport, registres, éléments non vérifiés, résultats des tests |

Aucun identifiant de contenu modifié, aucune entrée supprimée (16 161 avant et après), aucun PDF touché.

## 7. Tests
Voir `docs/resultats_tests.txt`. Exécutés dans Chromium (Playwright) en simulation iPhone (393×852 et 393×659), iPad (820×1180 et 1180×820) et ordinateur ; **pas testés sur un vrai iPhone, iPad, Safari ni Android**.

## 8. Mise en production et retour arrière
Mise en production (après ton accord) : fusionner `audit-v77` dans `main` (`git checkout main && git merge --ff-only audit-v77 && git push`). GitHub Pages republie en ~1 min ; l'appli se met à jour à la réouverture (cache `hebreu-v77`).

Retour arrière : `git revert --no-edit <commit-de-fusion>` puis `git push` (ou `git reset --hard 5ed4636 && git push --force-with-lease`, plus brutal). Remettre `hebreu-v78` dans `sw.js` si l'on revient en arrière après une mise en production, pour forcer le rafraîchissement du cache. Les progressions ne sont pas affectées : la clé et le format de sauvegarde sont inchangés, le champ `k` est simplement ignoré par l'ancienne version.

## 9. Préproduction
Une copie privée de la branche `audit-v77` est ouverte dans Claude (artifact « Hébreu au quotidien », libellé « Préprod v77 »). Elle a sa propre adresse, donc **sa propre progression, séparée de celle de la production**. Limites : les 170 PDF n'y sont pas inclus (inchangés), le mode hors-ligne n'y fonctionne pas, et la lecture vocale dépend du navigateur. Chargement vérifié dans le lecteur d'artifacts (écran d'accueil affiché, aucune erreur de l'application).
