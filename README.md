# Sala de Enlaces

Aplicación web para consultar el horario de la sala, enviar reservas y reportar fallas.

## Notificaciones

La campanita muestra cambios de estado o respuesta en las reservas y recordatorios el día anterior y el mismo día de las reservas aprobadas.

Se puede activar el permiso del navegador desde el panel de notificaciones para recibir avisos del dispositivo cuando se detecten aprobaciones, rechazos u otros cambios. La aplicación debe permanecer abierta, visible y conectada; estos avisos no son push y no llegan con la aplicación cerrada. La campanita sigue disponible si no se concede el permiso.

Los avisos se guardan en este navegador y dispositivo, asociados al nombre ingresado, y no se sincronizan entre dispositivos. El nombre ingresado no verifica la identidad de la persona.

## Solicitudes sin conexión

Si el servidor no responde, se puede ingresar a la aplicación. Las reservas y los reportes se guardan en este dispositivo y se envían automáticamente cuando vuelve la conexión. Mientras estén pendientes de envío, no están registradas ni confirmadas por el servidor.

Al sincronizarse, el servidor valida nuevamente el horario. Si otra solicitud ocupó el bloque o los datos ya no son válidos, la solicitud puede ser rechazada y la aplicación mostrará el motivo. La cola depende del almacenamiento del navegador: no se comparte entre dispositivos y se puede perder si se borran los datos del sitio. El nombre ingresado no verifica la identidad de la persona.
