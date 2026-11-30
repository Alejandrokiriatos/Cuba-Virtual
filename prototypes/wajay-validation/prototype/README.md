# Prueba visual 3D — Wajay

## Abrir
Abre `index.html` en un navegador moderno con conexión a internet. La página obtiene el motor MapLibre GL JS y el estilo Liberty de OpenFreeMap de sus CDN. No se ha incorporado una copia de mapas, teselas o edificios al repositorio.

## Acceso HTTPS

Puedes abrir la prueba servida por CDN (sin abrir un archivo local):

https://cdn.jsdelivr.net/gh/Alejandrokiriatos/Cuba-Virtual@main/prototypes/wajay-validation/prototype/index.html

La publicación permanente con GitHub Pages usa el workflow `.github/workflows/deploy-wajay-pages.yml`. Antes del primer despliegue, la fuente de Pages debe quedar configurada como **GitHub Actions** en Settings → Pages del repositorio.

## Qué vas a ver
- Calles, vías, manzanas y huellas de edificios que existan en la cartografía vectorial que OpenFreeMap sirve a partir de OpenStreetMap para esa zona.
- Extrusión 3D solo para huellas cuyo dato OSM de altura esté disponible.
- Huellas sin altura representadas planas. La demo no inventa alturas, parcelas ni edificios.
- Tres puntos de referencia: Wajay, apeadero ferroviario y parada de ómnibus.

La cifra de “polígonos en vista” se obtiene de las entidades de edificio que el motor tiene renderizadas en el encuadre actual. Puede cambiar al mover/zoomear y no constituye una auditoría de cobertura total.

## Lo que todavía NO es
- No es el polígono oficial del Consejo Popular Wajay.
- No es una reconstrucción 3D terminada ni un juego.
- No contiene fauna, vegetación, interiores, fachadas modeladas a medida ni edificios inventados.
- No demuestra que todas las calles o huellas estén mapeadas correctamente.
- No es un paquete offline: requiere conexión.

## Fuentes y licencias
- El estilo Liberty y las teselas vectoriales las sirve OpenFreeMap.
- Los datos de calles y edificios proceden de OpenStreetMap y quedan sujetos a ODbL y a sus obligaciones de atribución.
- OpenFreeMap ofrece el servicio “as is”. Sus condiciones vigentes (consultadas el 30/11/2026) permiten descargas offline iniciadas por el usuario bajo límites de hasta 3.000 teselas y 50 MB por descarga, con hasta 4 peticiones paralelas e User-Agent identificable. Esta demo no descarga ni almacena offline.
- La publicación AICS/HAB.AMA 2025 se enlaza como referencia del Consejo Popular y su marco cartográfico. Su marco no es el límite administrativo.

## Estado
`visual_validation_only`. La investigación de Wajay sigue `in_progress`; no está autorizada la implementación geográfica final.
