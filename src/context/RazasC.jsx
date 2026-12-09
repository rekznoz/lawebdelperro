import {createContext, useContext, useEffect, useState} from 'react'
import {getRazas} from '../hooks/GetRazas.jsx'

const RazaContext = createContext({razas: null, loading: true, error: null})

export const useRazaContext = () => useContext(RazaContext)

/**
 * Proveedor de razas
 * @param {Object} props - Atributos del componente
 * @param {Object} props.children - Componentes hijos
 * @returns {JSX.Element} Componente
 */
export const RazasProvider = ({children}) => {
    const [estado, setEstado] = useState({razas: null, loading: true, error: null})

    useEffect(() => {
        let activo = true
        getRazas().then(({razas, error}) => {
            if (activo) {
                setEstado({razas, loading: false, error: error || null})
            }
        })
        return () => {
            activo = false
        }
    }, [])

    return (
        <RazaContext.Provider value={estado}>
            {children}
        </RazaContext.Provider>
    )
}
