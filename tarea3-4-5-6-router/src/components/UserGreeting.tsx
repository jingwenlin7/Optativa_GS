// Fase 5 (consumidor): lee el nombre del contexto sin recibir props.
import { useUser } from '@/context/useUser'

export function UserGreeting() {
  const { userName } = useUser()
  return <h2 className="text-lg">Bienvenido, {userName}!</h2>
}
