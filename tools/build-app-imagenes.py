"""Imágenes de la app: portadas de libros y vistas de resúmenes, más ligeras que las originales.

    python tools/build-app-imagenes.py      (solo hace las que faltan)
"""
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from PIL import Image
import json

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'app/datos'


def small(job):
    src, dst, w, q = job
    im = Image.open(src).convert('RGB')
    if im.width > w:
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(dst, 'WEBP', quality=q, method=5)


if __name__ == '__main__':
    jobs = [(ROOT / f"biblioteca/universe/covers/{b['c']}-480.webp", OUT / f"libros/{b['id']}.webp", 480, 78) for b in json.loads((OUT / 'libros.json').read_text('utf8'))]
    jobs += [(ROOT / f"resumenes/thumbs/{r['id']}.webp", OUT / f"resumenes/{r['id']}.webp", 260, 46) for r in json.loads((OUT / 'resumenes/catalogo.json').read_text('utf8')) if r.get('p')]
    for d in ('libros', 'resumenes'):
        (OUT / d).mkdir(parents=True, exist_ok=True)
    todo = [j for j in jobs if not j[1].exists()]
    with ProcessPoolExecutor(4) as ex:
        list(ex.map(small, todo, chunksize=20))
    print(len(todo), 'nuevas,', sum(j[1].stat().st_size for j in jobs) // 1024, 'KB en total')
