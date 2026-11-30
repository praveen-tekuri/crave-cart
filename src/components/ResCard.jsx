
const ResCard = () => {
  return (
    <article className="restaurant-card">
        <div className="restaurant-card__image">
            <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2026/6/18/e8242dd7-1fc9-4d39-bdc4-44fc72fa7ed8_23734.JPG" alt="" />
        </div>
        <div className="restaurant-card__title">
            <h3>Title</h3>
        </div>
        <div className="restaurant-card__rating">4.5</div>
        <p className="restaurant-card__cuisine">South Indian · Hyderabadi · Biryani</p>
        <div className="restaurant-card__meta">
            <span class="restaurant-card__delivery">25–35 mins</span>
            <span class="restaurant-card__distance">1.8 km</span>
        </div>
        <div className="restaurant-card__city">Hyderabad</div>
    </article>
  )
}

export default ResCard