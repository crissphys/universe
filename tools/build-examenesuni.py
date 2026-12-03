"""Rebuilds examenesuni/examenesuni.json from the public Drive folder «Exámenes de admisión UNI».

    python tools/build-examenesuni.py            # crawls Drive (public embeddedfolderview)
    python tools/build-examenesuni.py tree.json  # reuse a saved crawl

Drive is the source of truth: add/rename files there (keep the «Editorial - 2026-II - Admisión UNI - Área (Tipo)» pattern) and re-run.
Doc keys: i=drive id, s=uni|ien, g=adm|sim|comp, c=cycle label, k=sort key, a=area (all|mat|fq|aah), p=source, t=type, n=note, l=title.
"""
import importlib.util, json, pathlib, re, sys, unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent
ROOT_ID = '1CiKWjMQ3aSrRI_yDFR9sjeqmod3186qq'
IEN_ID = '1iGQGg2yIKVO28397qOtdv3KB5vwhPCy6'
OUT = ROOT / 'examenesuni' / 'examenesuni.json'

spec = importlib.util.spec_from_file_location('mat', ROOT / 'tools' / 'build-cepreuni-materials.py')
mat = importlib.util.module_from_spec(spec); spec.loader.exec_module(mat)


def fold(s):
    return unicodedata.normalize('NFD', s).encode('ascii', 'ignore').decode().lower()


def folder(path):  # '🟪 | LUMBRERAS' -> 'lumbreras'
    return fold(path[0].split('|')[-1]).strip() if path else ''


AREA = {'matematica': 'mat', 'fisica y quimica': 'fq', 'ciencias': 'fq', 'aptitud academica y humanidades': 'aah', 'humanidades': 'aah',
        'examen completo': 'all', 'compilacion': 'all'}
KIND = {'examen': 'Examen', 'respuestas': 'Respuestas', 'claves': 'Claves', 'solucionario': 'Solucionario',
        'examen y solucionario': 'Examen y solucionario', 'examen y claves': 'Examen y claves', 'claves y solucionario': 'Claves y solucionario',
        'preguntas y soluciones': 'Preguntas y soluciones', 'libro oficial': 'Libro oficial', 'compilacion': 'Compilación'}
PUB = {'uni': 'UNI', 'oficial': 'UNI', 'editorial delta': 'Delta', 'delta': 'Delta', 'saco oliveros': 'Saco Oliveros', 'pamer': 'Pamer',
       'nostradamus': 'Nostradamus', 'logical': 'Logical', 'facebook': 'Facebook', 'aseuni': 'ASEUNI', 'asseuni': 'ASEUNI',
       'universetostudy': 'UNIverse', 'pitagoras': 'Pitágoras', 'lumbreras y cesar vallejo': 'Lumbreras y César Vallejo'}
def pub(s):
    f = fold(s).strip()
    return PUB.get(f, s.strip().title() if s.isupper() else s.strip())


def cyc(s):  # '2026-II' | '2026-2' | '2026-1' -> ('2026-II', 2026.2)
    m = re.match(r'(\d{4})(?:-(II|I|2|1))?$', s.strip())
    if not m:
        return s, 0
    y, p = int(m[1]), m[2]
    n = {'I': 1, '1': 1, 'II': 2, '2': 2}.get(p, 0)
    return (f'{y}-{"I" * n}' if n else str(y)), y + n / 10


def kind_note(paren):  # 'Solucionario - Turno mañana' -> ('Solucionario', 'Turno mañana')
    if not paren:
        return 'Examen', ''
    parts = [x.strip() for x in paren.split(' - ')]
    k = KIND.get(fold(parts[0]).replace('exámen', 'examen'))
    if k is None and fold(parts[0]).startswith('turno'):
        return 'Examen', parts[0].capitalize()
    return k or parts[0], ' · '.join(p.capitalize() for p in parts[1:])


ACAD = re.compile(r'^(?P<pub>[^-]+?) - (?P<cyc>\d{4}(?:-\d{4}|-II|-I)?) - (?P<rest>.+)$')


def parse(k):
    name = re.sub(r'(\.pdf)+$', '', k['name'], flags=re.I).strip()
    fo = folder(k['path'])
    d = {'i': k['id']}
    up = fold(name)

    if fo == 'uni separados por temas - amautas':  # excluded from the page on purpose
        return None

    if 'simulacro' in up:
        s = 'ien' if 'ien' in up.split() or ' ien ' in f' {up} ' else 'uni'
        m = re.search(r'(\d{4}(?:-(?:II|I|\d))?)', name)
        c, key = cyc(m[1]) if m else ('', 0)
        src = re.search(r' - ([A-Za-zÁÉÍÓÚ]+)$', name)
        p = pub(src[1]) if src else ('Pitágoras' if fo == 'pitagoras' else 'CEPREUNI' if 'cepreuni' in up else 'UNI')
        nth = re.match(r'^(\d)(?:er|do|ro|to|ER|DO|TO)\b', name)
        what = 'Simulacro CEPREUNI' if 'cepreuni' in up else f'Simulacro {"IEN" if s == "ien" else "UNI"}'
        label = f'{nth[1]}.{"er" if nth[1] in "13" else "º"} simulacro {"IEN" if s == "ien" else "UNI"}' if nth else what
        return d | {'s': s, 'g': 'sim', 'l': label, 'c': c, 'k': key, 'p': p}

    if fo.startswith('ien'):
        m = re.match(r'^EXAMEN SEM (\d+) IEN', name, re.I)
        if m:
            return d | {'s': 'ien', 'g': 'sim', 'l': f'Examen semana {m[1]}', 'c': '', 'k': 0, 'p': 'ASEUNI'}
        if 'copilacion' in up or 'compilacion' in up:
            return d | {'s': 'ien', 'g': 'comp', 'l': 'Exámenes IEN 2007–2019', 'p': 'Delta', 'k': 2019}
        m = re.match(r'^(\d{4}) - (?:\((?P<kind>[^)]+)\) )?EXAMEN IEN UNI(?: (?P<off>OFICIAL))?(?: \((?P<pub>[^)]+)\))?$', name)
        if m:
            p = pub(m['pub']) if m['pub'] else 'UNI'
            return d | {'s': 'ien', 'g': 'adm', 'c': m[1], 'k': int(m[1]), 'a': 'all', 'p': p, 't': KIND.get(fold(m['kind'] or 'examen'), 'Examen')}

    m = re.match(r'^SOLUCIONARIO (\d{4}) - (.+)$', name)
    if m:
        return d | {'s': 'both', 'g': 'comp', 'l': f'Solucionario {m[1]}', 'n': 'UNI, IEN, CEPREUNI y más', 'p': 'Compilación', 'k': int(m[1])}
    m = re.match(r'^ULTIMOS EX[AÁ]MENES UNI (\d{4}-\d) - DELTA$', name, re.I)
    if m:
        c, key = cyc(m[1])
        return d | {'s': 'uni', 'g': 'adm', 'c': c, 'k': key, 'a': 'all', 'p': 'Delta', 't': 'Últimos exámenes'}

    m = ACAD.match(name)
    if m:
        p, rest = pub(m['pub']), m['rest']
        if re.match(r'\d{4}-\d{4}$', m['cyc']) or (rest.endswith('Compilación') and not re.search(r'-I', m['cyc'])):
            y = m['cyc'].split('-')
            return d | {'s': 'uni', 'g': 'comp', 'l': f'Admisión UNI {"–".join(y)}', 'p': p, 'k': int(y[-1]), 'n': 'Compilación oficial'}
        c, key = cyc(m['cyc'])
        ien = 'Admisión UNI IEN' in rest
        rest = re.sub(r'^Admisión UNI(?: IEN)?', '', rest).strip(' -')
        paren = re.search(r'\(([^)]+)\)', rest)
        area_txt = rest[:paren.start()].strip(' -') if paren else rest.split(' - ')[0]
        kind, note = kind_note(paren[1] if paren else '')
        a = AREA.get(fold(area_txt), 'all')
        if fold(area_txt) == 'examen completo':
            kind = kind if paren else 'Examen'
        if ien:
            y = c.split('-')[0]
            return d | {'s': 'ien', 'g': 'adm', 'c': y, 'k': int(y), 'a': 'all', 'p': p, 't': kind}
        return d | {'s': 'uni', 'g': 'adm', 'c': c, 'k': key, 'a': a, 'p': p, 't': kind, **({'n': note} if note else {})}

    raise SystemExit(f'Unparsed Drive file: {k["path"]} / {k["name"]}')


def main():
    if len(sys.argv) > 1:
        tree = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding='utf-8'))[ROOT_ID]
    else:
        tree = mat.walk(ROOT_ID, [])
    docs = [d for d in (parse(k) for k in tree if not k['folder']) if d]
    for d in docs:
        if d['s'] == 'ien' and d['g'] == 'sim' and not d.get('c'):
            d.pop('c', None)
    docs.sort(key=lambda d: (d['s'], d['g'], -d.get('k', 0), d.get('a', ''), d.get('p', ''), d.get('t', ''), d.get('n', ''), d.get('l', '')))
    data = {'source': f'https://drive.google.com/drive/folders/{ROOT_ID}', 'ien': f'https://drive.google.com/drive/folders/{IEN_ID}', 'docs': docs}
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(f'{len(docs)} docs -> {OUT.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
