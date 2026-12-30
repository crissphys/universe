"""La imagen que acompaña a cada enlace de reto → app/previa/<examen>/<prueba>/<n>.png, todo.png y propia.png
   node tools/app-dev.mjs &   python tools/build-app-previas.py [parte de partes] [solo un examen]
   Hace solo las que faltan: al subir un simulacro nuevo basta con volver a correrlo. Necesita playwright y pillow."""
import io, sys, pathlib
from PIL import Image
from playwright.sync_api import sync_playwright
OUT = pathlib.Path(__file__).resolve().parent.parent / 'app' / 'previa'; I, N = (int(sys.argv[1]), int(sys.argv[2])) if len(sys.argv) > 2 else (0, 1); SOLO = sys.argv[3] if len(sys.argv) > 3 else ''
CSS = """#pv{position:fixed;inset:0;z-index:99;width:1000px;height:524px;overflow:hidden;background:#fff;color:#08080a;font-family:Gabarito,sans-serif;--bg:#fff;--surface:#fff;--surface-2:#eee;--fg:#08080a;--fg-2:#333;--line-2:#999;--mark:#5a2fc4;--tone:#b9a0ff}
#pv *{animation:none!important}#pv .h{display:flex;align-items:center;gap:20px;height:104px;padding:0 34px;background:#08080a;color:#fff}#pv .h p{flex:1;min-width:0;margin:0;font-size:33px;font-weight:700;line-height:1.08;letter-spacing:-.01em}#pv .h small{display:block;font-size:26px;font-weight:500}#pv .h i{padding:0 22px;border-radius:22px;background:#b9a0ff;color:#08080a;font-size:44px;font-weight:800;font-style:normal;line-height:68px}#pv .h svg{width:46px;height:51px;fill:#fff}
#pv .c{position:absolute;inset:104px 0 0;padding:24px 34px;overflow:hidden}#pv .rt-q{padding:0;font-size:var(--s);--g:calc(var(--s)*9)}#pv.dos .rt-q{display:grid;grid-template-columns:1fr 360px;column-gap:30px}#pv .lado{display:grid;align-content:start;gap:14px;--g:calc(370px/var(--k))}#pv .lado .sx-fig{margin:0}#pv.cut .c::after{content:"";position:absolute;inset:auto 0 0;height:120px;background:linear-gradient(#fff0,#fff)}
#pv .s{display:flex;gap:70px;padding:16px 0 26px}#pv .s p{margin:0;font-size:32px;font-weight:600}#pv .s b{display:block;font-size:150px;font-weight:800;line-height:.9;letter-spacing:-.05em}#pv ul{display:flex;flex-wrap:wrap;gap:12px;margin:0;padding:0;list-style:none}#pv li.k{padding:8px 22px;border-radius:26px;background:#ececea;font-size:29px;font-weight:600}#pv .k b{color:#5a2fc4}#pv .q{padding-top:40px;font-size:92px;font-weight:800;line-height:1;letter-spacing:-.03em}"""
JS = """async()=>{const [{EXAMS},R,E,L]=await Promise.all(['datos/simulacros.js','rendir.js','enviar.js','enlace.js'].map(x=>import('/app/'+x)));const p=document.body.appendChild(Object.assign(document.createElement('div'),{id:'pv'}));p.className='rt';
 const U='<svg viewBox="0 0 89.5 99"><path d="M0 0H24.5V60A20.25 18 0 0 0 65 60V28L63.5 26L35 37.5L64 .5H89.5V61A44.75 38 0 0 1 0 61Z"/></svg>',esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;'),head=(x,n)=>`<div class="h">${U}<p>${esc(x[0])}${x[1]?`<small>${esc(x[1])}</small>`:''}</p>${n?`<i>${n}</i>`:''}</div>`;
 window.lista=EXAMS.flatMap(e=>e.tests.map(t=>[e.id,t.id,t.count]));window.propia=()=>{p.className='rt';p.innerHTML=head(['UNIverse'])+'<div class="c"><p class="q">Te retaron con una pregunta</p></div>'};
 window.todo=async(a,b)=>{const e=EXAMS.find(x=>x.id===a),t=e.tests.find(x=>x.id===b),d=await R.load(e,t),m=[...d.sections.reduce((o,[s,x,y,g])=>o.set(g||s,(o.get(g||s)||0)+y-x+1),new Map)];p.className='rt';p.innerHTML=head(L.examen(e,t))+`<div class="c"><div class="s"><p><b>${t.count}</b>preguntas</p><p><b>${String(t.minutes/60).replace('.',',')}</b>${t.minutes===60?'hora':'horas'}</p></div><ul>${m.slice(0,8).map(([s,k])=>`<li class="k">${esc(s)} <b>${k}</b></li>`).join('')}</ul></div>`;await document.fonts.ready};
 window.una=async(a,b,n)=>{const e=EXAMS.find(x=>x.id===a),t=e.tests.find(x=>x.id===b),d=await R.load(e,t),q=R.whole(d,n-1);p.className='rt';p.innerHTML=head(L.examen(e,t),n)+`<div class="c"><div class="r rt-q">${q.h}${E.alternativas(q)}</div></div>`;const c=p.querySelector('.c'),r=p.querySelector('.rt-q');const f=[...r.querySelectorAll('.sx-fig')];if(f.length){const a=document.createElement('div'),b=document.createElement('div');b.className='lado';b.style.setProperty('--k',f.length);a.append(...r.childNodes);b.append(...f);r.append(a,b);p.classList.add('dos')}await R.draw(r,[d]);await document.fonts.ready;
  for(const s of [40,37,34,31,28,25]){p.style.setProperty('--s',s+'px');E.cabe(r);if(r.getBoundingClientRect().height<=c.clientHeight-44)return}p.classList.add('cut');p.style.setProperty('--s','30px');E.cabe(r)}}"""
def guarda(g, f):
    f.parent.mkdir(parents=True, exist_ok=True); im = Image.open(io.BytesIO(g.screenshot(clip={'x': 0, 'y': 0, 'width': 1000, 'height': 524}))).convert('RGB'); im.quantize(32, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).save(f, optimize=True)
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_context(viewport={'width': 1000, 'height': 524}, reduced_motion='reduce', service_workers='block', color_scheme='light').new_page()
    g.goto('http://localhost:5690/app/#duelo'); g.wait_for_timeout(800); g.evaluate("document.documentElement.dataset.theme='light'"); g.add_style_tag(content=CSS); g.evaluate(JS); hechas = 0
    if not I and not (OUT / 'propia.png').exists(): g.evaluate('propia()'); guarda(g, OUT / 'propia.png')
    for k, (e, t, n) in enumerate(g.evaluate('lista')):
        if k % N != I or SOLO and e != SOLO: continue
        for i in ['todo', *range(1, n + 1)]:
            f = OUT / e / t / f'{i}.png'
            if f.exists(): continue
            g.evaluate('([a,b,n])=>n==="todo"?todo(a,b):una(a,b,n)', [e, t, i]); guarda(g, f); hechas += 1
    print('hechas', hechas); b.close()
