import "../css/paginacion.css"

/**
 * Componente que muestra la paginación
 * @param {Object} atributos - Atributos del componente
 * @param {number} atributos.pagina - Página actual
 * @param {number} atributos.totalPaginas - Total de páginas
 * @param {Function} atributos.paginacion - Función para cambiar de página
 * @param {Array} atributos.pageNumbers - Números de página
 * @param {Function} atributos.handlePageInput - Función para cambiar de página
 * @returns {JSX.Element} Componente
 */
export default function Paginacion({pagina, totalPaginas, paginacion, pageNumbers, handlePageInput}) {
    return (
        <nav className="paginacion" aria-label="Paginación">
            <div>
                <button
                    type="button"
                    disabled={pagina <= 1}
                    onClick={() => paginacion(pagina - 1)}
                    aria-label="Página anterior"
                >
                    &lt;-
                </button>
                {pageNumbers.map(numero => (
                    <button
                        type="button"
                        key={numero}
                        className={pagina === numero ? "activo" : ""}
                        onClick={() => paginacion(numero)}
                        aria-label={`Página ${numero}`}
                        aria-current={pagina === numero ? "page" : undefined}
                    >
                        {numero}
                    </button>
                ))}
                <button
                    type="button"
                    disabled={pagina >= totalPaginas}
                    onClick={() => paginacion(pagina + 1)}
                    aria-label="Página siguiente"
                >
                    -&gt;
                </button>
            </div>

            {/* Input para ir a una página directamente */}
            <div className="page-input">
                <input
                    type="number"
                    value={pagina}
                    min="1"
                    max={totalPaginas}
                    onChange={handlePageInput}
                    aria-label="Ir a la página"
                />
                <span> / {totalPaginas}</span>
            </div>
        </nav>
    )
}
