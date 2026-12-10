/* Mesa de montaje: arrastrar piezas del archivo, unirlas y anotar la relación. Guarda en este navegador; exporta e importa en JSON o PNG. */
(function(){
const raiz=document.getElementById("mesa-app");if(!raiz)return;
const CLAVE="atlas-mesa-v1";
const REL={constelacion:{n:"Constelación",c:"var(--cruce)",d:""},tension:{n:"Tensión",c:"var(--litigio)",d:"6 4"},falla:{n:"Falla",c:"var(--falla)",d:"2 4"},aflora:{n:"Afloramiento",c:"var(--aflora)",d:"10 3 2 3"}};
const lista=document.getElementById("mesa-lista"),busca=document.getElementById("mesa-busca"),fLam=document.getElementById("mesa-lam"),
  tablero=document.getElementById("mesa-tablero"),capa=document.getElementById("mesa-cartas"),svg=document.getElementById("mesa-lineas"),
  edit=document.getElementById("mesa-rel"),titulo=document.getElementById("mesa-titulo"),estado=document.getElementById("mesa-estado"),vacio=document.getElementById("mesa-vacio");
let M={titulo:"",cartas:[],rels:[]},relSel=null,unirDesde=null,nId=1;
const piezas=()=>Object.keys(P).filter(id=>!P[id].frag);
function imgMin(id){const p=P[id];if(!p||!p.img)return null;const u=IMG[p.img];return typeof window.ATLAS_MINI==="function"?window.ATLAS_MINI(u):u;}
function img(id){const p=P[id];return p&&p.img?(typeof IMG_G!=="undefined"&&IMG_G[p.img])||IMG[p.img]:null;}
function laminasDe(id){return MAPAS.filter(m=>m.nodos&&m.nodos.includes(id));}
/* ---------- lista del archivo ---------- */
fLam.innerHTML='<option value="">Todos los montajes</option>'+MAPAS.filter(m=>m.nodos).map(m=>`<option value="${m.id}">${esc(m.nombre)}</option>`).join("");
const sinTilde=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function pintarLista(){const q=sinTilde(busca.value.trim()),lm=fLam.value;
  const ids=piezas().filter(id=>{const p=P[id];if(lm&&!laminasDe(id).some(m=>m.id===lm))return false;return !q||sinTilde(p.n+" "+(p.autor||"")+" "+(p.fecha||"")).includes(q);})
    .sort((a,b)=>P[a].n.localeCompare(P[b].n,"es"));
  lista.innerHTML=ids.length?(ids.slice(0,400).map(id=>{const p=P[id],u=imgMin(id);return `<li><button class="m-pieza" data-id="${esc(id)}" title="Arrastra a la mesa o haz clic para añadir">${u?`<img src="${esc(u)}" alt="" loading="lazy">`:`<span class="m-ph${p.t==="termino"?" term":""}"></span>`}<span class="m-txt"><b>${esc(p.n)}</b><em>${esc([p.autor,p.fecha].filter(Boolean).join(" · ")||TIPOS[p.t]||"")}</em></span></button></li>`;}).join("")
    +(ids.length>400?`<li class="m-mas">${ids.length-400} más: afina la búsqueda</li>`:"")):`<li class="m-mas">No hay piezas que coincidan con tu búsqueda. <button type="button" class="btn-mesa" id="mesa-limpiar" style="margin-top:6px">Limpiar filtros</button></li>`;
  const bl=document.getElementById("mesa-limpiar");if(bl)bl.addEventListener("click",()=>{busca.value="";fLam.value="";pintarLista();});
  document.getElementById("mesa-cuenta").textContent=ids.length+" "+(ids.length===1?"pieza":"piezas");}
busca.addEventListener("input",pintarLista);fLam.addEventListener("change",pintarLista);
/* arrastre desde la lista (puntero: sirve con ratón y con el dedo) */
lista.addEventListener("pointerdown",e=>{const b=e.target.closest(".m-pieza");if(!b||e.button>0)return;const id=b.dataset.id;let fantasma=null;const x0=e.clientX,y0=e.clientY;
  const mover=ev=>{if(!fantasma&&Math.hypot(ev.clientX-x0,ev.clientY-y0)>6){fantasma=document.createElement("div");fantasma.className="m-fantasma";fantasma.textContent=P[id].n;document.body.appendChild(fantasma);}
    if(fantasma){fantasma.style.left=ev.clientX+"px";fantasma.style.top=ev.clientY+"px";tablero.classList.toggle("recibe",dentro(ev));}};
  const soltar=ev=>{removeEventListener("pointermove",mover);removeEventListener("pointerup",soltar);removeEventListener("pointercancel",cancelar);tablero.classList.remove("recibe");
    if(fantasma){fantasma.remove();if(dentro(ev)){const r=tablero.getBoundingClientRect();añadir(id,ev.clientX-r.left+tablero.scrollLeft-70,ev.clientY-r.top+tablero.scrollTop-50);}}
    else añadir(id);};
  const cancelar=()=>{removeEventListener("pointermove",mover);removeEventListener("pointerup",soltar);removeEventListener("pointercancel",cancelar);tablero.classList.remove("recibe");if(fantasma)fantasma.remove();};
  addEventListener("pointermove",mover);addEventListener("pointerup",soltar);addEventListener("pointercancel",cancelar);if(e.pointerType!=="touch")e.preventDefault();});
lista.addEventListener("click",e=>{if(e.detail!==0)return;const b=e.target.closest(".m-pieza");if(b)añadir(b.dataset.id);});
function dentro(ev){const r=tablero.getBoundingClientRect();return ev.clientX>r.left&&ev.clientX<r.right&&ev.clientY>r.top&&ev.clientY<r.bottom;}
/* ---------- mesa ---------- */
function añadir(id,x,y){if(M.cartas.some(c=>c.id===id)){aviso("Esa pieza ya está en la mesa.");return;}
  if(x==null){const k=M.cartas.length,cw=Math.max(1,Math.floor((tablero.clientWidth-32)/162)),pad=cw===1?16:40;x=pad+(k%cw)*162+tablero.scrollLeft;y=24+Math.floor(k/cw)*150%600+tablero.scrollTop;}
  M.cartas.push({k:"c"+(nId++),id,x:Math.max(0,Math.round(x)),y:Math.max(0,Math.round(y))});guardar();pintar();}
function carta(k){return M.cartas.find(c=>c.k===k);}
function pintar(){
  capa.innerHTML=M.cartas.map(c=>{const p=P[c.id]||{n:c.id},u=imgMin(c.id);return `<div class="m-carta${unirDesde===c.k?" uniendo":""}${p.t==="termino"?" term":""}" data-k="${c.k}" style="left:${c.x}px;top:${c.y}px" tabindex="0" aria-label="${esc(p.n)}">
    ${u?`<img src="${esc(u)}" alt="" draggable="false">`:`<div class="m-ph">${p.t!=="termino"?"<span>Pendiente de permiso</span>":""}</div>`}<span class="m-nom">${esc(p.n)}</span>
    <button class="m-unir" data-unir="${c.k}" title="Unir con otra pieza: haz clic aquí y luego en la otra pieza, o arrastra desde aquí" aria-label="Unir ${esc(p.n)} con otra pieza">+</button>
    <button class="m-quitar" data-quitar="${c.k}" title="Quitar de la mesa" aria-label="Quitar ${esc(p.n)} de la mesa">×</button></div>`;}).join("");
  vacio.hidden=M.cartas.length>0;lineas();
  const np=M.cartas.length,nr=M.rels.length;
  estado.textContent=np?`${np} ${np===1?"pieza":"piezas"} · ${nr} ${nr===1?"relación":"relaciones"}`:"";
  ["mesa-png","mesa-json","mesa-vaciar"].forEach(id=>{const b=document.getElementById(id);if(b)b.disabled=!np;});}
function centro(c){const el=capa.querySelector(`[data-k="${c.k}"]`);const w=el?el.offsetWidth:140,h=el?el.offsetHeight:110;return [c.x+w/2,c.y+h/2];}
function lineas(){let W=900,H=560;M.cartas.forEach(c=>{W=Math.max(W,c.x+260);H=Math.max(H,c.y+220);});svg.setAttribute("width",W);svg.setAttribute("height",H);capa.style.width=W+"px";capa.style.height=H+"px";
  svg.innerHTML='<defs>'+Object.entries(REL).map(([t,r])=>`<marker id="mf-${t}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:${r.c}"/></marker>`).join("")+'</defs>'
   +M.rels.map((l,i)=>{const a=carta(l.de),b=carta(l.a);if(!a||!b)return"";const [x1,y1]=centro(a),[x2,y2]=centro(b);const r=REL[l.tipo]||REL.constelacion;
     const mx=(x1+x2)/2,my=(y1+y2)/2;
     return `<g class="m-rel${relSel===i?" activa":""}" data-i="${i}"><line class="toque" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${r.c}" stroke-dasharray="${r.d}" marker-end="url(#mf-${l.tipo})"/>${l.nota?`<circle cx="${mx}" cy="${my}" r="5" style="fill:${r.c}"/>`:""}</g>`;}).join("");}
/* mover cartas y unir arrastrando desde + */
capa.addEventListener("pointerdown",e=>{if(e.target.closest(".m-quitar"))return;const el=e.target.closest(".m-carta");if(!el)return;const c=carta(el.dataset.k);
  const desdeMas=!!e.target.closest(".m-unir");const x0=e.clientX,y0=e.clientY,cx=c.x,cy=c.y;let movio=false,guia=null;
  const mover=ev=>{const dx=ev.clientX-x0,dy=ev.clientY-y0;if(Math.hypot(dx,dy)>4)movio=true;if(!movio)return;
    if(desdeMas){const r=tablero.getBoundingClientRect(),[ax,ay]=centro(c);if(!guia){guia=document.createElementNS("http://www.w3.org/2000/svg","line");guia.setAttribute("class","m-guia");svg.appendChild(guia);}
      guia.setAttribute("x1",ax);guia.setAttribute("y1",ay);guia.setAttribute("x2",ev.clientX-r.left+tablero.scrollLeft);guia.setAttribute("y2",ev.clientY-r.top+tablero.scrollTop);}
    else{c.x=Math.max(0,cx+dx);c.y=Math.max(0,cy+dy);el.style.left=c.x+"px";el.style.top=c.y+"px";lineas();}};
  const soltar=ev=>{removeEventListener("pointermove",mover);removeEventListener("pointerup",soltar);
    if(desdeMas&&movio){if(guia)guia.remove();const t=document.elementFromPoint(ev.clientX,ev.clientY);const otra=t&&t.closest(".m-carta");if(otra&&otra.dataset.k!==c.k)unir(c.k,otra.dataset.k);else lineas();return;}
    if(desdeMas&&!movio){unirDesde=unirDesde===c.k?null:c.k;pintar();return;}
    if(movio){guardar();return;}
    if(unirDesde&&unirDesde!==c.k){unir(unirDesde,c.k);return;}};
  addEventListener("pointermove",mover);addEventListener("pointerup",soltar);e.preventDefault();});
capa.addEventListener("click",e=>{const q=e.target.closest(".m-quitar");if(!q)return;const k=q.dataset.quitar;M.cartas=M.cartas.filter(c=>c.k!==k);M.rels=M.rels.filter(l=>l.de!==k&&l.a!==k);relSel=null;edit.hidden=true;guardar();pintar();});
capa.addEventListener("keydown",e=>{const el=e.target.closest(".m-carta");if(!el||e.target!==el)return;const c=carta(el.dataset.k);const d=e.shiftKey?40:10;
  const mv={ArrowLeft:[-d,0],ArrowRight:[d,0],ArrowUp:[0,-d],ArrowDown:[0,d]}[e.key];if(mv){e.preventDefault();c.x=Math.max(0,c.x+mv[0]);c.y=Math.max(0,c.y+mv[1]);el.style.left=c.x+"px";el.style.top=c.y+"px";lineas();guardar();}
  if(e.key==="Enter"){unirDesde&&unirDesde!==c.k?unir(unirDesde,c.k):(unirDesde=c.k,pintar());}});
function unir(a,b){unirDesde=null;if(!a||!b||a===b){pintar();return;}if(!M.rels.some(l=>(l.de===a&&l.a===b))){M.rels.push({de:a,a:b,tipo:"constelacion",nota:""});relSel=M.rels.length-1;}guardar();pintar();abrirRel(relSel);}
svg.addEventListener("click",e=>{const g=e.target.closest(".m-rel");if(!g)return;abrirRel(+g.dataset.i);});
function abrirRel(i){relSel=i;const l=M.rels[i];if(!l){edit.hidden=true;return;}const a=P[carta(l.de).id],b=P[carta(l.a).id];
  edit.hidden=false;edit.innerHTML=`<span class="rot">Relación</span><h3>${esc(a.n)} → ${esc(b.n)}</h3>
  <fieldset><legend class="rot">Tipo</legend>${Object.entries(REL).map(([t,r])=>`<label><input type="radio" name="m-tipo" value="${t}"${l.tipo===t?" checked":""}><i style="--c:${r.c}" class="m-mues${r.d?" punt":""}"></i>${r.n}</label>`).join("")}</fieldset>
  <label class="rot" for="m-nota">Por qué se relacionan</label><textarea id="m-nota" rows="4" placeholder="Qué gesto, forma o idea comparten, o en qué se contradicen.">${esc(l.nota)}</textarea>
  <div class="m-acc"><button type="button" id="m-invertir">Invertir dirección</button><button type="button" id="m-borrar-rel">Borrar relación</button><button type="button" id="m-cerrar-rel">Listo</button></div>`;
  edit.querySelectorAll('[name="m-tipo"]').forEach(r=>r.addEventListener("change",()=>{l.tipo=r.value;guardar();lineas();}));
  edit.querySelector("#m-nota").addEventListener("input",ev=>{l.nota=ev.target.value;guardar();lineas();});
  edit.querySelector("#m-invertir").addEventListener("click",()=>{[l.de,l.a]=[l.a,l.de];guardar();abrirRel(i);lineas();});
  edit.querySelector("#m-borrar-rel").addEventListener("click",()=>{M.rels.splice(i,1);relSel=null;edit.hidden=true;guardar();pintar();});
  edit.querySelector("#m-cerrar-rel").addEventListener("click",()=>{relSel=null;edit.hidden=true;lineas();});
  lineas();edit.scrollIntoView({block:"nearest",behavior:"smooth"});}
/* ---------- guardar, exportar, importar ---------- */
titulo.addEventListener("input",()=>{M.titulo=titulo.value;guardar();});
let avisoGuardar=false;function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify(M));}catch(e){if(!avisoGuardar){avisoGuardar=true;aviso("Este navegador no deja guardar la mesa: descárgala como archivo para no perderla.");}}}
function cargar(d){if(!d||typeof d!=="object"||!Array.isArray(d.cartas))return false;
  const num=v=>{v=Number(v);return Number.isFinite(v)?Math.max(0,Math.min(20000,Math.round(v))):0;};
  const mapa={};let n=1;const cartas=[];
  d.cartas.forEach(c=>{if(!c||typeof c.id!=="string"||!P[c.id])return;const k="c"+(n++);if(c.k!=null)mapa[String(c.k)]=k;cartas.push({k,id:c.id,x:num(c.x),y:num(c.y)});});
  const rels=(Array.isArray(d.rels)?d.rels:[]).map(l=>l&&({de:mapa[String(l.de)],a:mapa[String(l.a)],tipo:String(l.tipo),nota:typeof l.nota==="string"?l.nota.slice(0,2000):""}))
    .filter(l=>l&&l.de&&l.a&&l.de!==l.a&&REL[l.tipo]);
  M={titulo:typeof d.titulo==="string"?d.titulo.slice(0,200):"",cartas,rels};
  nId=n;titulo.value=M.titulo;relSel=null;edit.hidden=true;pintar();return true;}
try{const g=JSON.parse(localStorage.getItem(CLAVE)||"null");if(g)cargar(g);}catch(e){}
const slug=()=>(M.titulo||"montaje").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"montaje";
function bajar(nombre,blob){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=nombre;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);}
document.getElementById("mesa-json").addEventListener("click",()=>{const out={formato:"atlas-iconoclash/mesa",version:1,fecha:new Date().toISOString().slice(0,10),titulo:M.titulo,
  cartas:M.cartas.map(c=>({k:c.k,id:c.id,nombre:P[c.id].n,x:c.x,y:c.y})),rels:M.rels.filter(l=>carta(l.de)&&carta(l.a)).map(l=>({de:l.de,a:l.a,desde:P[carta(l.de).id].n,hacia:P[carta(l.a).id].n,tipo:l.tipo,nota:l.nota}))};
  bajar(slug()+".json",new Blob([JSON.stringify(out,null,2)],{type:"application/json"}));});
const fi=document.getElementById("mesa-archivo");document.getElementById("mesa-abrir").addEventListener("click",()=>fi.click());
fi.addEventListener("change",()=>{const f=fi.files[0];if(!f)return;if(f.size>5*1024*1024){aviso("El archivo supera el límite de 5 MB.");fi.value="";return;}f.text().then(t=>{let ok=false;try{ok=cargar(JSON.parse(t));}catch(e){}if(ok)guardar();aviso(ok?"Montaje abierto.":"Ese archivo no es un montaje de la mesa.");fi.value="";});});
function aviso(t){estado.textContent=t;setTimeout(()=>pintar(),2600);}
const bv=document.getElementById("mesa-vaciar");let armado=false,tArm=null;
bv.addEventListener("click",()=>{if(!M.cartas.length)return;if(!armado){armado=true;bv.textContent="¿Vaciar? Clic otra vez";clearTimeout(tArm);tArm=setTimeout(()=>{armado=false;bv.textContent="Vaciar mesa";},6000);return;}
  clearTimeout(tArm);armado=false;bv.textContent="Vaciar mesa";M={titulo:"",cartas:[],rels:[]};titulo.value="";relSel=null;unirDesde=null;edit.innerHTML="";edit.hidden=true;guardar();pintar();});
document.getElementById("mesa-png").addEventListener("click",()=>{if(!M.cartas.length){aviso("La mesa está vacía.");return;}
  dibujarLamina({titulo:M.titulo||"Montaje",sub:"mesa de montaje",cartas:M.cartas.map(c=>({k:c.k,id:c.id,x:c.x,y:c.y})),rels:M.rels.map(l=>({de:l.de,a:l.a,tipo:l.tipo,nota:l.nota}))},slug());});
pintarLista();pintar();
})();

/* Lámina: imagen fija de un montaje, con título, crédito y licencia. Las obras citadas con derechos salen con su crédito impreso al pie y fuera de la licencia del atlas; las piezas sin imagen van como ficha tipográfica. */
function dibujarLamina(D,nombre){
  const css=getComputedStyle(document.documentElement),v=n=>css.getPropertyValue(n).trim();
  const COL={constelacion:["--cruce",[]],tension:["--litigio",[6,4]],falla:["--falla",[2,4]],aflora:["--aflora",[10,3,2,3]]},NOM={constelacion:"constelación",tension:"tensión",falla:"falla",aflora:"afloramiento"};
  const urlDe=id=>{const p=P[id];return p&&p.img?((typeof IMG_G!=="undefined"&&IMG_G[p.img])||IMG[p.img]):null;};
  const cw=150,tam=c=>{const p=P[c.id]||{};return urlDe(c.id)?[cw,136]:(p.t==="termino"?[cw,54]:[cw,112]);};
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;D.cartas.forEach(c=>{const [w,h]=tam(c);x0=Math.min(x0,c.x);y0=Math.min(y0,c.y);x1=Math.max(x1,c.x+w);y1=Math.max(y1,c.y+h);});
  const pad=48,top=96,notas=D.rels.filter(l=>l.nota).length;const W=Math.max(860,x1-x0+pad*2),Hm=y1-y0+pad*2,fCred="11px "+v("--cuerpo");
  /* créditos: todos si son pocos; en montajes grandes, los de las obras con derechos */
  const conImg=D.cartas.map(c=>P[c.id]).filter(p=>p&&p.img&&p.cred),unicos=a=>[...new Set(a.map(p=>p.cred.replace(/^Detalle recortado\. /,"")))];
  let creds=unicos(conImg);const recorte=creds.length>30;if(recorte)creds=unicos(conImg.filter(p=>p.cita));
  const medir=document.createElement("canvas").getContext("2d");medir.font=fCred;
  const lineas=creds.flatMap(t=>{const L=[""];t.split(" ").forEach(q=>{const u=L[L.length-1],n=u?u+" "+q:q;if(u&&medir.measureText(n).width>W-pad*2)L.push("   "+q);else L[L.length-1]=n;});return L;});
  const H=top+Hm+86+notas*20+(lineas.length?30+lineas.length*16:0);
  const por=Object.fromEntries(D.cartas.map(c=>[c.k,c]));
  const cargar=u=>new Promise(r=>{const im=new Image();im.crossOrigin="anonymous";im.onload=()=>r(im);im.onerror=()=>r(null);im.src=u;});
  Promise.all(D.cartas.map(c=>{const u=urlDe(c.id);return u?cargar(u).then(im=>im||(IMG[P[c.id].img]!==u?cargar(IMG[P[c.id].img]):null)):Promise.resolve(null);})).then(ims=>{
    const k=Math.max(.25,Math.min(2,Math.sqrt(16e6/(W*H)))),cv=document.createElement("canvas");cv.width=W*k;cv.height=H*k;const x=cv.getContext("2d");x.scale(k,k);
    x.fillStyle=v("--tela");x.fillRect(0,0,W,H);
    x.fillStyle=v("--texto");x.font="30px "+v("--display");x.fillText(D.titulo,pad,52);
    x.font="11px "+v("--mono");x.fillStyle=v("--tenue");x.fillText(("Atlas Iconoclash · "+(D.sub||"montaje")+" · "+new Date().toISOString().slice(0,10)).toUpperCase(),pad,74);
    const pos=c=>[c.x-x0+pad,c.y-y0+pad+top];const cen=c=>{const [a,b]=pos(c),[w,h]=tam(c);return [a+w/2,b+h/2];};
    D.rels.forEach(l=>{const a=por[l.de],b=por[l.a];if(!a||!b)return;const [ax,ay]=cen(a),[bx,by]=cen(b),[c,d]=COL[l.tipo]||COL.constelacion;
      x.strokeStyle=v(c);x.fillStyle=v(c);x.lineWidth=2;x.setLineDash(d);x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,by);x.stroke();x.setLineDash([]);
      const ang=Math.atan2(by-ay,bx-ax),[w,h]=tam(b),t=Math.min(Math.abs((w/2+4)/Math.cos(ang)||1e9),Math.abs((h/2+4)/Math.sin(ang)||1e9)),hx=bx-Math.cos(ang)*t,hy=by-Math.sin(ang)*t;
      x.beginPath();x.moveTo(hx,hy);x.lineTo(hx-10*Math.cos(ang-.4),hy-10*Math.sin(ang-.4));x.lineTo(hx-10*Math.cos(ang+.4),hy-10*Math.sin(ang+.4));x.closePath();x.fill();});
    D.cartas.forEach((c,i)=>{const [a,b]=pos(c),[w,h]=tam(c),p=P[c.id]||{n:c.id},im=ims[i];
      x.fillStyle=v("--hoja");x.fillRect(a,b,w,h);if(!im){x.strokeStyle=v("--linea");x.lineWidth=1;x.strokeRect(a+.5,b+.5,w-1,h-1);}
      if(im){const iw=w-12,ih=h-42,s=Math.max(iw/im.naturalWidth,ih/im.naturalHeight),sw=iw/s,sh=ih/s;try{x.drawImage(im,(im.naturalWidth-sw)/2,(im.naturalHeight-sh)/2,sw,sh,a+6,b+6,iw,ih);}catch(e){}}
      else if(p.t!=="termino"){x.fillStyle=v("--panel");x.fillRect(a+6,b+6,w-12,h-48);x.fillStyle=v("--tenue");x.font="10px "+v("--mono");const au=(p.autor||"").slice(0,22);x.fillText(au,a+12,b+22);x.fillText((p.fecha||"")+"",a+12,b+36);x.fillText(p.libre?"imagen por cargar":"© derechos reservados",a+12,b+54);}
      x.fillStyle=v("--texto");x.font=(p.t==="termino"?"italic 15px ":"12px ")+(p.t==="termino"?v("--display"):v("--cuerpo"));let n=p.n;while(n.length>4&&x.measureText(n).width>w-16)n=n.slice(0,-2);if(n!==p.n)n=n.slice(0,-1)+"…";x.fillText(n,a+8,b+h-14);});
    let yn=top+Hm+14;x.font="12px "+v("--cuerpo");
    D.rels.filter(l=>l.nota).forEach(l=>{const a=por[l.de],b=por[l.a];if(!a||!b)return;x.fillStyle=v((COL[l.tipo]||COL.constelacion)[0]);x.fillRect(pad,yn-9,14,3);x.fillStyle=v("--texto");
      const t=`${P[a.id].n} → ${P[b.id].n} (${NOM[l.tipo]}): ${l.nota}`;x.fillText(t.length>150?t.slice(0,149)+"…":t,pad+22,yn);yn+=20;});
    if(lineas.length){yn+=10;x.fillStyle=v("--texto");x.font="500 12px "+v("--cuerpo");x.fillText("Créditos de las imágenes"+(recorte?" con derechos (los demás, en atlasiconoclash.org/#creditos)":""),pad,yn);yn+=18;x.font=fCred;x.fillStyle=v("--tenue");lineas.forEach(t=>{x.fillText(t,pad,yn);yn+=16;});}
    x.fillStyle=v("--tenue");x.font="10.5px "+v("--mono");
    x.fillText("Elver Chaparro · atlasiconoclash.org · CC BY-NC-SA 4.0.",pad,H-38);x.fillText("La licencia no cubre las imágenes de terceros. Las obras con derechos se reproducen como cita académica.",pad,H-22);
    const bajar=b=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=(nombre||"lamina")+".png";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);};
    try{cv.toBlob(b=>{if(b)bajar(b);});}catch(e){console.error("No se pudo exportar la lámina",e);}
  });
}
(function(){const b=document.getElementById("b-lamina");if(!b)return;
  b.addEventListener("click",()=>{if(typeof nodeSel==="undefined"||!nodeSel)return;const ns=nodeSel.data().filter(d=>d.x!=null);
    const cartas=ns.map(d=>({k:d.id,id:d.id,x:Math.round(d.x*2),y:Math.round(d.y*2)}));
    const rels=linkSel.data().map(l=>({de:typeof l.source==="object"?l.source.id:l.source,a:typeof l.target==="object"?l.target.id:l.target,tipo:l.lit?"tension":"constelacion",nota:""}));
    const nom=(mapa.nombre||"montaje").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
    dibujarLamina({titulo:mapa.nombre,sub:"montaje",cartas,rels},"lamina-"+nom);});})();
