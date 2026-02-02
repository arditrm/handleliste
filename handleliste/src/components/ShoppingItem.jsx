function shoppingItem({name, quantity,bought}) { 
    return (
        <li>
            <label>
                <input type="checkbox" checked={bought}/>
                <span>{name}</span>
            </label>
            <input type="number" value={quantity} min="1"/>
        </li>
    )
} 


export default shoppingItem