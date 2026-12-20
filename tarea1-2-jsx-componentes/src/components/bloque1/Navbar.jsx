// Ejercicio 6: nav > ul > li > a, y un Fragment (<>...</>) para devolver
// dos elementos hermanos (título + nav) sin añadir un <div> extra al DOM.
function Navbar() {
  return (
    <>
      <h2>Menú principal</h2>
      <nav className="main-nav">
        <ul>
          <li><a href="#inicio">Inicio</a></li>
          <li><a href="#productos">Productos</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>
      </nav>
    </>
  )
}

export default Navbar
