import { useEffect, useState } from "react";
import { RESTAURANTS_MENU_URL } from "./constants";

const useResCardMenuApi = (resId) => {
    const [resMenu, setResMenu] = useState(null);
    
    const fetchMenu = async() => {
        try{
            const resp = await fetch(RESTAURANTS_MENU_URL + resId);
            if(!resp.ok){
                throw new Error("Failed to fetch restaurant menu", + resp.status);
            }
            const json = await resp.json();
            setResMenu(json.data);
        }catch(error){
            console.error(error.message)
        }
    }

    useEffect(() => {
        fetchMenu();
    },[])
    
    return resMenu;
}

export default useResCardMenuApi;