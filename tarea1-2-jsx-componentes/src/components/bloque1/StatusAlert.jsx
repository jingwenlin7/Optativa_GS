// Ejercicio 8: renderizado condicional con ternario y con &&.
function StatusAlert({ isSuccess }) {
  return (
    <div className={isSuccess ? 'alert alert-success' : 'alert alert-error'}>
      {isSuccess ? <p>Operación realizada con éxito.</p> : <p>Ha ocurrido un error.</p>}
      {!isSuccess && <small>Inténtalo de nuevo más tarde.</small>}
    </div>
  )
}

export default StatusAlert
