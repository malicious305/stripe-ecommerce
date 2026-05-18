"use client";
import React, { useState } from 'react'
import Stripe from 'stripe'
import ProductCard from './Product-Card'
interface Props{
    products:Stripe.Product[]
}
const ProductsList = ({products}:Props) => {
  const [searchTerm,setSearchTerm] = useState("");

  const filteredProducts = products.filter(product =>{
      const search = searchTerm.toLowerCase();
      return (
          product.name.toLowerCase().includes(search) || Boolean(product.description?.toLowerCase().includes(search))
      )
  })
  
  return (
    <div className='col-span-full bg-gray-100 p-4 rounded-md'>
        <div className="mb-4 flex justify-center">
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            type="text"
            placeholder="Search products..."
            className="w-full max-w-xs rounded-md border border-gray-300 bg-white px-4 py-2 outline-none transition focus:border-black"
          />
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
        {filteredProducts.map((product) => 
          <ProductCard key={product.id} product={product}/>
        )}
        </div>
    </div>
  )
}

export default ProductsList
