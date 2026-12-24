# V88 : performances

## Mesure
Laboratoire : Chromium, serveur local en HTTP/1.1 avec compression, réseau bridé à 1,6 Mbit/s et 150 ms, processeur ralenti 4 fois, cache vide, médiane de 5 essais.

| Cas | Accueil utilisable V87 | V88 |
|---|---|---|
| Nouvel utilisateur | 7,2 s | 2,2 s |
| Faux débutant en cours | 7,1 s | 2,6 s |
| Mots de tous les niveaux | 10,3 s | 5,7 s |
| Premier affichage du titre | 0,53 s | 0,65 s |

Poids transféré pratiquement inchangé (342 puis 343 Ko).

**Cause.** La politique de sécurité écrite dans la page empêchait Chromium de repérer les scripts à l'avance : les 31 fichiers arrivaient un par un. Ils sont désormais annoncés (`preload`, priorité basse, après les styles).

**Limites.** GitHub Pages sert en HTTP/2, que le serveur de mesure n'imite pas : le gain réel n'a pas été mesuré en production et peut différer. Non mesuré sur iPhone. Le titre apparaît environ 0,1 s plus tard qu'en V87.

## Modules
- `centre.js` (28 Ko), `prof*.js`, `conjug.js`, `dico*.js` : chargés à la demande, pas au démarrage (sauf `prof_scenes`, `prof_libre`, `prof_situations`, `prof.js`). Non restructurés.
- `reponses.js`, `base.js` (progression), `centre.js` : aucune modification de stockage.
- Dictionnaire : indexation non modifiée. `tests/v88.js` échoue si une entrée de la V87 disparaît.
- Service worker : mêmes règles ; seule la liste des fichiers change.
- Aucune dépendance ajoutée.
