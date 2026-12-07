#!/usr/bin/env python3
"""Validación del Atlas antes de publicar: JSON válidos, imágenes locales existentes
y piezas con licencia y crédito. Uso: python3 scripts/validar.py (sale con 1 si hay errores)."""
import json, re, sys, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
err = []
for f in sorted((R / "data").glob("*.json")):
    try: json.loads(f.read_text(encoding="utf-8"))
    except Exception as e: err.append(f"JSON inválido {f.name}: {e}")
textos = [R / "index.html", *(R / "assets/js").glob("*.js"), *(R / "data").glob("*.json")]
rutas = set()
for f in textos:
    if "vendor" in f.parts: continue
    rutas |= set(re.findall(r'assets/img/[^"\'\s)?#]+\.(?:jpe?g|png|webp|svg|gif)', f.read_text(encoding="utf-8")))
for r in sorted(rutas):
    if not (R / r).exists() and "${" not in r: err.append(f"Imagen que no existe: {r}")
# Miniaturas: cada JPG de panofsky debe tener su versión en min/
pan = R / "assets/img/panofsky"
for j in pan.glob("*.jpg"):
    if not (pan / "min" / j.name).exists(): err.append(f"Falta miniatura: min/{j.name}")
# Piezas con imagen propia deben declarar crédito/licencia
js = (R / "assets/js/atlas.js").read_text(encoding="utf-8")
cuerpo = js[js.find("const P"):]
for m in re.finditer(r'\{id:"([^"]+)"([^{}]*?img:"[^"]+"[^{}]*?)\}', cuerpo):
    if "cred:" not in m.group(2) and "pend:" not in m.group(2) and "vista:" not in m.group(2):
        err.append(f"Pieza sin crédito: {m.group(1)}")
if "«" in "".join(f.read_text(encoding="utf-8") for f in textos if "vendor" not in f.parts):
    err.append("Hay comillas angulares «»; usar “ ”")
print("\n".join(err) or f"OK · {len(rutas)} rutas de imagen comprobadas")
sys.exit(1 if err else 0)
