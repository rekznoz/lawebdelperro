/**
 * Caja de búsqueda por nombre, siempre visible encima de la lista
 * @param {Object} atributos - Atributos del componente
 * @param {Object} atributos.filtro - Filtro actual
 * @param {Function} atributos.setFiltro - Función para cambiar el filtro
 * @param {number} atributos.resultados - Número de razas que cumplen el filtro
 * @param {number} atributos.total - Número total de razas
 * @returns {JSX.Element} Componente
 */
export default function Buscador({filtro, setFiltro, resultados, total}) {
    return (
        <div className="buscador" role="search">
            <label htmlFor="buscadorNombre" className="sr-only">Buscar raza por nombre</label>
            <input
                id="buscadorNombre"
                type="search"
                className="buscador-entrada"
                placeholder="Buscar raza por nombre..."
                value={filtro.nombre}
                onChange={e => setFiltro({...filtro, nombre: e.target.value})}
                autoComplete="off"
            />
            <p className="buscador-resultados" aria-live="polite">
                {resultados === total
                    ? `${total} razas`
                    : `${resultados} de ${total} razas`}
            </p>
        </div>
    )
}
