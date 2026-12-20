# GESTOR JARVIS — Terminal Táctica PWA de Cartera y Cobros

Aplicación Web Progresiva (*Offline-First*) para gestión de cartera en campo, control 180, expedientes tácticos, importación/exportación Excel y sincronización con Google Sheets.

El panel calcula comisión por puntos a partir de la eficiencia de las últimas cuatro semanas, el pase 120 y los regresos. Los montos se pueden capturar manualmente o importar desde Excel.

## Archivos en la raíz del repositorio (`/`)

Estos archivos y carpetas deben quedar juntos en el nivel principal del repositorio:

1. `index.html` — Aplicación completa (interfaz, IndexedDB, motor Excel y lógica).
2. `manifest.webmanifest` — Nombre, iconos, colores y comportamiento de instalación de la PWA.
3. `sw.js` — Service Worker para funcionamiento 100% sin conexión a internet.
4. `icon.svg`, `icon-192.png` y `icon-512.png` — Iconos de la aplicación.
5. `assets/tailwind.css` y `assets/xlsx.full.min.js` — Dependencias web empaquetadas localmente.
6. `README.md` — Documentación del repositorio.

> **Nota:** El archivo `Code.gs` **no** necesita ejecutarse en GitHub Pages; ese código se pega en **Google Sheets → Extensiones → Apps Script**.
>
> La librería de Excel local es el fork mantenido `@keep-lts/xlsx`; sus avisos de licencia están en `assets/xlsx.LICENSE.txt` y `assets/xlsx.NOTICE.txt`.

## Uso local

Para compilar las dependencias y activar la instalación y el modo sin conexión:

```bash
npm ci
npm run build
python3 -m http.server 8000
```

Abre `http://localhost:8000` en el navegador. No se requieren CDN al ejecutar la app. Abrir `index.html` directamente como `file://` no permite registrar el Service Worker.

## Orden de despliegue paso a paso

1. **Crear repositorio en GitHub:** Crea un repositorio nuevo (por ejemplo `jarvis-pwa`) con la opción *Add a README file* desmarcada.
2. **Compilar y subir los archivos:** Ejecuta `npm ci` y `npm run build`, luego sube el contenido del repositorio, incluyendo `assets/` y los tres iconos. Confirma con *Commit changes*.
3. **Activar GitHub Pages:** Ve a **Settings → Pages**, selecciona **Deploy from a branch**, elige la rama `main` y carpeta `/ (root)`, y presiona **Save**.
4. **Abrir e instalar en el teléfono:** Espera 1–2 minutos a que aparezca la URL HTTPS (`https://tu-usuario.github.io/jarvis-pwa/`), ábrela en Chrome o Safari y toca **⬇ INSTALAR APP**. En iOS, usa **Compartir → Añadir a pantalla de inicio**.
