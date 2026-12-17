(function () {
  "use strict";

  function piezasMap() { return window.ATLAS_PIEZAS || {}; }
  function imgMap() { return window.ATLAS_IMG || {}; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }
  function nombreCorto(txt, max) {
    return txt.length > max ? txt.slice(0, max - 1) + "…" : txt;
  }
  function colorDeNodo(d) {
    let cur = d;
    while (cur) {
      if (cur.data && cur.data.color) return cur.data.color;
      cur = cur.parent;
    }
    return "#5f5c57";
  }
  function contarHojas(node) {
    if (!node.children || !node.children.length) return node.depth === 4 ? 1 : 0;
    return node.children.reduce((acc, c) => acc + contarHojas(c), 0);
  }
  function extraerAnio(str) {
    const s = String(str || "");
    const m = s.match(/\d{4}/);
    if (m) return +m[0];
    if (/XV\b/i.test(s)) return 1450;
    if (/XVIII/i.test(s)) return 1750;
    return 1950;
  }

  // Modo editor: se activa con ?clave=<clave privada>. Aquí solo se guarda la
  // huella SHA-256 de la clave, no la clave. Queda recordado en este navegador; sale con ?editar=0.
  // Es una barrera de interfaz: las ediciones se guardan solo en el navegador.
  const EDITOR_KEY = "atlas_modo_editor";
  const EDITOR_HASH = "eeb57919dd72eeb4eb965f01b2bf8b6679b874ea0dd2f4713aec4534c6b88db8";
  (async function verificarClaveEditor() {
    try {
      const url = new URL(location.href);
      const q = url.searchParams;
      if (q.get("editar") === "0") localStorage.removeItem(EDITOR_KEY);
      const clave = q.get("clave");
      if (clave && window.crypto && crypto.subtle) {
        const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(clave));
        const hex = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
        if (hex === EDITOR_HASH) localStorage.setItem(EDITOR_KEY, "1");
      }
      if (q.has("clave") || q.has("editar")) {
        q.delete("clave"); q.delete("editar");
        history.replaceState(null, "", url.pathname + (q.toString() ? "?" + q : "") + url.hash);
      }
    } catch (_) {}
  })();
  function esModoEditor() {
    try { return localStorage.getItem(EDITOR_KEY) === "1"; } catch (_) { return false; }
  }

  function crearTablero(cfg) {
    const PFX = cfg.prefijo;
    const NIVELES = cfg.niveles;
    const STORAGE_KEY = cfg.storageKey;
    const el = s => document.getElementById(PFX + "-" + s);

    let datosRaw = null;
    let iniciado = false;
    let modo = "arquitectura";
    let filtroOp = "todas";
    let seleccionId = null;
    let hoverId = null;
    let tourActivo = false;
    let tourTimer = null;
    let tourIdx = 0;
    let sim = null;
    let dragMoved = false;
    let esfera3D = false;
    let rotX = 0.28;
    let rotY = -0.35;
    let camScale3D = 0.92;
    let arrastrandoEsfera = false;
    let ultX = 0;
    let ultY = 0;
    let ultimoOrden = "";
    let tiempo = 0;
    let rafId = null;

    let svg = null;
    let gRaiz = null;
    let gGuias = null;
    let gLinks = null;
    let gNodos = null;
    let zoom = null;
    let rootActual = null;
    let nodosData = [];
    let linksData = [];
    let linkSel = null;
    let nodoSelDOM = null;
    let gRel = null;
    let relSel = null;
    let relLblSel = null;
    let verRelaciones = true;

    // Paneles: cada rama marcada como ejemplo es un panel numerado (1, 2, 3…).
    // Las relaciones entre paneles vienen en datosRaw.relaciones [{a, b, concepto, nota}].
    function panelesLista() {
      if (!cfg.paneles || !datosRaw) return [];
      return (datosRaw.datos.children || []).filter(c => c.ejemplo)
        .map((c, i) => ({ id: c.id, num: i + 1, titulo: c.panel || c.nombre }));
    }
    function numPanel(id) { const p = panelesLista().find(x => x.id === id); return p ? p.num : ""; }
    function panelDe(n) { const a = n ? n.ancestors().find(x => x.depth === 1) : null; return a && a.data.ejemplo ? a.data.id : null; }

    function actualizarPaneles(nodoSel) {
      const host = el("paneles");
      if (!host || !cfg.paneles) return;
      const lista = panelesLista(), pf = panelDe(nodoSel);
      const firma = lista.map(p => p.id).join() + "|" + pf + "|" + (datosRaw.relaciones || []).length;
      if (host.dataset.firma === firma) return;
      host.dataset.firma = firma;
      const tit = id => { const p = lista.find(x => x.id === id); return p ? `${p.num} · ${p.titulo}` : id; };
      const rels = pf ? (datosRaw.relaciones || []).filter(r => r.a === pf || r.b === pf) : [];
      host.innerHTML = `
        <div class="ico-pan-lista" role="group" aria-label="Paneles">
          <span class="g-rot">Paneles</span>
          ${lista.map(p => `<button type="button" class="ico-pan" data-panel-id="${esc(p.id)}" aria-pressed="${p.id === pf}"><b>${p.num}</b> ${esc(p.titulo)}</button>`).join("")}
          <button type="button" class="ico-pan ico-pan-nuevo" data-nuevo-panel>+ Nuevo panel</button>
        </div>
        ${pf
          ? (rels.length
            ? `<ul class="ico-pan-rel" aria-label="Relaciones del panel ${numPanel(pf)}">${rels.map(r => {
                const otro = r.a === pf ? r.b : r.a;
                return `<li><span class="ico-pan-con">${esc(r.concepto)}</span> con <button type="button" data-panel-id="${esc(otro)}">${esc(tit(otro))}</button>${r.nota ? `<span class="ico-pan-nota">${esc(r.nota)}</span>` : ""}</li>`;
              }).join("")}</ul>`
            : `<p class="ico-pan-ayuda">Este panel todavía no tiene relaciones con otros.</p>`)
          : `<p class="ico-pan-ayuda">Elige un panel para ver su recorrido por los tres niveles y sus relaciones con los demás. Las líneas punteadas del mapa unen los paneles que comparten un concepto.</p>`}`;
      host.querySelectorAll("[data-panel-id]").forEach(b => b.addEventListener("click", () => {
        detenerTour();
        seleccionId = b.dataset.panelId;
        aplicarEstadoVisual();
      }));
      const bn = host.querySelector("[data-nuevo-panel]");
      if (bn) bn.addEventListener("click", abrirModalPanel);
    }

    function insertarPanel(it, guardar = true) {
      if (!datosRaw || !it || !it.id) return;
      const kids = datosRaw.datos.children = datosRaw.datos.children || [];
      if (kids.some(c => c.id === "pre-" + it.id)) return;
      const fuente = it.fuente || "";
      const rama = {
        id: "pre-" + it.id, nombre: it.titulo, panel: it.titulo, nivel: 1, color: "#2F5D8A", ejemplo: true,
        resumen: "Nivel 01 · Preiconográfico. " + it.n1, fuente,
        children: [{
          id: "ico-" + it.id, nombre: it.t2, nivel: 2, resumen: "Nivel 02 · Iconográfico. " + it.n2, fuente,
          children: [{
            id: "icol-" + it.id, nombre: it.t3, nivel: 3, resumen: "Nivel 03 · Iconológico. " + it.n3, fuente,
            children: [{ id: it.id, nombre: it.obra, nivel: 4, pieza: it.id, anio: it.anio || "", autor: it.autor || "" }]
          }]
        }]
      };
      const ultimo = kids.reduce((m, c, i) => (c.ejemplo ? i : m), -1);
      kids.splice(ultimo + 1, 0, rama);
      const P = piezasMap(), IMG = imgMap();
      P[it.id] = { t: "obra", n: it.obra, autor: it.autor || "", fecha: it.anio || "", fuente, img: it.img ? it.id : undefined };
      if (it.img) IMG[it.id] = it.img;
      if (it.rel) {
        datosRaw.relaciones = datosRaw.relaciones || [];
        datosRaw.relaciones.push({ a: it.rel, b: "pre-" + it.id, concepto: it.con || "relación", nota: "" });
      }
      if (guardar) {
        try {
          const L = JSON.parse(localStorage.getItem(STORAGE_KEY + "_paneles") || "[]");
          L.push(it);
          localStorage.setItem(STORAGE_KEY + "_paneles", JSON.stringify(L));
        } catch (_) {}
      }
    }

    function reducirImagen(file) {
      return new Promise(res => {
        if (!file) { res(""); return; }
        const fr = new FileReader();
        fr.onload = () => {
          const im = new Image();
          im.onload = () => {
            const k = Math.min(1, 900 / Math.max(im.width, im.height));
            const c = document.createElement("canvas");
            c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
            c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
            res(c.toDataURL("image/jpeg", 0.82));
          };
          im.onerror = () => res("");
          im.src = fr.result;
        };
        fr.onerror = () => res("");
        fr.readAsDataURL(file);
      });
    }

    function abrirModalPanel() {
      if (!esModoEditor()) { abrirModalSuscripcion("Nuevo panel"); return; }
      const modal = asegurarModal();
      if (!modal) return;
      modal.hidden = false;
      const lista = panelesLista();
      el("modal-titulo").textContent = `Nuevo panel · ${lista.length + 1}`;
      el("modal-acc").innerHTML = `<button type="button" id="${PFX}-modal-cerrar">Cerrar ×</button>`;
      el("modal-cuerpo").innerHTML = `
        <form class="tax-form" id="${PFX}-form-panel">
          <label>Nombre del panel *<input type="text" name="titulo" required maxlength="40" placeholder="Ej. La Anunciación"></label>
          <div class="tax-form-grid">
            <label>Obra *<input type="text" name="obra" required placeholder="Título de la obra"></label>
            <label>Autor<input type="text" name="autor" placeholder="Ej. Fra Angelico"></label>
          </div>
          <div class="tax-form-grid">
            <label>Año / Época<input type="text" name="anio" placeholder="Ej. c. 1440"></label>
            <label>Imagen<input type="file" name="img" accept="image/*"></label>
          </div>
          <label>${esc(NIVELES[1])}: lo que se ve *<textarea name="n1" rows="3" required placeholder="Formas, figuras, objetos y gestos, sin nombrar todavía el tema."></textarea></label>
          <label>${esc(NIVELES[2])}: título *<input type="text" name="t2" required placeholder="El tema, la historia o la alegoría"></label>
          <label>${esc(NIVELES[2])}: análisis *<textarea name="n2" rows="3" required></textarea></label>
          <label>${esc(NIVELES[3])}: título *<input type="text" name="t3" required placeholder="Lo que la obra revela de su autor y su tiempo"></label>
          <label>${esc(NIVELES[3])}: interpretación *<textarea name="n3" rows="3" required></textarea></label>
          <div class="tax-form-grid">
            <label>Se relaciona con<select name="rel"><option value="">Ningún panel</option>${lista.map(p => `<option value="${esc(p.id)}">${p.num} · ${esc(p.titulo)}</option>`).join("")}</select></label>
            <label>Concepto que los une<input type="text" name="con" placeholder="Ej. síntoma cultural"></label>
          </div>
          <label>Fuente<input type="text" name="fuente" placeholder="Autor, obra, páginas"></label>
          <p class="tax-fuente" style="margin:0">El panel queda guardado en este navegador. Para publicarlo en el sitio, usa Exportar JSON.</p>
          <div class="tax-form-acc">
            <button type="button" id="${PFX}-pf-cancelar">Cancelar</button>
            <button type="submit" class="tax-btn-ok">Crear panel</button>
          </div>
        </form>`;
      const cerrar = () => { modal.hidden = true; };
      el("modal-cerrar").addEventListener("click", cerrar);
      el("pf-cancelar").addEventListener("click", cerrar);
      el("form-panel").addEventListener("submit", async e => {
        e.preventDefault();
        const f = new FormData(e.target), v = k => String(f.get(k) || "").trim();
        const it = {
          id: "panel-" + Date.now().toString(36), titulo: v("titulo"), obra: v("obra"), autor: v("autor"), anio: v("anio"),
          n1: v("n1"), t2: v("t2"), n2: v("n2"), t3: v("t3"), n3: v("n3"), rel: v("rel"), con: v("con"), fuente: v("fuente"),
          img: await reducirImagen(f.get("img") && f.get("img").size ? f.get("img") : null)
        };
        insertarPanel(it, true);
        cerrar();
        construirGrafo(false);
        seleccionId = "pre-" + it.id;
        aplicarEstadoVisual();
      });
    }

    function filtrarDatos(raw, opId) {
      if (!raw) return null;
      if (opId === "todas") return raw.datos;
      return { ...raw.datos, children: (raw.datos.children || []).filter(op => op.id === opId) };
    }

    function pictogramaOperacion(g, icono, color, yOff = -8) {
      if (icono === "ruptura") {
        g.append("path").attr("d", `M-7,${yOff - 7} L7,${yOff + 7} M7,${yOff - 7} L-7,${yOff + 7}`)
          .attr("stroke", color).attr("stroke-width", 2).attr("stroke-linecap", "round");
      } else if (icono === "veneracion") {
        g.append("circle").attr("cy", yOff).attr("r", 7).attr("fill", "none").attr("stroke", color).attr("stroke-width", 1.8);
        g.append("circle").attr("cy", yOff).attr("r", 2.4).attr("fill", color);
      } else if (icono === "montaje") {
        g.append("rect").attr("x", -8).attr("y", yOff - 6).attr("width", 7).attr("height", 12).attr("fill", "none").attr("stroke", color).attr("stroke-width", 1.6);
        g.append("rect").attr("x", 1).attr("y", yOff - 6).attr("width", 7).attr("height", 12).attr("fill", "none").attr("stroke", color).attr("stroke-width", 1.6);
      } else if (icono === "lupa") {
        g.append("circle").attr("cx", -2).attr("cy", yOff - 2).attr("r", 5.5).attr("fill", "none").attr("stroke", color).attr("stroke-width", 1.8);
        g.append("path").attr("d", `M2,${yOff + 2} L7,${yOff + 7}`).attr("stroke", color).attr("stroke-width", 2).attr("stroke-linecap", "round");
      } else if (icono === "archivo") {
        g.append("path").attr("d", `M-7,${yOff - 5} H7 M-7,${yOff} H7 M-7,${yOff + 5} H3`)
          .attr("stroke", color).attr("stroke-width", 1.8).attr("stroke-linecap", "round");
      }
    }

    function asegurarModal() {
      const escEl = el("escenario");
      if (!escEl) return null;
      let modal = el("modal");
      if (!modal) {
        modal = document.createElement("div");
        modal.id = PFX + "-modal";
        modal.className = "tax-modal";
        modal.hidden = true;
        modal.innerHTML = `
          <div class="tax-modal-top">
            <h3 id="${PFX}-modal-titulo"></h3>
            <div class="tax-modal-acc" id="${PFX}-modal-acc"></div>
          </div>
          <div class="tax-modal-cuerpo" id="${PFX}-modal-cuerpo"></div>
        `;
        escEl.appendChild(modal);
      }
      return modal;
    }

    function abrirVisorImagen(titulo, src, autor) {
      const modal = asegurarModal();
      if (!modal) return;
      modal.hidden = false;
      el("modal-titulo").textContent = titulo + (autor ? " · " + autor : "");
      el("modal-acc").innerHTML = `<button type="button" id="${PFX}-modal-cerrar">Cerrar ×</button>`;
      el("modal-cuerpo").innerHTML = `<img class="tax-zoom-full" src="${esc(src)}" alt="${esc(titulo)}">`;
      el("modal-cerrar").addEventListener("click", () => { modal.hidden = true; });
    }

    function renderizarMosaicoEnPanel(nodo, dispInicial = "cuadrado") {
      const host = el("mosaico-inline");
      if (!host) return;
      const hojas = [];
      const recolectar = n => {
        if (n.depth === 4) hojas.push(n);
        else (n.children || []).forEach(recolectar);
      };
      recolectar(nodo);

      const P = piezasMap(), IMG = imgMap();
      host.hidden = false;
      host.innerHTML = `
        <div class="tax-mosaico-head">
          <span>Mosaico · ${esc(nodo.data.nombre)} (${hojas.length})</span>
          <button type="button" id="${PFX}-mosaico-cerrar">Ocultar</button>
        </div>
        <div class="tax-panel-grid" data-disp="${dispInicial}">
          ${hojas.map((h, i) => {
            const p = P[h.data.pieza] || {};
            const src = p.img && IMG[p.img] ? IMG[p.img] : null;
            return `<figure class="tax-panel-item" data-idx="${i}">
              ${src ? `<img src="${esc(src)}" alt="${esc(p.n || h.data.nombre)}" loading="lazy" style="cursor:zoom-in">` : `<div class="tax-panel-ph">${esc(p.n || h.data.nombre)}</div>`}
              <figcaption>${esc(p.n || h.data.nombre)}<small>${esc(p.autor || h.data.autor || "")}${(p.fecha || h.data.anio) ? " · " + esc(p.fecha || h.data.anio) : ""}</small></figcaption>
            </figure>`;
          }).join("")}
        </div>
      `;
      host.querySelectorAll("img").forEach(im => {
        const fig = im.closest(".tax-panel-item");
        const h = hojas[+(fig && fig.dataset.idx ? fig.dataset.idx : 0)];
        const p = h ? (P[h.data.pieza] || {}) : {};
        im.addEventListener("click", () => abrirVisorImagen(p.n || (h && h.data.nombre) || "", im.src, p.autor || (h && h.data.autor)));
      });
      const bCerrar = el("mosaico-cerrar");
      if (bCerrar) bCerrar.addEventListener("click", () => {
        host.hidden = true;
        host.innerHTML = "";
        el("cuerpo").querySelectorAll("[data-panel]").forEach(b => b.setAttribute("aria-pressed", "false"));
      });
      host.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    function cargarPersonalizadas() {
      try {
        const lista = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        if (Array.isArray(lista)) lista.forEach(item => insertarPiezaEnDatos(item, false));
        if (cfg.paneles) {
          const pan = JSON.parse(localStorage.getItem(STORAGE_KEY + "_paneles") || "[]");
          if (Array.isArray(pan)) pan.forEach(it => insertarPanel(it, false));
        }
      } catch (_) {}
    }

    function insertarPiezaEnDatos(item, guardar = true) {
      if (!datosRaw || !item || !item.mecanismoId) return;
      let mecObj = null;
      (datosRaw.datos.children || []).forEach(op => (op.children || []).forEach(dom => (dom.children || []).forEach(mec => {
        if (mec.id === item.mecanismoId) mecObj = mec;
      })));
      if (!mecObj) return;
      mecObj.children = mecObj.children || [];
      const idxExist = mecObj.children.findIndex(c => c.id === item.id);
      const hojaData = {
        id: item.id, nombre: item.nombre, nivel: 4, pieza: item.id,
        anio: item.anio || "2026", autor: item.autor || "Archivo propio"
      };
      if (idxExist >= 0) mecObj.children[idxExist] = hojaData;
      else mecObj.children.push(hojaData);

      const P = piezasMap(), IMG = imgMap();
      P[item.id] = {
        t: "obra", n: item.nombre, autor: item.autor || "Archivo propio",
        fecha: item.anio || "2026", fuente: item.fuente || "", nota: item.nota || "",
        cred: item.cred || "", gesto: item.gesto || "",
        img: item.imgSrc ? item.id : (P[item.id] && P[item.id].img)
      };
      if (item.imgSrc) IMG[item.id] = item.imgSrc;
      if (guardar) guardarPersonalizada(item);
    }

    function guardarPersonalizada(item) {
      try {
        const lista = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        const i = lista.findIndex(x => x.id === item.id);
        if (i >= 0) lista[i] = item;
        else lista.push(item);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
      } catch (_) {}
    }

    function abrirModalSuscripcion(accion) {
      const modal = asegurarModal();
      if (!modal) return;
      modal.hidden = false;
      el("modal-titulo").textContent = "Acceso por suscripción";
      el("modal-acc").innerHTML = `<button type="button" id="${PFX}-modal-cerrar">Cerrar ×</button>`;
      el("modal-cuerpo").innerHTML = `
        <div class="tax-form" style="max-width:440px">
          <p class="tax-desc" style="margin:0">La función <b>${esc(accion)}</b> y la gestión del banco de tableros forman parte de la versión para suscriptores e investigadores invitados.</p>
          <p class="tax-fuente" style="margin:0">Si ya tienes enlace de suscripción, ábrelo desde tu correo o solicita acceso a <a href="mailto:investigium.lab@gmail.com">investigium.lab@gmail.com</a>.</p>
          <div class="tax-form-acc">
            <button type="button" class="tax-btn-ok" id="${PFX}-sub-ok">Entendido</button>
          </div>
        </div>
      `;
      const cerrar = () => { modal.hidden = true; };
      el("modal-cerrar").addEventListener("click", cerrar);
      el("sub-ok").addEventListener("click", cerrar);
    }

    function abrirModalAgregar(piezaEditar = null) {
      if (!esModoEditor()) { abrirModalSuscripcion(piezaEditar ? "Editar ficha" : "Añadir pieza"); return; }
      const modal = asegurarModal();
      if (!modal || !datosRaw) return;
      modal.hidden = false;
      const ops = datosRaw.datos.children || [];
      const P = piezasMap(), IMG = imgMap();
      const prev = piezaEditar ? (P[piezaEditar.data.pieza] || {}) : {};
      const esEdicion = !!piezaEditar;

      el("modal-titulo").textContent = esEdicion ? "Editar ficha de la pieza" : "Añadir nueva pieza al tablero";
      el("modal-acc").innerHTML = `<button type="button" id="${PFX}-modal-cerrar">Cerrar ×</button>`;
      el("modal-cuerpo").innerHTML = `
        <form class="tax-form" id="${PFX}-form-nueva">
          <label>Título de la pieza *<input type="text" name="nombre" required value="${esc(esEdicion ? (prev.n || piezaEditar.data.nombre) : "")}" placeholder="Ej. San Miguel Arcángel"></label>
          <div class="tax-form-grid">
            <label>Autor / Creador<input type="text" name="autor" value="${esc(esEdicion ? (prev.autor || piezaEditar.data.autor || "") : "")}" placeholder="Ej. Guido Reni"></label>
            <label>Año / Época<input type="text" name="anio" value="${esc(esEdicion ? (prev.fecha || piezaEditar.data.anio || "") : "")}" placeholder="Ej. 1636 · siglo XVII"></label>
          </div>
          <label>Fuente / Museo / Archivo<input type="text" name="fuente" value="${esc(esEdicion ? (prev.fuente || "") : "")}" placeholder="Ej. Óleo sobre lienzo, Roma. Colección..."></label>
          <div class="tax-form-grid">
            <label>Crédito / Derechos<input type="text" name="cred" value="${esc(esEdicion ? (prev.cred || "") : "")}" placeholder="Ej. Dominio público / Archivo propio"></label>
            <label>Gesto (Latour)
              <select name="gesto">
                <option value="">Sin asignar</option>
                <option value="A"${prev.gesto === "A" ? " selected" : ""}>A · Contra todas las imágenes</option>
                <option value="B"${prev.gesto === "B" ? " selected" : ""}>B · Contra congelarlas</option>
                <option value="C"${prev.gesto === "C" ? " selected" : ""}>C · Ataca al adversario</option>
                <option value="D"${prev.gesto === "D" ? " selected" : ""}>D · Rompe sin saberlo</option>
                <option value="E"${prev.gesto === "E" ? " selected" : ""}>E · Burla / ambigüedad</option>
              </select>
            </label>
          </div>
          <div class="tax-form-grid">
            <label>${esc(NIVELES[1])}<select name="op" id="${PFX}-tf-op">${ops.map(o => `<option value="${esc(o.id)}">${esc(o.nombre)}</option>`).join("")}</select></label>
            <label>${esc(NIVELES[2])}<select name="dom" id="${PFX}-tf-dom"></select></label>
          </div>
          <label>${esc(NIVELES[3])}<select name="mec" id="${PFX}-tf-mec"></select></label>
          <div class="tax-form-grid">
            <label>URL de imagen (opcional)<input type="url" name="imgUrl" value="${esc(esEdicion && prev.img && IMG[prev.img] && !IMG[prev.img].startsWith("data:") ? IMG[prev.img] : "")}" placeholder="https://..."></label>
            <label>O subir archivo local<input type="file" name="imgFile" id="${PFX}-tf-file" accept="image/*"></label>
          </div>
          <label>Nota / lectura visual<textarea name="nota" placeholder="Descripción, contexto histórico y lectura visual de la obra...">${esc(esEdicion ? (prev.nota || "") : "")}</textarea></label>
          <p class="tax-fuente" style="margin:0"><b>Importante:</b> los cambios se guardan solo en este navegador. Para que aparezcan en el sitio publicado, usa <b>Exportar JSON</b> y reemplaza <code>${esc(cfg.jsonUrl)}</code> en el repositorio.</p>
          <div class="tax-form-acc">
            <button type="button" id="${PFX}-tf-cancelar">Cancelar</button>
            <button type="submit" class="tax-btn-ok">${esEdicion ? "Guardar cambios" : "Agregar al mapa"}</button>
          </div>
        </form>
      `;

      const selOp = el("tf-op"), selDom = el("tf-dom"), selMec = el("tf-mec");
      const actualizarMecs = (mecSelId = null) => {
        const op = ops.find(o => o.id === selOp.value) || ops[0];
        const dom = (op.children || []).find(d => d.id === selDom.value) || (op.children || [])[0];
        selMec.innerHTML = (dom && dom.children ? dom.children : []).map(m => `<option value="${esc(m.id)}">${esc(m.nombre)}</option>`).join("");
        if (mecSelId) selMec.value = mecSelId;
      };
      const actualizarDoms = (domSelId = null, mecSelId = null) => {
        const op = ops.find(o => o.id === selOp.value) || ops[0];
        selDom.innerHTML = (op && op.children ? op.children : []).map(d => `<option value="${esc(d.id)}">${esc(d.nombre)}</option>`).join("");
        if (domSelId) selDom.value = domSelId;
        actualizarMecs(mecSelId);
      };
      selOp.addEventListener("change", () => actualizarDoms());
      selDom.addEventListener("change", () => actualizarMecs());

      if (esEdicion && piezaEditar.parent) {
        const mecId = piezaEditar.parent.data.id;
        const domId = piezaEditar.parent.parent ? piezaEditar.parent.parent.data.id : null;
        const opId = piezaEditar.parent.parent && piezaEditar.parent.parent.parent ? piezaEditar.parent.parent.parent.data.id : null;
        if (opId) selOp.value = opId;
        actualizarDoms(domId, mecId);
      } else {
        actualizarDoms();
      }

      let dataUrlLocal = esEdicion && prev.img && IMG[prev.img] ? IMG[prev.img] : "";
      el("tf-file").addEventListener("change", e => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => { dataUrlLocal = String(r.result || ""); };
        r.readAsDataURL(f);
      });

      const cerrar = () => { modal.hidden = true; };
      el("modal-cerrar").addEventListener("click", cerrar);
      el("tf-cancelar").addEventListener("click", cerrar);

      el("form-nueva").addEventListener("submit", e => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const nuevaMec = String(fd.get("mec") || "");
        if (esEdicion && piezaEditar.parent && piezaEditar.parent.data.id !== nuevaMec) {
          piezaEditar.parent.data.children = (piezaEditar.parent.data.children || []).filter(c => c.id !== piezaEditar.data.id);
        }
        const item = {
          id: esEdicion ? piezaEditar.data.id : (PFX + "-custom-" + Date.now()),
          nombre: String(fd.get("nombre") || "").trim(),
          autor: String(fd.get("autor") || "").trim(),
          anio: String(fd.get("anio") || "").trim() || "2026",
          fuente: String(fd.get("fuente") || "").trim(),
          cred: String(fd.get("cred") || "").trim(),
          gesto: String(fd.get("gesto") || "").trim(),
          mecanismoId: nuevaMec,
          imgSrc: String(fd.get("imgUrl") || "").trim() || dataUrlLocal,
          nota: String(fd.get("nota") || "").trim()
        };
        if (!item.nombre || !item.mecanismoId) return;
        insertarPiezaEnDatos(item, true);
        seleccionId = item.id;
        cerrar();
        construirGrafo(true);
      });
    }

    function exportarJSON() {
      if (!esModoEditor()) { abrirModalSuscripcion("Exportar JSON"); return; }
      if (!datosRaw) return;
      const blob = new Blob([JSON.stringify(datosRaw, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = cfg.jsonUrl.split("?")[0].split("/").pop() || "tablero.json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function esEjemplo(n) { return n.ancestors().some(a => a.data && a.data.ejemplo); }
    function analisisDe(n) { const a = n.ancestors().find(x => x.data && x.data.analisis); return a ? a.data.analisis : null; }

    function actualizarTarjeta(root, dSel) {
      const rutaEl = el("ruta"), cuerpoEl = el("cuerpo");
      if (!rutaEl || !cuerpoEl) return;

      const nodo = dSel || root;
      const cadena = nodo.ancestors().reverse().filter(n => n.depth > 0);
      const P = piezasMap(), IMG = imgMap();

      if (!cadena.length) {
        rutaEl.innerHTML = `<span class="tax-crumb activo"><b>00</b> ${esc(cfg.tituloGeneral)}</span>`;
        const nHojas = contarHojas(root);
        const nOps = (root.children || []).length;
        cuerpoEl.innerHTML = `
          <h3>${esc(datosRaw.nombre)}</h3>
          <p class="tax-desc">${esc(datosRaw.descripcion)}</p>
          <div class="tax-meta"><span>${nOps} categorías raíz</span><span>${nHojas} casos documentados</span></div>
          <p class="tax-pista">Pasa el cursor, arrastra cualquier pieza o haz clic para iluminar su cadena completa.</p>
        `;
        return;
      }

      rutaEl.innerHTML = `<div class="tax-timeline">${cadena.map((n, idx) => {
        const col = colorDeNodo(n);
        const esUltimo = idx === cadena.length - 1;
        return `<button type="button" class="tax-step${esUltimo ? " activo" : ""}" data-id="${esc(n.data.id)}" style="--op:${col}">
          <span class="tax-step-dot" aria-hidden="true">0${n.depth}</span>
          <span class="tax-step-txt"><small>${esc(NIVELES[n.depth])}</small><b>${esc(n.data.nombre)}</b></span>
        </button>`;
      }).join("")}</div>`;

      rutaEl.querySelectorAll(".tax-step").forEach(btn => {
        btn.addEventListener("click", () => seleccionarNodo(btn.dataset.id));
      });

      const d = nodo.data, col = colorDeNodo(nodo), nCasos = contarHojas(nodo);
      const bloqueMosaico = `
        <div class="tax-mosaico-ctrl">
          <span class="g-rot">Armar panel con ${nodo.depth === 4 && nodo.parent ? "este grupo" : "esta selección"}</span>
          <div class="tax-mosaico-btns">
            <button type="button" data-panel="vertical" aria-pressed="false"><svg width="10" height="12" viewBox="0 0 10 12" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><rect x="2" y="1" width="6" height="4"/><rect x="2" y="7" width="6" height="4"/></svg>Vertical</button>
            <button type="button" data-panel="cuadrado" aria-pressed="false"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><rect x="1" y="1" width="4" height="4"/><rect x="7" y="1" width="4" height="4"/><rect x="1" y="7" width="4" height="4"/><rect x="7" y="7" width="4" height="4"/></svg>Cuadrado</button>
            <button type="button" data-panel="horizontal" aria-pressed="false"><svg width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><rect x="1" y="2" width="5" height="6"/><rect x="8" y="2" width="5" height="6"/></svg>Horizontal</button>
          </div>
          <div class="tax-mosaico-inline" id="${PFX}-mosaico-inline" hidden></div>
        </div>
      `;

      if (nodo.depth === 4) {
        const p = P[d.pieza] || {};
        const src = p.img && IMG[p.img] ? IMG[p.img] : null;
        cuerpoEl.innerHTML = `
          <div class="tax-ficha-obra">
            ${src ? `<img class="tax-img-grande" id="${PFX}-img-grande" src="${esc(src)}" alt="${esc(p.n || d.nombre)}" title="Clic para ampliar imagen" loading="lazy">` : `<div class="tax-sin-img"><span>${esc(d.anio || p.fecha || "s/f")}</span></div>`}
            <div>
              <span class="tax-badge" style="--op:${col}">${esc(NIVELES[4])}</span>
              <h3>${esc(p.n || d.nombre)}</h3>
              <p class="tax-autor">${esc(p.autor || d.autor || "")}${(p.fecha || d.anio) ? " · " + esc(p.fecha || d.anio) : ""}</p>
              ${p.nota ? `<p class="tax-desc">${esc(p.nota)}</p>` : ""}
              ${p.fuente ? `<p class="tax-fuente">${esc(p.fuente)}</p>` : ""}
              ${p.cred ? `<p class="tax-fuente">${esc(p.cred)}</p>` : ""}
              ${p.gesto ? `<p class="tax-fuente">Gesto Latour: ${esc(p.gesto)}</p>` : ""}
              <div class="tax-acciones">
                ${src ? `<button type="button" id="${PFX}-ver-grande">Ampliar imagen</button>` : ""}
                <button type="button" id="${PFX}-editar-ficha">Editar ficha</button>
                ${analisisDe(nodo) ? `<a href="#analisis/${esc(analisisDe(nodo))}"><b>Ver análisis en tres niveles →</b></a>` : ""}
                <a href="#imagenes${d.pieza ? "/" + esc(d.pieza) : ""}">Ver en Imágenes →</a>
                <a href="#constelacion">Abrir en Atlas →</a>
              </div>
            </div>
          </div>
          ${bloqueMosaico}
        `;
        const imgBtn = el("img-grande"), verBtn = el("ver-grande"), edBtn = el("editar-ficha");
        if (src && imgBtn) imgBtn.addEventListener("click", () => abrirVisorImagen(p.n || d.nombre, src, p.autor || d.autor));
        if (src && verBtn) verBtn.addEventListener("click", () => abrirVisorImagen(p.n || d.nombre, src, p.autor || d.autor));
        if (edBtn) edBtn.addEventListener("click", () => abrirModalAgregar(nodo));
      } else {
        const guia = Array.isArray(d.guia) && d.guia.length
          ? `<dl class="tax-guia">${d.guia.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>` : "";
        const detalles = Array.isArray(d.detalles) && d.detalles.length
          ? `<div class="tax-detalles">${d.detalles.map(([src, pie, forma]) => `<figure${forma === "ancho" ? ' class="ancho"' : ""}><button type="button" data-ampliar="${esc(src)}" data-pie="${esc(pie)}" title="Ampliar detalle"><img src="${esc(window.ATLAS_MINI ? window.ATLAS_MINI(src) : src)}" alt="Detalle: ${esc(pie)}" loading="lazy"></button><figcaption>${esc(pie)}</figcaption></figure>`).join("")}</div>` : "";
        const siguiente = nodo.children && nodo.children.length === 1 && esEjemplo(nodo)
          ? `<button type="button" class="tax-siguiente" data-id="${esc(nodo.children[0].data.id)}">Siguiente nivel: ${esc(NIVELES[nodo.depth + 1])} →</button>` : "";
        cuerpoEl.innerHTML = `
          <span class="tax-badge" style="--op:${col}">${esc(NIVELES[nodo.depth])}</span>
          <h3>${esc(d.nombre)}</h3>
          ${d.resumen ? `<p class="tax-desc">${esc(d.resumen)}</p>` : `<p class="tax-desc">Categoría dentro de <b>${esc(cadena[0].data.nombre)}</b>.</p>`}
          ${detalles}${guia}
          ${d.fuente ? `<p class="tax-fuente">${esc(d.fuente)}</p>` : ""}
          ${siguiente}
          ${analisisDe(nodo) ? `<a class="tax-ver-analisis" href="#analisis/${esc(analisisDe(nodo))}">Ver el análisis completo en tres niveles →</a>` : ""}
          <div class="tax-meta">
            <span>${nCasos} ${nCasos === 1 ? "caso registrado" : "casos registrados"}</span>
            ${nodo.children ? `<span>${nodo.children.length} ramas directas</span>` : ""}
          </div>
          ${bloqueMosaico}
        `;
      }

      cuerpoEl.querySelectorAll("[data-ampliar]").forEach(b => b.addEventListener("click", () => abrirVisorImagen(b.dataset.pie, b.dataset.ampliar, "")));
      cuerpoEl.querySelectorAll(".tax-siguiente").forEach(b => b.addEventListener("click", () => { seleccionId = null; seleccionarNodo(b.dataset.id); }));

      const nodoBasePanel = nodo.depth === 4 && nodo.parent ? nodo.parent : nodo;
      cuerpoEl.querySelectorAll("[data-panel]").forEach(btn => {
        btn.addEventListener("click", () => {
          const yaActivo = btn.getAttribute("aria-pressed") === "true";
          const host = el("mosaico-inline");
          cuerpoEl.querySelectorAll("[data-panel]").forEach(b => b.setAttribute("aria-pressed", "false"));
          if (yaActivo && host && !host.hidden) {
            host.hidden = true;
            host.innerHTML = "";
          } else {
            btn.setAttribute("aria-pressed", "true");
            renderizarMosaicoEnPanel(nodoBasePanel, btn.dataset.panel);
          }
        });
      });
    }

    function centrarGrafo(duracion = 350) {
      if (!svg || !gRaiz || !zoom) return;
      const cont = el("lienzo");
      const bbox = gRaiz.node().getBBox();
      if (!cont || !bbox.width || !bbox.height) return;

      const W = cont.clientWidth || 900, H = cont.clientHeight || 600;
      const reservaDer = window.innerWidth > 960 ? 364 : 0;
      const reservaInf = window.innerWidth > 960 ? 64 : 0;
      const wUtil = Math.max(300, W - reservaDer), hUtil = Math.max(260, H - reservaInf);
      const pad = 28;
      const escala = Math.min((wUtil - pad * 2) / bbox.width, (hUtil - pad * 2) / bbox.height, 1.2);
      const tx = wUtil / 2 - escala * (bbox.x + bbox.width / 2);
      const ty = hUtil / 2 - escala * (bbox.y + bbox.height / 2);
      const tr = d3.zoomIdentity.translate(tx, ty).scale(escala);

      if (duracion > 0 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        svg.transition().duration(duracion).call(zoom.transform, tr);
      } else {
        svg.call(zoom.transform, tr);
      }
    }

    function aplicarEstadoVisual() {
      if (!rootActual) return;
      const focoId = seleccionId || hoverId;
      const nodoFoco = focoId ? nodosData.find(n => n.data.id === focoId) : null;
      const nodoTarjeta = seleccionId ? nodosData.find(n => n.data.id === seleccionId) : nodoFoco;

      const activos = new Set();
      if (nodoFoco) {
        nodoFoco.ancestors().forEach(n => activos.add(n));
        nodoFoco.descendants().forEach(n => activos.add(n));
      }
      const hayFoco = !!nodoFoco;

      if (linkSel) {
        linkSel
          .attr("class", l => {
            const activo = !hayFoco || (activos.has(l.source) && activos.has(l.target));
            const esHoja = l.target.depth === 4;
            return `tax-link${activo ? (hayFoco ? " activo" : "") : " tenue"}${esHoja ? " hoja" : ""}`;
          })
          .attr("stroke", l => colorDeNodo(l.target));
      }

      if (nodoSelDOM) {
        nodoSelDOM.attr("class", d => {
          const activo = !hayFoco || activos.has(d);
          const esSel = nodoFoco === d;
          return `tax-nodo n-${d.depth}${activo ? " activo" : " tenue"}${esSel ? " seleccionado" : ""}`;
        });
      }

      if (relSel) {
        const pf = panelDe(nodoFoco);
        const cls = (base, r) => base + (pf ? (r.a === pf || r.b === pf ? " activo" : " tenue") : "");
        relSel.attr("class", r => cls("tax-rel", r));
        relLblSel.attr("class", r => cls("tax-rel-lbl", r));
        gRel.attr("display", verRelaciones && !esfera3D ? null : "none");
      }
      actualizarPaneles(seleccionId ? nodosData.find(n => n.data.id === seleccionId) : null);
      actualizarTarjeta(rootActual, nodoTarjeta);
    }

    function seleccionarNodo(id) {
      seleccionId = seleccionId === id ? null : id;
      aplicarEstadoVisual();
    }

    function calcularArquitectura(root) {
      const ops = root.children || [];
      const doms = [], mecs = [], obras = [];
      ops.forEach(op => (op.children || []).forEach(dom => {
        doms.push(dom);
        (dom.children || []).forEach(mec => {
          mecs.push(mec);
          (mec.children || []).forEach(ob => obras.push(ob));
        });
      }));

      const rnd = d3.randomLcg(42), anchoTotal = 980;
      ops.forEach((op, i) => {
        const paso = anchoTotal / Math.max(1, ops.length);
        op.hx = -anchoTotal / 2 + paso * (i + 0.5);
        op.hy = 65;
      });
      const segW = Math.min(130, Math.floor(anchoTotal / Math.max(1, doms.length)));
      const barW = segW * doms.length;
      doms.forEach((dom, i) => {
        dom.segW = segW;
        dom.hx = -barW / 2 + segW * (i + 0.5);
        dom.hy = 195;
      });
      mecs.forEach((mec, i) => {
        const paso = anchoTotal / Math.max(1, mecs.length);
        mec.hx = -anchoTotal / 2 + paso * (i + 0.5) + (rnd() - 0.5) * 14;
        mec.hy = (i % 2 === 0 ? 300 : 378) + (rnd() - 0.5) * 10;
      });

      const cols = Math.min(12, Math.max(4, Math.ceil(obras.length / 2)));
      const cw = 76, ch = 92;
      obras.forEach((ob, i) => {
        const col = i % cols, row = Math.floor(i / cols);
        const itemsEnFila = row === Math.floor((obras.length - 1) / cols) ? ((obras.length - 1) % cols) + 1 : cols;
        const rowW = itemsEnFila * cw;
        ob.hx = -rowW / 2 + cw * (col + 0.5) + (rnd() - 0.5) * 16;
        ob.hy = 496 + row * ch + (rnd() - 0.5) * 22;
        ob.wCard = Math.round(48 + rnd() * 14);
        ob.hCard = Math.round(58 + rnd() * 16);
      });
    }

    function calcularRadial(root) {
      const rnd = d3.randomLcg(19);
      const radios = [0, 108, 200, 290, 382];
      const cluster = d3.cluster().size([2 * Math.PI, 382]).separation((a, b) => (a.parent === b.parent ? 1 : 1.55) / a.depth);
      cluster(root);
      root.each(d => {
        const rBase = radios[d.depth] !== undefined ? radios[d.depth] : 382;
        const r = d.depth === 4 ? rBase + (rnd() - 0.5) * 34 : rBase;
        const ang = d.x - Math.PI / 2;
        d.hx = Math.cos(ang) * r;
        d.hy = Math.sin(ang) * r;
        d.wCard = 44;
        d.hCard = 52;
      });
    }

    function asignarCoordenadasEsfera(root) {
      const dirsOp = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(v => {
        const m = Math.hypot(v[0], v[1], v[2]);
        return [v[0] / m, v[1] / m, v[2] / m];
      });
      const radios = [0, 115, 210, 300, 390], rnd = d3.randomLcg(91);
      const norm = (x, y, z) => { const m = Math.hypot(x, y, z) || 1; return [x / m, y / m, z / m]; };
      const asignarHijos = (nodo, dir, spread) => {
        const hijos = nodo.children || [];
        hijos.forEach((h, i) => {
          const phi = (i / Math.max(1, hijos.length)) * Math.PI * 2 + rnd() * 0.6;
          const nd = norm(
            dir[0] + Math.cos(phi) * spread + (rnd() - 0.5) * spread * 0.5,
            dir[1] + Math.sin(phi) * spread + (rnd() - 0.5) * spread * 0.5,
            dir[2] + (rnd() - 0.5) * spread
          );
          const r = radios[h.depth] || 390;
          h.sx3 = nd[0] * r; h.sy3 = nd[1] * r; h.sz3 = nd[2] * r;
          asignarHijos(h, nd, spread * 0.68);
        });
      };
      (root.children || []).forEach((op, i) => {
        const d = dirsOp[i % dirsOp.length];
        op.sx3 = d[0] * radios[1]; op.sy3 = d[1] * radios[1]; op.sz3 = d[2] * radios[1];
        asignarHijos(op, d, 0.72);
      });
    }

    function proyectarEsfera3D() {
      if (!rootActual) return;
      const cont = el("lienzo");
      if (!cont) return;
      const W = cont.clientWidth || 900, H = cont.clientHeight || 600;
      const reservaDer = window.innerWidth > 960 ? 356 : 0;
      const cx = Math.max(180, (W - reservaDer) / 2);
      const cy = H / 2 - (window.innerWidth > 960 ? 18 : 0);
      const FOCAL = 980;
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

      nodosData.forEach(d => {
        const x1 = d.sx3 * cosY - d.sz3 * sinY;
        const z1 = d.sx3 * sinY + d.sz3 * cosY;
        const y2 = d.sy3 * cosX - z1 * sinX;
        const z2 = d.sy3 * sinX + z1 * cosX;
        const f = (FOCAL / Math.max(220, FOCAL - z2)) * camScale3D;
        d.px = cx + x1 * f;
        d.py = cy + y2 * f;
        d.pz = z2 + (hoverId === d.data.id ? 1000 : 0);
        d.ps = f;
        d.profOpac = Math.max(0.38, Math.min(1, 0.72 + z2 / 650));
      });

      if (linkSel) {
        linkSel.attr("d", l => {
          const x1 = l.source.px, y1 = l.source.py, x2 = l.target.px, y2 = l.target.py;
          const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
          return `M${x1.toFixed(1)},${y1.toFixed(1)} Q${((mx + cx) / 2).toFixed(1)},${((my + cy) / 2).toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
        });
      }

      if (nodoSelDOM) {
        const orden = nodosData.slice().sort((a, b) => a.pz - b.pz).map(d => d.data.id).join(",");
        if (orden !== ultimoOrden) { ultimoOrden = orden; nodoSelDOM.sort((a, b) => a.pz - b.pz); }
        nodoSelDOM
          .attr("transform", d => `translate(${d.px.toFixed(1)},${d.py.toFixed(1)}) scale(${d.ps.toFixed(3)})`)
          .style("opacity", d => (seleccionId || hoverId) ? null : d.profOpac);
      }
    }

    function actualizarPosicionesFluidas() {
      if (!rootActual) return;
      if (esfera3D) { proyectarEsfera3D(); return; }
      const reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;
      nodosData.forEach(d => {
        const bx = d.x !== undefined ? d.x : d.hx, by = d.y !== undefined ? d.y : d.hy;
        const amp = d.fx != null || reducir ? 0 : (d.depth === 4 ? 3.5 : d.depth === 3 ? 2.2 : 1.2);
        d.px = bx + (amp ? Math.sin(tiempo * 0.9 + d.fase) * amp : 0);
        d.py = by + (amp ? Math.cos(tiempo * 0.75 + d.fase * 1.3) * amp : 0);
      });

      if (linkSel) {
        linkSel.attr("d", l => {
          const x1 = l.source.px, y1 = l.source.py, x2 = l.target.px, y2 = l.target.py;
          if (modo === "arquitectura" || modo === "cronologia" || modo === "gestos" || modo === "dominio") {
            const yStart = l.source.depth === 1 ? y1 + 36 : l.source.depth === 2 ? y1 + 14 : y1 + 16;
            const yEnd = l.target.depth === 2 ? y2 - 14 : l.target.depth === 3 ? y2 - 16 : y2 - (l.target.hCard || 60) / 2;
            const my = (yStart + yEnd) / 2;
            return `M${x1.toFixed(1)},${yStart.toFixed(1)} C${x1.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${yEnd.toFixed(1)}`;
          }
          return `M${x1.toFixed(1)},${y1.toFixed(1)} Q0,0 ${x2.toFixed(1)},${y2.toFixed(1)}`;
        });
      }

      if (nodoSelDOM) {
        nodoSelDOM.attr("transform", d => `translate(${d.px.toFixed(1)},${d.py.toFixed(1)})`);
      }

      if (relSel && !relSel.empty()) {
        const R = modo === "radial" ? 24 : 36;
        const geo = r => {
          const x1 = r.s.px, y1 = r.s.py - R, x2 = r.t.px, y2 = r.t.py - R;
          return { x1, y1, x2, y2, cx: (x1 + x2) / 2, cy: Math.min(y1, y2) - 30 - Math.abs(x2 - x1) * 0.5 - r.k * 10 };
        };
        relSel.attr("d", r => { const g = geo(r); return `M${g.x1.toFixed(1)},${g.y1.toFixed(1)} Q${g.cx.toFixed(1)},${g.cy.toFixed(1)} ${g.x2.toFixed(1)},${g.y2.toFixed(1)}`; });
        relLblSel
          .attr("x", r => { const g = geo(r); return (0.25 * g.x1 + 0.5 * g.cx + 0.25 * g.x2).toFixed(1); })
          .attr("y", r => { const g = geo(r); return (0.25 * g.y1 + 0.5 * g.cy + 0.25 * g.y2 - 5).toFixed(1); });
      }
    }

    /* Bucle de animación: solo corre con la vista visible, la pestaña activa y el grafo en pantalla,
       a ~30 fps; con movimiento reducido no hay bucle continuo (2026-12-08). */
    let ultimoCuadro = 0, grafoEnPantalla = true, pausaHasta = 0, espPausa = 0;
    const ruedaAcerca = e => e.ctrlKey || e.metaKey || !!document.fullscreenElement || el("escenario").classList.contains("ampliado");
    /* mientras la página o el gráfico se desplazan se detiene la flotación y se apagan las sombras (2026-12-17) */
    function pausar() {
      if (!grafoEnPantalla) return;
      if (!espPausa) el("escenario").classList.add("moviendo"); else clearTimeout(espPausa);
      pausaHasta = performance.now() + 160;
      espPausa = setTimeout(() => { espPausa = 0; el("escenario").classList.remove("moviendo"); reanudar(); }, 180);
    }
    function animar(t = 0) {
      rafId = null;
      const vistaEl = document.querySelector(`[data-vista="${cfg.vista}"]`);
      if (!vistaEl || vistaEl.hidden || !rootActual || document.hidden || !grafoEnPantalla) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { actualizarPosicionesFluidas(); return; }
      if (t < pausaHasta) return;
      if (t - ultimoCuadro >= 32) {
        ultimoCuadro = t;
        tiempo += 0.044;
        if (esfera3D && !arrastrandoEsfera && !hoverId && !seleccionId) rotY += 0.009;
        actualizarPosicionesFluidas();
      }
      rafId = requestAnimationFrame(animar);
    }
    function reanudar() { if (!rafId) rafId = requestAnimationFrame(animar); }
    document.addEventListener("visibilitychange", reanudar);
    addEventListener("hashchange", reanudar);

    function construirGrafo(reajustar = true) {
      if (!datosRaw || !gRaiz) return;
      const dataFiltrada = filtrarDatos(datosRaw, filtroOp);
      const root = d3.hierarchy(dataFiltrada);
      rootActual = root;

      if (modo === "radial") calcularRadial(root);
      else calcularArquitectura(root);
      asignarCoordenadasEsfera(root);

      nodosData = root.descendants().filter(d => d.depth > 0);
      nodosData.forEach((d, i) => {
        d.fase = i * 0.73; d.x = d.hx; d.y = d.hy; d.px = d.hx; d.py = d.hy; d.fx = null; d.fy = null;
      });
      linksData = root.links().filter(l => l.source.depth > 0);

      if (sim) sim.stop();
      sim = d3.forceSimulation(nodosData)
        .force("link", d3.forceLink(linksData).distance(l => l.target.depth === 4 ? 78 : 102).strength(0.45))
        .force("charge", d3.forceManyBody().strength(d => d.depth === 1 ? -160 : d.depth === 4 ? -75 : -110))
        .force("collide", d3.forceCollide(d => d.depth === 1 ? 42 : d.depth === 2 ? 48 : d.depth === 3 ? 28 : 34).strength(0.8))
        .force("x", d3.forceX(0).strength(0.025))
        .force("y", d3.forceY(modo === "radial" ? 0 : 280).strength(0.025))
        .alpha(0.45).alphaDecay(0.022)
        .on("tick", actualizarPosicionesFluidas);

      gGuias.selectAll("*").remove();
      gLinks.selectAll("*").remove();
      gNodos.selectAll("*").remove();

      if (modo === "arquitectura") {
        [
          { y: 20, txt: NIVELES[1].toUpperCase() },
          { y: 162, txt: NIVELES[2].toUpperCase() },
          { y: 266, txt: NIVELES[3].toUpperCase() },
          { y: 444, txt: NIVELES[4].toUpperCase() }
        ].forEach(g => gGuias.append("text").attr("x", -500).attr("y", g.y).attr("class", "tax-guia-txt").text(g.txt));
      }

      const defs = svg.select("defs").empty() ? svg.append("defs") : svg.select("defs");
      if (defs.select(`#${PFX}-clip-thumb`).empty()) {
        defs.append("clipPath").attr("id", `${PFX}-clip-thumb`).attr("clipPathUnits", "objectBoundingBox")
          .append("rect").attr("width", 1).attr("height", 1).attr("rx", 0.05);
      }

      linkSel = gLinks.selectAll("path").data(linksData).join("path");
      const P = piezasMap(), IMG = imgMap();

      const drag = d3.drag()
        .on("start", (e, d) => {
          dragMoved = false;
          if (!e.active && sim) sim.alphaTarget(0.32).restart();
          d.fx = d.x; d.fy = d.y;
        })
        .on("drag", (e, d) => {
          if (Math.hypot(e.x - d.fx, e.y - d.fy) > 3) dragMoved = true;
          d.fx = e.x; d.fy = e.y;
        })
        .on("end", (e, d) => {
          if (!e.active && sim) sim.alphaTarget(0);
          if (dragMoved) { d.fx = e.x; d.fy = e.y; }
          else { d.fx = null; d.fy = null; }
          setTimeout(() => { dragMoved = false; }, 30);
        });

      nodoSelDOM = gNodos.selectAll("g.tax-nodo").data(nodosData).join("g")
        .attr("transform", d => `translate(${d.px},${d.py})`)
        .attr("tabindex", 0).attr("role", "button")
        .attr("aria-label", d => (cfg.paneles && d.depth === 1 && d.data.ejemplo)
          ? `Panel ${numPanel(d.data.id)}: ${d.data.panel || d.data.nombre}`
          : `${NIVELES[d.depth]}: ${d.data.nombre}`)
        .call(drag)
        .on("mouseenter", function (e, d) {
          if (d.depth === 4) d3.select(this).raise();
          hoverId = d.data.id;
          aplicarEstadoVisual();
        })
        .on("mouseleave", (e, d) => {
          if (hoverId === d.data.id) { hoverId = null; aplicarEstadoVisual(); }
        })
        .on("dblclick", (e, d) => {
          e.stopPropagation();
          d.fx = null; d.fy = null;
          if (sim) sim.alpha(0.35).restart();
        })
        .on("click", (e, d) => {
          e.stopPropagation();
          if (dragMoved) return;
          detenerTour();
          seleccionarNodo(d.data.id);
        })
        .on("keydown", (e, d) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            detenerTour();
            seleccionarNodo(d.data.id);
          }
        });

      nodoSelDOM.each(function (d) {
        const g = d3.select(this), col = colorDeNodo(d);
        if (d.depth === 1 && cfg.paneles && d.data.ejemplo) {
          const r = modo === "radial" ? 24 : 36;
          g.append("circle").attr("r", r).attr("class", "tax-op-circ tax-panel-circ").attr("stroke", col);
          g.append("text").attr("y", modo === "radial" ? 7 : -2).attr("text-anchor", "middle").attr("class", "tax-panel-num").attr("fill", col)
            .text(numPanel(d.data.id));
          g.append("text").attr("y", modo === "radial" ? 36 : 17).attr("text-anchor", "middle").attr("class", "tax-lbl-op")
            .text(nombreCorto(d.data.panel || d.data.nombre, 16));
          return;
        }
        if (d.depth === 1) {
          const r = modo === "radial" ? 24 : 36;
          g.append("circle").attr("r", r).attr("class", "tax-op-circ").attr("stroke", col);
          pictogramaOperacion(g, d.data.icono, col, modo === "radial" ? 0 : -10);
          g.append("text").attr("y", modo === "radial" ? 36 : 14).attr("text-anchor", "middle").attr("class", "tax-lbl-op")
            .text(nombreCorto(d.data.nombre.split(" / ")[0], 14));
          return;
        }
        if (d.depth === 2) {
          if (modo === "radial") {
            const txt = d.data.nombre.split(" / ")[0], w = Math.max(66, txt.length * 6.5 + 16);
            g.append("rect").attr("x", -w / 2).attr("y", -12).attr("width", w).attr("height", 24).attr("rx", 12).attr("class", "tax-pill").attr("stroke", col);
            g.append("text").attr("text-anchor", "middle").attr("dy", "0.35em").attr("class", "tax-lbl-dom").text(txt);
          } else {
            const w = d.segW || 118;
            g.append("rect").attr("x", -w / 2).attr("y", -14).attr("width", w).attr("height", 28).attr("class", "tax-seg");
            g.append("text").attr("text-anchor", "middle").attr("dy", "0.35em").attr("class", "tax-lbl-dom")
              .text(nombreCorto(d.data.nombre.split(" / ")[0], 14));
          }
          return;
        }
        if (d.depth === 3) {
          g.append("circle").attr("r", 15).attr("class", "tax-mec-circ").attr("stroke", "#9ca09a");
          g.append("circle").attr("r", 4).attr("fill", col);
          if (modo !== "radial") {
            g.append("text").attr("y", 27).attr("text-anchor", "middle").attr("class", "tax-lbl-mec")
              .text(nombreCorto(d.data.nombre, 18));
          }
          return;
        }
        const p = P[d.data.pieza] || {}, src = p.img && IMG[p.img] ? IMG[p.img] : null;
        const w = d.wCard || 50, h = d.hCard || 62;
        const gObra = g.append("g").attr("class", "tax-obra-grupo");
        gObra.append("rect").attr("x", -w / 2).attr("y", -h / 2).attr("width", w).attr("height", h).attr("rx", 2)
          .attr("class", src ? "tax-obra-marco" : "tax-obra-ficha");
        if (src) {
          gObra.append("image").attr("href", window.ATLAS_MINI ? window.ATLAS_MINI(src) : src).attr("x", -w / 2).attr("y", -h / 2).attr("width", w).attr("height", h)
            .attr("preserveAspectRatio", "xMidYMid slice").attr("clip-path", `url(#${PFX}-clip-thumb)`);
        } else {
          gObra.append("text").attr("y", -5).attr("text-anchor", "middle").attr("class", "tax-obra-sigla").text(nombreCorto(d.data.nombre, 9));
          gObra.append("text").attr("y", 10).attr("text-anchor", "middle").attr("class", "tax-obra-sigla").text((d.data.anio || "s/f").slice(0, 7));
        }
      });

      gRel.selectAll("*").remove();
      relSel = null; relLblSel = null;
      if (cfg.paneles) {
        const idx = new Map(nodosData.filter(n => n.depth === 1).map(n => [n.data.id, n]));
        const relData = (datosRaw.relaciones || []).map((r, k) => ({ ...r, k: k % 3, s: idx.get(r.a), t: idx.get(r.b) })).filter(r => r.s && r.t);
        relSel = gRel.selectAll("path").data(relData).join("path").attr("class", "tax-rel");
        relSel.append("title").text(r => r.nota || r.concepto);
        relLblSel = gRel.selectAll("text").data(relData).join("text").attr("class", "tax-rel-lbl").attr("text-anchor", "middle").text(r => r.concepto);
        relLblSel.append("title").text(r => r.nota || r.concepto);
      }

      if (modo === "cronologia" || modo === "gestos" || modo === "dominio") aplicarLogica(modo);
      actualizarPosicionesFluidas();
      aplicarEstadoVisual();
      if (reajustar) centrarGrafo(0);
      reanudar();
    }

    function calcularPorDominio(root) {
      calcularArquitectura(root);
      const obras = nodosData.filter(d => d.depth === 4), grupos = {};
      obras.forEach(ob => {
        const dom = ob.parent && ob.parent.parent ? ob.parent.parent.data.nombre.split(" / ")[0] : "Otro";
        (grupos[dom] = grupos[dom] || []).push(ob);
      });
      const keys = Object.keys(grupos), colsG = Math.min(4, keys.length), rnd = d3.randomLcg(77);
      keys.forEach((k, gi) => {
        const col = gi % colsG, row = Math.floor(gi / colsG), cx = -330 + col * 220, cy = 505 + row * 185;
        grupos[k].forEach((ob, oi) => {
          ob.hx = cx + ((oi % 3) - 1) * 58 + (rnd() - 0.5) * 10;
          ob.hy = cy + Math.floor(oi / 3) * 70 + (rnd() - 0.5) * 10;
        });
      });
      return { grupos, keys, colsG };
    }

    function calcularCronologia(root) {
      calcularArquitectura(root);
      const obras = nodosData.filter(d => d.depth === 4), P = piezasMap(), minA = 1450, maxA = 2015;
      obras.forEach(ob => {
        const p = P[ob.data.pieza] || {}, anio = extraerAnio(p.fecha || ob.data.anio);
        const t = Math.max(0, Math.min(1, (anio - minA) / (maxA - minA)));
        ob.hx = -450 + t * 900;
        ob.hy = 485 + ((ob.fase * 17) % 3) * 44;
      });
    }

    function calcularGestos(root) {
      calcularArquitectura(root);
      const obras = nodosData.filter(d => d.depth === 4), P = piezasMap();
      const cols = { A: -380, B: -190, C: 0, D: 190, E: 380, X: 0 };
      const counts = { A: 0, B: 0, C: 0, D: 0, E: 0, X: 0 };
      obras.forEach(ob => {
        const p = P[ob.data.pieza] || {}, g = p.gesto && cols[p.gesto] !== undefined ? p.gesto : "X", k = counts[g]++;
        ob.hx = cols[g] + ((k % 2) - 0.5) * 62;
        ob.hy = 475 + Math.floor(k / 2) * 74;
      });
    }

    function aplicarLogica(logica) {
      modo = logica;
      if (!rootActual) return;
      let domInfo = null;
      if (logica === "arquitectura") calcularArquitectura(rootActual);
      else if (logica === "radial") calcularRadial(rootActual);
      else if (logica === "dominio") domInfo = calcularPorDominio(rootActual);
      else if (logica === "cronologia") calcularCronologia(rootActual);
      else if (logica === "gestos") calcularGestos(rootActual);

      nodosData.forEach(d => { d.fx = null; d.fy = null; });
      gGuias.selectAll("*").remove();

      if (logica === "dominio" && domInfo) {
        domInfo.keys.forEach((k, gi) => {
          const col = gi % domInfo.colsG, row = Math.floor(gi / domInfo.colsG);
          gGuias.append("text").attr("x", -330 + col * 220).attr("y", 432 + row * 185)
            .attr("text-anchor", "middle").attr("class", "tax-guia-txt").text(`${k} · ${domInfo.grupos[k].length}`);
        });
      } else if (logica === "cronologia") {
        [{ x: -450, txt: "SIGLO XV–XVII" }, { x: -120, txt: "1800–1930" }, { x: 200, txt: "1960–1995" }, { x: 420, txt: "2000–HOY" }]
          .forEach(m => gGuias.append("text").attr("x", m.x).attr("y", 448).attr("text-anchor", "middle").attr("class", "tax-guia-txt").text(m.txt));
        gGuias.append("line").attr("x1", -470).attr("x2", 470).attr("y1", 456).attr("y2", 456).attr("stroke", "var(--tax-anillo)");
      } else if (logica === "gestos") {
        [{ x: -380, txt: "A · CONTRA TODAS" }, { x: -190, txt: "B · NO CONGELAR" }, { x: 0, txt: "C / ARCHIVO" }, { x: 190, txt: "D · RESCATE" }, { x: 380, txt: "E · BURLA" }]
          .forEach(m => gGuias.append("text").attr("x", m.x).attr("y", 446).attr("text-anchor", "middle").attr("class", "tax-guia-txt").text(m.txt));
      } else if (logica === "arquitectura") {
        [{ y: 20, txt: NIVELES[1].toUpperCase() }, { y: 162, txt: NIVELES[2].toUpperCase() }, { y: 266, txt: NIVELES[3].toUpperCase() }, { y: 444, txt: NIVELES[4].toUpperCase() }]
          .forEach(g => gGuias.append("text").attr("x", -500).attr("y", g.y).attr("class", "tax-guia-txt").text(g.txt));
      }

      const esCluster = logica === "cronologia" || logica === "gestos" || logica === "dominio";
      if (sim) {
        sim
          .force("x", d3.forceX(d => esCluster && d.depth === 4 ? d.hx : 0).strength(d => esCluster && d.depth === 4 ? 0.28 : 0.025))
          .force("y", d3.forceY(d => esCluster && d.depth === 4 ? d.hy : (logica === "radial" ? 0 : 280)).strength(d => esCluster && d.depth === 4 ? 0.28 : 0.025))
          .alpha(0.65).restart();
      }
    }

    function iniciarTour() {
      const hojas = nodosData.filter(n => n.depth === 4);
      if (!hojas.length) return;
      tourActivo = true;
      const bTour = el("tour");
      if (bTour) bTour.setAttribute("aria-pressed", "true");
      const paso = () => {
        if (!tourActivo) return;
        const hoja = hojas[tourIdx % hojas.length];
        tourIdx++;
        seleccionId = hoja.data.id;
        aplicarEstadoVisual();
        tourTimer = setTimeout(paso, 2600);
      };
      paso();
    }

    function detenerTour() {
      tourActivo = false;
      clearTimeout(tourTimer);
      const bTour = el("tour");
      if (bTour) bTour.setAttribute("aria-pressed", "false");
    }

    function enlazarControles() {
      const escEl = el("escenario");
      if (!escEl) return;

      escEl.querySelectorAll(".tax-logicas button").forEach(btn => {
        btn.addEventListener("click", () => {
          const nueva = btn.dataset.logica;
          escEl.querySelectorAll(".tax-logicas button").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
          if ((modo === "radial") !== (nueva === "radial")) {
            modo = nueva;
            construirGrafo(true);
          } else {
            aplicarLogica(nueva);
          }
        });
      });

      const bTema = el("tema-toggle");
      if (bTema) {
        bTema.addEventListener("click", () => {
          const osc = escEl.dataset.tema !== "oscuro";
          escEl.dataset.tema = osc ? "oscuro" : "claro";
          bTema.setAttribute("aria-pressed", String(osc));
        });
      }

      const bMas = el("mas-btn"), menuMas = el("mas-menu");
      if (bMas && menuMas) {
        bMas.addEventListener("click", e => {
          e.stopPropagation();
          const abierto = menuMas.hidden;
          menuMas.hidden = !abierto;
          bMas.setAttribute("aria-expanded", String(abierto));
        });
        document.addEventListener("click", () => {
          if (!menuMas.hidden) { menuMas.hidden = true; bMas.setAttribute("aria-expanded", "false"); }
        });
      }

      const b3d = el("orbita");
      if (b3d) {
        b3d.addEventListener("click", () => {
          esfera3D = !esfera3D;
          escEl.classList.toggle("con-3d", esfera3D);
          b3d.setAttribute("aria-pressed", String(esfera3D));
          if (esfera3D) {
            if (sim) sim.stop();
            gGuias.selectAll("*").remove();
            gRaiz.attr("transform", null);
            svg.on(".zoom", null);
            proyectarEsfera3D();
          } else {
            nodoSelDOM && nodoSelDOM.style("opacity", null);
            svg.call(zoom);
            construirGrafo(true);
          }
        });
      }

      const bTour = el("tour");
      if (bTour) bTour.addEventListener("click", () => { if (tourActivo) detenerTour(); else iniciarTour(); });
      const bRel = el("relaciones");
      if (bRel) bRel.addEventListener("click", () => {
        verRelaciones = !verRelaciones;
        bRel.setAttribute("aria-pressed", String(verRelaciones));
        aplicarEstadoVisual();
      });

      const bCen = el("centrar");
      if (bCen) bCen.addEventListener("click", () => centrarGrafo(350));

      const bLim = el("limpiar");
      if (bLim) bLim.addEventListener("click", () => {
        detenerTour();
        seleccionId = null; hoverId = null;
        nodosData.forEach(d => { d.fx = null; d.fy = null; });
        if (sim) sim.alpha(0.45).restart();
        aplicarEstadoVisual();
        centrarGrafo(350);
      });

      const bAgr = el("agregar");
      if (bAgr) bAgr.addEventListener("click", () => abrirModalAgregar(null));

      const bExp = el("exportar");
      if (bExp) bExp.addEventListener("click", exportarJSON);

      const bAmp = el("ampliar");
      if (bAmp) {
        const actualizarEstadoFS = () => {
          const activo = document.fullscreenElement === escEl || escEl.classList.contains("ampliado");
          bAmp.setAttribute("aria-pressed", String(activo));
          bAmp.innerHTML = activo ? '<span aria-hidden="true">⤡</span> Salir' : '<span aria-hidden="true">⤢</span> Pantalla completa';
          setTimeout(() => centrarGrafo(200), 60);
        };
        bAmp.addEventListener("click", async () => {
          if (document.fullscreenElement === escEl) {
            await document.exitFullscreen().catch(() => {});
            escEl.classList.remove("ampliado");
            actualizarEstadoFS();
          } else if (escEl.classList.contains("ampliado")) {
            escEl.classList.remove("ampliado");
            actualizarEstadoFS();
          } else {
            escEl.classList.add("ampliado");
            actualizarEstadoFS();
            if (escEl.requestFullscreen) { try { await escEl.requestFullscreen(); } catch (_) {} }
          }
        });
        document.addEventListener("fullscreenchange", actualizarEstadoFS);
        window.addEventListener("keydown", e => {
          if (e.key === "Escape" && escEl.classList.contains("ampliado")) {
            escEl.classList.remove("ampliado");
            actualizarEstadoFS();
          }
        });
      }
    }

    async function iniciar() {
      if (iniciado) return;
      iniciado = true;
      const svgEl = document.getElementById(cfg.svgId);
      if (!svgEl || typeof d3 === "undefined") return;

      svg = d3.select(svgEl);
      if ("IntersectionObserver" in window) new IntersectionObserver(es => { grafoEnPantalla = es[0].isIntersecting; if (grafoEnPantalla) reanudar(); }).observe(svgEl);
      ["pointerdown", "pointermove", "wheel"].forEach(ev => svgEl.addEventListener(ev, reanudar, { passive: true }));
      gRaiz = svg.append("g").attr("class", "tax-raiz");
      gGuias = gRaiz.append("g").attr("class", "tax-guias").attr("aria-hidden", "true");
      gRel = gRaiz.append("g").attr("class", "tax-relaciones");
      gLinks = gRaiz.append("g").attr("class", "tax-links");
      gNodos = gRaiz.append("g").attr("class", "tax-nodos");

      /* la rueda baja la página; para acercar el gráfico: Ctrl o ⌘ con la rueda, pellizco en el panel táctil,
         o la rueda sola en pantalla completa (2026-12-17) */
      zoom = d3.zoom().scaleExtent([0.25, 3])
        .filter(e => e.type === "wheel" ? ruedaAcerca(e) : !e.ctrlKey && !e.button)
        .wheelDelta(e => -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 0.002) * (e.ctrlKey && Math.abs(e.deltaY) < 50 ? 10 : 1))
        .on("zoom", e => { pausar(); gRaiz.attr("transform", e.transform); });
      addEventListener("scroll", pausar, { passive: true });
      svg.call(zoom);
      svg.on("click", () => {
        if (seleccionId) { detenerTour(); seleccionId = null; aplicarEstadoVisual(); }
      });

      svgEl.addEventListener("pointerdown", e => {
        if (!esfera3D) return;
        arrastrandoEsfera = true; dragMoved = false; ultX = e.clientX; ultY = e.clientY;
      });
      window.addEventListener("pointermove", e => {
        if (!esfera3D || !arrastrandoEsfera) return;
        const dx = e.clientX - ultX, dy = e.clientY - ultY;
        if (Math.abs(dx) + Math.abs(dy) > 3) dragMoved = true;
        ultX = e.clientX; ultY = e.clientY;
        rotY += dx * 0.007;
        rotX = Math.max(-1.25, Math.min(1.25, rotX + dy * 0.006));
        proyectarEsfera3D();
      });
      window.addEventListener("pointerup", () => { arrastrandoEsfera = false; });
      svgEl.addEventListener("wheel", e => {
        if (!esfera3D || !ruedaAcerca(e)) return;
        e.preventDefault();
        camScale3D = Math.max(0.45, Math.min(2.2, camScale3D * (e.deltaY < 0 ? 1.08 : 0.92)));
        proyectarEsfera3D();
      }, { passive: false });

      enlazarControles();

      try {
        const resp = await fetch(cfg.jsonUrl);
        datosRaw = await resp.json();
        cargarPersonalizadas();
        construirGrafo(true);
        if (cfg.seleccionInicial && nodosData.some(n => n.data.id === cfg.seleccionInicial)) seleccionarNodo(cfg.seleccionInicial);
      } catch (err) {
        const cuerpo = el("cuerpo");
        if (cuerpo) cuerpo.innerHTML = `<p class="tax-desc">No se pudo cargar <code>${esc(cfg.jsonUrl)}</code>.</p>`;
      }
    }

    addEventListener("atlas:vista", e => { if (e.detail && e.detail.vista === cfg.vista) { iniciar(); reanudar(); } });
    if (location.hash === "#" + cfg.vista) iniciar();
  }

  crearTablero({
    vista: "taxonomia",
    prefijo: "tax",
    svgId: "svg-taxonomia",
    jsonUrl: "data/mecanismos.json",
    storageKey: "atlas_tax_custom_v1",
    tituloGeneral: "Taxonomía general",
    niveles: ["00 Raíz", "01 Operación", "02 Dominio", "03 Mecanismo", "04 Ejecución"]
  });

  crearTablero({
    vista: "iconologia",
    prefijo: "ico",
    svgId: "svg-iconologia",
    jsonUrl: "data/panofsky.json?v=20261207p",
    seleccionInicial: "pre-prudencia",
    storageKey: "atlas_panofsky_custom_v1",
    paneles: true,
    tituloGeneral: "Iconografía e iconología",
    niveles: ["00 Raíz", "01 Preiconografía", "02 Iconografía", "03 Iconología", "04 Obra"]
  });
})();
