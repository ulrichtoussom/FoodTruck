

import  '../styleComponent/Menu.css' 
import  {Cart}  from 'react-bootstrap-icons'
import { useCart } from '../hook/useCart'
import { NavLink } from 'react-router-dom'


export default function Menu() {


    const {cartItems}=  useCart()

    return(

        <nav className="menu-container center-contain">

            <div className="container-fluid ">
                <a href='#' className='brand'> 🌮 FoodTruck </a>
                <div className='container-menu'>
                    <span> Des saveurs uniques, servies avec amour !</span>
                    <ul className='menus'>
                            <li className='menu-item'><NavLink to="/">Home</NavLink></li>
                            <li className='menu-item'> <NavLink to="/menu">Menu</NavLink></li>
                            <li className='menu-item'> <NavLink to="">About us</NavLink></li>
                            <li className='menu-item'> <NavLink to="/panier">Panier <Cart color='blue' size={30}/></NavLink>({cartItems.length})</li>
                        
                    </ul>
                </div>
                
            </div>

        </nav>
        
    )
}