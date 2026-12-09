/**
 * Mensaje cuando ningún resultado cumple los filtros
 * @param {Object} atributos - Atributos del componente
 * @param {Function} atributos.onLimpiar - Quita todos los filtros
 * @param {string} [atributos.texto] - Texto a mostrar
 * @returns {JSX.Element} Componente
 */
export default function SinResultados({onLimpiar, texto = 'Ninguna raza coincide con la búsqueda.'}) {
    return (
        <div className="sin-resultados" role="status">
            <span aria-hidden="true">🐾</span>
            <p>{texto}</p>
            <button type="button" className="boton-principal" onClick={onLimpiar}>Quitar filtros</button>
        </div>
    )
}

