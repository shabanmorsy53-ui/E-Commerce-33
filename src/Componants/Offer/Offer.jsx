import React from 'react'
import exclusive from '../../assets/exclu.webp'
import './Offer.css'

const Offer = () => {
  return (
    <div className='offer'>
        <div className="container">
            <div className="row">
                <div className="col-md-6 col-sm-12 leftCol">
                    <h1>Exclusive</h1>
                    <h1>Offers For</h1>
                    <h1>You</h1>
                    <p>ONLY ON BEST SELLERS PRODUCTS</p>
                    <button className='btn btn-danger'>Check Now</button>
                </div>

                <div className="col-md-6 col-sm-12">
                    <img src={exclusive} style={{width:'300px'}} alt="" />
                </div>
            </div>
        </div>
    </div>
  )
}

export default Offer