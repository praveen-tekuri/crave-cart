import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";

const ResCategoryContent = ({itemCards}) => {
  const dispatch = useDispatch();
  const handleAddItem = (item) => {
    dispatch(addToCart(item));
  }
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
            <button onClick={() => handleAddItem(content)}>Add</button>
          </div>
        )
       })}
    </>
  )
}

export default ResCategoryContent