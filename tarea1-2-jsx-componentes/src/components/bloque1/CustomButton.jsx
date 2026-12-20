// Ejercicio 4: onclick="mostrarAlerta()" -> onClick={función}.
// Se pasa la función, no su ejecución (onClick={f}, no onClick={f()}).
function CustomButton({ onClick, children = 'Enviar' }) {
  return (
    <button type="button" className="custom-button" onClick={onClick}>
      {children}
    </button>
  )
}

export default CustomButton
