import '../css/inicio.css'

import Carrusel from "../components/Carrusel.jsx"

import BloqueCaracteristicas from "../components/BloqueCaracteristicas.jsx"
import BloqueDesarrolladores from "../components/BloqueDesarrolladores.jsx"
import {useMemo} from "react"
import {useRazaContext} from "../context/RazasC.jsx"
import {Loading} from "../components/Loading.jsx"

import filtro from '../assets/inicio/filtro.png'
import responsivo from '../assets/inicio/responsivo.png'
import test from '../assets/navbar/personalidad.png'
import favoritos from '../assets/inicio/favorito.png'

import cristian from '../assets/desarrolladores/cristian.png'
import gustavo from '../assets/desarrolladores/gustavo.png'
import rafael from '../assets/desarrolladores/rafael.png'
import serafin from '../assets/desarrolladores/serafin.png'
import sergio from '../assets/desarrolladores/sergio.png'
import ana from '../assets/desarrolladores/ana.png'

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

const listaDesarrolladores = [
    {
        nombre: 'Rafael',
        imagen: rafael,
        descripcion: 'Hizo el frontend de la aplicacion y el diseño de la misma',
        color: "azul"
    },
    {
        nombre: 'Gustavo',
        imagen: gustavo,
        descripcion: 'Jugó todo el dia Age of Empires y EA Sports FC, pero aportó en cuestion de diseño',
        color: "rojo"
    },
    {
        nombre: 'Cristian',
        imagen: cristian,
        descripcion: 'Es el mas trabajador del equipo y el que mas aporta en cuestion de esfuerzo',
        color: "verde"
    },
    {
        nombre: 'Sergio',
        imagen: sergio,
        descripcion: 'No paró de molestar con sus ruidos y quejas continuas',
        color: "naranja"
    },
    {
        nombre: 'Serafin',
        imagen: serafin,
        descripcion: 'Molesto al equipo con sus chistes malos y su falta de sueño',
        color: "amarillo"
    },
    {
        nombre: 'Ana',
        imagen: ana,
        descripcion: 'Es la que mas aporta en cuestion de organizacion y logistica',
        color: "morado"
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
                {/* Seccion de Desarrolladores */}
                <BloqueDesarrolladores listaDesarrolladores={listaDesarrolladores}/>
            </div>
        </>
    )
}