import { createFileRoute } from '@tanstack/react-router'
import { UserGreeting } from '@/components/UserGreeting'
import { ComponentH1 } from '@/components/ComponentH1'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <>
      <UserGreeting />
      <p>Página de inicio. Usa el menú para navegar entre apartados.</p>
      <ComponentH1 />
    </>
  )
}
