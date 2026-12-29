"""Exámenes de la app: app/examenes.json con TODO lo que hay en las carpetas públicas de Drive.

    python tools/build-app-examenes.py            # recorre Drive (cerca de 1 min)
    python tools/build-app-examenes.py tree.json  # usa un recorrido ya guardado: {uni, cepre, ref0..ref3}
    python tools/build-app-examenes.py --test

Los índices de la página (examenesuni.json, examenes.json, reforzamientos.json) mandan en los nombres; lo que no está en ellos se nombra
a partir del archivo de Drive. Claves: i = id, c = ciclo, k = orden, t = qué es, a = área o curso, n = nota, p = academia o partes.
"""
import collections, concurrent.futures as cf, importlib.util, json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent


def tool(name):
    spec = importlib.util.spec_from_file_location(name.replace('-', '_'), ROOT / 'tools' / f'{name}.py')
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m


mat, uni, ref = tool('build-cepreuni-materials'), tool('build-examenesuni'), tool('build-cepreuni-reforzamientos')
load = lambda p: json.loads((ROOT / p).read_text(encoding='utf-8'))
FOLDER = [('1ra pc', '1pc'), ('2da pc', '2pc'), ('1er parcial', '1ep'), ('3ra pc', '3pc'), ('4ta pc', '4pc'), ('2do parcial', '2ep'), ('5ta pc', '5pc'), ('6ta pc', '6pc'), ('7ma pc', '7pc'), ('examen final', 'ef'), ('pruebas de seleccion', 'sel')]
SITE = {'examen-final': 'ef'}
AMAUTAS = {'896396425-Amauta-Fisica-1-Razonamiento-Verbal-1-Geometria': 'Física 1, razonamiento verbal 1 y geometría', '897793574-Razonamiento-Matematico-2-Amauta': 'Razonamiento matemático 2'}


def exam(name):
    """'2019-II - CLAVES CICLO PRE.pdf' -> {'c': '2019-2', 'k': 20192, 't': 'Claves'}"""
    f = uni.fold(re.sub(r'(\.pdf)+$', '', name, flags=re.I))
    ys = [(int(y), {'ii': 2, '2': 2, 'i': 1, '1': 1}.get(p, 0)) for y, p in re.findall(r'(?<!\d)((?:19|20)\d\d)(?:\s*-\s*(ii|i|2|1)(?![\w\d]))?', f)]
    sol, cla, rec = 'soluci' in f or 'resuelt' in f, 'claves' in f, 'reconstruido' in f
    kind = 'Solucionario' if sol else 'Claves' if cla else 'Examen'
    if re.search(r'\bmas (soluc|claves)|\+ soluc|examen-final-solucionario|final--soluc', f): kind = f'Examen y {kind.lower()}'
    if 'cepre' in f and rec and kind == 'Examen': kind = 'Reconstruido'
    o = {'t': kind}
    course = mat.course_of(name) if 'separado por temas' in f or re.search(r'\((trigonometria|algebra|fisica|quimica)', f) or 'problemas resueltos' in f else ''
    if course: o['a'] = course
    if 'separado por temas' in f: o['t'] = 'Por temas'
    if 'problemas resueltos' in f: o['t'] = 'Problemas resueltos'
    if 'parcial)' in f and sol: o['n'] = 'Parcial'
    lab = lambda y: f'{y[0]}-{y[1]}' if y[1] else str(y[0])
    if len(ys) > 1 and ys[0] != ys[-1]:
        o |= {'c': f'{lab(ys[0])} a {lab(ys[-1])}', 'k': 0}
        if o['t'] == 'Examen': o['t'] = 'Compilación'
    elif ys: o |= {'c': lab(ys[0]), 'k': ys[0][0] * 10 + ys[0][1]}
    else: o |= {'c': '', 'k': 0, 't': 'Compilación' if o['t'] == 'Examen' else o['t']}
    if 'superacademy' in f: o['n'] = 'SuperAcademy'
    if 'delta' in f: o['n'] = 'Editorial Delta'
    if 'otra forma' in f: o['n'] = 'Otra versión'
    if re.search(r'\(hd\)', f): o['n'] = 'HD'
    if 'negro' in f: o['n'] = 'En negro'
    if 'hecho con ia' in f: o['n'] = 'Hechas con IA'
    return o


def cepre(tree):
    alive, site, out = {x['id'] for x in tree}, load('cepreuni/examenes/examenes.json'), []
    seen = set()
    for s in site['sections']:
        for d in s['documents']:
            if d['id'] in alive: out.append({'s': SITE.get(s['id'], s['id']), 'i': d['id'], **exam(d['title'])}); seen.add(d['id'])
    for x in tree:
        if x['folder'] or x['id'] in seen or 'canal universe' in uni.fold(x['name']): continue
        sec = next((v for k, v in FOLDER if x['path'] and k in uni.fold(x['path'][0])), 'mix'); out.append({'s': sec, 'i': x['id'], **exam(x['name'])})
    n = collections.Counter()
    out.sort(key=lambda d: (-d['k'], d['t'], d.get('a', '')))
    for d in out:  # dos archivos que se verían iguales
        if d['s'] == 'sel' and d['t'] == 'Examen': d['t'] = 'Prueba de selección'
        sig = tuple(d.get(k) for k in 'sctan'); n[sig] += 1
        if n[sig] > 1: d['n'] = ', '.join(filter(None, [d.get('n'), f'Versión {n[sig]}']))
    return out


def one(x):  # archivos de admisión que el índice de la página todavía no conoce
    name, f = re.sub(r'(\.pdf)+$', '', x['name'], flags=re.I), uni.fold(x['name']); d = {'i': x['id']}
    if 'amautas' in uni.fold(' '.join(x['path'])):
        t = AMAUTAS.get(name) or name; return d | {'s': 'uni', 'g': 'tema', 'l': t[0] + t[1:].lower(), 'p': 'Amautas', 'k': 0}
    if 'solucionario uni 92' in f: return d | {'s': 'uni', 'g': 'adm', 'c': '1992', 'k': 1992, 'a': 'all', 'p': 'El Universo', 't': 'Solucionario'}
    if 'beca18' in f: return d | {'s': 'ien', 'g': 'sim', 'l': 'Beca 18: solucionario', 'c': '2027-1', 'k': 2027.1, 'p': 'Talento'}
    m = re.match(r'semana (\d+)', f)
    if m: return d | {'s': 'ien', 'g': 'sim', 'l': f'Examen semana {m[1]}', 'p': 'ASEUNI', 'k': 0}
    if f.startswith('sim. ien'): return d | {'s': 'ien', 'g': 'sim', 'l': 'Simulacro IEN, 5 de diciembre de 2026', 'p': 'UNI', 'k': 2026.9}
    m = re.match(r'(\d{4}) - examen ien uni \(aseuni parte (\d)\)', f)
    if m: return d | {'s': 'ien', 'g': 'adm', 'c': m[1], 'k': int(m[1]), 'a': 'all', 'p': 'ASEUNI', 't': 'Examen', 'n': f'Parte {m[2]}'}
    return uni.parse(x)


def main(arg):
    if arg: T = json.loads(pathlib.Path(arg).read_text(encoding='utf-8'))
    else:
        roots = {'uni': uni.ROOT_ID, 'cepre': load('cepreuni/examenes/examenes.json')['source'].split('/')[-1], **{f'ref{n}': r for n, (r, _) in enumerate(ref.ROOTS)}}
        with cf.ThreadPoolExecutor(3) as ex: T = dict(zip(roots, ex.map(lambda f: mat.walk(f, []), roots.values())))
    known = {d['i']: d for d in load('examenesuni/examenesuni.json')['docs']}
    adm = [known.get(x['id']) or one(x) for x in T['uni'] if not x['folder']]
    refs = ref.build([T[f'ref{n}'] for n in range(len(ref.ROOTS))])
    second = {x['id'] for n in range(len(ref.ROOTS)) for x in T[f'ref{n}'] if '(2do)' in x['name']}
    refs = [d | {'n': 'Segunda versión'} if d['i'] in second and not d.get('n') else d for d in refs]
    out = {'cepre': cepre(T['cepre']), 'adm': sorted(adm, key=lambda d: -d.get('k', 0)), 'ref': refs}
    used = {d['i'] for d in out['cepre']}
    assert len(used) == len(out['cepre']) and all(d and d.get('p') for d in adm)
    (ROOT / 'app/examenes.json').write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print({k: len(v) for k, v in out.items()}, dict(collections.Counter(d['s'] for d in out['cepre'])))


def test():
    assert exam('2019-II - CLAVES CICLO PRE.pdf') == {'t': 'Claves', 'c': '2019-2', 'k': 20192}
    assert exam('2015-1 AL 2020-1 (MÁS SOLUCIONARIO)') == {'t': 'Examen y solucionario', 'c': '2015-1 a 2020-1', 'k': 0}
    assert exam('2EP 2027-1.pdf') == {'t': 'Examen', 'c': '2027-1', 'k': 20271}
    assert exam('6PC CEPREUNI 2026-1 — Reconstruido')['t'] == 'Reconstruido'
    assert exam('354985109-CepreUNI-Examen-Final-2016-II.pdf')['c'] == '2016-2'
    print('examenes ok')


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); test() if '--test' in sys.argv else main(sys.argv[1] if len(sys.argv) > 1 else None)
