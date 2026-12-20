import { createFileRoute } from '@tanstack/react-router'
import { UserGreeting } from '@/components/UserGreeting'
import { ComponentH3 } from '@/components/ComponentH3'

export const Route = createFileRoute('/contacto')({ component: Contact })

function Contact() {
  return (
    <>
      <UserGreeting />
      <p>Apartado «Contacto».</p>
      <ComponentH3 />
    </>
  )
}
