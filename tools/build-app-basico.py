"""Arma app/basico.json (PPT, libros y exámenes del ciclo Básico) desde universe-ui/data/drive-index.json.

    python tools/build-app-basico.py

Mismos campos que los materiales Pre: i=id de Drive, t=título, c=curso, k=tipo, w=semana, p=parte.
"""
import importlib.util, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.dont_write_bytecode = True
spec = importlib.util.spec_from_file_location('m', ROOT / 'tools/build-cepreuni-materials.py')
m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
fold = m.fold


FIX = [(r'(?i)\bprporciones\b', 'proporciones'), (r'(?i)circunferancia', 'Circunferencia'), (r'(?i)discoradntes', 'discordantes'), (r'(?i)\bfguras\b', 'figuras'), (r'(?i)\bfiiguras\b', 'Figuras'), (r'à', 'á'), (r'ù', 'ú'),
       (r'\b(i{2,3}|iv|vi{0,3}|ix)\b(?=$|[,\s])', lambda x: x[0].upper()), (r'(?<=\w )i$', 'I'), (r'(?i)(?<=[. ])i{2,3}$', lambda x: x[0].upper()), (r'^Sma la asc$', 'SMA, LA, ASC'), (r'\s*—\s*', ', '), (r'(?<=ngulo)Teor[ií]a B[aá]sico$', ''), (r'\bpc\b', 'PC'), (r'\brm\b', 'RM')]


def tidy(raw, course):
    t = m.clean(raw, course)
    t = re.sub(r'(?i)[\s\-–—]*\b(?:ciclo\s+)?(?:b[aá]sico|bas)\b(?:\s+cepreuni)?(?:\s*20\d\d)?(?:\s*-\s*(?:i{1,2}|[12])\b)?|\s*20\d\d\s*-\s*(?:i{1,2}|[12])\b|\s*\bteor[ií]a\b(?=\s*$)', '', t)
    t = re.sub(r'(?i)^\s*(?:semana|sem)\s*\d+\s*[-–:.]*\s*|^\s*rm\s+(?=\w)', '', t)
    t = re.sub(r'(?i)^\s*(?:semana|sem)\s*\d+\s*[-–:.]*\s*|^\s*rm\s+(?=\w)', '', t).strip(' -–—·.,')
    t = re.sub(r'^\d\s+(?=[A-Za-zÁ-ú])|(?i:[\s-]*(?:teor[ií]a|enunciado|resoluci[oòó]n|clase|listo|ok|tarde))+$', '', t).strip(' -–—·.,')
    t = m.sentence(t)
    for a, b in FIX:
        t = re.sub(a, b, t)
    return t if len(t) > 2 else ''


def main():
    d = json.loads((ROOT / 'universe-ui/data/drive-index.json').read_text(encoding='utf-8'))
    out, exams, seen = {}, [], set()
    for f in d['files']:
        raw, i, path = f[0], f[1], d['paths'][f[2]]
        low = fold(path)
        if 'cepreuni' not in low or 'basico' not in low:
            continue
        dirs = [fold(x) for x in path.split(' › ')]
        if 'examenes ciclo basico' in low:
            s = re.match(r'\D*(\d)\w+ evaluacion', dirs[-1])
            y = re.search(r'20\d\d-\d', raw)
            exams.append({'i': i, 's': int(s[1]) if s else 0, 'c': y[0] if y else 'Otros', 't': 'Solucionario' if 'solucionario' in fold(raw) else 'Modelo oficial' if 'modelo' in fold(raw) else 'Examen'})
            continue
        y = next((x[0] for x in (re.search(r'20\d\d-\d', p) for p in dirs if 'basico' in p) if x), None)  # la primera carpeta manda
        if not y or i in seen:
            continue
        seen.add(i)
        name, leaf = fold(raw), dirs[-1]
        rm = re.search(r'\brm\b|r\.m\b|raz\. ?mat|razonamiento matem|suficiencia|figuras|rutas', name + ' ' + leaf)
        course = 'Razonamiento Matemático' if rm else 'Razonamiento Verbal' if re.search(r'\| r\.v', leaf) else m.course_of(raw, leaf)
        if course == 'General' and 'ppts cepreuni basico 2025' in leaf or 'ppts cepreuni basico 2026-1' in leaf and course == 'General':
            course = 'Geometría'  # esa carpeta del archivo solo guarda sesiones de Geometría
        k = ('resultado' if 'resultado' in name else 'info' if re.search(r'silabo|cronograma|horario', name) else 'repaso' if 'repaso' in name else 'solucionario' if re.search(r'soluci|resoluci|claves', name)
             else 'problemas' if re.search(r'enunciado|problema', name) else 'libro' if re.search(r'libro|material de estudio', name) else 'clase')
        ext, n = m.ext_of(raw), re.search(r'(\d)\s*(?:da|ra|pc|\.)?\s*(?:pc|.? evaluacion)', name)
        t = ('Prueba de selección' if 'psel' in name else f'{n[1]}.ª evaluación' if n else 'Resultados') if k == 'resultado' else 'Cronograma' if 'cronograma' in name and course == 'General' else 'Horario de clases' if 'horario' in name else tidy(raw, course) or course
        it = {'i': i, 'c': 'General' if k == 'resultado' else course, 'k': k, 't': t}
        w = m.week_of(raw) if k not in ('resultado', 'info', 'repaso', 'libro') else None
        if w:
            it['w'] = w
        if ext in m.SHOWN_EXT:
            it['x'] = ext
        out.setdefault(y, []).append(it)
    res = {'courses': m.COURSES, 'cycles': dict(sorted(out.items(), reverse=True)), 'exams': exams}
    assert sum(map(len, out.values())) > 400 and len(exams) > 40
    (ROOT / 'app/basico.json').write_text(json.dumps(res, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    for y, l in res['cycles'].items():
        print(y, len(l))


main()
