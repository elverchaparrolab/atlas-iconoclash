/* Las fuentes de Google se piden sin frenar la página: si tardan, el Atlas abre con la fuente del sistema y cambia al llegar (2026-12-17) */
(function () {
  document.querySelectorAll("link[data-fuentes]").forEach(function (l) {
    var activar = function () { l.media = "all"; };
    if (l.sheet) activar(); else l.addEventListener("load", activar, { once: true });
  });
})();
