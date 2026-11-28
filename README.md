# Un pequeño mensaje para mi niña

Página kawaii en tonos pastel: un sobre que se abre, un mensaje animado,
conejito y osito flotando y una carta con marco de cuadritos.

## Cómo abrirla
Haz doble clic en `index.html`. Se necesita internet solo para cargar las
fuentes (Pacifico, Fredoka y Mali); sin internet usa fuentes parecidas.

## Dónde poner tu carta
Abre `index.html` con un editor de texto y busca el comentario
**AQUÍ VA TU CARTA**. Cambia el saludo, cada `<p>` es un párrafo y la firma
está al final. La hoja crece sola.

## Estructura
```
para-mi-yissel/
├── index.html
├── README.md
├── assets/
│   └── img/
│       ├── mascotas.png     imagen sin fondo (con borde blanco tipo sticker)
│       └── favicon.svg
├── css/
│   ├── 00-variables.css     colores y fuentes (aquí se cambia el estilo)
│   ├── 01-base.css          reglas generales y formas
│   ├── 02-fondo.css         degradado, lunares y corazones de fondo
│   ├── 03-sobre.css         pantalla del sobre
│   ├── 04-mensaje.css       título animado
│   ├── 05-mascotas.css      imagen flotando
│   ├── 06-carta.css         papel, marco, cinta y moño
│   └── 07-accesibilidad.css menos movimiento si el dispositivo lo pide
└── js/
    ├── efectos.js           corazoncitos al tocar
    ├── fondo.js             crea corazones y destellos de fondo
    ├── mensaje.js           separa el título en letras
    ├── sobre.js             abre el sobre
    ├── mascotas.js          toque sobre la imagen
    └── main.js              une todo
```

## Cambiar colores
Edita los valores de `css/00-variables.css`.

## Publicarla
Sube la carpeta completa a GitHub Pages, Netlify o similar.
