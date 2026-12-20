// Ejercicio 19: formulario en Grid de 2 columnas; grid-column: span 2 para campos anchos.
function CheckoutForm() {
  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Pedido enviado (ejemplo)')
  }

  return (
    <form className="checkout-form" onSubmit={handleSubmit}>
      <fieldset className="checkout-form__section">
        <legend>Pago</legend>
        <div className="field field--full">
          <label htmlFor="ck-card">Número de tarjeta</label>
          <input id="ck-card" type="text" />
        </div>
        <div className="field">
          <label htmlFor="ck-exp">Caducidad</label>
          <input id="ck-exp" type="text" placeholder="MM/AA" />
        </div>
        <div className="field">
          <label htmlFor="ck-cvv">CVV</label>
          <input id="ck-cvv" type="text" />
        </div>
      </fieldset>

      <fieldset className="checkout-form__section">
        <legend>Dirección</legend>
        <div className="field">
          <label htmlFor="ck-name">Nombre</label>
          <input id="ck-name" type="text" />
        </div>
        <div className="field">
          <label htmlFor="ck-surname">Apellidos</label>
          <input id="ck-surname" type="text" />
        </div>
        <div className="field field--full">
          <label htmlFor="ck-address">Dirección</label>
          <input id="ck-address" type="text" />
        </div>
        <div className="field">
          <label htmlFor="ck-city">Ciudad</label>
          <input id="ck-city" type="text" />
        </div>
        <div className="field">
          <label htmlFor="ck-zip">Código postal</label>
          <input id="ck-zip" type="text" />
        </div>
      </fieldset>

      <fieldset className="checkout-form__section">
        <legend>Facturación</legend>
        <div className="field field--full">
          <label htmlFor="ck-company">Empresa</label>
          <input id="ck-company" type="text" />
        </div>
        <div className="field field--full">
          <label htmlFor="ck-vat">NIF / CIF</label>
          <input id="ck-vat" type="text" />
        </div>
      </fieldset>

      <button type="submit" className="checkout-form__submit">Pagar</button>
    </form>
  )
}

export default CheckoutForm
