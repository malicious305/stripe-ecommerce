import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'
import Stripe from 'stripe'

interface Props{
  product:Stripe.Product
}

const ProductCard = ({product}:Props) => {
    const price = product.default_price as Stripe.Price;
  return (
    <Link href={`/products/${product.id}`}>
    <div className='border rounded-md cursor-pointer p-4 flex flex-col'>
          {
              product.images?.[0] && 
              <div className='relative w-full h-64'>
                    <Image src={product.images[0]} alt={product.name} fill className='object-cover'/>
              </div>
          }
          <div className='p-4 space-y-4'>
                <h2 className='font-semibold text-lg'>{product.name}</h2>
                {price?.unit_amount && (
                   <p className='text-gray-500'>${(price.unit_amount / 100).toFixed(2)}</p>
                )}
                <Button className='my-2 cursor-pointer bg-black text-white hover:bg-white hover:text-black transition'>
                    View details
                </Button>
          </div>
    </div>
    </Link>
  )
}

export default ProductCard