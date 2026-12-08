#!/usr/bin/env python3
"""Correcciones curatoriales del montaje "Iconoclash, ZKM 2002" (assets/js/iconoclash-zkm.js).

Aplica la revisión de curaduría del 2026-12-08: textos dañados por el extractor, autores,
derechos, documentos, duplicados, enlaces entre el ensayo de Latour y las obras exhibidas,
textos alternativos de las imágenes y créditos. Es idempotente: se puede ejecutar más de una vez.

Uso: python3 scripts/corregir_iconoclash.py
"""
import json, re, pathlib

R = pathlib.Path(__file__).resolve().parent.parent
F = R / "assets/js/iconoclash-zkm.js"
src = F.read_text(encoding="utf-8")
cab = src[: src.index("const ICZ=")]
d = json.loads(src[src.index("const ICZ=") + 10 : src.rindex(";")])
p = d["p"]


def q(prefijo):
    """id único que empieza por el prefijo (falla si hay cero o varios)."""
    ids = [k for k in p if k.startswith(prefijo)]
    if prefijo in p:
        return prefijo
    assert len(ids) == 1, (prefijo, ids)
    return ids[0]


def poner(prefijo, **campos):
    k = q(prefijo)
    for c, v in campos.items():
        if v is None:
            p[k].pop(c, None)
        else:
            p[k][c] = v
    return k


def libre(prefijo, **campos):
    k = poner(prefijo, **campos)
    p[k]["libre"] = 1
    p[k].pop("der", None)
    p[k].pop("doc", None)
    return k


# 1. Textos dañados por el extractor (todos los campos de texto)
TEXTO = [
    ("´", "’"), ("Whos Afraid", "Who’s Afraid"), ("Christs Side", "Christ’s Side"),
    ("[[", "["), ("C  Variationen", "C-Variationen"), ("und grande cathédrale", "une grande cathédrale"),
    ("Bomardiamo", "Bombardiamo"), ("Macunias", "Maciunas"), ("silicet", "scilicet"),
    ("Mess of St.", "Mass of St."), ("Gene Davis | Jenny", "Gene Davis; Jenny"),
    ("Jean dEsparbes", "Jean d’Esparbès"), ("Art y Language", "Art & Language"),
    ("Saendredam", "Saenredam"), ("Gheerhaerts", "Gheeraerts"), ("Joseph Albers", "Josef Albers"),
    ("Gerald Minkoff", "Gérald Minkoff"), ("Kampf y Sieg", "Kampf und Sieg"),
    ("geopfert y enthauptet", "geopfert und enthauptet"), ("Red, Yellow y Blue", "Red, Yellow and Blue"),
]
for k, v in p.items():
    for c in ("n", "autor", "nota", "fecha"):
        if isinstance(v.get(c), str):
            t = v[c]
            for a, b in TEXTO:
                t = t.replace(a, b)
            t = re.sub(r"(?<=\S)  +(?=\S)", " – ", t)
            v[c] = t

# 2. Autor "Anónimo · título": solo "Anónimo"
for v in p.values():
    if str(v.get("autor", "")).startswith("Anónimo · "):
        v["autor"] = "Anónimo"

# 3. Atribuciones
poner("icz-gamboni-willi-y-baumeister", autor="Willi Baumeister")
poner("icz-weibel-george-maciunas", autor="Varios artistas Fluxus (portafolio en memoria de George Maciunas)")
poner("icz-koerner-michael-wolgemut-shop", autor="Taller de Michael Wolgemut")
poner("icz-koerner-marcus-gheerhaerts", fecha="hacia 1566-1568")
poner("icz-weibel-alfred-stieglitz", fecha="1917",
      nota="Marcel Duchamp, Urinoir (Fotografie). Fotografía publicada en The Blind Man (1917); dominio público en EE. UU. y la UE. En Colombia (vida del autor + 80 años) queda libre el 1 de enero de 2027.")
poner("icz-lowe-morishige-kinugasa", autor="Morishige Kinugasa (atribución según el ZKM)")
poner("icz-obrist-cerith-wyn-evans", fecha="s. f. (sobre el calendario de 1973)")

# 4. Documentos con autor conocido, y la categoría "documento"
poner("icz-gamboni-whos-afraid", autor="Barnett Newman", fecha="1969-1970 (atacado en 1982)")
poner("icz-gamboni-portrait-mit-hut", autor="Willi Baumeister (atribución por verificar)")
libre("icz-gamboni-chludov-psalter", autor="Anónimo bizantino", n="Salterio Chludov, fol. 67 (facsímil, Moscú, 1977)",
      fecha="siglo IX (facsímil de 1977)")
libre("icz-gamboni-fue-der-christoffelfigur", autor="Anónimo bernés", fecha="1498")
libre("icz-gamboni-la-bastille", autor="Pierre-François Palloy y anónimo", fecha="hacia 1793")
libre("icz-gamboni-filippo-tommaso-marinetti", fecha="1909")
for pre in ("icz-gamboni-anonimo-als-wie", "icz-gamboni-anonimo-christoffels-abschied", "icz-gamboni-anonimo-christoffels-kampf"):
    libre(pre, fecha="hacia 1864-1865")
for v in p.values():
    if v.get("autor") == "Documento de la exposición":
        v["autor"] = "Documento de archivo"
        v["doc"] = 1

# 5. Duplicados: un solo nodo enlazado desde las dos secciones
DUP = {
    "icz-obrist-samuel-bianchini": "icz-latour-samuel-bianchini",
    "icz-galison-adolph-mathias-y-sven-sahle": "icz-weibel-adolph-mathias-y-sven-sahle",
    "icz-gamboni-the-worker-y-the-collective-farm-woman": "icz-gamboni-vera-mukhina",
}
for dup, keep in DUP.items():
    if dup in p:
        a1, a2 = p[keep].get("area"), p[dup].get("area")
        if a1 != a2:
            p[keep]["nota"] = p[keep].get("nota", "") + f" Aparece en las listas de {a1} y de {a2}."
        else:
            p[keep]["nota"] = p[keep].get("nota", "") + " Incluye la documentación fotográfica de la obra."
        del p[dup]
        d["enlaces"] = [[x if x != dup else keep for x in l[:2]] + l[2:] for l in d["enlaces"]]
vistos, enl = set(), []
for l in d["enlaces"]:
    k = (l[0], l[1])
    if k not in vistos and l[0] != l[1]:
        vistos.add(k)
        enl.append(l)
d["enlaces"] = enl

# 6. Ensayo de Latour: citado, no exhibido, y enlaces con lo exhibido
for k in ("sudario", "bamiyan", "nonaora", "abraham", "malevich"):
    d.setdefault("extra", {}).setdefault(k, {})["citado"] = 1
d["extra"]["sudario"]["der"] = "Fotograma de un video de 1997 con derechos; la imagen es de referencia (dominio público)"
CRUCE = [
    ["malevich", "icz-lowe-kasimir-malevich", "bi", "rima", 1, "El cuadrado de 1915 y sus versiones de 1923 en la sala de Adam Lowe."],
    ["abraham", "icz-gamboni-h-baron", "uni", "rima", 0, "El patriarca que rompe los ídolos y “The Breaker of Images”."],
    ["iconoclasia", "icz-koerner-franz-hogenberg", "uni", "ejemplo", 0, "La furia iconoclasta de 1566 en Amberes."],
    ["iconoclasia", "icz-gamboni-chludov-psalter", "uni", "ejemplo", 0, "Los iconoclastas bizantinos borran la imagen de Cristo (fol. 67)."],
    ["sudario", "icz-koerner-claude-mellan", "uni", "rima", 0, "La Verónica: el rostro no hecho por mano humana."],
    ["cascada", "icz-galison", "uni", "ejemplo", 0, "En la ciencia una imagen remite a otra, en cadena."],
    ["factiche", "icz-latour", "uni", "ejemplo", 0, "Lo fabricado que, sin embargo, es verdadero: la sala de Latour."],
]
ya = {(l[0], l[1]) for l in d["enlaces"]}
for c in CRUCE:
    if (c[0], c[1]) not in ya and c[1] in p:
        d["enlaces"].append(c)

# 7. Hubs sin lista y advertencia de selección
p["icz-stoddard"]["nota"] = ("Reconstrucción de la fachada de una estupa del monasterio de Densathil, destruido durante la "
                            "Revolución Cultural (1966-1978). El sitio del ZKM no publicó lista de obras de esta sección: ver el catálogo.")
for h in d["hubs"]:
    if h in p and h != "icz-ensayo":
        n = sum(1 for l in d["enlaces"] if l[0] == h and l[3] == "exhibe")
        nota = re.sub(r" Selección web, no inventario.*$", "", p[h].get("nota", ""))
        if n:
            p[h]["nota"] = nota + f" Selección web, no inventario: {n} piezas listadas en el sitio del ZKM (2002)."

# 8. Textos alternativos y créditos de las 20 imágenes
ALT = {
    "icz-weibel-alfred-stieglitz": "Fotografía en blanco y negro de un urinario de porcelana puesto de lado sobre un pedestal, ante un cuadro oscuro: la Fuente de Duchamp fotografiada por Stieglitz.",
    "icz-lowe-august-strindberg": "Placa fotográfica oscura con manchas y puntos claros, sin cámara ni lente: un celestógrafo de Strindberg.",
    "icz-lowe-rene-descartes": "Portada impresa de los Principia philosophiae de Descartes, Ámsterdam, 1644, con la marca del impresor.",
    "icz-lowe-robert-fludd": "Grabado de un cuadrado negro rayado, con la leyenda “Et sic in infinitum” en sus cuatro lados.",
    "icz-koerner-anonimo-alexamene": "Grafito antiguo raspado en un muro: una figura con cabeza de asno en una cruz y un hombre que la saluda.",
    "icz-koerner-hans-baldung-grien": "Grabado en madera de Martín Lutero de perfil, con hábito de fraile, un libro abierto y la paloma del Espíritu Santo sobre la cabeza.",
    "icz-koerner-hans-brosamer": "Grabado en madera de una figura de Lutero con siete cabezas, cada una con un nombre burlón.",
    "icz-koerner-lucas-cranach-the-elder": "Portada del Passional Christi und Antichristi, enmarcada por una arquitectura ornamental grabada.",
    "icz-koerner-albrecht-durer": "Aguafuerte de un ángel en vuelo que despliega el paño con el rostro de Cristo sobre un paisaje.",
    "icz-koerner-marcus-gheerhaerts": "Aguafuerte de una gran cabeza de monje compuesta de figuras y objetos religiosos, con iconoclastas que la desmontan.",
    "icz-koerner-franz-hogenberg": "Grabado coloreado del interior de una iglesia de Amberes en 1566: hombres derriban estatuas y destrozan altares.",
    "icz-koerner-israel-van-meckenem": "Grabado de la Misa de San Gregorio: Cristo aparece sobre el altar ante el papa arrodillado y los clérigos.",
    "icz-koerner-meister-e-s": "Grabado de un moribundo en su lecho rodeado de demonios que lo tientan en la fe, con santos a un lado.",
    "icz-koerner-claude-mellan": "Grabado del rostro de Cristo con corona de espinas, trazado con una sola línea en espiral.",
    "icz-koerner-rembrandt": "Aguafuerte oscura del Calvario: Cristo crucificado entre los ladrones, bajo un haz de luz, con la multitud abajo.",
    "icz-gamboni-andre-gill": "Portada coloreada de la Gill-Revue de 1868 con una figura caricaturesca que lleva pinceles y la paleta.",
    "icz-gamboni-chludov-psalter": "Página del Salterio Chludov: en el margen, dos iconoclastas borran con una pértiga una imagen de Cristo, junto a la Crucifixión.",
    "icz-gamboni-bruno-braquehais": "Fotografía de 1871 de la columna Vendôme derribada en el suelo, con la estatua rota en primer plano.",
    "icz-gamboni-francisco-de-goya": "Dibujo a la aguada de un hombre en una escalera que golpea con un mazo, entre ruinas: “No sabe lo que hace”.",
    "icz-gamboni-erhard-schon": "Grabado en madera de estatuas e imágenes religiosas amontonadas y quemadas ante una multitud.",
}
INST = {
    "icz-lowe-robert-fludd": ("Robert Fludd, “Et sic in infinitum”, en Utriusque cosmi… historia, vol. 1, Oppenheim, 1617. Houghton Library, Universidad de Harvard",
                              "Houghton EC F6707 B638p v.1 - Robert Fludd, Et sic in infinitum", "dominio público",
                              "https://commons.wikimedia.org/wiki/File:Houghton_EC_F6707_B638p_v.1_-_Robert_Fludd,_Et_sic_in_infinitum.jpg"),
}
for pre, alt in ALT.items():
    k = q(pre)
    p[k]["alt"] = alt
for pre, (obra, archivo, lic, url) in INST.items():
    k = q(pre)
    p[k]["cred"] = f"Imagen: {obra}. Wikimedia Commons (“{archivo}”), {lic}."
    p[k]["credUrl"] = url

out = cab + "const ICZ=" + json.dumps(d, ensure_ascii=False, separators=(",", ":")) + ";\n"
F.write_text(out, encoding="utf-8")
print("piezas:", len(p), "enlaces:", len(d["enlaces"]),
      "· doc:", sum(1 for v in p.values() if v.get("doc")),
      "· libre:", sum(1 for v in p.values() if v.get("libre")),
      "· alt:", sum(1 for v in p.values() if v.get("alt")))
