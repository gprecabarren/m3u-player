# Neko IPTV

Prototipo de un reproductor de listas M3U para televisores Samsung y LG. Neko IPTV no suministra canales, listas ni contenido: el usuario debe utilizar fuentes propias y autorizadas.

## Superficies separadas

- `http://localhost:3000/`: portal web responsive para iniciar sesión, vincular televisores, configurar listas, EPG y preferencias.
- `http://localhost:3000/tv`: prototipo de la app para televisión, navegable con flechas, Enter y Retroceso.
- `platforms/samsung-tizen`: envoltorio y manifiesto inicial para el futuro paquete `.wgt`.
- `platforms/lg-webos`: envoltorio y manifiesto inicial para el futuro paquete `.ipk`.

## Ejecutar el prototipo

```bash
npm install
npm run dev
```

Abre primero el portal y luego la ruta `/tv`. En la pantalla de TV selecciona **Simular TV vinculada** para recorrer el inicio, canales, vista previa, EPG y ajustes.

## Estado

Esta primera entrega implementa el diseño y el flujo de demostración. Las credenciales M3U se guardan únicamente en `localStorage` para facilitar las pruebas locales; todavía no existe autenticación, pago ni sincronización real entre dos dispositivos. El esquema D1 incluido modela cuentas, televisores, emparejamientos de un solo uso, listas cifradas y preferencias para la siguiente etapa.

Consulta [docs/TESTING.md](docs/TESTING.md) y [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
