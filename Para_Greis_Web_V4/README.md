# Para Greis - Edicion 4

Abre `index.html` para probarla (tambien puedes usar un servidor local, por ejemplo `python -m http.server 8000`, y abrir http://localhost:8000). No necesita npm ni un framework.

## Publicar en GitHub Pages

El proyecto incluye un `index.html` en la raiz que redirige a esta carpeta. En GitHub, publica desde la raiz del repositorio (Settings > Pages > Deploy from a branch > `/(root)`) para que la URL principal abra el sitio en lugar de mostrar un error 404. Tambien puedes mover el contenido de esta carpeta a la raiz del repositorio y publicar directamente esa raiz.

## Novedades
- Portada con lirios editoriales en rojo vino, regalo azul noche con lazo rojo, animado con SVG por capas (caja, tapa, lazo, etiqueta, brillo).
- Jardin animado de flores variadas (lirios, rosas, tulipanes, margaritas, cosmos, lavanda y girasoles). Incluye boton para volver a florecer.
- Segunda fase responsive: contenido mas amplio, lirios de gran formato, carta ampliada y reproductor fijo al desplazarse en PC mediante un panel lateral con separador vertical. En celular, reproductor integrado debajo de la bienvenida.
- Se retiraron Nuestra historia y la maraton de peliculas/series. Los demas textos e interacciones se conservan.

## Archivos personales (no estaban incluidos en el ZIP original)
Copia tus archivos con los siguientes nombres exactos:

- `assets/cancion.mp3` y `assets/portada.jpg`: cancion 1 y su portada.
- `assets/cancion2.mp3`, `assets/portada2.jpg`: cancion 2.
- `assets/cancion3.mp3`, `assets/portada3.jpg`: cancion 3.
- `assets/mensaje.mp3`: audio con tu voz.
- `assets/fotos/foto1.jpg` a `foto4.jpg`: las cuatro fotos de ella.

Si solo quieres una cancion, borra las entradas 2 y 3 de `canciones` en `js/config.js`. Edita los textos, nombre, fechas, titulos y mensajes en ese mismo archivo. El nombre y los datos personales del proyecto original se conservan.

Los lirios editoriales en WebP estan en `assets/lirios/`. Las flores adicionales del jardin son SVG en `assets/jardin/`. El regalo esta dentro de `index.html`, y sus animaciones en `css/style.css`. Las tipografias de Google Fonts se cargan si hay internet; sin conexion se usan las tipografias de respaldo.

## Edición 3
- Bienvenida atemporal «Para ti, Greis», ornamentos de corazón, líneas doradas junto al subtítulo y dedicatoria centrada de tamaños decrecientes.
- Lirios de rojo oscuro con gotas de rocío, extraídos de las ilustraciones anteriores, con aura dorada suave; fondo nocturno azul vino.
- Carta principal y reproductor renovados. Si no has añadido la portada de una canción, se muestra una ilustración de la referencia que proporcionaste.
- Seis sobres «Ábreme cuando...» con cartas largas en cuatro párrafos, animación, cierre y diseño de papel. Se agregaron «estés feliz» y «te sientas sola». Edita todos los mensajes en `js/config.js`.
- Se conserva el regalo animado, el jardín de 12 flores, las fechas, el panel musical, los demás juegos y las rutas de tus archivos personales.

## Edición 4
- Lirios rojos a la izquierda y azules a la derecha, tanto en la portada como en la segunda fase. Se conservan el rocío y el aura dorada.
- Nuevo cierre floral: corazón SVG con latido, rosas y lirios en doce elementos independientes que florecen de forma escalonada al entrar en pantalla. El texto final sigue siendo «Te amo mucho, Greis».
- Se mantiene la distribución responsive, la división del reproductor, el jardín y las cartas emocionales de la versión 3.
- Se respeta la preferencia de movimiento reducido en la nueva animación.
