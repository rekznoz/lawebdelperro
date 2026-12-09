/**
 * Componente que muestra el footer
 * @returns {JSX.Element} Componente
 */
export default function Footer() {
    return (
        <footer className='footer'>
            <p className="footer-creditos">
                Datos e imágenes de <a href="https://open-dog-registry.web.app/" target="_blank"
                                       rel="noopener noreferrer">Open Dog Registry</a>
                {' · '}Iconos de <a href="https://www.flaticon.es/" target="_blank" rel="noopener noreferrer">Flaticon</a>
            </p>
            <p className="footer-copy">© {new Date().getFullYear()} La Web del Perro</p>
        </footer>
    )
}
