# V87 : tests de sécurité et de résilience

`node tests/resilience.js` : 101 contrôles. Données fictives, profils de navigateur jetables, aucune donnée personnelle utilisée.

| Demande | Nature | Contrôle |
|---|---|---|
| JSON invalide, structure inconnue, fichier trop gros | automatique | refusés, progression inchangée |
| Injection HTML, pollution de prototype | automatique | sans effet sur six écrans |
| Réponse Gemini malformée | simulé | message clair, clé non enregistrée ; HTML de l'IA affiché comme du texte (`prof_v87`) |
| Stockage indisponible, plein | simulé | bandeau, export proposé, reprise dès que possible |
| Restauration interrompue | simulé | progression d'avant intacte |
| Fusion, double fusion | automatique | rien n'est compté deux fois |
| Séance en pause | automatique | jamais perdue sans choix |
| Migration V84, V85, V86 | automatique | données fictives de chaque format |
| Service worker incomplet, mise à jour cassée, retour arrière | automatique (`hors_ligne`) | l'ancienne version reste |
| Cache incohérent | automatique | repéré, réparé |
| Démarrage sans réseau | automatique (`hors_ligne`, `pedagogie`) | cinq niveaux, dictionnaire, exercices |
| PDF manquant, arrêt, reprise | simulé | les autres sont gardés ; seul le manquant est repris |
| Micro refusé, micro réellement arrêté | micro factice (`prof_v87`) | piste audio fermée |
| Clé invalide, quota, reconnexion | simulé | un message pour chaque cas |
| Deux onglets | automatique | aucun n'efface l'autre |
| Écrans ouverts par leur adresse | automatique | 21 écrans, outils chargés à la demande |

**Sur de vrais appareils : aucun test.** Restent à faire sur iPhone et iPad : enregistrement dans iCloud Drive, verrouillage de l'écran pendant une conversation, mise à jour de l'application installée.
