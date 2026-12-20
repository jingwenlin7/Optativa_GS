import { createFileRoute } from '@tanstack/react-router'
import { UserGreeting } from '@/components/UserGreeting'
import { ComponentH2 } from '@/components/ComponentH2'

export const Route = createFileRoute('/acerca')({ component: About })

function About() {
  return (
    <>
      <UserGreeting />
      <p>Apartado «Acerca de». Cada fichero de src/routes es una ruta.</p>
      <ComponentH2 />
    </>
  )
}
