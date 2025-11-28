import React from 'react'
import Navbar from './Navbar'
import Home from './Home'
import About from './About'
import Listing from './Listing'
import Service from './Service'
import TempContact from './TempContact'


const Estate = () => {
  return (
    <div>
      <Navbar />
      <Home id="home" />
      <About id="about" />
      <Listing id="listing" />
      <Service id="service" />
      <TempContact id="contact"/>
     
      
      
      


    </div>
  )
}

export default Estate
