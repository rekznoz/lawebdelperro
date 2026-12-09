import {createContext, useCallback, useContext, useEffect, useMemo, useState} from "react"

const CLAVE_STORAGE = 'lawebdelperro:favoritos'

const FavoritosContext = createContext({
    favoritos: [],
    esFavorito: () => false,
    alternarFavorito: () => {},
})

export const useFavoritos = () => useContext(FavoritosContext)

function leerFavoritos() {
    try {
        const guardados = JSON.parse(localStorage.getItem(CLAVE_STORAGE))
        return Array.isArray(guardados) ? guardados.filter(id => typeof id === 'string') : []
    } catch {
        return []
    }
}

/**
 * Proveedor de favoritos. Se guardan en el navegador (localStorage), sin cuentas ni base de datos.
 * @param {Object} props - Atributos del componente
 * @param {Object} props.children - Componentes hijos
 * @returns {JSX.Element} Componente
 */
export function FavoritosProvider({children}) {
    const [favoritos, setFavoritos] = useState(leerFavoritos)

    // Guardar cada cambio
    useEffect(() => {
        try {
            localStorage.setItem(CLAVE_STORAGE, JSON.stringify(favoritos))
        } catch {
            // Modo privado o almacenamiento lleno: los favoritos duran solo esta visita
        }
    }, [favoritos])

    // Sincronizar entre pestañas abiertas
    useEffect(() => {
        const alCambiar = (evento) => {
            if (evento.key === CLAVE_STORAGE) {
                setFavoritos(leerFavoritos())
            }
        }
        window.addEventListener('storage', alCambiar)
        return () => window.removeEventListener('storage', alCambiar)
    }, [])

    const alternarFavorito = useCallback((id) => {
        setFavoritos(actuales => actuales.includes(id)
            ? actuales.filter(fav => fav !== id)
            : [...actuales, id])
    }, [])

    const valor = useMemo(() => ({
        favoritos,
        esFavorito: (id) => favoritos.includes(id),
        alternarFavorito,
    }), [favoritos, alternarFavorito])

    return (
        <FavoritosContext.Provider value={valor}>
            {children}
        </FavoritosContext.Provider>
    )
}
