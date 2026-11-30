# Fuentes y licencias

Toda fuente usada en el proyecto debe registrarse antes de incorporar sus datos o recursos al producto distribuido. El inventario activo está en data/geography/registry/sources.json.

## Fuentes del registro territorial inicial

- Ley No. 110/2010, publicada en la Gaceta Oficial Extraordinaria No. 23 del 2 de septiembre de 2010. La referencia consultada transcribe el artículo 1 (15 provincias y 168 municipios incluyendo el municipio especial), el artículo 2 (nombres de las provincias) y el artículo 4 (15 municipios de La Habana). La referencia web usada para localizar esos artículos es una transcripción secundaria; debe cotejarse el documento original de la Gaceta antes de una aprobación jurídica definitiva.
- Cuba Travel, sección Sociedad de Cuba. Se utilizó como contraste informativo del número de provincias, unidades municipales y nombres de provincias publicados actualmente.
- Material de la ONEI alojado por CEPAL sobre la red estadística y la división político-administrativa. Se conserva como referencia de contraste; no se copian mapas ni códigos sin revisión específica.

## Fuentes añadidas para la validación de Wajay

- La publicación HAB.AMA de AICS/INIFAT (edición 2025) contiene la Figura 40, un mapa temático del Consejo Popular Wajay. La nota de esa figura atribuye la información base y las vías a GEOCUBA y OpenStreetMap. Se usa como referencia documental y de encuadre; no se copia ni distribuye la imagen, y no se presume permiso para reutilizar los datos base de GEOCUBA.
- OpenAlfa/Streets of Cuba se consulta solo como directorio derivado de OSM para contrastar nombres de calles. El directorio no aporta geometría ni demuestra que la lista esté completa.
- Mapcarta se usa como referencia secundaria de coordenadas y nodos de transporte basados en OSM. Los puntos se guardan con confianza media y atribución pendiente de revisar.
- Un recorrido publicado por Manejando por Cuba se conserva como referencia visual de campo; su descripción no es un track georreferenciado y no se reutiliza el vídeo.
- El prototipo web de Wajay solicita teselas estándar visibles en directo desde `tile.openstreetmap.org`, con atribución en pantalla. La política oficial prohíbe descargas masivas y mapas offline desde ese servicio. Por eso no se empaquetan ni precargan teselas. El juego final deberá usar datos vectoriales con licencia y versión revisadas, alojamiento propio o un proveedor que permita distribución offline.

## Registro requerido

Para cada fuente anotar: nombre, URL, fecha de consulta, cobertura, tipo de dato, licencia, atribución requerida, restricciones de uso comercial y redistribución, y archivos derivados. La ausencia de una licencia claramente evaluada significa que no se autoriza incorporar sus imágenes, mapas, teselas o archivos al producto.

## Fuentes a evaluar para cartografía

- OpenStreetMap: datos geográficos bajo ODbL; cumplir atribución y obligaciones aplicables a bases derivadas.
- Geofabrik: extractos de datos OpenStreetMap; revisar condiciones del extracto y licencia de los datos.
- Copernicus/Sentinel: revisar licencia y condiciones específicas del producto descargado.
- Cartografía e imágenes de terceros: verificar derechos de uso antes de integrar o redistribuir.

## Proveedor vectorial del prototipo 3D de Wajay

- OpenFreeMap Liberty se utiliza para visualizar en directo datos vectoriales derivados de OpenStreetMap. Se conserva la atribución a OpenStreetMap y al proveedor. La demo no baja, empaqueta ni almacena las teselas.
- La política de OpenFreeMap consultada el 30 de noviembre de 2026 permite descargas offline iniciadas por el usuario de hasta 3.000 teselas y 50 MB por descarga, con hasta cuatro peticiones paralelas y User-Agent identificable. Es un servicio gratuito “as-is”, sin garantía de exactitud ni disponibilidad; revisar sus condiciones antes de cada versión distribuida.
- Las huellas se elevan con MapLibre GL JS solo a partir de atributos de altura que estén en los datos. Las huellas sin altura se dibujan planas. No se inventan alturas ni contornos de edificios.
- MapLibre GL JS se usa como motor de visualización; su licencia y la versión concreta deberán permanecer en el inventario de dependencias del producto antes de empaquetar una versión comercial.

## Precaución

No asumir que una capa visible en Google Maps, Google Earth u otro visor puede copiarse, extraerse o empaquetarse en el juego. La visualización como referencia no concede derechos de redistribución.