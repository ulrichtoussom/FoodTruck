import { useContext } from "react"
import { cartContext } from "../context/cartContext"




export const useCart = () => {
    const {cartItems, addToCart, removeToCart} = useContext(cartContext)

    return {
        cartItems,
        addToCart,
        removeToCart
    }

}