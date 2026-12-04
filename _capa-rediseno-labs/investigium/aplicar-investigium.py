# Agrega el sello Investigium Lab al pie de los laboratorios. Uso: python3 aplicar-investigium.py <carpeta elverchaparro.com> <carpeta investigium>
import sys, os, re, shutil
R, C = sys.argv[1], sys.argv[2]
js = open(os.path.join(C, 'bloque-investigium.js'), encoding='utf-8').read()
css = open(os.path.join(C, 'investigium.css'), encoding='utf-8').read()
IDENT = ['qualitative-analysis/identidad', 'libro-prompts-matriz/identidad', 'ruta-investigacion-ia/identidad',
         'MOOC-analisis-fenomenologico/quartz/static/identidad', 'elver.chaparro-LAB/quartz/static/identidad',
         'rizoma-e-investigacion/sitio/identidad', 'rizoma-e-investigacion/quartz/static/identidad']
HTML = ['qualitative-analysis/index.html', 'libro-prompts-matriz/index.html', 'ruta-investigacion-ia/index.html',
        'ruta-investigacion-ia/prompts-y-agentes.html', 'MOOC-analisis-fenomenologico/laboratorio/index.html',
        'elver.chaparro-LAB/quartz/static/acd.html', 'elver.chaparro-LAB/quartz/static/ruta-teoria-fundamentada/codificacion.html',
        'elver.chaparro-LAB/quartz/static/ruta-teoria-fundamentada/index.html', 'rizoma-e-investigacion/sitio/index.html',
        'rizoma-e-investigacion/sitio/laboratorio.html']
for d in IDENT:
    p = os.path.join(R, d)
    bj = os.path.join(p, 'barra.js'); s = open(bj, encoding='utf-8').read()
    s = s.replace("rediseno.css?v=20261204'", "rediseno.css?v=20261204b'")
    if 'Sello Investigium Lab' not in s: s = s.rstrip('\n') + '\n' + js
    open(bj, 'w', encoding='utf-8').write(s)
    rc = os.path.join(p, 'rediseno.css'); s = open(rc, encoding='utf-8').read()
    if 'Sello Investigium Lab' not in s: open(rc, 'w', encoding='utf-8').write(s.rstrip('\n') + '\n' + css)
    shutil.copy(os.path.join(C, 'logo-investigium-lab.png'), p)
    print('identidad', d)
for h in HTML:
    p = os.path.join(R, h); s = open(p, encoding='utf-8').read(); o = s
    s = s.replace('rediseno.css?v=20261204"', 'rediseno.css?v=20261204b"').replace('barra.js?v=20261204"', 'barra.js?v=20261204b"')
    if s != o: open(p, 'w', encoding='utf-8').write(s); print('html', h)
