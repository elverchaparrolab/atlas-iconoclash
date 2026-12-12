# Aplica el rediseño 2026-12 a los laboratorios. Uso: python3 aplicar.py <carpeta elverchaparro.com> <carpeta capa>
import sys, os, re, shutil, subprocess
R, C = sys.argv[1], sys.argv[2]
bloque = open(os.path.join(C, 'bloque-barra.js'), encoding='utf-8').read()
FUENTES = [f for f in os.listdir(C) if f.endswith('.woff2')]
IDENT = ['qualitative-analysis/identidad', 'libro-prompts-matriz/identidad', 'ruta-investigacion-ia/identidad',
         'MOOC-analisis-fenomenologico/quartz/static/identidad', 'elver.chaparro-LAB/quartz/static/identidad',
         'rizoma-e-investigacion/sitio/identidad', 'rizoma-e-investigacion/quartz/static/identidad']
HTML = ['qualitative-analysis/index.html', 'libro-prompts-matriz/index.html', 'ruta-investigacion-ia/index.html',
        'ruta-investigacion-ia/prompts-y-agentes.html', 'MOOC-analisis-fenomenologico/laboratorio/index.html',
        'elver.chaparro-LAB/quartz/static/acd.html', 'elver.chaparro-LAB/quartz/static/ruta-teoria-fundamentada/codificacion.html',
        'elver.chaparro-LAB/quartz/static/ruta-teoria-fundamentada/index.html', 'rizoma-e-investigacion/sitio/index.html',
        'rizoma-e-investigacion/sitio/laboratorio.html']
COMILLAS = HTML + ['elver.chaparro-LAB/quartz/static/ruta-teoria-fundamentada/app.js', 'elver.chaparro-LAB/quartz/static/ruta-teoria-fundamentada/data.js']
for d in IDENT:
    p = os.path.join(R, d); bj = os.path.join(p, 'barra.js')
    if d.startswith('rizoma-e-investigacion/sitio'):  # deshacer el piloto y partir del original comun
        shutil.copy(os.path.join(C, 'barra-original.js'), bj)
    s = open(bj, encoding='utf-8').read()
    if 'Rediseño 2026-12' not in s:
        open(bj, 'w', encoding='utf-8').write(s.rstrip('\n') + '\n' + bloque)
    shutil.copy(os.path.join(C, 'rediseno.css'), p)
    for f in FUENTES: shutil.copy(os.path.join(C, f), p)
    print('identidad', d)
for h in HTML:
    p = os.path.join(R, h); s = open(p, encoding='utf-8').read(); o = s
    m = re.search(r'<link id="ec-identidad-css"[^>]*href="([^"]*)identidad\.css"[^>]*>', s)
    if m and 'rediseno.css' not in s:
        s = s.replace(m.group(0), m.group(0) + '<link rel="stylesheet" href="%srediseno.css?v=20261204">' % m.group(1), 1)
    elif m:
        s = re.sub(r'href="[^"]*rediseno\.css[^"]*"', 'href="%srediseno.css?v=20261204"' % m.group(1), s)
    s = re.sub(r'(identidad/barra\.js)(\?v=[^"]*)?"', r'\1?v=20261204"', s)
    s = re.sub(r'<html(?![^>]*ec-rediseno)([^>]*?)( class="([^"]*)")?>', lambda k: '<html%s class="%s">' % (k.group(1), ((k.group(3) or '') + ' ec-rediseno').strip()), s, count=1)
    if h in COMILLAS: s = s.replace('«', '“').replace('»', '”')
    s = s.replace('<b>Ph.D. (c) Elver Chaparro Cardozo</b>', '<b>Elver Chaparro Cardozo</b>')
    s = s.replace('Ph. D. (c) en Educación y Sociedad', 'Candidato a doctor en Educación y Sociedad')
    s = s.replace('<h1>Análisis Crítico del Discurso v2.2</h1>', '<h1>Análisis crítico del discurso</h1>')
    if s != o: open(p, 'w', encoding='utf-8').write(s); print('html', h)
for h in COMILLAS[len(HTML):]:
    p = os.path.join(R, h); s = open(p, encoding='utf-8').read()
    n = s.replace('«', '“').replace('»', '”')
    if n != s: open(p, 'w', encoding='utf-8').write(n); print('js', h)
