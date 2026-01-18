import 'bootstrap/dist/css/bootstrap.min.css'
import Menu from './components/Menu'
import Welcome from './components/Welcome'
import CardMenu from './components/CardMenu'
import Footer from './components/Footer'



function App() {

  return (
    <div className='container-fluid'>
        <Menu />
        <Welcome />
        
        <CardMenu />
        <Footer />
    </div>
    

  )
}

export default App
