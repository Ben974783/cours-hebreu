# Maintenance
| Quand | Quoi |
|---|---|
| chaque mois | exporter une sauvegarde ; regarder l’onglet Actions (flux « Dépendances ») |
| faille PDF.js signalée | remplacer les fichiers de `lib/`, `node outils/dependances.js --ref`, suite complète |
| modification de contenu | suite complète ; `node outils/qualite.js --rapport` ; ne jamais renuméroter un mot |
| nouvelle version | [DEPLOYMENT.md](DEPLOYMENT.md) |

## Pannes courantes
- **Ancienne version affichée** : fermer tous les onglets et l’application, rouvrir avec du réseau ; sinon Réglages → Diagnostic.
- **Test de mise en page rouge après un changement d’écran voulu** : `node tests/interface_v87.js --ref`, puis relire la différence.
- **Test de performance rouge** : relancer ; si le poids a augmenté volontairement, `node tests/performance.js --ref`.
- **Modèle Gemini retiré** : Google change ses modèles ; vérifier avec la page de recette (`node outils/recette.js`).
