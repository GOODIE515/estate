import React from 'react'

const About = ({id}) => {
    return (
        <div id={id} className='About-Container'>
            <div className='content1'>
                <h2>ABOUT US</h2>
                <p>Prenium Homes has been selling and buying for more than 20years. We are proud to be one of the top realty companies in our city.</p>
            </div>

            <div className="conten2">
                <div className="glasslike-background1">
               s     <p>
                        Our real business is not selling property, but helping our clients make the decision that best fits them.
                        Whether you’re looking for your dream home, selling a property, or exploring investment opportunities, Premium Homes is here to turn your real estate goals into reality.
                    </p>
                </div>

            </div>

        </div>
    )
}

export default About
