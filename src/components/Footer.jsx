/**
 * Componente que muestra el footer
 * @returns {JSX.Element} Componente
 */
export default function Footer() {
    return (
        <footer className='footer'>
            <p>© {new Date().getFullYear()} La Web del Perro</p>
            <p>Iconos descargados de <a href='https://www.flaticon.es/' target="_blank" rel="noopener noreferrer">Flaticon</a></p>
            <p>API de perros de <a href='https://registry.dog/' target="_blank" rel="noopener noreferrer">Open Dog Registry</a></p>
        </footer>
    )
}
