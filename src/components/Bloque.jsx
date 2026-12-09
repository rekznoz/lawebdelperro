import '../css/bloque.css'
import {useEffect, useRef, useState} from "react"
import {Link} from "react-router-dom"
import fav from '../assets/fav.png'
import rfav from '../assets/rfav.png'
import {useFavoritos} from "../context/FavoritosC.jsx"
import Notificacion from "./Notificacion.jsx"

/**
 * Componente que muestra una lista de razas de perros
 * @param {Object} atributos - Atributos del componente
 * @param {Array} atributos.mapaElementos - Lista de razas de perros
 * @returns {JSX.Element} Componente
 */
export default function Bloque({mapaElementos}) {

    const {esFavorito, alternarFavorito} = useFavoritos()
    const [mensaje, setMensaje] = useState('')
    const [tipo, setTipo] = useState('success')
    const temporizador = useRef(null)

    useEffect(() => () => clearTimeout(temporizador.current), [])

    const agregarRemoverFavoritos = (raza) => {
        const yaEra = esFavorito(raza.id)
        alternarFavorito(raza.id)
        setMensaje(`${raza.general.name} ${yaEra ? 'eliminada de' : 'agregada a'} favoritos`)
        setTipo(yaEra ? 'alert' : 'success')
        clearTimeout(temporizador.current)
        temporizador.current = setTimeout(() => setMensaje(''), 2000)
    }

    return (
        <>
            <Notificacion mensaje={mensaje} tipo={tipo}/>
            <ul className="contenedorRazas">
                {mapaElementos.map(raza => {
                    const favorito = esFavorito(raza.id)
                    return (
                        <li className="cartaRazas" key={raza.id}>
                            <div className="header-container">
                                <button
                                    type="button"
                                    className="boton-favorito"
                                    onClick={() => agregarRemoverFavoritos(raza)}
                                    aria-pressed={favorito}
                                    aria-label={`${favorito ? 'Quitar' : 'Añadir'} ${raza.general.name} ${favorito ? 'de' : 'a'} favoritos`}
                                >
                                    <img src={favorito ? fav : rfav} alt="" className={`favorite-icon ${favorito ? "" : "favorite-icon--vacio"}`}/>
                                </button>
                                <h2>{raza.general.name}</h2>
                            </div>
                            <div className="image-container">
                                <Link to={`/razas/${raza.id}`}>
                                    <img className="imagenPerroRazas" src={raza.images.small.outdoors}
                                         alt={raza.general.name} loading="lazy" width="300" height="300"/>
                                    <div className="descripcion">{raza.general.shortDescription}</div>
                                </Link>
                            </div>
                        </li>
                    )
                })}
            </ul>
        </>
    )
}
