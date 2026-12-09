# Guia de Instalación

## 📦 **Requisitos**

- **Node.js 20.19 o superior** (o 22.12+), que es lo que pide Vite 8.
- **npm**, que viene con Node.js.
- Un editor como **Visual Studio Code** o **WebStorm**.

## 🚀 **Instalación**

1. **Clona el repositorio** y entra en la carpeta:

   ```bash
   git clone [enlace del repositorio]
   cd lawebdelperro
   ```

2. **Instala las dependencias**:

    ```bash
    npm install
    ```

   > En Windows, si PowerShell bloquea `npm`, usa `npm.cmd` (por ejemplo `npm.cmd install`).

3. **(Opcional) Cambia la API de razas** copiando `.env.example` a `.env` y editando `VITE_RAZAS_API_URL`.

4. **Inicia el servidor de desarrollo**:

    ```bash
    npm run dev
    ```

   La web queda en `http://localhost:5173` (si el puerto está ocupado, la terminal muestra otro).

## 🛠️ **Otros comandos**

| Comando           | Qué hace                                                  |
|-------------------|-----------------------------------------------------------|
| `npm run build`   | Genera la versión de producción en `dist/`.               |
| `npm run preview` | Sirve `dist/` en local para probarla antes de publicar.   |
| `npm run lint`    | Revisa el código con ESLint.                              |

## ☁️ **Publicación**

La web se publica en **Netlify** automáticamente al hacer `git push` a `main`. `netlify.toml` redirige todas las rutas a
`index.html` para que funcionen al recargar o al abrir un enlace directo.
