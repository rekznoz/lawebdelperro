import {useEffect, useRef, useState} from "react"

/**
 * Componente que muestra una característica. Aparece con una animación al entrar en pantalla.
 * @param {Object} atributos - Atributos del componente
 * @param {string} atributos.titulo - Título de la característica
 * @param {string} atributos.icon - Icono de la característica
 * @param {string} atributos.descripcion - Descripción de la característica
 * @param {number} atributos.delay - Retraso de la animación
 * @returns {JSX.Element} Componente
 */
export default function Caracteristica({titulo, icon, descripcion, delay}) {
    const [isVisible, setIsVisible] = useState(false)
    const ref = useRef(null)

    useEffect(() => {
        const elemento = ref.current
        if (!elemento) return
        const observer = new IntersectionObserver(
            ([entry]) => {
                // Aparece una sola vez y se queda visible
                if (entry.isIntersecting) {
                    setIsVisible(true)
                    observer.disconnect()
                }
            },
            {threshold: 0.3}
        )
        observer.observe(elemento)
        return () => observer.disconnect()
    }, [])

    return (
        <div
            className={`caracteristica ${isVisible ? 'visible' : ''}`}
            ref={ref}
            style={{transitionDelay: `${delay}s`}}
        >
            <div className="icon">
                <img src={icon} alt=""/>
            </div>
            <h3>{titulo}</h3>
            <p>{descripcion}</p>
        </div>
    )
}
