import { useCart } from "../hook/useCart"




export default function AddButton({article}) {

    const {addToCart} = useCart()
    

    return (
        <button className="btn btn-primary add-button"
            type="button" onClick={()=>addToCart(article)}> Ajouter </button>
    )
}