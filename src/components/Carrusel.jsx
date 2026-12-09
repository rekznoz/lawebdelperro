import {useWindowSize} from "../hooks/UseWindowSize.jsx"
import {useEffect, useState} from "react"
import '../css/carrusel.css'

const INTERVALO_MS = 10000

/**
 * Componente que muestra un carrusel de imágenes
 * @param {Object} atributos - Atributos del componente
 * @param {Array<{src: string, alt: string}>} atributos.imagenes - Lista de imágenes
 * @returns {JSX.Element} Componente
 */
export default function Carrusel({imagenes}) {

    const size = useWindowSize()
    const [indiceActual, setIndiceActual] = useState(0)

    let porVista = 3
    if (size.width < 600) {
        porVista = 1
    } else if (size.width < 900) {
        porVista = 2
    }
    porVista = Math.min(porVista, imagenes.length)
    const ultimoIndice = Math.max(0, imagenes.length - porVista)

    useEffect(() => {
        setIndiceActual(0)
    }, [porVista])

    const anteriorImagen = () => setIndiceActual(i => i === 0 ? ultimoIndice : i - 1)
    const siguienteImagen = () => setIndiceActual(i => i >= ultimoIndice ? 0 : i + 1)

    // Avanza solo cada 10 segundos; el temporizador se reinicia con cada cambio
    useEffect(() => {
        const intervalo = setInterval(() => {
            setIndiceActual(i => i >= ultimoIndice ? 0 : i + 1)
        }, INTERVALO_MS)
        return () => clearInterval(intervalo)
    }, [indiceActual, ultimoIndice])

    return (
        <div className="carrusel" role="region" aria-roledescription="carrusel" aria-label="Fotos de razas">
            <button type="button" className="boton_carrusel anterior" onClick={anteriorImagen}
                    aria-label="Imagen anterior">
                &#10094;
            </button>
            <div className="contenedor_imagenes_carrusel"
                 style={{transform: `translateX(-${indiceActual * (100 / porVista)}%)`}}
            >
                {imagenes.map((imagen, index) => (
                    <div className="imagen_carrusel" key={imagen.src}>
                        <img className="animacion-brillo" src={imagen.src} alt={imagen.alt}
                             loading={index < 3 ? "eager" : "lazy"}/>
                    </div>
                ))}
            </div>
            <button type="button" className="boton_carrusel siguiente" onClick={siguienteImagen}
                    aria-label="Imagen siguiente">
                &#10095;
            </button>
        </div>
    )
}
