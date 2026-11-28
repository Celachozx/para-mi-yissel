/* ==========================================================
   mensaje.js - Separa el título en palabras y letras para
   animarlas una por una (la animación está en 04-mensaje.css).
   ========================================================== */
(function (K) {
  'use strict';

  function iniciar(titulo) {
    var texto = titulo.textContent.trim();
    var palabras = texto.split(' ');
    var indice = 0;

    titulo.setAttribute('aria-label', texto);
    titulo.textContent = '';

    palabras.forEach(function (palabra, n) {
      var contenedor = document.createElement('span');
      contenedor.className = 'palabra';
      contenedor.setAttribute('aria-hidden', 'true');

      palabra.split('').forEach(function (caracter) {
        var letra = document.createElement('span');
        letra.className = 'letra';
        letra.textContent = caracter;
        letra.style.setProperty('--i', indice++);
        contenedor.appendChild(letra);
      });

      titulo.appendChild(contenedor);
      if (n < palabras.length - 1) titulo.appendChild(document.createTextNode(' '));
    });
  }

  K.mensaje = { iniciar: iniciar };
})(window.Kawaii = window.Kawaii || {});
