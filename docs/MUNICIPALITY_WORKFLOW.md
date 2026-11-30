# Procedimiento obligatorio por municipio

Este procedimiento se aplica a todos los municipios de Cuba. La Habana es el primer territorio de trabajo, pero no define los límites del proyecto.

## Regla principal

Un municipio no puede comenzar a implementarse hasta que su expediente de investigación esté revisado y marcado como listo para implementación. Tampoco puede declararse terminado ni publicarse como territorio verificado hasta que una auditoría posterior compare el resultado con las fuentes geográficas y territoriales.

El orden obligatorio es:

1. Investigar.
2. Documentar y verificar la jerarquía territorial y las fuentes.
3. Aprobar el expediente para implementación.
4. Planificar y construir por sectores.
5. Auditar el municipio implementado contra el municipio documentado.
6. Corregir discrepancias y repetir la auditoría.
7. Aprobar el municipio para su publicación.

## 1. Investigación previa

Cada municipio tendrá un expediente basado en la plantilla de data/geography/templates/municipality-research.template.json.

La investigación debe recopilar, cuando existan fuentes utilizables:

- Límite municipal y municipio/provincia de pertenencia.
- Nombre oficial y códigos territoriales; no asignar códigos por intuición.
- Consejos populares, distritos u otras divisiones oficiales aplicables.
- Localidades, barrios y repartos, manteniendo claro el tipo de cada entidad.
- Calles, avenidas, carreteras, intersecciones y conexiones.
- Manzanas y huellas de edificios, cuando la fuente y su licencia lo permitan.
- Parques, plazas, ríos, costa, espacios públicos, instalaciones y puntos de interés.
- Rutas, paradas y terminales de transporte relevantes para la conectividad del juego.
- Variantes de nombres, nombres populares y diferencias entre fuentes.

Cada afirmación territorial importante debe enlazar a una fuente y registrar fecha, cobertura, licencia/condiciones de uso y nivel de confianza. La proximidad geográfica no demuestra por sí sola que un barrio pertenezca a un consejo popular.

## 2. Puerta de aprobación de investigación

El estado research_status debe cambiar a ready_for_implementation solo cuando:

- La identidad y el municipio padre estén corroborados.
- La estructura administrativa conocida esté documentada y tipificada correctamente.
- Los datos geográficos necesarios para el alcance inicial tengan fuentes identificadas.
- Las contradicciones y vacíos estén registrados.
- Las restricciones de licencia estén revisadas para los datos que se van a integrar.
- Exista un plan de sectores y un inventario claro de lo que se implementará y lo que queda fuera.

Los vacíos no bloqueantes pueden permanecer documentados. Un límite municipal dudoso, una pertenencia territorial sin prueba o una fuente sin permiso de uso no pueden tratarse como hechos confirmados.

## 3. Implementación

La implementación se divide en sectores para permitir carga y descarga progresiva en móviles. Cada sector debe apuntar a los registros geográficos y a los datos fuente que justifican su trazado.

La estilización 3D puede simplificar polígonos, fachadas y objetos para ahorrar memoria, pero no debe inventar la distribución de calles, manzanas ni relaciones espaciales que el proyecto pretende reproducir. Las simplificaciones deben registrarse.

No se marca un municipio como implementado por tener solo una escena visual o una captura. Debe existir un build o commit identificable y un inventario de elementos construidos.

## 4. Auditoría posterior obligatoria

La auditoría se realiza después de completar el alcance de implementación y compara dos versiones identificables:

- Snapshot de los datos de referencia utilizados.
- Commit/build exacto de la versión del municipio en el juego.

La revisión cubre como mínimo:

- Jerarquía y límites administrativos.
- Ubicación, continuidad y conectividad de calles.
- Cruces, trazados y orientación de manzanas.
- Huellas de edificios, parques, agua y puntos de interés incluidos.
- Conexiones de transporte implementadas.
- Omisiones, desplazamientos, duplicados y elementos añadidos sin evidencia.
- Atribuciones y licencias de los datos y recursos.

Cada comparación debe guardar el área evaluada, fuente y fecha, método, tolerancia utilizada y resultado. Las tolerancias geométricas se fijarán según la resolución, precisión y escala de la fuente; no se inventará un umbral universal para datos con calidades diferentes.

Cada discrepancia registra ubicación o entidad afectada, severidad, evidencia, corrección requerida y estado. Una discrepancia crítica o alta sin resolver impide aprobar el municipio.

## 5. Criterios para aprobar

La auditoría solo puede pasar cuando:

- La jerarquía municipal coincide con la evidencia aceptada.
- Todas las áreas del alcance fueron comparadas.
- No quedan discrepancias críticas o altas abiertas.
- Las discrepancias menores restantes están justificadas y registradas.
- Las fuentes y licencias están trazadas.
- El build auditado coincide con el commit/build indicado en el expediente.

Después de corregir un error se repite la comparación del área afectada y de cualquier sector conectado que pueda haber cambiado. El estado approval_status solo puede ser approved si audit_status es passed.

## 6. Estados controlados

- research_status: not_started, registered, in_progress, ready_for_implementation, blocked.
- implementation_status: not_started, in_progress, completed.
- audit_status: not_started, in_progress, passed, failed.
- approval_status: not_approved, approved.

No se permite implementation_status distinto de not_started si la investigación no está ready_for_implementation. No se permite audit_status passed si la implementación no está completed. No se permite aprobar sin auditoría passed.

## 7. Primera aplicación

Boyeros se utilizará como municipio piloto después de verificar sus fuentes y su jerarquía interna. Fontanar, Wajay, Abel Santamaría, El Chico y otros nombres se estudiarán como posibles localidades/repartos u otras entidades documentadas; no se colocarán al mismo nivel que el municipio Boyeros sin evidencia administrativa que lo justifique.