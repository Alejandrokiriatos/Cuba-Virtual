# Cuba Virtual — pruebas visuales de Wajay

Hay dos prototipos separados, con objetivos distintos:

- `prototype/index.html`: visor cartográfico vectorial inclinado con MapLibre GL JS y OpenFreeMap. Sirve para contrastar lo que los datos cartográficos muestran.
- `geometry/index.html`: escena geométrica 3D estilizada con Three.js. Construye superficies de calles y volúmenes de edificios a partir de geometrías OSM; añade zonas verdes y vegetación ilustrativa. No dibuja teselas de mapa como fondo.
- `geometry/README.md`: instrucciones, alcance, fuentes y límites de la nueva prueba.
- `data/geography/research/CU-PROV-LA-HABANA/CU-MUN-BOYEROS/CU-CP-WAJAY.json`: expediente preliminar del territorio.

La prueba geométrica se acerca a la presentación de un videojuego, pero sus huellas dependen de la cobertura OSM y sus alturas/vegetación no documentadas son aproximadas. Ninguna de las dos demos es una zona jugable ni está aprobada como reconstrucción geográfica final. Se necesita una instantánea fechada, investigación territorial y auditoría antes de aprobar Wajay.

- `lightweight/index.html`: variante 2.5D isométrica autocontenida, sin dependencias externas, diseñada para funcionar offline y reducir drásticamente el peso. Es una distribución ilustrativa, no una reconstrucción cartográfica fiel. Ver `lightweight/README.md`.
