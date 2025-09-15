import React from 'react'
import './Header.css'
import { Link } from 'react-router-dom' 
const Header = () => {
  return (
    <div className='glass-navbar'>
        <Link to={"/"}>Signin</Link>
        <Link to={"/login"}>Login</Link>
    </div>
  )
}

export default Header