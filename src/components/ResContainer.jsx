import { useEffect, useState } from "react";
import ResCard from "./ResCard";
import { RESTAURANTS_URL } from "../utils/constants";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";

const ResContainer = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [copyOfRestaurants, setCopyOfRestaurants] = useState([]);

  // On Button Click, Filter the listOfRestaurants, then UPDATE the state (copyOfRestaurants).
  const searchRestaurants = () => {
    const filtered = listOfRestaurants.filter((el) => el.info.name.toLowerCase().includes(searchTerm.toLowerCase()));
    setCopyOfRestaurants(filtered);
  }
 
  const filterRestaurants = () => {
    const filtered = listOfRestaurants.filter((el) => el.info.avgRating > 4);
    setCopyOfRestaurants(filtered);
  }
  
  // Connecting with Backend Service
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
        setCopyOfRestaurants(jsonChaining);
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
        <section className="filters">
            <div className="restaurant-search">
                <input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} type="text" placeholder="Search for restaurants..." />
                <button onClick={searchRestaurants}>Search</button>
            </div>
            <div className="restaurant-topRated">
                <button onClick={filterRestaurants} className="">Top Rated Restaurants </button>
            </div>
        </section>
        <section className="restaurant-cards">
            {copyOfRestaurants.map((restaurant) => (
                <Link className="restaurant-card" to={`restaurantMenu/${restaurant.info.id}`} key={restaurant.info.id}><ResCard restaurantData = {restaurant}/></Link>
            ))}
        </section>
    </div>
  )
}

export default ResContainer