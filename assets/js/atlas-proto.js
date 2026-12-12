/* Modo mapa del Atlas (2026-12-11). En pantallas de 1000 px o más; en celular el mapa sigue como antes.
   - el mapa ocupa toda la ventana; la presentación, los filtros y la leyenda se pliegan
   - la ficha se abre como cajón al elegir una pieza o una relación
   - las líneas tienen color por familia de relación, flechas visibles y el nombre de la relación en la mitad
   - clic en una línea: la ficha explica la relación
   - el zoom revela por capas (de lejos, los grupos; de cerca, los títulos) y el mapa se encuadra solo */
(function(){
const RAIZ=document.documentElement;RAIZ.classList.add("proto");
{const l=document.createElement("link");l.rel="stylesheet";l.href="assets/css/atlas-proto.css?v=20261212f";document.head.appendChild(l);}

/* ---------- familias de relación ---------- */
const FAM={
  teoria:{n:"Nombra o funda",c:"#2f6c9e",d:"Un concepto, un autor o un texto da nombre o fundamento a la otra pieza: es la teoría que la explica.",
    t:["nombra","funda","origen","precisa","diagrama","ordena","enseña","método","antecedente"]},
  ejemplo:{n:"Ejemplifica",c:"#3d8a57",d:"La pieza es un caso concreto del concepto o del montaje: lo muestra en una obra.",
    t:["ejemplo","caso","emblema","expresión","fórmula","forma","gesto","aparición","presente","practica","documenta","fabrica"]},
  rima:{n:"Rima o retorna",c:"#8358c4",d:"Dos imágenes se parecen, o una vuelve en la otra, a veces con siglos de distancia (Nachleben).",
    t:["rima","retorno","regreso","pervivencia","hereda","copia","cita","alude","remite","se transforma","reconfigura","montaje","responde","invita"]},
  tension:{n:"En tensión",c:"#b8432c",d:"Las piezas chocan o se contradicen: censura, destrucción, inversión, duda. Es el iconoclash: no se sabe si la imagen se rompe o se protege.",
    t:["tensión","duda","inversión","invierte","censura","repinte","asedia","exceso","poder","sacrificio","cabeza","reliquia","espectáculo","escritura"]},
  contiene:{n:"Contiene o exhibe",c:"#8b8f96",d:"Relación de pertenencia: la exposición exhibe la obra, la sección la agrupa, el fragmento sale de la pieza madre.",
    t:["exhibe","sección","contiene","expone"]}
};
const FAM_DE={};Object.entries(FAM).forEach(([k,f])=>f.t.forEach(t=>FAM_DE[t]=k));
const famDe=l=>l.contiene?"contiene":(FAM_DE[l.tipo]||(l.lit?"tension":"rima"));
const discont=l=>l.lit||famDe(l)==="tension";

/* flechas por familia */
{const defs=svg.append("defs");Object.entries(FAM).forEach(([k,f])=>{
  [["pf-","M0,-4L8,0L0,4Z",8],["pi-","M8,-4L0,0L8,4Z",0]].forEach(([p,d,rx])=>defs.append("marker").attr("id",p+k).attr("viewBox","0 -5 8 10").attr("refX",rx).attr("refY",0)
    .attr("markerWidth",6).attr("markerHeight",6).attr("orient","auto").append("path").attr("d",d).style("fill",f.c));});}

/* capas: zonas de clic de las líneas y rótulos, debajo de las piezas */
const gH=g.insert("g",()=>gN.node()).attr("class","p-hit"),gT=g.insert("g",()=>gN.node()).attr("class","p-rot");
let relSel=null,hov=null;
const neutro=()=>!sel||sel===mapa.centro;
const enFoco=l=>relSel?l===relSel:(!neutro()&&(idDe(l.source)===sel||idDe(l.target)===sel));

{const _lf=lineaFoto;lineaFoto=function(l){const d=_lf(l);l._d=d;return d;};}
function medio(l){const m=/M([-\d.e]+),([-\d.e]+)Q([-\d.e]+),([-\d.e]+) ([-\d.e]+),([-\d.e]+)/.exec(l._d||"");if(!m)return null;const v=m.slice(1).map(Number);
  return [.25*v[0]+.5*v[2]+.25*v[4],.25*v[1]+.5*v[3]+.25*v[5]];}

function rotulables(links){
  const f=links.filter(enFoco);
  if(f.length)return (f.length>24?f.filter(l=>famDe(l)!=="contiene"):f).slice(0,40);
  if(hov)return [hov];
  const k=d3.zoomTransform(svg.node()).k;
  const sin=links.filter(l=>!l.contiene&&famDe(l)!=="contiene");
  return sin.length<=45&&k>=.45?sin:[];}

function pintarEnlaces(){if(!linkSel||modo!=="mapa")return;
  const links=linkSel.data();
  linkSel.each(function(l){const f=famDe(l),F=FAM[f],foco=enFoco(l),s=this.style;
    s.setProperty("stroke",F.c,"important");
    s.setProperty("stroke-width",(foco||l===hov?2.4:f==="contiene"?.9:1.5)+"px","important");
    s.setProperty("stroke-opacity",foco||l===hov?1:(f==="contiene"?.4:.8),"important");
    s.setProperty("stroke-dasharray",discont(l)?"6 4":"none","important");
    const flecha=!l.contiene&&(f!=="contiene"||foco);
    this.setAttribute("marker-end",flecha?`url(#pf-${f})`:"");
    this.setAttribute("marker-start",flecha&&l.dir==="bi"?`url(#pi-${f})`:"");
    this.classList.toggle("foco",foco);});
  if(relSel){const a=idDe(relSel.source),b=idDe(relSel.target);
    nodeSel.classed("atenuado",d=>d.id!==a&&d.id!==b).classed("etq",d=>d.id===a||d.id===b);
    linkSel.classed("atenuado",l=>l!==relSel);}
  gH.selectAll("path").data(links,l=>idDe(l.source)+">"+idDe(l.target)).join(e=>e.append("path")
      .on("click",(e,l)=>{e.stopPropagation();elegirRel(l);})
      .on("mouseenter",(e,l)=>{hov=l;pintarEnlaces();})
      .on("mouseleave",()=>{hov=null;pintarEnlaces();}))
    .attr("d",l=>l._d||"");
  const R=rotulables(links);
  gT.selectAll("g.p-et").data(R,l=>idDe(l.source)+">"+idDe(l.target)).join(e=>{const q=e.append("g").attr("class","p-et");
      q.append("text");q.on("click",(ev,l)=>{ev.stopPropagation();elegirRel(l);});return q;})
    .each(function(l){const F=FAM[famDe(l)];d3.select(this).select("text").text(l.tipo+(l.dir==="bi"?" ↔":"")).style("fill",F.c);});
  posRotulos();}
function posRotulos(){gT.selectAll("g.p-et").attr("transform",l=>{const m=medio(l);return m?`translate(${m[0]},${m[1]})`:"translate(-9999,-9999)";});
  gH.selectAll("path").attr("d",l=>l._d||"");}

{const _t=tick;tick=function(){_t();posRotulos();};}
{const _r=resaltar;resaltar=function(){_r();pintarEnlaces();};}

/* ---------- ficha de una relación ---------- */
const cons=document.getElementById("cons");
function abrirCajon(){cons.classList.add("con-ficha");document.getElementById("b-cerrar-ficha").hidden=false;}
function cerrarCajon(){cons.classList.remove("con-ficha");document.getElementById("b-cerrar-ficha").hidden=true;}
function elegirRel(l){relSel=l;const a=P[idDe(l.source)],b=P[idDe(l.target)],f=famDe(l),F=FAM[f];
  const otras=linkSel.data().filter(x=>x!==l&&famDe(x)===f&&!x.contiene).slice(0,10);
  const el=document.getElementById("ficha");
  document.getElementById("anuncio-ficha").textContent="Relación: "+a.n+" "+l.tipo+" "+b.n;
  el.innerHTML=`<span class="rot">Relación · ${esc(F.n)}</span>
    <h2 class="p-rel-tit"><button class="ir" data-ir="${esc(a.id)}">${esc(a.n)}</button> <span class="p-rel-fl" style="color:${F.c}">${l.dir==="bi"?"↔":"→"}</span> <button class="ir" data-ir="${esc(b.id)}">${esc(b.n)}</button></h2>
    <div class="p-rel-tipo" style="--fam:${F.c}"><b>${esc(l.tipo)}</b>${discont(l)?" · en tensión":""}</div>
    ${l.nota?`<p class="p-rel-nota">${esc(l.nota)}</p>`:""}
    <dl><dt>Familia</dt><dd><span class="p-pt" style="--fam:${F.c}"></span>${esc(F.n)}. ${esc(F.d)}</dd>
    <dt>Dirección</dt><dd>${l.dir==="bi"?"Bidireccional: cada pieza ilumina a la otra.":`Va de “${esc(a.n)}” a “${esc(b.n)}”.`}</dd>
    ${discont(l)?`<dt>Línea</dt><dd>Punteada: la relación es un choque, no una afinidad.</dd>`:""}</dl>
    ${otras.length?`<div><span class="rot">Otras relaciones de esta familia en el montaje</span><ul class="rel">${otras.map(x=>`<li><span class="fl" style="color:${F.c}">${x.dir==="bi"?"↔":"→"}</span><span><button class="p-otra" data-i="${linkSel.data().indexOf(x)}">${esc(P[idDe(x.source)].n)} · <em>${esc(x.tipo)}</em> · ${esc(P[idDe(x.target)].n)}</button></span></li>`).join("")}</ul></div>`:""}`;
  el.querySelectorAll("[data-ir]").forEach(bt=>bt.addEventListener("click",()=>elegir(bt.dataset.ir)));
  el.querySelectorAll(".p-otra").forEach(bt=>bt.addEventListener("click",()=>elegirRel(linkSel.data()[+bt.dataset.i])));
  abrirCajon();pintarEnlaces();}

{const _e=elegir;elegir=function(id){relSel=null;_e(id);if(modo==="mapa"){if(id===mapa.centro)cerrarCajon();else abrirCajon();}pintarEnlaces();};}
{const _f=ficha;ficha=function(d){_f(d);/* puntos de color por familia en la lista de relaciones de la ficha */
  const li=document.querySelectorAll("#ficha ul.rel li em");li.forEach(em=>{const t=em.textContent.split(" · ")[0].trim(),k=FAM_DE[t]||(t==="contiene"?"contiene":null);
    if(k)em.insertAdjacentHTML("beforebegin",`<span class="p-pt" style="--fam:${FAM[k].c}" title="${esc(FAM[k].n)}"></span>`);});};}
document.getElementById("b-cerrar-ficha").addEventListener("click",()=>{if(modo==="mapa")volverAlMapa();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&RAIZ.classList.contains("en-mapa")&&modo==="mapa"&&cons.classList.contains("con-ficha"))volverAlMapa();},true);
svg.on("click.proto",e=>{if(modo!=="mapa"||!cons.classList.contains("con-ficha"))return;const tg=e.target;if(!tg.isConnected||[gN,gL,gH,gT].some(s=>s&&s.node().contains(tg))||tg.closest("a,button"))return;volverAlMapa();});

/* ---------- encuadre: todo el montaje a la vista, sin quedar debajo del cajón ni de la barra ---------- */
function encuadrarTodo(anim){if(!nodeSel||modo!=="mapa"||!svg.node().clientWidth)return;
  const ns=nodeSel.data().filter(n=>n.x!=null);if(!ns.length)return;
  const xs=ns.map(n=>n.x),ys=ns.map(n=>n.y),x0=Math.min(...xs)-80,x1=Math.max(...xs)+80,y0=Math.min(...ys)-70,y1=Math.max(...ys)+90;
  const der=cons.classList.contains("con-ficha")?Math.min(380,W()*.4):0,sup=70,inf=40,ancho=W()-der-24,alto=H()-sup-inf;
  const k=Math.max(.12,Math.min(1.3,ancho/(x1-x0),alto/(y1-y0)));
  const T=d3.zoomIdentity.translate(12+ancho/2-k*(x0+x1)/2,sup+alto/2-k*(y0+y1)/2).scale(k);encuadre=T;
  (anim&&MOV()?svg.transition().duration(600).ease(d3.easeCubicOut):svg.interrupt()).call(zoom.transform,T);}
let porEncuadrar=false;
{const _a=acomodar;acomodar=function(){if(porEncuadrar&&modo==="mapa"&&!mapa.radial){porEncuadrar=false;encuadrarTodo(true);return;}_a();};}
{const _rc=recentrar;recentrar=function(){if(RAIZ.classList.contains("en-mapa")&&!mapa.radial){porAcomodar=null;encuadrarTodo(true);sim.alpha(.15).restart();return;}_rc();};}

/* ---------- zoom por capas ---------- */
{const _pz=pintarZoom;pintarZoom=function(T,suave){_pz(T,suave);const k=T.k,n=svg.node();n.style.setProperty("--hz",Math.max(1.25,Math.min(4,120/(52*k))).toFixed(2));
  n.classList.toggle("p-lejos",k<.5);n.classList.toggle("p-cerca",k>1.1);
  n.style.setProperty("--kz",Math.max(k,.35));n.style.setProperty("--tagz",k<.8?Math.min(2.6,.8/k):1);
  if(linkSel)pintarEnlaces();};}

/* ---------- barra flotante ---------- */
const area=document.getElementById("area-mapa"),lienzo=document.getElementById("lienzo");
const barra=document.createElement("div");barra.id="p-barra";barra.setAttribute("role","toolbar");barra.setAttribute("aria-label","Herramientas del mapa");
barra.innerHTML=`<button type="button" id="p-todos" title="Volver a la portada del atlas">← Montajes</button>
  <label class="p-sel"><span class="vh">Montaje</span><select id="p-montaje"></select></label>
  <button type="button" id="p-sobre" aria-expanded="false">Sobre este montaje</button>
  <button type="button" id="p-filtros" aria-expanded="false">Filtros <span id="p-nfil"></span></button>
  <label class="p-buscar"><span class="vh">Buscar obra o artista</span><input id="p-q" type="search" list="p-lista" placeholder="Buscar obra o artista…" autocomplete="off"></label><datalist id="p-lista"></datalist>
  <button type="button" id="p-palimp" title="Los montajes apilados como estratos de tiempo">Palimpsesto</button><a class="p-mesa" href="#mesa">Mesa de montaje</a>
  <span class="p-zoom"><button type="button" id="p-mas" aria-label="Acercar">+</button><button type="button" id="p-menos" aria-label="Alejar">−</button><button type="button" id="p-encuadrar" title="Ver todo el montaje">Encuadrar</button></span>`;
lienzo.appendChild(barra);
const panSobre=document.createElement("div");panSobre.id="p-pan-sobre";panSobre.className="p-pan";panSobre.hidden=true;lienzo.appendChild(panSobre);
const panFil=document.createElement("div");panFil.id="p-pan-fil";panFil.className="p-pan";panFil.hidden=true;lienzo.appendChild(panFil);
const ley=document.createElement("details");ley.id="p-ley";
ley.innerHTML=`<summary>Leyenda</summary><div class="p-ley-c">
  <span class="rot">Tipos de relación</span>
  ${Object.values(FAM).map(f=>`<div><svg viewBox="0 0 46 10"><line x1="2" y1="5" x2="38" y2="5" stroke="${f.c}" stroke-width="2" ${f===FAM.tension?'stroke-dasharray="5 3"':""}/><path d="M36,1L44,5L36,9Z" fill="${f.c}"/></svg><b>${f.n}</b><span>${f.d}</span></div>`).join("")}
  <span class="rot">Forma de la línea</span>
  <div><svg viewBox="0 0 46 10"><line x1="2" y1="5" x2="38" y2="5" stroke="#555" stroke-width="2"/><path d="M36,1L44,5L36,9Z" fill="#555"/></svg><b>Una flecha</b><span>La relación va en un sentido.</span></div>
  <div><svg viewBox="0 0 46 10"><path d="M10,1L2,5L10,9Z" fill="#555"/><line x1="8" y1="5" x2="38" y2="5" stroke="#555" stroke-width="2"/><path d="M36,1L44,5L36,9Z" fill="#555"/></svg><b>Dos flechas</b><span>Va en los dos sentidos.</span></div>
  <div><svg viewBox="0 0 46 10"><line x1="2" y1="5" x2="44" y2="5" stroke="#555" stroke-width="2" stroke-dasharray="5 3"/></svg><b>Punteada</b><span>Relación en tensión.</span></div>
  <span class="rot">Piezas</span>
  <div><svg viewBox="0 0 46 10"><rect x="15" y="0" width="16" height="10" fill="#9a9184"/></svg><b>Obra</b><span>Cuanto más grande, más relaciones tiene.</span></div>
  <div><svg viewBox="0 0 46 10"><rect x="11" y="1" width="24" height="8" rx="4" fill="none" stroke="#333"/></svg><b>Concepto</b></div>
  <p class="p-ayuda">Haz clic en una línea o en su nombre para leer la relación. Rueda del ratón: acercar y alejar. Arrastra el fondo para moverte.</p></div>`;
lienzo.appendChild(ley);
/* los filtros de siempre y la barra de gestos o áreas pasan al panel de filtros */
const ctrl=document.querySelector("#modo-mapa .ctrl"),gb=document.getElementById("gestos-bar");
const ctrlCasa=ctrl.parentNode,ctrlSig=ctrl.nextSibling,gbCasa=gb.parentNode,gbSig=gb.nextSibling;
function moverFiltros(on){if(on){if(ctrl.parentNode!==panFil){panFil.appendChild(ctrl);panFil.appendChild(gb);}}else if(ctrl.parentNode===panFil){ctrlCasa.insertBefore(ctrl,ctrlSig);gbCasa.insertBefore(gb,gbSig);panFil.hidden=true;}}

const sMont=document.getElementById("p-montaje");
sMont.innerHTML=MAPAS.map(m=>`<option value="${esc(m.id)}">${esc(m.nombre)}</option>`).join("");
sMont.addEventListener("change",()=>cambiarMapa(sMont.value));
document.getElementById("p-palimp").addEventListener("click",()=>document.getElementById("b-palimpsesto").click());
document.getElementById("p-todos").addEventListener("click",()=>document.getElementById("b-volver").click());
const tog=(btn,pan,otro,ob)=>{btn.addEventListener("click",()=>{const on=pan.hidden;pan.hidden=!on;btn.setAttribute("aria-expanded",on);if(on){otro.hidden=true;ob.setAttribute("aria-expanded",false);}});};
const bS=document.getElementById("p-sobre"),bF=document.getElementById("p-filtros");tog(bS,panSobre,panFil,bF);tog(bF,panFil,panSobre,bS);
document.getElementById("p-mas").addEventListener("click",()=>svg.transition().duration(250).call(zoom.scaleBy,1.35));
document.getElementById("p-menos").addEventListener("click",()=>svg.transition().duration(250).call(zoom.scaleBy,1/1.35));
document.getElementById("p-encuadrar").addEventListener("click",()=>{relSel=null;if(mapa.radial){sel=mapa.centro;ficha(P[sel]);cerrarCajon();resaltar();}encuadrarTodo(true);});
const q=document.getElementById("p-q");
function buscar(){const v=q.value.trim().toLowerCase();if(!v||!nodeSel)return;
  const ns=nodeSel.data(),n=ns.find(d=>(d.n+(d.autor?" · "+d.autor:"")).toLowerCase()===v)||ns.find(d=>d.n.toLowerCase().includes(v)||(d.autor||"").toLowerCase().includes(v));
  if(!n){q.classList.add("p-nada");setTimeout(()=>q.classList.remove("p-nada"),900);return;}
  elegir(n.id);const T=d3.zoomTransform(svg.node()),k=Math.max(T.k,1),der=Math.min(380,W()*.4);
  svg.transition().duration(MOV()?650:0).call(zoom.transform,d3.zoomIdentity.translate((W()-der)/2-k*n.x,H()/2-k*n.y).scale(k));q.blur();}
q.addEventListener("change",buscar);q.addEventListener("keydown",e=>{if(e.key==="Enter")buscar();});

function actualizarBarra(){if(!mapa)return;sMont.value=mapa.id;
  panSobre.innerHTML=`<h2>${esc(mapa.nombre)}</h2><p>${esc(document.getElementById("ayuda-mapa").textContent)}</p>`;
  document.getElementById("p-lista").innerHTML=(nodeSel?nodeSel.data():[]).filter(d=>!d.centro).map(d=>`<option value="${esc(d.n+(d.autor?" · "+d.autor:""))}">`).join("");
  const act=[soloCo&&"Solo arte colombiano",soloLit&&"Solo tensión",gestoFoco&&"Gesto "+gestoFoco,areaFoco&&areaFoco].filter(Boolean);
  document.getElementById("p-nfil").textContent=act.length?"· "+act.join(", "):"";bF.classList.toggle("p-activo",act.length>0);}

/* ---------- entrar y salir del modo mapa ---------- */
function ajustarCab(){const b=document.querySelector("header.barra");RAIZ.style.setProperty("--p-cab",(b?b.getBoundingClientRect().height:0)+"px");}
function enMapa(){const on=modo==="mapa"&&!area.hidden&&matchMedia("(min-width:1000px)").matches;RAIZ.classList.toggle("en-mapa",on);moverFiltros(on);if(on){ajustarCab();scrollTo(0,0);}return on;}
{const _cm=cambiarMapa;cambiarMapa=function(id,selId){relSel=null;cerrarCajon();porEncuadrar=true;_cm(id,selId);enMapa();actualizarBarra();if(selId&&selId!==mapa.centro)abrirCajon();setTimeout(actualizarBarra,60);if(mapa.radial)setTimeout(()=>encuadrarTodo(true),MOV()?950:50);};}
{const _pm=ponerModo;ponerModo=function(m){_pm(m);enMapa();};}
{const _vp=verPortada;verPortada=function(){_vp();RAIZ.classList.remove("en-mapa");cerrarCajon();};}
addEventListener("resize",()=>{if(enMapa())setTimeout(()=>encuadrarTodo(false),mapa.radial?400:150);});
for(const id of ["b-co","b-litigio","b-frag"])document.getElementById(id).addEventListener("click",()=>setTimeout(()=>{actualizarBarra();porEncuadrar=!mapa.radial;},0));
gb.addEventListener("click",()=>setTimeout(actualizarBarra,0));
/* la ruta inicial ya se dibujó antes de cargar este archivo */
if(enMapa()){porEncuadrar=!mapa.radial;actualizarBarra();pintarEnlaces();setTimeout(()=>encuadrarTodo(true),mapa.radial?950:900);}

/* Palimpsesto: clic en un espacio vacío del gráfico o de nuevo en la pieza elegida cierra la ficha */
(function(){const cons=document.getElementById("cons");let ultimo=null;
document.documentElement.style.setProperty("--p-cab",(document.querySelector("header")?.getBoundingClientRect().height||52)+"px");
cons.addEventListener("click",e=>{if(modo!=="pila")return;const svg=e.target.closest("svg");if(!svg||e.target.closest(".ficha"))return;
 const pieza=e.target.closest(".nodo,.b-nodo,[data-id]");const abierta=cons.classList.contains("con-ficha");
 if(!pieza&&abierta&&e.target.closest(".b-cruce,.b-rel,.b-aflora")){e.stopPropagation();cerrarFicha();ultimo=null;return;}
 if(!pieza){if(abierta&&!e.target.closest("button,a,.b-rel,.b-aflora,.b-cruce,.b-fantasma"))cerrarFicha();ultimo=null;return;}
 const id=pieza.getAttribute("data-id")||pieza.__data__?.id||pieza;if(id===ultimo&&abierta&&e.detail!==0){setTimeout(cerrarFicha,0);ultimo=null;}else ultimo=id;},true);
})();

/* Fluidez del mapa (2026-12-12): al cerrar la ficha vuelven todas las piezas; en los montajes radiales, elegir una imagen acerca su grupo;
   las imágenes crecen al pasar el cursor según el acercamiento, y el grupo de la pieza elegida no se apaga del todo */
function volverAlMapa(){relSel=null;cerrarCajon();porAcomodar=null;
  if(sel!==mapa.centro){sel=mapa.centro;ficha(P[sel]);}resaltar();
  if(mapa.radial)encuadrarTodo(true);}
function grupoDe(id){if(!nodeSel)return null;const ns=nodeSel.data(),por={};ns.forEach(n=>por[n.id]=n);let hub=null;
  visibles().links.forEach(l=>{const a=idDe(l.source),b=idDe(l.target),o=a===id?b:b===id?a:null;if(o&&por[o]&&por[o]._r&&!por[o].centro&&!hub)hub=por[o];});return hub;}
function acercarGrupo(id){const n=nodeSel.data().find(d=>d.id===id),hub=grupoDe(id);if(!n||n._r||n.centro||!hub)return;porAcomodar=null;
  const cajon=Math.min(380,W()*.4),ancho=W()-cajon-30,top=74,alto=H()-top-20;
  const k=Math.max(.55,Math.min(1.1,Math.min(ancho,alto)/(2*hub._r+150)));
  const cx=(hub.x*2+n.x)/3,cy=(hub.y*2+n.y)/3;
  (MOV()?svg.transition().duration(700).ease(d3.easeCubicInOut):svg).call(zoom.transform,d3.zoomIdentity.translate(15+ancho/2-k*cx,top+alto/2-k*cy).scale(k));}
function marcarGrupo(){if(!nodeSel)return;const hub=(mapa.radial&&sel&&sel!==mapa.centro)?(nodeSel.data().find(d=>d.id===sel)?._r?nodeSel.data().find(d=>d.id===sel):grupoDe(sel)):null;
  const v=new Set();if(hub){v.add(hub.id);visibles().links.forEach(l=>{const a=idDe(l.source),b=idDe(l.target);if(a===hub.id)v.add(b);if(b===hub.id)v.add(a);});}
  nodeSel.classed("p-grupo",d=>v.has(d.id)).classed("p-centro",d=>d.id===mapa.centro);}
setTimeout(()=>RAIZ.classList.add("p-listo"),900);
{const _r2=resaltar;resaltar=function(){_r2();marcarGrupo();};}
{const _e2=elegir;elegir=function(id){const yaAbierta=id===sel&&cons.classList.contains("con-ficha")&&modo==="mapa";
  if(yaAbierta&&id!==mapa.centro){volverAlMapa();return;}
  _e2(id);if(modo==="mapa"&&mapa.radial&&RAIZ.classList.contains("en-mapa"))acercarGrupo(id);};}
gN.on("mouseover.proto",e=>{const g=e.target.closest&&e.target.closest(".nodo");if(g&&g.parentNode===gN.node()&&g!==gN.node().lastChild)gN.node().appendChild(g);});
})();
