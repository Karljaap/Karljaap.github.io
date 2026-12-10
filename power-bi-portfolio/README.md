# Portafolio de Power BI

La página muestra los informes definidos en `assets/js/reports.js`. Para agregar un proyecto, añade un objeto con un `id` único, un título, una descripción breve, una portada, su `embedUrl` y una lista `screenshots`.

Las vistas histórica y de proyección corresponden a las imágenes originales proporcionadas. Antes de publicar el sitio, confirma que tienes autorización para compartirlas y que no muestran información interna que deba mantenerse privada. Para proyectos futuros, agrega las imágenes a `assets/img/` y decláralas en `screenshots`.

GitHub Pages no ejecuta archivos `.pbix`. Para mostrar el informe interactivo, configura una URL HTTPS de Power BI en `embedUrl`. La opción **Publicar en web** hace el informe accesible públicamente: úsala solo con autorización y datos que puedan compartirse con cualquier persona. Sin una URL configurada, la página muestra el mensaje «Vista interactiva próximamente».
