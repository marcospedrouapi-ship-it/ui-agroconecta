import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ListaConteudos from './pages/ListaConteudos';
import NovoConteudo from './pages/NovoConteudo';
import EditarConteudo from './pages/EditarConteudo';
import Navbar from './components/Navbar';

function App() {
  return (
    <BrowserRouter>
      <Navbar /> 
      <div style={{ padding: '20px', maxWidth: '900px', margin: '0 auto' }}>
        <Routes>
          <Route path="/" element={<ListaConteudos />} />
          <Route path="/novo" element={<NovoConteudo />} />
          <Route path="/editar/:id" element={<EditarConteudo />} /> 
        </Routes>
      </div>
    </BrowserRouter>
  );
}
export default App;
