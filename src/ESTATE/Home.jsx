import React from 'react'

const Home = ({ id }) => {
    return (
        <div id={id} className='Home-Container'>
            <div className='home-content'>
                <div className="glasslike-background">
                    <p className='Premium'>Premium Homes</p>
                    <p className='p2'> Turning dream homes <br/> into reality</p>

                    <div className='button'>
                        <button>INQUIRE NOW</button>
                    </div>
                    
                </div>

            </div>
        </div>
    )
}

export default Home
