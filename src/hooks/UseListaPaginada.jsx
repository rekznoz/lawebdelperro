import {useMemo, useState} from "react"

export const FILTRO_DEFECTO = {
    nombre: '',
    grupo: '',
    tamano: '',
    energia: '',
    pelo: '',
    estiloPelo: '',
    texturaPelo: '',
    rasgo: '',
    popularidad: 0,
    altura: 0,
    peso: 0,
    vida: 0,
    ninos: false,
    perros: false,
    pocosLadridos: false,
    pocaMuda: false,
    facilEntrenar: false,
    carinoso: false,
    extranos: false,
    jugueton: false,
    guardian: false,
    adaptable: false,
    babeaPoco: false,
    pocoAseo: false,
    unaCapa: false,
    orden: 'nombre',
}

// Rangos de la escala 1-5 de la API para los desplegables
const RANGOS = {
    tamano: {pequeno: [1, 2], mediano: [3, 3], grande: [4, 5]},
    energia: {tranquila: [1, 3], activa: [4, 4], muyActiva: [5, 5]},
    pelo: {corto: [1, 2], medio: [3, 3], largo: [4, 5]},
}

const enRango = (valor, tipo, opcion) => {
    if (!opcion) return true
    const [min, max] = RANGOS[tipo][opcion]
    return valor >= min && valor <= max
}

// Casillas: cada una exige un rasgo concreto
const CASILLAS = {
    ninos: raza => raza.behavior.childFriendly >= 5,
    perros: raza => raza.behavior.dogSociability >= 4,
    pocosLadridos: raza => raza.behavior.barkingFrequency <= 2,
    pocaMuda: raza => raza.care.sheddingAmount <= 2,
    facilEntrenar: raza => raza.care.trainingDifficulty <= 1,
    carinoso: raza => raza.behavior.familyAffection >= 5,
    extranos: raza => raza.behavior.friendlinessToStrangers >= 4,
    jugueton: raza => raza.behavior.playfulness >= 5,
    guardian: raza => raza.behavior.protectiveInstincts >= 5,
    adaptable: raza => raza.behavior.adaptability >= 5,
    babeaPoco: raza => raza.physical.droolingFrequency <= 1,
    pocoAseo: raza => raza.care.groomingFrequency <= 1,
    unaCapa: raza => raza.physical.doubleCoat === false,
}

const ORDENES = {
    nombre: (a, b) => a.general.name.localeCompare(b.general.name),
    popularidad: (a, b) => b.general.popularity - a.general.popularity || ORDENES.nombre(a, b),
    pequenos: (a, b) => a.general.weight - b.general.weight || ORDENES.nombre(a, b),
    grandes: (a, b) => b.general.weight - a.general.weight || ORDENES.nombre(a, b),
}

/**
 * Filtra las razas.
 * - nombre: contiene el texto
 * - grupo: igual
 * - tamaño, energía y pelo: rangos de la escala 1-5 de la API
 * - estilo y textura del pelo, rasgo de personalidad: igual
 * - casillas: cada una exige un rasgo (ver CASILLAS)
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
    const casillas = Object.keys(CASILLAS).filter(clave => filtro[clave])
    const filtradas = razas.filter(raza => {
        const {general, physical, care} = raza
        return (nombre === '' || general.name.toLowerCase().includes(nombre)) &&
            (filtro.grupo === '' || general.group === filtro.grupo) &&
            enRango(physical.size, 'tamano', filtro.tamano) &&
            enRango(care.exerciseNeeds, 'energia', filtro.energia) &&
            enRango(physical.coatLength, 'pelo', filtro.pelo) &&
            (filtro.estiloPelo === '' || physical.coatStyle === filtro.estiloPelo) &&
            (filtro.texturaPelo === '' || physical.coatTexture === filtro.texturaPelo) &&
            (filtro.rasgo === '' || general.personalityTraits.includes(filtro.rasgo)) &&
            (filtro.popularidad === 0 || general.popularity >= filtro.popularidad) &&
            (filtro.altura === 0 || general.height <= filtro.altura) &&
            (filtro.peso === 0 || general.weight <= filtro.peso) &&
            (filtro.vida === 0 || general.lifespan <= filtro.vida) &&
            casillas.every(clave => CASILLAS[clave](raza))
    })
    return filtradas.sort(ORDENES[filtro.orden] || ORDENES.nombre)
}

/**
 * Hook que filtra y pagina una lista de razas
 * @param {Array} razas - Lista de razas
 * @param {number} objetosPorPagina - Elementos por página
 * @param {Object} [filtroInicial] - Valores con los que empieza el filtro (p. ej. desde la URL)
 * @returns {Object} Estado del filtro y la paginación
 */
export function useListaPaginada(razas, objetosPorPagina = 6, filtroInicial = {}) {
    const [pagina, setPagina] = useState(1)
    const [filtro, setFiltroInterno] = useState(() => ({...FILTRO_DEFECTO, ...filtroInicial}))

    // Al cambiar el filtro se vuelve a la primera página
    const setFiltro = (nuevoFiltro) => {
        setFiltroInterno(nuevoFiltro)
        setPagina(1)
    }

    const razasFiltradas = useMemo(() => filtroRazas(razas, filtro), [razas, filtro])
    const totalPaginas = Math.max(1, Math.ceil(razasFiltradas.length / objetosPorPagina))
    const paginaActual = Math.min(pagina, totalPaginas)

    const razasActuales = razasFiltradas.slice((paginaActual - 1) * objetosPorPagina, paginaActual * objetosPorPagina)

    // Valores disponibles para los desplegables, sacados de los propios datos
    const opciones = useMemo(() => {
        const unicos = (fn) => [...new Set((razas || []).flatMap(fn))].sort()
        return {
            grupos: unicos(raza => [raza.general.group]),
            estilosPelo: unicos(raza => [raza.physical.coatStyle]),
            texturasPelo: unicos(raza => [raza.physical.coatTexture]),
            rasgos: unicos(raza => raza.general.personalityTraits),
        }
    }, [razas])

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
        filtro, setFiltro, opciones, grupos: opciones.grupos,
        razasFiltradas, razasActuales,
        pagina: paginaActual, totalPaginas, pageNumbers, paginacion, handlePageInput,
    }
}
