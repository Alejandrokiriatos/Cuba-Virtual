# Modelo geográfico

## Jerarquía de trabajo
Cuba > provincia > municipio > división/localidad territorial documentada > barrio/reparto/localidad > sector de juego > calles/manzanas/edificios/puntos de interés.

Esta es una jerarquía de datos flexible, no una afirmación de que todos los territorios cubanos utilicen exactamente las mismas categorías. Se conservará el tipo oficial de cada entidad y su relación documentada. El municipio especial Isla de la Juventud se registra directamente bajo Cuba y fuera de las provincias.

## Registro nacional
El catálogo maestro se encuentra en data/geography/registry/cuba.json. Sus fuentes documentales están en data/geography/registry/sources.json y el contrato de datos en data/geography/registry/registry.schema.json.

Primer corte del catálogo:
- 15 provincias registradas.
- 15 municipios de la provincia La Habana registrados a partir del artículo 4 de la Ley 110/2010.
- Isla de la Juventud registrada como municipio especial.
- 16 de 168 unidades de nivel municipal registradas; el catálogo continúa parcial.
- Wajay está registrado como consejo popular subordinado a Boyeros, con investigación en curso; no se cuenta dentro de las unidades municipales.

No asignar códigos oficiales ni geometrías por inferencia. Los IDs internos CU-* son estables y separados de cualquier código administrativo oficial que se valide más adelante.

## Entidad territorial
Campos principales:
- id: identificador interno estable.
- name: nombre documentado.
- entity_type: país, provincia, municipio, municipio especial, consejo popular, localidad, barrio, reparto u otro tipo justificado.
- administrative_level: nivel de referencia dentro de la jerarquía.
- parent_id: entidad superior documentada.
- source_ids: referencias a fuentes incluidas en el registro de fuentes.
- catalogue_status: registrado, investigado o verificado.
- workflow: estados de investigación, implementación, auditoría y aprobación.
- geometry / geometry_ref: límite o geometría geográfica, cuando esté disponible.
- aliases: nombres alternativos, sin reemplazar el nombre documentado.
- valid_from / valid_to: vigencia cuando sea relevante.

## Puertas del flujo de trabajo
Una entidad puede estar registrada sin estar investigada. La implementación solo puede comenzar cuando research_status sea ready_for_implementation. La auditoría solo puede empezar después de implementation_status=completed. La aprobación requiere audit_status=passed.

El procedimiento completo y sus criterios de aceptación están en docs/MUNICIPALITY_WORKFLOW.md. Cada municipio debe tener un expediente de investigación basado en data/geography/templates/municipality-research.template.json.

## Reglas
- No inferir que un reparto pertenece a un consejo popular solo por proximidad.
- No confundir división administrativa, localidad, barrio y nombre coloquial.
- Mantener alias y nombres alternativos sin reemplazar el nombre documentado.
- Guardar procedencia y fecha de actualización.
- Las calles y edificios pueden cruzar o no coincidir con límites administrativos; su geometría se gestiona por separado.
- No dar por terminado un municipio sin comparar su implementación con una instantánea de los datos de referencia.

## Fuentes
Evaluar OpenStreetMap, cartografía oficial disponible, nomencladores y documentación territorial cubana. Google Maps puede servir como referencia de consulta, pero sus datos no se copiarán ni redistribuirán sin autorización y revisión de sus términos. Todas las fuentes deben registrarse y pasar revisión de licencia antes de integrar datos o recursos al producto.