import { useState } from "react";
import { resObj } from "../utils/mockData";
import ResCard from "./ResCard";

const ResContainer = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState(resObj);

  const filterRestaurants = () => {
    const filtered = listOfRestaurants.filter((el) => el.info.avgRating > 4);
    setListOfRestaurants(filtered);
  }
  
  return (
    <div className="restaurant-container">
        <section className="restaurant-search"></section>
        <section className="restaurant-topRated">
            <button onClick={filterRestaurants} className="">Top Rated Restaurants </button>
        </section>
        <section className="restaurant-cards">
            {listOfRestaurants.map((restaurant) => (
                <ResCard key={restaurant.info.id} restaurantData = {restaurant}/>
            ))}
        </section>
    </div>
  )
}

export default ResContainer