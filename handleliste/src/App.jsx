import { useState } from 'react'
import './App.css'
import ShoppingList from './components/ShoppingList.jsx'
import AddForm from './components/AddForm.jsx'

function App() {
  const [items, setItems] = useState([
    { id: 1, name: "Tannkrem", quantity: 1, bought: false },
    { id: 2, name: "Pepsi Max", quantity: 2, bought: true },
  ])

  const [nextId, setNextId] = useState(3)

  const handleToggleBought = (id) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, bought: !item.bought } : item
      )
    )
  }

  const handleChangeQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    )
  }

  const handleAddItem = (name, quantity) => {
    const newItem = { id: nextId, name, quantity, bought: false }
    setItems([newItem, ...items])
    setNextId(nextId + 1)
  }

  return (
    <main>
      <h1>Handleliste</h1>
      <AddForm onAddItem={handleAddItem} />
      <ShoppingList
        items={items}
        onToggleBought={handleToggleBought}
        onChangeQuantity={handleChangeQuantity}
      />
    </main>
  )
}

export default App