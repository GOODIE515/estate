import React from 'react'
import houselisting from "../data/houselisting.json";
import Carousel from 'react-bootstrap/Carousel';




const Listing = ({ id }) => {

  return (
    <div id={id} className='listing-container'>
      <h1>Listing</h1>

      <div className='list-content'>
        {houselisting && houselisting.map((items) =>
          <div key={items.id} className='house-content'>
            <div className='house-text'>
              <p><strong>Type:</strong>   {items.title}</p>
              <p><strong>Description:</strong>   {items.description}</p>
              <p><strong>Location:</strong>   {items.location}</p>
              <p><strong>Price:</strong>   ${items.price.toLocaleString()}</p>
              <p><strong>Category:</strong>   {items.category}</p>
              <p><strong>Status:</strong>   {items.status}</p>
            </div>
            <Carousel className='carousel'>
              {items.images && items.images.map((imgdata, index) =>
                <Carousel.Item key={index}>
                  <img className="img" src={imgdata} alt="Slide 1" />
                </Carousel.Item>
              )}

            </Carousel>


          </div>

        )}

      </div>



    </div>
  )
}

export default Listing
