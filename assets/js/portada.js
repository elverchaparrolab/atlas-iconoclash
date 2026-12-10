/* Portada: constelación de imágenes. Los datos de cada pieza salen de atlas.js (P, IMG); la composición, de scripts/portada.py */
(function(){
const mesa=document.querySelector(".cf-mesa"),dlg=document.getElementById("cf-lamina");if(!mesa||!dlg)return;
const $=id=>document.getElementById(id),datos=window.ATLAS_PIEZAS,grandes=window.ATLAS_IMG;
const HILOS={yacente:["Cuerpo yacente","El cuerpo tendido, entre el duelo y la caída"],rostro:["Rostro que aparece","La cara como huella, reliquia o reflejo"],mezclado:["Cuerpo mezclado","Cuerpos que juntan, parten o repiten sus piezas"],vacio:["Vacío","Lo que una imagen muestra cuando casi no hay nada que ver"],rota:["Imagen rota","Imágenes atacadas, derribadas o puestas en duda"]};
const piezas=[...mesa.querySelectorAll(".cf-pieza")],marcas=mesa.querySelectorAll(".cf-pieza,.cf-hilos path"),filtros=[...document.querySelectorAll(".cf-filtro")],reposoHTML=$("cf-leyenda").innerHTML;
let fijo=null,actual=null;
const autoria=p=>[p.autor,p.fecha].filter(Boolean).join(", ");
function leer(t,d){const b=document.createElement("b");b.textContent=t;$("cf-leyenda").replaceChildren(b,d);}
function enfocar(h){mesa.classList.toggle("foco",!!h);marcas.forEach(m=>m.classList.toggle("si",m.dataset.hilo===h));}
function reposo(){enfocar(fijo);if(fijo)leer(...HILOS[fijo]);else $("cf-leyenda").innerHTML=reposoHTML;}
filtros.forEach(f=>f.addEventListener("click",()=>{fijo=fijo===f.dataset.hilo?null:f.dataset.hilo;filtros.forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.hilo===fijo)));reposo();}));
piezas.forEach(b=>{const p=datos[b.dataset.id];if(!p){b.hidden=true;return;}
  const ver=()=>{enfocar(b.dataset.hilo);leer(p.n,[autoria(p),HILOS[b.dataset.hilo][0]].filter(Boolean).join(" · "));};
  b.addEventListener("mouseenter",ver);b.addEventListener("focus",ver);b.addEventListener("mouseleave",reposo);b.addEventListener("blur",reposo);
  b.addEventListener("click",()=>{mostrar(b);dlg.showModal();});});
/* fundido cruzado: la miniatura entra primero y la imagen grande la cubre al cargar */
function poner(src,alt,vale){const i=new Image();i.alt=alt;i.onload=()=>{if(!vale())return;const viejas=[...$("cf-cuadro").children];$("cf-cuadro").append(i);i.getBoundingClientRect();i.classList.add("activa");viejas.forEach(v=>{v.classList.remove("activa");v.alt="";setTimeout(()=>v.remove(),650);});};i.src=src;}
function mostrar(b){actual=b;const id=b.dataset.id,h=b.dataset.hilo,p=datos[id],m=b.querySelector("img"),vale=()=>actual===b;
  $("cf-titulo").textContent=p.n;$("cf-autor").textContent=autoria(p);$("cf-hilo").textContent=HILOS[h].join(". ")+".";$("cf-cred").textContent=p.cred||"";
  if(p.cita){const a=document.createElement("a");a.href=p.ver;a.target="_blank";a.rel="noopener noreferrer";a.textContent="Ver en "+p.museo+" ↗";a.style.color="inherit";$("cf-cred").append(document.createElement("br"),a);}
  $("cf-ver").hidden=!document.getElementById("pz-"+id);/* las obras de Iconoclash, ZKM 2002 no están en Imágenes: su ficha está en el montaje */
  $("cf-ver").href="#imagenes/"+encodeURIComponent(id);$("cf-montaje").href=p.cita?"#constelacion/m1":/^icz-|^(bamiyan|sudario)$/.test(id)?"#constelacion/m3":"#iconologia";
  poner(m.src,m.alt,vale);setTimeout(()=>{if(vale())poner(grandes[p.img]||m.src,m.alt,vale);},700);}
function mover(n){const h=piezas.filter(b=>b.dataset.hilo===actual.dataset.hilo&&datos[b.dataset.id]);mostrar(h[(h.indexOf(actual)+n+h.length)%h.length]);}
$("cf-ant").addEventListener("click",()=>mover(-1));$("cf-sig").addEventListener("click",()=>mover(1));$("cf-cerrar").addEventListener("click",()=>dlg.close());
dlg.addEventListener("keydown",e=>{if(e.key==="ArrowRight")mover(1);if(e.key==="ArrowLeft")mover(-1);});
dlg.addEventListener("close",()=>{actual=null;$("cf-cuadro").replaceChildren();});
/* al ir a la ficha o al montaje se cierra antes, para que el foco llegue a la vista nueva */
$("cf-ver").addEventListener("click",()=>dlg.close());
$("cf-montaje").addEventListener("click",e=>{const b=actual,m=/#constelacion\/(m\d+)/.exec($("cf-montaje").href);dlg.close();if(b&&m&&!e.metaKey&&!e.ctrlKey){e.preventDefault();abrirLamina(m[1],b.dataset.id);}});
addEventListener("hashchange",()=>{if(dlg.open)dlg.close();});
})();
