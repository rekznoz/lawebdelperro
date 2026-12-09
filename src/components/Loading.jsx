/**
 * Componente de carga mientras se cargan los demás componentes
 * @returns {JSX.Element} Componente
 */
export function Loading() {
    return (
        <div id="cargador" role="status" aria-label="Cargando">
            <div id="spinner"></div>
        </div>
    )
}
