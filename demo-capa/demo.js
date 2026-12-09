/* Capa de la versión de prueba (sólo en la exportación estática; no va al sitio real).

   El sitio termina cada recorrido abriendo WhatsApp o el correo con el mensaje ya escrito,
   dirigido a un número y una casilla que todavía son de relleno. Acá se frena ese último
   paso y se muestra el mensaje tal como le llegaría a Silvia, con la opción de mandárselo
   a un contacto propio para probar el envío de verdad. */
(function () {
  "use strict";

  /* franja de aviso, arriba de todo */
  function franja() {
    var f = document.createElement("p");
    f.className = "demo-franja";
    f.setAttribute("role", "note");
    f.innerHTML = "<b>Versión de prueba</b><span>Fotos, precios y testimonios son de ejemplo. Las consultas no se envían al estudio.</span>";
    document.body.insertBefore(f, document.body.firstChild);
  }

  /* de un enlace wa.me o mailto: saca el texto y arma el mismo enlace sin destinatario */
  function leer(url) {
    var m;
    if ((m = /^https:\/\/(?:wa\.me|api\.whatsapp\.com\/send)\/?(\d*)\??(.*)$/.exec(url))) {
      var texto = new URLSearchParams(m[2]).get("text") || "";
      return { via: "WhatsApp", texto: texto, libre: "https://wa.me/?text=" + encodeURIComponent(texto) };
    }
    if (/^mailto:/i.test(url)) {
      var q = new URLSearchParams(url.split("?")[1] || ""), asunto = q.get("subject") || "", cuerpo = q.get("body") || "";
      return { via: "el correo", texto: (asunto ? "Asunto: " + asunto + "\n\n" : "") + cuerpo,
               libre: "mailto:?subject=" + encodeURIComponent(asunto) + "&body=" + encodeURIComponent(cuerpo) };
    }
    return null;
  }

  var dlg;
  function mostrar(d) {
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.className = "demo-dlg";
      dlg.setAttribute("aria-labelledby", "demoDlgTit");
      dlg.innerHTML =
        '<div class="demo-dlg-caja">' +
          '<p class="demo-dlg-rotulo">Versión de prueba</p>' +
          '<h2 id="demoDlgTit"></h2>' +
          '<p class="demo-dlg-nota">En el sitio publicado, este mensaje le llega a Silvia ya escrito. En la prueba no se le envía a nadie.</p>' +
          '<div class="demo-dlg-msj" tabindex="0"></div>' +
          '<div class="demo-dlg-btns">' +
            '<a class="demo-dlg-principal" target="_blank" rel="noopener"></a>' +
            '<button type="button" data-demo="copiar">Copiar el mensaje</button>' +
            '<button type="button" data-demo="cerrar">Cerrar</button>' +
          "</div>" +
        "</div>";
      document.body.appendChild(dlg);
      dlg.addEventListener("click", function (e) {
        var b = e.target.closest("[data-demo]");
        if (e.target === dlg || (b && b.dataset.demo === "cerrar")) dlg.close();
        if (b && b.dataset.demo === "copiar") {
          var listo = function () { b.textContent = "Copiado"; setTimeout(function () { b.textContent = "Copiar el mensaje"; }, 1800); };
          if (navigator.clipboard) navigator.clipboard.writeText(dlg.querySelector(".demo-dlg-msj").textContent).then(listo, function () {});
        }
      });
    }
    dlg.querySelector("h2").textContent = "Acá se abre " + d.via;
    dlg.querySelector(".demo-dlg-msj").textContent = d.texto || "(sin mensaje: se abre la conversación vacía)";
    var a = dlg.querySelector(".demo-dlg-principal");
    a.href = d.libre; a.dataset.demoLibre = "1";
    a.textContent = d.via === "WhatsApp" ? "Probar el envío: mandarlo a un contacto mío" : "Probar el envío: abrirlo en mi correo";
    if (!dlg.open) dlg.showModal();
  }

  /* enlaces: se atajan antes de que el navegador los abra; lo demás del sitio sigue su curso */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.dataset.demoLibre) return;
    var d = leer(a.getAttribute("href"));
    if (!d) return;
    e.preventDefault();
    mostrar(d);
  }, true);

  /* y el único lugar donde el sitio abre WhatsApp con window.open */
  var abrir = window.open;
  window.open = function (url) {
    var d = typeof url === "string" && leer(url);
    if (d) { mostrar(d); return null; }
    return abrir.apply(window, arguments);
  };

  if (document.body) franja(); else document.addEventListener("DOMContentLoaded", franja);
})();
