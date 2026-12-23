# V87 : sauvegardes

Écran : Réglages › Sauvegardes et autres appareils.

## Format 3

`{app, version: 3, exportedAt, appV, compte, controle, data}` ; `controle` est l'empreinte SHA-256 de `data`. Les fichiers des versions 84 à 86 (format 2) restent lisibles, et la V86 sait relire un fichier au format 3 en ignorant ce qu'elle ne connaît pas.

## Restaurer

1. Le fichier est lu et contrôlé : taille, JSON, structure, empreinte, compteurs, version. **Rien n'est modifié.**
2. L'écran compare le fichier et l'appareil.
3. Tu choisis Fusionner, Remplacer ou Annuler. Deux séances en pause : tu choisis laquelle garder.
4. L'état actuel est copié. Si la copie échoue, tout s'arrête.
5. La nouvelle progression est écrite, puis relue. Si elle diffère, l'état d'avant est remis.
6. « Annuler la dernière restauration » reste disponible.

## Règles de fusion

| Élément | Règle |
|---|---|
| Mot | l'état le plus avancé ; à égalité, la date de révision la plus lointaine |
| Leçons, tests, favoris | réunis |
| Jours d'activité | le plus grand nombre du jour, jamais la somme |
| Série | la plus longue |
| Historique | réuni sans doublon, 40 dernières séances |
| Compétences | la liste la plus récente |
| Réglages | ceux de l'appareil |

Refaire la même fusion ne change rien (testé).

## Données illisibles

L'application n'écrit plus rien et propose : la copie de secours du jour, les éléments encore lisibles, un fichier de sauvegarde, l'export du fichier abîmé, ou repartir de zéro après confirmation.

## Autre appareil

Transfert manuel par fichier, via iCloud Drive ou n'importe quel dossier. **Ce n'est pas une synchronisation.**

### Synchronisation automatique : étude, non réalisée

| Sujet | Constat |
|---|---|
| Architecture | base distante avec compte (Supabase, Firebase) ou stockage chiffré avec une phrase secrète |
| Coût | gratuit aux petits volumes ; dépend ensuite des offres |
| Sécurité | authentification, règles d'accès par utilisateur, suppression de compte |
| Conflits | règles de fusion ci-dessus réutilisables ; il faudrait dater chaque réponse |
| GitHub Pages | compatible : la page appellerait un service externe ; la politique de sécurité devrait l'autoriser |
| Entretien | mises à jour, sauvegardes et incidents d'un service en plus |

À ne lancer qu'avec ton accord.
