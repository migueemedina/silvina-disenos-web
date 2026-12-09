/* Guías · selector «¿Qué cortina me conviene?» (escrito a mano).
   Tres respuestas → una recomendación, el enlace a esa familia del catálogo y la
   consulta de la portada con todo anotado. */
(function () {
  "use strict";
  var caja = document.getElementById("selector");
  if (!caja) return;

  /* qué recomendar según la luz buscada y el tipo de abertura */
  var REGLAS = {
    oscurecer: {
      ventana:  ["Roller blackout", "roller", "Oscurece por completo y ocupa muy poco lugar. En dormitorios es la más elegida."],
      ventanal: ["Roller blackout en dos paños o bandas verticales blackout", "bandas", "En una puerta balcón conviene poder pasar sin levantar toda la cortina: dos paños de roller o bandas que se corren hacia un costado."],
      ancha:    ["Bandas verticales blackout o paneles deslizables", "paneles", "Las telas de roller llegan hasta unos 3 metros de ancho. Para más, bandas o paneles cubren toda la abertura con un solo sistema."]
    },
    filtrar: {
      ventana:  ["Roller screen", "roller", "Filtra el sol y el calor y deja ver hacia afuera. El screen 5 % es el más elegido; el 3 % y el 1 % dan más privacidad."],
      ventanal: ["Roller screen en dos paños o bandas verticales screen", "bandas", "Mantenés la vista y cortás el reflejo. Con bandas regulás el ángulo; con dos rollers abrís sólo el lado por donde pasás."],
      ancha:    ["Paneles deslizables o bandas verticales screen", "paneles", "Para aberturas de más de 3 metros, paneles de tela screen sobre un riel de varias vías: se apilan a un costado y despejan todo."]
    },
    suave: {
      ventana:  ["Roller traslúcida o cortinado de gasa o lino", "roller", "Dejan pasar una luz pareja sin que se vea hacia adentro de día. El cortinado con riel suma calidez; la roller es más simple de mantener."],
      ventanal: ["Cortinado de gasa o lino con riel", "rieles", "En un ventanal, la caída de la tela hasta el piso es lo que mejor viste el ambiente. Se puede combinar con una roller blackout detrás."],
      ancha:    ["Cortinado con riel o paneles deslizables", "rieles", "El riel se fabrica a medida hasta 4,50 m por tramo. Si preferís algo más liso, paneles deslizables en tela traslúcida."]
    },
    regular: {
      ventana:  ["Cortina dúo (día y noche)", "duo", "Con un solo movimiento pasás de luz filtrada a privacidad. Se fabrica hasta 2,40 m de ancho por paño."],
      ventanal: ["Bandas verticales", "bandas", "La dúo llega hasta 2,40 m de ancho. En un ventanal, las bandas dan el mismo control: girás para regular y corrés para pasar."],
      ancha:    ["Bandas verticales", "bandas", "Regulan la luz girando y cubren aberturas muy anchas con un solo riel."]
    }
  };
  var EXTRA = {
    dormitorio: { filtrar: " Para dormir a oscuras se suele sumar una blackout detrás (roller doble).", suave: " Para dormir a oscuras, sumá una blackout detrás.", regular: " Si necesitás oscuridad total para dormir, la dúo blackout o una roller blackout rinden más." },
    servicio:   { suave: " En cocina y baño conviene una tela lavable: la roller es más práctica que el cortinado.", oscurecer: " En cocina y baño conviene una tela vinílica, que se limpia con un paño." },
    trabajo:    { oscurecer: " Si es para evitar reflejos en la pantalla, probá primero un screen: no te deja a oscuras." }
  };

  var res = document.getElementById("selectorRes"), falta = document.getElementById("selectorFalta");
  function elegido(n) { return caja.querySelector('input[name="sel-' + n + '"]:checked'); }

  function actualizar() {
    var a = elegido("ambiente"), l = elegido("luz"), ab = elegido("abertura");
    if (!a || !l || !ab) { res.hidden = true; falta.hidden = false; return; }
    var r = REGLAS[l.value][ab.value];
    var extra = (EXTRA[a.value] && EXTRA[a.value][l.value]) || "";
    document.getElementById("selectorTit").textContent = r[0];
    document.getElementById("selectorPor").textContent = r[2] + extra;
    document.getElementById("selectorVer").href = caja.dataset[r[1]];
    var nota = "Hice el selector de cortinas: " + a.dataset.texto.toLowerCase() + "; " + l.dataset.texto.toLowerCase() + "; " +
               ab.dataset.texto.toLowerCase() + ". Me recomendó: " + r[0] + ".";
    document.getElementById("selectorConsulta").href = caja.dataset.consulta + "?rubro=cortinas&nota=" + encodeURIComponent(nota) + "#consulta";
    res.hidden = false; falta.hidden = true;
    if (window.ssEvento) window.ssEvento("selector_resultado", { recomendacion: r[0] });
  }
  caja.addEventListener("change", actualizar);
})();
