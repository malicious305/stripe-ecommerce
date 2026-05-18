import React from 'react'
import { notFound } from "next/navigation";
import { stripe } from '@/lib/stripe';
import ProductDetail from '@/app/components/Product-Detail';

interface PageProps{
    params:Promise<{ id:string }>
}

const page = async({params}:PageProps) => {
  const { id } = await params;
  try{
    //moramo da cekamo id prvo pa onda nalazimo proizvod sa odredjeni id
    const product = await stripe.products.retrieve(id,{
      expand:['default_price']
    })
    const plainProduct = JSON.parse(JSON.stringify(product));
    return <ProductDetail product={plainProduct}/>
  }catch(err){
    console.log(err);
    return notFound();
  }

}

export default page