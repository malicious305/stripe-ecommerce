import React from 'react'
import Header from './components/Header'
import Carosel from './components/Carosel'
import { stripe } from '@/lib/stripe'
const page = async() => {

  const products = await stripe.products.list({
    expand:["data.default_price"],
    limit:5
  }) 
  return (
    <div>
        <Header products={products.data}/>
        <Carosel products={products.data}/>
    </div>
  )
}

export default page