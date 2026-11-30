import { useEffect, useState } from "react";
import ResCard from "./ResCard";
import { RESTAURANTS_URL } from "../utils/constants";
import Shimmer from "./Shimmer";

const ResContainer = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [error, setError] = useState(null);

  const filterRestaurants = () => {
    const filtered = listOfRestaurants.filter((el) => el.info.avgRating > 4);
    setListOfRestaurants(filtered);
  }
  
  const fetchRestaurants = async() => {
    setError(null);
    try {
        const resp = await fetch(RESTAURANTS_URL);
        if(!resp.ok){
            throw new Error(`Failed to fetch the restaurants: HTTP ${resp.status}`);
        }
        const json = await resp.json();
        // Optional Chaining
        const jsonChaining = json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants;
        setListOfRestaurants(jsonChaining);
    } catch (error) {
        console.error(error);
        setError(error.message || "Something went wrong while loading restaurants.");
        setListOfRestaurants([]);
    }
  }

  useEffect(() => {
    fetchRestaurants();
  },[]);

  // Conditional Rendering
  if(listOfRestaurants.length === 0) return <Shimmer/>
  if(error) return <p className="error-message">{error}</p>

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