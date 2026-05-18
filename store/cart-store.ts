import {create} from 'zustand'
import { persist } from "zustand/middleware";

export interface CartItem{
    id:string;
    name:string;
    price:number;
    imageUrl:string | null;
    quantity:number;
}

interface CartStore{
    items:CartItem[];
    addItem:(item:CartItem) => void;
    increaseItem:(id:string) => void;
    decreaseItem:(id:string) => void;
    removeItem:(id:string) => void;
    clearCart:() => void;
}


export const useCartStore = create<CartStore>()(
    persist(
        (set) =>({
            items:[],

            addItem:(item) =>
                set((state) =>{
                    const existingItem = state.items.some((i) => i.id === item.id);

                    if(existingItem){
                        return{
                            items: state.items.map((i) =>
                                i.id === item.id ? 
                                {...i,quantity:i.quantity + item.quantity}
                                : i
                            )
                        }
                    }
                    return {
                        items:[...state.items,item]
                    }
                }),
                increaseItem:(id) =>
                    set((state) =>({
                        items:state.items.map((cartItem) =>
                            cartItem.id === id ? 
                            {...cartItem,quantity: cartItem.quantity + 1} : cartItem
                        )
                    })),
                decreaseItem:(id) =>
                    set((state) =>({
                        items:state.items.map((cartItem) =>
                            cartItem.id === id ? 
                            {...cartItem,quantity: cartItem.quantity - 1} : cartItem
                        )
                        .filter((cartItem) => cartItem.quantity > 0)
                    })),
                removeItem:(id) =>
                    set((state) =>({
                        items:state.items.filter((cartItem) => cartItem.id !== id)
                    })),
                clearCart:() =>
                    set(() =>({
                        items:[]
                    }))
        }),
        {
            name:"cart"
        }
    )
)


