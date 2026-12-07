/* Ficha de análisis de una obra en los tres niveles de Panofsky.
   Los datos salen de data/panofsky.json: cada rama de primer nivel con
   "analisis": "<id>" forma una cadena 01 → 02 → 03 → obra. Ruta: #analisis/<id>. */
(function () {
  const JSON_URL = "data/panofsky.json?v=20261207p";
  const NIVELES = [
    null,
    { n: "01", nombre: "Preiconográfico", pregunta: "¿Qué se ve?" },
    { n: "02", nombre: "Iconográfico", pregunta: "¿Qué tema o historia representa?" },
    { n: "03", nombre: "Iconológico", pregunta: "¿Qué revela de su autor y de su época?" }
  ];
  let datos = null, primera = true;
  const mini = s => (window.ATLAS_MINI ? window.ATLAS_MINI(s) : s);

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const sinPrefijo = t => String(t || "").replace(/^Nivel 0\d · [^.]+\.\s*/, "");

  async function cargar() {
    if (datos) return datos;
    const r = await fetch(JSON_URL);
    datos = await r.json();
    return datos;
  }

  // Devuelve [{id, cadena:[n1,n2,n3,obra]}] para cada rama marcada como análisis.
  function analisis(d) {
    return (d.datos.children || []).filter(n => n.analisis).map(n1 => {
      const cadena = [n1];
      let n = n1;
      while (n.children && n.children.length) { n = n.children[0]; cadena.push(n); }
      return { id: n1.analisis, cadena };
    });
  }

  function pieza(obra) {
    const P = window.ATLAS_PIEZAS || {}, IMG = window.ATLAS_IMG || {};
    const p = P[obra.pieza] || {};
    return { p, src: p.img && IMG[p.img] ? IMG[p.img] : null };
  }

  // Entrada del índice editorial de análisis: título enlazado y autor · fecha.
  function itemLista(a) {
    const obra = a.cadena[a.cadena.length - 1];
    const { p } = pieza(obra);
    const meta = `${p.autor || obra.autor || ""}${(p.fecha || obra.anio) ? " · " + (p.fecha || obra.anio) : ""}`;
    return `<li><a href="#analisis/${esc(a.id)}">${esc(p.n || obra.nombre)}</a>${meta ? ` <span>${esc(meta)}</span>` : ""}</li>`;
  }

  function columna(nodo, i, obraId) {
    const cred = src => (window.ATLAS_CREDITO ? window.ATLAS_CREDITO(src, obraId) : "");
    const nv = NIVELES[i];
    const det = Array.isArray(nodo.detalles) && nodo.detalles.length
      ? `<div class="ana-detalles">${nodo.detalles.map(([src, pie, forma]) => `<figure${forma === "ancho" ? ' class="ancho"' : ""}><button type="button" data-zoom="${esc(src)}" data-pie="${esc(pie)}" aria-label="Ampliar: ${esc(pie)}"><img src="${esc(mini(src))}" alt="" loading="lazy"></button><figcaption>${esc(pie)}${cred(src) ? `<span class="ana-cred">${esc(cred(src))}</span>` : ""}</figcaption></figure>`).join("")}</div>` : "";
    const guia = Array.isArray(nodo.guia) && nodo.guia.length
      ? `<dl class="ana-guia">${nodo.guia.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>` : "";
    return `<article class="ana-col">
      <header><span class="rot"><span class="ana-num">${nv.n}</span> ${nv.nombre}</span><h3>${esc(nv.pregunta)}</h3></header>
      <h4>${esc(nodo.nombre)}</h4>
      <p>${esc(sinPrefijo(nodo.resumen))}</p>
      ${det}
      ${guia}
      ${nodo.fuente ? `<p class="ana-fuente">${esc(nodo.fuente)}</p>` : ""}
    </article>`;
  }

  function zoom(src, pie) {
    let dlg = document.getElementById("ana-zoom");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "ana-zoom";
      dlg.className = "ana-zoom";
      dlg.setAttribute("aria-labelledby", "ana-zoom-pie");
      dlg.innerHTML = `<form method="dialog"><button aria-label="Cerrar">Cerrar ×</button></form><div class="ana-zoom-lienzo"><img alt=""></div><p id="ana-zoom-pie"></p>`;
      dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
      document.body.appendChild(dlg);
    }
    dlg.querySelector("img").src = src;
    dlg.querySelector("img").alt = pie;
    dlg.querySelector("p").textContent = pie;
    dlg.showModal();
  }

  async function pintarFicha(id) {
    const cuerpo = document.getElementById("ana-cuerpo");
    if (!cuerpo) return;
    let lista;
    try { lista = analisis(await cargar()); } catch (_) { cuerpo.innerHTML = `<p>No se pudo cargar <code>${JSON_URL}</code>.</p>`; return; }
    const a = lista.find(x => x.id === id) || (id ? null : lista[0]);
    const tit = document.getElementById("ana-titulo"), intro = document.getElementById("ana-intro");
    if (!a) {
      tit.textContent = "Análisis";
      intro.textContent = "";
      cuerpo.innerHTML = `<p>No hay un análisis con ese nombre. Estos son los disponibles:</p><ul class="ana-indice">${lista.map(itemLista).join("")}</ul>`;
      return;
    }
    const obra = a.cadena[a.cadena.length - 1];
    const { p, src } = pieza(obra);
    tit.textContent = p.n || obra.nombre;
    intro.textContent = `${p.autor || obra.autor || ""}${(p.fecha || obra.anio) ? " · " + (p.fecha || obra.anio) : ""}. Lectura en los tres niveles de Erwin Panofsky: de izquierda a derecha, lo que se ve, lo que representa y lo que revela de su tiempo.`;
    document.title = (p.n || obra.nombre) + " · Análisis · Atlas Iconoclash";
    const otros = lista.filter(x => x.id !== a.id);
    cuerpo.innerHTML = `
      <div class="ana-obra">
        ${src ? `<button type="button" class="ana-obra-img" data-zoom="${esc(src)}" data-pie="${esc((p.n || obra.nombre) + (p.autor ? " · " + p.autor : ""))}" aria-label="Ampliar: ${esc(p.n || obra.nombre)}"><img src="${esc(src)}" alt="${esc(window.ATLAS_ALT && p.img ? window.ATLAS_ALT(p) : (p.n || obra.nombre))}"></button>` : ""}
        <div class="ana-obra-txt">
          <span class="rot">La obra</span>
          ${p.fuente ? `<p>${esc(p.fuente)}</p>` : ""}
          <ol class="ana-pasos">
            <li><b>01 Preiconográfico.</b> Describe formas, figuras y gestos con la sola experiencia práctica, sin nombrar todavía el tema.</li>
            <li><b>02 Iconográfico.</b> Reconoce temas, historias y alegorías con ayuda de textos y de la tradición de imágenes.</li>
            <li><b>03 Iconológico.</b> Interpreta la obra como síntoma de una persona, una época o una cultura.</li>
          </ol>
          ${p.cred ? `<p class="ana-fuente"><b>Imagen y derechos.</b> ${esc(p.cred)}${p.ver ? ` <a href="${esc(p.ver)}" target="_blank" rel="noopener noreferrer">Ver la fuente ↗</a>` : ""}</p>` : ""}
        </div>
      </div>
      <div class="ana-niveles">${a.cadena.slice(0, 3).map((n, i) => columna(n, i + 1, obra.pieza)).join("")}</div>
      <div class="ana-pie">
        <a href="#iconologia">← Volver al mapa de Iconografía e iconología</a>
        <a href="#imagenes/${esc(obra.pieza || "")}">Ver la obra en Imágenes</a>
      </div>
      ${otros.length ? `<div class="ana-otros"><span class="rot">Otros análisis</span><ul class="ana-indice">${otros.map(itemLista).join("")}</ul></div>` : ""}
    `;
    cuerpo.querySelectorAll("[data-zoom]").forEach(b => b.addEventListener("click", () => zoom(b.dataset.zoom, b.dataset.pie)));
    // Al llegar desde otra vista u otra ficha: arriba y foco en el título.
    if (!primera) { scrollTo(0, 0); tit.focus({ preventScroll: true }); }
    primera = false;
  }

  async function pintarListaIco() {
    const host = document.getElementById("ana-lista-ico");
    if (!host || host.dataset.listo) return;
    try {
      host.innerHTML = analisis(await cargar()).map(itemLista).join("");
      host.dataset.listo = "1";
    } catch (_) { /* sin datos: queda el enlace estático del HTML */ }
  }

  function alCambiar(v) {
    if (v === "analisis") pintarFicha(decodeURIComponent((location.hash.split("/")[1] || "")));
    if (v === "iconologia") pintarListaIco();
  }
  addEventListener("atlas:vista", e => alCambiar(e.detail && e.detail.vista));
  const h = location.hash.slice(1);
  if (h.startsWith("analisis")) alCambiar("analisis");
  if (h === "iconologia") alCambiar("iconologia");
})();
