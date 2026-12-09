# Para Greys — V7 (una sola canción, optimizada para celular)

Esta versión parte de V6 y conserva únicamente la primera canción (Die for you my Greys — The Weeknd), su portada, las cuatro fotos, el mensaje de voz, los textos y el diseño romántico con lirios. Las otras dos canciones y sus portadas fueron retiradas. La canción se repite sin recargar su archivo. No requiere npm ni instalación de dependencias para la página.

## Abrir en el celular

Si ya tienes la página publicada, sustituye los archivos de la versión anterior por los de esta carpeta, manteniendo `index.html`, `assets/`, `css/` y `js/` al mismo nivel. No subas solamente el HTML o el ZIP. Abre el enlace web en Safari (iPhone) o Chrome (Android), no dentro del visor de archivos ZIP ni de la vista previa de una app de mensajería. Si aparece una versión antigua, recarga la página o abre una pestaña privada.

1. Toca el regalo. La página se abre sin esperar a que termine la descarga del audio.
2. Si la música no arranca, toca el botón de reproducción en «Nuestra canción» o el botón flotante.
3. Si se interrumpe la conexión, aparecerá un mensaje y el botón «Reintentar canción». Si la carga no avanza durante 12 segundos, el reproductor sale del estado de espera para permitir un nuevo intento.
4. Al reproducir el mensaje de voz se pausa la música. Cuando termine, toca reproducir para continuar la canción. Esto evita conflictos entre las dos fuentes de audio.

## Probar desde tu PC y celular en la misma red Wi-Fi

- Descomprime el ZIP. Abre la carpeta que contiene `index.html`.
- Si tienes Python, abre una terminal en esa carpeta y ejecuta `python servidor_local.py 8000` (en Windows también puedes usar `py servidor_local.py 8000`).
- En tu PC, abre `http://localhost:8000`.
- En Windows, ejecuta `ipconfig` en otra terminal y copia la dirección IPv4 de tu adaptador Wi-Fi. Desde el celular, abre `http://IP-DE-TU-PC:8000` reemplazando IP-DE-TU-PC por esa dirección. Ambos dispositivos deben estar en la misma red y el firewall debe permitir el acceso local. Usa solo una red de confianza: los archivos personales quedan accesibles para los dispositivos que puedan conectarse al servidor. Cierra la terminal con Ctrl+C al terminar.
- El servidor incluido admite solicitudes HTTP Range y devuelve `206 Partial Content` para los MP3. Es únicamente una utilidad local de prueba; no es un servidor de producción.

## Si todavía no suena en la página publicada

Abre directamente la URL de `assets/cancion.mp3` (relativa a la carpeta donde está `index.html`). Si devuelve un 404, debes volver a subir la carpeta `assets` completa. Si la URL devuelve una página HTML en vez del audio, corrige el alojamiento o la redirección. El alojamiento debe servir MP3 con `Content-Type: audio/mpeg` y permitir solicitudes parciales HTTP Range; esto resulta especialmente importante en Safari. No hace falta cambiar la extensión ni instalar un reproductor.

## Archivos y personalización

- Canción única: `assets/cancion.mp3`, `assets/portada.jpg`.
- Mensaje de voz: `assets/mensaje.mp3`.
- Fotos: `assets/fotos/foto1.jpg` a `foto4.jpg`.
- Los títulos, artistas, fechas y textos se cambian en `js/config.js`.
- Los lirios y las flores del jardín y del cierre están en `assets/lirios/`, `assets/jardin/` y `assets/cierre/`.
- El SVG animado del regalo está en `index.html`. El diseño y las animaciones están en `css/style.css`; las interacciones y el reproductor están en `js/app.js`.
- Las tipografías de Google Fonts son opcionales; sin conexión se usan las de respaldo.

## Qué se optimizó

- MP3 estéreo a 112 kbps CBR, 44.1 kHz, con el tema completo conservado desde V6. El audio de voz se conserva sin recodificar. Se recomienda guardar el ZIP V5 como respaldo con los audios originales.
- Las fotos grandes se redujeron y los archivos con extensión JPG se normalizaron a JPEG. Se conservan todas las imágenes personales; la compresión es con pérdida y está orientada al uso web.
- La música y la voz no se descargan de antemano. El inicio ocurre directamente al tocar el regalo o el reproductor. Indicador de carga, mensajes de error, reintento manual y controles táctiles más grandes.
- En celulares se reducen las partículas simultáneas, la animación de fondos y filtros costosos; se mantienen la apertura del regalo, el jardín y el cierre floral. La entrada es más breve.
- Se mantiene el panel musical lateral de PC; en celular el reproductor está debajo de la bienvenida y hay un botón flotante.

## Verificación

Se verificaron los MP3 con FFprobe y las respuestas HTTP 206 (audio/mpeg) del servidor local para ambos audios. En Chromium con perfiles iPhone 13 y Pixel 7 se comprobó la reproducción y pausa, repetición de la canción, mensaje de voz, pausa de la música al escuchar la voz, ausencia de desbordamiento horizontal y recuperación tras un fallo de carga. La vista de prueba utiliza los recursos locales mediante un servidor simulado, debido al bloqueo del navegador de este entorno para navegar a localhost. No se ha probado en un iPhone físico ni en el alojamiento final.
