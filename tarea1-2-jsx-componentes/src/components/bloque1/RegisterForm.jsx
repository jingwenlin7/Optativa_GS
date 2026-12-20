// Ejercicio 5: for -> htmlFor y todos los <input /> cerrados.
function RegisterForm() {
  // En una SPA hay que evitar que el formulario recargue la página.
  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Formulario enviado (ejemplo)')
  }

  return (
    <form className="register-form" onSubmit={handleSubmit}>
      <label htmlFor="reg-name">Nombre</label>
      <input id="reg-name" type="text" />

      <label htmlFor="reg-email">Correo electrónico</label>
      <input id="reg-email" type="email" />

      <label htmlFor="reg-pass">Contraseña</label>
      <input id="reg-pass" type="password" />

      <button type="submit">Registrarse</button>
    </form>
  )
}

export default RegisterForm
