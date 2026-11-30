# Wajay — prototipo visual low-poly 3D

## Objetivo visual

Esta prueba representa Wajay como un pequeño mundo de videojuego tropical, inspirado en la presentación isométrica/oblicua de los juegos de vida y construcción urbana. No pretende copiar cada vivienda ni ser una reconstrucción arquitectónica exacta: busca que la composición urbana se sienta reconociblemente cubana.

## Qué incluye ahora

- Escena 3D propia con cámara inclinada y controles táctiles de órbita/zoom.
- Calles construidas como superficies 3D a partir de las vías OSM consultadas en el encuadre, con aceras claras en las vías vehiculares.
- Edificios de bajo poligonaje extruidos desde huellas disponibles, con fachadas, ventanas, algunas puertas y balcones estilizados y tejados sencillos.
- Palmeras low-poly construidas con geometría reutilizada e instanciada para limitar llamadas de dibujo y memoria.
- Áreas verdes, agua y vegetación ilustrativa en zonas etiquetadas.
- Paleta cálida y tropical, con volúmenes y detalles simplificados para acercarse al lenguaje visual de un juego móvil.

## Datos y límites

- Calles, huellas de edificios, áreas etiquetadas y árboles mapeados: OpenStreetMap mediante Overpass API.
- Los datos se consultan en vivo para un encuadre pequeño alrededor de Wajay. Esta versión sigue necesitando Internet.
- Cuando OSM no aporta altura o niveles, la altura de los edificios se estima para la composición visual; no representa una medición real.
- Las palmeras añadidas son ilustrativas y no representan un inventario real de árboles.
- El expediente territorial todavía no contiene un límite administrativo verificado del Consejo Popular Wajay. El encuadre de la demo no equivale a ese límite.
- No se ha auditado todavía la cobertura de edificios, calles ni espacios públicos contra una fuente local completa.
- Datos OpenStreetMap © colaboradores, licencia ODbL. La atribución permanece visible en la demo.

## Prueba en Android

Abrir `index.html` en Chrome con conexión. Se puede girar la cámara con un dedo y hacer zoom con dos dedos. La versión actual no es offline y todavía no tiene controles de juego, personaje ni interacción con edificios.

## Estado

`visual_prototype_in_progress_not_approved`. La mejora actual añade aceras y balcones estilizados; no supone aprobar la geografía de Wajay ni declarar terminado el municipio.
