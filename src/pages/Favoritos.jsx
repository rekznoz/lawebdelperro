import {useMemo} from "react"
import {Link} from "react-router-dom"
import {useRazaContext} from "../context/RazasC.jsx"
import {useFavoritos} from "../context/FavoritosC.jsx"
import Bloque from "../components/Bloque.jsx"
import {Loading} from "../components/Loading.jsx"
import Filtro from "../components/Filtro.jsx"
import Buscador from "../components/Buscador.jsx"
import Paginacion from "../components/Paginacion.jsx"
import {FILTRO_DEFECTO, useListaPaginada} from "../hooks/UseListaPaginada.jsx"
import '../css/favoritos.css'

const OBJETOS_POR_PAGINA = 6

/**
 * Página de favoritos (guardados en este navegador)
 * @returns {JSX.Element}
 */
export default function Favoritos() {

    const {razas, loading, error} = useRazaContext()
    const {favoritos} = useFavoritos()

    const razasFavoritas = useMemo(
        () => (razas || []).filter(raza => favoritos.includes(raza.id)),
        [razas, favoritos]
    )
    const lista = useListaPaginada(razasFavoritas, OBJETOS_POR_PAGINA)

    if (loading) {
        return <Loading/>
    }

    if (error) {
        throw new Response(error, {status: 503})
    }

    if (razasFavoritas.length === 0) {
        return (
            <div id='area1'>
                <div>
                    <h1>No hay favoritos</h1>
                    <p>Pulsa la estrella de cualquier raza en la <Link to="/razas">lista de razas</Link> para
                        guardarla aquí. Se guardan en este navegador.</p>
                </div>
            </div>
        )
    }

    return (
        <>
            {/* El filtro depende del total de favoritos, no del resultado filtrado, para poder limpiarlo siempre */}
            {razasFavoritas.length > OBJETOS_POR_PAGINA && (
                <Filtro grupos={lista.grupos} opciones={lista.opciones} filtro={lista.filtro} setFiltro={lista.setFiltro}
                        resultados={lista.razasFiltradas.length} filtroDefault={FILTRO_DEFECTO}/>
            )}
            <div id='area1'>
                <h1>Mis favoritos</h1>
            </div>
            <div id='area2'>
                <div className="contenedor-lista">
                    <Buscador filtro={lista.filtro} setFiltro={lista.setFiltro}
                              resultados={lista.razasFiltradas.length} total={razasFavoritas.length}/>
                    {lista.razasFiltradas.length === 0
                        ? <p role="status">Ningún favorito coincide con los filtros.</p>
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
