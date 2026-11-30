import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

export default function NovoConteudo() {
    const [categorias, setCategorias] = useState([]);
    const [conteudo, setConteudo] = useState({ titulo: '', descricao: '', categoriaId: '' });
    const [erro, setErro] = useState('');
    const [salvando, setSalvando] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const carregarCategorias = async () => {
            try {
                const response = await api.get('/api/categorias');
                setCategorias(response.data);
            } catch (error) {
                console.error('Falha ao carregar categorias.', error);
                setErro('Não foi possível carregar as categorias. Tente novamente.');
            }
        };
        carregarCategorias();
    }, []);

    const salvar = async (e) => {
        e.preventDefault();
        setErro('');
        setSalvando(true);
        try {
            await api.post('/api/conteudos', {
                titulo: conteudo.titulo,
                descricao: conteudo.descricao,
                categoria: { id: Number(conteudo.categoriaId) }
            });
            navigate('/');
        } catch (error) {
            console.error('Falha ao publicar conteúdo.', error);
            setErro('Não foi possível publicar o conteúdo. Tente novamente.');
        } finally {
            setSalvando(false);
        }
    };

    return (
        <section className="form-card">
            <p className="eyebrow">Novo compartilhamento</p>
            <h1>Publicar conteúdo</h1>
            <p className="page-description">Preencha as informações para compartilhar com a comunidade.</p>
            {erro && <p className="notice notice-error" role="alert">{erro}</p>}
            <form className="content-form" onSubmit={salvar}>
                <label htmlFor="titulo">Título</label>
                <input
                    id="titulo"
                    name="titulo"
                    value={conteudo.titulo}
                    required
                    onChange={e => setConteudo({ ...conteudo, titulo: e.target.value })}
                />

                <label htmlFor="descricao">Descrição</label>
                <textarea
                    id="descricao"
                    name="descricao"
                    value={conteudo.descricao}
                    required
                    rows="5"
                    onChange={e => setConteudo({ ...conteudo, descricao: e.target.value })}
                />

                <label htmlFor="categoria">Categoria</label>
                <select
                    id="categoria"
                    name="categoria"
                    value={conteudo.categoriaId}
                    required
                    onChange={e => setConteudo({ ...conteudo, categoriaId: e.target.value })}
                >
                    <option value="">Selecione uma categoria</option>
                    {categorias.map(c => <option key={c.id} value={c.id}>{c.nome}</option>)}
                </select>

                {categorias.length === 0 && !erro && (
                    <p className="notice">
                        Ainda não há categorias disponíveis. <Link to="/categorias">Crie uma categoria</Link> para publicar.
                    </p>
                )}
                <button className="button button-primary" type="submit" disabled={salvando || categorias.length === 0}>
                    {salvando ? 'Publicando...' : 'Salvar publicação'}
                </button>
            </form>
        </section>
    );
}
