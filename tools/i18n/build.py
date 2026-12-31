"""Genera assets/i18n/<idioma>.json desde tools/i18n/*.tsv (columnas separadas por «|»: es y siete idiomas).
El chino tradicional sale del simplificado con el ICU de Windows. Uso: python -X utf8 tools/i18n/build.py"""
import ctypes, json, re, sys
from collections import Counter
from ctypes import byref, c_int, c_void_p, create_unicode_buffer
from pathlib import Path

HERE = Path(__file__).parent
OUT = HERE.parent.parent / 'assets' / 'i18n'
COLS = ['es', 'en', 'pt', 'de', 'fr', 'it', 'ja', 'zh']
MARK = re.compile(r'#|\{\d?\}')


def traditional():
    icu, err = ctypes.WinDLL('icu.dll'), c_int(0)  # shortcut: solo Windows 10+; en otro sistema usar OpenCC
    icu.utrans_openU.restype = c_void_p
    tr = icu.utrans_openU(create_unicode_buffer('Hans-Hant'), -1, 0, None, 0, None, byref(err))
    assert err.value <= 0, f'ICU {err.value}'

    def conv(s):
        cap = len(s) * 2 + 16
        buf, n, lim, e = create_unicode_buffer(s, cap), c_int(-1), c_int(len(s)), c_int(0)
        icu.utrans_transUChars(c_void_p(tr), buf, byref(n), cap, 0, byref(lim), byref(e))
        assert e.value <= 0, f'ICU {e.value}: {s}'
        return buf.value
    return conv


def marks(key, out):
    """¿La traducción usa cada hueco de la clave exactamente una vez?"""
    n, i, used = len(MARK.findall(key)), 0, []
    for m in MARK.findall(out):
        if m[1:-1].isdigit():
            used.append(int(m[1:-1]))
        else:
            i += 1
            used.append(i)
    return Counter(used) == Counter(range(1, n + 1))


rows, bad = {}, []
for f in sorted(HERE.glob('*.tsv')):
    for n, line in enumerate(f.read_text(encoding='utf8').splitlines()[1:], 2):
        if not line.strip():
            continue
        c, at = line.split('|'), f'{f.name}:{n}'
        if len(c) != len(COLS) or not all(x.strip() for x in c):
            bad.append(f'{at} columnas: {line[:60]}')
            continue
        if c[0] in rows and rows[c[0]] != c[1:]:
            bad.append(f'{at} repetida con otra traducción: {c[0]}')
        bad += [f'{at} huecos en {lang}: {t}' for lang, t in zip(COLS[1:], c[1:]) if not marks(c[0], t)]
        rows[c[0]] = c[1:]
if bad:
    sys.exit('\n'.join(bad))

OUT.mkdir(parents=True, exist_ok=True)
dicts = {lang: {k: v[i] for k, v in rows.items()} for i, lang in enumerate(COLS[1:])}
hant = traditional()
dicts['zh-TW'] = {k: hant(v).replace('准則', '準則') for k, v in dicts['zh'].items()}
for lang, d in dicts.items():
    (OUT / f'{lang}.json').write_text(json.dumps(d, ensure_ascii=False, separators=(',', ':')), encoding='utf8', newline='\n')
print(len(rows), 'frases,', len(dicts), 'idiomas')
