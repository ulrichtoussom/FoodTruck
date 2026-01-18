

import  '../styleComponent/Menu.css' 
import  {Cart}  from 'react-bootstrap-icons'



export default function Menu() {


    return(

        <nav className="menu-container center-contain">

            <div className="container-fluid ">
                <a href='#' className='brand'> 🌮 FoodTruck </a>
                <div className='container-menu'>
                    <span> Des saveurs uniques, servies avec amour !</span>
                    <ul className='menus'>
                            <li className='menu-item'><a href="#">Home</a></li>
                            <li className='menu-item'> <a href="">Menu</a></li>
                            <li className='menu-item'> <a href="">About us</a></li>
                            <li className='menu-item'> <a href="">Panier <Cart color='blue' size={30}/></a></li>
                            
                    </ul>
                </div>
                
            </div>

        </nav>
        
    )
}