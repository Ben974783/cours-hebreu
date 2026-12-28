#!/bin/sh
# Lance toute la suite de non-régression. Prérequis : Node + Playwright (Chromium) installés, historique Git complet (migration).
# Usage : sh tests/run_all.sh   (démarre un serveur local sur le port 8123 s'il n'y en a pas)
cd "$(dirname "$0")/.." || exit 1
curl -s -o /dev/null http://localhost:8123/ || { python3 -m http.server 8123 >/dev/null 2>&1 & sleep 1; }
fail=0; ko_liste=""; bilan="${TMPDIR:-/tmp}/bilan_tests.md"
printf '## Résultat des tests\n\n| test | résultat | durée |\n|---|---|---|\n' > "$bilan"
lance(){ nom="$1"; shift; echo "=== $nom"; d=$(date +%s)
  if "$@"; then r=OK; else r='**ÉCHEC**'; fail=1; ko_liste="$ko_liste $nom"; fi
  echo "| $nom | $r | $(($(date +%s)-d)) s |" >> "$bilan"; }
lance dependances node outils/dependances.js
for t in qualite_linguistique v88 donnees linguistique unitaires pedagogie pedagogie_adaptative coach_v91 recette_coach unit_reponses fonctions interface prof v85 v86 v87 prof_v87 resilience hors_ligne migration interface_v87 qa_exercices parcours_pages securite navigateurs noa noa_vie tablette chantier8 clavier memoire_prof visuel_v103 noa_direct mots navigation niveaux sync suivi heure son; do
  lance "$t" node "tests/$t.js"
done
lance qualite_contenu node outils/qualite.js
[ -n "$GITHUB_STEP_SUMMARY" ] && cat "$bilan" >> "$GITHUB_STEP_SUMMARY"
[ $fail = 0 ] && echo "SUITE COMPLÈTE : OK" || echo "SUITE COMPLÈTE : ÉCHEC :$ko_liste"
exit $fail
