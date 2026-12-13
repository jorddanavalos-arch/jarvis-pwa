# GESTOR JARVIS — Terminal Táctica PWA de Cartera y Cobros

Aplicación Web Progresiva (*Offline-First*) para gestión de cartera en campo, control 180, expedientes tácticos, importación/exportación Excel y sincronización con Google Sheets.

El panel calcula comisión por puntos a partir de la eficiencia de las últimas cuatro semanas, el pase 120 y los regresos. Los montos se pueden capturar manualmente o importar desde Excel.

## Archivos en la raíz del repositorio (`/`)

Estos archivos deben quedar juntos en el nivel principal del repositorio (sin subcarpetas):

1. `index.html` — Aplicación completa (interfaz, IndexedDB, motor Excel y lógica).
2. `manifest.json` — Configuración de identidad, ícono y modo pantalla completa de la PWA.
3. `sw.js` — Service Worker para funcionamiento 100% sin conexión a internet.
4. `icon.svg` — Ícono accesible para el manifiesto PWA.
5. `README.md` — Documentación del repositorio.

> **Nota:** El archivo `Code.gs` **no** necesita ejecutarse en GitHub Pages; ese código se pega en **Google Sheets → Extensiones → Apps Script**.

## Orden de despliegue paso a paso

1. **Crear repositorio en GitHub:** Crea un repositorio nuevo (por ejemplo `jarvis-pwa`) con la opción *Add a README file* desmarcada.
2. **Subir los archivos:** Haz clic en *uploading an existing file* y arrastra `index.html`, `manifest.json`, `sw.js`, `icon.svg` y `README.md` juntos. Confirma con *Commit changes*.
3. **Activar GitHub Pages:** Ve a **Settings → Pages**, selecciona **Deploy from a branch**, elige la rama `main` y carpeta `/ (root)`, y presiona **Save**.
4. **Abrir e instalar en el teléfono:** Espera 1–2 minutos a que aparezca la URL HTTPS (`https://tu-usuario.github.io/jarvis-pwa/`), ábrela en Chrome o Safari y toca **⬇ INSTALAR APP**. En iOS, usa **Compartir → Añadir a pantalla de inicio**.