"""Validate P/Q order and extract keys and vector figures for the native simulator.

Usage: python tools/import-cepre-intensivo-pc1.py [directory containing the 3 PDFs]
The solution PDF is read only to extract its answer table; developments are not exported.
"""
from pathlib import Path
import base64, hashlib, json, re, sys
import pymupdf as fitz
sys.stdout.reconfigure(encoding='utf-8')

root = Path(__file__).resolve().parents[1]
source_dir = Path(sys.argv[1]) if len(sys.argv)>1 else Path.home()/'Downloads'
out = root/'simulacrosuni/data/intensivo-2027-1'
out.mkdir(parents=True,exist_ok=True)
solution_file=source_dir/'Solucionario Completo 1PC CEPRE-UNI 2027-1.pdf'
solution_doc=fitz.open(solution_file)
source_keys={int(n):letter for n,letter in re.findall(r'\b(\d{1,2})\s+([A-E])\b',solution_doc[-1].get_text(sort=True))}
assert sorted(source_keys)==list(range(1,53)), 'Incomplete source key table'
keys=dict(source_keys)
# The supplied development says 144, but labels it A. Both booklets put 144 at E.
keys[4]='E'
banks={}
raw={}
source_hashes={solution_file.name:hashlib.sha256(solution_file.read_bytes()).hexdigest()}
for variant in ['P','Q']:
    source=source_dir/f'1PC INTENSIVO 2027-1 ({variant}).pdf'
    doc=fitz.open(source)
    source_hashes[source.name]=hashlib.sha256(source.read_bytes()).hexdigest()
    sections=[]
    for pi in range(1,len(doc)):
        p=doc[pi]
        for ci,(x0,x1) in enumerate([(38,299),(301,557)]):
            r=fitz.Rect(x0,80,x1,742)
            words=p.get_text('words',clip=r)
            blocks=p.get_text('blocks',clip=r)
            markers=[(int(w[4][:-1]), min([w[1]]+[b[1] for b in blocks if b[4].lstrip().startswith(w[4]+' ') and fitz.Rect(b[:4]).contains(fitz.Rect(w[:4]))])) for w in words if re.fullmatch(r'\d{1,2}\.',w[4]) and abs(w[0]-(47 if ci==0 else 310))<12]
            sections.append({'page':pi,'column':ci,'rect':list(r),'markers':markers})
    questions={}
    active=None
    for s in sections:
        p=doc[s['page']]
        bounds=[(n,y-3) for n,y in s['markers']]
        previous_text='\n'.join(doc[t['page']-1].get_text(clip=fitz.Rect(t['rect'])) for t in questions[active]['segments']) if active else ''
        if active and 'E)' not in previous_text and (not bounds or bounds[0][1]>95):
            r=fitz.Rect(s['rect']);r.y1=bounds[0][1] if bounds else r.y1
            if r.height>8:
                questions[active]['segments'].append({'page':s['page']+1,'rect':list(r)})
        for i,(n,y) in enumerate(bounds):
            r=fitz.Rect(s['rect']);r.y0=y;r.y1=bounds[i+1][1] if i+1<len(bounds) else r.y1
            assert n not in questions,(variant,n)
            questions[n]={'segments':[{'page':s['page']+1,'rect':list(r)}]}
            active=n
    assert sorted(questions)==list(range(1,53)), sorted(questions)
    for n,q in questions.items():
        for seg in q['segments']:
            p=doc[seg['page']-1]
            r=fitz.Rect(seg['rect'])
            # Remove section headings that belong to the following question.
            names={'Aritmética','Álgebra','Geometría','Trigonometría','Física','Química','Razonamiento Verbal','Lenguaje','Economía','Historia','DEFINICIONES','INCLUSIÓN DE INFORMACIÓN','COHERENCIA Y COHESIÓN TEXTUAL'}
            headings=[line['bbox'][1] for b in p.get_text('dict',clip=r)['blocks'] if b['type']==0 for line in b['lines'] if re.sub(r'\s+','',''.join(span['text'] for span in line['spans'])) in {re.sub(r'\s+','',name) for name in names} and all('Bold' in span['font'] for span in line['spans']) and line['bbox'][1]>r.y0+5]
            if headings:
                r.y1=min(headings)-3
            # Trim the blank margin while preserving vector figures and all text.
            content=[]
            for b in p.get_text('blocks',clip=r):
                content.append(fitz.Rect(b[:4]))
            for drawing in p.get_drawings():
                dr=drawing['rect']
                if r.contains(dr): content.append(dr)
            if content:
                r.y1=min(r.y1,max(b.y1 for b in content)+6)
            seg['rect']=list(r)
        q['text']='\n'.join(doc[s['page']-1].get_text(clip=fitz.Rect(s['rect']),sort=True) for s in q['segments'])
    raw[variant]=questions
    # Matching uses the complete question and choices, independent of whitespace,
    # numbering, pagination and section headings.
    def normalized(text):
        for name in names: text=text.replace(name,'')
        return re.sub(r'\W+','',re.sub(r'\b\d{1,2}\.\s','',text)).lower()
    items=[]
    for n,q in questions.items():
        norm=normalized(q['text'])
        if variant=='P': canonical=n
        else:
            matches=[m for m,pq in raw['P'].items() if normalized(pq['text'])==norm]
            assert len(matches)==1,(n,'Question or alternatives differ from P',matches)
            canonical=matches[0]
        assert all(letter+')' in q['text'] for letter in 'ABCDE'),(variant,n,'Incomplete choices',q)
        course=next(c for end,c in [(4,'Razonamiento matemático'),(10,'Aritmética'),(16,'Álgebra'),(22,'Geometría'),(28,'Trigonometría'),(35,'Física'),(42,'Química'),(45,'Razonamiento verbal'),(48,'Lenguaje'),(50,'Economía'),(52,'Historia')] if canonical<=end)
        items.append({'id':n,'canonicalId':canonical,'course':course,'answer':keys[canonical]})
    assert sorted(item['canonicalId'] for item in items)==list(range(1,53))
    banks[variant]={'id':variant,'questions':items}
    sections=[]
    for item in items:
        if sections and sections[-1][0]==item['course']:
            sections[-1][2]=item['id']
        else:
            sections.append([item['course'],item['id'],item['id']])
    ans=''.join(item['answer'] for item in items)
    module={'id':f'pc1-{variant.lower()}','sections':sections,'key':base64.b64encode(ans[::-1].encode('ascii')).decode('ascii')}
    order=[item['canonicalId'] for item in items]
    body='// Primera PC del Intensivo 2027-1. Claves suministradas; sin desarrollos.\nimport QUESTIONS from \'./questions.js?v=1\';\nimport FIGS from \'./figs-pc1.js?v=1\';\nconst ORDER = '+json.dumps(order)+';\nconst DATA = '+json.dumps(module,ensure_ascii=False,indent=2)+';\nexport default {...DATA, svgs: FIGS, questions: ORDER.map(n => ({...QUESTIONS[n - 1], sourceQuestionP: n}))};\n'
    (out/f'pc1-{variant.lower()}.js').write_text(body,encoding='utf8')
    print(variant,len(items),'native questions')

# Only the ten diagrams are clipped from the booklet, as vector SVGs.
figures={4:(2,[102,555,230,685]),17:(4,[74,94,260,211]),19:(4,[64,459,267,578]),20:(4,[333,106,531,244]),23:(4,[331,598,534,669]),24:(5,[88,162,254,278]),30:(5,[335,517,522,678]),31:(6,[62,163,274,308]),32:(6,[70,461,260,600]),37:(7,[48,162,282,285])}
doc=fitz.open(source_dir/'1PC INTENSIVO 2027-1 (P).pdf')
svgs={}
preview=root/'tmp/intensivo-figures'
preview.mkdir(parents=True,exist_ok=True)
(preview/'source-questions.json').write_text(json.dumps(raw['P'],ensure_ascii=False,indent=2)+'\n',encoding='utf8')
for n,(page,coords) in figures.items():
    name=f'i27q{n:02d}';rect=fitz.Rect(coords)
    # Remove prose outside the diagram in a temporary copy, avoiding full-page
    # glyph definitions. Retain all vector paths: PDF path groups can span the
    # page, and removing a touching group would erase parts of the diagram.
    cropped=fitz.open();cropped.insert_pdf(doc,from_page=page-1,to_page=page-1);p=cropped[0]
    w,h=p.rect.width,p.rect.height
    outside=[fitz.Rect(0,0,w,rect.y0),fitz.Rect(0,rect.y1,w,h),fitz.Rect(0,rect.y0,rect.x0,rect.y1),fitz.Rect(rect.x1,rect.y0,w,rect.y1)]
    for box in outside:p.add_redact_annot(box,fill=None)
    p.apply_redactions(images=2,graphics=0,text=0)
    p.set_cropbox(rect)
    svg=p.get_svg_image(text_as_path=True)
    # IDs must remain unique when all questions appear together in the review.
    svg=re.sub(r'id="([^"]+)"',lambda m:f'id="{name}_{m[1]}"',svg)
    svg=re.sub(r'(?:xlink:)?href="#([^"]+)"',lambda m:f'xlink:href="#{name}_{m[1]}"',svg)
    svg=re.sub(r'url\(#([^)]+)\)',lambda m:f'url(#{name}_{m[1]})',svg)
    svg=re.sub(r'<svg\b',f'<svg class="sx-pdf" style="--w:{min(480,round(rect.width*1.6))}px" role="img" aria-label="Figura de la pregunta {n} del tipo P"',svg,count=1)
    assert '<image' not in svg
    svgs[name]=svg
    p.get_pixmap(matrix=fitz.Matrix(2,2)).save(preview/f'{name}.png')
    print(name,'figure labels:',doc[page-1].get_text(clip=rect).strip().replace('\n',' | '))
(out/'figs-pc1.js').write_text('// Diagramas del cuadernillo original en vectores; texto y alternativas van en questions.js.\nexport default '+json.dumps(svgs,ensure_ascii=False,indent=2)+';\n',encoding='utf8')

audit={'sourceSha256':source_hashes,'sourceKeysP':source_keys,'corrections':[{'questionP':4,'questionQ':2,'suppliedLetter':'A','usedLetter':'E','reason':'The source solution gives 144; both booklets list 144 as E.'}],'qToP':{q['id']:q['canonicalId'] for q in banks['Q']['questions']},'coverage':{'P':52,'Q':52,'matching':'All 52 complete questions and alternatives match after removing numbering, whitespace and section headings.'},'solutionsExported':False}
(out/'import-audit.json').write_text(json.dumps(audit,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
