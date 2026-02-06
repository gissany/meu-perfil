import './PerfilUsuario.css'
import user from "../../assets/user.jpeg"
import { useState } from 'react'

//colocar iamgem no assent

export default function PerfilUsuario(){
    const [mostrarPerfil, setMostrarPerfil] = useState(false);


    function verPerfil(){
        setMostrarPerfil(!mostrarPerfil)

    }

    return(
        <div className='perfil-container'>
        <div className='perfil'>
            {/* imagem*/}

            <img className = 'perfil-foto'src={user} alt="foto do usuario" />
            <p className='perfil-nome'>
                <span>Gissany Vieira</span>
            </p>

            <p className='perfil-descricao'>
                <span>Dev</span>
            </p>

            {/* renderizando condicional, mostrar perfil caso seja true */}

            {mostrarPerfil && (
                <div className='detalhes'>
                    <p>Olinda</p>
                    <p>Front-End</p>
                </div>
            )}

            <button className="perfil-botao" onClick={verPerfil}>
             {mostrarPerfil ? 'Ocultar perfil' : 'Ver perfil'}
          </button>

        </div>
        </div>
    )

}
