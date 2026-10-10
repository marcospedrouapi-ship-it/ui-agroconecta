import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function NovoConteudo() {
    const [categorias, setCategorias] = useState([]);
    const [conteudo, setConteudo] = useState({
        titulo: '', descricao: '', categoria: { id: '' }
    });
    const navigate = useNavigate();

    useEffect(() => {
        axios.get('http://localhost:8080/api/categorias').then(res => setCategorias(res.data));
    }, []);

    const salvar = async (e) => {
        e.preventDefault();
        await axios.post('http://localhost:8080/api/conteudos', conteudo);
        navigate('/');
    };

    return (
        <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <h2 style={{ color: '#00853B', marginTop: 0 }}>Publicar Novo Conteúdo</h2>
            <form onSubmit={salvar} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <input placeholder="Título do Conteúdo" required onChange={e => setConteudo({...conteudo, titulo: e.target.value})} style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}/>
                
                <textarea placeholder="Descrição detalhada..." required rows="4" onChange={e => setConteudo({...conteudo, descricao: e.target.value})} style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}></textarea>
                
                <select required onChange={e => setConteudo({...conteudo, categoria: { id: e.target.value }})} style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}>
                    <option value="">Selecione uma Categoria...</option>
                    {categorias.map(c => <option key={c.id} value={c.id}>{c.nome}</option>)}
                </select>

                <button type="submit" style={{ padding: '12px', backgroundColor: '#00853B', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Salvar Publicação</button>
            </form>
        </div>
    );
}
