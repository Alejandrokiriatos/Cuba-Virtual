# Wajay — prototipo visual low-poly 3D

## Objetivo

Representar Wajay como un pequeño mundo urbano de videojuego, con una estética tropical low-poly inspirada en juegos de vida y construcción de ciudades. La meta es que el conjunto se sienta como un barrio cubano reconocible, no reproducir cada vivienda con exactitud arquitectónica.

## Elementos implementados

- Cámara 3D oblicua con órbita y zoom táctiles.
- Calles generadas a partir de vías OSM, con aceras claras y marcas discontinuas en las vías más anchas.
- Edificios extruidos desde huellas OSM, con alturas aproximadas cuando no hay alturas documentadas.
- Fachadas de paleta cálida, ventanas, puertas y balcones ilustrativos.
- Depósitos de agua ilustrativos en algunas azoteas.
- Palmeras low-poly reutilizadas mediante instancias, limitadas a 220.
- Alumbrado urbano low-poly instanciado, limitado a 48 postes.
- Áreas verdes, agua y vegetación ilustrativa.
- Etiquetas flotantes para nombres de calles y algunos comercios/servicios con nombre presentes en OSM.
- Marcadores para Wajay y el apeadero.

## Datos, licencias y límites

- Fuente geográfica: OpenStreetMap vía Overpass API.
- Atribución: Datos © colaboradores de OpenStreetMap, licencia ODbL. La atribución se muestra en la interfaz.
- La consulta se limita al BBOX de demostración: sur 22.9985, oeste -82.4305, norte 23.0077, este -82.4195.
- Este rectángulo es un encuadre de prueba, no el límite administrativo verificado del Consejo Popular Wajay.
- La cobertura y exactitud de OSM varían. La ausencia de una geometría en la consulta no significa que el elemento no exista en el barrio.
- Alturas, balcones, depósitos, aceras, marcas viales, farolas y parte de la vegetación son decisiones de representación estilizada; no deben interpretarse como levantamiento físico.
- El prototipo no pretende ser una réplica exacta casa por casa ni un inventario de mobiliario urbano.
- Sigue necesitando conexión para descargar Three.js, OrbitControls y la consulta Overpass. No es todavía un paquete offline.

## Cómo probarlo

1. Abrir `index.html` en Chrome con conexión.
2. Esperar a que carguen el motor 3D y las geometrías.
3. Arrastrar con un dedo para girar la cámara; usar dos dedos para acercar/alejar.
4. Usar los controles para ocultar/mostrar casas, calles y zonas verdes.

## Comprobaciones realizadas

- Se volvió a descargar el HTML desde la rama `main` después de cada integración.
- El bloque JavaScript principal se compiló mediante el constructor de funciones de JavaScript (`new Function`) sin errores de sintaxis.
- Se verificó estáticamente la presencia de las funciones de aceras, balcones, depósitos, farolas, etiquetas de puntos de interés y marcas viales.
- No se ha ejecutado todavía en un navegador Android real ni se ha realizado una captura de pantalla del render final.
- No se ha medido FPS, memoria ni consumo de batería en el Tecno del usuario.

## Estado

`visual_prototype_in_progress_not_approved`. Hay mejoras visuales y optimizaciones iniciales, pero falta validar la escena renderizada en Android, revisar la distribución urbana contra referencias locales y preparar un paquete offline.
