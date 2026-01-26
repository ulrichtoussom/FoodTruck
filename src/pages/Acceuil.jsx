import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import    Menu   from '../components/Menu'






function Acceuil() {



    return(
        <>
            <Menu />
            <div>
                <Outlet/>
            </div>
            <Footer />
        
        </>
    )
}

export default Acceuil 