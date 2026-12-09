/* GENERADO por herramientas/sincronizar_landing.py desde sitio/index.html — no editar acá */
try {
/* ronda 11 · medición. ssEvento(nombre, datos) deja el evento en dataLayer y, si hay
   etiquetas cargadas (Google Analytics, píxel de Meta), se los pasa. Sin etiquetas no
   sale nada del navegador. Eventos: clic_whatsapp (con la sección de origen),
   consulta_paso, consulta_enviada, clic_guia, clic_producto. */
(function(){
  window.dataLayer = window.dataLayer || [];
  window.ssEvento = function(nombre, datos){
    datos = datos || {};
    try {
      window.dataLayer.push(Object.assign({ event: nombre }, datos));
      if (typeof window.gtag === "function") window.gtag("event", nombre, datos);
      if (typeof window.fbq === "function" && nombre === "consulta_enviada") window.fbq("track", "Lead", datos);
    } catch (e) {}
  };
  function seccion(el){
    var z = el.closest("section[id], .franja, header, footer, nav, .barra-movil, .pficha, .catalogo");
    return z ? (z.id || z.className.split(" ")[0]) : "flotante";
  }
  document.addEventListener("click", function(e){
    var a = e.target.closest && e.target.closest("a");
    if (!a) return;
    var href = a.getAttribute("href") || "";
    if (href.indexOf("wa.me") > -1 && ["presuWsp", "cotResumenWsp", "cotEnviarNav"].indexOf(a.id) < 0) ssEvento("clic_whatsapp", { origen: a.id || seccion(a) });
    else if (a.classList.contains("guia-card")) ssEvento("clic_guia", { guia: href });
    else if (a.closest(".prod, .pcard")) ssEvento("clic_producto", { destino: href });
  }, true);
})();
} catch (e) { if (window.console) console.error(e); }
try {
(function(){
  "use strict";

  /* ═══ REEMPLAZAR: datos de contacto reales ═══════════════════════ */
  var WSP = "5491100000000";                       // WhatsApp, formato internacional sin +
  var MAIL = "hola@silviasimonelli.com.ar";

  var $  = function(s,c){ return (c||document).querySelector(s); };
  var $$ = function(s,c){ return Array.prototype.slice.call((c||document).querySelectorAll(s)); };
  var pesos = new Intl.NumberFormat("es-AR",{style:"currency",currency:"ARS",maximumFractionDigits:0});
  var mil   = function(n){ return pesos.format(Math.round(n/1000)*1000); };
  var dec   = function(n,d){ return (+n).toLocaleString("es-AR",{minimumFractionDigits:d||0,maximumFractionDigits:d||0}); };
  var radio = function(name){ var e = $('input[name="'+name+'"]:checked'); return e ? e.value : null; };
  var wsp   = function(texto){ return "https://wa.me/"+WSP+"?text="+encodeURIComponent(texto); };

  /* ═══ 1 · MUESTRARIO ════════════════════════════════════════════ */
  var PROYECTOS = {
    "bano-quincho":       { ambiente:"Baño · casa en Belgrano R",    superficie:"3,2 m²",         plazo:"15 días", clave:"Sin mover cañerías",
                            detalles:["Mueble de madera maciza","Azulejo artesanal","Mampara de vidrio"] },
    "living-rack":        { ambiente:"Living · departamento en Palermo",     superficie:"4,20 m lineales", plazo:"35 días", clave:"Rack a medida en roble",
                            detalles:["Panel de listones","Frentes sin tiradores","Estante con luz LED"] },
    "dormitorio-rollers": { ambiente:"Dormitorio · departamento en Recoleta", superficie:"2,60 m de vano", plazo:"25 días", clave:"Roller doble y cortinado",
                            detalles:["Bandó de madera","Roller screen y blackout","Respaldo tapizado"] }
  };
  var ba = $("#ba"), baFicha = $("#baFicha");
  if (ba) {
    $$(".ba-tab").forEach(function(tab){
      tab.addEventListener("click", function(){
        var clave = tab.dataset.escena;
        $$(".ba-tab").forEach(function(t){ t.setAttribute("aria-selected", String(t === tab)); });
        $$(".ba-escena", ba).forEach(function(e){ e.hidden = e.dataset.escena !== clave; });
        var p = PROYECTOS[clave];
        if (p && baFicha) {
          Object.keys(p).forEach(function(k){
            var celda = $('[data-campo="'+k+'"]', baFicha);
            if (!celda) return;
            if (Array.isArray(p[k])) {
              celda.textContent = "";
              p[k].forEach(function(d){ var e = document.createElement("span"); e.textContent = d; celda.appendChild(e); });
            } else celda.textContent = p[k];
          });
        }
      });
    });
  }

  /* ═══ 2 · CONSULTA ORIENTATIVA ════════════════════════════════════
     Reemplaza al cotizador (ronda 7): sin precios. El cliente marca lo que
     sabe y se arma el mensaje para Silvia (WhatsApp o correo). */

  if ($(".cot-panel")) {
    var RUBROS = { cortinas:"Cortinas y sistemas", amoblamiento:"Amoblamiento a medida", reforma:"Reforma de un ambiente", asesoria:"Asesoramiento" };
    var CORTO  = { cortinas:"Cortinas", amoblamiento:"Amoblamiento", reforma:"Reforma", asesoria:"Asesoría" };
    var marcados = function(n){ return $$('input[name="'+n+'"]:checked').map(function(i){ return i.value; }); };
    var texto    = function(id){ var e = $("#"+id); return e ? e.value.trim() : ""; };
    var enLista  = function(a){ return a.length > 1 ? a.slice(0, -1).join(", ") + " y " + a[a.length-1] : (a[0] || ""); };
    var pedidos  = function(){ return $$(".cot-tab").filter(function(t){ return t.getAttribute("aria-pressed") === "true"; }).map(function(t){ return t.dataset.rubro; }); };

    function armarConsulta(){
      var r = pedidos(), filas = [];
      var fila = function(et, val){ if (val) filas.push([et, val]); };
      var tiene = function(k){ return r.indexOf(k) > -1; };
      fila("Necesito", r.map(function(k){ return RUBROS[k]; }).join(" · "));
      fila("Ambientes", enLista(marcados("qAmb")));
      if (tiene("cortinas")) {
        fila("Ventanas", radio("qVentanas"));
        fila("Medidas", texto("qMedidas"));
        fila("Sistema", enLista(marcados("qSistema")));
        fila("Luz", radio("qLuz"));
        fila("Accionamiento", radio("qAcc"));
      }
      if (tiene("amoblamiento")) {
        fila("Mueble", enLista(marcados("qMueble")));
        fila("Medidas del mueble", texto("qMedMueble"));
        fila("Terminación", radio("qTerm"));
      }
      if (tiene("reforma")) {
        fila("Quiero cambiar", enLista(marcados("qCambio")));
        fila("Superficie", texto("qSup"));
        var inst = radio("qInst");
        fila("Mover instalaciones", inst);
      }
      if (tiene("asesoria")) {
        fila("Asesoría", radio("qModo"));
        fila("Me serviría", enLista(marcados("qAses")));
      }
      fila("Lugar", [radio("qLugar"), texto("qZona")].filter(Boolean).join(" · "));
      fila("Para cuándo", radio("qCuando"));
      if ($("#qFotos").checked) fila("Fotos", "tengo fotos o un plano para mandarte");
      return { rubros:r, filas:filas, nombre:texto("qNombre"), comentario:texto("qComent") };
    }

    function mensajeConsulta(c){
      /* sin renglones en blanco de más cuando todavía no se marcó nada */
      return ["Hola Silvia" + (c.nombre ? ", soy " + c.nombre : "") + ". Te escribo desde tu sitio web.",
        c.filas.map(function(f){ return "▸ " + f[0] + ": " + f[1]; }).join("\n"),
        c.comentario, "¡Gracias!"].filter(Boolean).join("\n\n");
    }

    /* pasos: qué necesitás → un paso por rubro elegido → vos y el lugar */
    var paso = 0;
    var NOMBRE_PASO = { necesitas:"Qué necesitás", cortinas:"Cortinas", amoblamiento:"Amoblamiento", reforma:"Reforma", asesoria:"Asesoría", datos:"Vos y el lugar" };
    function listaPasos(){ return ["necesitas"].concat(pedidos()).concat(["datos"]); }
    function pintarPasos(enfocar){
      var lista = listaPasos();
      if (paso > lista.length - 1) paso = lista.length - 1;
      var actual = lista[paso], ultimo = paso === lista.length - 1;
      $$(".cot-paso").forEach(function(el){ el.hidden = el.dataset.paso !== actual; });
      var ol = $("#cotPasos");
      if (ol) {
        ol.innerHTML = "";
        lista.forEach(function(k, i){
          var li = document.createElement("li"), b = document.createElement("button");
          b.type = "button"; b.textContent = NOMBRE_PASO[k]; b.dataset.n = i + 1;
          if (i === paso) b.setAttribute("aria-current", "step");
          if (i < paso) b.classList.add("hecho");
          b.addEventListener("click", function(){ paso = i; pintarPasos(true); });
          li.appendChild(b); ol.appendChild(li);
        });
      }
      var ant = $("#cotAnt"), sig = $("#cotSig"), env = $("#cotEnviarNav"), de = $("#cotPasoDe");
      if (ant) ant.disabled = paso === 0;
      if (sig) sig.hidden = ultimo;
      if (env) env.hidden = !ultimo;
      if (de) de.textContent = "Paso " + (paso + 1) + " de " + lista.length;
      if (enfocar) {
        if (window.ssEvento) ssEvento("consulta_paso", { paso: actual, numero: paso + 1 });
        var el = $('.cot-paso[data-paso="' + actual + '"]');
        if (el) { el.setAttribute("tabindex", "-1"); el.focus({ preventScroll:true }); }
        var panel = $(".cot-panel"), r = panel.getBoundingClientRect();
        if (r.top < 70 || r.top > innerHeight * .6) panel.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block:"start" });
      }
    }

    var CLAVE = "ss-consulta";
    function guardarConsulta(){
      try {
        var d = { r: $$(".cot-tab[aria-pressed=true]").map(function(t){ return t.dataset.rubro; }),
                  m: $$(".cot-panel input:checked").map(function(i){ return (i.name || i.id) + "=" + i.value; }),
                  t: {} };
        $$(".cot-panel input[type=text], .cot-panel textarea").forEach(function(i){ if (i.value) d.t[i.id] = i.value; });
        sessionStorage.setItem(CLAVE, JSON.stringify(d));
      } catch (err) {}
    }
    function restaurarConsulta(){
      try {
        var d = JSON.parse(sessionStorage.getItem(CLAVE) || "null"); if (!d) return;
        $$(".cot-tab").forEach(function(t){ t.setAttribute("aria-pressed", String(d.r.indexOf(t.dataset.rubro) > -1)); });
        $$(".cot-panel input[type=radio], .cot-panel input[type=checkbox]").forEach(function(i){ i.checked = d.m.indexOf((i.name || i.id) + "=" + i.value) > -1; });
        Object.keys(d.t).forEach(function(id){ var e = $("#" + id); if (e) e.value = d.t[id]; });
      } catch (err) {}
    }

    function actualizarConsulta(){
      var c = armarConsulta();
      $("#cotVacio").hidden = c.rubros.length > 0;
      if ($("#cotVacio").classList.contains("cot-falta")) { $("#cotVacio").classList.remove("cot-falta"); $("#cotVacio").innerHTML = avisoTexto; }
      guardarConsulta();
      pintarPasos(false);
      $("#presuRango").textContent = c.rubros.length ? enLista(c.rubros.map(function(k){ return CORTO[k]; })) : "Elegí qué necesitás";
      var lista = $("#presuDesglose");
      lista.innerHTML = "";
      c.filas.slice(1).forEach(function(f){
        var li = document.createElement("li");
        var a = document.createElement("span"); a.textContent = f[0];
        var b = document.createElement("span"); b.textContent = f[1];
        li.appendChild(a); li.appendChild(b); lista.appendChild(li);
      });
      var cuerpo = mensajeConsulta(c);
      $("#presuWsp").href = wsp(cuerpo);
      var enNav = $("#cotEnviarNav"); if (enNav) enNav.href = wsp(cuerpo);
      $("#presuMail").href = "mailto:" + MAIL + "?subject=" + encodeURIComponent("Consulta desde la web" + (c.nombre ? " · " + c.nombre : "")) +
                             "&body=" + encodeURIComponent(cuerpo);
    }

    /* sin nada elegido ni comentario, el envío espera: el aviso lo pide */
    function vacia(){ var c = armarConsulta(); return !c.rubros.length && !c.comentario; }
    var avisoTexto = $("#cotVacio").innerHTML;
    ["#presuWsp", "#presuMail", "#cotResumenWsp", "#cotEnviarNav"].forEach(function(sel){
      var a = $(sel); if (!a) return;
      a.addEventListener("click", function(e){
        if (!vacia()) {
          var ok = $("#cotEnviado");
          if (ok) {
            if (window.ssEvento) ssEvento("consulta_enviada", { via: sel === "#presuMail" ? "correo" : "whatsapp", rubros: pedidos().join("+") });
            $("#cotEnviadoTxt").textContent = sel === "#presuMail" ? "Abrimos tu correo con la consulta." : "Abrimos WhatsApp con tu consulta.";
            ok.hidden = false;
          }
          return;
        }
        e.preventDefault();
        paso = 0; pintarPasos(false);
        var aviso = $("#cotVacio");
        aviso.innerHTML = "<b>Falta un paso:</b> elegí qué necesitás (Cortinas, Amoblamiento, Reforma o Asesoría) o contanos tu proyecto en «Contanos más».";
        aviso.hidden = false; aviso.classList.add("cot-falta");
        var quieto = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
        aviso.scrollIntoView({ behavior: quieto ? "auto" : "smooth", block:"center" });
        var t = $(".cot-tab"); if (t) t.focus({ preventScroll:true });
      });
    });

    $$(".cot-tab").forEach(function(tab){
      tab.addEventListener("click", function(){
        tab.setAttribute("aria-pressed", String(tab.getAttribute("aria-pressed") !== "true"));
        actualizarConsulta();
      });
    });
    $$(".cot-panel input, .cot-panel textarea").forEach(function(i){
      i.addEventListener(i.type === "radio" || i.type === "checkbox" ? "change" : "input", actualizarConsulta);
    });
    /* una ficha de opción única marcada se puede desmarcar con otro toque */
    $$('.cot-panel input[type=radio]').forEach(function(i){
      i.addEventListener("pointerdown", function(){ i.dataset.estaba = i.checked ? "1" : ""; });
      i.addEventListener("click", function(){ if (i.dataset.estaba) { i.checked = false; i.dataset.estaba = ""; actualizarConsulta(); } });
    });
    restaurarConsulta();
    actualizarConsulta();
    var antBtn = $("#cotAnt"), sigBtn = $("#cotSig");
    if (antBtn) antBtn.addEventListener("click", function(){ if (paso > 0) { paso--; pintarPasos(true); } });
    if (sigBtn) sigBtn.addEventListener("click", function(){ paso++; pintarPasos(true); });
    var copiar = $("#cotCopiar");
    if (copiar) copiar.addEventListener("click", function(){
      var texto = mensajeConsulta(armarConsulta());
      var listo = function(){ copiar.textContent = "Copiado ✓"; setTimeout(function(){ copiar.textContent = "Copiá el mensaje"; }, 2000); };
      if (navigator.clipboard) navigator.clipboard.writeText(texto).then(listo, function(){});
    });

    /* desde Productos (o con ?producto= en la dirección): marca Cortinas y
       deja anotado el producto en «Contanos más» */
    function prefijar(producto, rubro, nota){
      var tab = $('.cot-tab[data-rubro="' + (rubro || "cortinas") + '"]');
      if (tab) tab.setAttribute("aria-pressed", "true");
      var c = $("#qComent"), texto = nota || (producto ? "Me interesa: " + producto + "." : "");
      if (c && texto && c.value.indexOf(texto) < 0) c.value = (texto + " " + c.value).trim();
      actualizarConsulta();
    }
    $$("[data-producto]").forEach(function(a){
      a.addEventListener("click", function(){ prefijar(a.dataset.producto, a.dataset.rubro); });
    });
    try {
      var q = new URLSearchParams(location.search), pedido = q.get("producto"), rubroQ = q.get("rubro"), notaQ = q.get("nota");
      if (pedido || rubroQ || notaQ) prefijar(pedido, rubroQ, notaQ);
    } catch (err) {}
  }

  /* ═══ 4 · ENLACES ═══════════════════════════════════════════════ */
  var formWsp = $("#formWsp");
  if (formWsp) formWsp.addEventListener("click", function(e){
    e.preventDefault();
    window.open(wsp("Hola Silvia, te escribo desde tu sitio web."), "_blank", "noopener");
  });

  /* ═══ 5 · VIDEOS ═════════════════════════════════════════════════
     Sin atributo autoplay: los arranca el script, y sólo si el visitante
     no pidió menos movimiento. Mientras tanto se ve el poster. El video
     de fondo no corre en pantallas chicas. */
  var menosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");
  var pantallaChica  = window.matchMedia("(max-width: 720px)");
  function acomodarVideos(){
    $$("video[data-loop]").forEach(function(v){
      var soloAncho = v.dataset.loop === "ancho";
      if (menosMovimiento.matches || (soloAncho && pantallaChica.matches)) { v.pause(); return; }
      var pr = v.play();
      if (pr && pr.catch) pr.catch(function(){});
    });
  }
  acomodarVideos();
  [menosMovimiento, pantallaChica].forEach(function(mq){
    if (mq.addEventListener) mq.addEventListener("change", acomodarVideos);
  });

  var saludo = "Hola Silvia, vi tu sitio web y quisiera hacerte una consulta.";
  [["#wspFlota", saludo], ["#viaWsp", saludo]].forEach(function(x){ var a = $(x[0]); if (a) a.href = wsp(x[1]); });
  var anio = $("#anio"); if (anio) anio.textContent = new Date().getFullYear();
})();
} catch (e) { if (window.console) console.error(e); }
try {
/* Servicios · al entrar en pantalla, las tarjetas suben apenas, una tras
   otra. Parten visibles (sólo desplazadas); con menos movimiento, quietas. */
(function(){
  var grid = document.querySelector(".serv-grid");
  if (!grid || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  grid.classList.add("serv-grid--anima");
  var io = new IntersectionObserver(function(entradas){
    var k = 0;
    entradas.forEach(function(e){
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      var el = e.target; setTimeout(function(){ el.classList.add("serv--visto"); }, 120 * k++);
    });
  }, { threshold: .2 });
  Array.prototype.forEach.call(grid.querySelectorAll(".serv"), function(c){ io.observe(c); });
})();

/* WhatsApp · globitos con cada servicio, uno por vez, apuntando al botón.
   Tocar uno abre WhatsApp con la consulta de ese servicio. Dos vueltas y
   se calla; se pausa con el carrito abierto, en modo comentario o con la
   pestaña oculta, y no se va mientras el mouse está encima. */
(function(){
  var btn = document.getElementById("wspFlota"), globo = document.getElementById("wspGlobo");
  if (!btn || !globo) return;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var MENSAJES = [
    ["¡Amoblamiento a medida!", "Racks, placares y vestidores", "amoblamiento a medida"],
    ["¡Reformas sin grandes obras!", "Baños, cocinas y quinchos", "una reforma"],
    ["¡Cortinas y rollers!", "Medición y colocación incluidas", "cortinas y rollers"],
    ["¡Asesoramiento personalizado!", "Presencial o virtual", "un asesoramiento"]
  ];
  /* ronda 8 (auditoría): una sola vuelta, sólo en escritorio y con botón de cierre;
     con «menos movimiento» o ya cerrado en esta visita, no aparece */
  try { if (sessionStorage.getItem("ss-globo-cerrado")) return; } catch (err) {}
  if (reduce || matchMedia("(max-width:760px)").matches) return;
  var x = document.createElement("button");
  x.type = "button"; x.className = "wsp-globo-x"; x.hidden = true; x.setAttribute("aria-label", "Cerrar el aviso de WhatsApp"); x.textContent = "×";
  document.body.appendChild(x);
  var cerrado = false;
  x.addEventListener("click", function(){
    cerrado = true; globo.hidden = true; x.hidden = true;
    try { sessionStorage.setItem("ss-globo-cerrado", "1"); } catch (err) {}
  });
  var i = 0, mostrados = 0, MAX = MENSAJES.length, encima = false;
  function ocupado(){
    var cajon = document.getElementById("cajon");
    var cons = document.getElementById("consulta"), rc = cons ? cons.getBoundingClientRect() : null;
    if (rc && rc.top < innerHeight * .7 && rc.bottom > innerHeight * .3) return true;   /* no tapa el formulario ni el resumen */
    return document.hidden || document.body.classList.contains("revisando") || document.body.classList.contains("menu-abierto") || document.body.classList.contains("cot-resumen-activo") || (cajon && !cajon.hidden);
  }
  function mostrar(){
    if (cerrado || mostrados >= MAX) { x.hidden = true; return; }
    if (ocupado()) { setTimeout(mostrar, 4000); return; }
    var m = MENSAJES[i++ % MENSAJES.length]; mostrados++;
    globo.textContent = "";
    var b = document.createElement("b"); b.textContent = m[0];
    var sm = document.createElement("small"); sm.textContent = m[1];
    globo.appendChild(b); globo.appendChild(sm);
    globo.href = (btn.href || "").split("?")[0] + "?text=" + encodeURIComponent("Hola Silvia, vi tu sitio web y quisiera consultarte por " + m[2] + ".");
    globo.setAttribute("aria-label", m[0] + " Escribir por WhatsApp");
    globo.classList.remove("sale"); globo.hidden = false;
    x.style.left = (globo.offsetLeft - 10) + "px"; x.style.top = (globo.offsetTop - 10) + "px"; x.hidden = false;
    setTimeout(ocultar, 3800);
  }
  function ocultar(){
    if (encima) { setTimeout(ocultar, 1200); return; }
    globo.classList.add("sale"); x.hidden = true;
    setTimeout(function(){ globo.hidden = true; setTimeout(mostrar, 1700); }, reduce ? 0 : 350);
  }
  // sólo el mouse (o el foco por teclado) retiene el globito: un toque no lo deja clavado
  globo.addEventListener("pointerenter", function(e){ if (e.pointerType === "mouse") encima = true; });
  globo.addEventListener("pointerleave", function(){ encima = false; });
  globo.addEventListener("focus", function(){ if (globo.matches(":focus-visible")) encima = true; });
  globo.addEventListener("blur", function(){ encima = false; });
  globo.addEventListener("click", function(){ encima = false; setTimeout(function(){ globo.blur(); }, 0); });
  setTimeout(mostrar, 4500);
})();
} catch (e) { if (window.console) console.error(e); }
try {
/* Celular · menú (panel con secciones y CTA) y barra inferior.
   El menú: aria-expanded, Esc lo cierra, tocar un enlace lo cierra y el
   foco queda atrapado entre el botón y el panel mientras está abierto. */
(function(){
  var btn = document.getElementById("menuBtn"), panel = document.getElementById("menuPanel");
  var flota = document.getElementById("wspFlota");
  var root = document.documentElement, body = document.body;

  // mismo destino que el botón flotante de WhatsApp
  if (flota) {
    Array.prototype.forEach.call(document.querySelectorAll("[data-wsp-espejo]"), function(a){ a.href = flota.href; });
  }

  if (btn && panel) {
    var header = btn.closest("header");
    var mqMenu = matchMedia("(max-width:980px)");
    var abierto = false;

    var focoables = function(){
      return [btn].concat(Array.prototype.slice.call(panel.querySelectorAll("a[href],button:not([disabled])")));
    };
    var abrir = function(){
      if (abierto) return;
      abierto = true;
      if (header) root.style.setProperty("--menu-top", Math.max(0, Math.round(header.getBoundingClientRect().bottom)) + "px");
      panel.hidden = false;
      btn.setAttribute("aria-expanded", "true");
      btn.setAttribute("aria-label", "Cerrar menú");
      root.classList.add("menu-abierto"); body.classList.add("menu-abierto");
      var primero = panel.querySelector("a[href]"); if (primero) primero.focus({ preventScroll:true });
    };
    var cerrar = function(devolverFoco){
      if (!abierto) return;
      abierto = false;
      panel.hidden = true;
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", "Abrir menú");
      root.classList.remove("menu-abierto"); body.classList.remove("menu-abierto");
      if (devolverFoco) btn.focus({ preventScroll:true });
    };

    btn.addEventListener("click", function(){ abierto ? cerrar(true) : abrir(); });
    // tocar una sección o un CTA cierra el menú (el ancla sigue su curso)
    panel.addEventListener("click", function(e){ if (e.target.closest("a")) cerrar(false); });
    document.addEventListener("keydown", function(e){
      if (!abierto) return;
      if (e.key === "Escape") { e.preventDefault(); cerrar(true); return; }
      if (e.key !== "Tab") return;
      var l = focoables(), i = l.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); l[l.length-1].focus(); }
      else if (!e.shiftKey && (i === -1 || i === l.length-1)) { e.preventDefault(); l[0].focus(); }
    });
    // si el foco escapa (p. ej. lector de pantalla), vuelve al panel
    document.addEventListener("focusin", function(e){
      if (abierto && e.target !== btn && !panel.contains(e.target)) btn.focus({ preventScroll:true });
    });
    // abrir el carrito o entrar al modo comentario cierra el menú
    ["abrirCarrito", "revBtn", "revListaBtn"].forEach(function(id){
      var el = document.getElementById(id);
      if (el) el.addEventListener("click", function(){ cerrar(false); }, true);
    });
    var alCambiar = function(){ if (!mqMenu.matches) cerrar(false); };
    if (mqMenu.addEventListener) mqMenu.addEventListener("change", alCambiar); else mqMenu.addListener(alCambiar);
  }

  /* Capa de revisión en el celular: el aviso de "sin conexión" se puede
     cerrar, y la barra de revisión sube mientras hay un globito a la vista. */
  var sinbase = document.querySelector(".rev-sinbase");
  if (sinbase && !sinbase.querySelector(".rev-sinbase-x")) {
    var x = document.createElement("button");
    x.type = "button"; x.className = "rev-sinbase-x"; x.setAttribute("aria-label", "Cerrar aviso");
    x.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    x.addEventListener("click", function(){ body.classList.add("rev-sinbase-cerrado"); });
    sinbase.appendChild(x);
  }

  var globo = document.getElementById("wspGlobo"), revBarra = document.querySelector(".rev-barra");
  if (globo && revBarra && window.MutationObserver) {
    var mqBarra = matchMedia("(max-width:760px)");
    var medir = function(){
      var h = 0;
      if (mqBarra.matches && !globo.hidden && !globo.classList.contains("sale") && getComputedStyle(globo).display !== "none") {
        var izqGlobo = window.innerWidth - 12 - globo.offsetWidth;
        var derRev = revBarra.getBoundingClientRect().right;
        if (derRev + 8 > izqGlobo) h = globo.offsetHeight + 10;
      }
      root.style.setProperty("--globo-h", h + "px");
    };
    new MutationObserver(medir).observe(globo, { attributes:true, attributeFilter:["hidden","class"], childList:true });
    new MutationObserver(medir).observe(body, { attributes:true, attributeFilter:["class"] });
    window.addEventListener("resize", medir);
  }
})();
} catch (e) { if (window.console) console.error(e); }
try {
/* Carruseles del celular · Servicios, Tienda, fotos del estudio y
   Testimonios. El deslizamiento es CSS (scroll-snap); esto sólo arma los
   puntitos y las flechas, sigue cuál tarjeta está a la vista, y suma
   teclado (← → Inicio Fin) y roles para lectores de pantalla. En escritorio
   no hace nada: las grillas quedan como están. */
(function(){
  "use strict";
  var pistas = Array.prototype.slice.call(document.querySelectorAll("[data-carrusel]"));
  if (!pistas.length) return;
  var enTira = matchMedia("(max-width: 760px)");
  var quieto = matchMedia("(prefers-reduced-motion: reduce)");
  var FLECHA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';

  pistas.forEach(function(pista){
    var nombre = pista.getAttribute("data-carrusel") || "Carrusel";
    var items = Array.prototype.slice.call(pista.children);
    var n = items.length, actual = 0, pendiente = false;
    if (n < 2) return;
    var siempre = pista.hasAttribute("data-carrusel-siempre");
    var activo = function(){ return siempre || enTira.matches; };

    var nav = document.createElement("div");
    nav.className = "carru-nav";
    nav.setAttribute("role", "group");
    nav.setAttribute("aria-label", "Navegación: " + nombre);
    var ant = document.createElement("button");
    ant.type = "button"; ant.className = "carru-flecha"; ant.innerHTML = FLECHA;
    ant.setAttribute("aria-label", "Anterior");
    var sig = ant.cloneNode(true);
    sig.setAttribute("aria-label", "Siguiente");
    sig.querySelector("svg").style.transform = "scaleX(-1)";
    var puntos = document.createElement("div");
    puntos.className = "carru-puntos";
    var botones = items.map(function(_, i){
      var b = document.createElement("button");
      b.type = "button"; b.className = "carru-punto";
      b.setAttribute("aria-label", "Ver " + (i + 1) + " de " + n);
      b.addEventListener("click", function(){ ir(i); });
      puntos.appendChild(b);
      return b;
    });
    nav.appendChild(ant); nav.appendChild(puntos); nav.appendChild(sig);
    pista.insertAdjacentElement("afterend", nav);
    ant.addEventListener("click", function(){ ir(actual - 1); });
    sig.addEventListener("click", function(){ ir(actual + 1); });

    function margen(){ return parseFloat(getComputedStyle(pista).paddingLeft) || 0; }
    function indice(){
      var max = pista.scrollWidth - pista.clientWidth;
      if (max > 0 && pista.scrollLeft >= max - 4) return n - 1;
      var base = pista.getBoundingClientRect().left + margen(), mejor = 0, dist = Infinity;
      items.forEach(function(it, i){
        var d = Math.abs(it.getBoundingClientRect().left - base);
        if (d < dist) { dist = d; mejor = i; }
      });
      return mejor;
    }
    function marcar(i){
      actual = i;
      botones.forEach(function(b, k){
        if (k === i) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
      });
      ant.disabled = i <= 0;
      sig.disabled = i >= n - 1;
    }
    function ir(i){
      i = Math.max(0, Math.min(n - 1, i));
      var destino = pista.scrollLeft + items[i].getBoundingClientRect().left - pista.getBoundingClientRect().left - margen();
      pista.scrollTo({ left: destino, behavior: quieto.matches ? "auto" : "smooth" });
      marcar(i);
    }
    pista.addEventListener("scroll", function(){
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(function(){ pendiente = false; marcar(indice()); });
    }, { passive: true });
    pista.addEventListener("keydown", function(e){
      if (!activo() || e.target !== pista) return;
      var k = e.key, i = k === "ArrowRight" ? actual + 1 : k === "ArrowLeft" ? actual - 1 :
              k === "Home" ? 0 : k === "End" ? n - 1 : null;
      if (i === null) return;
      e.preventDefault(); ir(i);
    });

    function aplicar(){
      var on = activo();
      nav.hidden = !on;
      if (on) {
        pista.setAttribute("role", "region");
        pista.setAttribute("aria-roledescription", "carrusel");
        pista.setAttribute("aria-label", nombre);
        pista.tabIndex = 0;
        items.forEach(function(it, i){
          it.setAttribute("role", "group");
          it.setAttribute("aria-roledescription", "diapositiva");
          it.setAttribute("aria-label", (i + 1) + " de " + n);
        });
        marcar(indice());
      } else {
        ["role", "aria-roledescription", "aria-label", "tabindex"].forEach(function(a){ pista.removeAttribute(a); });
        items.forEach(function(it){
          ["role", "aria-roledescription", "aria-label"].forEach(function(a){ it.removeAttribute(a); });
        });
      }
    }
    aplicar();
    if (enTira.addEventListener) enTira.addEventListener("change", aplicar);
    window.addEventListener("resize", function(){ if (activo()) marcar(indice()); });
  });
})();
} catch (e) { if (window.console) console.error(e); }
try {
(function(){
  var cot = document.querySelector("#consulta .cot");
  var bar = document.getElementById("cotResumen");
  var src = document.getElementById("presuRango");
  var dst = document.getElementById("cotResumenRango");
  var wspSrc = document.getElementById("presuWsp");
  var wspDst = document.getElementById("cotResumenWsp");
  var presu = document.getElementById("presuDetalle");
  if (!cot || !bar || !src || !dst) return;

  /* la barra refleja la cifra y el enlace de WhatsApp del panel */
  function sync(){
    dst.textContent = src.textContent;
    if (wspSrc && wspDst) wspDst.href = wspSrc.href;
  }
  sync();
  if ("MutationObserver" in window) {
    new MutationObserver(sync).observe(src, { childList:true, characterData:true, subtree:true });
    if (wspSrc) new MutationObserver(sync).observe(wspSrc, { attributes:true, attributeFilter:["href"] });
  }
  cot.classList.add("cot--resumen");

  /* acoplada arriba del panel: sin sombra y sin el acceso al detalle (ya se ve) */
  var pend = false;
  function medir(){
    pend = false;
    if (!presu) return;
    var junto = Math.abs(presu.getBoundingClientRect().top - bar.getBoundingClientRect().bottom) < 2;
    bar.classList.toggle("cot-resumen--junto", junto);
    /* mientras flota sobre los controles, los globitos de WhatsApp no salen encima */
    var b = bar.getBoundingClientRect();
    document.body.classList.toggle("cot-resumen-activo", !junto && b.bottom > 0 && b.top < innerHeight);
  }
  function pedir(){ if (!pend) { pend = true; requestAnimationFrame(medir); } }
  window.addEventListener("scroll", pedir, { passive:true });
  window.addEventListener("resize", pedir);
  if ("ResizeObserver" in window) new ResizeObserver(pedir).observe(cot);
  medir();

  /* "ver detalle": desplaza al panel respetando reduced-motion y le pasa el foco */
  var ver = bar.querySelector(".cot-resumen-ver");
  if (ver && presu) ver.addEventListener("click", function(e){
    e.preventDefault();
    var quieto = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    presu.scrollIntoView({ behavior: quieto ? "auto" : "smooth", block:"start" });
    try { presu.focus({ preventScroll:true }); } catch (err) { presu.focus(); }
  });

  /* sliders: tramo recorrido (--p) para el estilo táctil */
  function tramo(r){
    var min = +r.min || 0, max = +r.max || 100;
    r.style.setProperty("--p", ((r.value - min) / (max - min) * 100) + "%");
  }
  Array.prototype.forEach.call(document.querySelectorAll(".medidor input[type=range]"), function(r){
    tramo(r); r.addEventListener("input", function(){ tramo(r); });
  });

})();
} catch (e) { if (window.console) console.error(e); }
try {
(function(){
  /* solapas del muestrario: la elegida queda a la vista dentro de la fila,
     y las flechas del teclado recorren la lista */
  var lista = document.querySelector(".ba-tabs");
  if (!lista) return;
  var tabs = Array.prototype.slice.call(lista.querySelectorAll(".ba-tab"));
  var mostrar = function(tab){
    if (lista.scrollWidth <= lista.clientWidth) return;
    var pad = parseFloat(getComputedStyle(lista).paddingLeft) || 0;
    var ini = tab.offsetLeft, destino = ini - pad;   /* la fila es position:relative en celular */
    if (ini >= lista.scrollLeft + pad && ini + tab.offsetWidth <= lista.scrollLeft + lista.clientWidth - pad) return;
    var suave = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    lista.scrollTo({left: Math.max(0, destino), behavior: suave ? "smooth" : "auto"});
  };
  tabs.forEach(function(tab, i){
    tab.setAttribute("aria-controls", "ba");
    tab.addEventListener("click", function(){ mostrar(tab); });
    tab.addEventListener("keydown", function(e){
      var j = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : null;
      if (j === null) return;
      e.preventDefault();
      j = (j + tabs.length) % tabs.length;
      tabs[j].focus(); tabs[j].click();
    });
  });
})();
} catch (e) { if (window.console) console.error(e); }
