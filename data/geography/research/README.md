# Expedientes de investigación municipal

Cada municipio tendrá un expediente JSON basado en data/geography/templates/municipality-research.template.json.

Organización recomendada:

- Un directorio por provincia usando su ID estable.
- Un archivo por municipio usando su ID estable.
- Un registro explícito de fuentes, contradicciones, vacíos y fecha de investigación.

No mezclar consejo popular, localidad, barrio, reparto y municipio. Si la fuente no determina el tipo o la pertenencia de un nombre, se conserva como pendiente de clasificación y no se usa para crear jerarquía ficticia.

Antes de construir, el expediente debe pasar a ready_for_implementation y contener aprobación rastreable.