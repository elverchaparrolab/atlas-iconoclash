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
GRUPOS = [("yacente", "Cuerpo yacente"), ("rostro", "Rostro que aparece"), ("mezclado", "Cuerpo mezclado"), ("vacio", "Vacío"), ("rota", "Imagen rota")]
e = lambda s: html.escape(s, quote=True)
piezas = json.loads((R / "scripts/portada.json").read_text("utf-8"))
MIN.mkdir(exist_ok=True)
for x in MIN.glob("*.webp"): x.unlink()  # se regeneran todas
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
        talla = {p["id"]: rnd.choice(lados) * (1.3 if p["hoy"] else 1) for p in lista}  # siglos XX y XXI, un poco más grandes
        largo = lambda p: talla[p["id"]] * math.sqrt(max(p["r"], 1 / p["r"]))
        turno = ["yacente", "mezclado", "rostro", "vacio", "rota"]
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

AW, AH = 1440, 920
ancho = ubicar(AW, AH, {"mezclado": (1110, 190, 190, 110), "rostro": (1310, 520, 80, 90), "vacio": (960, 530, 110, 80), "yacente": (300, 770, 190, 75), "rota": (980, 800, 220, 65)},
               [72, 84, 96, 108], [(0, 0, 800, 600)], 14, 1, piezas,
               {"vacio": [(0, 600, 620, 320)], "rota": [(0, 600, 620, 320)], "yacente": [(640, 0, 800, 920)]})  # cada grupo en su zona
MW, MH = 390, 720
movil = ubicar(MW, MH, {"mezclado": (195, 110, 90, 65), "rostro": (300, 300, 45, 60), "vacio": (95, 330, 50, 70), "yacente": (110, 520, 60, 60), "rota": (260, 590, 70, 60)},
               [56, 62, 70], [], 10, 1, [p for p in piezas if p["movil"]])

def boton(p):
    c = lambda b, W, H, s: f"--x{s}:{b[0]/W*100:.2f}%;--y{s}:{b[1]/H*100:.2f}%;--w{s}:{b[2]/W*100:.2f}%;--h{s}:{b[3]/H*100:.2f}%"
    m = movil.get(p["id"])
    est = c(ancho[p["id"]], AW, AH, "") + (";" + c(m, MW, MH, "m") if m else "")
    return (f'        <button type="button" class="cf-pieza{"" if m else " cf-solo-ancho"}" data-id="{e(p["id"])}" data-hilo="{p["hilo"]}" style="{est}">'
            f'<img src="{p["min"]}" width="{p["wh"][0]}" height="{p["wh"][1]}" loading="lazy" decoding="async" alt="{e(p["alt"])}"></button>')

orden = {g: i for i, (g, _) in enumerate(GRUPOS)}
piezas.sort(key=lambda p: orden[p["hilo"]])  # dentro del hilo se respeta el orden del JSON: de lo antiguo a lo reciente
filtros = "".join(f'<button type="button" class="cf-filtro" data-hilo="{g}" aria-pressed="false">{e(n)} <span>{sum(p["hilo"] == g for p in piezas)}</span></button>' for g, n in GRUPOS)
bloque = f"""<!-- portada:inicio (generado por scripts/portada.py) -->
      <div class="cf-mesa" role="group" aria-label="Constelación de imágenes del atlas">
        {svg("cf-ancho", AW, AH, ancho)}{svg("cf-movil", MW, MH, movil)}
{chr(10).join(map(boton, piezas))}
      </div>
      <div class="cf-lectura"><p class="cf-leyenda" id="cf-leyenda"><b>Cada hilo cruza épocas</b>Une imágenes de siglos distintos por un problema común. Es un montaje de tiempos, en el sentido de Didi-Huberman, y una lectura provisional.</p><div class="cf-filtros" role="group" aria-label="Seguir un hilo">{filtros}</div></div>
      <!-- portada:fin -->"""
f = R / "index.html"
t, n = re.subn(r"<!-- portada:inicio.*?portada:fin -->", lambda _: bloque, f.read_text("utf-8"), flags=re.S)
assert n == 1, "faltan las marcas de la portada en index.html"
f.write_text(t, "utf-8")
print(len(piezas), "piezas;", sum(x.stat().st_size for x in MIN.glob("*.webp")) // 1024, "KB de miniaturas")
