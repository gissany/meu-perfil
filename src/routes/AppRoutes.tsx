import { Routes, Route } from "react-router-dom";

import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import PerfilUsuario from "../components/PerfilUsuario/PerfilUsuario"; 
import Sobre from "../components/Sobre/Sobre";
import Contato from "../components/Contato/Contato";


//usando pra definir as rotas
export default function AppRoutes(){
    return(
        <>
        <Header/>

        <Routes>
            <Route path="/" element={<PerfilUsuario/>}/>
            <Route path="sobre" element={<Sobre/>}/>
            <Route path="/contato" element={<Contato/>}/>
        </Routes>

        <Footer/>
        </>
    )
}