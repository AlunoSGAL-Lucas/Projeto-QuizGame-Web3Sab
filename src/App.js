import React from 'react';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Quiz from './Quiz';
import Admin from './Admin';
import Home from './Home';
import "./App.css";

function App() {
  return (
    // Ativa o sistema de rotas
    <BrowserRouter>
        {/* Menu */}
        <header className='bg'>
          <h1>Quiz Game</h1>
          <div className="nav">
                {/* Link da página inicial */}
                <Link to="/"><button><span className="btn-text">Home</span></button></Link>
                <Link to="/jogar"><button><span className="btn-text">Jogar</span></button></Link>
                <Link to="/admin"><button className="admin-btn"><span className="btn-text">Admin</span></button></Link>
            </div>
        </header>
        <Routes>
            {/* Página Inicial */}
            <Route path="/" element={<Home />} />
            {/* Página do Jogo */}
            <Route path="/jogar" element={<Quiz />} />
            {/* Página do Admin */}
            <Route path="/admin" element={<Admin />} />
        </Routes>
    </BrowserRouter>
  )
}

export default App