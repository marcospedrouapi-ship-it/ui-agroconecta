import { Link } from 'react-router-dom';

export default function Navbar() {
    return (
        <nav style={{ 
            backgroundColor: '#00853B', 
            padding: '15px 30px', 
            color: 'white', 
            display: 'flex', 
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
            <h2 style={{ margin: 0 }}>🌱 AgroConecta</h2>
            <div style={{ display: 'flex', gap: '20px' }}>
                <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Mural de Conteúdos</Link>
                <Link to="/novo" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>+ Publicar Conteúdo</Link>
            </div>
        </nav>
    );
}
