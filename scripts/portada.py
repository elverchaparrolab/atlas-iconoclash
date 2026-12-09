#!/usr/bin/env python3
"""Compone la constelación de la portada: crea las miniaturas de assets/img/portada/ y
reescribe en index.html lo que hay entre las marcas “portada:inicio” y “portada:fin”.
Las piezas salen de scripts/portada.json; título, autor y crédito los lee portada.js de
los datos del Atlas. Requiere Pillow. Uso: python3 scripts/portada.py"""
import html, json, math, random, re
from pathlib import Path
from PIL import Image
R = Path(__file__).resolve().parent.parent
MIN = R / "assets/img/portada"
GRUPOS = [("panofsky", "Iconografía e iconología"), ("koerner", "Joseph Leo Koerner"), ("gamboni", "Dario Gamboni"), ("lowe", "Adam Lowe")]
e = lambda s: html.escape(s, quote=True)
piezas = json.loads((R / "scripts/portada.json").read_text("utf-8"))
MIN.mkdir(exist_ok=True)
for p in piezas:
    im = Image.open(R / p["img"]).convert("RGB")
    p["r"] = im.width / im.height
    im.thumbnail((300, 300))
    p["min"], p["wh"] = f"assets/img/portada/{p['id'].rstrip('-')}.webp", im.size
    im.save(R / p["min"], "WEBP", quality=72)

def ubicar(W, H, centros, lados, vetos, margen, semilla, lista, ajenas={}):
    """Coloca cada pieza cerca del centro de su grupo, sin choques ni sobre el texto."""
    mejor = None
    for s in range(semilla, semilla + 160):
        rnd, cajas, costo = random.Random(s), {}, 0
        talla = {p["id"]: rnd.choice(lados) for p in lista}
        largo = lambda p: talla[p["id"]] * math.sqrt(max(p["r"], 1 / p["r"]))
        turno = ["panofsky", "gamboni", "lowe", "koerner"]  # el grupo del centro se acomoda al final
        for p in sorted(lista, key=lambda p: (turno.index(p["hilo"]), -largo(p))):
            area = talla[p["id"]] ** 2
            w, h = math.sqrt(area * p["r"]), math.sqrt(area / p["r"])
            cx, cy, sx, sy = centros[p["hilo"]]
            op = None
            for t in range(900):
                z = 1 + t / 450  # si no hay sitio, se busca cada vez más lejos
                x, y = rnd.gauss(cx, sx * z) - w / 2, rnd.gauss(cy, sy * z) - h / 2
                if x < 0 or y < 0 or x + w > W or y + h > H: continue
                if any(x < b[0]+b[2]+margen and b[0] < x+w+margen and y < b[1]+b[3]+margen and b[1] < y+h+margen for b in [*cajas.values(), *vetos, *ajenas.get(p["hilo"], [])]): continue
                d = math.hypot((x+w/2-cx)/sx, (y+h/2-cy)/sy)
                if op is None or d < op[0]: op = (d, (x, y, w, h))
            if op is None: costo += 100; continue
            cajas[p["id"]] = op[1]; costo += op[0] ** 3  # castiga a la que queda lejos de su grupo
        if mejor is None or costo < mejor[0]: mejor = (costo, cajas)
    assert len(mejor[1]) == len(lista), f"quedaron fuera {len(lista)-len(mejor[1])}"
    return mejor[1]

def hilos(cajas):
    """Une las piezas de un mismo grupo con el recorrido más corto (árbol mínimo)."""
    por = {p["id"]: p["hilo"] for p in piezas}; sal = []
    for g, *_ in GRUPOS:
        n = [(k, b[0]+b[2]/2, b[1]+b[3]/2) for k, b in cajas.items() if por[k] == g]
        dentro, fuera = n[:1], n[1:]
        while fuera:
            a, b = min(((a, b) for a in dentro for b in fuera), key=lambda t: math.hypot(t[0][1]-t[1][1], t[0][2]-t[1][2]))
            sal.append((g, a, b)); dentro.append(b); fuera.remove(b)
    return sal

def svg(clase, W, H, cajas):
    t = "".join(f'<path data-hilo="{g}" pathLength="1" d="M{a[1]:.0f} {a[2]:.0f}L{b[1]:.0f} {b[2]:.0f}"/>' for g, a, b in hilos(cajas))
    return f'<svg class="cf-hilos {clase}" viewBox="0 0 {W} {H}" preserveAspectRatio="none" aria-hidden="true">{t}</svg>'

AW, AH = 1440, 880
ancho = ubicar(AW, AH, {"panofsky": (300, 740, 230, 75), "koerner": (790, 620, 170, 130), "gamboni": (1190, 590, 130, 130), "lowe": (1130, 160, 170, 80)},
               [68, 80, 92, 120], [(0, 0, 800, 600)], 14, 1, piezas,
               {"koerner": [(0, 600, 600, 280)]})  # cada grupo en su zona
MW, MH = 390, 640
cupo = {"panofsky": 5, "koerner": 7, "gamboni": 5, "lowe": 4}
pocas = []
for p in piezas:
    if cupo[p["hilo"]]:
        cupo[p["hilo"]] -= 1
        pocas.append(p)
movil = ubicar(MW, MH, {"lowe": (285, 90, 60, 45), "koerner": (110, 215, 65, 100), "gamboni": (285, 350, 60, 85), "panofsky": (150, 530, 90, 60)},
               [58, 64, 72, 84], [], 10, 1, pocas)

def boton(p):
    c = lambda b, W, H, s: f"--x{s}:{b[0]/W*100:.2f}%;--y{s}:{b[1]/H*100:.2f}%;--w{s}:{b[2]/W*100:.2f}%;--h{s}:{b[3]/H*100:.2f}%"
    m = movil.get(p["id"])
    est = c(ancho[p["id"]], AW, AH, "") + (";" + c(m, MW, MH, "m") if m else "")
    return (f'        <button type="button" class="cf-pieza{"" if m else " cf-solo-ancho"}" data-id="{e(p["id"])}" data-hilo="{p["hilo"]}" style="{est}">'
            f'<img src="{p["min"]}" width="{p["wh"][0]}" height="{p["wh"][1]}" loading="lazy" decoding="async" alt="{e(p["alt"])}"></button>')

orden = {g: i for i, (g, _) in enumerate(GRUPOS)}
piezas.sort(key=lambda p: (orden[p["hilo"]], p["id"]))
filtros = "".join(f'<button type="button" class="cf-filtro" data-hilo="{g}" aria-pressed="false">{e(n)} <span>{sum(p["hilo"] == g for p in piezas)}</span></button>' for g, n in GRUPOS)
bloque = f"""<!-- portada:inicio (generado por scripts/portada.py) -->
      <div class="cf-mesa" role="group" aria-label="Constelación de imágenes del atlas">
        {svg("cf-ancho", AW, AH, ancho)}{svg("cf-movil", MW, MH, movil)}
{chr(10).join(map(boton, piezas))}
      </div>
      <div class="cf-lectura"><p class="cf-leyenda" id="cf-leyenda"><b>Cada hilo es una selección</b>Une las obras que un curador reunió o que comparten un método de lectura.</p><div class="cf-filtros" role="group" aria-label="Seguir un hilo">{filtros}</div></div>
      <!-- portada:fin -->"""
f = R / "index.html"
t, n = re.subn(r"<!-- portada:inicio.*?portada:fin -->", lambda _: bloque, f.read_text("utf-8"), flags=re.S)
assert n == 1, "faltan las marcas de la portada en index.html"
f.write_text(t, "utf-8")
print(len(piezas), "piezas;", sum(x.stat().st_size for x in MIN.glob("*.webp")) // 1024, "KB de miniaturas")
