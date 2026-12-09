import {useEffect, useRef, useState} from "react"
import {Link} from "react-router-dom"
import {useRazaContext} from "../context/RazasC.jsx"
import {useMetaPagina} from "../hooks/UseMetaPagina.jsx"
import {Loading} from "../components/Loading.jsx"
import {useFavoritos} from "../context/FavoritosC.jsx"
import {GRUPOS, PERSONALIDAD, traducir} from "../utils/traducciones.js"
import {librasAKg, pulgadasACm} from "../utils/unidades.js"
import "../css/personalidad.css"

/*
    Cada respuesta suma puntos según rasgos de la API (escala 1 a 5).
    dir: 1  -> cuanto más alto el rasgo, más puntos
    dir: -1 -> cuanto más bajo el rasgo, más puntos
    Las respuestas sin rasgos ("No me importa") no suman.
 */
const preguntas = [
    {
        icono: '🧭',
        texto: '¿Cómo describirías tu personalidad general?',
        respuestas: [
            {texto: 'Enérgico y lleno de vida.', rasgos: [{t: 'playfulness', dir: 1}, {t: 'exerciseNeeds', dir: 1}]},
            {texto: 'Tranquilo y relajado.', rasgos: [{t: 'exerciseNeeds', dir: -1}, {t: 'barkingFrequency', dir: -1}]},
            {texto: 'Protector y leal.', rasgos: [{t: 'protectiveInstincts', dir: 1}, {t: 'familyAffection', dir: 1}]},
            {texto: 'Aventurero y curioso.', rasgos: [{t: 'mentalStimulationNeeds', dir: 1}, {t: 'adaptability', dir: 1}]},
        ],
    },
    {
        icono: '🏡',
        texto: '¿Qué tipo de ambiente prefieres?',
        respuestas: [
            {texto: 'Una ciudad dinámica y emocionante.', rasgos: [{t: 'adaptability', dir: 1}]},
            {texto: 'Un lugar tranquilo en el campo.', rasgos: [{t: 'barkingFrequency', dir: -1}]},
            {texto: 'Un hogar acogedor con mi familia.', rasgos: [{t: 'familyAffection', dir: 1}, {t: 'childFriendly', dir: 1}]},
            {texto: 'Un lugar donde pueda estar al aire libre la mayor parte del tiempo.', rasgos: [{t: 'exerciseNeeds', dir: 1}]},
        ],
    },
    {
        icono: '🤝',
        texto: '¿Qué tan sociable eres con los demás?',
        respuestas: [
            {texto: 'Prefiero estar con unos pocos amigos cercanos.', rasgos: [{t: 'friendlinessToStrangers', dir: -1}]},
            {texto: 'Amo conocer gente nueva y socializar.', rasgos: [{t: 'friendlinessToStrangers', dir: 1}]},
            {texto: 'Soy reservado al principio, pero cálido cuando confío.', rasgos: [{t: 'protectiveInstincts', dir: 1}]},
            {texto: 'Me llevo bien con casi todos.', rasgos: [{t: 'dogSociability', dir: 1}, {t: 'friendlinessToStrangers', dir: 1}]},
        ],
    },
    {
        icono: '🎈',
        texto: '¿Cómo prefieres pasar el tiempo libre?',
        respuestas: [
            {texto: 'Hablando con mis amigos o familiares.', rasgos: [{t: 'familyAffection', dir: 1}]},
            {texto: 'Relajándome en casa.', rasgos: [{t: 'exerciseNeeds', dir: -1}]},
            {texto: 'Jugando activamente con otros.', rasgos: [{t: 'playfulness', dir: 1}]},
            {texto: 'Explorando nuevos lugares o actividades.', rasgos: [{t: 'mentalStimulationNeeds', dir: 1}, {t: 'exerciseNeeds', dir: 1}]},
        ],
    },
    {
        icono: '🔊',
        texto: '¿Qué nivel de ladridos prefieres en un perro?',
        respuestas: [
            {texto: 'Me gusta que ladren mucho, es una señal de alerta.', rasgos: [{t: 'barkingFrequency', dir: 1}]},
            {texto: 'Prefiero que no ladren mucho, sólo cuando sea necesario.', rasgos: [{t: 'barkingFrequency', dir: -1}]},
            {texto: 'No me importa, depende de la situación.', rasgos: []},
            {texto: 'Prefiero que sean muy callados y tranquilos.', rasgos: [{t: 'barkingFrequency', dir: -1, peso: 2}]},
        ],
    },
    {
        icono: '👋',
        texto: '¿Te sientes cómodo con desconocidos?',
        respuestas: [
            {texto: 'Sí, me encanta hacer nuevos amigos.', rasgos: [{t: 'friendlinessToStrangers', dir: 1}]},
            {texto: 'No, prefiero mantenerme con los que conozco.', rasgos: [{t: 'friendlinessToStrangers', dir: -1}]},
            {texto: 'Soy amigable, pero necesito un tiempo para confiar.', rasgos: [{t: 'protectiveInstincts', dir: 1}]},
            {texto: 'No me siento cómodo con los extraños.', rasgos: [{t: 'friendlinessToStrangers', dir: -1}, {t: 'protectiveInstincts', dir: 1}]},
        ],
    },
    {
        icono: '⚡',
        texto: '¿Qué tan energético te consideras?',
        respuestas: [
            {texto: 'Muy energético, siempre en movimiento.', rasgos: [{t: 'exerciseNeeds', dir: 1}]},
            {texto: 'Tengo suficiente energía, pero también disfruto descansar.', rasgos: []},
            {texto: 'Prefiero actividades tranquilas y relajadas.', rasgos: [{t: 'exerciseNeeds', dir: -1}]},
            {texto: 'Prefiero estar acostado la mayor parte del tiempo.', rasgos: [{t: 'exerciseNeeds', dir: -1, peso: 2}]},
        ],
    },
    {
        icono: '🎾',
        texto: '¿Qué tanto disfrutas jugar con tu perro?',
        respuestas: [
            {texto: 'Me encanta jugar mucho, ¡cuanto más mejor!', rasgos: [{t: 'playfulness', dir: 1}]},
            {texto: 'Disfruto jugar, pero a veces prefiero descansar.', rasgos: [{t: 'exerciseNeeds', dir: -1}]},
            {texto: 'Me gusta jugar, pero no siempre es necesario.', rasgos: []},
            {texto: 'No soy muy aficionado a jugar.', rasgos: [{t: 'playfulness', dir: -1}]},
        ],
    },
    {
        icono: '🐕',
        texto: '¿Cómo prefieres que tu perro se relacione con otros perros?',
        respuestas: [
            {texto: 'Muy sociable, le gusta hacer amigos.', rasgos: [{t: 'dogSociability', dir: 1}]},
            {texto: 'Prefiero que se lleve bien solo con algunos.', rasgos: []},
            {texto: 'No me importa si es amigable con los perros.', rasgos: []},
            {texto: 'Prefiero que no tenga contacto con otros perros.', rasgos: [{t: 'dogSociability', dir: -1}]},
        ],
    },
    {
        icono: '🛡️',
        texto: '¿Te gustaría un perro que sea muy protector?',
        respuestas: [
            {texto: 'Sí, me gustaría que proteja a mi familia.', rasgos: [{t: 'protectiveInstincts', dir: 1}]},
            {texto: 'No, prefiero un perro más relajado.', rasgos: [{t: 'protectiveInstincts', dir: -1}]},
            {texto: 'Me gusta un equilibrio, que sea protector pero también amigable.', rasgos: [{t: 'protectiveInstincts', dir: 1}, {t: 'friendlinessToStrangers', dir: 1}]},
            {texto: 'No me importa que tan protector sea.', rasgos: []},
        ],
    },
]

/**
 * Ordena las razas según lo bien que encajan con las respuestas
 * @param {Array} razas - Lista de razas
 * @param {Object} respuestas - Índice de respuesta elegida por pregunta
 * @returns {Array<{raza: Object, afinidad: number}>} Razas ordenadas, con su afinidad en %
 */
function clasificarRazas(razas, respuestas) {
    const elegidos = preguntas.flatMap((pregunta, i) => pregunta.respuestas[respuestas[i]]?.rasgos || [])
    const maximo = elegidos.reduce((total, {peso = 1}) => total + peso * 5, 0)

    const puntuar = (raza) => {
        const rasgosRaza = {...raza.behavior, ...raza.care}
        return elegidos.reduce((puntos, {t, dir, peso = 1}) => {
            const valor = rasgosRaza[t]
            return typeof valor === 'number' ? puntos + peso * (dir > 0 ? valor : 6 - valor) : puntos
        }, 0)
    }

    // En caso de empate gana la raza más popular
    return razas
        .map(raza => {
            const puntos = puntuar(raza)
            return {raza, afinidad: maximo ? Math.round(puntos / maximo * 100) : 100}
        })
        .sort((a, b) => b.afinidad - a.afinidad || b.raza.general.popularity - a.raza.general.popularity)
}

const LETRAS = ['A', 'B', 'C', 'D']

/**
 * Componente del test de personalidad
 * @returns {JSX.Element}
 */
export default function Personalidad() {

    const {razas, loading, error} = useRazaContext()
    useMetaPagina('Test: ¿qué raza de perro eres?', 'Responde 10 preguntas y descubre qué raza de perro encaja mejor contigo.')
    const {esFavorito, alternarFavorito} = useFavoritos()
    // fase: 'inicio' | 'preguntas' | 'resultado'
    const [fase, setFase] = useState('inicio')
    const [paso, setPaso] = useState(0)
    const [respuestas, setRespuestas] = useState({})
    const [ranking, setRanking] = useState([])
    const titulo = useRef(null)
    const avance = useRef(null)

    // El foco va al título de cada pantalla para lectores de pantalla y teclado
    useEffect(() => {
        titulo.current?.focus({preventScroll: true})
    }, [fase, paso])

    useEffect(() => () => clearTimeout(avance.current), [])

    if (loading) {
        return <Loading/>
    }

    if (error) {
        throw new Response(error, {status: 503})
    }

    const total = preguntas.length
    const pregunta = preguntas[paso]
    const respondidas = Object.keys(respuestas).length

    const empezar = () => {
        setRespuestas({})
        setPaso(0)
        setFase('preguntas')
    }

    const terminar = (finales) => {
        setRanking(clasificarRazas(razas, finales))
        setFase('resultado')
        window.scrollTo({top: 0, behavior: 'smooth'})
    }

    const elegir = (j) => {
        const nuevas = {...respuestas, [paso]: j}
        setRespuestas(nuevas)
        clearTimeout(avance.current)
        // Pasa sola a la siguiente pregunta tras un momento para ver la opción marcada
        avance.current = setTimeout(() => {
            if (paso < total - 1) setPaso(paso + 1)
            else if (Object.keys(nuevas).length === total) terminar(nuevas)
        }, 350)
    }

    const ganadora = ranking[0]
    const alternativas = ranking.slice(1, 4)

    return (
        <section className="test">
            {fase === 'inicio' && (
                <div className="test-tarjeta test-inicio">
                    <span className="test-inicio-icono" aria-hidden="true">🐾</span>
                    <h1 ref={titulo} tabIndex={-1}>¿Qué raza de perro eres?</h1>
                    <p className="test-inicio-texto">
                        Responde {total} preguntas rápidas sobre tu forma de ser y tu día a día, y te diremos
                        qué raza encaja mejor contigo entre las {razas?.length || 0} que conocemos.
                    </p>
                    <ul className="test-inicio-datos">
                        <li>📝 {total} preguntas</li>
                        <li>⏱️ 1 minuto</li>
                        <li>🎯 Resultado al momento</li>
                    </ul>
                    <button type="button" className="boton-principal test-boton-grande" onClick={empezar}>
                        Empezar el test
                    </button>
                </div>
            )}

            {fase === 'preguntas' && (
                <div className="test-tarjeta test-pregunta">
                    <div className="test-progreso">
                        <div className="test-progreso-texto">
                            <span>Pregunta {paso + 1} de {total}</span>
                            <span>{Math.round(respondidas / total * 100)}%</span>
                        </div>
                        <div className="test-progreso-pista" role="progressbar" aria-valuemin={0} aria-valuemax={total}
                             aria-valuenow={respondidas} aria-label="Progreso del test">
                            <div className="test-progreso-relleno" style={{width: `${respondidas / total * 100}%`}}/>
                        </div>
                    </div>

                    <fieldset key={paso} className="test-opciones">
                        <legend>
                            <span className="test-pregunta-icono" aria-hidden="true">{pregunta.icono}</span>
                            <span ref={titulo} tabIndex={-1} className="test-pregunta-texto">{pregunta.texto}</span>
                        </legend>
                        {pregunta.respuestas.map((respuesta, j) => (
                            <label key={respuesta.texto}
                                   className={`test-opcion ${respuestas[paso] === j ? 'test-opcion--elegida' : ''}`}>
                                <input type="radio" name={`pregunta-${paso}`} value={j}
                                       checked={respuestas[paso] === j} onChange={() => elegir(j)}/>
                                <span className="test-opcion-letra" aria-hidden="true">{LETRAS[j]}</span>
                                <span>{respuesta.texto}</span>
                            </label>
                        ))}
                    </fieldset>

                    <div className="test-controles">
                        <button type="button" className="boton-secundario" disabled={paso === 0}
                                onClick={() => setPaso(paso - 1)}>
                            ← Atrás
                        </button>
                        {paso < total - 1
                            ? <button type="button" className="boton-principal" disabled={respuestas[paso] === undefined}
                                      onClick={() => setPaso(paso + 1)}>Siguiente →</button>
                            : <button type="button" className="boton-principal" disabled={respondidas < total}
                                      onClick={() => terminar(respuestas)}>Ver mi raza</button>}
                    </div>
                </div>
            )}

            {fase === 'resultado' && ganadora && (
                <div className="test-resultado" role="status">
                    <div className="test-tarjeta test-ganadora">
                        <div className="test-ganadora-foto">
                            <img src={ganadora.raza.images.large.studio} alt={ganadora.raza.general.name}
                                 width="600" height="600"/>
                        </div>
                        <div className="test-ganadora-info">
                            <p className="test-ganadora-antetitulo">Tu raza ideal es</p>
                            <h1 ref={titulo} tabIndex={-1}>{ganadora.raza.general.name}</h1>
                            <div className="test-afinidad">
                                <div className="test-afinidad-circulo"
                                     style={{'--afinidad': `${ganadora.afinidad * 3.6}deg`}}>
                                    <span>{ganadora.afinidad}%</span>
                                </div>
                                <p>de afinidad contigo según tus respuestas</p>
                            </div>
                            <p className="test-ganadora-resumen">{ganadora.raza.general.shortDescription}</p>
                            <ul className="test-etiquetas">
                                <li>{traducir(GRUPOS, ganadora.raza.general.group)}</li>
                                {ganadora.raza.general.personalityTraits.map(r => <li key={r}>{traducir(PERSONALIDAD, r)}</li>)}
                                <li>{pulgadasACm(ganadora.raza.general.height)} cm · {librasAKg(ganadora.raza.general.weight)} kg</li>
                            </ul>
                            <div className="test-acciones">
                                <Link to={`/razas/${ganadora.raza.id}`} className="boton-principal">Ver su ficha</Link>
                                <button type="button" className="boton-secundario"
                                        aria-pressed={esFavorito(ganadora.raza.id)}
                                        onClick={() => alternarFavorito(ganadora.raza.id)}>
                                    {esFavorito(ganadora.raza.id) ? '★ En favoritos' : '☆ Añadir a favoritos'}
                                </button>
                                <button type="button" className="test-repetir" onClick={empezar}>↺ Repetir el test</button>
                            </div>
                        </div>
                    </div>

                    {alternativas.length > 0 && (
                        <div className="test-alternativas">
                            <h2>También encajas con</h2>
                            <ul>
                                {alternativas.map(({raza, afinidad}) => (
                                    <li key={raza.id}>
                                        <Link to={`/razas/${raza.id}`} className="test-alternativa">
                                            <img src={raza.images.small.outdoors} alt="" loading="lazy" width="300" height="300"/>
                                            <span className="test-alternativa-nombre">{raza.general.name}</span>
                                            <span className="test-alternativa-afinidad">{afinidad}% de afinidad</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            )}
        </section>
    )
}
