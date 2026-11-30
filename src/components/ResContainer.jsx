import ResCard from "./ResCard"

const resObj = [{}, {}]; // some mock data

const ResContainer = () => {
  return (
    <div className="restaurant-container">
        <section className="restaurant-search"></section>
        <section className="restaurant-cards">
            {resObj.map((restaurant) => (
                <ResCard key={restaurant.info.id} restaurantData = {restaurant}/>
            ))}
        </section>
    </div>
  )
}

export default ResContainer