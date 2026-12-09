# Estructura del Proyecto

---

## 📁 Estructura de Carpetas

```
public/              // Archivos que se sirven tal cual (logo, imagen para redes, robots.txt)
src/
├── assets/          // Imágenes, iconos y fuentes (Nunito y Fredoka, autoalojadas)
├── components/      // Componentes reutilizables (tarjetas, filtros, galería, medidores...)
├── context/         // Estado compartido: razas de la API y favoritos
├── css/             // Estilos; mejoras.css y fuentes.css son globales, el resto por página
├── hooks/           // Carga de datos, filtrado y paginación, título de cada página...
├── layouts/         // Estructura común: cabecera, contenido y pie
├── pages/           // Páginas: Inicio, ListaRazas, Raza, Personalidad, Favoritos y Error
├── router/          // Rutas con createBrowserRouter
└── utils/           // Traducciones de la API, conversión de unidades y configuración de filtros
```

---

## 🚀 Rutas

Se utiliza **`createBrowserRouter`** (React Router 7). Todas las páginas se cargan bajo demanda (`lazy` + `Suspense`)
dentro del layout `Principal`, que además vuelve arriba al cambiar de página (`ScrollRestoration`).

| Ruta          | Página         | Descripción                                                                  |
|---------------|----------------|------------------------------------------------------------------------------|
| `/`           | `Inicio`       | Portada con buscador, accesos, raza del día y razas por grupo.               |
| `/razas`      | `ListaRazas`   | Lista con buscador, atajos, panel de filtros y paginación. Admite `?nombre=` y `?grupo=`. |
| `/razas/:id`  | `Raza`         | Ficha de una raza. Su `loader` (`GetDataRaza`) da error 404 si no existe.    |
| `/test`       | `Personalidad` | Test de 10 preguntas que recomienda una raza con su % de afinidad.           |
| `/favoritos`  | `Favoritos`    | Razas guardadas en este navegador.                                           |
| cualquier otra| `Error`        | Página de error en español (404 o fallo de la API).                          |

---

## 🧩 Datos y estado

- **API de razas**: `https://v1-3k26ucvzka-uc.a.run.app` (se puede cambiar con `VITE_RAZAS_API_URL` en un `.env`).
  `GetRazas.jsx` la pide una sola vez por visita y comparte el resultado.
- **`RazasC`**: contexto con `{razas, loading, error}` para todas las páginas.
- **`FavoritosC`**: favoritos en `localStorage` (`lawebdelperro:favoritos`), sincronizados entre pestañas.
- **Tema claro/oscuro**: en `localStorage` (`lawebdelperro:tema`); si no hay preferencia guardada se usa la del sistema.
- **Filtros**: la lógica está en `hooks/UseListaPaginada.jsx` y los textos y opciones en `utils/filtros.js`.
- **Traducciones**: los valores en inglés de la API (grupos, rasgos, tipos de pelo) se traducen en
  `utils/traducciones.js`. Las descripciones largas siguen en inglés porque la API solo las da así.

---

## 🎨 Estilo

- Identidad: azul `rgb(47, 140, 186)`, acento amarillo `#ffbf47`, Nunito para el texto y Fredoka para los títulos.
- `css/mejoras.css` contiene los estilos globales (botones, tipografía, puntuaciones). Sus selectores empiezan por
  `body` para ganar a los estilos de cada página, que se cargan después.
- Todas las páginas tienen modo oscuro y versión para móvil.

---

## 🔎 SEO y redes

- `index.html` incluye descripción, `canonical` y etiquetas Open Graph y Twitter con la imagen
  `public/og-imagen.jpg` (1200×630) para la vista previa al compartir.
- `hooks/UseMetaPagina.jsx` cambia el título y la descripción de cada página (por ejemplo, el nombre de la raza en
  su ficha).

---

## 🕓 Historia del proyecto

1. Primera versión con React, Vite, Firebase (login, perfiles y favoritos en Firestore) y formulario de contacto.
2. **2026**: la base de datos de Firebase dejó de funcionar y la web pasó a ser **estática**: se quitaron el login,
   los perfiles y el contacto, y los favoritos se guardan en el navegador.
3. Nueva API de razas, buscador y muchos filtros nuevos, fuentes propias y "Raza del día" en lugar de la sección de
   desarrolladores.
4. Rediseño completo de todas las páginas (inicio, lista, ficha, test y pie de página).
5. Actualización a Vite 8 y vista previa para redes sociales.
