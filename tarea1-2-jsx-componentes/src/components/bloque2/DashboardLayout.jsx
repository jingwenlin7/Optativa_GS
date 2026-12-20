// Ejercicio 13: Grid con áreas (aside + main). El contenido llega por children.
function DashboardLayout({ children }) {
  return (
    <div className="dashboard-layout">
      <aside className="dashboard-layout__aside">
        <ul>
          <li>Resumen</li>
          <li>Informes</li>
          <li>Ajustes</li>
        </ul>
      </aside>
      <main className="dashboard-layout__main">{children}</main>
    </div>
  )
}

export default DashboardLayout
