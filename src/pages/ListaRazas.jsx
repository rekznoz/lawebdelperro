import {useCallback, useState} from "react"
import {useSearchParams} from "react-router-dom"
import Filtro from "../components/Filtro.jsx"
import Buscador from "../components/Buscador.jsx"
import Paginacion from "../components/Paginacion.jsx"
import Bloque from "../components/Bloque.jsx"
import SinResultados from "../components/SinResultados.jsx"
import {useSubirAlCambiarPagina} from "../hooks/UseSubirAlCambiarPagina.jsx"
import {useRazaContext} from "../context/RazasC.jsx"
import {useMetaPagina} from "../hooks/UseMetaPagina.jsx"
import {Loading} from "../components/Loading.jsx"
import {FILTRO_DEFECTO, useListaPaginada} from "../hooks/UseListaPaginada.jsx"

import '../css/listaRazas.css'

const OBJETOS_POR_PAGINA = 12

/**
 * Componente que muestra una lista de razas
 * @returns {JSX.Element}
 */
export default function ListaRazas() {

    const {razas, loading, error} = useRazaContext()
    useMetaPagina('Razas de perro', 'Lista de 209 razas de perro con buscador y filtros por tamaño, energía, pelo, carácter y cuidados.')
    // Desde el inicio se puede llegar con ?nombre=... o ?grupo=...
    const [parametros] = useSearchParams()
    const lista = useListaPaginada(razas, OBJETOS_POR_PAGINA, {
        ...(parametros.get('nombre') && {nombre: parametros.get('nombre')}),
        ...(parametros.get('grupo') && {grupo: parametros.get('grupo')}),
    })
    const [filtrosAbiertos, setFiltrosAbiertos] = useState(false)
    const cerrarFiltros = useCallback(() => setFiltrosAbiertos(false), [])
    const inicioLista = useSubirAlCambiarPagina(lista.pagina)

    if (loading) {
        return <Loading/>
    }

    if (error) {
        throw new Response(error, {status: 503})
    }

    return (
        <>
            <Filtro abierto={filtrosAbiertos} onCerrar={cerrarFiltros}
                    grupos={lista.grupos} opciones={lista.opciones} filtro={lista.filtro} setFiltro={lista.setFiltro}
                    resultados={lista.razasFiltradas.length} filtroDefault={FILTRO_DEFECTO}/>
            <div id='area1' className="razas-cabecera">
                <h1>Razas de perro</h1>
                <p className="razas-subtitulo">
                    Explora <strong>{razas?.length || 0} razas</strong>, filtra por lo que buscas y guarda tus favoritas.
                </p>
            </div>
            <div id='area2' className="razas-area">
                <div className="contenedor-lista" ref={inicioLista}>
                    <Buscador filtro={lista.filtro} setFiltro={lista.setFiltro} filtroDefault={FILTRO_DEFECTO}
                              resultados={lista.razasFiltradas.length} total={razas?.length || 0}
                              onAbrirFiltros={() => setFiltrosAbiertos(true)} filtrosAbiertos={filtrosAbiertos}/>
                    {lista.razasFiltradas.length === 0
                        ? <SinResultados onLimpiar={() => lista.setFiltro({...FILTRO_DEFECTO, orden: lista.filtro.orden})}/>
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
