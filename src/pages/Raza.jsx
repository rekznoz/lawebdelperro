import {useMemo} from "react"
import {Link, useLoaderData} from "react-router-dom"
import '../css/raza.css'
import Galeria from "../components/Galeria.jsx"
import Medidor from "../components/Medidor.jsx"
import Puntuacion from "../components/Puntuacion.jsx"
import Bloque from "../components/Bloque.jsx"
import {useRazaContext} from "../context/RazasC.jsx"
import {useMetaPagina} from "../hooks/UseMetaPagina.jsx"
import {useFavoritos} from "../context/FavoritosC.jsx"
import {librasAKg, pulgadasACm} from "../utils/unidades.js"
import {ESTILOS_PELO, GRUPOS, PERSONALIDAD, TEXTURAS_PELO, traducir} from "../utils/traducciones.js"

const TAMANOS = ['', 'Muy pequeño', 'Pequeño', 'Mediano', 'Grande', 'Muy grande']
const LARGOS = ['', 'Muy corto', 'Corto', 'Medio', 'Largo', 'Muy largo']

// Bloques de puntuaciones: [título, función que da el valor, extremo bajo, extremo alto]
const BLOQUES = [
    {titulo: 'Convivencia', icono: '🏡', rasgos: [
        ['Cariño con la familia', r => r.behavior.familyAffection, 'Independiente', 'Muy cariñoso'],
        ['Con niños', r => r.behavior.childFriendly, 'Con cuidado', 'Ideal'],
        ['Con otros perros', r => r.behavior.dogSociability, 'Prefiere estar solo', 'Muy sociable'],
        ['Con extraños', r => r.behavior.friendlinessToStrangers, 'Reservado', 'Muy amigable'],
        ['Adaptabilidad', r => r.behavior.adaptability, 'Necesita su sitio', 'Se adapta a todo'],
    ]},
    {titulo: 'Carácter', icono: '🐶', rasgos: [
        ['Juguetón', r => r.behavior.playfulness, 'Tranquilo', 'Siempre jugando'],
        ['Instinto protector', r => r.behavior.protectiveInstincts, 'Bajo', 'Buen guardián'],
        ['Ladridos', r => r.behavior.barkingFrequency, 'Silencioso', 'Muy ladrador'],
        ['Dificultad de entrenamiento', r => r.care.trainingDifficulty, 'Aprende fácil', 'Exigente'],
    ]},
    {titulo: 'Cuidados', icono: '🧴', rasgos: [
        ['Ejercicio diario', r => r.care.exerciseNeeds, 'Poco', 'Mucho'],
        ['Estimulación mental', r => r.care.mentalStimulationNeeds, 'Poca', 'Mucha'],
        ['Muda de pelo', r => r.care.sheddingAmount, 'Casi nada', 'Mucha'],
        ['Cepillado y aseo', r => r.care.groomingFrequency, 'Ocasional', 'Frecuente'],
        ['Babeo', r => r.physical.droolingFrequency, 'Casi nada', 'Mucho'],
    ]},
]

// Puntos fuertes que se destacan arriba
const DESTACADOS = [
    [r => r.behavior.childFriendly >= 5, '👶 Ideal con niños'],
    [r => r.behavior.familyAffection >= 5, '❤️ Muy cariñoso'],
    [r => r.behavior.dogSociability >= 4, '🐕 Sociable con perros'],
    [r => r.behavior.barkingFrequency <= 2, '🤫 Ladra poco'],
    [r => r.care.sheddingAmount <= 2, '🧹 Suelta poco pelo'],
    [r => r.care.trainingDifficulty <= 2, '🎓 Fácil de entrenar'],
    [r => r.behavior.protectiveInstincts >= 5, '🛡️ Buen guardián'],
    [r => r.care.exerciseNeeds >= 5, '🏃 Muy activo'],
    [r => r.care.exerciseNeeds <= 2, '🛋️ Tranquilo en casa'],
    [r => r.behavior.adaptability >= 5, '🏙️ Se adapta a pisos'],
]

/**
 * Componente que muestra la página de una raza
 * @returns {JSX.Element}
 */
export default function Raza() {

    const {raza} = useLoaderData()
    const {razas} = useRazaContext()
    const {esFavorito, alternarFavorito} = useFavoritos()

    const nombre = raza.general.name
    const favorito = esFavorito(raza.id)
    const imagenes = [
        {src: raza.images.large.outdoors, alt: `${nombre} al aire libre`},
        {src: raza.images.large.indoors, alt: `${nombre} en casa`},
        {src: raza.images.large.studio, alt: `${nombre} en estudio`},
    ]
    const destacados = DESTACADOS.filter(([cumple]) => cumple(raza)).map(([, texto]) => texto)

    // Raza anterior y siguiente en orden alfabético, y razas parecidas (mismo grupo y tamaño cercano)
    const {anterior, siguiente, parecidas} = useMemo(() => {
        if (!razas?.length) return {parecidas: []}
        const i = razas.findIndex(r => r.id === raza.id)
        const parecidas = razas
            .filter(r => r.id !== raza.id && r.general.group === raza.general.group)
            .sort((a, b) => Math.abs(a.physical.size - raza.physical.size) - Math.abs(b.physical.size - raza.physical.size)
                || b.general.popularity - a.general.popularity)
            .slice(0, 4)
        return {
            anterior: i > 0 ? razas[i - 1] : null,
            siguiente: i >= 0 && i < razas.length - 1 ? razas[i + 1] : null,
            parecidas,
        }
    }, [razas, raza])

    useMetaPagina(nombre, `${nombre}: ${traducir(GRUPOS, raza.general.group).toLowerCase()}, ${pulgadasACm(raza.general.height)} cm, ${librasAKg(raza.general.weight)} kg y ${raza.general.lifespan} años de vida. Carácter, cuidados y fotos en La Web del Perro.`)

    return (
        <article className="ficha">
            <nav className="ficha-migas" aria-label="Ruta">
                <Link to="/razas">← Todas las razas</Link>
            </nav>

            {/* Portada */}
            <header className="ficha-portada">
                <div className="ficha-portada-foto">
                    <img src={raza.images.large.outdoors} alt={`${nombre} al aire libre`} width="600" height="600"/>
                </div>
                <div className="ficha-portada-info">
                    <span className="ficha-grupo">{traducir(GRUPOS, raza.general.group)}</span>
                    <h1>{nombre}</h1>
                    <p className="ficha-resumen">{raza.general.shortDescription}</p>
                    <ul className="ficha-rasgos" aria-label="Personalidad">
                        {raza.general.personalityTraits.map(r => <li key={r}>{traducir(PERSONALIDAD, r)}</li>)}
                    </ul>
                    <dl className="ficha-cifras">
                        <div><dt>Altura</dt><dd>{pulgadasACm(raza.general.height)} cm</dd></div>
                        <div><dt>Peso</dt><dd>{librasAKg(raza.general.weight)} kg</dd></div>
                        <div><dt>Vida</dt><dd>{raza.general.lifespan} años</dd></div>
                        <div><dt>Popularidad</dt><dd><Puntuacion valor={raza.general.popularity}/></dd></div>
                    </dl>
                    <div className="ficha-acciones">
                        <button type="button" className={`ficha-favorito ${favorito ? 'es-favorito' : ''}`}
                                aria-pressed={favorito} onClick={() => alternarFavorito(raza.id)}>
                            {favorito ? '★ En tus favoritos' : '☆ Añadir a favoritos'}
                        </button>
                        {raza.general.rare && <span className="ficha-rara">Raza poco común</span>}
                    </div>
                </div>
            </header>

            {destacados.length > 0 && (
                <section className="ficha-destacados" aria-label="Puntos fuertes">
                    {destacados.map(texto => <span key={texto}>{texto}</span>)}
                </section>
            )}

            {/* Descripción y aspecto */}
            <div className="ficha-columnas">
                <section className="ficha-tarjeta ficha-descripcion">
                    <h2>Sobre el {nombre}</h2>
                    {raza.general.longDescription.split('\n').filter(Boolean).map((parrafo, i) => (
                        <p key={i}>{parrafo}</p>
                    ))}
                </section>
                <aside className="ficha-tarjeta ficha-aspecto">
                    <h2>Aspecto</h2>
                    <dl>
                        <div><dt>Tamaño</dt><dd>{TAMANOS[raza.physical.size] || '—'}</dd></div>
                        <div><dt>Largo del pelo</dt><dd>{LARGOS[raza.physical.coatLength] || '—'}</dd></div>
                        <div><dt>Tipo de pelo</dt><dd>{traducir(ESTILOS_PELO, raza.physical.coatStyle)}</dd></div>
                        <div><dt>Textura</dt><dd>{traducir(TEXTURAS_PELO, raza.physical.coatTexture)}</dd></div>
                        <div><dt>Doble capa</dt><dd>{raza.physical.doubleCoat ? 'Sí' : 'No'}</dd></div>
                        <div><dt>Longevidad</dt><dd><Puntuacion valor={raza.physical.lifespan}/></dd></div>
                    </dl>
                </aside>
            </div>

            {/* Puntuaciones */}
            <section className="ficha-puntuaciones" aria-labelledby="titulo-puntuaciones">
                <h2 id="titulo-puntuaciones" className="ficha-titulo-seccion">¿Cómo es convivir con él?</h2>
                <div className="ficha-bloques">
                    {BLOQUES.map(({titulo, icono, rasgos}) => (
                        <div className="ficha-tarjeta" key={titulo}>
                            <h3><span aria-hidden="true">{icono}</span> {titulo}</h3>
                            {rasgos.map(([t, valor, minimo, maximo]) => (
                                <Medidor key={t} titulo={t} valor={valor(raza)} minimo={minimo} maximo={maximo}/>
                            ))}
                        </div>
                    ))}
                </div>
            </section>

            <Galeria imagenes={imagenes}/>

            {parecidas.length > 0 && (
                <section className="ficha-similares" aria-labelledby="titulo-similares">
                    <h2 id="titulo-similares" className="ficha-titulo-seccion">Razas parecidas</h2>
                    <Bloque mapaElementos={parecidas}/>
                </section>
            )}

            {(anterior || siguiente) && (
                <nav className="ficha-navegacion" aria-label="Otras razas">
                    {anterior
                        ? <Link to={`/razas/${anterior.id}`} rel="prev"><small>← Anterior</small>{anterior.general.name}</Link>
                        : <span/>}
                    {siguiente &&
                        <Link to={`/razas/${siguiente.id}`} rel="next"><small>Siguiente →</small>{siguiente.general.name}</Link>}
                </nav>
            )}
        </article>
    )
}
