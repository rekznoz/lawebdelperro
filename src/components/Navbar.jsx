import {NavLink, useLocation} from "react-router-dom"
import {useEffect, useState} from "react"

import inicio from '../assets/navbar/inicio.png'
import razas from '../assets/navbar/razas.png'
import personalidad from '../assets/navbar/personalidad.png'
import contacto from '../assets/navbar/contacto.png'
import claro from '../assets/navbar/claro.png'
import oscuro from '../assets/navbar/oscuro.png'
import fav from '../assets/fav.png'

const CLAVE_TEMA = 'lawebdelperro:tema'

// Rutas de la barra de navegación
const navItems = [
    {to: "/", img: inicio, texto: "Inicio", label: "Ir a la página de inicio"},
    {to: "/razas", img: razas, texto: "Razas", label: "Explorar razas de perros"},
    {to: "/test", img: personalidad, texto: "Test", label: "Hacer el test de personalidad"},
    {to: "/favoritos", img: fav, texto: "Favoritos", label: "Ver mis razas favoritas"},
    {to: "/contacto", img: contacto, texto: "Contacto", label: "Ir a la página de contacto"},
]

/**
 * Componente que muestra el Navbar
 * @returns {JSX.Element} Componente
 */
export default function Navbar() {

    const paginaActual = useLocation()
    const [modoOscuro, setModoOscuro] = useState(() => document.body.classList.contains('dark-mode'))
    const [fade, setFade] = useState(false)

    useEffect(() => {
        document.body.classList.toggle('dark-mode', modoOscuro)
    }, [modoOscuro])

    const cambiarModo = () => {
        setFade(true)
        setTimeout(() => {
            const nuevoModo = !modoOscuro
            setModoOscuro(nuevoModo)
            try {
                localStorage.setItem(CLAVE_TEMA, nuevoModo ? 'oscuro' : 'claro')
            } catch {
                // Sin localStorage el tema no se recuerda
            }
            setFade(false)
        }, 300) // Coincide con la duración del fade en CSS
    }

    return (
        <div className='contenedorHeader'>
            <NavLink to={'/'} aria-label='Ir a la página de inicio'>
                <p className='titulo'>La Web del Perro!</p>
            </NavLink>
            <nav className='navbar' aria-label="Navegación principal">
                <ul>
                    {navItems
                        // No mostrar el enlace de la página actual
                        .filter(pagina => pagina.to !== paginaActual.pathname)
                        .map(pagina => (
                            <li className='enlacesnav' key={pagina.to}>
                                <NavLink to={pagina.to} aria-label={pagina.label}>
                                    <img src={pagina.img} alt=""/>
                                </NavLink>
                                <span className="tooltip-text" aria-hidden="true">{pagina.texto}</span>
                            </li>
                        ))}
                    <li className={`enlacesnav ${fade ? 'fade' : ''}`}>
                        <button
                            type="button"
                            className="boton-icono"
                            onClick={cambiarModo}
                            aria-label={modoOscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
                        >
                            <img src={modoOscuro ? claro : oscuro} alt=""/>
                        </button>
                        <span className="tooltip-text" aria-hidden="true">{modoOscuro ? 'Claro' : 'Oscuro'}</span>
                    </li>
                </ul>
            </nav>
        </div>
    )
}
