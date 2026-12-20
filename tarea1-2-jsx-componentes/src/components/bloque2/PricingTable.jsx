// Ejercicio 15: planes desde un array, flex: 1 y estilo condicional (isFeatured).
const PLANS = [
  { id: 'basic', name: 'Básico', price: 9, features: ['1 proyecto', 'Soporte por email'], isFeatured: false },
  { id: 'pro', name: 'Pro', price: 29, features: ['10 proyectos', 'Soporte prioritario', 'Informes'], isFeatured: true },
  { id: 'team', name: 'Equipo', price: 79, features: ['Proyectos ilimitados', 'Soporte 24/7', 'Roles'], isFeatured: false },
]

function PricingTable({ plans = PLANS }) {
  return (
    <div className="pricing-table">
      {plans.map((plan) => (
        <section
          key={plan.id}
          className={plan.isFeatured ? 'plan plan--featured' : 'plan'}
        >
          {plan.isFeatured && <span className="plan__tag">Recomendado</span>}
          <h3>{plan.name}</h3>
          <p className="plan__price">{plan.price} €/mes</p>
          <ul>
            {plan.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

export default PricingTable
