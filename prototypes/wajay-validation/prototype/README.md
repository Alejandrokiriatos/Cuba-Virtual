# Prototipo de validación visual: Wajay

Esta página es una **prueba cartográfica interactiva**, no una zona 3D terminada del juego.

## Cómo abrirla
1. Abre `index.html` en Chrome o cualquier navegador moderno.
2. Conéctate a internet para cargar Leaflet y las teselas visibles de OpenStreetMap.
3. Arrastra el mapa y usa el zoom. «Vista de juego» aplica un tratamiento visual al mismo mapa, sin alterar el trazado.

## Qué valida
- Ubicación de Wajay dentro de Boyeros.
- Geometría vial que la cartografía OSM muestra en la zona.
- Tres referencias puntuales: localidad, apeadero ferroviario y parada de ómnibus.
- Presentación y navegación táctil básica.

## Qué no valida
- No contiene el polígono oficial del Consejo Popular.
- No incluye extracto vectorial OSM local ni funciona offline.
- No incluye huellas de edificios verificadas, edificios 3D, fauna ni interiores.
- No certifica que estén todas las calles o paradas.

El directorio OSM consultado enumera las calles 243, 245, 260, 262, 264, 266, 267, 268, 269, 270, 272, 274, 276, 278, 279, 280, 283, 285, 287 y 289. Ese directorio solo aporta nombres, no geometrías; por eso la página no las dibuja a mano.

## Licencias y conexión
El mapa muestra teselas en directo de `tile.openstreetmap.org`, con atribución visible. La política del servidor prohíbe la descarga masiva y el uso offline: este prototipo no precarga ni empaqueta teselas. Para el juego final habrá que obtener datos vectoriales OSM con fecha y versión, revisar ODbL y preparar cartografía propia o un proveedor que permita distribución offline.

La publicación HAB.AMA/AICS de 2025 contiene la Figura 40, un mapa del Consejo Popular Wajay. Declara GEOCUBA y OpenStreetMap como fuentes de la información base y las vías. Se enlaza como referencia, sin copiar ni redistribuir su imagen.

## Estado
`visual_validation_only`. La investigación sigue `in_progress`; esta página no autoriza todavía la construcción ni la publicación del sector de juego.
