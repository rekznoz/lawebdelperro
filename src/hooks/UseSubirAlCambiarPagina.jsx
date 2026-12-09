import {useEffect, useRef} from "react"

/**
 * Al cambiar de página, sube hasta el principio de la lista
 * @param {number} pagina - Página actual
 * @returns {Object} Referencia para el contenedor de la lista
 */
export function useSubirAlCambiarPagina(pagina) {
    const ref = useRef(null)
    const anterior = useRef(pagina)
    useEffect(() => {
        if (anterior.current !== pagina && ref.current && ref.current.getBoundingClientRect().top < 0) {
            ref.current.scrollIntoView({behavior: 'smooth', block: 'start'})
        }
        anterior.current = pagina
    }, [pagina])
    return ref
}
