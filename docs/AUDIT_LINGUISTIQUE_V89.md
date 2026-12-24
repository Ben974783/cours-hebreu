# Audit linguistique V89 — 2026-12-24

## Portée réelle
- **11439 entrées de fiches contrôlées automatiquement** (champs vides, encodage, niqqud impossible, orthographe française par dictionnaire, doublons contradictoires, accords annoncés). Les textes des leçons ont aussi été balayés pour l’encodage et le niqqud.
- **1545 entrées relues une à une** (vin, cinéma, basket, physique, métiers, route, fiches professionnelles). Les autres ne l’ont pas été.
- Cette relecture est faite par une IA, pas par un hébraïsant. **Le corpus n’est pas certifié dans son intégralité.**

## Chiffres
| Mesure | Nombre |
|---|--:|
| Entrées de fiches inspectées (automatique) | 11439 |
| Fiches modifiées (français, hébreu ou phonétique) | 144 |
| Fiches appuyées sur une source consultée (audit ou correction) | 60 |
| Marques « à vérifier » levées | 15 |
| Entrées restant à vérifier | 945 |
| dont hébreu non confirmé, exclu des exercices | 905 |

## Les 62 fiches de l’audit
- 44 modifiées après vérification ;
- 10 confirmées sans changement ;
- 8 non appliquées faute de source suffisante (voir `VALIDATIONS_LINGUISTIQUES_RESTANTES.csv`).

Écarts assumés par rapport au fichier d’audit :
- **vocainstruments-0-28, 114, 118** : l’audit demandait de garder שְׁסָתוֹמִים ; la source qu’il cite écrit שַׁסְתּוֹמִים. Corrigé.
- **vocadaguime-0-1** : זִימִים (graphie de l’Académie).
- **banque-0-20, habank-0-53** : la forme familière קֶשׁ est conservée et signalée.
- **physique-14-2** : la page citée est introuvable ; forme déduite de l’adjectif attesté par l’Académie.

## Hors des 62 fiches
- Fautes d’orthographe françaises et accents manquants.
- Vocalisations fausses (dont מֶתַח, סְנִיף, דֶּלְפֵּק, אֲחוֹרִי, נַיֶּדֶת, הַחְלָפָה, הַפְנָיָה), voyelles placées après le geresh, dagesh impossible sur ע.
- Contresens : « film antibrume » (filtre), « voie à sens unique » (chaussée unique), nez « pointu » (aquilin), « cinéaste indépendant » traduit par « cinéma ».
- Adjectifs du corps au pluriel en hébreu mais non signalés en français : genre et nombre précisés.

Les sources ne sont pas de même force : les fautes françaises et les accords reposent sur le dictionnaire et la grammaire, pas sur une référence citée fiche par fiche. La colonne « Source » du registre le précise.

## Changements techniques
- Identifiants, progression, réglages, design et fonctionnalités : inchangés.
- Un défaut découvert par les tests et corrigé : un dialogue professionnel pouvait afficher deux fois la même proposition.
- `tests/v88.js` : une entrée du dictionnaire corrigée doit exister sous sa forme corrigée (liste explicite `tests/ref_corrections.json`).
- Nouveau filtre réutilisable : `node tests/qualite_linguistique.js`, inclus dans `tests/run_all.sh`. C’est un détecteur, pas une preuve.

## Tests
Suite complète (`sh tests/run_all.sh`) : OK. Accessibilité : OK. Gemini réel : non relancé (aucune clé, aucun changement du professeur IA).

## Couverture par fichier
| Fichier | Entrées contrôlées automatiquement | Relues | Corrigées | À vérifier |
|---|--:|--:|--:|--:|
| data.js | 92 | 0 | 1 | 0 |
| fiches1.js | 2195 | 152 | 24 | 179 |
| fiches2.js | 2740 | 0 | 21 | 281 |
| fiches3.js | 6161 | 1142 | 96 | 421 |
| fiches_pro.js | 251 | 251 | 2 | 64 |

## Couverture par catégorie
| Catégorie | Entrées contrôlées automatiquement | Relues | Corrigées | À vérifier |
|---|--:|--:|--:|--:|
| Voyage et démarches | 1269 | 69 | 8 | 21 |
| Nature et animaux | 816 | 0 | 8 | 96 |
| Travail et argent | 1395 | 334 | 14 | 150 |
| Quotidien | 1188 | 0 | 11 | 118 |
| Langue | 917 | 0 | 2 | 10 |
| Santé et corps | 521 | 80 | 42 | 15 |
| Loisirs et sport | 2293 | 888 | 35 | 339 |
| Fêtes et tradition | 869 | 0 | 4 | 9 |
| Spécialisé | 2171 | 174 | 20 | 187 |
