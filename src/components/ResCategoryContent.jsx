
const ResCategoryContent = ({itemCards, onAdd, cartControls}) => {
  
  return (
    <>
       {itemCards.map((content) => {
        const {name, description, price, defaultPrice, id} = content.card.info;
        return (
          <div key={id} data-testid="foodItems">
            <div>
              <h4>{name}</h4>
              <p>{description}</p>
              <p>Price: {(price ?? defaultPrice) / 100}</p>
            </div>
            {onAdd && <button onClick={() => onAdd(content)}>Add</button>}
            {cartControls && (
              <div className="cartSummary__controls">
                  <button onClick={() => cartControls.onDecrement(id)} className="decrementCart">➖</button>
                  <p className="quantity">{content.quantity}</p>
                  <button onClick={() => cartControls.onIncrement(id)} className="incrementCart">➕</button>
                  <button className="removeCart" onClick={() => cartControls.onRemove(id)}>❌</button>
              </div>
            )}
          </div>
        )
       })}
    </>
  )
}

export default ResCategoryContent