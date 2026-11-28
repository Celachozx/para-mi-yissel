/* ==========================================================
   fondo.js - Corazones que suben y destellos que titilan.
   ========================================================== */
(function (K) {
  'use strict';

  var COLORES = ['#FFB3CB', '#FF8FB1', '#FFC9DA', '#E3D2FF', '#FFD9C7', '#CDF1E3'];
  var DESTELLOS = ['#FFFFFF', '#FFEFA8', '#EADFFF'];

  function entre(min, max) { return Math.random() * (max - min) + min; }
  function elegir(lista) { return lista[Math.floor(Math.random() * lista.length)]; }

  function crearCorazon(contenedor) {
    var dur = entre(16, 32);
    var el = document.createElement('span');
    el.className = 'fondo__corazon';
    el.style.setProperty('--x', entre(2, 96).toFixed(1) + '%');
    el.style.setProperty('--s', Math.round(entre(14, 46)) + 'px');
    el.style.setProperty('--c', elegir(COLORES));
    el.style.setProperty('--o', entre(.35, .75).toFixed(2));
    el.style.setProperty('--dur', dur.toFixed(1) + 's');
    el.style.setProperty('--delay', '-' + entre(0, dur).toFixed(1) + 's');
    el.style.setProperty('--balanceo', entre(4, 8).toFixed(1) + 's');
    contenedor.appendChild(el);
  }

  function crearDestello(contenedor) {
    var dur = entre(2.5, 5);
    var el = document.createElement('span');
    el.className = 'fondo__destello';
    el.style.setProperty('--x', entre(2, 96).toFixed(1) + '%');
    el.style.setProperty('--y', entre(2, 96).toFixed(1) + '%');
    el.style.setProperty('--s', Math.round(entre(8, 18)) + 'px');
    el.style.setProperty('--c', elegir(DESTELLOS));
    el.style.setProperty('--dur', dur.toFixed(1) + 's');
    el.style.setProperty('--delay', '-' + entre(0, dur).toFixed(1) + 's');
    contenedor.appendChild(el);
  }

  function iniciar(contenedor) {
    var pequeno = window.innerWidth < 600;
    var i;
    for (i = 0; i < (pequeno ? 14 : 26); i++) crearCorazon(contenedor);
    for (i = 0; i < (pequeno ? 10 : 16); i++) crearDestello(contenedor);
  }

  K.fondo = { iniciar: iniciar };
})(window.Kawaii = window.Kawaii || {});
