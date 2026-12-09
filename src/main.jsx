import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'

import './css/import.css'
import {RouterProvider} from "react-router-dom"
import {router} from "./router/index.jsx"
import {RazasProvider} from "./context/RazasC.jsx"
import {FavoritosProvider} from "./context/FavoritosC.jsx"

// Aplicar el tema guardado antes del primer render para evitar parpadeos
try {
    const tema = localStorage.getItem('lawebdelperro:tema')
    const prefiereOscuro = window.matchMedia?.('(prefers-color-scheme: dark)').matches
    if (tema === 'oscuro' || (!tema && prefiereOscuro)) {
        document.body.classList.add('dark-mode')
    }
} catch {
    // Sin acceso a localStorage: se usa el tema claro
}

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <FavoritosProvider>
            <RazasProvider>
                <RouterProvider router={router}/>
            </RazasProvider>
        </FavoritosProvider>
    </StrictMode>,
)
