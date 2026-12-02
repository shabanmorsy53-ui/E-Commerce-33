import React from 'react'
import './Item.css'

const Item = ({item}) => {
  return (
    <div className='col-sm-6 col-md-4 col-lg-3 py-4'>

        <div className='item'>
            <img src={item.image} style={{width:'100%',height:'320px',borderRadius:'20px 20px 0 0'}} alt="" />

            <h3 style={{marginLeft:'10px'}}>{item.name}</h3>

            <div className='d-flex gap-3 px-3'>
                <span style={{fontWeight:'800' }}>{item.new_price}$</span>
                <span className='sspan'>{item.old_price}</span>
            </div>

        </div>
        
    </div>
  )
}

export default Item