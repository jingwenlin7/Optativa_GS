// Ejercicio 17: capa oscura (overlay) a pantalla completa con Flexbox para centrar la caja.
// La visibilidad depende de la prop isOpen: si es false no se pinta nada.
function ModalDialog({ isOpen, onClose, title, children }) {
  if (!isOpen) return null

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3>{title}</h3>
        <div>{children}</div>
        <button type="button" onClick={onClose}>Cerrar</button>
      </div>
    </div>
  )
}

export default ModalDialog
