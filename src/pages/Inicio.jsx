import '../css/inicio.css'

import {useMemo, useState} from "react"
import {Link, useNavigate} from "react-router-dom"
import RazaDelDia, {elegirRazaDelDia} from "../components/RazaDelDia.jsx"
import {useRazaContext} from "../context/RazasC.jsx"
import {useFavoritos} from "../context/FavoritosC.jsx"
import {Loading} from "../components/Loading.jsx"
import {GRUPOS, traducir} from "../utils/traducciones.js"

import iconoFiltro from '../assets/inicio/filtro.png'
import iconoTest from '../assets/navbar/personalidad.png'
import iconoFavoritos from '../assets/inicio/favorito.png'
import iconoRazas from '../assets/navbar/razas.png'

const ACCESOS = [
    {titulo: 'Explora razas', icono: iconoRazas, ruta: '/razas',
        texto: 'Fotos, medidas, carácter y cuidados de cada raza, en una ficha clara.'},
    {titulo: 'Filtra a tu medida', icono: iconoFiltro, ruta: '/razas',
        texto: 'Tamaño, energía, pelo, si es bueno con niños, si ladra poco… y mucho más.'},
    {titulo: 'Haz el test', icono: iconoTest, ruta: '/test',
        texto: 'Responde 10 preguntas y descubre qué raza encaja contigo.'},
    {titulo: 'Guarda favoritos', icono: iconoFavoritos, ruta: '/favoritos',
        texto: 'Marca las que te gusten con la estrella. Sin registros: se quedan en tu navegador.'},
]

const BARAJAR = (lista) => {
    const copia = [...lista]
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]]
    }
    return copia
}

/**
 * Componente de la página de inicio
 * @returns {JSX.Element} Componente
 */
export default function Inicio() {

    const {razas, loading, error} = useRazaContext()
    const {favoritos} = useFavoritos()
    const navegar = useNavigate()
    const [busqueda, setBusqueda] = useState('')

    // Tres fotos al azar para la portada (entre las razas más populares)
    const portada = useMemo(() => {
        if (!razas) return []
        return BARAJAR(razas.filter(r => r.general.popularity >= 4)).slice(0, 3)
    }, [razas])

    // Un grupo por tarjeta, con la foto de su raza más popular
    const grupos = useMemo(() => {
        if (!razas) return []
        const porGrupo = {}
        razas.forEach(raza => {
            const g = raza.general.group
            porGrupo[g] ??= {grupo: g, total: 0, foto: raza}
            porGrupo[g].total++
            if (raza.general.popularity > porGrupo[g].foto.general.popularity) porGrupo[g].foto = raza
        })
        return Object.values(porGrupo).sort((a, b) => b.total - a.total)
    }, [razas])

    const razaDelDia = useMemo(() => elegirRazaDelDia(razas), [razas])

    if (loading) {
        return <Loading/>
    }

    if (error) {
        throw new Response(error, {status: 503})
    }

    const buscar = (evento) => {
        evento.preventDefault()
        const texto = busqueda.trim()
        navegar(texto ? `/razas?nombre=${encodeURIComponent(texto)}` : '/razas')
    }

    return (
        <div className="inicio">
            {/* Portada */}
            <section className="inicio-portada">
                <div className="inicio-portada-texto">
                    <p className="inicio-antetitulo">🐾 La Web del Perro</p>
                    <h1>Encuentra el perro que encaja contigo</h1>
                    <p className="inicio-entradilla">
                        Descubre {razas?.length || 0} razas, compáralas por tamaño, carácter y cuidados, y guarda tus
                        favoritas. Si no sabes por dónde empezar, el test te ayuda a decidir.
                    </p>
                    <form className="inicio-buscador" role="search" onSubmit={buscar}>
                        <label htmlFor="inicioBuscar" className="sr-only">Buscar raza por nombre</label>
                        <input id="inicioBuscar" type="search" placeholder="Busca una raza: Beagle, Akita…"
                               value={busqueda} onChange={e => setBusqueda(e.target.value)} autoComplete="off"/>
                        <button type="submit" className="boton-principal">Buscar</button>
                    </form>
                    <div className="inicio-botones">
                        <Link to="/razas" className="boton-principal">Ver todas las razas</Link>
                        <Link to="/test" className="boton-secundario">Hacer el test</Link>
                    </div>
                    <dl className="inicio-cifras">
                        <div><dt>razas</dt><dd>{razas?.length || 0}</dd></div>
                        <div><dt>grupos</dt><dd>{grupos.length}</dd></div>
                        <div><dt>en tus favoritos</dt><dd>{favoritos.length}</dd></div>
                    </dl>
                </div>
                <div className="inicio-collage" aria-hidden="true">
                    {portada.map((raza, i) => (
                        <img key={raza.id} className={`inicio-collage-foto inicio-collage-foto--${i}`}
                             src={raza.images.small.outdoors} alt="" width="300" height="300"/>
                    ))}
                </div>
            </section>

            {/* Accesos */}
            <section className="inicio-seccion" aria-labelledby="titulo-accesos">
                <h2 id="titulo-accesos" className="inicio-titulo">¿Qué puedes hacer aquí?</h2>
                <ul className="inicio-accesos">
                    {ACCESOS.map(({titulo, icono, ruta, texto}) => (
                        <li key={titulo}>
                            <Link to={ruta} className="inicio-acceso">
                                <span className="inicio-acceso-icono"><img src={icono} alt=""/></span>
                                <h3>{titulo}</h3>
                                <p>{texto}</p>
                                <span className="inicio-acceso-flecha" aria-hidden="true">→</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>

            {/* Raza del día */}
            <RazaDelDia raza={razaDelDia}/>

            {/* Grupos */}
            {grupos.length > 0 && (
                <section className="inicio-seccion" aria-labelledby="titulo-grupos">
                    <h2 id="titulo-grupos" className="inicio-titulo">Explora por grupo</h2>
                    <ul className="inicio-grupos">
                        {grupos.map(({grupo, total, foto}) => (
                            <li key={grupo}>
                                <Link to={`/razas?grupo=${encodeURIComponent(grupo)}`} className="inicio-grupo">
                                    <img src={foto.images.small.outdoors} alt="" loading="lazy" width="300" height="300"/>
                                    <span className="inicio-grupo-texto">
                                        <strong>{traducir(GRUPOS, grupo)}</strong>
                                        <small>{total} razas</small>
                                    </span>
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link to="/razas" className="inicio-grupo inicio-grupo--todas">
                                <span className="inicio-grupo-texto">
                                    <strong>Todas las razas</strong>
                                    <small>{razas?.length || 0} razas →</small>
                                </span>
                            </Link>
                        </li>
                    </ul>
                </section>
            )}

            {/* Llamada al test */}
            <section className="inicio-llamada">
                <div>
                    <h2>¿No sabes qué raza elegir?</h2>
                    <p>Haz el test de personalidad y te diremos cuál encaja mejor con tu forma de vida.</p>
                </div>
                <Link to="/test" className="inicio-llamada-boton">Empezar el test →</Link>
            </section>
        </div>
    )
}
