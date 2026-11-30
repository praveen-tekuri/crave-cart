import { useState } from "react"

function Header() {
  const [login, setLogin] = useState("Login");
  return (
    <div className='header'>
        <div className="logo">
            Crave Cart
        </div>
        <div className="nav">
            <ul className="nav__list">
                <li className='nav__item'>Home</li>
                <li className='nav__item'>About us</li>
                <li className='nav__item'>Contact us</li>
                <li className='nav__item'>Cart</li>
                <li className='nav__item'>
                    <button onClick={() => login === "login" ? setLogin("logout"): setLogin("login")}>{login}</button>
                </li>
            </ul>
        </div>
    </div>
  )
}

export default Header