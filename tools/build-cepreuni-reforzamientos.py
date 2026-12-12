"""Rebuilds cepreuni/examenes/reforzamientos.json from the public Drive folders of reforzamientos and repasos.

    python tools/build-cepreuni-reforzamientos.py            # crawls Drive (public embeddedfolderview)
    python tools/build-cepreuni-reforzamientos.py tree.json  # reuse a saved crawl

Each file is filed under the evaluation (1PC…EF) found in its folder path or name. Loose photos of one folder
(«Página 1», «Pizarra 2», IMG-….jpg) become one document with several pages.
Doc keys: i=drive id, e=evaluation, c=course, y=cycle, k=sort key, t=tags, n=note, p=page ids (photos only).
To add a folder: append it to ROOTS (cycle = default cycle for names without one) and re-run.
"""
import importlib.util, json, pathlib, re, sys, unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'cepreuni' / 'examenes' / 'reforzamientos.json'
ROOTS = [  # (drive id, default cycle); «Repasos en general» already contains the 3PC folder
    ('1T5Q3uUp5pOdMnixtFlLZwrTQThh2somn', '2027-1'),
    ('1y_SIUCYzl7QtVmoXzOPcIibpVnoBi27W', '2026-2'),
    ('1AdlXRN5c4XEkaRiRW5NQaA8SkISsoIiz', '2026-1'),
    ('18DQwzIlTjVZqR9PlYUlgDGVIyMWHTYkL', ''),
]

spec = importlib.util.spec_from_file_location('mat', ROOT / 'tools' / 'build-cepreuni-materials.py')
mat = importlib.util.module_from_spec(spec); spec.loader.exec_module(mat)


def fold(s):  # also turns _ and - into spaces so «REPASO_2_6PC» and «repaso-final-de-algebra» match word patterns
    return re.sub(r'[_-]+', ' ', unicodedata.normalize('NFD', s).encode('ascii', 'ignore').decode().lower())


# Evaluation patterns, checked on the folded text (most specific first).
EVALS = [
    ('examen-final', r'ex(amen)?[ _-]*final|repaso final|repaso ef|\bef\b|final de algebra|semantico.*final'),
    ('2ep', r'\b2(da|do)? ?ep\b|2do parcial|parcial ii'),
    ('1ep', r'\b1(er|ra)? ?ep\b|1er parcial|1er examen parcial|actualidad.*1er examen'),
    ('1pc', r'\b1(ra|\.a)? ?pc\b|1ra practica'),
    ('2pc', r'\b2(da|\.a)? ?pc\b|2\.a calificada'),
    ('3pc', r'\b3(ra)? ?pc\b|3ra ?pc|3ra practica'),
    ('4pc', r'\b4(ta)? ?pc\b|4tapc'),
    ('5pc', r'\b5(ta)? ?pc\b'),
    ('6pc', r'\b6(ta)? ?pc\b'),
    ('7pc', r'\b7(ma)? ?pc\b'),
]
# Weeks each evaluation covers (same data as /cepreuni); used for per-session material («SESIÓN 15,1»).
WEEKS = {'1pc': (1, 2), '2pc': (3, 6), '1ep': (7, 7), '3pc': (8, 9), '4pc': (10, 11), '2ep': (12, 13), '5pc': (15, 16), '6pc': (17, 18), '7pc': (19, 20)}
COURSES = [('Aritmética', 'aritmetica'), ('Álgebra', 'algebra'), ('Geometría', 'geometria'), ('Trigonometría', 'trigonometria'),
           ('Física', 'fisica'), ('Química', 'quimica'), ('Razonamiento matemático', 'raz'), ('Matemática', 'matematica'),
           ('Lenguaje', 'lenguaje'), ('Literatura', 'literatura'), ('Historia', 'historia'), ('Filosofía', 'filosofia'),
           ('Economía', 'economia'), ('Inglés', 'ingles'), ('Humanidades', 'humanidades')]
PHOTO = re.compile(r'^(\((?P<part>[^)]+)\) )?(?P<kind>p[aá]gina|pizarra|solucionario) \d+( \(claves\))?$|^img-\d+-wa\d+\.jpe?g$', re.I)
ROMAN = {'I': '1', 'II': '2'}


def eval_of(text):
    f = fold(text)
    for k, rx in EVALS:
        if re.search(rx, f):
            return k
    m = re.search(r'sesion (\d+)[,.]\d|adicional (\d+)\.\d', f)
    if m:
        w = int(m[1] or m[2])
        return next((k for k, (a, b) in WEEKS.items() if a <= w <= b), '')
    return ''


def course_of(text):
    f = fold(text)
    return next((c for c, k in COURSES if k in f), '')


def cycle_of(text):
    text = text.replace('_', ' ')
    m = re.search(r'(20\d\d) ?- ?(II|I|2|1)\b', text, re.I) or re.search(r'(20\d\d) (II|I|2|1)\b', text, re.I) or re.search(r'\b(\d\d)-(2|1)\b', text)
    if not m:
        return ''
    y = m[1] if len(m[1]) == 4 else '20' + m[1]
    return f'{y}-{ROMAN.get(m[2].upper(), m[2])}'


def tags_of(name):
    f, t = fold(name), []
    if 'solucion' in f or 'resolucion' in f or '+ solucionario' in f: t.append('Solucionario')
    if 'fijas' in f: t.append('Fijas')
    if re.search(r'\bpizarra\b', f): t.append('Pizarra')
    if 'claves' in f and 'sin claves' not in f: t.append('Claves')
    if 'formulario' in f: t.append('Formulario')
    if re.search(r'\(primer[ao]?\)', f): t.append('1.º')
    if re.search(r'\(2do\)|2do reforzamiento|\(segund[ao]\)', f): t.append('2.º')
    if re.search(r'3er reforzamiento', f): t.append('3.º')
    return t


NOISE = re.compile(r'\.(pdf|png|jpe?g)$|^copia de |^\d{6,}-|@\w+', re.I)


def note_of(name, folder, course):
    """Topic or author left after removing what the card already shows (course, evaluation, cycle, boilerplate)."""
    if folder.startswith('MATERIAL ADICIONAL 1EP') and ' - ' in name:  # «Física - Cinemática - Jorge Ayala - 15-04-25.pdf»
        parts = [p.strip() for p in NOISE.sub('', name).split(' - ')[1:] if not re.fullmatch(r'[\d-]+', p.strip())]
        return ' · '.join(parts)
    if 'TRIGONOMETRÍA 2026-2' in folder:  # «MATERIAL ADICIONAL 3.1 - …», «EJERCICIOS ADICIONALES SESIÓN 15,1 …»
        m = re.search(r'(SESIÓN|ADICIONAL) (\d+[,.]\d)', name)
        if m: return f'Sesión {m[2].replace(",", ".")}'
    if not course:
        t = TITLES.get(fold(NOISE.sub('', name)).strip())
        return t or re.sub(r'\s+', ' ', re.sub(r'[_-]+', ' ', NOISE.sub('', name))).strip().capitalize()
    if ' — ' in name:  # «CEPREUNI — Química — Práctica — Nomenclatura a Masa Equivalente.pdf»
        parts = [x.strip() for x in NOISE.sub('', name).split(' — ') if not course_of(x) and not re.search(r'cepreuni|repaso|fijas', fold(x))]
        if parts: return ' · '.join(parts)
    f = fold(name)
    return next((n for k, n in NOTES if k in f), '')


NOTES = [  # (piece of the folded file name, note) for files that would look alike on the page
    ('super repaso 2do parcial (1)', 'Super repaso (1)'), ('super repaso 2do parcial (2)', 'Super repaso (2)'),
    ('repaso quimica 2 2ep', 'Repaso 2'), ('repaso quimica 3 2ep', 'Repaso 3'), ('repaso quimica 2ep', 'Repaso 1'),
    ('repaso filosofia', 'Repaso'), ('repaso 4tapc', 'Repaso'), ('pochita', 'Pochita'), ('simulacro', 'Simulacro'),
    ('13 al 18', 'Preguntas 13–18'), ('19 al 24', 'Preguntas 19–24'), ('1 al 5', 'Preguntas 1–5'),
    ('bex and sebs', 'Bex y Sebs'), ('magdi y arj', 'Magdi y Arj'), ('verbo correcto', 'Verbo correcto, pregunta 39'),
    ('repaso i  7ma', 'Repaso I'), ('repaso ii 7ma', 'Repaso II'), ('seminario repaso', 'Seminario'),
    ('problemas resueltos', 'Problemas resueltos'), ('problemas repaso ef', 'Problemas de repaso'), ('calcuniza', 'CalcUNIza'),
    ('identidadestrigon', 'Identidades'), ('enunciados', 'Enunciados'), ('sin claves', 'Sin claves'),
    ('fisica   reforzamiento 3ra pc', 'Otra versión'), ('(quimica) reforzamiento 3ra pc', 'Otra versión'),
    ('sesion fisica repaso', 'Sesiones 1 y 2'), ('solucionario reforzamiento 2ep', 'De las fijas'), ('repaso 2 6pc', 'Repaso 2'), ('repaso final de algebra', 'Repaso final'),
]


TITLES = {  # file names too rough to show as they are
    'repaso examen final cepre uni 2012 ii ordenado 1': 'Repaso examen final 2012-II',
    'repaso general cepre uni pdf': 'Repaso general CEPRE-UNI',
    'repaso semantico antonimia examen final cepre uni': 'Repaso semántico: antonimia',
    'repaso final 2022 1 cepre': 'Repaso final 2022-1',
    '02 repaso uni 2025 ii el muro de luchin': 'Repaso UNI 2025-II · El muro de Luchín',
    'fijas actualidad universe   1er examen parcial': 'Fijas de actualidad',
    '1ra practica calificada by  universe': '1.ª práctica calificada · UNIverse',
    'examen final repaso   universe (criss)': 'Repaso examen final · UNIverse',
    'gm01 rep03   maraton 3ra practica calificada cepreuni  aldo baldera': 'Maratón 3.ª PC · Aldo Baldera',
    'repaso 3ra pc cepreuni': 'Repaso 3.ª PC',
    'repaso 2da pc   universe': 'Repaso 2.ª PC · UNIverse',
    'identidadestrigon': 'Identidades trigonométricas',
    'dossier 2026 2 (1 de agosto)': 'Dossier 2026-2 (1 de agosto)',
}


def build(tree):
    groups, docs = {}, []
    for (root, cyc), files in zip(ROOTS, tree):
        for f in files:
            if f['folder']:
                continue
            folder = ' / '.join(f['path'])
            here = f['path'][-1] if f['path'] else ''
            m = PHOTO.match(f['name'])
            if m:  # one document per folder (and per «(Parte II)» / «Pizarra» run)
                key = (folder, (m['part'] or ''), fold(m['kind'] or 'img'))
                g = groups.get(key)
                if not g:
                    g = groups[key] = dict(folder=folder, here=here, name=f'{here} {m["part"] or ""} {m["kind"] or ""}', pages=[], cyc=cyc)
                    docs.append(g)
                g['pages'].append((f['name'], f['id']))
                continue
            docs.append(dict(folder=folder, here=here, name=f['name'], id=f['id'], cyc=cyc))
    out, seen = [], set()
    for d in docs:
        text = f"{d['folder']} {d['name']}"
        e = eval_of(d['name']) or eval_of(d['folder'])
        c = course_of(d['name']) or course_of(d['here'])
        y = cycle_of(d['name']) or cycle_of(d['here']) or d['cyc']
        if 'pages' in d:
            pages = [i for _, i in sorted(d['pages'], key=lambda p: [int(n) if n.isdigit() else n for n in re.split(r'(\d+)', p[0])])]
            r = {'i': pages[0], 'p': pages} if len(pages) > 1 else {'i': pages[0]}
            name = d['name']
        else:
            r, name = {'i': d['id']}, d['name']
        t = tags_of(d['name'] + ' ' + ' '.join(n for n, _ in d.get('pages', [])))
        roman = re.search(r'\b(II|I) \d', d['here']) if 'pages' in d else None  # «Física II 6ta PC»
        if roman: t.append(f'Parte {roman[1]}')
        part = re.search(r'\(Parte ([IV]+)\)', d['name'] + ' '.join(n for n, _ in d.get('pages', [])))
        if part: t.append(f'Parte {part[1]}')
        n = note_of(d['name'], d['folder'], c)
        r |= {'e': e or 'extra', 'c': c, 'y': y}
        if t: r['t'] = t
        if n: r['n'] = n
        # The same reforzamiento lives in its cycle folder and in «3PC - REPASOS CEPREUNI»: keep the first copy.
        dup = (r['e'], re.sub(r'\W+', '', fold(re.sub(r'\.pdf$', '', name))))
        if dup in seen:
            continue
        seen.add(dup)
        y_key = int(y.replace('-', '')) if y else 0
        r['k'] = y_key
        out.append(r)
    # Files that still look alike on the page (same test, course, cycle, tags and note) get a running number.
    sig = {}
    for r in out:
        s_ = (r['e'], r['c'], r['y'], tuple(r.get('t', [])), r.get('n', ''))
        sig[s_] = sig.get(s_, 0) + 1
        if sig[s_] > 1:
            r['n'] = f"{r.get('n', '')} · {sig[s_]}".lstrip(' ·') if r.get('n') else f'Versión {sig[s_]}'
    order = [c for c, _ in COURSES]
    out.sort(key=lambda r: (-r['k'], order.index(r['c']) if r['c'] in order else 99, r.get('n', ''), r.get('t', [])))
    return out


def main():
    if len(sys.argv) > 1:
        tree = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding='utf-8'))
    else:
        tree = [mat.walk(fid, []) for fid, _ in ROOTS]
    docs = build(tree)
    data = {'sources': [f'https://drive.google.com/drive/folders/{fid}' for fid, _ in ROOTS], 'docs': docs}
    OUT.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    by = {}
    for d in docs:
        by[d['e']] = by.get(d['e'], 0) + 1
    print(len(docs), 'docs', by)


if __name__ == '__main__':
    main()
