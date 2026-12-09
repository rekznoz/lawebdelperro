// Traducciones de los valores en inglés que devuelve la API

export const GRUPOS = {
    Companion: 'Compañía',
    Guardian: 'Guardián',
    Herding: 'Pastoreo',
    Hound: 'Sabueso',
    Sporting: 'Deportivo',
    Terrier: 'Terrier',
    Working: 'Trabajo',
}

export const ESTILOS_PELO = {
    Straight: 'Liso',
    Wavy: 'Ondulado',
    Wire: 'Duro',
    Curly: 'Rizado',
    Hairless: 'Sin pelo',
    Corded: 'En cordones',
}

export const TEXTURAS_PELO = {
    Rough: 'Áspero',
    Smooth: 'Suave',
    Silky: 'Sedoso',
}

export const PERSONALIDAD = {
    Adaptable: 'Adaptable',
    Brave: 'Valiente',
    Companionable: 'Buen compañero',
    Confident: 'Seguro',
    Curious: 'Curioso',
    Dignified: 'Digno',
    Faithful: 'Fiel',
    Friendly: 'Amistoso',
    Happy: 'Alegre',
    Hardworking: 'Trabajador',
    Independent: 'Independiente',
    Intelligent: 'Inteligente',
    Lively: 'Vivaz',
    Loving: 'Cariñoso',
    Obedient: 'Obediente',
    Playful: 'Juguetón',
    Polite: 'Educado',
    Relaxed: 'Tranquilo',
    Reliable: 'Fiable',
    Tolerant: 'Tolerante',
    Vigilant: 'Vigilante',
}

/**
 * Devuelve la traducción de un valor o el propio valor si no hay traducción
 * @param {Object} tabla - Tabla de traducciones
 * @param {string} valor - Valor en inglés
 * @returns {string}
 */
export const traducir = (tabla, valor) => tabla[valor] || valor
