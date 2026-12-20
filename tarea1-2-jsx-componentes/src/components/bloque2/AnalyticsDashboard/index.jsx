// Ejercicio 20: el HTML monolítico se descompone en subcomponentes
// (TopBar, Sidebar, StatCard, DataTable) colocados en un layout Grid.
import TopBar from './TopBar'
import Sidebar from './Sidebar'
import StatCard from './StatCard'
import DataTable from './DataTable'

const STATS = [
  { id: 1, label: 'Visitas', value: '12.480' },
  { id: 2, label: 'Usuarios', value: '3.204' },
  { id: 3, label: 'Ventas', value: '218' },
  { id: 4, label: 'Ingresos', value: '9.870 €' },
]

const ROWS = [
  { id: 1, page: '/inicio', visits: 5400, conversion: '3,2 %' },
  { id: 2, page: '/productos', visits: 3100, conversion: '4,8 %' },
  { id: 3, page: '/contacto', visits: 980, conversion: '1,1 %' },
]

function AnalyticsDashboard() {
  return (
    <div className="analytics-dashboard">
      <TopBar />
      <Sidebar items={['Panel', 'Usuarios', 'Informes', 'Ajustes']} />
      <main className="ad-main">
        <section className="ad-stats">
          {STATS.map((s) => (
            <StatCard key={s.id} label={s.label} value={s.value} />
          ))}
        </section>
        <DataTable columns={['Página', 'Visitas', 'Conversión']} rows={ROWS} />
      </main>
    </div>
  )
}

export default AnalyticsDashboard
