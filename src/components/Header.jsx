import { useState } from "react"
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import { useGlobalAppContext } from "../context/AppContext";
import { useSelector } from "react-redux";

function Header() {
  const [login, setLogin] = useState("Login");
  const onlineStatus = useOnlineStatus();
  const {theme, handleToggleTheme} = useGlobalAppContext();
  const cartItems = useSelector((store) => store.cart.items);
  return (
    <div className='header'>
        <div className="logo">
            <Link to="/">Crave Cart</Link>
        </div>
        <div className="nav">
            <ul className="nav__list">
                <li className='nav__item'>Online Status: {onlineStatus ? "🟢": "🔴"}</li>
                <li className='nav__item'>
                   <Link to="/"> Home </Link> 
                </li>
                <li className='nav__item'>
                   <Link to="/about"> About us </Link> 
                </li>
                <li className='nav__item'>
                   <Link to="/contact"> Contact us </Link> 
                </li>
                <li className='nav__item'>
                   <Link to="/grocery"> Grocery Store </Link> 
                </li>
                <li className='nav__item'>
                   <button onClick={() => handleToggleTheme(!theme)}>Switch to {theme.at(0).toUpperCase() + theme.slice(1)} theme</button>
                </li>
                <li className='nav__item'>
                    <Link to="/cart">Cart - ({cartItems.length})</Link>
                </li>
                <li className='nav__item'>
                    <button onClick={() => login === "login" ? setLogin("logout"): setLogin("login")}>{login}</button>
                </li>
            </ul>
        </div>
    </div>
  )
}

export default Header