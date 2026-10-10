import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

export default function EditarConteudo() {
    const { id } = useParams();
    const [categorias, setCategorias] = useState([]);
    const [conteudo, setConteudo] = useState({
        titulo: '', descricao: '', categoria: { id: '' }
    });
    const navigate = useNavigate();

    useEffect(() => {
        axios.get('http://localhost:8080/api/categorias').then(res => setCategorias(res.data));
        axios.get(`http://localhost:8080/api/conteudos/${id}`).then(res => setConteudo(res.data));
    }, [id]);

    const salvar = async (e) => {
        e.preventDefault();
        await axios.put(`http://localhost:8080/api/conteudos/${id}`, conteudo);
        navigate('/');
    };

    return (
        <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <h2 style={{ color: '#00853B', marginTop: 0 }}>Editar Conteúdo</h2>
            <form onSubmit={salvar} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <input value={conteudo.titulo} placeholder="Título do Conteúdo" required onChange={e => setConteudo({...conteudo, titulo: e.target.value})} style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}/>
                
                <textarea value={conteudo.descricao} placeholder="Descrição detalhada..." required rows="4" onChange={e => setConteudo({...conteudo, descricao: e.target.value})} style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}></textarea>
                
                <select value={conteudo.categoria?.id || ''} required onChange={e => setConteudo({...conteudo, categoria: { id: e.target.value }})} style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}>
                    <option value="">Selecione uma Categoria...</option>
                    {categorias.map(c => <option key={c.id} value={c.id}>{c.nome}</option>)}
                </select>

                <button type="submit" style={{ padding: '12px', backgroundColor: '#2196f3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Atualizar Publicação</button>
            </form>
        </div>
    );
}
