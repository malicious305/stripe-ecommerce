import React from 'react'
import { Button } from "@/components/ui/button"
import Stripe from 'stripe'
import Image from 'next/image'
import Link from 'next/link'
interface Props{
    products:Stripe.Product[]
}
const Header = ({products}:Props) => {
    const firstProduct = products[0];
  return (
    <div className='h-[90vh] my-4 max-w-[1600px] w-full mx-auto bg-gray-200 rounded-sm w-full flex flex-col items-center justify-center'>  
                <div>
                    <h1 className='py-4 font-bold text-xl max-w-[80%] md:text-2xl lg:text-4xl'>Welcome to My Ecommerce</h1>
                    <p className='text-gray-600 text-sm'>Discover the latest products at the best prices</p>
                    <Button variant="secondary" className='my-2 cursor-pointer bg-black text-white hover:bg-white hover:text-black transition'>
                      <Link href='/products'>Browse All Products</Link>
                    </Button>
                </div> 
                <Image className='my-4' src={products[0].images[0]} width={450} height={450} alt='image'/>
    </div>
  )
}

export default Header