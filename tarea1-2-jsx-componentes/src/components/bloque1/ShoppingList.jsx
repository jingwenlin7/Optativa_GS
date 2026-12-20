// Ejercicio 7: de 5 <li> escritos a mano a .map() con key única.
const DEFAULT_ITEMS = [
  { id: 1, name: 'Pan' },
  { id: 2, name: 'Leche' },
  { id: 3, name: 'Huevos' },
  { id: 4, name: 'Manzanas' },
  { id: 5, name: 'Café' },
]

function ShoppingList({ items = DEFAULT_ITEMS }) {
  return (
    <ul className="shopping-list">
      {items.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  )
}

export default ShoppingList
