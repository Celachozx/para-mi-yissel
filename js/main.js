/* ==========================================================
   main.js - Punto de entrada: une todas las piezas.
   ========================================================== */
(function (K) {
  'use strict';

  var contenido = document.getElementById('contenido');

  // Muestra cada sección cuando llega a la pantalla.
  function revelarAlDesplazar() {
    var elementos = document.querySelectorAll('[data-revelar]');

    if (!('IntersectionObserver' in window)) {
      elementos.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add('is-visible');
        observador.unobserve(entrada.target);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0 });

    elementos.forEach(function (el) { observador.observe(el); });
  }

  function mostrarContenido() {
    document.body.classList.remove('is-locked');
    contenido.hidden = false;
    window.scrollTo(0, 0);

    // Un cuadro después, para que las animaciones arranquen desde cero.
    requestAnimationFrame(function () {
      contenido.classList.add('is-visible');
      revelarAlDesplazar();
    });
  }

  K.fondo.iniciar(document.getElementById('fondo'));
  K.mensaje.iniciar(document.getElementById('titulo'));
  K.mascotas.iniciar(document.getElementById('mascotas-escena'));
  K.sobre.iniciar({ alTerminar: mostrarContenido });

})(window.Kawaii);
