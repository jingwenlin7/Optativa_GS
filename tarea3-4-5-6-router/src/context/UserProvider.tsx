// Fase 2: el Provider guarda el estado con useState y lo inyecta en el árbol.
// React 19: <UserContext value={...}> (sin .Provider).
import { useState } from 'react'
import type { ReactNode } from 'react'
import { UserContext } from './UserContext'
import type { UserContextType } from './UserContext'

interface UserProviderProps {
  children: ReactNode
}

export function UserProvider({ children }: UserProviderProps) {
  const [userName, setUserName] = useState<string>('Invitado')

  const contextValue: UserContextType = { userName, setUserName }

  return <UserContext value={contextValue}>{children}</UserContext>
}
