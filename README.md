# RUMBO 3D

Aplicación web progresiva de RUMBO 3D. Este paquete conserva la aplicación y sus funciones existentes, incorpora soporte PWA: la instalación se inicia desde el menú del navegador o desde la opción del sistema operativo.

## Publicación
Sube todo el contenido de esta carpeta a un servidor **HTTPS**. No requiere compilación.

| Archivo | Función |
|---|---|
| `index.html` | Aplicación |
| `sw.js` | Caché (cambia `VERSION` en cada publicación) |
| `manifest.webmanifest`, `icons/` | Instalación PWA |

## Android WebView (AppCreator24)
- Activa en la app el permiso de ubicación y JavaScript.
- Si el WebView no tiene voz propia, se usa audio en línea de Google Translate. Es un servicio no oficial: necesita internet y puede cambiar sin aviso.

## Límites
Mapas, rutas y búsqueda usan servicios de terceros y requieren conexión. Antes de salir se precarga el recorrido; en rutas muy largas el resto se carga durante el viaje.

## Funcionamiento sin conexión

El service worker precarga la interfaz y algunos recursos externos, y guarda en caché recursos GET que se visitan mientras hay conexión. Si se pierde Internet, la aplicación puede abrir el shell y utilizar los recursos que ya estén almacenados.

**Límites del modo sin conexión:** los mapas base, imágenes satelitales, teselas, rutas, geocodificación, búsqueda con IA y otros servicios de terceros pueden requerir conexión y no se garantizan sin Internet. La herramienta «Mapas sin conexión» de RUMBO 3D es independiente y permite guardar/exportar las instantáneas vectoriales que admite la aplicación.

## Actualizaciones

Al publicar una versión nueva, reemplaza los archivos del servidor manteniendo las rutas. El service worker usa una versión de caché propia; cuando cambie el contenido de la aplicación, incrementa el identificador `VERSION` de `sw.js` para que los clientes creen una caché nueva y retiren la anterior.

## Requisitos y notas

- El service worker y la instalación PWA requieren HTTPS o `localhost`; abrir `index.html` mediante `file://` no es suficiente.
- Deben publicarse juntos `index.html`, `manifest.webmanifest`, `sw.js` y la carpeta `icons`.
- La instalación no equivale a una aplicación nativa y no convierte automáticamente en locales los servicios externos.
- No se requiere compilar ni instalar dependencias para publicar este paquete.

