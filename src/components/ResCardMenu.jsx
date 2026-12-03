import { useParams } from "react-router-dom";
import useResCardMenuApi from "../utils/useResCardMenuApi";

const ResCardMenu = () => {
  const {resId} = useParams();
  const resMenu = useResCardMenuApi(resId);

  if(resMenu === null) return <h1>Loading...</h1>

  const {name, avgRating, costForTwo} =  resMenu?.cards?.[2]?.card?.card?.info || {};
  
   return (
    <div className="resCardMenu">
        <h1 className="resCardMenu__heading">{name}</h1>
        <div className="resCardMenu__image"></div>
        <div className="resCardMenu__rating">
            <p>Average Rating: {avgRating} - {costForTwo}</p>
        </div>
    </div>
  )
}

export default ResCardMenu