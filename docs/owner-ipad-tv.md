# Mi Refugio TV personal (iPad) — preparación, no publicación

Entrada prevista: /owner-ipad-tv.html, separada del modo TV y PWA de huéspedes.
No contiene la clave: se introduce manualmente o mediante el fragmento privado
#ownerToken=... (se retira de la barra inmediatamente). El token sólo viaja por HTTPS
POST al endpoint de reservas; nunca en el query, logs, almacenamiento local o repo.
El iPad presenta únicamente los datos mínimos de TV de la estancia actual.
Al ocultar la pestaña se elimina la información visible y se vuelve a consultar al
regresar; al cerrar la página se pierde la clave. Puede añadirse a inicio en Safari,
sin prometer persistencia de autenticación ni modo offline.

Requiere backend coordinado con el cambio owner-tv/CODETEST en la rama
feature/ipad-owner-tv del repositorio privado. No desplegar el snapshot viejo del
backend: aplicar los cambios aditivos sobre la revisión remota vigente, preservando
modo tv, guest API, extras, ROAT y todos los nuevos modos. Aprobar publicación
independientemente. Configurar TV_OWNER_TOKEN con 32 bytes aleatorios hexadecimales
en Script Properties exclusivamente mediante la interfaz privada de Apps Script;
no introducirlo en repositorios, terminales/logs, mensajes públicos ni tests.
Validar primero con token inválido; luego con token de prueba y reservas ficticias.
Sin token correcto el endpoint no responde datos privados.

Mobilitat: sólo enlaces de fuente oficial; no iframe ni scraping. Snapshot opcional
OWNER_TRAFFIC_SNAPSHOT_JSON, de uso personal y con datos autorizados. Si no está
configurado o es antiguo se informa de que no hay dato directo. La hora se atribuye
a captura, nunca presentada como dato en tiempo real. No copiar datos sin autorización.

Prueba local: node tests/owner-ipad-tv.test.cjs (DOM simulado, sin tráfico remoto),
node --check owner-ipad-tv.js. Pendiente comprobar Safari/iPad real tras publicación.
