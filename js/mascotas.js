/* ==========================================================
   mascotas.js - Al tocar la imagen salen corazoncitos.
   ========================================================== */
(function (K) {
  'use strict';

  function iniciar(escena) {
    escena.addEventListener('click', function (evento) {
      var caja = escena.getBoundingClientRect();
      var x = evento.clientX - caja.left;
      var y = evento.clientY - caja.top;
      K.efectos.explotarCorazones(escena, x + 'px', y + 'px', 9);
    });
  }

  K.mascotas = { iniciar: iniciar };
})(window.Kawaii = window.Kawaii || {});
