import {Link} from "react-router-dom"
import Puntuacion from "./Puntuacion.jsx"
import {useFavoritos} from "../context/FavoritosC.jsx"
import {GRUPOS, PERSONALIDAD, traducir} from "../utils/traducciones.js"
import {librasAKg, pulgadasACm} from "../utils/unidades.js"

/**
 * Elige una raza distinta cada día (la misma para todos durante ese día)
 * @param {Array} razas - Lista de razas
 * @returns {Object|null} Raza elegida
 */
export function elegirRazaDelDia(razas) {
    if (!razas?.length) return null
    const hoy = new Date()
    const dia = Math.floor(Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()) / 86400000)
    // Salto primo para que días seguidos no muestren razas vecinas en el alfabeto
    return razas[(dia * 37) % razas.length]
}

const rasgos = [
    ['Cariño con la familia', r => r.behavior.familyAffection],
    ['Con niños', r => r.behavior.childFriendly],
    ['Energía', r => r.care.exerciseNeeds],
    ['Facilidad de entrenamiento', r => 6 - r.care.trainingDifficulty],
]

/**
 * Sección de la página de inicio con la raza destacada del día
 * @param {Object} atributos - Atributos del componente
 * @param {Object} atributos.raza - Raza a mostrar
 * @returns {JSX.Element|null} Componente
 */
export default function RazaDelDia({raza}) {
    const {esFavorito, alternarFavorito} = useFavoritos()
    if (!raza) return null
    const favorito = esFavorito(raza.id)
    const nombre = raza.general.name

    return (
        <section className="raza-del-dia" aria-labelledby="titulo-raza-del-dia">
            <h2 id="titulo-raza-del-dia">Raza del día</h2>
            <article className="raza-del-dia-tarjeta">
                <Link to={`/razas/${raza.id}`} className="raza-del-dia-foto">
                    <img src={raza.images.large?.outdoors || raza.images.small.outdoors}
                         alt={nombre} loading="lazy" width="600" height="600"/>
                </Link>
                <div className="raza-del-dia-info">
                    <p className="raza-del-dia-grupo">{traducir(GRUPOS, raza.general.group)}</p>
                    <h3>{nombre}</h3>
                    <p className="raza-del-dia-rasgos">
                        {raza.general.personalityTraits.map(r => traducir(PERSONALIDAD, r)).join(' · ')}
                    </p>
                    <ul className="raza-del-dia-datos">
                        <li><strong>{pulgadasACm(raza.general.height)} cm</strong><span>altura</span></li>
                        <li><strong>{librasAKg(raza.general.weight)} kg</strong><span>peso</span></li>
                        <li><strong>{raza.general.lifespan} años</strong><span>de vida</span></li>
                    </ul>
                    <dl className="raza-del-dia-puntos">
                        {rasgos.map(([titulo, valor]) => (
                            <div key={titulo}>
                                <dt>{titulo}</dt>
                                <dd><Puntuacion valor={valor(raza)}/></dd>
                            </div>
                        ))}
                    </dl>
                    <div className="raza-del-dia-acciones">
                        <Link to={`/razas/${raza.id}`} className="raza-del-dia-boton">Ver ficha completa</Link>
                        <button type="button" className="raza-del-dia-favorito" aria-pressed={favorito}
                                onClick={() => alternarFavorito(raza.id)}>
                            {favorito ? '★ En favoritos' : '☆ Añadir a favoritos'}
                        </button>
                    </div>
                </div>
            </article>
            <p className="raza-del-dia-nota">Cada día destacamos una raza distinta. <Link to="/test">¿Aún no sabes cuál es la tuya? Haz el test.</Link></p>
        </section>
    )
}
