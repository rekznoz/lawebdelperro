/**
 * Muestra un valor de 1 a 5 como una fila de puntos
 * @param {Object} atributos - Atributos del componente
 * @param {number} atributos.valor - Valor de 1 a 5
 * @returns {JSX.Element} Componente
 */
export default function Puntuacion({valor}) {
    const total = 5
    const lleno = Math.max(0, Math.min(total, Math.round(Number(valor) || 0)))
    return (
        <span className="puntuacion" role="img" aria-label={`${lleno} de ${total}`}>
            {Array.from({length: total}, (_, i) => (
                <span key={i} className={`punto ${i < lleno ? 'punto--lleno' : ''}`} aria-hidden="true"/>
            ))}
        </span>
    )
}
