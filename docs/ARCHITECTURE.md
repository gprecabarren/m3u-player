# Arquitectura propuesta

## Productos

1. **Portal web**: cuenta, inicio de sesión, prueba de 7 días, pago anual, dispositivos, listas, EPG, perfiles y preferencias.
2. **Cliente TV compartido**: interfaz 10-foot, foco con control remoto, catálogo, reproductor, EPG, favoritos y caché local.
3. **Adaptador Samsung**: manifiesto, ciclo de vida Tizen, teclas del control y APIs multimedia específicas.
4. **Adaptador LG**: manifiesto, ciclo de vida webOS, teclas del control y APIs multimedia específicas.
5. **Backend**: emparejamientos QR de un solo uso, autenticación, configuraciones, licencias y sincronización.

Samsung y LG pueden compartir la mayor parte del cliente TV, pero no deben compartir ciegamente la capa de reproducción. Cada marca necesita un adaptador para codecs, estados de la app, reproducción nativa, teclas y empaquetado.

## Flujo de emparejamiento

1. La TV crea un `device_id`, un secreto local y una sesión temporal.
2. La API responde con un token aleatorio, código corto y vencimiento de pocos minutos.
3. El QR contiene la URL HTTPS del portal y el token; no contiene MAC, contraseña ni Device Key.
4. El usuario inicia sesión en el teléfono o PC y confirma el televisor mostrado.
5. La API enlaza la cuenta con el dispositivo e invalida el token.
6. La TV consulta hasta recibir la confirmación, guarda un token de dispositivo y descarga la configuración.
7. En los siguientes arranques muestra un estado breve de sincronización, pero conserva la última configuración local para no bloquear la reproducción si el backend está temporalmente caído.

## Cloudflare o Supabase

La opción inicial recomendada es Cloudflare:

- Workers para API, QR, licencias y webhooks de pago.
- D1 para cuentas, dispositivos, pruebas, suscripciones, listas cifradas y preferencias.
- R2 para cachés grandes de EPG procesado; no para redistribuir streams.
- Cron/Queues para renovar y normalizar EPG sin bloquear a la TV.
- Turnstile para proteger formularios públicos.
- Un proveedor de identidad o implementación OAuth/OIDC y un proveedor de correo para magic links.

Supabase es útil si se quiere acelerar Auth (magic link, OTP, Google/Apple) y trabajar con Postgres/RLS. No es obligatorio para el MVP y sumar Cloudflare + Supabase crea dos paneles, dos facturaciones y más superficie operativa. Una decisión razonable es empezar Cloudflare-only y reevaluar Supabase cuando el flujo de autenticación esté definido; otra alternativa pragmática es Supabase Auth + Postgres y Cloudflare solo para frontend, proxy y caché.

Las URLs M3U suelen contener usuario y contraseña. En producción deben cifrarse en el servidor con una clave fuera de D1, nunca registrarse en logs y nunca devolverse al portal o TV salvo cuando sea estrictamente necesario. El esquema actual reserva campos cifrados e IV.

## Cuenta Cloudflare

No hace falta crear otra cuenta solo porque ya existan dos proyectos. Los proyectos están aislados en configuración y despliegue, pero comparten la facturación y varios límites a nivel de cuenta. Conviene crear un proyecto y recursos separados para Neko, con nombres y tokens propios. Una segunda cuenta solo aporta valor si se necesita separación legal/contable, equipos distintos o aislamiento estricto de límites y permisos.
