import { useEffect, useState } from "react"
import { RESTAURANTS_MENU_URL } from "../utils/constants"
import { useParams } from "react-router-dom";

const ResCardMenu = () => {
  const [resMenu, setResMenu] = useState(null);
  const {resId} = useParams();
  console.log(resMenu);
  
  const fetchMenu = async() => {
      try {
          const resp = await fetch(RESTAURANTS_MENU_URL + resId);
          console.log(resp);
          if(!resp.ok){
              throw new Error(`Failed to fetch the menu, ${resp.status}`)
          }
           const json = await resp.json();
           setResMenu(json.data);
        } catch (error) {
            console.error(error);
        }
    }

   useEffect(() => {
      fetchMenu();
   },[])
  
   return (
    <div className="resCardMenu">
        <h3 className="resCardMenu__heading">McDonald's</h3>
        <div className="resCardMenu__image">
            <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_1600,h_640,c_fill/RX_THUMBNAIL/IMAGES/VENDOR/2026/6/18/e8242dd7-1fc9-4d39-bdc4-44fc72fa7ed8_23734.JPG" alt="" />
        </div>
        <div className="resCardMenu__rating">
            4.2 (54K+ ratings) - ₹400 for two
        </div>
    </div>
  )
}

export default ResCardMenu