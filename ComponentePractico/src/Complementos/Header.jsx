import { Link } from "react-router-dom";
import './Header.css';

export default function Header() {
    return (
        <header className="header">
            <nav className="navbar">
                <h1 className="logo">Pagina web</h1>
                <ul className="menu">
                    <li>
                        <Link to='/'>
                            Inicio
                        </Link>
                    </li>
                    <li>
                        <Link to='/Information'>
                            Compra
                        </Link>
                    </li>
                    <li>
                        <Link to='/Abaut'>
                            Preguntas
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}
