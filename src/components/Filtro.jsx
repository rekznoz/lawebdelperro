import '../css/filtro.css'
import {useState} from "react"
import {librasAKg, pulgadasACm} from "../utils/unidades.js"
import {ESTILOS_PELO, GRUPOS, PERSONALIDAD, TEXTURAS_PELO, traducir} from "../utils/traducciones.js"

const sinLimite = 'Sin límite'

// Controles numéricos del filtro
const rangos = [
    {campo: 'popularidad', id: 'filtroPopularidad', titulo: 'Popularidad mínima', max: 5,
        texto: v => v === 0 ? 'Cualquiera' : `${v} de 5`},
    {campo: 'altura', id: 'filtroAltura', titulo: 'Altura máxima', max: 30,
        texto: v => v === 0 ? sinLimite : `${pulgadasACm(v)} cm`},
    {campo: 'peso', id: 'filtroPeso', titulo: 'Peso máximo', max: 175,
        texto: v => v === 0 ? sinLimite : `${librasAKg(v)} kg`},
    {campo: 'vida', id: 'filtroVida', titulo: 'Esperanza de vida máxima', max: 17,
        texto: v => v === 0 ? sinLimite : `${v} años`},
]

// Desplegables con opciones fijas
const desplegables = [
    {campo: 'tamano', id: 'filtroTamano', titulo: 'Tamaño', items: [
        ['pequeno', 'Pequeño'], ['mediano', 'Mediano'], ['grande', 'Grande']]},
    {campo: 'energia', id: 'filtroEnergia', titulo: 'Energía', items: [
        ['tranquila', 'Tranquila'], ['activa', 'Activa'], ['muyActiva', 'Muy activa']]},
    {campo: 'pelo', id: 'filtroPelo', titulo: 'Largo del pelo', items: [
        ['corto', 'Corto'], ['medio', 'Medio'], ['largo', 'Largo']]},
]

const casillas = [
    ['ninos', 'Ideal con niños'],
    ['perros', 'Sociable con otros perros'],
    ['pocosLadridos', 'Ladra poco'],
    ['pocaMuda', 'Suelta poco pelo'],
    ['facilEntrenar', 'Fácil de entrenar'],
    ['carinoso', 'Muy cariñoso con la familia'],
    ['extranos', 'Amigable con extraños'],
    ['jugueton', 'Muy juguetón'],
    ['guardian', 'Buen guardián'],
    ['adaptable', 'Se adapta a cualquier hogar'],
    ['babeaPoco', 'Casi no babea'],
    ['pocoAseo', 'Poco cuidado del pelo'],
    ['unaCapa', 'Pelo de una sola capa'],
]

const ordenes = [
    ['nombre', 'Nombre (A-Z)'],
    ['popularidad', 'Más populares'],
    ['pequenos', 'Más pequeños primero'],
    ['grandes', 'Más grandes primero'],
]

/**
 * Componente que muestra un filtro de búsqueda
 * @param {Object} atributos - Atributos del componente
 * @param {Array} atributos.grupos - Lista de grupos
 * @param {Object} atributos.filtro - Filtro actual
 * @param {Function} atributos.setFiltro - Función para cambiar el filtro
 * @param {Object} [atributos.opciones] - Valores disponibles (estilos y texturas de pelo, rasgos)
 * @param {Object} atributos.filtroDefault - Filtro por defecto
 * @param {number} [atributos.resultados] - Número de razas que cumplen el filtro
 * @returns {JSX.Element} Componente
 */
export default function Filtro({grupos, opciones = {}, filtro, setFiltro, filtroDefault, resultados}) {

    const [isOpen, setIsOpen] = useState(false)

    const filtroActivo = Object.keys(filtroDefault).some(clave => filtro[clave] !== filtroDefault[clave])

    const cambiar = (campo, valor) => setFiltro({...filtro, [campo]: valor})

    return (
        <div className={`contenedorFiltro ${isOpen ? "open" : ""}`}>
            <div className="botones-filtros">
                <button
                    type="button"
                    className="abrirFiltro"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                    aria-controls="cuadro-filtro"
                >
                    <span aria-hidden="true">{isOpen ? "<" : ">"}</span>
                    <span className="texto-lado-boton">{isOpen ? "Cerrar Filtros" : "Abrir Filtros"}</span>
                </button>

                {/* Botón para limpiar filtros si se están usando */}
                {filtroActivo && (
                    <button type="button" className="limpiarFiltro" onClick={() => setFiltro(filtroDefault)}>
                        <span aria-hidden="true">X</span>
                        <span className="texto-lado-boton">Limpiar Filtros</span>
                    </button>
                )}
            </div>
            <div className="cuadroFiltro" id="cuadro-filtro">
                <h2>Filtros de Búsqueda</h2>
                {typeof resultados === 'number' && (
                    <p className="filtro-resultados" role="status">
                        {resultados === 1 ? '1 raza' : `${resultados} razas`}
                    </p>
                )}
                <div className="filtros">
                    <label htmlFor="filtroNombre">Nombre:</label>
                    <input
                        id="filtroNombre"
                        className='entradaFiltro'
                        type="search"
                        value={filtro.nombre}
                        onChange={e => cambiar('nombre', e.target.value)}
                        placeholder="Buscar..."
                    />
                    <label htmlFor="filtroGrupo">Grupo:</label>
                    <select
                        id="filtroGrupo"
                        className='entradaFiltro'
                        value={filtro.grupo}
                        onChange={e => cambiar('grupo', e.target.value)}>
                        <option value="">Todos</option>
                        {grupos.map(grupo => (
                            <option key={grupo} value={grupo}>{traducir(GRUPOS, grupo)}</option>
                        ))}
                    </select>
                    {desplegables.map(({campo, id, titulo, items}) => (
                        <div key={campo}>
                            <label htmlFor={id}>{titulo}:</label>
                            <select
                                id={id}
                                className='entradaFiltro'
                                value={filtro[campo]}
                                onChange={e => cambiar(campo, e.target.value)}>
                                <option value="">Cualquiera</option>
                                {items.map(([valor, texto]) => (
                                    <option key={valor} value={valor}>{texto}</option>
                                ))}
                            </select>
                        </div>
                    ))}
                    {[
                        {campo: 'estiloPelo', id: 'filtroEstiloPelo', titulo: 'Tipo de pelo', valores: opciones.estilosPelo, tabla: ESTILOS_PELO},
                        {campo: 'texturaPelo', id: 'filtroTexturaPelo', titulo: 'Textura del pelo', valores: opciones.texturasPelo, tabla: TEXTURAS_PELO},
                        {campo: 'rasgo', id: 'filtroRasgo', titulo: 'Personalidad', valores: opciones.rasgos, tabla: PERSONALIDAD},
                    ].filter(({valores}) => valores?.length).map(({campo, id, titulo, valores, tabla}) => (
                        <div key={campo}>
                            <label htmlFor={id}>{titulo}:</label>
                            <select
                                id={id}
                                className='entradaFiltro'
                                value={filtro[campo]}
                                onChange={e => cambiar(campo, e.target.value)}>
                                <option value="">Cualquiera</option>
                                {[...valores]
                                    .sort((a, b) => traducir(tabla, a).localeCompare(traducir(tabla, b)))
                                    .map(valor => (
                                        <option key={valor} value={valor}>{traducir(tabla, valor)}</option>
                                    ))}
                            </select>
                        </div>
                    ))}
                    <fieldset className="filtro-casillas">
                        <legend>Características:</legend>
                        {casillas.map(([campo, texto]) => (
                            <label key={campo} className="filtro-casilla">
                                <input
                                    type="checkbox"
                                    checked={filtro[campo]}
                                    onChange={e => cambiar(campo, e.target.checked)}
                                />
                                {texto}
                            </label>
                        ))}
                    </fieldset>
                    {rangos.map(({campo, id, titulo, max, texto}) => (
                        <div key={campo}>
                            <label htmlFor={id}>{titulo}: {texto(filtro[campo])}</label>
                            <input
                                type="range"
                                id={id}
                                className='entradaFiltro'
                                min="0"
                                max={max}
                                value={filtro[campo]}
                                aria-valuetext={texto(filtro[campo])}
                                onChange={e => cambiar(campo, parseInt(e.target.value, 10))}
                            />
                        </div>
                    ))}
                    <label htmlFor="filtroOrden">Ordenar por:</label>
                    <select
                        id="filtroOrden"
                        className='entradaFiltro'
                        value={filtro.orden}
                        onChange={e => cambiar('orden', e.target.value)}>
                        {ordenes.map(([valor, texto]) => (
                            <option key={valor} value={valor}>{texto}</option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    )
}
