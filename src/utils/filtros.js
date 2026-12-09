import {librasAKg, pulgadasACm} from "./unidades.js"
import {ESTILOS_PELO, GRUPOS, PERSONALIDAD, TEXTURAS_PELO, traducir} from "./traducciones.js"

const sinLimite = 'Sin límite'

// Controles deslizantes (valores de la API: pulgadas, libras y años)
export const RANGOS_FILTRO = [
    {campo: 'popularidad', id: 'filtroPopularidad', titulo: 'Popularidad mínima', max: 5,
        texto: v => v === 0 ? 'Cualquiera' : `${v} de 5`, etiqueta: v => `Popularidad ≥ ${v}`},
    {campo: 'altura', id: 'filtroAltura', titulo: 'Altura máxima', max: 30,
        texto: v => v === 0 ? sinLimite : `${pulgadasACm(v)} cm`, etiqueta: v => `Hasta ${pulgadasACm(v)} cm`},
    {campo: 'peso', id: 'filtroPeso', titulo: 'Peso máximo', max: 175,
        texto: v => v === 0 ? sinLimite : `${librasAKg(v)} kg`, etiqueta: v => `Hasta ${librasAKg(v)} kg`},
    {campo: 'vida', id: 'filtroVida', titulo: 'Esperanza de vida máxima', max: 17,
        texto: v => v === 0 ? sinLimite : `${v} años`, etiqueta: v => `Vida ≤ ${v} años`},
]

// Desplegables con opciones fijas
export const DESPLEGABLES = [
    {campo: 'tamano', id: 'filtroTamano', titulo: 'Tamaño', items: [
        ['pequeno', 'Pequeño'], ['mediano', 'Mediano'], ['grande', 'Grande']]},
    {campo: 'energia', id: 'filtroEnergia', titulo: 'Energía', items: [
        ['tranquila', 'Tranquila'], ['activa', 'Activa'], ['muyActiva', 'Muy activa']]},
    {campo: 'pelo', id: 'filtroPelo', titulo: 'Largo del pelo', items: [
        ['corto', 'Corto'], ['medio', 'Medio'], ['largo', 'Largo']]},
]

// Desplegables cuyas opciones salen de los propios datos
export const DESPLEGABLES_DATOS = [
    {campo: 'estiloPelo', id: 'filtroEstiloPelo', titulo: 'Tipo de pelo', opciones: 'estilosPelo', tabla: ESTILOS_PELO},
    {campo: 'texturaPelo', id: 'filtroTexturaPelo', titulo: 'Textura del pelo', opciones: 'texturasPelo', tabla: TEXTURAS_PELO},
    {campo: 'rasgo', id: 'filtroRasgo', titulo: 'Personalidad', opciones: 'rasgos', tabla: PERSONALIDAD},
]

// Casillas, agrupadas por tema
export const CASILLAS_FILTRO = [
    {grupo: 'Convivencia', items: [
        ['ninos', 'Ideal con niños'],
        ['perros', 'Sociable con otros perros'],
        ['carinoso', 'Muy cariñoso con la familia'],
        ['extranos', 'Amigable con extraños'],
        ['adaptable', 'Se adapta a cualquier hogar'],
    ]},
    {grupo: 'Carácter', items: [
        ['jugueton', 'Muy juguetón'],
        ['guardian', 'Buen guardián'],
        ['facilEntrenar', 'Fácil de entrenar'],
        ['pocosLadridos', 'Ladra poco'],
    ]},
    {grupo: 'Cuidados', items: [
        ['pocaMuda', 'Suelta poco pelo'],
        ['pocoAseo', 'Poco cuidado del pelo'],
        ['babeaPoco', 'Casi no babea'],
        ['unaCapa', 'Pelo de una sola capa'],
    ]},
]

// Atajos que se ven siempre encima de la lista
export const ATAJOS = [
    {texto: 'Pequeños', campo: 'tamano', valor: 'pequeno'},
    {texto: 'Grandes', campo: 'tamano', valor: 'grande'},
    {texto: 'Con niños', campo: 'ninos', valor: true},
    {texto: 'Ladra poco', campo: 'pocosLadridos', valor: true},
    {texto: 'Suelta poco pelo', campo: 'pocaMuda', valor: true},
    {texto: 'Fácil de entrenar', campo: 'facilEntrenar', valor: true},
    {texto: 'Muy activos', campo: 'energia', valor: 'muyActiva'},
    {texto: 'Tranquilos', campo: 'energia', valor: 'tranquila'},
]

export const ORDENES_FILTRO = [
    ['nombre', 'Nombre (A-Z)'],
    ['popularidad', 'Más populares'],
    ['pequenos', 'Más pequeños primero'],
    ['grandes', 'Más grandes primero'],
]

/**
 * Lista legible de los filtros en uso (sin contar nombre ni orden)
 * @param {Object} filtro - Filtro actual
 * @param {Object} filtroDefecto - Filtro por defecto
 * @returns {Array<{campo: string, texto: string}>} Filtros activos
 */
export function filtrosActivos(filtro, filtroDefecto) {
    const activos = []
    const cambiado = campo => filtro[campo] !== filtroDefecto[campo]
    if (cambiado('grupo')) activos.push({campo: 'grupo', texto: traducir(GRUPOS, filtro.grupo)})
    DESPLEGABLES.forEach(({campo, titulo, items}) => {
        if (cambiado(campo)) activos.push({campo, texto: `${titulo}: ${Object.fromEntries(items)[filtro[campo]]}`})
    })
    DESPLEGABLES_DATOS.forEach(({campo, titulo, tabla}) => {
        if (cambiado(campo)) activos.push({campo, texto: `${titulo}: ${traducir(tabla, filtro[campo])}`})
    })
    CASILLAS_FILTRO.flatMap(g => g.items).forEach(([campo, texto]) => {
        if (filtro[campo]) activos.push({campo, texto})
    })
    RANGOS_FILTRO.forEach(({campo, etiqueta}) => {
        if (cambiado(campo)) activos.push({campo, texto: etiqueta(filtro[campo])})
    })
    return activos
}
