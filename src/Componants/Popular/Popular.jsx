import React from 'react'
import Title from '../Title/Title'
import data_product from '../../assets/data'
import Item from '../Item/Item'
import './Popular.css'

const Popular = () => {
  return (
    <div className='popular' >
        <div className="container">
            <Title title={'POPULAR IN WOMEN'}/>

            <div className="row">
                {
                    data_product.map((item,index)=>(<Item key={index} item={item}/>))
                }
            </div>
        </div>
    </div>
  )
}

export default Popular