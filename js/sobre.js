/* ==========================================================
   sobre.js - Abre el sobre y avisa cuando termina.
   ========================================================== */
(function (K) {
  'use strict';

  var reducirMovimiento = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function iniciar(opciones) {
    var escena = document.getElementById('escena-sobre');
    var sobre = document.getElementById('sobre');
    var abierto = false;

    function abrir() {
      if (abierto) return;
      abierto = true;

      escena.classList.add('is-opening');
      sobre.classList.add('is-open');
      K.efectos.explotarCorazones(sobre, '50%', '52%', 12);

      setTimeout(function () { escena.classList.add('is-leaving'); }, reducirMovimiento ? 50 : 2500);
      setTimeout(function () {
        escena.hidden = true;
        opciones.alTerminar();
      }, reducirMovimiento ? 100 : 3300);
    }

    // Un solo oyente en toda la escena: tocar el sobre o el texto abre la carta.
    escena.addEventListener('click', abrir);
  }

  K.sobre = { iniciar: iniciar };
})(window.Kawaii = window.Kawaii || {});
