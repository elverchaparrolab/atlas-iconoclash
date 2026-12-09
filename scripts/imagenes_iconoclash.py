#!/usr/bin/env python3
"""Añade imágenes libres (Wikimedia Commons) a obras del montaje "Iconoclash, ZKM 2002".

Lee scripts/imagenes_iconoclash.tsv (id · archivo de Commons · obra · derechos · texto alternativo),
descarga cada archivo a 900 px como máximo y su miniatura de 280 px, sin metadatos, y actualiza
assets/js/iconoclash-zkm.js (img, cred, credUrl, alt) y assets/img/iconoclash/CREDITOS.md.
Solo admite archivos que Commons marca como dominio público o CC0. Es idempotente.

Uso: python3 scripts/imagenes_iconoclash.py [--simular]
"""
import json, pathlib, subprocess, sys, time, urllib.parse, urllib.request

R = pathlib.Path(__file__).resolve().parent.parent
F = R / "assets/js/iconoclash-zkm.js"
D = R / "assets/img/iconoclash"
CRED = D / "CREDITOS.md"
TSV = R / "scripts/imagenes_iconoclash.tsv"
UA = {"User-Agent": "AtlasIconoclash/1.0 (academic research)"}
SIM = "--simular" in sys.argv
LIBRES = ("public domain", "pd", "cc0", "no restrictions")


def api(params):
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({**params, "format": "json"})
    for i in range(4):
        try:
            r = subprocess.run(["curl", "-sf", "-A", UA["User-Agent"], url], capture_output=True, text=True, timeout=90)
            return json.loads(r.stdout)
        except Exception:
            time.sleep(15 * (i + 1))
    raise RuntimeError("Commons no responde")


def info(archivo):
    d = api({"action": "query", "titles": "File:" + archivo, "prop": "imageinfo",
             "iiprop": "url|extmetadata", "iiurlwidth": 900})
    pg = next(iter(d["query"]["pages"].values()))
    ii = pg["imageinfo"][0]
    lic = ii.get("extmetadata", {}).get("LicenseShortName", {}).get("value", "")
    return ii.get("thumburl") or ii["url"], ii["descriptionurl"], lic


src = F.read_text(encoding="utf-8")
cab = src[: src.index("const ICZ=")]
d = json.loads(src[src.index("const ICZ=") + 10: src.rindex(";")])
p, img = d["p"], d.setdefault("img", {})
filas = [l.rstrip("\n").split("\t") for l in TSV.read_text(encoding="utf-8").splitlines() if l.strip() and not l.startswith("#")]
cred = CRED.read_text(encoding="utf-8")
nuevas = []
for k, archivo, obra, der, alt in filas:
    assert k in p, k
    nombre = k[4:] + ".jpg"
    url, desc, lic = info(archivo)
    if not any(x in lic.lower() for x in LIBRES):
        print("OMITIDA (licencia):", k, "·", lic)
        continue
    print("ok", k, "·", lic)
    if SIM:
        continue
    destino = D / nombre
    if not destino.exists():
        crudo = D / ("_tmp_" + nombre)
        subprocess.run(["curl", "-sfL", "-A", UA["User-Agent"], "-o", str(crudo), url], check=True, timeout=180)
        subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "low", "-Z", "900", str(crudo), "--out", str(destino)], check=True, capture_output=True)
        subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "low", "-Z", "280", str(destino), "--out", str(D / "min" / nombre)], check=True, capture_output=True)
        crudo.unlink()
        time.sleep(3)
    img[k] = "assets/img/iconoclash/" + nombre
    p[k].update({"img": k, "alt": alt, "credUrl": desc,
                 "cred": f"Imagen: {obra}. Wikimedia Commons (“{archivo.rsplit('.', 1)[0]}”), {der}."})
    if f"`{nombre}`" not in cred:
        nuevas.append(f"| `{nombre}` | {p[k]['autor']}, {p[k]['n']} | [Commons: {archivo}]({desc}) | {der[0].upper() + der[1:]} |")

if not SIM:
    F.write_text(cab + "const ICZ=" + json.dumps(d, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    if nuevas:
        CRED.write_text(cred.rstrip("\n") + "\n" + "\n".join(nuevas) + "\n", encoding="utf-8")
print("con imagen:", sum(1 for v in p.values() if v.get("img")), "· nuevas filas en créditos:", len(nuevas))
