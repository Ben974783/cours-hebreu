# Rapport de qualité linguistique (contrôle structurel)

Généré par `node outils/qualite.js --rapport`. **Ce n'est pas une validation humaine** : il ne juge ni le sens ni l'usage.

## Passe V98 (24 décembre 2026)

| Mesure | Avant | Après |
|---|--:|--:|
| Entrées inventoriées | 16162 | 16162 |
| Entrées non confirmées (jamais notées) | 905 | 917 |
| Traductions divergentes (même hébreu) | 372 | 370 |
| Alertes phonétique / nikoud (consonnes + voyelles) | 376 | 295 |
| Transcriptions corrigées | — | 70 |
| Textes hébreux ou français corrigés | — | 5 |

**Méthode.** Contrôles automatiques sur tout le corpus, plus une comparaison nouvelle entre nikoud et phonétique. Relecture par une IA des alertes, des 372 divergences et des fiches médicales, secours et juridiques. **Aucune validation par un spécialiste humain.** L'Académie, Pealim, Morfix et le Wiktionnaire hébreu n'ont pas pu être consultés (accès réseau refusé ou sans réponse) : les corrections reposent sur les règles de lecture du nikoud et sur les formes attestées dans le cours lui-même.

**Les 372 divergences** sont pour la grande majorité des homographes ou des synonymes légitimes ; une traduction tronquée a été corrigée. Elles restent listées comme « à examiner ».

**Alertes restantes** (295) : variantes admises, emprunts, ou décalages de découpage pour l'essentiel. Aucune n'est confirmée comme erreur ; aucune n'est certifiée juste.

Fichiers : `docs/V98_REGISTRE_CORRECTIONS.csv`, `V98_ENTREES_AMBIGUES.csv`, `V98_ANOMALIES_RESIDUELLES.csv`, `V98_INVENTAIRE.csv` (statut de fiabilité de chaque entrée).

## Ce qui a été contrôlé

| Élément | Nombre |
|---|---|
| entrees | 16162 |
| non confirmees | 917 |
| lecons | 161 |
| fiches | 133 |
| chaines | 73310 |
| phrases a trous | 1191 |
| traductions | 448 |

## Résultat par contrôle

| Contrôle | Anomalies à examiner |
|---|---|
| Fiches incomplètes | 0 |
| Identifiants dupliqués | 0 |
| Références vers une fiche inexistante | 0 |
| Caractères mal encodés | 0 |
| Caractères invisibles ou de présentation | 0 |
| Dagesh sur ע ou ח | 0 |
| Voyelle sans lettre porteuse | 0 |
| Deux voyelles sur une même lettre | 0 |
| Point shin/sin sur une autre lettre | 0 |
| Forme finale manquante en fin de mot | 1 |
| Forme finale au milieu d’un mot | 0 |
| Exercices sans réponse valide | 0 |
| Phrases à trous ambiguës (options en double, réponse répétée, ou aucun autre choix) | 0 |
| Entrée non confirmée utilisée comme réponse notée | 0 |
| Traductions divergentes pour le même hébreu (homographes probables) | 370 |

## Forme finale manquante en fin de mot (1)

- i25.dialogue מְמ


## Traductions divergentes pour le même hébreu (homographes probables) (370)

- אֲבֵדוֹת = bagages perdus   objets perdus   pertes
- אֲחוּזֵי צְפִיָּה = Audimat   indice d'écoute de la télévision
- אֲנָשִׁים = Des gens   gens   hommes (pluriel de « homme »)
- אֳנִיָּה = bateau   vaisseau
- אִגֶּרֶת חוֹב = obligation   obligation ; titre ; effet ; valeur   titre ; effet ; valeur
- אִמָּא = Mère   maman
- אֵזוֹר = quartier, secteur   région
- אֵלֶּה = ce sont   ceux-ci, celles-ci
- אֵת = bêche   pelle
- אֶבֶן = calcul   pierre (fém)
- אֶזְרָח = citoyen   citoyen · אֶזְרָחִית, אֶזְרָחִים   civil
- אֶזְרָחוּת = citoyenneté   nationalité
- אֶלֶף = 1000   Mille   mille
- אֶת = (marque du complément direct)   (marque le COD défini)   préposition -  COD
- אַבָּא = Père   papa
- אַזְעָקָה = alarme   alerte
- אַסְפָּרָגוּס = asparagus   asperge
- אַף = Nez   aussi, même (particule d'emphase)   même, aussi   nez   nez, figure, colère
- אַרְנוֹנָה = impôt foncier   impôts locaux   taxe d'habitation   taxe municipale   taxe municipale ; impôts locaux
- אָדוֹן = maître (dominus)   seigneur
- אָרוֹן = Armoire   arche, boîte   armoire
- אוֹטוֹבּוּס = Autobus   Bus   bus
- אוּלָם = cependant, mais   salle   salle d'audience
- בְּבַקָּשָׁה = S'il vous plait   S’il vous plaît   s'il vous plait   svp   s’il te plaît, de rien
- בְּדִיקָה = Examen (de santé)   contrôle   examen, vérification
- בְּהֶעְדֵּר = en l'absence de (in absentia)   par contumace (in contumacia)
- בְּוַדַּאי = certainement   Évidemment   évidemment
- בְּכוֹר = aîné   aîné · בְּכוֹרָה   premier-né
- בְּלַאי = amortissement (usure)   dépréciation ; amortissement   détérioration physique   détérioration physique ; dépréciation ; amortissement
- בְּסַךְ הַכֹּל = Au total, en fin de compte   en fin de compte   en tout/au total (in summa)
- בְּעֵרֶךְ = Environ   environ   à peu près
- בְּתוֹךְ = au milieu de, en (« milieu » : תּוֹךְ)   parmi
- בִּטּוּחַ לְאֻמִּי = assurance nationale   sécurité sociale
- בִּטּוּל = annulation   opposition
- בִּירָה = Bière   De la bière   bière   capitale
- בֵּית הַנִּבְחָרִים = chambre des députés   parlement
- בַּד = partie (voir לְבַד)   tissu, étoffe
- בַּיִת = Maison   groupe   maison   une maison
- בַּעֲלוּת מְשֻׁתֶּפֶת = indivision   multipropriété
- בַּקָּרָה = contrôle (surveillance)   contrôle ; inspection ; apurement   inspection
- בָּמָה = haut lieu, hauteur   scène
- בָּשָׂר = Viande   corps, chair, personne   viande
- גֵּרָעוֹן = découvert   déficit
- גֶּזַע = race   tronc
- גֶּפֶן = cep   pied de vigne   vigne
- גַּם = aussi   aussi, même   également
- גָּבוֹהַּ = Haut, élevé   grand   haut (masc.)
- גּוּפִיָּה = Maillot de corps   maillot   tricot de peau
- דְּהַיְנוּ = c'est à dire   à savoir
- דְּלַעַת = courge   potiron   potiron ; citrouille
- דִּמּוּם = hémorragie   saignement
- דֶּלְפֵּק = Comptoir   Comptoir, guichet   comptoir, guichet   guichet
- דֶּרֶךְ = Moyen, chemin, par   chemin   chemin, trajet, conduite, entreprise   par, via
- דֶּשֶׁא = Herbe   gazon
- דַּוְקָא = justement   précisément
- דַּף = Feuille (de papier)   feuille   page
- דֻּבְדְּבָן חָמוּץ = griotte   marasque
- דּוּ״חַ כַּסְפִּי = bilan   exposé financier
- הֲלִיכָה = Marche   marche à pieds   marcher   pas
- הֲנָחָה = Réduction   remise   réduction
- הֲפָרָה = Rupture   violation
- הֲרָמַת כּוֹסִית = cocktail (occasion)   vin d’honneur
- הִזְדַּמְּנוּת = Occasion   Opportunité   occasion   occasion, opportunité
- הִלּוּךְ = allure   braquet   vitesse ; développement ; déplacement
- הֶסְגֵּר = blocus   quarantaine
- הֶפְסֵד = défaite   perte
- הַזְמָנָה = Invitation   Invitation, commande   L'invitation   Réservation   commande   convocation
- הַכְרָזָה = déclaration   déclaration, proclamation   proclamation
- הַלְוָאָה = Prêt   Prêt (d'argent)   emprunt   prêt   prêt, crédit
- הַמְרָאָה = décollage   départ (par avion)
- הַעֲבָרָה = transfert   virement
- הַפְסָקָה = arrêt de jeu   arrêt de jeu, pause   entracte   pause   pause, entracte
- הַפְקָדָה = dépôt   versement
- הַצָּגָה = représentation   spectacle
- הַצָּעַת מְחִיר = devis   offre de prix
- הַרְחָקָה = exclusion du joueur   exclusion du joueur, expulsion   expulsion
- הַרְכָּבָה = formation (gvrnement)   greffe
- הַרְעָלָה = empoisonnement   intoxication
- הָמוֹן = bruit, tumulte   Énormément   énormément
- זְכוּת קְדִימָה = droit de préemption (optio)   priorité
- זְמִירוֹת שַׁבָּת = chants   louanges de shabat
- זֶה = (pron. démonstratif) cela, celui-ci ; c'est l'homme   ceci   c’est (masc.)
- זַכַּאי = ayant droit   créancier   innocent
- חֲבֵרוּת = amitié · חֲבֵרֻיּוֹת   camaraderie
- חֲגוֹרַת בֶּטֶן = gaine   ventrière
- חֲדִירָה = infiltration   pénétration   pénétration, intrusion
- חֲדַר הַלְבָּשָׁה = loge, salle d'habillage   vestiaire   vestiaires
- חֲמִישִׁי = cinquième (masc.)   jeudi   jeudi / cinquième
- חֲנֻכָּה = Hanouka   h'anouka
- חֲסִימָה = blocage   blocage ; obstruction   obstruction
- חֲשִׂיפָה = exposition   pose, exposition   scoop
- חֲתִימָה = La signature   autographe   signature   souscription
- חִבּוּר = addition   raccord
- חֶשְׁבּוֹן = Addition   Addition, compte · racine ח.ש.ב   Addition, note, compte   arithmétique   compte   compte ; facture
- חַד = coupant, tranchant   pointu
- חַלָּה = Hallah   Pain de Shabat   pain de shabbat
- חַמָּנִית = hélianthe   tournesol
- חַנְיוֹן = Parking   aire de repos   parking
- חַסָּה מְסֻלְסֶלֶת = batavia   salade frisée
- חָלָל = espace   le percé, le tué, le blessé   tué au champ d’honneur
- חָלָק = Lisse, raide   lisse   raide
- חָרָט = graveur   tourneur
- חֹם = chaleur   fièvre
- חֹפֶשׁ = congé   vacances
- חֻקָּה = constitution   loi, prescription (2)
- חוֹב = créance   dette   dette ; créance   dû (debitum)   il doit/dû (debet)
- חוֹבָה = devoir, obligation   débit, dette
- חוֹף = côte   plage   rive
- חוֹף הַיָּם = bord de mer   plage
- טַאבּוּ = Tabo   cadastre
- טָעִים = Délicieux   bon à manger   délicieux
- יְצִיאָה = Sortie   sortie   tir (départ d’un missile / artillerie)
- יִפּוּי כֹּחַ = Mandat, Procuration   mandat   procuration   procuration (procuratio)
- יִשּׁוּב = agglomération   localité
- יֶתֶר = hypoténuse   reste
- יַיִן בּוּרְגוּנְדִּי = pineau   vin de Bourgogne
- יַלְדָּה = Enfant (féminin)   fille   une fille (enfant)
- יַרְקָן = marchand de légumes   primeur
- יוֹנָה = colombe   pigeon
- יוֹפִי = Très bien !   super, chouette
- יוֹתֵר טוֹב = meilleur   mieux
- כְּבִישׁ מָהִיר = Autoroute   autoroute   voie rapide
- כְּמִיָּה = cape   pèlerine
- כְּרוּב = Choux   chou   chérubin
- כִּי = Parce que   car   car, que, parce que, certes, lorsque, si   parce que
- כִּכָּר = place   rond-point
- כִּסֵּא = Chaise   siège   trône, chaise   une chaise
- כִּתָּה = Classe   classe   peloton
- כֵּהֶה = noire   sombre
- כֵּן = Oui   ainsi   oui
- כֶּבֶשׂ = agneau   mouton
- כַּמּוּבָן = bien entendu   évidemment
- כַּנִּרְאֶה = Apparemment   On dirait, il semble   c'est ce qu'il semble
- כַּף = Cuillère   cuillère   main, paume de la main, plante du pied (fém)
- כַּרְטִיס = Billet   Ticket   billet   billet d'avion   ticket, billet
- כַּתָּבָה מְצֻלֶּמֶת = reportage photographique   téléreportage
- כָּבֵד = Q: être lourd, être honoré ; Ni: être honoré ; Pi: honorer   foie
- כָּבוֹד = gloire, splendeur, poids   respect
- לְבַטֵּל = Annuler   faire opposition
- לְהִיפָּגֵשׁ = Se rencontrer   Se retrouver   se rencontrer
- לְהִצְטָרֵף = rejoindre (לְ)   se joindre
- לְהִתְגַּיֵּס = engager (s’) dans l’armée   être mobilisé, s’enrôler
- לְהִתְקַשֵּׁר = communiquer, entrer en contact   téléphoner (לְ + quelqu’un)   téléphoner, contacter
- לְהַזְמִין = Commander   inviter, commander   inviter, commander, réserver   inviter, réserver
- לְהַטְעוֹת = feinter   induire en erreur
- לְהַרְכִּיב = chausser (des lunettes)   composer, assembler
- לְחַיִּים = A la vie !   à votre santé
- לְפַטְפֵּט = Bavarder   papoter
- לְפַנּוֹת = Débarrasser, évacuer   débarrasser   évacuer
- לְצַפּוֹת = S’attendre à   enrober
- … 220 de plus (liste complète : tests/ref_anomalies.json)
