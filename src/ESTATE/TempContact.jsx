import React from 'react'

const TempContact = ({ id }) => {
  return (
    <div>
      <div id={id} className='contact-container'>
        <h1>Contact</h1>
        <div className='contact-content'>
          <div className='cont1'>
            <h3>Premium <p>Homes</p></h3>
            <p>hello@premiumhomes.com</p>
          </div>

          <div className='cont2'>
            <h4>OFFICE ADDRESS</h4>
            <p>123 anywhere st. Any City, State, country 12345</p>
            <p>Our Office has ramps and elevators for easy access</p>
            <h4>PHONE NUMBER</h4>
            <p>(123) 456 7890</p>
          </div>

        </div>
      </div>
    </div>
  )
}

export default TempContact
