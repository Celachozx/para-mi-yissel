/* ==========================================================
   efectos.js - Corazoncitos que salen al tocar algo.
   ========================================================== */
(function (K) {
  'use strict';

  var COLORES = ['#FF5C8A', '#FF8FB1', '#FFB3CB', '#C9B2FF', '#FFD9C7'];

  function entre(min, max) { return Math.random() * (max - min) + min; }

  /**
   * Lanza corazoncitos desde un punto de un contenedor.
   * x e y son valores CSS (por ejemplo "50%" o "120px").
   */
  function explotarCorazones(contenedor, x, y, cantidad) {
    for (var i = 0; i < cantidad; i++) {
      var c = document.createElement('span');
      c.className = 'mini-corazon';
      c.style.left = x;
      c.style.top = y;
      c.style.setProperty('--s', Math.round(entre(12, 26)) + 'px');
      c.style.setProperty('--c', COLORES[Math.floor(Math.random() * COLORES.length)]);
      c.style.setProperty('--dx', Math.round(entre(-100, 100)) + 'px');
      c.style.setProperty('--dy', Math.round(entre(-150, -30)) + 'px');
      c.style.setProperty('--rot', Math.round(entre(-40, 40)) + 'deg');
      c.addEventListener('animationend', function () { this.remove(); });
      contenedor.appendChild(c);
    }
  }

  K.efectos = { explotarCorazones: explotarCorazones };
})(window.Kawaii = window.Kawaii || {});
