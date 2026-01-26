
import { useData } from '../hook/UseData'
import  '../styleComponent/Menu.css' 
import CardItem from './CardItem'




export default function CardMenu(){

    const {data, loading} = useData()
    //const [loading, setLoading] = useState(false)
    
   return(
      <div className='center-contain card-menu mt-2'>
            {!loading && <div> Chargement ... </div>}
            
            {data && data.map( product => {
                return(
                    <CardItem 
                        key={product.id}
                        id = {product.id}
                        name={product.name} 
                        price={product.price}
                        description={product.description}
                        imageUrl={product.imageUrl}
                    />
                )
                
            })}
           
            

      </div>
   )
}