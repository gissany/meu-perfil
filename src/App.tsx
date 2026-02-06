
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import PerfilUsuario from "./components/PerfilUsuario/PerfilUsuario";
import Sobre from "./components/Sobre/Sobre";

export default function App(){

  return(
    <div className="page">
      <Header/>

      <main className="main">
      <Sobre/>
      <PerfilUsuario/>
      </main>
      
      <Footer/>
    </div>
  )
}