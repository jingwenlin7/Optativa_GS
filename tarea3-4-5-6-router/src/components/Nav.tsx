// Menú con <Link>: cambia de apartado sin recargar la página.
// activeProps se aplica solo al enlace de la ruta actual.
import { Link } from '@tanstack/react-router'

export function Nav() {
  const activo = { className: 'font-bold underline' }

  return (
    <nav className="flex gap-4 border-b px-6 py-3">
      <Link to="/" activeProps={activo}>
        Inicio
      </Link>
      <Link to="/acerca" activeProps={activo}>
        Acerca de
      </Link>
      <Link to="/contacto" activeProps={activo}>
        Contacto
      </Link>
      <Link to="/usuario" activeProps={activo}>
        Usuario
      </Link>
    </nav>
  )
}
