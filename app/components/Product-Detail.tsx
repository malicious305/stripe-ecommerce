"use client";
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/store/cart-store';
import Image from 'next/image';
import React from 'react'
import Stripe from 'stripe'

interface Props{
  product:Stripe.Product
}


const ProductDetail = ({product}:Props) => {
  const {addItem} = useCartStore();
  const price = product.default_price as Stripe.Price;
  
  const handleAddToCart = () =>{
    addItem({
        id:product.id,
        name:product.name,
        price:price.unit_amount || 0,
        imageUrl:product.images?.[0] || null,
        quantity:1
    })
  }


  return (
    <div className='grid md:grid-cols-2 my-10'>
          {
              product.images?.[0] &&
              <div className='relative h-[600px] w-full overflow-hidden'>
                    <Image alt={product.name} fill src={product.images[0]} className='object-cover'/>
              </div>
          }
          <div className='flex gap-4 flex-col justify-center'>
                <h1 className='text-xl md:text-2xl font-semibold'>{product.name}</h1>
                {
                    product.description &&
                    <p className='text-gray-500'>{product.description}</p>
                }
                {
                    price?.unit_amount && 
                    <p className='text-xl font-semibold'>${(price.unit_amount / 100).toFixed(2)}</p>
                }
                <Button onClick={handleAddToCart} className='my-2 w-fit p-4 cursor-pointer bg-black text-white hover:bg-white hover:text-black transition'>Add To Cart</Button>
          </div>
    </div>
  )
}

export default ProductDetail