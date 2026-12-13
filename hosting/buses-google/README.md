# Despliegue del mapa de buses de Mi Refugio

El mapa se aloja en GitHub Pages; Cloud Run solo sirve posiciones y llegadas. Usar un proyecto autorizado de Mi Refugio con facturación ya habilitada o aprobada. No tocar el proyecto de reservas. Antes de enlazar el servicio, verificar ambas rutas de datos y la PWA en un navegador sin sesión.

## Freno de uso aprobado

- Umbral de pausa: **1.600.000 peticiones al mes**, el **80 %** de 2.000.000. Considerar también el uso de otros servicios de Cloud Run en la misma cuenta de facturación. Si el tramo gratuito se comparte, reservar margen adicional.
- Contar peticiones de ambos endpoints de forma centralizada durante el mes de facturación. No usar un contador local al navegador o a una instancia. Mantener el directo deshabilitado hasta que se configure y pruebe una lectura central de uso y el mecanismo de corte.
- Antes de alcanzar el umbral, publicar el estado de pausa para que la PWA deje de pedir posiciones y llegadas. Al alcanzar el límite no basta con devolver una respuesta de error desde Cloud Run: pausar también la exposición pública del servicio, mediante un control independiente. Mantener disponible «Abrir mapa oficial» y mostrar «Directo temporalmente pausado». Comprobar la vuelta a servicio al reiniciar el mes.
- Facturación por petición, cero instancias mínimas y consultas del GPS cada 10 segundos solo con el mapa visible. Los costes de cómputo, tráfico y otros productos no están limitados por el contador de peticiones. El freno es por uso, no una garantía monetaria de 0 €.
