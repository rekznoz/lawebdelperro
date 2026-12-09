
import '../css/desarrolladores.css'
import Desarrollador from "./Desarrollador.jsx"

/**
 * Componente que muestra una lista de desarrolladores
 * @param {Object} atributos - Atributos del componente
 * @param {Array} atributos.listaDesarrolladores - Lista de desarrolladores
 * @returns {JSX.Element} Componente
 */
export default function BloqueDesarrolladores({listaDesarrolladores}) {
    return (
        <div className="desarrolladores">
            <h2>Desarrolladores</h2>
            <div className="contenedor-desarolladores">
                {
                    listaDesarrolladores.map((desarrollador) => (
                        <Desarrollador
                            key={desarrollador.nombre}
                            nombre={desarrollador.nombre}
                            imagen={desarrollador.imagen}
                            descripcion={desarrollador.descripcion}
                            color={desarrollador.color}
                        />
                    ))
                }
            </div>
        </div>
    )
}