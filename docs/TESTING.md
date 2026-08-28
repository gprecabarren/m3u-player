# Cómo probar Neko IPTV

## 1. Prototipo actual en PC

1. Ejecuta `npm install` y luego `npm run dev`.
2. Abre `http://localhost:3000/` para probar el portal web.
3. Abre `http://localhost:3000/tv` en otra pestaña para simular el televisor.
4. En la TV, pulsa **Simular TV vinculada**. Después usa las flechas, `Enter` y `Backspace`.
5. En el portal, agrega una URL M3U de prueba o datos separados. Esta versión guarda el formulario solo en el navegador y no descarga la lista.

El QR es real y apunta al portal con un código de emparejamiento. Mientras la app sea local, un teléfono no podrá completar una sincronización real: para eso el portal y la API deben desplegarse en una URL HTTPS accesible desde ambos dispositivos.

## 2. Prueba visual como televisor

En Chrome abre DevTools, cambia el viewport a `1920 × 1080`, usa zoom al 100 % y navega sin mouse. También conviene probar `1280 × 720`. Esta prueba detecta problemas de foco, lectura a distancia y overscan, pero no reemplaza el motor web ni el reproductor multimedia de cada marca.

## 3. Samsung Tizen

La primera matriz recomendada es Tizen 5.5 (modelos 2020) en adelante. Samsung usa motores que van desde Chromium 69 en 2020 hasta versiones mucho más recientes; por eso no conviene prometer modelos 2015–2019 en la primera publicación.

Flujo posterior:

1. Instalar Tizen Studio y la extensión TV.
2. Crear certificados Samsung de autor y distribuidor.
3. Generar el build estático de `apps/tv` y copiarlo al envoltorio `platforms/samsung-tizen`.
4. Empaquetar un `.wgt` firmado.
5. Probar primero en perfiles 2020 y reciente, y luego en un televisor real en modo desarrollador.
6. Verificar HLS, cambio rápido de canal, teclas Back/Play/Pause, suspensión, memoria y recuperación de red.

El manifiesto incluido es una base y todavía no produce un paquete publicable.

## 4. LG webOS

La primera matriz recomendada es webOS 5.x (modelos 2020) en adelante. El simulador moderno cubre principalmente webOS TV 22+; para versiones anteriores se usa el emulador legado o, preferiblemente, un televisor físico con la app Developer Mode.

Flujo posterior:

1. Instalar webOS Studio o webOS CLI.
2. Generar el mismo build estático del cliente TV.
3. Copiarlo al envoltorio `platforms/lg-webos`.
4. Empaquetar un `.ipk`.
5. Instalarlo en simulador y en un televisor registrado con Developer Mode.
6. Repetir las pruebas de codecs, HLS, memoria, tecla Back, reconexión, EPG y tiempo de arranque.

## Matriz mínima antes de publicar

| Plataforma | Versión base | Versión reciente | Dispositivo físico |
|---|---:|---:|---|
| Samsung | Tizen 5.5 / 2020 | Tizen 9 o 10 | Al menos 1 TV 2020–2021 y 1 reciente |
| LG | webOS 5.x / 2020 | webOS TV 25 o 26 | Al menos 1 TV 2020–2021 y 1 reciente |

Los simuladores no reproducen todos los codecs y protocolos exactamente igual. La aprobación de tienda exige validar contenido de prueba legal y formatos compatibles en hardware real.
