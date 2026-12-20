import { createFileRoute } from '@tanstack/react-router'
import { UserGreeting } from '@/components/UserGreeting'
import { NameForm } from '@/components/NameForm'

export const Route = createFileRoute('/usuario')({ component: UserPage })

function UserPage() {
  return (
    <>
      <UserGreeting />
      <p>Escribe tu nombre: se guardará en el contexto y lo verás en todas las páginas.</p>
      <NameForm />
    </>
  )
}
