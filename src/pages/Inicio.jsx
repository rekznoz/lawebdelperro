import '../css/inicio.css'

import Carrusel from "../components/Carrusel.jsx"

import BloqueCaracteristicas from "../components/BloqueCaracteristicas.jsx"
import RazaDelDia, {elegirRazaDelDia} from "../components/RazaDelDia.jsx"
import {useMemo} from "react"
import {useRazaContext} from "../context/RazasC.jsx"
import {Loading} from "../components/Loading.jsx"

import filtro from '../assets/inicio/filtro.png'
import responsivo from '../assets/inicio/responsivo.png'
import test from '../assets/navbar/personalidad.png'
import favoritos from '../assets/inicio/favorito.png'


const listaCaracteristicas = [
    {
        title: 'Filtro',
        icon: filtro,
        descripcion: 'Búsqueda personalizada de razas por características como por ejemplo: tamaño, peso, esperanza de vida, etc.',
        delay: 0
    },
    {
        title: 'Diseño',
        icon: responsivo,
        descripcion: 'Interfaz amigable y responsiva, adaptada a cualquier dispositivo.',
        delay: 0.3
    },
    {
        title: 'Test',
        icon: test,
        descripcion: 'Responde 10 preguntas y descubre qué raza encaja contigo.',
        delay: 0.6
    },
    {
        title: 'Favoritos',
        icon: favoritos,
        descripcion: 'Guarda tus razas favoritas en tu navegador, sin necesidad de registrarte.',
        delay: 1
    }
]

/**
 * Componente de la página de inicio
 * @returns {JSX.Element} Componente
 */
export default function Inicio() {

    //const {razas} = useLoaderData()
    const {razas, loading, error} = useRazaContext()

    // 12 imágenes al azar para el carrusel (se eligen una sola vez)
    const imagenes = useMemo(() => {
        if (!razas) return []
        const copia = [...razas]
        for (let i = copia.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copia[i], copia[j]] = [copia[j], copia[i]]
        }
        return copia.slice(0, 12).map(raza => ({src: raza.images.small.outdoors, alt: raza.general.name}))
    }, [razas])

    const razaDelDia = useMemo(() => elegirRazaDelDia(razas), [razas])

    if (loading) {
        return <Loading/>
    }

    if (error) {
        throw new Response(error, {status: 503})
    }

    return (
        <>
            <h1 className="sr-only">La Web del Perro: razas de perros, test y favoritos</h1>
            {
                imagenes.length > 0 &&
                <div id='area1'>
                    {/* Seccion de carrusel */}
                    <Carrusel imagenes={imagenes}/>
                </div>
            }
            <div id='area2'>
                {/* Seccion de herramientas */}
                <BloqueCaracteristicas listaCaracteristicas={listaCaracteristicas}/>
            </div>
            <div id='area3'>
                {/* Seccion de la raza del día */}
                <RazaDelDia raza={razaDelDia}/>
            </div>
        </>
    )
}