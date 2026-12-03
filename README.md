<p align="center">
  <a href="https://atlasiconoclash.org"><img src=".github/identidad/atlas-iconoclash-marca.png" alt="Atlas Iconoclash" width="520"></a>
</p>

<p align="center">
  Macroproyecto de investigación-creación de <a href="https://elverchaparro.com">Elver Chaparro Cardozo</a><br>
  <a href="https://atlasiconoclash.org">atlasiconoclash.org</a> · <a href="https://huggingface.co/datasets/Elvervisual/atlas-iconoclash-imagenes">banco de imágenes en Hugging Face</a>
</p>

<p align="center">
  <a href="https://elverchaparro.com"><img src=".github/identidad/elverchaparro-logo.png" alt="Elver Chaparro Cardozo · Investigación cualitativa · Creación · Estudios visuales · IA" width="380"></a>
</p>

---

# Atlas Iconoclash

Sitio web estático del macroproyecto de investigación-creación Atlas Iconoclash, de Elver Chaparro. Reúne montajes de imágenes relacionadas (mapa de constelación y palimpsesto por estratos de tiempo), un archivo de imágenes con fichas, conceptos con subpáginas, la revisión de literatura que sostiene el proyecto y un esquema de la arquitectura del sitio.

Está pensado para publicarse con GitHub Pages en `https://atlasiconoclash.org/`. Es HTML, CSS y JavaScript sin paso de compilación.

## Estructura

```
index.html              la aplicación (una sola página con rutas por hash)
404.html                página de error con la marca
favicon.svg             ícono “Ic” en bloques
apple-touch-icon.png    ícono para iOS (180 × 180)
robots.txt              permite indexar todo
.nojekyll               le dice a GitHub Pages que no procese el sitio con Jekyll
assets/css/atlas.css    estilos
assets/js/atlas.js      datos de los montajes, fichas y toda la lógica
assets/js/vendor/       d3 7.8.5 (licencia ISC, en d3-LICENSE.txt)
assets/img/             imágenes publicables (JPEG)
data/registros.json     registros incluidos de la revisión de literatura
```

Rutas de la página: `#entrada`, `#constelacion`, `#imagenes`, `#investigaciones`, `#conceptos`, `#espectro`, `#pathosformel`, `#arquitectura` y `#creditos`.

La biblioteca d3 (7.8.5) va incluida en `assets/js/vendor/`, así que el sitio no depende de un CDN para funcionar. La única dependencia externa son las fuentes Cormorant Garamond, IBM Plex Sans e IBM Plex Mono, que se cargan desde Google Fonts; si no cargan, el navegador usa Georgia y Helvetica.

## Verlo en local

Los registros se cargan con `fetch()`, que el navegador bloquea si se abre `index.html` directamente desde el disco (`file://`). Hay que servir la carpeta:

```
cd ruta/a/esta/carpeta
python3 -m http.server 8000
```

y abrir `http://localhost:8000/`. La página `404.html` usa rutas absolutas (`/favicon.svg`, enlace a `/`), así que se ve bien en el dominio propio pero no si el sitio vive en una subcarpeta.

## Añadir imágenes

1. Guardar el archivo en `assets/img/` con un nombre corto en minúsculas, sin espacios ni tildes (por ejemplo `richter-atlas.jpg`). Conviene un JPEG o WebP de unos 480 px de ancho para miniaturas.
2. En `assets/js/atlas.js`, añadir la clave al objeto `IMG` de la primera línea: `richter:"assets/img/richter-atlas.jpg"`.
3. En la ficha de la pieza (objeto `P`), poner `img:"richter"` y el crédito en `cred`.
4. Añadir el texto alternativo en el objeto `ALT` (misma clave).
5. Registrar autor, fuente y licencia en la sección de créditos.

Solo se publican imágenes en dominio público, con licencia libre o con permiso escrito. Las que no tienen permiso se listan en `PENDIENTE_PERMISO` (en `atlas.js`): el sitio las muestra como recuadro gris con el título y el texto “Imagen pendiente de permiso”. Hoy están ahí los 13 paneles del Bilderatlas Mnemosyne (escaneos de la edición de Akal) y el fotograma de *La cerca*. Sus archivos no están en este repositorio; cuando llegue el permiso, se copian a `assets/img/`, se añaden a `IMG` y se quitan de `PENDIENTE_PERMISO`.

Las piezas de archivo propio (*Anatomía abyecta*, *Ensamblaje*) siguen ocultas por el filtro `OCULTOS` y no tienen imagen en el sitio.

## Añadir o cambiar registros de investigación

`data/registros.json` es una lista de objetos con estos campos: `linea`, `titulo`, `autores` (lista), `año`, `publicado_en`, `doi`, `url`, `pais_region`, `enfoque`, `genealogia` y `resumen_propio`. Se genera a partir de la base de la revisión sistemática, tomando solo los registros con decisión “incluido”. Para añadir uno, se agrega un objeto con los mismos campos (los que no se sepan van como `null`). Los filtros de línea, genealogía y región se arman solos a partir de los datos.

## Licencias

- **Textos, conceptos, fichas, montajes y estructura del atlas**: © 2026 Elver Chaparro, licencia [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es) (Atribución-NoComercial-CompartirIgual 4.0 Internacional).
- **Código** (HTML, CSS, JS): licencia MIT, ver `LICENSE`.
- **Imágenes de terceros**: no están cubiertas por las licencias anteriores; cada una tiene la suya (dominio público o Creative Commons BY-SA). Las CC BY-SA exigen citar autor, fuente y licencia; eso está en la sección de créditos.
- **Fuentes tipográficas**: Cormorant Garamond, IBM Plex Sans e IBM Plex Mono se distribuyen con licencia SIL Open Font License. El favicon usa los contornos de la “I” y la “c” de Cormorant Garamond.

## Dominio propio (instrucciones, sin ejecutar)

El DNS todavía no está listo, por eso este repositorio **no** incluye el archivo `CNAME`. Cuando lo esté:

1. Subir el contenido de esta carpeta a la raíz de un repositorio de GitHub (rama `main`).
2. En el repositorio: *Settings → Pages → Build and deployment*, elegir *Deploy from a branch*, rama `main`, carpeta `/ (root)`.
3. En *Settings → Pages → Custom domain*, escribir `atlasiconoclash.org` y guardar. GitHub crea el archivo `CNAME` con ese contenido (también se puede crear a mano: un archivo llamado `CNAME` con la línea `atlasiconoclash.org`).
4. En el proveedor del dominio, crear estos registros DNS:
   - Cuatro registros `A` para `atlasiconoclash.org` (raíz, `@`): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - Opcional, para IPv6, cuatro registros `AAAA`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.
   - Un registro `CNAME` para `www` que apunte a `USUARIO.github.io` (el usuario u organización dueño del repositorio).
5. Conviene verificar el dominio en la cuenta de GitHub (*Settings → Pages → Verified domains*) para que nadie más pueda usarlo.
6. Cuando GitHub confirme el DNS (puede tardar hasta 24 horas), activar *Enforce HTTPS*.

Antes de seguir estos pasos, comprobar las direcciones IP en la documentación vigente de GitHub Pages (“Managing a custom domain for your GitHub Pages site”), porque pueden cambiar.

## Antes de publicar

- Llenar la sección `#creditos` con los créditos de imágenes y textos.
- Resolver los permisos de las imágenes listadas en `PENDIENTE_PERMISO`.
- Decidir las licencias de código y contenidos.
