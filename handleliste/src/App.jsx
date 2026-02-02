import { useState } from 'react'
import './App.css'

function App() {
  const [items, setItems] = useState([
  { id: 1, name: "Tannkrem", quantity: 1, bought: false}, 
  { id: 2, name: "Pepsi Max", quantity: 2, bought: true},
  ])

  return(
    <main>
      <h1>Handleliste</h1>
    </main>
  )

}

export default App
