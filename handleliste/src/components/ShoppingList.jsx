function shoppingList ({items})  {
    return (
        <section>
            <h2>Varer</h2>
            <ul>
                 {items.map((item) =>
                <Shoppingitem
                key={item.id}
                name={item.name}
                quantity={item.quantity}
                bought={item.bought}
                />    
                )} 
            </ul>
        </section>
    )
 }
export default shoppingList