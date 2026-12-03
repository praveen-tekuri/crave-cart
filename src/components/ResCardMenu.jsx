import { useParams } from "react-router-dom";
import useResCardMenuApi from "../utils/useResCardMenuApi";
import ResCategory from "./ResCategory";
import { useState } from "react";

const ResCardMenu = () => {
  const {resId} = useParams();
  const resMenu = useResCardMenuApi(resId);
  const [showIndex, setShowIndex] = useState(0);

  if(resMenu === null) return <h1>Loading...</h1>

  const {name, avgRating, costForTwo, cuisines} =  resMenu?.cards?.[2]?.card?.card?.info || {};
  const categories = resMenu?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter((category) => category?.card?.card?.["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory")
  
  const handleShowIndex = (index) => {
    setShowIndex((prev) => prev === index ? null : index);
  }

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
        {categories.map((category, index) => <ResCategory 
                key={category.card.card.title} 
                category = {category.card.card}
                showIndex = {showIndex === index}
                handleShowIndex = {() => handleShowIndex(index)}
        />)}
    </div>
  )
}

export default ResCardMenu