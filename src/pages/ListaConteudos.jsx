import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function ListaConteudos() {
    const [conteudos, setConteudos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');

    useEffect(() => {
        carregarConteudos();
    }, []);

    const carregarConteudos = async () => {
        setCarregando(true);
        setErro('');
        try {
            const response = await api.get('/api/conteudos');
            setConteudos(response.data);
        } catch (error) {
            console.error('Falha ao carregar conteúdos.', error);
            setErro('Não foi possível carregar os conteúdos. Tente novamente.');
        } finally {
            setCarregando(false);
        }
    };

    const deletar = async (id) => {
        if(window.confirm('Tem certeza que deseja apagar esta publicação?')) {
            try {
                await api.delete(`/api/conteudos/${id}`);
                await carregarConteudos();
            } catch (error) {
                console.error('Falha ao excluir conteúdo.', error);
                setErro('Não foi possível excluir o conteúdo. Tente novamente.');
            }
        }
    };

    return (
        <section>
            <header className="page-heading">
                <div>
                    <p className="eyebrow">Mural da comunidade</p>
                    <h1>Conteúdos Agrícolas</h1>
                    <p className="page-description">Compartilhe e encontre informações úteis para o campo.</p>
                </div>
                <Link className="button button-primary" to="/novo">Publicar conteúdo</Link>
            </header>

            {erro && <p className="notice notice-error" role="alert">{erro}</p>}
            {carregando ? (
                <p className="notice" role="status">Carregando conteúdos...</p>
            ) : (
                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th scope="col">Título</th>
                                <th scope="col">Descrição</th>
                                <th scope="col">Categoria</th>
                                <th scope="col">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {conteudos.length === 0 ? (
                                <tr>
                                    <td className="empty-state" colSpan="4">Ainda não há conteúdos publicados.</td>
                                </tr>
                            ) : conteudos.map(cont => (
                                <tr key={cont.id}>
                                    <th scope="row">{cont.titulo}</th>
                                    <td>{cont.descricao}</td>
                                    <td>{cont.categoria ? cont.categoria.nome : 'Sem categoria'}</td>
                                    <td>
                                        <div className="table-actions">
                                            <Link className="button button-secondary" to={`/editar/${cont.id}`}>
                                                Editar
                                            </Link>
                                            <button
                                                className="button button-danger"
                                                type="button"
                                                aria-label={`Excluir ${cont.titulo}`}
                                                onClick={() => deletar(cont.id)}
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
