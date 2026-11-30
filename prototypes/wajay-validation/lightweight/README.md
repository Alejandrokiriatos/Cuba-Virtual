# Wajay Ligero — prototipo de presupuesto reducido

## Propósito
Primera variante visual para perseguir un paquete de Wajay entre 20 y 35 MB (meta inicial inferior a 60 MB). Es una escena 2.5D isométrica procedural dibujada en Canvas 2D: no descarga motor, modelos, texturas ni mapas externos y funciona sin conexión una vez guardado el HTML.

## Decisiones de reducción
- Una única página HTML/CSS/JavaScript; no hay bibliotecas externas ni archivos de textura.
- Edificios, ventanas, tejados, árboles, palmeras, calles y mobiliario se dibujan con primitivas reutilizadas.
- Variación por paletas y semillas deterministas en lugar de cientos de modelos únicos.
- Cámara desplazable y zoom táctil para Android.
- Límite de resolución interna a 1.5× DPR para moderar memoria y carga de GPU.

## Alcance y honestidad geográfica
Esta entrega es una maqueta visual de presupuesto: la cuadrícula urbana y la distribución de edificios son ilustrativas, no una reproducción geográfica de las calles o parcelas reales de Wajay. El expediente territorial existente sigue marcando límites de cobertura y fronteras administrativas no verificadas. No debe presentarse como mapa fiel ni como municipio auditado.

## Tamaño
El HTML es deliberadamente pequeño, pero eso NO equivale al tamaño de un paquete completo de juego. El objetivo de 20–35 MB contempla posteriormente datos geográficos comprimidos, recursos de interfaz, audio mínimo y runtime empaquetado. El tamaño final sólo puede afirmarse después de generar y medir el paquete de distribución.

## Controles
Arrastrar para desplazar; pellizcar o usar + / − para zoom; botón ⌖ para restablecer cámara.

## Estado
Primera versión ligera de apariencia y presupuesto. Pendiente de la comprobación final solicitada: sintaxis, carga offline, renderizado real, dimensiones/tamaño de archivos y auditoría visual. No se han medido FPS ni memoria en un teléfono Android físico.
