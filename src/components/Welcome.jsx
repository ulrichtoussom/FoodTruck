
import  '../styleComponent/Welcome.css' 





export default function Welcome() {

    return(
        <div className="welcome center-contain">
            <h1>🌮 Bienvenue chez Foodtruck Paradise</h1>
            <span className='form-text description'>  Les meilleurs plats de rue, directement dans votre assiette </span>
            <button className='btn btn-danger'>Découvrir le Menu </button>
        </div>
    )
}