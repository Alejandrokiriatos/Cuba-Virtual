# Cuba Virtual

Proyecto de mundo virtual geográficamente basado en Cuba. El desarrollo comenzará por La Habana, pero la arquitectura, los datos y las herramientas se diseñan desde el inicio para incorporar **todas las provincias y municipios de Cuba** progresivamente.

## Objetivos
- PWA instalable para teléfonos.
- Mundo 3D dividido en zonas descargables y cargables bajo demanda.
- Servidor persistente y multijugador en tiempo real.
- Geografía jerárquica verificable: país, provincia, municipio, consejo popular/localidad, barrio o reparto, sector, calles, manzanas y edificios.
- Transporte y conexiones entre zonas.
- Rendimiento adaptado a móviles modestos.

## Estructura
- client/pwa: aplicación web progresiva.
- client/game: motor, escena, controles y representación del mundo.
- server: API, autenticación, sesiones, multijugador y persistencia.
- data/geography: registro nacional, expedientes territoriales, fuentes y auditorías.
- data/maps: paquetes de mapas por provincia y zona.
- data/assets: catálogo y licencias de recursos.
- tools: importación, validación y empaquetado de datos.
- docs: arquitectura, decisiones, investigación y planificación.

## Principios
1. No mezclar niveles administrativos con nombres populares de barrios.
2. No asumir pertenencias territoriales sin fuente verificable.
3. Conservar identificadores estables y coordenadas geográficas.
4. Separar datos geográficos, contenido visual y lógica del juego.
5. Respetar licencias, atribuciones y condiciones de redistribución.
6. Cargar únicamente las zonas necesarias para el jugador.
7. Investigar cada municipio antes de implementarlo y auditarlo después contra sus fuentes reales.

## Registro y verificación geográfica
El catálogo nacional está en data/geography/registry. El procedimiento obligatorio de investigación, implementación y auditoría está en docs/MUNICIPALITY_WORKFLOW.md.

Estado inicial del catálogo:
- 15 provincias registradas.
- 15 municipios de La Habana registrados.
- Isla de la Juventud registrada por separado como municipio especial.
- 16 de 168 unidades de nivel municipal registradas; el inventario nacional continúa parcial.

Para comprobar el registro y sus reglas, desde la raíz:
- python tools/geography/validate_registry.py
- python -m unittest discover -s tests -p "test_geography_registry.py" -v

## Estado del proyecto
El repositorio contiene la estructura y el primer sistema de control geográfico. Todavía no contiene un mapa jugable ni un servidor desplegado. La siguiente etapa es completar el inventario municipal nacional, investigar Boyeros como municipio piloto y después preparar su primera zona con datos verificables.

## Pruebas visuales de Wajay

Se han separado dos pruebas para no confundir precisión cartográfica con apariencia de videojuego:

- [Visor cartográfico](prototypes/wajay-validation/prototype/): muestra cartografía vectorial OSM inclinada y sirve como referencia.
- [Escena geométrica 3D](prototypes/wajay-validation/geometry/): dibuja calles, huellas de edificios extruidas, tejados y zonas verdes como geometría propia de videojuego, sin usar el mapa cartográfico como fondo.

La escena geométrica es una prueba visual online, no un juego ni una reconstrucción aprobada. Las calles y huellas dependen de la cobertura OSM; alturas y vegetación no documentadas se aproximan solo para la presentación. El expediente de Wajay continúa en investigación y la aprobación geográfica exige una auditoría posterior contra fuentes verificadas.


## Biblioteca geométrica reutilizable

La biblioteca separada de modelos Three.js está en [prototypes/model-library](prototypes/model-library/):
- [Abrir el visor 3D](prototypes/model-library/index.html).
- [Catálogo de geometrías reutilizables](prototypes/model-library/catalog.js).
- [Plan maestro de modelos de La Habana](prototypes/model-library/PLAN_MAESTRO_HABANA.md).
- [Convenciones e integración](prototypes/model-library/README.md).

La biblioteca reúne 20 tipologías de viviendas, 20 de edificios, 11 piezas de entorno, módulos de calles y 24 modelos emblemáticos estilizados. El plan maestro enumera otros 93 activos por crear, incluidos vehículos, comercios, infraestructura y otros hitos patrimoniales. Los monumentos son primeras versiones geométricas: deben refinarse con referencias visuales antes de aprobarlos. La biblioteca no sustituye ni modifica la geografía verificada de Wajay.
