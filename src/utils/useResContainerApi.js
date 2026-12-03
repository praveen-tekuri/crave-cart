import { useState, useEffect} from "react";

const useResContainerApi = (url) => {
    const [listOfRestaurants, setListOfRestaurants] = useState([]);
    const [copyOfRestaurants, setCopyOfRestaurants] = useState([]);
    const [error, setError] = useState(null);

    // Connecting with Backend Service
    const fetchRestaurants = async() => {
        setError(null);
        try {
            const resp = await fetch(url);
            if(!resp.ok){
                throw new Error(`Failed to fetch the restaurants: HTTP ${resp.status}`);
            }
            const json = await resp.json();
            // Optional Chaining
            const jsonChaining = json?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants;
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
    
    return {listOfRestaurants, copyOfRestaurants, setCopyOfRestaurants, error}
}

export default useResContainerApi;