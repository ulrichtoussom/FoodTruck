import { useEffect, useState } from "react"
import { useCart } from "../hook/useCart"
import CardItem from "./CardItem"
import ButtonPanier from "./ButtonPanier"






function Panier() {

    const [formData , setformData] = useState({})
    const {cartItems} =  useCart()


    const removeDuplicate = (articles) => {
        const seen = new Set()
        return articles.filter(item => {
            const duplicate = seen.has(item.id)
            seen.add(item.id)
            return !duplicate
        })
    }

    const singleCartItems = removeDuplicate(cartItems);

    // INITIALISATION : on remplit le formData une fois au montage ou quand le Panier Change.

    

    useEffect(() => {
        const initialState = {};
        singleCartItems.forEach(item => {
            // On compte combien de fois cet item est présent dans cartItems
            const quantity = cartItems.filter(cartItem => cartItem.id === item.id).length;
            initialState[item.id] = quantity
        });
        setformData(initialState)
    }, [cartItems.length])


    const handleQuantityChange = (id,newValue) => {
        setformData( prev =>  ({
            ...prev,
            [id] : parseInt(newValue)|| 0
        }))
    }




    return (
        <div className="center-contain d-flex flex-column gap-3 mb-3" style={{ minHeight: '100vh' }}>
            {singleCartItems.map((article) => {
                const currentQty = formData[article.id] ?? 0; // Valeur du state ou 0

                return (
                    <div key={article.id}>
                        <CardItem {...article} />
                        
                        {/* Affichage Quantité Actuelle */}
                        <div className="card h-100 quantite">
                            <div className="card-body d-flex justify-content-between">
                                <span className="card-title">Quantité actuelle :</span>
                                <span>{cartItems.filter(i => i.id === article.id).length}</span>
                            </div>
                        </div>

                        {/* Modification Quantité */}
                        <div className="card h-100 quantite">
                            <div className="card-body">
                                <div className="d-flex justify-content-between align-items-center">
                                    <div className="card-title">Modifier :</div>
                                    <div className="d-flex gap-2"> 
                                        <input 
                                            type="number"  
                                            value={currentQty} 
                                            min="0"
                                            onChange={(e) => handleQuantityChange(article.id, e.target.value)}
                                            className="form-control"
                                            style={{ width: '80px' }}
                                        /> 
                                        {/* On passe la nouvelle quantité au bouton pour la validation */}
                                        <ButtonPanier quantite={currentQty} id={article.id} /> 
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    )
}


export default Panier 