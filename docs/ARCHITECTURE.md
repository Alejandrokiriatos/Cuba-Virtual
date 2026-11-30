# Arquitectura inicial

## Componentes
- PWA: instalación, interfaz, caché, gestión de descargas y conexión.
- Cliente 3D: renderizado, cámara, controles, streaming de zonas y LOD.
- Backend: autenticación, API, sesiones, reglas del mundo y WebSocket.
- Persistencia: cuentas, personajes, inventarios, economía, propiedades y estado de zonas.
- Datos geográficos: jerarquía territorial, geometrías, atributos y fuentes.
- CDN/almacenamiento de objetos: paquetes de zonas, texturas y modelos.

## Zonas y streaming
Cada zona tendrá un identificador estable, límites espaciales, dependencias, versión y manifiesto de recursos. El cliente descargará/cachéará paquetes y solo mantendrá activos los sectores cercanos. El servidor coordinará presencia y transiciones entre zonas.

## Diseño para escala nacional
No codificar municipios o provincias directamente en la lógica del juego. El contenido territorial se leerá desde datos versionados. La estructura debe admitir nuevas provincias sin cambios en el motor.

## Seguridad
El servidor valida posición, dinero, inventario, transacciones y propiedad. El cliente nunca será autoridad para operaciones económicas.

## Decisiones pendientes
- Motor 3D definitivo y estrategia de renderizado.
- Framework de servidor y modelo de salas/zonas.
- Base de datos espacial y formato de paquetes.
- Hosting, CDN, observabilidad y costes.
- Estrategia de identidad y protección contra trampas.
