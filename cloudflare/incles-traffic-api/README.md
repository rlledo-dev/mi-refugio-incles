# incles-traffic-api (independiente)
Estado: preparado, NO desplegado ni conectado a la PWA. No realiza ninguna consulta externa. /health responde 200; /api/traffic devuelve 503 hasta una implementación autorizada. CORS restringido a https://rlledo-dev.github.io. No utiliza los servicios de autobuses ni Synology.

## Pendiente antes de habilitar
- Autorización previa escrita del titular para reutilizar la imagen de Incles, cartografía, incidencias, datos de recorrido y previsiones; condiciones de atribución, frecuencia y licencia del proveedor cartográfico.
- El mapa de la portada usa Google Maps. No reutilizar la clave del sitio. Verificar un embed oficialmente permitido y URL/configuración documentada para tráfico por defecto y nieve como alternativa, o implementar una capa propia con licencia. No usar iframes no autorizados.
- Confirmar frecuencia y contrato de datos con Mobilitat. La tabla de recorridos muestra mediciones a/desde Km 0, distancia, minutos y antigüedad. No hay recorrido directo al apartamento ni retraso/tiempo habitual separado. No sumar/restar kilómetros o tiempos sin geometría y sentidos validados.
- La página de previsiones publica periodos, afluencia y franjas horarias, no estimaciones de duración por trayecto.
- En la cuenta Cloudflare que contiene incles-buses-api, desplegar únicamente este Worker, con dominio propio o workers.dev habilitado explícitamente si se requiere, comprobar CORS y estado. No cambiar autobuses.
- Activar cámara con origen autorizado, carga al abrir la tarjeta y actualización según frecuencia permitida. Añadir selector de mapa con tráfico inicial, nieve opcional. Conservar enlaces oficiales como fallback.
- Validar móvil/escritorio y ES/EN/FR/CA antes de activar. 
