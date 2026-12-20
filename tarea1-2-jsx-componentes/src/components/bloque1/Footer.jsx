// Ejercicio 2: el año fijo "2026" pasa a ser una expresión JS entre llaves.
function Footer() {
  return (
    <footer className="site-footer">
      <p>&copy; {new Date().getFullYear()} Mi Empresa. Todos los derechos reservados.</p>
    </footer>
  )
}

export default Footer
