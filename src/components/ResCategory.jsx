import { useDispatch } from "react-redux";
import ResCategoryContent from "./ResCategoryContent"
import { addToCart } from "../store/cartSlice";

const ResCategory = ({category, showIndex, handleShowIndex}) => {
  const dispatch = useDispatch();
  
  const handleAddItem = (item) => {
    dispatch(addToCart(item));
  }
  
  return (
    <div className="resCardMenu__accordion">
        <div className="resCardMenu__accordion--heading">
            <h3 onClick={handleShowIndex}>
                <span>{category.title} {category.itemCards.length}</span>
                <span> {showIndex ? "⬇️" : "⬆️"} </span>
            </h3>
        </div>
        {showIndex && (
            <div className="resCardMenu__accordion--content">
                <ResCategoryContent itemCards={category.itemCards} onAddButton = {handleAddItem}/>
            </div>
        )}
    </div>
  )
}

export default ResCategory