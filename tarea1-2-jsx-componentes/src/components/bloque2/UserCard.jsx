// Ejercicio 14: Flexbox en fila (avatar + datos) y en columna (texto y botones).
// Estado visual con clase dinámica: la prop isOnline cambia la clase del punto de estado.
function UserCard({ name = 'Lucía Pérez', bio = 'Diseñadora y amante del café.', isOnline = true }) {
  return (
    <div className="user-card">
      <img className="user-card__avatar" src="/favicon.svg" alt={`Avatar de ${name}`} />
      <div className="user-card__body">
        <h3>
          {name} <span className={isOnline ? 'status status--on' : 'status status--off'}></span>
        </h3>
        <p>{bio}</p>
        <div className="user-card__actions">
          <button type="button" className="btn">Seguir</button>
          <button type="button" className="btn">Mensaje</button>
        </div>
      </div>
    </div>
  )
}

export default UserCard
