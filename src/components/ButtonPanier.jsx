import { useCart } from "../hook/useCart"





export default function ButtonPanier({quantite ,id }) {

    // pour chaque article on a son id et sa quantite 

   const  {cartItems}  =  useCart()
    

   cartItems.filter( article  => {
        if(article.id === id){
            article['quantite'] = quantite
            return true 
        }
   })

    //console.log(quantite , id)
    return(
        <button className="btn btn-primary">Modifier</button>
    )
}