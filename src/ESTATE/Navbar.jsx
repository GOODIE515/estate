import React, { useState } from 'react'
import "./Estate.css"
import { GiHamburgerMenu } from "react-icons/gi";
const Navbar = () => {
    const [openNav, setOpenNav] = useState(false)

    function handleHamburger() {
        setOpenNav(prev => !prev)
    }
    return (
        <div className='navbar-container'>
            <nav>
                <h1>PREMIUM HOMES</h1>
                <ul className={openNav ? "Open" : ""}>
                   <li><a href='#home' onClick={handleHamburger} >Home</a></li>
                    <li><a href='#about' onClick={handleHamburger} >About Us</a></li>
                    <li><a href='#listing' onClick={handleHamburger} >Listings</a></li>
                    <li><a href='#service' onClick={handleHamburger} >Services</a></li>
                    <li><a href='#contact' onClick={handleHamburger} >Contact</a></li>
                </ul>
                <span onClick={handleHamburger}><GiHamburgerMenu /></span>
            </nav>
        </div>
    )
}

export default Navbar
