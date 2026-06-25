import React from 'react'
import { Link } from 'react-router-dom'
import RuleItem from './components/RuleItem'
import "./Home.css"

function Home() {
  return (
    <div className="container container-sm">
      <div className="home-content">
        <h1>Instruções do Jogo</h1>

        <div className="rules-list">
          <RuleItem numero="1" texto="Leia cada pergunta com atenção." />
          <RuleItem numero="2" texto="Você terá 15 segundos para responder cada questão." />
          <RuleItem numero="3" texto="Clique na alternativa correta para marcar sua resposta." />
          <RuleItem numero="4" texto="No final, você verá sua pontuação." />
        </div>

        <div className="home-actions">
          <Link to="/jogar">
            <button>Começar Quiz</button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Home;