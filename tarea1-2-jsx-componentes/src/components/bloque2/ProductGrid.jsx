// Ejercicio 12: .map() + CSS Grid repeat(auto-fit, minmax(250px, 1fr)).
const PRODUCTS = [
  { id: 1, name: 'Portátil X1', price: 1200 },
  { id: 2, name: 'Ratón inalámbrico', price: 25 },
  { id: 3, name: 'Teclado mecánico', price: 80 },
  { id: 4, name: 'Monitor 27"', price: 310 },
  { id: 5, name: 'Auriculares', price: 59 },
  { id: 6, name: 'Webcam HD', price: 45 },
]

function ProductGrid({ products = PRODUCTS }) {
  return (
    <div className="product-grid">
      {products.map((p) => (
        <article key={p.id} className="product-card">
          <h3>{p.name}</h3>
          <p>{p.price} €</p>
        </article>
      ))}
    </div>
  )
}

export default ProductGrid
