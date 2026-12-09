import {useEffect} from "react"

const TITULO_BASE = 'La Web del Perro'

/**
 * Cambia el título y la descripción de la página (pestaña del navegador y buscadores)
 * y los devuelve a los valores generales al salir.
 * @param {string} [titulo] - Título de la página; se le añade " | La Web del Perro"
 * @param {string} [descripcion] - Descripción para buscadores
 */
export function useMetaPagina(titulo, descripcion) {
    useEffect(() => {
        const meta = document.querySelector('meta[name="description"]')
        const descripcionGeneral = meta?.getAttribute('content')
        document.title = titulo ? `${titulo} | ${TITULO_BASE}` : TITULO_BASE
        if (meta && descripcion) meta.setAttribute('content', descripcion)
        return () => {
            document.title = TITULO_BASE
            if (meta && descripcionGeneral) meta.setAttribute('content', descripcionGeneral)
        }
    }, [titulo, descripcion])
}
