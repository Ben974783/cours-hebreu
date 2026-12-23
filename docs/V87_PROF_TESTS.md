# V87 : tests du prof

| Test | Nature | Résultat |
|---|---|---|
| `tests/prof.js`, `v86.js`, `v87.js` | faux serveur Gemini, Chromium, tailles iPhone et iPad | réussis |
| `tests/prof_v87.js` (47 contrôles) | faux serveur Gemini, micro factice | réussis |
| `tests/gemini_reel.js` | vrai Gemini | **non exécuté** : pas de clé `GEMINI_API_KEY`, et l'accès à Google est bloqué ici |

Un faux serveur vérifie ce que fait l'application. **Il ne valide ni la voix, ni la compréhension, ni les corrections de Gemini.**

Situations couvertes par la simulation : conversation normale, silence prolongé, interruption, transcription douteuse, mélange français et hébreu (V86), genre (V84 à V86), correction typée, variante acceptable, reconnexion, quota, clé refusée, micro refusé, traduction lente, échouée, incomplète, réponse d'une session terminée, passage de l'oral à l'écrit, arrêt du micro, bilan, reprise des erreurs, double clic.
**Non couvert** : hésitations réelles, bruit de fond, accent, écho du haut-parleur, Safari sur iPhone.

## Vérifier avec le vrai Gemini

```sh
python3 -m http.server 8123 &
GEMINI_API_KEY=… node tests/gemini_reel.js
```

Six requêtes texte au plus et une courte session vocale. La clé n'est ni affichée ni écrite.

À faire ensuite sur l'iPhone : 1. parler avec une hésitation de deux secondes au milieu d'une phrase ; 2. couper la parole au prof ; 3. dire volontairement « ani holekh et habayit » ; 4. essayer l'immersion ; 5. verrouiller l'écran, puis reprendre.
