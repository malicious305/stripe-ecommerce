"use client";
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import {ShoppingCartIcon,Bars3Icon,XMarkIcon} from '@heroicons/react/24/outline'
import { useCartStore } from '@/store/cart-store';
const Navbar = () => {
    const [nav,setNav] = useState<boolean>(false)
    const {items} = useCartStore();
    const cartCount = items.reduce((total,item) => total + item.quantity,0);
  return (
    <div className='sticky top-0 z-50 bg-white'>
    <div className='p-4 container flex mx-auto items-center justify-between border-b border-gray-100 shadow'>
            {/* levo */}
            <h1 className='font-medium text-xl cursor-pointer'>MY ECOMMERCE</h1>
            {/* sredina */}
            <div className='hidden md:flex items-center justify-center gap-6'>
                    <Link className='cursor-pointer hover:text-blue-400 transition' href='/'>Home</Link>
                    <Link className='cursor-pointer hover:text-blue-400 transition' href='/products'>Products</Link>
                    <Link className='cursor-pointer hover:text-blue-400 transition' href='/checkout'>Checkout</Link>
            </div>
            {/* cart i mobile menu button*/}
            <div className="flex items-center gap-4">

           <Link href="/checkout" className="relative">
                <ShoppingCartIcon className="w-6 h-6 cursor-pointer" />
                {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs text-white">
                            {cartCount}
                    </span>
                )}
            </Link>


            <div className="cursor-pointer transition duration-200 md:hidden" onClick={() => setNav(!nav)}>
                {nav ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
            </div>
            </div>
            
    </div>
            {
                nav && 
                <div className='md:hidden flex flex-col bg-gray-100 w-full p-4 transition-all z-10'>
                    <Link className='cursor-pointer hover:text-blue-400 transition my-2' href='/'>Home</Link>
                    <Link className='cursor-pointer hover:text-blue-400 transition my-2' href='/products'>Products</Link>
                    <Link className='cursor-pointer hover:text-blue-400 transition my-2' href='/checkout'>Checkout</Link>
                </div>
            }
    </div>
  )
}

export default Navbar
