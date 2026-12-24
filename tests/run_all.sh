#!/bin/sh
# Lance toute la suite de non-régression. Prérequis : Node + Playwright (Chromium) installés.
# Usage : sh tests/run_all.sh   (démarre un serveur local sur le port 8123 s'il n'y en a pas)
cd "$(dirname "$0")/.." || exit 1
curl -s -o /dev/null http://localhost:8123/ || { python3 -m http.server 8123 >/dev/null 2>&1 & sleep 1; }
fail=0
for t in qualite_linguistique v88 donnees linguistique pedagogie pedagogie_adaptative coach_v91 recette_coach unit_reponses fonctions interface prof v85 v86 v87 prof_v87 resilience hors_ligne interface_v87 qa_exercices parcours_pages securite; do
  echo "=== $t"; node tests/$t.js || fail=1
done
[ $fail = 0 ] && echo "SUITE COMPLÈTE : OK" || echo "SUITE COMPLÈTE : ÉCHEC"
exit $fail
