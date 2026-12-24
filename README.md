# Hébreu au quotidien
Application personnelle de révision d’hébreu (À cours d’hébreu). Page statique installable (PWA), JavaScript natif, sans serveur ni compte, publiée par GitHub Pages : https://ben974783.github.io/cours-hebreu/

## Lancer en local
    python3 -m http.server 8123     # puis http://localhost:8123/

## Tester
    export NODE_PATH=$(npm root -g)   # Node + Playwright installés
    sh tests/run_all.sh

## Documentation
| Fichier | Contenu |
|---|---|
| [ARCHITECTURE.md](ARCHITECTURE.md) | organisation du code, dette connue |
| [TESTING.md](TESTING.md) | tests, commandes, ce qui n’est pas testé |
| [SECURITY.md](SECURITY.md) | clé Gemini, protections, risques |
| [DEPLOYMENT.md](DEPLOYMENT.md) | publier une version, régler GitHub |
| [ROLLBACK.md](ROLLBACK.md) | revenir en arrière |
| [DATA_MIGRATION.md](DATA_MIGRATION.md) | données enregistrées et compatibilité |
| [MAINTENANCE.md](MAINTENANCE.md) | routine et pannes courantes |
| [QUALITY_REPORT.md](QUALITY_REPORT.md) | état mesuré de la version candidate |
| [RAPPORT_LINGUISTIQUE.md](RAPPORT_LINGUISTIQUE.md) | contrôle structurel du contenu (généré) |
| [CHANGELOG.md](CHANGELOG.md) | versions |

Les documents par version (V77 à V91) restent dans `docs/`.
