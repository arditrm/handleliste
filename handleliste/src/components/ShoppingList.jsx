import ShoppingItem from "./ShoppingItem"

function ShoppingList({ items, onToggleBought, onChangeQuantity }) {
  return (
    <section>
      <h2>Varer</h2>
      <ul>
        {items.map((item) => (
          <ShoppingItem
            key={item.id}
            id={item.id}
            name={item.name}
            quantity={item.quantity}
            bought={item.bought}
            onToggleBought={onToggleBought}
            onChangeQuantity={onChangeQuantity}
          />
        ))}
      </ul>
    </section>
  )
}

export default ShoppingList