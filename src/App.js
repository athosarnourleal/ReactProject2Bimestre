import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Rodape from './components/Rodape';
import Inicio from './pages/Inicio';
import Cartas from './pages/Cartas';
import Contato from './pages/Contato';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/cartas" element={<Cartas />} />
        <Route path="/contato" element={<Contato />} />
      </Routes>
      <Rodape />
    </BrowserRouter>
  );
}

export default App;
