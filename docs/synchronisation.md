# Synchronisation Google Drive : fonctionnement et limites

## Profils
Sans compte : clés d'origine du navigateur. Avec compte : `hebreu-quotidien-v1@<identifiant Google>` (identifiant stable donné par Drive `about`). Progression, copies de sécurité et état de synchronisation sont séparés par profil. La clé Gemini, les caches et les réglages du prof restent propres à l'appareil.

**Attention :** les profils séparent les données, ils ne les protègent pas. Toute personne qui utilise ton appareil déverrouillé peut ouvrir un autre profil déjà présent et utiliser la clé Gemini enregistrée.

## Fichiers
Dossier « Hébreu au quotidien » ; `sauvegarde_actuelle.json` et `sauvegarde_precedente.json`, retrouvés par `appProperties`. Chaque fichier : format de sauvegarde, version de l'application, profil, révision, filiation, appareil, date, empreinte d'intégrité.

## Contrôle d'intégrité (1.16)
Avant toute fusion ou restauration : structure, version, compte, puis empreinte SHA-256 de `data`, obligatoire. L'empreinte détecte un fichier abîmé ou modifié ; ce n'est pas une signature. Fichier refusé : rien n'est écrit sans décision, et le fichier remplacé est d'abord gardé sur l'appareil (`-drive-ecarte`). Sauvegarde sans empreinte : proposée à l'utilisateur, avec ses chiffres ; « réunir et sécuriser » fusionne sans rien retirer, réécrit avec empreinte et ne touche pas à la précédente. Un doublon non vérifié n'est pas mis à la corbeille.

## Rotation
Lire l'actuelle → la contrôler → la copier dans la précédente et relire → vérifier que personne n'a écrit → écrire l'actuelle → relire. Rien n'est écrit si rien n'a changé. Un fichier en double créé par deux appareils en même temps est fusionné puis mis à la corbeille.

## Fusion
Trois versions comparées : dernier état commun, appareil, Drive. Les nouveautés des deux côtés sont gardées ; une suppression l'emporte si l'autre côté n'a rien changé à cet élément ; pour un même mot, la maîtrise la plus haute. Réinitialisation ou restauration d'un côté et nouveautés de l'autre : l'application demande.

## Limites
- **Reconnexion environ toutes les heures** : sans serveur, Google ne donne pas d'autorisation durable au navigateur. Il faut toucher « Se reconnecter ». Entre-temps tout est enregistré sur l'appareil et envoyé ensuite.
- Rien n'est envoyé application fermée ou suspendue.
- Drive ne garantit pas d'écriture conditionnelle : deux écritures à la même seconde sont détectées et fusionnées au tour suivant, sans garantie absolue. Si l'appareil qui a été recouvert n'est plus jamais ouvert, son dernier apport reste seulement sur lui.
- Après une écriture concurrente fusionnée, un élément supprimé peut réapparaître.
- Compatibilité de la fenêtre de connexion Google dans l'application installée sur iPhone/iPad : **non vérifiée**.
- Les PDF, photos et audio ne sont pas copiés dans Drive (ils font partie de l'application).

## Tests
`node tests/sync.js` : Google **simulé** (52 contrôles). Aucun test avec un vrai compte Google ni un vrai appareil n'a été fait.

## 1.18

- Fichiers manuels : empreinte obligatoire au format 3 ; les formats antérieurs ne sont restaurés ou fusionnés qu'après confirmation. L'empreinte détecte un fichier abîmé ou modifié, ce n'est pas une signature.
- `SY_CTL` : tant que l'appareil n'a pas réussi une synchronisation avec cette version, le raccourci « révision inchangée » est ignoré et la précédente est contrôlée.
- Actuelle absente et précédente plus complète que l'appareil : aucune écriture sans choix.
- Reprise d'un fichier Drive sans empreinte : datée et affichée ; la nouvelle empreinte ne vérifie pas le passé.

