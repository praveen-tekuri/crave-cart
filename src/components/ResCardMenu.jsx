import { useParams } from "react-router-dom";
import useResCardMenuApi from "../utils/useResCardMenuApi";

const ResCardMenu = () => {
  const {resId} = useParams();
  const resMenu = useResCardMenuApi(resId);
  
  console.log(resId);
  console.log(resMenu);
  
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