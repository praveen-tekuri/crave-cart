
const ResCategoryContent = ({itemCards, onAdd, onRemove, onDecrement, onIncrement, showCartControls}) => {
  
  return (
    <>
       {itemCards.map((content) => {
        const {name, description, price, defaultPrice, id} = content.card.info;
        return (
          <div key={id}>
            <div>
              <h4>{name}</h4>
              <p>{description}</p>
              <p>Price: {(price ?? defaultPrice) / 100}</p>
            </div>
            {onAdd && <button onClick={() => onAdd(content)}>Add</button>}
            {showCartControls && (
              <div className="cartSummary__controls">
                  <button onClick={() => onDecrement(id)} className="decrementCart">➖</button>
                  <p className="quantity">{content.quantity}</p>
                  <button onClick={() => onIncrement(id)} className="incrementCart">➕</button>
                  <button className="removeCart" onClick={() => onRemove(id)}>❌</button>
              </div>
            )}
          </div>
        )
       })}
    </>
  )
}

export default ResCategoryContent