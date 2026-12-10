import { useState } from "react";
import ResCard from "./ResCard";
import { RESTAURANTS_URL } from "../utils/constants";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import useResContainerApi from "../utils/useResContainerAPI";
import withTopRatedLabel from "../utils/withTopRatedLabel";

const ResContainer = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const {listOfRestaurants, copyOfRestaurants, setCopyOfRestaurants, error} = useResContainerApi(RESTAURANTS_URL);
  
  const RestaurantCardWithTopRating = withTopRatedLabel(ResCard);

  // On Button Click, Filter the listOfRestaurants, then UPDATE the state (copyOfRestaurants).
  const searchRestaurants = () => {
    const filtered = listOfRestaurants.filter((el) => el.info.name.toLowerCase().includes(searchTerm.toLowerCase()));
    setCopyOfRestaurants(filtered);
  }
  
  const filterRestaurants = () => {
    const filtered = listOfRestaurants.filter((el) => el.info.avgRating > 4.4);
    setCopyOfRestaurants(filtered);
  }
  
  // Check online status
  const onlineStatus = useOnlineStatus();
  
  if(onlineStatus === false) return <h1>Looks like you're Offline, please check your internet connection.</h1>

  // Conditional Rendering
  if(listOfRestaurants.length === 0) return <Shimmer/>
  if(error) return <p className="error-message">{error}</p>

  return (
    <div className="restaurant-container">
        <section className="filters">
            <div className="restaurant-search">
                <input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} data-testid="searchInput" type="text" placeholder="Search for restaurants..." />
                <button onClick={searchRestaurants}>Search</button>
            </div>
            <div className="restaurant-topRated">
                <button onClick={filterRestaurants} className="">Top Rated Restaurants </button>
            </div>
        </section>
        <section className="restaurant-cards">
            {copyOfRestaurants.map((restaurant) => (
                <Link className="restaurant-card" data-testid="restCard" to={`restaurantMenu/${restaurant.info.id}`} key={restaurant.info.id}>
                  {restaurant.info.avgRating > 4.4 ? 
                      <RestaurantCardWithTopRating restaurantData = {restaurant}/> : 
                      <ResCard restaurantData = {restaurant}/>}
                </Link>
            ))}
        </section>
    </div>
  )
}

export default ResContainer