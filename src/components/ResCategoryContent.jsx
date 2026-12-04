
const ResCategoryContent = ({itemCards, onAddButton}) => {
  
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
            {onAddButton && <button onClick={() => onAddButton(content)}>Add</button>}
          </div>
        )
       })}
    </>
  )
}

export default ResCategoryContent