import { useState } from "react"

function AddForm({ onAddItem }) {
  const [name, setName] = useState("")
  const [quantity, setQuantity] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!name && (!quantity || Number(quantity) < 1)) {
      setError("Du må fylle inn både varenavn og antall.")
      return
    }
    if (!name) {
      setError("Du må fylle inn varenavn.")
      return
    }
    if (!quantity || Number(quantity) < 1) {
      setError("Du må fylle inn antall (minst 1).")
      return
    }

    onAddItem(name, Number(quantity))
    setName("")
    setQuantity("")
    setError("")
  }

  return (
    <form onSubmit={handleSubmit}>
      <fieldset>
        <label>
          Vare:
          <input
            type="text"
            placeholder="Varenavn"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label>
          Antall:
          <input
            type="number"
            placeholder="Antall"
            value={quantity}
            min="1"
            onChange={(e) => setQuantity(e.target.value)}
          />
        </label>
        <button type="submit">Legg til</button>
      </fieldset>
      {error && <p>{error}</p>}
    </form>
  )
}

export default AddForm