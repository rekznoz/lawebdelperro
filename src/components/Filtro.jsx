import '../css/filtro.css'
import {useEffect, useRef} from "react"
import {GRUPOS, traducir} from "../utils/traducciones.js"
import {CASILLAS_FILTRO, DESPLEGABLES, DESPLEGABLES_DATOS, RANGOS_FILTRO} from "../utils/filtros.js"

/**
 * Panel lateral con todos los filtros
 * @param {Object} atributos - Atributos del componente
 * @param {boolean} atributos.abierto - Si el panel está abierto
 * @param {Function} atributos.onCerrar - Cierra el panel
 * @param {Array} atributos.grupos - Lista de grupos
 * @param {Object} [atributos.opciones] - Valores disponibles (estilos y texturas de pelo, rasgos)
 * @param {Object} atributos.filtro - Filtro actual
 * @param {Function} atributos.setFiltro - Función para cambiar el filtro
 * @param {Object} atributos.filtroDefault - Filtro por defecto
 * @param {number} atributos.resultados - Número de razas que cumplen el filtro
 * @returns {JSX.Element} Componente
 */
export default function Filtro({abierto, onCerrar, grupos, opciones = {}, filtro, setFiltro, filtroDefault, resultados}) {

    const panel = useRef(null)
    const cambiar = (campo, valor) => setFiltro({...filtro, [campo]: valor})

    // Escape cierra el panel y el foco entra en él al abrirse
    useEffect(() => {
        if (!abierto) return
        panel.current?.querySelector('button, select, input')?.focus()
        const teclado = e => { if (e.key === 'Escape') onCerrar() }
        document.addEventListener('keydown', teclado)
        return () => document.removeEventListener('keydown', teclado)
    }, [abierto, onCerrar])

    // Conserva el nombre y el orden al limpiar
    const limpiar = () => setFiltro({...filtroDefault, nombre: filtro.nombre, orden: filtro.orden})

    const desplegable = (campo, id, titulo, items) => (
        <div className="panel-filtros-campo" key={campo}>
            <label htmlFor={id}>{titulo}</label>
            <select id={id} value={filtro[campo]} onChange={e => cambiar(campo, e.target.value)}>
                <option value="">Cualquiera</option>
                {items.map(([valor, texto]) => <option key={valor} value={valor}>{texto}</option>)}
            </select>
        </div>
    )

    return (
        <>
            <div className={`panel-filtros-fondo ${abierto ? 'visible' : ''}`} onClick={onCerrar} aria-hidden="true"/>
            <aside
                ref={panel}
                id="panel-filtros"
                className={`panel-filtros ${abierto ? 'abierto' : ''}`}
                aria-label="Filtros"
                aria-hidden={!abierto}
                inert={abierto ? undefined : ''}
            >
                <header className="panel-filtros-cabecera">
                    <h2>Filtros</h2>
                    <button type="button" className="panel-filtros-cerrar" onClick={onCerrar} aria-label="Cerrar filtros">✕</button>
                </header>

                <div className="panel-filtros-cuerpo">
                    <section>
                        <h3>General</h3>
                        {desplegable('grupo', 'filtroGrupo', 'Grupo', grupos.map(g => [g, traducir(GRUPOS, g)]))}
                        {DESPLEGABLES.map(({campo, id, titulo, items}) => desplegable(campo, id, titulo, items))}
                    </section>

                    <section>
                        <h3>Pelo y personalidad</h3>
                        {DESPLEGABLES_DATOS
                            .filter(d => opciones[d.opciones]?.length)
                            .map(({campo, id, titulo, opciones: clave, tabla}) => desplegable(campo, id, titulo,
                                [...opciones[clave]]
                                    .map(v => [v, traducir(tabla, v)])
                                    .sort((a, b) => a[1].localeCompare(b[1]))))}
                    </section>

                    {CASILLAS_FILTRO.map(({grupo, items}) => (
                        <fieldset key={grupo} className="panel-filtros-casillas">
                            <legend>{grupo}</legend>
                            {items.map(([campo, texto]) => (
                                <label key={campo} className="interruptor">
                                    <input type="checkbox" checked={filtro[campo]}
                                           onChange={e => cambiar(campo, e.target.checked)}/>
                                    <span className="interruptor-pista" aria-hidden="true"/>
                                    {texto}
                                </label>
                            ))}
                        </fieldset>
                    ))}

                    <section>
                        <h3>Medidas</h3>
                        {RANGOS_FILTRO.map(({campo, id, titulo, max, texto}) => (
                            <div className="panel-filtros-campo" key={campo}>
                                <label htmlFor={id}>
                                    {titulo} <span className="panel-filtros-valor">{texto(filtro[campo])}</span>
                                </label>
                                <input type="range" id={id} min="0" max={max} value={filtro[campo]}
                                       aria-valuetext={texto(filtro[campo])}
                                       onChange={e => cambiar(campo, parseInt(e.target.value, 10))}/>
                            </div>
                        ))}
                    </section>
                </div>

                <footer className="panel-filtros-pie">
                    <button type="button" className="boton-secundario" onClick={limpiar}>Limpiar</button>
                    <button type="button" className="boton-principal" onClick={onCerrar}>
                        {resultados === 1 ? 'Ver 1 raza' : `Ver ${resultados} razas`}
                    </button>
                </footer>
            </aside>
        </>
    )
}
