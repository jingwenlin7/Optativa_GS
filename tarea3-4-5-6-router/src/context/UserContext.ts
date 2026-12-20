// Fase 1: tipo del valor compartido + createContext inicializado a null.
import { createContext } from 'react'
import type { Dispatch, SetStateAction } from 'react'

export interface UserContextType {
  userName: string
  setUserName: Dispatch<SetStateAction<string>>
}

export const UserContext = createContext<UserContextType | null>(null)
