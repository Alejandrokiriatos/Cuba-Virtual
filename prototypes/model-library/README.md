# Biblioteca de modelos 3D — Cuba Virtual

Esta carpeta contiene una biblioteca independiente del mapa geográfico. Su función es construir las piezas visuales con geometría de Three.js y permitir que una zona real se arme después combinando esos modelos.

## Catálogo actual

- 20 viviendas: casas coloniales, eclécticas, art déco, republicanas, populares, rurales, modernas, adosadas y otras variantes.
- 20 edificios: apartamentos, microbrigada, bloques residenciales, comercio, escuela, policlínico, hospital, almacenes, industria, oficinas, hotel, cine, instituciones, iglesia, deporte, terminal y servicios.
- 11 piezas de entorno: palmera, árbol, farola, banco, papelera, poste eléctrico, parada, reja, automóvil, depósito de agua e hidrante.
- 24 modelos emblemáticos de La Habana: Capitolio, Cristo, Morro, Cabaña, Catedral, Gran Teatro, Plaza de la Revolución, Hotel Nacional, FOCSA, Bacardí, Universidad, Colón, palacios, hoteles, Coppelia, Tropicana, Estación Central, Plaza Vieja, Prado, Malecón, Estadio Latinoamericano y Quinta de los Molinos.
- 93 fichas de producción pendientes, agrupadas en transporte, infraestructura, comercio y servicios, espacios públicos/costa, personajes y detalles arquitectónicos.
- Dos módulos completos de calle: sentido único y doble sentido; también existe una vista comparativa.
- Paleta caribeña más saturada, con fachadas de alto contraste y una interfaz de estilo videojuego.

## Contrato de integración

El archivo catalog.js publica window.CubaVirtualModelLibrary.

- houses y buildings: fichas descriptivas con identificadores estables.
- createHouse(THREE, id): genera una vivienda como THREE.Group.
- createBuilding(THREE, id): genera un edificio como THREE.Group.
- createStreetSegment(THREE, "one-way" | "two-way"): genera un tramo recto y modular de calle.
- createRoadPair(THREE): coloca los dos tipos de calle uno junto al otro para comparación.
- createProp(THREE, id): genera una pieza de mobiliario/entorno.
- landmarks: metadatos de 24 lugares emblemáticos.
- createLandmark(THREE, id): genera un monumento o conjunto urbano estilizado.
- assetRoadmap: lista priorizada de 69 activos aún pendientes de modelado.
- createRoadmapPreview(THREE, id): genera una miniatura temporal que identifica una pieza pendiente; no es el modelo final.

## Convenciones

- Unidades aproximadas en metros.
- Eje Y hacia arriba.
- Frente principal de los edificios hacia +Z.
- Ancho de fachada en X y profundidad en Z.
- Los identificadores de los modelos no contienen coordenadas ni deciden dónde se construye un barrio.
- La geografía real (huellas, calles, orientación y posición) debe venir del expediente geográfico de cada zona.

## Criterio de desarrollo

Esta es la primera base geométrica, no una declaración de que los modelos estén terminados al 100 %. Cada tipología debe pasar revisión visual individual, corrección de proporciones y detalles, optimización móvil y prueba de integración antes de marcarse como aprobada. Al poblar una zona se reutilizan modelos aprobados y solo se añaden variaciones necesarias, sin inventar trazados geográficos.

La vista de revisión está en index.html. Usa Three.js r128 y controles de órbita; necesita conexión para cargar el motor CDN en esta primera versión. Las fichas emblemáticas son primeras interpretaciones low-poly, no reproducciones arquitectónicas aprobadas. Cada una requiere comparación con fotografías y referencias locales antes de integrarse en el mapa.\n\nConsulta [PLAN_MAESTRO_HABANA.md](./PLAN_MAESTRO_HABANA.md) para el inventario de activos, prioridades y fuentes de referencia.
