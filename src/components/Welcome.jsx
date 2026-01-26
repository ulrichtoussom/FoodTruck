
import { NavLink , Link} from 'react-router-dom'
import  '../styleComponent/Welcome.css' 
import Feature from './Feature'




export default function Welcome() {

    return(
        <div className="welcome center-contain">
            <h1>🌮 Bienvenue chez Foodtruck Paradise</h1>
            <span className='form-text description'>  Les meilleurs plats de rue, directement dans votre assiette </span>
            <NavLink to={'/menu'}
                style ={{textDecoration : 'none' , color : 'inherit'}}
            >  
            
                <button className='btn btn-danger'>Découvrir le Menu </button> 
            </NavLink>
        </div>
    )
}