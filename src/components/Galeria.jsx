import {useEffect, useRef, useState} from "react"
import '../css/galeria.css'

/**
 * Componente que muestra una galería de imágenes
 * @param {Object} atributos - Atributos del componente
 * @param {Array<{src: string, alt: string}>} atributos.imagenes - Lista de imágenes
 * @returns {JSX.Element} Componente
 */
export default function Galeria({imagenes}) {

    const [seleccionada, setSeleccionada] = useState(null)
    const botonCerrar = useRef(null)
    const ultimoFoco = useRef(null)

    const abrir = (imagen, evento) => {
        ultimoFoco.current = evento.currentTarget
        setSeleccionada(imagen)
    }

    const cerrar = () => setSeleccionada(null)

    useEffect(() => {
        if (!seleccionada) return

        document.body.style.overflow = 'hidden'
        botonCerrar.current?.focus()

        const alPulsarTecla = (evento) => {
            if (evento.key === 'Escape') cerrar()
        }
        document.addEventListener('keydown', alPulsarTecla)

        return () => {
            document.body.style.overflow = ''
            document.removeEventListener('keydown', alPulsarTecla)
            ultimoFoco.current?.focus()
        }
    }, [seleccionada])

    return (
        <div className="seccion-galeria">
            <h2>Imágenes</h2>

            <div className="galeria-raza">
                {imagenes.map(imagen => (
                    <button type="button" key={imagen.src} className="boton-muestra"
                            onClick={(e) => abrir(imagen, e)} aria-label={`Ampliar: ${imagen.alt}`}>
                        <img src={imagen.src} alt={imagen.alt} className="muestra" loading="lazy"/>
                    </button>
                ))}
            </div>

            {seleccionada && (
                <div className="modal-raza" onClick={cerrar} role="dialog" aria-modal="true"
                     aria-label={seleccionada.alt}>
                    <div className="modal-contenido-raza" onClick={e => e.stopPropagation()}>
                        <button type="button" ref={botonCerrar} className="cerrar-modal-raza" onClick={cerrar}
                                aria-label="Cerrar imagen">×</button>
                        <img src={seleccionada.src} alt={seleccionada.alt} className="imagen-grande"/>
                    </div>
                </div>
            )}
        </div>
    )
}
