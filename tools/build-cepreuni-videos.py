"""Builds cepreuni/materialespre/videos-<ciclo>.json from the class videos of youtube.com/@bastet1490.

    python -m pip install yt-dlp
    python tools/build-cepreuni-videos.py                  # reads the channel
    python tools/build-cepreuni-videos.py channel.json     # reuse `yt-dlp --flat-playlist -J` output

Only titles that name the cycle ("CEPRE UNI 2022-2 | FÍSICA | TEMA | SEMANA 6 (parte 2)") are used.
Item keys: i=YouTube id, t=topic, c=course, w=week, p=part, s=seconds.
"""
import importlib.util, json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CHANNEL = 'https://www.youtube.com/@bastet1490/videos'
CYCLES = ['2022-2']
spec = importlib.util.spec_from_file_location('materials', ROOT / 'tools/build-cepreuni-materials.py')
mat = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mat)  # same course names and order as the materials


def entries(path=None):
    if path:
        return json.load(open(path, encoding='utf-8'))['entries']
    out = subprocess.run([sys.executable, '-m', 'yt_dlp', '--flat-playlist', '-J', '--extractor-args', 'youtube:lang=es', CHANNEL],
                         capture_output=True, text=True, encoding='utf-8', check=True).stdout
    return json.loads(out)['entries']


def topic(title, course):
    parts = [p.strip() for p in title.split('|')[1:]]
    keys = next((k for c, k in mat.COURSE_KEYS if c == course), ())
    keep = [p for p in parts if p and not re.search(r'(?<![a-z])sem(?:ana)?\s*\d', p, re.I) and not (keys and mat.fold(p).startswith(keys))
            and mat.fold(p) not in ('raz. verbal',)]
    t = ' · '.join(keep).strip()
    if t.isupper():  # "NÚMEROS PRIMOS II" -> "Números primos II"
        t = re.sub(r'(?<![\w])([ivx]{1,5})(?![\w])', lambda m: m[1].upper(), t[:1].upper() + t[1:].lower())
    return t


def build(es, cyc):
    items = []
    for e in es:
        title = re.sub(r'\s+', ' ', e['title'])
        if not re.match(rf'C?CEPRE ?UNI {cyc}\b', title):  # a few titles say "CEPREUNI" / "CCEPRE UNI"
            continue
        f = mat.fold(title)
        w = re.search(r'sem(?:ana)?\s*(\d+)', f)
        p = re.search(r'parte\s*(\d+)', f)
        course = mat.course_of(title.split('|', 1)[1] if '|' in title else title)
        items.append({'i': e['id'], 't': topic(title, course), 'c': course, 'w': int(w[1]) if w else None,
                      'p': p[1] if p else None, 's': int(e.get('duration') or 0)})
    # untitled videos ("FÍSICA SEMANA 6 (parte 2)") take the topic of that week's slides
    slides = {}
    for m in json.load(open(ROOT / 'cepreuni/materialespre' / f'materiales-{cyc}.json', encoding='utf-8'))['items']:
        if m['k'] == 'clase' and m.get('w'):
            slides.setdefault((m['c'], m['w'], m.get('p')), m['t'])
            slides.setdefault((m['c'], m['w'], None), m['t'])
    for it in items:
        if not it['t']:
            it['t'] = slides.get((it['c'], it['w'], it['p'])) or slides.get((it['c'], it['w'], None)) or f"Semana {it['w']}"
    order = {c: n for n, c in enumerate(mat.COURSES)}
    items.sort(key=lambda a: (order[a['c']], a['w'] or 99, a['p'] or ''))
    assert all(it['c'] != 'General' for it in items), [it for it in items if it['c'] == 'General'][:3]
    return items


if __name__ == '__main__':
    es = entries(sys.argv[1] if len(sys.argv) > 1 else None)
    for cyc in CYCLES:
        items = build(es, cyc)
        dest = ROOT / 'cepreuni/materialespre' / f'videos-{cyc}.json'
        dest.write_text(json.dumps({'cycle': cyc, 'items': items}, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
        print(cyc, len(items), 'videos ->', dest.name)
