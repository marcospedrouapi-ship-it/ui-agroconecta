import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function ListaConteudos() {
    const [conteudos, setConteudos] = useState([]);

    useEffect(() => {
        carregarConteudos();
    }, []);

    const carregarConteudos = async () => {
        const response = await axios.get('http://localhost:8080/api/conteudos');
        setConteudos(response.data);
    };

    const deletar = async (id) => {
        if(window.confirm('Tem certeza que deseja apagar esta publicação?')) {
            await axios.delete(`http://localhost:8080/api/conteudos/${id}`);
            carregarConteudos();
        }
    };

    return (
        <div>
            <h2>Conteúdos Agrícolas</h2>
            <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {conteudos.map(cont => (
                    <div key={cont.id} style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px', backgroundColor: 'white' }}>
                        <h3 style={{ margin: '0 0 10px 0', color: '#00853B' }}>{cont.titulo}</h3>
                        <p style={{ margin: '0 0 15px 0' }}>{cont.descricao}</p>
                        <p style={{ fontSize: '14px', color: '#666' }}>
                            🏷️ Categoria: <strong>{cont.categoria ? cont.categoria.nome : 'Sem categoria'}</strong>
                        </p>
                        
                        <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                            <Link to={`/editar/${cont.id}`} style={{ padding: '8px 15px', backgroundColor: '#2196f3', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>Editar</Link>
                            <button onClick={() => deletar(cont.id)} style={{ padding: '8px 15px', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Excluir</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
