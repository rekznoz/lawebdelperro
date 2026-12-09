import '../css/filtro.css'
import {useState} from "react"
import {librasAKg, pulgadasACm} from "../utils/unidades.js"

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

/**
 * Componente que muestra un filtro de búsqueda
 * @param {Object} atributos - Atributos del componente
 * @param {Array} atributos.grupos - Lista de grupos
 * @param {Object} atributos.filtro - Filtro actual
 * @param {Function} atributos.setFiltro - Función para cambiar el filtro
 * @param {Object} atributos.filtroDefault - Filtro por defecto
 * @returns {JSX.Element} Componente
 */
export default function Filtro({grupos, filtro, setFiltro, filtroDefault}) {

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
                            <option key={grupo} value={grupo}>{grupo}</option>
                        ))}
                    </select>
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
                </div>
            </div>
        </div>
    )
}
