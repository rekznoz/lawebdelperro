import {createBrowserRouter} from "react-router-dom"
import {Suspense} from "react"

import {Principal} from "./principal.jsx"
import {Inicio} from "./inicio.jsx"
import {Personalidad} from "./personalidad.jsx"
import {ListaRazas} from "./listaRazas.jsx"
import {Raza} from "./raza.jsx"
import {Contacto} from "./contacto.jsx"
import {Favoritos} from "./favoritos.jsx"
import {Error} from "./error.jsx"

import {GetDataRaza} from "../hooks/GetDataRaza.jsx"
import {Loading} from "../components/Loading.jsx"

/**
 * Envuelve un componente cargado con lazy() en un Suspense
 * @param {JSX.Element} elemento - Componente a mostrar
 * @returns {JSX.Element}
 */
const conCarga = (elemento) => <Suspense fallback={<Loading/>}>{elemento}</Suspense>

/*
    Configuración de las rutas de la aplicación.
    La web es estática: todos los datos vienen de la API de razas
    y los favoritos se guardan en el navegador.
 */
export const router = createBrowserRouter([
    {
        path: '/',
        element: conCarga(<Principal/>),
        errorElement: conCarga(<Principal><Error/></Principal>),
        hydrateFallbackElement: <Loading/>,
        children: [
            {index: true, element: conCarga(<Inicio/>)},
            {path: 'test', element: conCarga(<Personalidad/>)},
            {path: 'contacto', element: conCarga(<Contacto/>)},
            {path: 'razas', element: conCarga(<ListaRazas/>)},
            {path: 'razas/:id', element: conCarga(<Raza/>), loader: GetDataRaza},
            {path: 'favoritos', element: conCarga(<Favoritos/>)},
        ],
    },
])
