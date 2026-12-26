# Activer la synchronisation : configuration Google (une seule fois, gratuite)

**Ne jamais activer la facturation** et ne jamais ajouter de carte bancaire. L'API Drive « Standard Tier » n'en demande pas.

1. Ouvrir https://console.cloud.google.com avec ton compte Google. Si une offre d'essai demande une carte, la fermer.
2. Sélecteur de projet → **Nouveau projet** → nom « Hebreu au quotidien » → Créer.
3. Recherche « Google Drive API » → **Activer**.
4. Menu **Google Auth Platform** → **Branding** : nom de l'application « Hébreu au quotidien », ton adresse e-mail en assistance et en contact. Audience : **Externe**.
5. **Data Access** (accès aux données) → Add scopes → `https://www.googleapis.com/auth/drive.file` (et lui seul).
6. **Audience** → **Publish app** (état « In production »). En mode « Testing », il faut inscrire chaque membre comme testeur et l'autorisation expire au bout de 7 jours.
7. **Clients** → **Create client** → type **Web application** → « Authorized JavaScript origins » : `https://ben974783.github.io` (rien d'autre, pas de chemin) → Créer.
8. Copier l'**ID client** (il finit par `.apps.googleusercontent.com`). Il est public. **Ne pas** copier ni envoyer le « code secret du client » : l'application ne l'utilise pas.
9. Transmettre l'ID client pour qu'il soit placé dans `gconfig.js`.

Les noms des menus peuvent varier un peu selon la langue de la console.

## Coût et quotas
- Portée `drive.file` : classée non sensible par Google.
- Quotas Standard Tier relevés le 26/12/2026 : 1 000 000 unités par minute pour le projet, 325 000 par utilisateur ; une synchronisation sans changement coûte un appel de liste (100 unités). https://developers.google.com/workspace/drive/api/guides/quotas
- Google annonce des changements de facturation à partir du 1er avril 2027 : sans compte de facturation, les dépassements sont bloqués (erreur 403/429), pas facturés. À revérifier à cette date.
