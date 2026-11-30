import { useEffect, useState } from 'react';
import api from '../api';

function mensagemDaApi(error, fallback) {
    return error.response?.data?.message || error.response?.data?.detail || fallback;
}

export default function Categorias() {
    const [categorias, setCategorias] = useState([]);
    const [nome, setNome] = useState('');
    const [categoriaEditando, setCategoriaEditando] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);
    const [erro, setErro] = useState('');
    const [sucesso, setSucesso] = useState('');

    const carregarCategorias = async () => {
        setCarregando(true);
        setErro('');
        try {
            const response = await api.get('/api/categorias');
            setCategorias(response.data);
        } catch (error) {
            console.error('Falha ao carregar categorias.', error);
            setErro('Não foi possível carregar as categorias. Tente novamente.');
        } finally {
            setCarregando(false);
        }
    };

    useEffect(() => {
        carregarCategorias();
    }, []);

    const limparFormulario = () => {
        setNome('');
        setCategoriaEditando(null);
    };

    const salvar = async (event) => {
        event.preventDefault();
        setErro('');
        setSucesso('');
        setSalvando(true);
        try {
            if (categoriaEditando) {
                await api.put(`/api/categorias/${categoriaEditando.id}`, { nome: nome.trim() });
                setSucesso('Categoria atualizada.');
            } else {
                await api.post('/api/categorias', { nome: nome.trim() });
                setSucesso('Categoria criada.');
            }
            limparFormulario();
            await carregarCategorias();
        } catch (error) {
            console.error('Falha ao salvar categoria.', error);
            setErro(error.response?.status === 409
                ? 'Já existe uma categoria com esse nome.'
                : mensagemDaApi(error, 'Não foi possível salvar a categoria. Tente novamente.'));
        } finally {
            setSalvando(false);
        }
    };

    const excluir = async (categoria) => {
        if (!window.confirm(`Tem certeza que deseja excluir a categoria "${categoria.nome}"?`)) {
            return;
        }
        setErro('');
        setSucesso('');
        try {
            await api.delete(`/api/categorias/${categoria.id}`);
            if (categoriaEditando?.id === categoria.id) {
                limparFormulario();
            }
            setSucesso('Categoria excluída.');
            await carregarCategorias();
        } catch (error) {
            console.error('Falha ao excluir categoria.', error);
            setErro(error.response?.status === 409
                ? 'Esta categoria está vinculada a publicações. Altere a categoria dessas publicações antes de excluí-la.'
                : mensagemDaApi(error, 'Não foi possível excluir a categoria. Tente novamente.'));
        }
    };

    const editar = (categoria) => {
        setCategoriaEditando(categoria);
        setNome(categoria.nome);
        setErro('');
        setSucesso('');
    };

    return (
        <section>
            <header className="page-heading">
                <div>
                    <p className="eyebrow">Organização do mural</p>
                    <h1>Categorias</h1>
                    <p className="page-description">Crie, edite ou remova as categorias usadas nas publicações.</p>
                </div>
            </header>

            {erro && <p className="notice notice-error" role="alert">{erro}</p>}
            {sucesso && <p className="notice" role="status">{sucesso}</p>}

            <section className="form-card category-form-card" aria-labelledby="category-form-title">
                <h2 id="category-form-title">{categoriaEditando ? 'Editar categoria' : 'Nova categoria'}</h2>
                <form className="content-form" onSubmit={salvar}>
                    <label htmlFor="nome-categoria">Nome da categoria</label>
                    <input
                        id="nome-categoria"
                        name="nome-categoria"
                        value={nome}
                        maxLength="100"
                        required
                        onChange={event => setNome(event.target.value)}
                    />
                    <div className="table-actions">
                        <button className="button button-primary" type="submit" disabled={salvando || !nome.trim()}>
                            {salvando ? 'Salvando...' : categoriaEditando ? 'Salvar categoria' : 'Adicionar categoria'}
                        </button>
                        {categoriaEditando && (
                            <button className="button button-secondary" type="button" onClick={limparFormulario}>
                                Cancelar edição
                            </button>
                        )}
                    </div>
                </form>
            </section>

            <h2 className="section-title">Categorias cadastradas</h2>
            {carregando ? (
                <p className="notice" role="status">Carregando categorias...</p>
            ) : (
                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th scope="col">Nome</th>
                                <th scope="col">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {categorias.length === 0 ? (
                                <tr>
                                    <td className="empty-state" colSpan="2">Ainda não há categorias cadastradas.</td>
                                </tr>
                            ) : categorias.map(categoria => (
                                <tr key={categoria.id}>
                                    <th scope="row">{categoria.nome}</th>
                                    <td>
                                        <div className="table-actions">
                                            <button
                                                className="button button-secondary"
                                                type="button"
                                                aria-label={`Editar ${categoria.nome}`}
                                                onClick={() => editar(categoria)}
                                            >
                                                Editar
                                            </button>
                                            <button
                                                className="button button-danger"
                                                type="button"
                                                aria-label={`Excluir ${categoria.nome}`}
                                                onClick={() => excluir(categoria)}
                                            >
                                                Excluir
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}
