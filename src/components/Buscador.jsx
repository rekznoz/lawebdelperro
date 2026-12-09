import {ATAJOS, ORDENES_FILTRO, filtrosActivos} from "../utils/filtros.js"

/**
 * Barra de búsqueda y filtros rápidos, siempre visible encima de la lista
 * @param {Object} atributos - Atributos del componente
 * @param {Object} atributos.filtro - Filtro actual
 * @param {Function} atributos.setFiltro - Función para cambiar el filtro
 * @param {Object} atributos.filtroDefault - Filtro por defecto
 * @param {number} atributos.resultados - Número de razas que cumplen el filtro
 * @param {number} atributos.total - Número total de razas
 * @param {Function} [atributos.onAbrirFiltros] - Abre el panel de filtros (sin él no se muestra el botón)
 * @param {boolean} [atributos.filtrosAbiertos] - Si el panel está abierto
 * @returns {JSX.Element} Componente
 */
export default function Buscador({filtro, setFiltro, filtroDefault, resultados, total, onAbrirFiltros, filtrosAbiertos}) {

    const cambiar = (campo, valor) => setFiltro({...filtro, [campo]: valor})
    const activos = filtrosActivos(filtro, filtroDefault)
    const hayBusqueda = activos.length > 0 || filtro.nombre !== ''

    const alternarAtajo = ({campo, valor}) =>
        cambiar(campo, filtro[campo] === valor ? filtroDefault[campo] : valor)

    return (
        <div className="barra-razas">
            <div className="barra-razas-fila">
                <div className="buscador" role="search">
                    <label htmlFor="buscadorNombre" className="sr-only">Buscar raza por nombre</label>
                    <span className="buscador-icono" aria-hidden="true">🔍</span>
                    <input
                        id="buscadorNombre"
                        type="search"
                        className="buscador-entrada"
                        placeholder="Buscar raza por nombre..."
                        value={filtro.nombre}
                        onChange={e => cambiar('nombre', e.target.value)}
                        autoComplete="off"
                    />
                </div>
                <label htmlFor="filtroOrden" className="sr-only">Ordenar por</label>
                <select id="filtroOrden" className="barra-razas-orden" value={filtro.orden}
                        onChange={e => cambiar('orden', e.target.value)}>
                    {ORDENES_FILTRO.map(([valor, texto]) => <option key={valor} value={valor}>{texto}</option>)}
                </select>
                {onAbrirFiltros && (
                    <button type="button" className="barra-razas-filtros" onClick={onAbrirFiltros}
                            aria-expanded={!!filtrosAbiertos} aria-controls="panel-filtros">
                        <span aria-hidden="true">⚙</span> Filtros
                        {activos.length > 0 && <span className="barra-razas-contador">{activos.length}</span>}
                    </button>
                )}
            </div>

            <div className="barra-razas-atajos" role="group" aria-label="Filtros rápidos">
                {ATAJOS.map(atajo => {
                    const activo = filtro[atajo.campo] === atajo.valor
                    return (
                        <button key={atajo.texto} type="button" aria-pressed={activo}
                                className={`chip ${activo ? 'chip--activo' : ''}`}
                                onClick={() => alternarAtajo(atajo)}>
                            {atajo.texto}
                        </button>
                    )
                })}
            </div>

            <div className="barra-razas-estado">
                <p className="buscador-resultados" aria-live="polite">
                    {resultados === total
                        ? <><strong>{total}</strong> razas</>
                        : <><strong>{resultados}</strong> de {total} razas</>}
                </p>
                {activos.length > 0 && (
                    <ul className="barra-razas-activos" aria-label="Filtros aplicados">
                        {activos.map(({campo, texto}) => (
                            <li key={campo}>
                                <button type="button" className="chip chip--quitar"
                                        onClick={() => cambiar(campo, filtroDefault[campo])}
                                        aria-label={`Quitar filtro: ${texto}`}>
                                    {texto} <span aria-hidden="true">✕</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
                {hayBusqueda && (
                    <button type="button" className="barra-razas-limpiar"
                            onClick={() => setFiltro({...filtroDefault, orden: filtro.orden})}>
                        Limpiar todo
                    </button>
                )}
            </div>
        </div>
    )
}
