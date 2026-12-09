/* Catálogo y ficha (escrito a mano). Ronda 8, auditoría de UI/UX. */
(function () {
  "use strict";

  /* filtros del celular: la familia activa queda a la vista (P2-7) */
  var activa = document.querySelector(".catalogo-filtros [aria-current]");
  if (activa && activa.parentElement.scrollWidth > activa.parentElement.clientWidth) {
    activa.scrollIntoView({ inline: "center", block: "nearest" });
    window.scrollTo(0, 0);
  }

  /* ficha: el WhatsApp de la barra y el botón flotante llevan este producto,
     no un saludo genérico (P2-6). Corre después del script de la landing. */
  var deFicha = document.querySelector(".ficha-ctas .btn--roble");
  if (deFicha) {
    var poner = function () {
      document.querySelectorAll(".barra-movil [data-wsp-espejo], #wspFlota").forEach(function (a) { a.href = deFicha.href; });
    };
    poner();
    window.addEventListener("load", poner);
  }
})();
