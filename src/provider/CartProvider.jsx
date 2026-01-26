import { useCallback, useMemo, useState } from "react"
import { cartContext} from '../context/cartContext'



export default function CartProvider({children}){
    const [cart, setCart] = useState([])

    const addToCart = useCallback((article) => {
        setCart([...cart , article])
    },[cart])
    
    
    

    const removeToCart = function(article) {
        setCart( cart => cart.filter( c => article.id !== c.id))
    }

    const value = useMemo(()=>{
        
        return{
            cartItems : cart,
            addToCart,
            removeToCart
        }

    },[cart, addToCart])

    
    return (
        <cartContext.Provider value={value} >
            {children}
        </cartContext.Provider>
    )
}