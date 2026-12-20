// Ejercicio 11: Flexbox con justify-content: space-between.
function HeaderNav() {
  return (
    <header className="header-nav">
      <div className="header-nav__logo">MiLogo</div>
      <nav className="header-nav__links">
        <a href="#inicio">Inicio</a>
        <a href="#servicios">Servicios</a>
        <a href="#contacto">Contacto</a>
      </nav>
    </header>
  )
}

export default HeaderNav
