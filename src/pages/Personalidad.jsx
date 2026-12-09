import {useState} from "react"
import {Link} from "react-router-dom"
import {useRazaContext} from "../context/RazasC.jsx"
import {Loading} from "../components/Loading.jsx"
import "../css/personalidad.css"

/*
    Cada respuesta suma puntos según rasgos de la API (escala 1 a 5).
    dir: 1  -> cuanto más alto el rasgo, más puntos
    dir: -1 -> cuanto más bajo el rasgo, más puntos
    Las respuestas sin rasgos ("No me importa") no suman.
 */
const preguntas = [
    {
        texto: '¿Cómo describirías tu personalidad general?',
        respuestas: [
            {texto: 'Enérgico y lleno de vida.', rasgos: [{t: 'playfulness', dir: 1}, {t: 'exerciseNeeds', dir: 1}]},
            {texto: 'Tranquilo y relajado.', rasgos: [{t: 'exerciseNeeds', dir: -1}, {t: 'barkingFrequency', dir: -1}]},
            {texto: 'Protector y leal.', rasgos: [{t: 'protectiveInstincts', dir: 1}, {t: 'familyAffection', dir: 1}]},
            {texto: 'Aventurero y curioso.', rasgos: [{t: 'mentalStimulationNeeds', dir: 1}, {t: 'adaptability', dir: 1}]},
        ],
    },
    {
        texto: '¿Qué tipo de ambiente prefieres?',
        respuestas: [
            {texto: 'Una ciudad dinámica y emocionante.', rasgos: [{t: 'adaptability', dir: 1}]},
            {texto: 'Un lugar tranquilo en el campo.', rasgos: [{t: 'barkingFrequency', dir: -1}]},
            {texto: 'Un hogar acogedor con mi familia.', rasgos: [{t: 'familyAffection', dir: 1}, {t: 'childFriendly', dir: 1}]},
            {texto: 'Un lugar donde pueda estar al aire libre la mayor parte del tiempo.', rasgos: [{t: 'exerciseNeeds', dir: 1}]},
        ],
    },
    {
        texto: '¿Qué tan sociable eres con los demás?',
        respuestas: [
            {texto: 'Prefiero estar con unos pocos amigos cercanos.', rasgos: [{t: 'friendlinessToStrangers', dir: -1}]},
            {texto: 'Amo conocer gente nueva y socializar.', rasgos: [{t: 'friendlinessToStrangers', dir: 1}]},
            {texto: 'Soy reservado al principio, pero cálido cuando confío.', rasgos: [{t: 'protectiveInstincts', dir: 1}]},
            {texto: 'Me llevo bien con casi todos.', rasgos: [{t: 'dogSociability', dir: 1}, {t: 'friendlinessToStrangers', dir: 1}]},
        ],
    },
    {
        texto: '¿Cómo prefieres pasar el tiempo libre?',
        respuestas: [
            {texto: 'Hablando con mis amigos o familiares.', rasgos: [{t: 'familyAffection', dir: 1}]},
            {texto: 'Relajándome en casa.', rasgos: [{t: 'exerciseNeeds', dir: -1}]},
            {texto: 'Jugando activamente con otros.', rasgos: [{t: 'playfulness', dir: 1}]},
            {texto: 'Explorando nuevos lugares o actividades.', rasgos: [{t: 'mentalStimulationNeeds', dir: 1}, {t: 'exerciseNeeds', dir: 1}]},
        ],
    },
    {
        texto: '¿Qué nivel de ladridos prefieres en un perro?',
        respuestas: [
            {texto: 'Me gusta que ladren mucho, es una señal de alerta.', rasgos: [{t: 'barkingFrequency', dir: 1}]},
            {texto: 'Prefiero que no ladren mucho, sólo cuando sea necesario.', rasgos: [{t: 'barkingFrequency', dir: -1}]},
            {texto: 'No me importa, depende de la situación.', rasgos: []},
            {texto: 'Prefiero que sean muy callados y tranquilos.', rasgos: [{t: 'barkingFrequency', dir: -1, peso: 2}]},
        ],
    },
    {
        texto: '¿Te sientes cómodo con desconocidos?',
        respuestas: [
            {texto: 'Sí, me encanta hacer nuevos amigos.', rasgos: [{t: 'friendlinessToStrangers', dir: 1}]},
            {texto: 'No, prefiero mantenerme con los que conozco.', rasgos: [{t: 'friendlinessToStrangers', dir: -1}]},
            {texto: 'Soy amigable, pero necesito un tiempo para confiar.', rasgos: [{t: 'protectiveInstincts', dir: 1}]},
            {texto: 'No me siento cómodo con los extraños.', rasgos: [{t: 'friendlinessToStrangers', dir: -1}, {t: 'protectiveInstincts', dir: 1}]},
        ],
    },
    {
        texto: '¿Qué tan energético te consideras?',
        respuestas: [
            {texto: 'Muy energético, siempre en movimiento.', rasgos: [{t: 'exerciseNeeds', dir: 1}]},
            {texto: 'Tengo suficiente energía, pero también disfruto descansar.', rasgos: []},
            {texto: 'Prefiero actividades tranquilas y relajadas.', rasgos: [{t: 'exerciseNeeds', dir: -1}]},
            {texto: 'Prefiero estar acostado la mayor parte del tiempo.', rasgos: [{t: 'exerciseNeeds', dir: -1, peso: 2}]},
        ],
    },
    {
        texto: '¿Qué tanto disfrutas jugar con tu perro?',
        respuestas: [
            {texto: 'Me encanta jugar mucho, ¡cuanto más mejor!', rasgos: [{t: 'playfulness', dir: 1}]},
            {texto: 'Disfruto jugar, pero a veces prefiero descansar.', rasgos: [{t: 'exerciseNeeds', dir: -1}]},
            {texto: 'Me gusta jugar, pero no siempre es necesario.', rasgos: []},
            {texto: 'No soy muy aficionado a jugar.', rasgos: [{t: 'playfulness', dir: -1}]},
        ],
    },
    {
        texto: '¿Cómo prefieres que tu perro se relacione con otros perros?',
        respuestas: [
            {texto: 'Muy sociable, le gusta hacer amigos.', rasgos: [{t: 'dogSociability', dir: 1}]},
            {texto: 'Prefiero que se lleve bien solo con algunos.', rasgos: []},
            {texto: 'No me importa si es amigable con los perros.', rasgos: []},
            {texto: 'Prefiero que no tenga contacto con otros perros.', rasgos: [{t: 'dogSociability', dir: -1}]},
        ],
    },
    {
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
 * Calcula la raza que mejor encaja con las respuestas
 * @param {Array} razas - Lista de razas
 * @param {Object} respuestas - Índice de respuesta elegida por pregunta
 * @returns {Object} Raza ganadora
 */
function calcularRaza(razas, respuestas) {
    const puntuar = (raza) => {
        const rasgosRaza = {...raza.behavior, ...raza.care}
        let puntos = 0
        preguntas.forEach((pregunta, i) => {
            const respuesta = pregunta.respuestas[respuestas[i]]
            respuesta?.rasgos.forEach(({t, dir, peso = 1}) => {
                const valor = rasgosRaza[t]
                if (typeof valor === 'number') {
                    puntos += peso * (dir > 0 ? valor : 6 - valor)
                }
            })
        })
        return puntos
    }

    // En caso de empate gana la raza más popular
    return razas
        .map(raza => ({raza, puntos: puntuar(raza)}))
        .sort((a, b) => b.puntos - a.puntos || b.raza.general.popularity - a.raza.general.popularity)[0]?.raza
}

/**
 * Componente del test de personalidad
 * @returns {JSX.Element}
 */
export default function Personalidad() {

    const {razas, loading, error} = useRazaContext()
    const [respuestas, setRespuestas] = useState({})
    const [result, setResult] = useState(null)

    if (loading) {
        return <Loading/>
    }

    if (error) {
        throw new Response(error, {status: 503})
    }

    const completas = Object.keys(respuestas).length === preguntas.length

    const enviar = (evento) => {
        evento.preventDefault()
        if (completas) {
            setResult(calcularRaza(razas, respuestas))
        }
    }

    return (
        <>
            <div id="area1">
                <div>
                    <h1 className="test-titulo">Test de Personalidad</h1>
                    <p className="test-titulo">¿Qué Raza de Perro Eres?</p>
                </div>
            </div>
            <div id="area2">
                <form className="contenedor-test" onSubmit={enviar}>
                    {preguntas.map((pregunta, i) => (
                        <fieldset className="pregunta" key={pregunta.texto}>
                            <legend className="texto-pregunta">{i + 1}. {pregunta.texto}</legend>
                            {pregunta.respuestas.map((respuesta, j) => (
                                <label className="respueta" key={respuesta.texto}>
                                    <input
                                        type="radio"
                                        name={`q${i + 1}`}
                                        value={j}
                                        className="entrada-respuesta"
                                        checked={respuestas[i] === j}
                                        onChange={() => setRespuestas(prev => ({...prev, [i]: j}))}
                                    />
                                    {respuesta.texto}
                                </label>
                            ))}
                        </fieldset>
                    ))}

                    <button type="submit" className="boton-envio-test" disabled={!completas}>
                        {completas
                            ? 'Enviar'
                            : `Responde todas las preguntas (${Object.keys(respuestas).length}/${preguntas.length})`}
                    </button>
                </form>
            </div>
            <div id="area3">
                {result && (
                    <div className="contenedor-resultado-test" role="status">
                        <h2 className="resultado-test-titulo">¡Tu Raza Perfecta es: {result.general.name}!</h2>
                        <p className="resultado-test-descripcion">{result.general.shortDescription}</p>
                        <Link to={`/razas/${result.id}`} className="resultado-test-link">
                            <img
                                src={result.images.small.studio}
                                alt={`Ver la ficha de ${result.general.name}`}
                                className="resultado-test-imagen"
                            />
                        </Link>
                    </div>
                )}
            </div>
        </>
    )
}
