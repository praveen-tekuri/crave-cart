
const ResCategoryContent = ({itemCards, onAdd, onRemove}) => {
  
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
            {onRemove && <button onClick={() => onRemove(id)}>Delete</button>}
          </div>
        )
       })}
    </>
  )
}

export default ResCategoryContent