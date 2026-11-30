# Wajay — prototipo geométrico 3D

Esta carpeta contiene una segunda prueba visual distinta del visor cartográfico anterior.

## Qué muestra

- Una escena 3D propia con terreno base, superficies de calles, edificios extruidos desde huellas OSM, áreas verdes y marcadores geográficos.
- Las formas de calles y huellas de edificios se descargan directamente de OpenStreetMap mediante Overpass API para el encuadre central de Wajay.
- Los tejados, ventanas y puertas geométricas y volúmenes tienen una presentación estilizada de videojuego; no son modelos arquitectónicos medidos.
- Si OSM no aporta altura o niveles, la altura se aproxima solo para la presentación visual. Esa aproximación no se debe confundir con la altura real.
- La vegetación se compone de árboles mapeados cuando existen y árboles ilustrativos distribuidos dentro de ciertas áreas verdes etiquetadas. No representa un inventario exacto de árboles.
- La escena no dibuja teselas, calles de un mapa raster ni una capa cartográfica de fondo.

## Probar en Android

Descarga o abre `index.html` en Chrome con conexión. El archivo carga Three.js y consulta Overpass en línea; esta prueba no es offline. Se puede girar e inclinar la cámara con un dedo y hacer zoom con dos dedos.

Si el archivo se abre desde almacenamiento local, las dependencias se cargan como scripts clásicos, no como módulos ES, para evitar el fallo anterior de `content://` con `type="module"`.

## Fuentes y límites

- Geometría de calles, edificios, zonas y árboles etiquetados: OpenStreetMap, consultado mediante Overpass API.
- Datos OpenStreetMap © colaboradores, licencia ODbL; se muestra atribución visible y enlace a copyright.
- Las alturas sintéticas, colores, tejados, ventanas, puertas y vegetación ilustrativa son decisiones visuales del prototipo.
- No contiene un límite oficial verificado del Consejo Popular, ni demuestra cobertura completa. Hay que congelar una instantánea fechada, cotejar calles y edificios y realizar auditoría geográfica antes de aprobar Wajay.
- No copia modelos, texturas ni recursos de Cuba Life. Se inspira únicamente en una presentación 3D estilizada de juego.

## Estado

`visual_prototype_not_approved`. No sustituye el expediente de investigación, no representa una zona de juego terminada y no cambia el estado de aprobación geográfica de Wajay.
