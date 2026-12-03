import { useParams } from "react-router-dom";
import useResCardMenuApi from "../utils/useResCardMenuApi";
import ResCategory from "./ResCategory";

const ResCardMenu = () => {
  const {resId} = useParams();
  const resMenu = useResCardMenuApi(resId);

  if(resMenu === null) return <h1>Loading...</h1>

  const {name, avgRating, costForTwo, cuisines} =  resMenu?.cards?.[2]?.card?.card?.info || {};
  const categories = resMenu?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter((category) => category?.card?.card?.["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory")
  console.log(categories);
   return (
    <div className="resCardMenu">
        <h1 className="resCardMenu__heading">{name}</h1>
        <div className="resCardMenu__image"></div>
        <div className="resCardMenu__rating">
            <p>Average Rating: {avgRating} - {costForTwo}</p>
        </div>
        <div className="resCardMenu__cuisines">
            <p>Cuisines: {cuisines?.join(", ")}</p>
        </div>
        {categories.map((category) => <ResCategory key={category.card.card.title} category = {category.card.card}/>)}
    </div>
  )
}

export default ResCardMenu