import { stripe } from '@/lib/stripe'
import React from 'react'
import ProductsList from '../components/Products-List'

const page = async() => {
  const products = await stripe.products.list({
    expand:['data.default_price']
  })
  return (
    <div className='my-4 px-8 w-full mx-auto'>
          <h1 className='text-lg sm:text-xl lg:text-2xl text-center py-4'>All Products</h1>
          <ProductsList products={products.data}/>
    </div>
  )
}

export default page