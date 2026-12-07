# Estrella Lectora

Prototipo interactivo para acompañar libros impresos. Diseño original con tonos pastel, iconos y un logo minimalista infantil. Inspirado en el flujo del prototipo de Figma del proyecto académico de Jorge Parra.

## Recorrido

- Biblioteca y ficha del libro piloto El Principito, capítulo 1.
- Un QR por libro: el escaneo de ejemplo abre la misma ficha sin alterar el progreso.
- Seis páginas con textos originales de muestra y relectura libre. Cada apertura del capítulo empieza en texto. El botón de modo alterna texto/AR en la misma página y conserva la selección al avanzar o retroceder. En texto, avanzar registra la página leída; en AR registra solo la escena, sin duplicarla. En la última página, la palomita finaliza el recorrido.
- Tres escenas 3D WebGL: libro/planeta, serpiente con elefante revelable y ave de papel/constelación. Apertura directa, arrastrar para rotar, pausar, revelar el elefante y terminar.
- Reporte familiar con verificación simulada de contraseña (cualquier palabra). Lectura y escenas AR se contabilizan por separado, sin duplicación.
- Avance local sin credenciales ni servicios externos. Reinicio únicamente desde familias, con confirmación.

## Alcance de la demostración

No hay backend, cuentas reales, lectura de QR con cámara ni seguimiento espacial. La vista AR usa un entorno de mesa ilustrativo y modelos 3D originales. No solicita permisos. La narración reproduce seis MP3 incluidos en español de México (es-MX-DaliaNeural), con el mismo texto en ambos modos. Si un archivo no carga, solo se permite una voz del navegador con idioma español; nunca se utiliza la voz inglesa predeterminada. Navegar, cambiar de modo o detener la narración cancela el audio anterior.  Los textos y las ilustraciones son de muestra; no reproducen las ilustraciones ni el texto del libro original.

Los botones usan iconos sin texto visible y cuentan con nombres accesibles, foco de teclado y ayuda al pasar el cursor. El diseño se adapta a celular, tableta y escritorio, y respeta la preferencia de movimiento reducido.

## Desarrollo

Node.js 20 o posterior. Ejecutar `npm ci` y `npm run build`. El archivo `build.mjs` genera la versión estática en `dist/`. También admite una ruta de salida como primer argumento. Three.js se empaqueta localmente; el sitio no necesita un CDN ni una API externa.

Para publicar en GitHub Pages, usar los archivos estáticos de la raíz de la rama `main`. El archivo `.nojekyll` desactiva Jekyll. Para probar localmente, servir la carpeta con cualquier servidor HTTP estático.

Three.js mantiene su licencia MIT en `THREE-LICENSE.txt`.

## Idiomas

El selector de banderas en la esquina superior derecha alterna español de México (inicial) y chino simplificado. Traduce la interfaz, los nombres accesibles y los seis textos de lectura. La selección se recuerda en el dispositivo. Cambiar idioma conserva la página actual, el modo texto/AR y el progreso, y detiene el audio anterior. Las narraciones en mandarín están incluidas en `audio/zh/` (zh-CN-XiaoxiaoNeural). El fallback de voz solo permite el idioma seleccionado.
