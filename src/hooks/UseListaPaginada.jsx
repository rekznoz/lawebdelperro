import {useMemo, useState} from "react"

export const FILTRO_DEFECTO = {
    nombre: '',
    grupo: '',
    popularidad: 0,
    altura: 0,
    peso: 0,
    vida: 0
}

/**
 * Filtra las razas.
 * - nombre: contiene el texto
 * - grupo: igual
 * - popularidad: igual o mayor (1 a 5)
 * - altura, peso y vida: igual o menor (valores de la API en pulgadas, libras y años)
 * @param {Array} razas - Lista de razas
 * @param {Object} filtro - Filtro actual
 * @returns {Array} Razas que cumplen el filtro
 */
export function filtroRazas(razas, filtro) {
    if (!razas) {
        return []
    }
    const nombre = filtro.nombre.trim().toLowerCase()
    return razas.filter(({general}) =>
        (nombre === '' || general.name.toLowerCase().includes(nombre)) &&
        (filtro.grupo === '' || general.group === filtro.grupo) &&
        (filtro.popularidad === 0 || general.popularity >= filtro.popularidad) &&
        (filtro.altura === 0 || general.height <= filtro.altura) &&
        (filtro.peso === 0 || general.weight <= filtro.peso) &&
        (filtro.vida === 0 || general.lifespan <= filtro.vida)
    )
}

/**
 * Hook que filtra y pagina una lista de razas
 * @param {Array} razas - Lista de razas
 * @param {number} objetosPorPagina - Elementos por página
 * @returns {Object} Estado del filtro y la paginación
 */
export function useListaPaginada(razas, objetosPorPagina = 6) {
    const [pagina, setPagina] = useState(1)
    const [filtro, setFiltroInterno] = useState(FILTRO_DEFECTO)

    // Al cambiar el filtro se vuelve a la primera página
    const setFiltro = (nuevoFiltro) => {
        setFiltroInterno(nuevoFiltro)
        setPagina(1)
    }

    const razasFiltradas = useMemo(() => filtroRazas(razas, filtro), [razas, filtro])
    const totalPaginas = Math.max(1, Math.ceil(razasFiltradas.length / objetosPorPagina))
    const paginaActual = Math.min(pagina, totalPaginas)

    const razasActuales = razasFiltradas.slice((paginaActual - 1) * objetosPorPagina, paginaActual * objetosPorPagina)

    const grupos = useMemo(() => [...new Set((razas || []).map(raza => raza.general.group))].sort(), [razas])

    const pageNumbers = []
    for (let i = Math.max(1, paginaActual - 2); i <= Math.min(totalPaginas, paginaActual + 2); i++) {
        pageNumbers.push(i)
    }

    const paginacion = (numero) => {
        if (numero >= 1 && numero <= totalPaginas) {
            setPagina(numero)
        }
    }

    const handlePageInput = (event) => paginacion(parseInt(event.target.value, 10))

    return {
        filtro, setFiltro, grupos,
        razasFiltradas, razasActuales,
        pagina: paginaActual, totalPaginas, pageNumbers, paginacion, handlePageInput,
    }
}
