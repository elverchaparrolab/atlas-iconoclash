
/* ===== Sello Investigium Lab (2026-12-04) ===== */
(function () {
 if (!document.documentElement.classList.contains('ec-rediseno') && !/investigium\.github\.io|ruta-investigacion-ia|libro-prompts-matriz|qualitative-analysis|MOOC-analisis-fenomenologico|ruta-teoria-fundamentada|static\/acd|rizoma-e-investigacion/.test(location.hostname + location.pathname)) return;
 var src = (document.currentScript && document.currentScript.src) || '';
 var base = src ? src.replace(/barra\.js.*$/, '') : '';
 function sello() {
  if (!base || document.querySelector('.ec-investigium')) return;
  var pie = document.querySelector('footer') || document.querySelector('main') || document.body;
  var d = document.createElement('div'); d.className = 'ec-investigium';
  d.innerHTML = '<img src="' + base + 'logo-investigium-lab.png" alt="Investigium Lab, consultoría en investigación cualitativa" width="150" height="135">' +
   '<p>Este laboratorio hace parte de <b>Investigium Lab</b>, la línea de servicios de investigación académica de Elver Chaparro Cardozo.</p>';
  (pie.querySelector('.wrap,.container,.inner') || pie).appendChild(d);
 }
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sello); else sello();
 document.addEventListener('nav', sello);
})();
