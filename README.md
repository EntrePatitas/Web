# Página Web - EntrePatitas

Landing page de EntrePatitas, aplicación para reportar perros y gatos perdidos, encontrados y vistos en San Fernando.

- **Descarga:** los botones «Descargar» bajan el APK de la última versión publicada en [Releases de EntrePatitas/App](https://github.com/EntrePatitas/App/releases/latest). Para publicar una versión nueva basta con crear otro release con un archivo llamado `entrepatitas.apk`; la página no necesita cambios.
- **Eliminar cuenta:** `eliminar-cuenta.html` permite iniciar sesión (correo o Google) y borrar la cuenta con la Edge Function `eliminar-cuenta` de Supabase. Se borran la cuenta, los reportes, las fotos, las coincidencias, los chats, las denuncias y los dispositivos.
- **Páginas legales y de contacto:** `privacidad.html`, `terminos.html` y `contacto.html` son páginas estáticas (sin JavaScript). El correo de contacto es entrepatitas2411@gmail.com.
- **Diseño:** usa el diseño nuevo de la app (Material 3, identidad «Umbral»): mismos colores, botones tipo píldora, íconos Material Symbols Rounded y marcadores del mapa. Las pantallas de «Mírala por dentro» son capturas reales de la versión 1.0.0, con fotos de mascotas del equipo (Mimi, Micho y Sofía), y la sección de coincidencias es un carrusel con las tres (Mimi 99 %, Micho 92 % y Sofía 77 %); los puntos de cada rasgo salen de la misma función de la base de datos que usa la app (`componentes_puntaje`). El carrusel no avanza solo, se maneja con flechas, puntos, teclado o deslizando. El crédito del mapa (OpenStreetMap) está en el pie.
- La página está pensada primero para celular (probada en 360, 390 y 768 px de ancho). Los datos de las pantallas de ejemplo son ficticios.

## Ver la página

Publicada en https://entrepatitas.github.io/Web/. Para verla en local, abrir `index.html` en el navegador (no requiere instalación). El inicio de sesión con Google de `eliminar-cuenta.html` solo funciona desde la página publicada o desde `http://localhost:5500`, que son las direcciones autorizadas en Supabase.

## Organización (MVC)

| Carpeta | Responsabilidad |
|---|---|
| `app/modelos` | Textos, datos y estado. No conocen el HTML. |
| `app/vistas` | Convierten los datos en HTML. No guardan datos. |
| `app/controladores` | Responden a la persona y conectan modelos con vistas. |
| `recursos` | Estilos, imágenes y tipografías. |

- `index.html`: estructura base y carga de archivos.
- `app/principal.js`: punto de entrada.
- `app/controladores/pagina.js`: define el **orden de las secciones**.
- `eliminar-cuenta.html` y `app/cuenta/`: página para eliminar la cuenta (modelo, vista y controlador propios).
- `app/modelos/sitio.js`: la mayoría de los textos.

## Tipografías

Archivo y Atkinson Hyperlegible, ambas con licencia SIL Open Font License.
