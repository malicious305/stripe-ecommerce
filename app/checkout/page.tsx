"use client";

import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { checkoutAction } from "./checkout-action";

const CheckoutPage = () => {
  const [isMounted, setIsMounted] = useState(false);
  const { items, increaseItem, decreaseItem, removeItem, clearCart } =
    useCartStore();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const total = items.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  if (!isMounted) {
    return (
      <div className="mx-auto max-w-4xl px-8 py-10">
        <h1 className="mb-6 text-2xl font-semibold">Checkout</h1>
        <div className="rounded-md border border-gray-200 bg-white p-6 text-center">
          <p className="text-gray-600">Loading cart...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-8 py-10">
      <h1 className="mb-6 text-2xl font-semibold">Checkout</h1>

      {items.length === 0 ? (
        <div className="rounded-md border border-gray-200 bg-white p-6 text-center">
          <p className="mb-4 text-gray-600">Your cart is empty</p>
          <Button asChild>
            <Link href="/products">Browse products</Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 rounded-md border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
              >
                {item.imageUrl && (
                  <div className="relative h-28 w-full overflow-hidden rounded-md bg-gray-100 sm:w-28">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}

                <div className="flex-1">
                  <h2 className="font-semibold">{item.name}</h2>
                  <p className="text-sm text-gray-500">
                    ${(item.price / 100).toFixed(2)}
                  </p>
                  <p className="mt-1 text-sm font-medium">
                    Subtotal: ${((item.price * item.quantity) / 100).toFixed(2)}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Button variant="outline" onClick={() => decreaseItem(item.id)}>
                    -
                  </Button>
                  <span className="w-6 text-center">{item.quantity}</span>
                  <Button variant="outline" onClick={() => increaseItem(item.id)}>
                    +
                  </Button>
                </div>

                <Button variant="ghost" onClick={() => removeItem(item.id)}>
                  Remove
                </Button>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4 rounded-md border border-gray-200 bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-500">Total</p>
              <p className="text-2xl font-semibold">${(total / 100).toFixed(2)}</p>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={clearCart}>
                Clear cart
              </Button>
              <form action={checkoutAction}>
                <input type="hidden" name="items" value={JSON.stringify(items)} />
                <Button type="submit">Proceed to payment</Button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckoutPage;
