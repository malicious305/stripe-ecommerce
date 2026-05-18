import React from 'react'
import Stripe from 'stripe'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from 'next/image';
import Link from 'next/link';

interface Props{
  products:Stripe.Product[]
}


const Carosel = ({products}:Props) => {
  
  return (
    <section className="max-w-[1200px] w-full mx-auto my-8 px-4">
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
      >
        <CarouselContent>
          {products.map((product) => {
            const price = product.default_price as Stripe.Price;

            return (
              <CarouselItem
                key={product.id}
                className="md:basis-1/2 lg:basis-1/3"
              >
                <Link href={`/products/${product.id}`}>
                  <div className="overflow-hidden rounded-lg border bg-white shadow-sm">
                    {product.images?.[0] && (
                      <div className="relative h-80 w-full">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}

                    <div className="p-4">
                      <h3 className="font-semibold text-lg">{product.name}</h3>

                      {price?.unit_amount && (
                        <p className="text-gray-600">
                          ${(price.unit_amount / 100).toFixed(2)}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              </CarouselItem>
            );
          })}
        </CarouselContent>

        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </section>
  )
}

export default Carosel