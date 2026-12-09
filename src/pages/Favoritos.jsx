import {useCallback, useMemo, useState} from "react"
import {Link} from "react-router-dom"
import {useRazaContext} from "../context/RazasC.jsx"
import {useMetaPagina} from "../hooks/UseMetaPagina.jsx"
import {useFavoritos} from "../context/FavoritosC.jsx"
import Bloque from "../components/Bloque.jsx"
import {Loading} from "../components/Loading.jsx"
import Filtro from "../components/Filtro.jsx"
import Buscador from "../components/Buscador.jsx"
import Paginacion from "../components/Paginacion.jsx"
import {FILTRO_DEFECTO, useListaPaginada} from "../hooks/UseListaPaginada.jsx"
import SinResultados from "../components/SinResultados.jsx"
import {useSubirAlCambiarPagina} from "../hooks/UseSubirAlCambiarPagina.jsx"
import '../css/favoritos.css'
import '../css/listaRazas.css'

const OBJETOS_POR_PAGINA = 12

/**
 * Página de favoritos (guardados en este navegador)
 * @returns {JSX.Element}
 */
export default function Favoritos() {

    const {razas, loading, error} = useRazaContext()
    useMetaPagina('Mis favoritos', 'Las razas de perro que has guardado como favoritas en este navegador.')
    const {favoritos} = useFavoritos()

    const razasFavoritas = useMemo(
        () => (razas || []).filter(raza => favoritos.includes(raza.id)),
        [razas, favoritos]
    )
    const lista = useListaPaginada(razasFavoritas, OBJETOS_POR_PAGINA)
    const [filtrosAbiertos, setFiltrosAbiertos] = useState(false)
    const cerrarFiltros = useCallback(() => setFiltrosAbiertos(false), [])
    const inicioLista = useSubirAlCambiarPagina(lista.pagina)
    const conFiltros = razasFavoritas.length > OBJETOS_POR_PAGINA

    if (loading) {
        return <Loading/>
    }

    if (error) {
        throw new Response(error, {status: 503})
    }

    if (razasFavoritas.length === 0) {
        return (
            <div id='area1' className="razas-cabecera">
                <h1>Mis favoritos</h1>
                <div className="sin-resultados">
                    <span aria-hidden="true">⭐</span>
                    <p>Aún no tienes favoritos. Pulsa la estrella de cualquier raza para guardarla aquí;
                        se guardan en este navegador.</p>
                    <Link to="/razas" className="boton-principal">Ver razas</Link>
                </div>
            </div>
        )
    }

    return (
        <>
            {/* El filtro depende del total de favoritos, no del resultado filtrado, para poder limpiarlo siempre */}
            {conFiltros && (
                <Filtro abierto={filtrosAbiertos} onCerrar={cerrarFiltros}
                        grupos={lista.grupos} opciones={lista.opciones} filtro={lista.filtro} setFiltro={lista.setFiltro}
                        resultados={lista.razasFiltradas.length} filtroDefault={FILTRO_DEFECTO}/>
            )}
            <div id='area1' className="razas-cabecera">
                <h1>Mis favoritos</h1>
                <p className="razas-subtitulo">Las razas que has guardado en este navegador.</p>
            </div>
            <div id='area2' className="razas-area">
                <div className="contenedor-lista" ref={inicioLista}>
                    <Buscador filtro={lista.filtro} setFiltro={lista.setFiltro} filtroDefault={FILTRO_DEFECTO}
                              resultados={lista.razasFiltradas.length} total={razasFavoritas.length}
                              onAbrirFiltros={conFiltros ? () => setFiltrosAbiertos(true) : undefined}
                              filtrosAbiertos={filtrosAbiertos}/>
                    {lista.razasFiltradas.length === 0
                        ? <SinResultados texto="Ningún favorito coincide con la búsqueda."
                                         onLimpiar={() => lista.setFiltro({...FILTRO_DEFECTO, orden: lista.filtro.orden})}/>
                        : <Bloque mapaElementos={lista.razasActuales}/>}
                </div>
            </div>
            <div id='area3'>
                {lista.totalPaginas > 1 && (
                    <Paginacion pagina={lista.pagina} totalPaginas={lista.totalPaginas} paginacion={lista.paginacion}
                                pageNumbers={lista.pageNumbers} handlePageInput={lista.handlePageInput}/>
                )}
            </div>
        </>
    )
}
