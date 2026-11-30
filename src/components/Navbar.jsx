import { Link } from 'react-router-dom';

export default function Navbar() {
    return (
        <nav className="navbar" aria-label="Navegação principal">
            <Link className="brand" to="/" aria-label="AgroConecta, página inicial">
                <span className="brand-mark" aria-hidden="true">A</span>
                <span>AgroConecta</span>
            </Link>
            <div className="navbar-links">
                <Link to="/">Mural</Link>
                <Link to="/novo">Publicar conteúdo</Link>
                <Link to="/categorias">Categorias</Link>
            </div>
        </nav>
    );
}
