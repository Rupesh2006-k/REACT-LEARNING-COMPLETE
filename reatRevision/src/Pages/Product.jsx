import React from 'react'
import {Link, Outlet} from 'react-router-dom'
const Product = () => {
  return (
    <div>

      <h1>Product</h1>
      <div className='flex items-center justify-center w-full gap-3 text-5xl'>
        <Link to={'/product/men'}>Men's</Link>
        <Link to={'/product/women'}>Women's</Link>
      </div>
      <Outlet/>
    </div>
  )
}

export default Product