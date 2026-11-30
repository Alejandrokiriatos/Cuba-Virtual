# Registro territorial nacional

cuba.json es el catálogo maestro de entidades territoriales de Cuba. sources.json contiene la procedencia documental de cada dato.

## Cobertura del primer corte

- 15 provincias registradas.
- Los 15 municipios de la provincia La Habana registrados a partir de la relación del artículo 4 de la Ley 110/2010.
- Isla de la Juventud registrada como municipio especial directamente bajo Cuba, fuera de cualquier provincia.
- El inventario municipal nacional permanece parcial: 16 de 168 unidades de nivel municipal están cargadas en este primer corte.

Los nombres y relaciones registrados son un punto de partida documental, no una aprobación cartográfica. No se asignan códigos CoDPA ni límites geométricos sin una fuente específica verificada.

## Identificadores

Los IDs internos son estables y no deben reutilizarse para otra entidad. Los códigos oficiales, cuando se validen, se guardan en un campo separado y no sustituyen el ID interno.

## Flujo

Una entidad puede estar registrada sin estar investigada. La implementación exige research_status=ready_for_implementation; la aprobación exige audit_status=passed. Ejecutar tools/geography/validate_registry.py para comprobar referencias, jerarquía y estados.