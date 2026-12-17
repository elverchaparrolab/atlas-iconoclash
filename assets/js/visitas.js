/* Contador discreto de visitas al final del pie (servicio Abacus, una vez por sesión) */
(function () {
  var host = document.querySelector(".pie-sitio .wrap");
  if (!host || document.getElementById("footer-visits")) return;
  var p = document.createElement("p");
  p.id = "footer-visits";
  p.className = "pie-visitas";
  p.hidden = true;
  host.appendChild(p);

  var enVivo = /(^|\.)atlasiconoclash\.org$/.test(location.hostname);
  var contada = false;
  try { contada = sessionStorage.getItem("ai_visita_contada") === "1"; } catch (e) {}
  // Solo el sitio publicado suma; en pruebas locales y recargas se consulta sin sumar.
  var accion = enVivo && !contada ? "hit" : "get";

  fetch("https://abacus.jasoncameron.dev/" + accion + "/atlasiconoclash/visitas")
    .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
    .then(function (d) {
      var n = Number(d && d.value);
      if (!(n > 0)) return;
      if (accion === "hit") { try { sessionStorage.setItem("ai_visita_contada", "1"); } catch (e) {} }
      p.textContent = "Visitas · " + n.toLocaleString("es-CO");
      p.hidden = false;
    })
    .catch(function () {}); // Si el servicio falla, no se muestra un número falso.
})();
