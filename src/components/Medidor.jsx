/**
 * Barra horizontal para un valor de 1 a 5
 * @param {Object} atributos - Atributos del componente
 * @param {string} atributos.titulo - Nombre del rasgo
 * @param {number} atributos.valor - Valor de 1 a 5
 * @param {string} [atributos.minimo] - Qué significa un valor bajo
 * @param {string} [atributos.maximo] - Qué significa un valor alto
 * @returns {JSX.Element} Componente
 */
export default function Medidor({titulo, valor, minimo, maximo}) {
    const v = Math.max(0, Math.min(5, Math.round(Number(valor) || 0)))
    return (
        <div className="medidor">
            <div className="medidor-cabecera">
                <span className="medidor-titulo">{titulo}</span>
                <span className="medidor-valor">{v}/5</span>
            </div>
            <div className="medidor-pista" role="meter" aria-label={titulo} aria-valuemin={0} aria-valuemax={5}
                 aria-valuenow={v} aria-valuetext={`${v} de 5`}>
                <div className={`medidor-relleno medidor-relleno--${v}`} style={{width: `${v * 20}%`}}/>
            </div>
            {(minimo || maximo) && (
                <div className="medidor-extremos" aria-hidden="true">
                    <span>{minimo}</span><span>{maximo}</span>
                </div>
            )}
        </div>
    )
}
