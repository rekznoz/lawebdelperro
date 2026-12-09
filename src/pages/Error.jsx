import {Link, isRouteErrorResponse, useRouteError} from "react-router-dom"

import dog_error from '../assets/error/error_dog.gif'

/**
 * Componente de error
 * @returns {JSX.Element} Componente
 */
export default function Error() {
    const error = useRouteError()

    let mensaje = "Ha ocurrido un error inesperado."
    let estado = null

    if (isRouteErrorResponse(error)) {
        estado = error.status
        mensaje = error.status === 404
            ? (!error.internal && typeof error.data === 'string' && error.data) || "La página que buscas no existe."
            : (typeof error.data === 'string' && error.data) || error.statusText || mensaje
    } else if (error instanceof Response) {
        estado = error.status
    } else if (error?.message) {
        mensaje = error.message
    }

    return (
        <>
            <div id='area1'>
                <div className="carta-texto-raza">
                    <h1>¡Ups! Algo salió mal</h1>
                    <img className="imagen_error_perro" src={dog_error} alt="Perro triste"/>
                </div>
            </div>
            <div id="area2">
                <div className="pagina-error">
                    <p className="mensaje-error">{mensaje}</p>
                    {estado && (
                        <div className="estado-error">
                            <strong>Estado HTTP </strong> {estado}
                        </div>
                    )}
                </div>
            </div>
            <div id="area3">
                <Link to="/" className="enlace-error">
                    Volver al inicio
                </Link>
            </div>
        </>
    )
}
