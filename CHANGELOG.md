# Versions
En ligne : **1.22** (numéro interne 122) depuis le 28 décembre 2026.

## 1.22 — 28 décembre 2026

- Réponses écrites : une réponse qui se prononce comme la réponse attendue est comptée juste, la faute d’orthographe restant affichée. Un autre mot du cours qui se prononce différemment reste faux.
- Avec le nom d’une langue, l’adverbe peut se placer avant ou après (« מדבר טוב עברית »).
- Une orthographe pleine correcte (« חודש ») n’est plus surlignée comme une faute dans la correction.
- Nouveau test : `tests/son.js`.

## 1.21 — 28 décembre 2026

- Mentions « En attente de validation » retirées de l’écran, à la demande de Benjamin. Les contenus ne changent pas. Ce retrait ne vaut pas relecture : l’hébreu concerné n’a toujours pas été relu par une personne compétente (voir docs/). Les mentions sur les corrections faites par l’IA restent.

## 1.20 — 28 décembre 2026

- Leçon 22 Intermédiaire : « לִשְׁלוֹשׁ » corrigé en « לְשָׁלוֹשׁ » (phrase, explication, exercice à trou). L’écran reste « En attente de validation » ; les inventaires CSV de docs/ décrivent l’ancienne forme.

## 1.19 — 28 décembre 2026

- Atelier « Apprendre à dire l’heure » : horloge à aiguilles, huit étapes, huit modes d’exercice, séances, test final (70 %) et badge. Accès depuis Ateliers, Mes premiers mots avec Noa (Nombres, dates et heures) et la leçon 22 Intermédiaire. Contenu en attente de validation (`docs/atelier_heure.md`).
- Sauvegardes sans empreinte : migration confirmée au lieu d’une restauration ordinaire ; copie de l’ancien fichier gardée.
- Synchronisation : copie de sécurité et écriture relues ; en cas d’échec, état précédent gardé et aucune réussite annoncée.
- Accueil plus compact sur ordinateur : les cinq niveaux visibles à 1363×936.
- Référence de poids total relevée (3231 → 3429 ko) à cause du nouvel atelier.
- Fichiers : `heure_data.js`, `heure.js`, `heure.css`, `tests/heure.js` (nouveaux) ; `sync.js`, `reglages.js`, `centre.js`, `packs.js`, `app.js`, `inter.js`, `mots.js`, `niveaux.js`, `design.css`, `outils/liste.js`, `index.html`, `sw.js`, `version.js`, `tests/`.

## 1.18 — 27 décembre 2026
- Sauvegardes par fichier : un fichier actuel dont l'empreinte est absente ou fausse est refusé ; un ancien fichier sans empreinte demande une confirmation ; alerte si le fichier vient d'un autre compte Google.
- Drive : première synchronisation après mise à jour qui relit les deux fichiers ; « Réunir avec la précédente » si l'actuelle manque ou est abîmée ; anomalies signalées.
- Synchronisation automatique désactivée : les envois programmés sont annulés.
- Accueil : « Mes leçons restantes » juste sous le titre des parcours.

## 1.17 — 27 décembre 2026
- Accueil : logo et titre descendus sous la barre d'état ; « Synchronisé » à droite, sur la même ligne.
- « 1 maîtrisé » au singulier sur la carte Noa.

## 1.16 — 27 décembre 2026
- Google Drive : empreinte SHA-256 obligatoire avant toute restauration ou fusion ; structure, version et compte vérifiés ; fichier refusé : rien n'est écrasé sans décision et une copie est gardée sur l'appareil.
- Sauvegarde sans empreinte : signalée avec ses chiffres, utilisée seulement sur demande. Un doublon non vérifié n'est plus mis à la corbeille.
- Accueil resserré, niveaux et trophées placés avant le rappel des leçons restantes ; carte Noa avec un portrait plus grand et « Ouvrir le parcours ».
- Pages de niveau : le nom du niveau n'est plus affiché deux fois.
- Modules : « En cours » seulement après une activité réelle ; « Non commencé » en gris, « Validé » avec une coche ; module choisi en bleu.
- Accessibilité : les modules restent des boutons pour les lecteurs d'écran ; focus visible.

## 1.15 — 27 décembre 2026
- Exercices « Mes premiers mots » sur iPhone : Noa et la photo plus petites, mots proposés sur deux colonnes, « Continuer » toujours visible.
- Son coupé : plus de message répété à chaque question ; une petite icône en haut permet de le remettre. Sans voix hébraïque, l'avertissement n'apparaît qu'une fois.
- iPad et Mac en paysage : la question à gauche, les réponses et la correction à droite ; resserrements aussi en portrait et dans les exercices des leçons.

## 1.14 — 27 décembre 2026
- Nouvelle présentation sur toutes les pages : palette bleu nuit, bleu royal, turquoise et doré, logo de l’application, cartes et titres harmonisés, thème sombre assorti.
- Menu à cinq entrées sur tous les appareils (Réglages compris sur téléphone). Pendant un exercice il reste accessible ; le toucher demande confirmation et met la séance en pause.
- Accueil : reprise et « Mes premiers mots avec Noa » côte à côte, leçons restantes, cinq parcours, révision du jour. Apprendre : les cinq parcours avec « Voir le programme ».
- Programme d’un niveau : « Reprendre ma dernière leçon » et « Reprendre ma première leçon manquante », filtres avec leurs nombres. Fil d’Ariane sur ordinateur.
- Réviser : série, révisions du jour, mots difficiles, erreurs. Thèmes de Noa avec barre de découverte. Réglages avec repères visuels.
- Aucune donnée, clé de stockage, règle de validation, sauvegarde ni synchronisation modifiée.

## 1.13 — 27 décembre 2026

- **Mes premiers mots avec Noa** : carte sur l'accueil et dans Apprendre, onglet « Avec Noa » dans Mots.
- **Cinq niveaux** : statut de chaque leçon et test, filtres, nombre restant, « Reprendre ma dernière leçon », « Voir toutes les leçons du niveau » dans chaque leçon, retour à la même place.
- La prochaine étape proposée est la première leçon non validée dans l'ordre.
- **Ateliers** : les verbes (et les scènes des séances mélangées) récemment travaillés passent après les autres.
- Critères de validation et progression inchangés.

## 1.12 — 26 décembre 2026

- **Synchronisation Google Drive** (facultative, gratuite, sans serveur) : un profil par compte Google, deux sauvegardes au plus dans le Drive de chacun, fusion entre appareils, reprise après coupure, restauration avec aperçu. Identifiant client renseigné (`gconfig.js`) ; application Google en mode Test (comptes inscrits, accord à renouveler tous les 7 jours).
- **Pastille d'état** sur l'accueil ; écran Réglages › Synchronisation Google Drive.
- **Mise à jour** : un bouton « Nouvelle version prête » apparaît ; rien ne se recharge tout seul.
- **Niveaux** : le pourcentage acquis est écrit en toutes lettres.
- **Phonétique** : « anakhnou » devient « anah’nou » partout, comme le référentiel (même prononciation).
- Guides : `docs/google-cloud.md`, `docs/guide-famille.md`, `docs/synchronisation.md`.

## 1.11 — 26 décembre 2026

- **Professeur à l’oral** : le bouton « Bilan » est aussi en bas, avec les commandes du micro. Il n’était qu’en haut de l’écran, hors de vue dès que la conversation s’allongeait.

## 1.10 — 26 décembre 2026

- **Niveaux validés** : « Mes niveaux » sur l'accueil (validé, en cours, non commencé, barre, date), même marquage dans Apprendre et sur l'écran du niveau.
- **Critère** : toutes les leçons validées et tous les tests de module réussis (critères inchangés). Une leçon seulement consultée ne compte pas.
- **Trophées** : félicitations à la première validation, accès au niveau suivant, trophée conservé (sauvegarde, restauration, hors ligne).
- **Progression existante** : un niveau déjà terminé est marqué validé, sans date inventée.
- **Poids de l'accueil** : +6 Ko ; référence de `tests/ref_perf.json` portée de 887 à 942 Ko.

## 1.09 — 26 décembre 2026

- **Navigation** : toucher l'onglet de la rubrique en cours ramène à son accueil (« Apprendre » depuis une leçon, « Accueil » depuis les scènes).
- **Phonétique** : un seul référentiel d'écriture (`docs/phonetique.md`), cartes de mots comprises. Aucune prononciation changée.
- **Vocabulaire** : 613 entrées (600 + nombres 6 et 11 à 19, « lundi », « tu » et « vous » au féminin, repris des leçons).
- **Recherche** : les entrées identiques sont montrées une fois, avec toutes leurs sources ; aucune donnée fusionnée.
- **Images** : calendriers « hier » et « avant-hier » corrigés ; légende ajoutée sous « plage » et « supermarché » ; cartes composées pour les nombres ajoutés et « lundi ».
- **Révision** : « à revoir » commence par les mots les plus en retard, « renforcer » par les moins avancés.
- **Libellé** : « Ouvrir le PDF dans le navigateur ».
- **Validation linguistique** : état mot par mot dans `docs/validation-mots-1.09.csv` ; la majorité reste à relire par un locuteur natif.

## 1.08 — 26 décembre 2026

- **Photos** : « Mes premiers mots » affiche une photo réaliste pour chacun de ses 600 mots (598 issues de l'archive, plus « robe » et « courses » fournies ensuite : la photo « robe » de l'archive montrait un peignoir). Trois photos de vêtements étaient décalées d'un mot dans l'archive (pantalon, chaussure, taille) : elles ont été remises en face du bon mot.
- **Images ambiguës** : sous 295 d'entre elles (parenté, verbes, salutations, notions abstraites, doublons visuels), la traduction reste écrite.
- **Hors ligne** : les photos d'un thème sont mises en réserve quand on l'ouvre ; les mises à jour ne les retéléchargent pas. Photo introuvable : dessin ou nom du mot à la place.
- **Blocage corrigé** : changer de rubrique pendant un chargement ne laisse plus « Chargement du contenu… » à l'écran. Fichier manquant : une relance automatique, puis un bouton « Réessayer ».
- **Accessibilité** : « Aller au contenu » ne ramène plus à l'accueil.
- **Non fait** : harmonisation des transcriptions (liste des formes à arbitrer : `docs/phonetique-a-harmoniser.csv`), traitement des doublons (`docs/doublons-mots.csv`), relecture linguistique des 520 mots étendus.

## 1.07 : « Mes premiers mots », génération 2, premier lot

- Audio : « Je ne peux pas écouter » propose de remplacer la question, de continuer sans audio ou d'annuler ; exercice écrit ou visuel sur le même mot, séance non raccourcie ; réactivation possible ; alternative automatique sans voix hébraïque ou après un échec de lecture.
- Séances : nombre calculé selon le volume (4 à 6 mots nouveaux), mots anciens révisés, mission finale, durées 5, 10, 15 et 20 minutes, reprise après fermeture, mots à retravailler dans le bilan.
- Test : sans audio, « validation partielle » ; une compétence non évaluée n'est plus considérée comme acquise.
- 600 entrées distinctes en 16 thèmes : les 80 vérifiées, plus 520 reprises telles quelles du vocabulaire de l'application (non revérifiées, sans dessin, exclues du test noté et des phrases). Liste : docs/corpus-mots-extension.md. Thèmes restés sous la cible : salutations, vêtements, météo, achats, émotions.
- Non fait : nouvelles variantes de jeux, scènes réalistes, grammaire progressive, photos, nouvelles récompenses et statistiques.

## 1.06 : ergonomie (première partie de la refonte)

- Conversation : portrait de Noa compact et entier, champ de la clé visible sans long défilement ; sur grand écran, Noa à gauche et les échanges à droite.
- Accueil : carte « Apprendre avec Noa » qui réunit les deux entrées pour grand débutant ; séance de 30 minutes en plus de 5, 10 et 15.
- Réglages : raccourcis vers les rubriques ; réglages techniques de Noa repliés dans « Réglages avancés », sans numéros de moteur ; icône en roue dentée.
- Leçon : le nom de la partie n'est plus tronqué dans « Dans cette leçon ».
- Aucun texte hébreu, contenu ni fonction supprimé.

## 1.05 (en ligne) : « Mes premiers mots avec Noa »
- Nouveau parcours depuis le niveau Débutant, sans connaître l'alphabet : huit univers, 80 mots, images, sons, premières phrases.
- Dix jeux, cinq compétences évaluées séparément, test de maîtrise (80 %) à confirmer un autre jour, progression dans les sauvegardes.
- Chargé à la demande ; fonctionne sans clé ni Gemini, et hors connexion.
- Images : dessins originaux provisoires (photos à fournir, docs/mots-photos.md). Mots vérifiés sur Pealim (docs/corpus-mots.md) ; phrases non relues par un locuteur natif.
- Numéro de version affiché avec un point après les centaines : 1.05.
- Publié à la demande de Benjamin, avant tout essai sur iPhone ou iPad réel.

## V104 : synchronisation V62
- En conversation, la bouche est pilotée image par image par le son de la voix déjà programmée (cible 25 images par seconde), au lieu du volume toutes les 80 ms. Toujours une estimation d'après le son, pas une reconnaissance des sons.
- Activée par défaut à la demande de Benjamin, avant la recette sur iPhone prévue par le kit (qui conseillait un essai à cocher). Retour : décocher « Synchronisation V62 » (V40) ; repli automatique sur V40 puis V9.
- Non repris : studio, scripts de laboratoire, minutages phonétiques (Gemini n'en fournit pas), tests unitaires du kit (139 passés à part, pas ajoutés à l'intégration continue).

## V103 (en ligne) : trois défauts d'affichage relevés par l'audit
- Barre de progression d'une conversation : sur une seule ligne (elle en prenait trois depuis les 20 questions de la V100).
- Réglage « Voix de Noa » : le texte ne commence plus par « Désactivée » quand la voix est active.
- Ateliers : plus de grand vide dans les cartes. Test ajouté : tests/visuel_v103.js.

## V102 (en ligne) : V40 par défaut
- Repère de poids `total_ko` relevé de 3034 à 3231 Ko (moteur V40 chargé par défaut) ; les autres repères sont inchangés.
- Le moteur V40 est activé sans rien cocher, à la demande de Benjamin, avant tout essai sur téléphone réel. Retour : décocher « Moteur V40 » (repli automatique sur V9 s'il échoue).

## V101 (en ligne) : moteur Noa V40 en essai
- Réglage « Essai V40 », désactivé par défaut, chargé seulement s'il est choisi ; repli sur V9. Tenue ivoire uniquement, quatre poses de plus.
- Différence visible surtout pendant la démonstration enregistrée ; en conversation, la bouche suit toujours le volume de la voix.
- Non repris du kit : pont vocal avec minutage, sous-titres, vidéo associée, dialogue local, studio (aucun fournisseur actuel ne donne ce minutage ni de vidéo), expérimentation neuronale personnelle (hors dépôt).
- Retour : décocher « Essai V40 ».

## V100 (en ligne) : conversations variées, longues, avec mémoire
- Leçon et vocabulaire : 20 questions au lieu de 8 ; les 4 étapes de chaque scène ne sont plus un questionnaire fixe.
- Leçon : à chaque nouvelle séance, 12 mots de la leçon peu travaillés sont mis en avant.
- Discussion libre et mises en situation : pas de fin ; vocabulaire appuyé sur les mots déjà étudiés (sauf au niveau « Naturel »).
- Mémoire sur l'appareil des sujets abordés et des questions posées (60 et 80 au plus), envoyée au prof pour ne pas répéter ou pour réviser. Visible dans « Discussion libre », effaçable, incluse dans la sauvegarde.
- Des séances plus longues consomment davantage le quota gratuit de Gemini.
- Le respect de ces consignes dépend du modèle : non vérifié avec une vraie clé.

## V99 (en ligne) : clavier ouvert sans défilement
- Exercices écrits : avec le clavier ouvert, quand la place manque, la question se resserre et Noa reste visible, recadrée sur son visage ; question, champ et « Vérifier » restent visibles.
- Même chose avec le clavier hébreu de l'application. Conversation écrite : Noa passe en petit en haut à droite pendant la saisie.
- Vérifié en imitant la hauteur d'un clavier sur trois tailles d'iPhone et deux orientations d'iPad, pas sur un appareil réel.

## V98 (en ligne) : fiabilité linguistique, sécurité, Noa V12 en option
- 70 transcriptions phonétiques, 4 textes hébreux et 1 traduction corrigés ([registre](docs/V98_REGISTRE_CORRECTIONS.csv)).
- 12 entrées douteuses restent lisibles mais ne sont plus notées ([liste](docs/V98_ENTREES_AMBIGUES.csv)).
- Phonétique affichée : « gua », « th » et « ph » remplacés par g, t et f quand l'hébreu le permet.
- Exercices : un mot qui peut avoir le même sens n'est plus proposé comme mauvaise réponse.
- Corrigé : une adresse inventée (« #/constructor ») vidait l'écran.
- Gemini : redirections refusées, réponses trop longues abandonnées, messages sans la clé, réponse illisible signalée en français.
- Noa : essai « V12 » dans Réglages, désactivé par défaut.

## V97 (publiée avec la V98) : Noa parle et reste visible, application plus légère
- En conversation, Noa reste en haut de l'écran et sa bouche suit le volume de la voix (approximatif, réglable).
- Lenteurs : image de 400 px au lieu de 650, 12 à 15 images par seconde au repos, arrêt hors écran, préparation après l'affichage, moteur gardé 3 minutes.

## V96 (publiée avec la V98) : bouche lissée
- Moteur V9 du kit « Noa V11 » : transitions des lèvres lissées pendant la démonstration ; V7 au choix et en repli.
- Non repris du kit : le mini-dialogue local (trois mots, sans validation linguistique ; le professeur Gemini et les exercices existent déjà) et l'import de portraits (temporaire).

## V95 : Noa animée
- Tenue ivoire animée en 2,5D (moteur V7 du kit) : regard, respiration, expressions, micromouvements. Ce n'est pas un modèle 3D.
- Noa à côté des exercices, des leçons et du bilan, avec des états (à toi, bravo, correction, courage, explication).
- Démonstration des lèvres sur l'enregistrement du kit (prononciation non validée). La voix des cours ne donne pas de minutage : bouche au repos.
- Réglages : affichage réduit, animations, intensité, voix, mode économie. Retour : [détail](NOA.md).

## V94 : exercices sur tablette
- En-tête abaissé sous la zone estompée d'iPadOS ; en paysage, colonne élargie et question centrée.

## V93 : Noa, première couche
- Professeure virtuelle en images fixes dans la conversation, reliée aux états du moteur ; quatre tenues, dressing, plein écran, mode sans avatar.
- Pas de 3D ni de synchronisation des lèvres ([détail](NOA.md)).

## V92 : industrialisation
- Corrigé : avec les voyelles masquées, les mots liés par un maqaf se collaient (« בתיענה » au lieu de « בת־יענה »).
- Tests ajoutés : règles de base, mise à jour et retour arrière, moteurs et appareils simulés, performances, dépendance PDF.js, contrôle structurel de tout le contenu.
- CI : syntaxe, résumé par test, Firefox et WebKit, performances, contrôle hebdomadaire des failles, actions épinglées.
- Documentation réunie à la racine. Aucun contenu linguistique modifié.

## V91 : coach IA ([détail](docs/V91_CHANGELOG.md))
## V90 : apprentissage adaptatif ([détail](docs/V90_CHANGELOG.md))
## V89 : corrections linguistiques et sécurité ([audit](docs/AUDIT_LINGUISTIQUE_V89.md), [sécurité](docs/V89_SECURITE.md))
## V88 ([détail](docs/V88_CHANGELOG.md))
## V87 et avant : voir `docs/`
