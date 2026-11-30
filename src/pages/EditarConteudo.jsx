import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api';

export default function EditarConteudo() {
    const { id } = useParams();
    const [categorias, setCategorias] = useState([]);
    const [conteudo, setConteudo] = useState({ titulo: '', descricao: '', categoriaId: '' });
    const [erro, setErro] = useState('');
    const [salvando, setSalvando] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const carregar = async () => {
            setErro('');
            try {
                const [categoriasResponse, conteudoResponse] = await Promise.all([
                    api.get('/api/categorias'),
                    api.get(`/api/conteudos/${id}`)
                ]);
                setCategorias(categoriasResponse.data);
                setConteudo({
                    titulo: conteudoResponse.data.titulo,
                    descricao: conteudoResponse.data.descricao,
                    categoriaId: String(conteudoResponse.data.categoria?.id || '')
                });
            } catch (error) {
                console.error('Falha ao carregar conteúdo para edição.', error);
                setErro('Não foi possível carregar o conteúdo. Tente novamente.');
            }
        };
        carregar();
    }, [id]);

    const salvar = async (e) => {
        e.preventDefault();
        setErro('');
        setSalvando(true);
        try {
            await api.put(`/api/conteudos/${id}`, {
                titulo: conteudo.titulo,
                descricao: conteudo.descricao,
                categoria: { id: Number(conteudo.categoriaId) }
            });
            navigate('/');
        } catch (error) {
            console.error('Falha ao atualizar conteúdo.', error);
            setErro('Não foi possível atualizar o conteúdo. Tente novamente.');
        } finally {
            setSalvando(false);
        }
    };

    return (
        <section className="form-card">
            <p className="eyebrow">Mural da comunidade</p>
            <h1>Editar conteúdo</h1>
            <p className="page-description">Atualize as informações desta publicação.</p>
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

                <button className="button button-primary" type="submit" disabled={salvando || !conteudo.titulo}>
                    {salvando ? 'Salvando...' : 'Atualizar publicação'}
                </button>
            </form>
        </section>
    );
}
