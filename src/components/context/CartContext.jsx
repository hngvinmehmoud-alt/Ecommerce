import React, {  createContext, useEffect, useState } from "react";

export const CartContext =createContext()

export default function CartProvider({children}) {

    //Favorites
    const [favorites,setFavorites]=useState(()=>{
         const savedFav = localStorage.getItem('favorites')
         return savedFav ? JSON.parse(savedFav) : []
    })
    const addToFav =(item)=>{
        setFavorites(prevItems=>[...prevItems,{...item }])
    }
    const removeFromFavorites =(id) =>{
        setFavorites(prevItems  => prevItems.filter(item => 
            item.id !== id 
        ))
    }

    useEffect(()=>{
        localStorage.setItem('favorites', JSON.stringify(favorites))
    },[favorites])
























    // Cart
    const [cartItem,setCartItem]=useState(()=>{
         const savedCart = localStorage.getItem('cartItem')
         return savedCart ? JSON.parse(savedCart) : []
    })
    // increaseQuantity
    const increaseQuantity =(id) =>{
        setCartItem(prevItems  => prevItems.map(item => 
            item.id ===id ?  {...item ,quantity : item.quantity +1} : item
        ))
    }

     const decreaseQuantity =(id) =>{
        setCartItem(prevItems  => prevItems.map(item => 
            item.id ===id && item.quantity > 1 ?  {...item , quantity : item.quantity -1} : item
        ))
    }
    const deleteFromCart =(id) =>{
        setCartItem(prevItems  => prevItems.filter(item => 
            item.id !== id 
        ))
    }



    const addToCart =(item)=>{
        setCartItem(prevItems=>[...prevItems,{...item ,quantity : 1}])
    }
    useEffect(()=>{
        localStorage.setItem('cartItem', JSON.stringify(cartItem))
    },[cartItem])
    



    return (
        
        <CartContext.Provider value={{
            cartItem ,
         addToCart ,
         increaseQuantity ,
          decreaseQuantity ,
          deleteFromCart,
          favorites ,
          addToFav,
          removeFromFavorites
           }}>
            {children}
        </CartContext.Provider>
   
       
    )
        
}