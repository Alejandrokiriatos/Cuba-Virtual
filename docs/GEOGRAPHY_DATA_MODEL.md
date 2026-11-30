# Modelo geográfico

## Jerarquía de trabajo
Cuba > provincia > municipio > división/localidad territorial documentada > barrio/reparto/localidad > sector de juego > calles/manzanas/edificios/puntos de interés.

Esta es una jerarquía de datos flexible, no una afirmación de que todos los territorios cubanos utilicen exactamente las mismas categorías. Se conservará el tipo oficial de cada entidad y su relación documentada.

## Entidad territorial
Campos recomendados:
- `id`: identificador interno estable.
- `name`: nombre documentado.
- `entity_type`: país, provincia, municipio, consejo_popular, localidad, barrio, reparto u otro tipo justificado.
- `parent_id`: entidad superior.
- `geometry`: límite o geometría geográfica, si está disponible.
- `source`: fuente y referencia.
- `license`: licencia/condiciones de uso.
- `confidence`: verificado, provisional o pendiente.
- `valid_from` / `valid_to`: vigencia cuando sea relevante.

## Reglas
- No inferir que un reparto pertenece a un consejo popular solo por proximidad.
- No confundir división administrativa, localidad, barrio y nombre coloquial.
- Mantener alias y nombres alternativos sin reemplazar el nombre documentado.
- Guardar procedencia y fecha de actualización.
- Las calles y edificios pueden cruzar o no coincidir con límites administrativos; su geometría se gestiona por separado.

## Fuentes
Evaluar OpenStreetMap, cartografía oficial disponible, nomencladores y documentación territorial cubana. Google Maps puede servir como referencia de consulta, pero sus datos no se copiarán ni redistribuirán sin autorización y revisión de sus términos.
