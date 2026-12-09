import '../css/bloque.css'
import {useEffect, useRef, useState} from "react"
import {Link} from "react-router-dom"
import fav from '../assets/fav.png'
import rfav from '../assets/rfav.png'
import {useFavoritos} from "../context/FavoritosC.jsx"
import Notificacion from "./Notificacion.jsx"
import {GRUPOS, PERSONALIDAD, traducir} from "../utils/traducciones.js"
import {librasAKg, pulgadasACm} from "../utils/unidades.js"

const TAMANOS = ['', 'Muy pequeño', 'Pequeño', 'Mediano', 'Grande', 'Muy grande']
const ENERGIA = ['', 'Muy tranquilo', 'Tranquilo', 'Moderado', 'Activo', 'Muy activo']

/**
 * Componente que muestra una cuadrícula de tarjetas de razas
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
            <ul className="rejilla-razas">
                {mapaElementos.map(raza => {
                    const favorito = esFavorito(raza.id)
                    const nombre = raza.general.name
                    return (
                        <li className="tarjeta-raza" key={raza.id}>
                            <Link to={`/razas/${raza.id}`} className="tarjeta-raza-enlace">
                                <div className="tarjeta-raza-foto">
                                    <img src={raza.images.small.outdoors} alt="" loading="lazy" width="300" height="300"/>
                                    <span className="tarjeta-raza-grupo">{traducir(GRUPOS, raza.general.group)}</span>
                                </div>
                                <div className="tarjeta-raza-cuerpo">
                                    <h2>{nombre}</h2>
                                    <p className="tarjeta-raza-rasgos">
                                        {raza.general.personalityTraits.slice(0, 3).map(r => traducir(PERSONALIDAD, r)).join(' · ')}
                                    </p>
                                    <ul className="tarjeta-raza-datos">
                                        <li title="Tamaño">📏 {TAMANOS[raza.physical.size] || '—'}</li>
                                        <li title="Energía">⚡ {ENERGIA[raza.care.exerciseNeeds] || '—'}</li>
                                        <li title="Altura y peso">{pulgadasACm(raza.general.height)} cm · {librasAKg(raza.general.weight)} kg</li>
                                    </ul>
                                </div>
                            </Link>
                            <button
                                type="button"
                                className={`tarjeta-raza-favorito ${favorito ? 'es-favorito' : ''}`}
                                onClick={() => agregarRemoverFavoritos(raza)}
                                aria-pressed={favorito}
                                aria-label={`${favorito ? 'Quitar' : 'Añadir'} ${nombre} ${favorito ? 'de' : 'a'} favoritos`}
                            >
                                <img src={favorito ? fav : rfav} alt=""/>
                            </button>
                        </li>
                    )
                })}
            </ul>
        </>
    )
}
