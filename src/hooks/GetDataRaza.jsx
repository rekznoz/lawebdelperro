import {getRazas} from "./GetRazas.jsx"

/**
 * Loader de la ruta /razas/:id
 * @param {Object} params - Parámetros de la ruta
 * @param {string} params.id - Id de la raza
 * @returns {Promise<{raza: Object}>} Datos de la raza
 */
export async function GetDataRaza({params}) {
    const {razas, error} = await getRazas()

    if (!razas) {
        throw new Response(error || 'No se pudo conectar con la API de razas', {status: 503})
    }

    const raza = razas.find(raza => raza.id.toLowerCase() === params.id.toLowerCase())

    if (!raza) {
        throw new Response('Esa raza no existe', {status: 404})
    }

    return {raza}
}
