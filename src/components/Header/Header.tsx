import "./Header.css";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate()
  
  return (
    <header className="header">
      <div />

      <nav className="nav nav-center">
        <Link className="header-link" to="/">Meu Perfil</Link>
      </nav>

      <nav className="nav nav-right">
        <button className= "header-btn" onClick={() => navigate("/contato")}>
          Contato
          </button>
        <button className="header-btn" onClick={() => navigate("/sobre")}>
          Sobre
          </button>
     </nav>

    </header>
  );
}
