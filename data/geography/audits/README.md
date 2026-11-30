# Auditorías geográficas posteriores

Cada municipio implementado debe tener un expediente de auditoría vinculado a:

- ID del municipio y alcance exacto de sectores evaluados.
- Snapshot y versión de los datos de referencia.
- Commit y build exactos de la implementación.
- Comparaciones realizadas, método y tolerancias justificadas por la fuente.
- Lista de discrepancias, severidad, evidencia y correcciones.
- Resultado final y responsable de revisión.

Un municipio no se aprueba sin audit_status=passed. Las auditorías fallidas o incompletas se conservan; no se borran para ocultar diferencias anteriores.