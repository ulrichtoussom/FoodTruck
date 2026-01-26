import 'bootstrap/dist/css/bootstrap.min.css'
import Menu from './components/Menu'
import Welcome from './components/Welcome'
import CardMenu from './components/CardMenu'
import Footer from './components/Footer'
import CartProvider from './provider/CartProvider'
import { BrowserRouter, createBrowserRouter, RouterProvider } from 'react-router-dom'

import './styleComponent/App.css'
import Feature from './components/Feature'
import Acceuil from './pages/Acceuil'
import Panier from './components/Panier'


function App() {
  

  const router =  createBrowserRouter([
    {
      path : '/' ,
      element:<Acceuil />,
      children : [
        {
          path : '',
          element : <>
            <Welcome/>
            <Feature/>
          </>
        
        },
        {
          path : 'menu',
          element : <CardMenu />
        },
        {
          path : 'panier' ,
          element : <Panier />
        }
      ]
     
    },
    
  ]) 


  
  return (
    
    <RouterProvider router={router} />

    /* <div className='container-fluid'>
     
        <Menu />
        <Welcome />
        
        <CardMenu />
        <Footer />
    </div> */
    

  )
}

export default App
