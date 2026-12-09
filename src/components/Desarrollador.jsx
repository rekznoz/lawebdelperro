import {useEffect, useRef, useState} from "react"

/**
 * Componente que muestra un desarrollador
 * @param {Object} atributos - Atributos del componente
 * @param {string} atributos.nombre - Nombre del desarrollador
 * @param {string} atributos.imagen - Imagen del desarrollador
 * @param {string} atributos.descripcion - Descripción del desarrollador
 * @param {string} atributos.color - Color de la carta
 * @returns {JSX.Element} Componente
 */
export default function Desarrollador({nombre, imagen, descripcion, color}) {

    const [isVisible, setIsVisible] = useState(false)
    const ref = useRef(null)

    useEffect(() => {
        const elemento = ref.current
        if (!elemento) return
        const observer = new IntersectionObserver(
            ([entry]) => setIsVisible(entry.isIntersecting),
            {threshold: 0.9}
        )
        observer.observe(elemento)
        return () => observer.disconnect()
    }, [])

    return (
        <div className={`carta ${color} ${isVisible ? 'visible' : ''}`} ref={ref}>
            <img src={imagen} alt={`Avatar de ${nombre}`}/>
            <h3>{nombre}</h3>
            <p>{descripcion}</p>
        </div>
    )
}
