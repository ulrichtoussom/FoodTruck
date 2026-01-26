
import 'bootstrap/dist/css/bootstrap.min.css'
import AddButton from './AddButton'
import { createContext } from 'react'





export default function CardItem({id,name,price,description,imageUrl}) {


    const article = {
        id,
        name,
        price,
        description,
        imageUrl
    }

    return (
        <div className="card h-100">
            <img src={imageUrl} 
            
                className="card-img-top" 
                alt={name}
                // Fixer une Taille pour tous les Images 
                // On fixe la hauteur à 250px (ajuste selon tes besoins)
                // On applique objectFit pour ne pas déformer l'image
                style={{ height: '250px', objectFit: 'cover' }}
                />
            <div className="card-body d-flex flex-column">
                <h5 className="card-title">{name}</h5>
                <p className="card-text">{description}</p>
                <div className='mt-auto d-flex justify-content-between align-items-center'>
                    <span className='fw-bold'>{price} €</span>
                    <AddButton article = {article} />

                </div>
                
            </div>
        </div>
    )
}