
/* ===== Rediseño 2026-12: identidad de elverchaparro.com =====
   Carga identidad/rediseno.css, marca única, color propio del laboratorio,
   contador al pie y revelado suave del texto. */
(function () {
 var LABS = [
  [/investigium\.github\.io|\/ruta-investigacion-ia|\/libro-prompts-matriz/, '#2fa8e0', 'Investigación apoyada con IA'],
  [/\/qualitative-analysis/, '#f4b400', 'Modelos de análisis cualitativo'],
  [/\/MOOC-analisis-fenomenologico/, '#ff9e8c', 'Análisis fenomenológico'],
  [/\/ruta-teoria-fundamentada/, '#c9d930', 'Teoría fundamentada'],
  [/\/static\/acd/, '#6fd5c0', 'Análisis crítico del discurso'],
  [/\/rizoma-e-investigacion/, '#b7a8f0', 'Investigación rizomática']
 ];
 var root = document.documentElement;
 var url = location.hostname + location.pathname, lab = null;
 for (var i = 0; i < LABS.length; i++) if (LABS[i][0].test(url)) { lab = LABS[i]; break; }
 if (!lab) return; /* solo en los laboratorios */
 var src = (document.currentScript && document.currentScript.src) || '';
 var base = src ? src.replace(/barra\.js.*$/, '') : '';
 if (base && !document.querySelector('link[href*="rediseno.css"]')) {
  var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = base + 'rediseno.css?v=20261204';
  document.head.appendChild(l);
 }
 root.classList.add('ec-rediseno');
 root.style.setProperty('--lab', lab[1]);

 function ajustar() {
  var barra = document.querySelector('.ec-identidad');
  if (barra && !barra.dataset.rediseno) {
   barra.dataset.rediseno = '1';
   var marca = barra.querySelector('.ec-marca');
   if (marca) {
    marca.href = 'https://elverchaparro.com/';
    var t = [].filter.call(marca.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); })[0];
    if (t) t.textContent = 'Elver Chaparro LAB';
   }
   var nav = barra.querySelector('nav');
   if (nav) nav.innerHTML = '<a href="https://elverchaparro.com/metodologias/">Laboratorios</a><a href="https://atlasiconoclash.org/">Atlas Icono<em>clash</em></a><a href="https://elverchaparro.com/">Sitio principal</a>';
   if (lab && marca) {
    var chip = document.createElement('span');
    chip.className = 'ec-lab-chip'; chip.textContent = lab[2];
    marca.insertAdjacentElement('afterend', chip);
   }
  }
  /* Enlaces viejos al sitio */
  [].forEach.call(document.querySelectorAll('a[href^="https://elverchaparrolab.wordpress.com"]'), function (a) {
   a.href = a.href.replace('https://elverchaparrolab.wordpress.com', 'https://elverchaparro.com');
  });
  /* Contador al pie */
  var cont = document.querySelector('.ec-contador'), pie = document.querySelector('footer') || document.querySelector('main') || document.body;
  if (cont && pie && !cont.classList.contains('al-pie')) { cont.classList.add('al-pie'); (pie.querySelector('.wrap,.container,.inner') || pie).appendChild(cont); }
  /* La Ruta de IA tiene su propio contador en la portada: también al pie */
  var c2 = document.querySelector('.contador');
  if (c2 && pie && !c2.classList.contains('al-pie')) { c2.classList.add('al-pie'); (pie.querySelector('.wrap,.container,.inner') || pie).appendChild(c2); }
 }
 function revelar() {
  if (!('IntersectionObserver' in window)) return;
  var els = document.querySelectorAll('main h1, main h2, main .lead, main section > p, main .ficha-lab, main .notice, article h1, article h2, article > p');
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
  [].forEach.call(els, function (el, i) { if (el.classList.contains('revelar')) return; el.classList.add('revelar'); el.style.transitionDelay = (i < 6 ? i * 90 : 0) + 'ms'; io.observe(el); });
 }
 function todo() { ajustar(); revelar(); }
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', todo); else todo();
 window.addEventListener('load', ajustar);
 document.addEventListener('nav', todo);
})();
