// Ejercicio 1: tarjeta de presentación.
// HTML origen: <div class="card"><h1>..</h1><img src=".."><p>..</p></div>
// Cambios: class -> className, <img> se autocierra, un único elemento padre.
function ProfileCard() {
  return (
    <div className="profile-card">
      <h1>Ana García</h1>
      <img src="/favicon.svg" alt="Foto de perfil de Ana" width="80" height="80" />
      <p>Desarrolladora frontend apasionada por React.</p>
    </div>
  )
}

export default ProfileCard
