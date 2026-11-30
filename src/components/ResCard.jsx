import { CDN_URL } from "../utils/constants";

const ResCard = (props) => {
  const {restaurantData} = props;
  const {cloudinaryImageId, name, avgRating, costForTwo, cuisines, sla, areaName} = restaurantData.info;
  return (
    <article className="restaurant-card">
        <div className="restaurant-card__image">
            <img src={CDN_URL + cloudinaryImageId} alt={name} />
        </div>
        <div className="restaurant-card__title">
            <h3>{name}</h3>
        </div>
        <div className="restaurant-card__rating">{avgRating}</div>
        <div className="restaurant-card__rating">{costForTwo}</div>
        <p className="restaurant-card__cuisine">{cuisines.join(", ")}</p>
        <div className="restaurant-card__meta">
            <span className="restaurant-card__delivery">{sla.slaString}</span>
            <span className="restaurant-card__distance">{sla.astMileTravelString}</span>
        </div>
        <div className="restaurant-card__city">{areaName}</div>
    </article>
  )
}

export default ResCard