import Filtro from "../components/Filtro.jsx"
import Buscador from "../components/Buscador.jsx"
import Paginacion from "../components/Paginacion.jsx"
import Bloque from "../components/Bloque.jsx"
import {useRazaContext} from "../context/RazasC.jsx"
import {Loading} from "../components/Loading.jsx"
import {FILTRO_DEFECTO, useListaPaginada} from "../hooks/UseListaPaginada.jsx"

import '../css/listaRazas.css'

/**
 * Componente que muestra una lista de razas
 * @returns {JSX.Element}
 */
export default function ListaRazas() {

    const {razas, loading, error} = useRazaContext()
    const lista = useListaPaginada(razas)

    if (loading) {
        return <Loading/>
    }

    if (error) {
        throw new Response(error, {status: 503})
    }

    return (
        <>
            <Filtro grupos={lista.grupos} opciones={lista.opciones} filtro={lista.filtro} setFiltro={lista.setFiltro}
                    resultados={lista.razasFiltradas.length} filtroDefault={FILTRO_DEFECTO}/>
            <div id='area1'>
                <h1>Lista de Razas</h1>
            </div>
            <div id='area2'>
                <div className="contenedor-lista">
                    <Buscador filtro={lista.filtro} setFiltro={lista.setFiltro}
                              resultados={lista.razasFiltradas.length} total={razas?.length || 0}/>
                    {lista.razasFiltradas.length === 0
                        ? <p role="status">Ninguna raza coincide con los filtros.</p>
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
