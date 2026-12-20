// Ejercicio 18: cada evento es una fila de Grid con 3 columnas:
// izquierda | eje | derecha. Según el índice (par/impar) el texto va a un lado u otro.
const EVENTS = [
  { id: 1, date: '2026-01', text: 'Inicio del proyecto' },
  { id: 2, date: '2026-03', text: 'Primer prototipo' },
  { id: 3, date: '2026-06', text: 'Versión beta' },
  { id: 4, date: '2026-09', text: 'Lanzamiento' },
]

function Timeline({ events = EVENTS }) {
  return (
    <ol className="timeline">
      {events.map((event, index) => (
        <li
          key={event.id}
          className={index % 2 === 0 ? 'timeline__item timeline__item--left' : 'timeline__item timeline__item--right'}
        >
          <div className="timeline__axis"></div>
          <div className="timeline__content">
            <strong>{event.date}</strong>
            <p>{event.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export default Timeline
