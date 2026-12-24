#!/usr/bin/env python3
"""Aucune clé ne doit entrer dans le dépôt. Usage :
   python3 outils/verifier_secrets.py               fichiers du dépôt
   python3 outils/verifier_secrets.py --historique  + tout l'historique Git
Ne montre jamais une valeur trouvée en entier. Ne remplace pas la révocation d'une clé exposée.
Limite : le texte compressé des PDF n'est pas lu."""
import re, subprocess, sys, os

MOTIFS = {
    'clé Google (AIza)': rb'AIza[0-9A-Za-z_\-]{20,}',
    'clé Google (AQ.)': rb'AQ\.[0-9A-Za-z_\-]{20,}',
    'clé sk-': rb'(?<![A-Za-z])sk-(?:ant-|proj-)?[A-Za-z0-9_\-]{20,}',
    'jeton GitHub': rb'gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}',
    'clé privée': rb'-----BEGIN [A-Z ]*PRIVATE KEY-----',
    'jeton Slack': rb'xox[baprs]-[A-Za-z0-9\-]{10,}',
    'identifiant AWS': rb'AKIA[0-9A-Z]{16}',
    'clé dans une adresse': rb'[?&]key=[A-Za-z0-9_\-]{20,}',
}
# valeurs factices des tests : liste exacte, aucun dossier n'est exclu
FACTICES = {b'AIza-CLE-DE-TEST-1234567890', b'AIza-AUTRE-CLE-0987654321'}
NOMS_INTERDITS = re.compile(r'(^|/)(\.env(\..*)?|.*\.pem|.*\.p12|id_rsa|hebreu-sauvegarde-.*\.json|hebreu-diagnostic-.*\.json)$')

def git(*a):
    return subprocess.run(['git', *a], capture_output=True, check=True).stdout

def examiner(ou, data, trouves):
    for nom, motif in MOTIFS.items():
        for m in re.findall(motif, data):
            if m not in FACTICES:
                trouves.append(f'{nom} dans {ou} : {m[:4].decode("latin1")}… ({len(m)} caractères)')

def main():
    if '--autotest' in sys.argv:
        t = []
        examiner('essai', b'k="AQ.' + b'x' * 40 + b'" j="AIza' + b'y' * 35 + b'"', t)
        print('autotest', 'OK' if len(t) == 2 else 'ÉCHEC'); sys.exit(0 if len(t) == 2 else 1)
    os.chdir(git('rev-parse', '--show-toplevel').decode().strip())
    trouves, nb = [], 0
    for f in git('ls-files', '-z', '--cached', '--others', '--exclude-standard').decode().split('\0'):
        if not f or not os.path.isfile(f):
            continue
        if NOMS_INTERDITS.search(f):
            trouves.append(f'fichier à ne pas publier : {f}')
        with open(f, 'rb') as h:
            examiner(f, h.read(), trouves)
        nb += 1
    print(nb, 'fichiers examinés')
    if '--historique' in sys.argv:
        noms = dict((l.split(' ', 1) + [''])[:2] for l in git('rev-list', '--objects', '--all').decode().splitlines())
        p = subprocess.Popen(['git', 'cat-file', '--batch'], stdin=subprocess.PIPE, stdout=subprocess.PIPE)
        n = 0
        for sha, nom in noms.items():
            p.stdin.write((sha + '\n').encode()); p.stdin.flush()
            _, genre, taille = p.stdout.readline().split()
            data = p.stdout.read(int(taille)); p.stdout.read(1)
            if genre in (b'blob', b'commit', b'tag'):
                examiner(f'historique {sha[:8]} {nom}', data, trouves); n += 1
        print(n, 'objets de l’historique examinés')
    for x in sorted(set(trouves)):
        print('ALERTE', x)
    print('aucun secret détecté' if not trouves else f'{len(set(trouves))} alerte(s) : ne publie pas, révoque la clé chez son fournisseur')
    sys.exit(1 if trouves else 0)

main()
