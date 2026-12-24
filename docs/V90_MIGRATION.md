# Migration des données (V89 vers V90)

## Format
Même clé de stockage, même version de format (3). Les mots, dates, leçons, favoris, réglages et identifiants ne changent pas. Aucune conversion n'est lancée.

Champs ajoutés dans `S.ped`, vides pour un utilisateur existant : `w` (historique par mot, 4 000 au plus), `f` (premiers essais et reprises), `pro`, `ec` (30 au plus), et `a` (ta réponse) sur les erreurs. Deux types d'erreur nouveaux : `temps`, `binyan`. Réglage ajouté : `set.plan`.

Aucun passé n'est reconstitué : les statistiques nouvelles commencent à l'installation.

## Sauvegardes
Les champs nouveaux sont exportés, importés et fusionnés. La clé Gemini n'est jamais dans la progression. Une entrée anormale d'un fichier importé est écartée.

## Vérification
Mise à jour réelle par le service worker dans Chromium, progression fictive de 4 000 mots : mots, leçons, erreurs, série, historique et clé identiques après la mise à jour. Non testé sur iPhone réel.
