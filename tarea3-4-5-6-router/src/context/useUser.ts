// Fase 3: hook de acceso seguro. Lanza error si se usa fuera del Provider,
// así el valor devuelto nunca es null.
import { useContext } from 'react'
import { UserContext } from './UserContext'
import type { UserContextType } from './UserContext'

export function useUser(): UserContextType {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser debe usarse dentro de un UserProvider')
  }
  return context
}
