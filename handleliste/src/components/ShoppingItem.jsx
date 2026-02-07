function ShoppingItem({ id, name, quantity, bought, onToggleBought, onChangeQuantity }) {
  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={bought}
          onChange={() => onToggleBought(id)}
        />
        <span>{name}</span>
      </label>
      <input
        type="number"
        value={quantity}
        min="1"
        onChange={(e) => {
          const newValue = Number(e.target.value)
          if (newValue >= 1) onChangeQuantity(id, newValue)
        }}
      />
    </li>
  )
}

export default ShoppingItem