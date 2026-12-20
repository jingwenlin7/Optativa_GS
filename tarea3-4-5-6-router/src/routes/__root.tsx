import { Outlet, createRootRoute } from '@tanstack/react-router'

import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import { UserProvider } from '@/context/UserProvider'
import { Nav } from '@/components/Nav'

import '../styles.css'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <>
      {/* Fase 4: el Provider envuelve todo lo que necesita el contexto
          (menú y todas las rutas), así el nombre persiste al navegar. */}
      <UserProvider>
        <Nav />
        <main className="flex flex-col gap-6 p-6">
          <Outlet />
        </main>
      </UserProvider>
      <TanStackDevtools
        config={{
          position: 'bottom-right',
        }}
        plugins={[
          {
            name: 'TanStack Router',
            render: <TanStackRouterDevtoolsPanel />,
          },
        ]}
      />
    </>
  )
}
