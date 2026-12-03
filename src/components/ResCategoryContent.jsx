
const ResCategoryContent = ({itemCards}) => {
  return (
    <>
       {itemCards.map((content) => {
        const {name, description, price, defaultPrice, id} = content.card.info;
        return (
          <div key={id}>
            <div>
              <h4>{name}</h4>
              <p>{description}</p>
              <p>Price: {price/100 || defaultPrice/100}</p>
            </div>
            <button>Add</button>
          </div>
        )
       })}
    </>
  )
}

export default ResCategoryContent