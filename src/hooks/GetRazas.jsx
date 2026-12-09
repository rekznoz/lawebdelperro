/**
 * Acceso a la API de razas de perros.
 * La URL se puede cambiar con la variable de entorno VITE_RAZAS_API_URL.
 */
export const API_RAZAS_URL = import.meta.env.VITE_RAZAS_API_URL || 'https://v1-3k26ucvzka-uc.a.run.app'

// Promesa compartida: la lista se descarga una sola vez por visita
let peticionRazas = null

async function descargarRazas() {
    const response = await fetch(API_RAZAS_URL)

    if (!response.ok) {
        throw new Error(`Error al obtener las razas (${response.status})`)
    }

    const data = await response.json()
    const lista = Array.isArray(data) ? data : data?.data

    if (!Array.isArray(lista)) {
        throw new Error('La API de razas devolvió datos con un formato inesperado')
    }

    // Ordenar alfabéticamente
    return [...lista].sort((a, b) => a.general.name.localeCompare(b.general.name))
}

/**
 * Obtiene las razas de perros (con caché en memoria)
 * @returns {Promise<{razas: Array|null, error?: string}>}
 */
export async function getRazas() {
    if (!peticionRazas) {
        peticionRazas = descargarRazas().catch(error => {
            // Si falla, se permite reintentar en la siguiente llamada
            peticionRazas = null
            throw error
        })
    }
    try {
        return {razas: await peticionRazas}
    } catch (error) {
        console.error(error)
        return {razas: null, error: error.message}
    }
}
