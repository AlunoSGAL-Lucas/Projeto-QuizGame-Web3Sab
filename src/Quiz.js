import { Component } from 'react'
import { db } from "./firebase"
import { collection, doc, getDocs } from 'firebase/firestore';
import "./Quiz.css";

class Quiz extends Component {
  constructor(props) {
    super(props);
    this.state = {
      perguntas: [],
      atual: 0,
      score: 0,
      tempo: 20,
      feedback: "",
      mostrarFeedback: false,
      corFeedback: "",
      opcoesBloqueadas: false
    };
  }

  interval = null;
  // Métodos de Ciclo de Vida
  async componentDidMount() { // start
    this.iniciarTimer();
    // Busca documentos do coleção
    const snapshot = await getDocs(collection(db, "perguntasquizweb3"));

    // Converter documentos em array
    const perguntas = snapshot.docs.map(doc => doc.data());

    // Atualiza o State
    this.setState({perguntas});
  }

  componentWillUnmount() { // destroy
    clearInterval(this.interval);
  }

  // Métodos
  iniciarTimer = () => {
    this.interval = setInterval(() => {
      this.setState(prev => {
        if(prev.tempo === 1) {
          return {
            tempo: 20,
            atual: prev.atual + 1,
            mostrarFeedback: false
          };
        }
        return {
          tempo: prev.tempo - 1,
        }
      })
    }, 1000);
  }

  responder = (index) => {
    const {perguntas, atual, score} = this.state;

    let novoScore = score;
    let mensagem = "";
    let cor = "";

    if(index === perguntas[atual].correta) {
      novoScore += 10;
      mensagem = "Correto!";
      cor = "green";
    }
    else {
      mensagem = "Errado!";
      cor = "red";
    }

    this.setState({
      score: novoScore,
      feedback: mensagem,
      mostrarFeedback: true,
      corFeedback: cor,
      opcoesBloqueadas: true
    });

    setTimeout(() => {
      this.setState(prev => ({
        atual: prev.atual + 1,
        mostrarFeedback: false,
        opcoesBloqueadas: false
      }));
    }, 1000);
  }

  // Método de render
  render() {
    if(this.state.atual >= this.state.perguntas.length) {
      return(
        <div className="quiz-container quiz-finished">
          <div className="quiz-body quiz-finished-body">
            <h1>Fim do Jogo</h1>
            <h2>Score: {this.state.score}</h2>
          </div>
        </div>
      )
    }

    const pergunta = this.state.perguntas[this.state.atual];

    return (
      <div className="quiz-container">
        <div className="quiz-body">
          <div className="quiz-question-row">
            <div className="quiz-question">{pergunta.pergunta}</div>
            <div className="quiz-timer">
              <div><img src="timer-icon.png" width={60} alt="Timer" /></div>
              <div className="quiz-timer-value">{this.state.tempo}</div>
            </div>
          </div>

          {this.state.mostrarFeedback && (
            <div className={`quiz-feedback ${this.state.corFeedback}`}>
              {this.state.feedback}
            </div>
          )}

          <div className="quiz-options">
            {pergunta.alternativas.map((alt, index) => {
              const optionClass = index % 2 === 0 ? 'quiz-option quiz-option--red' : 'quiz-option quiz-option--purple';
              return (
                <button
                  key={index}
                  className={optionClass}
                  onClick={() => this.responder(index)}
                  disabled={this.state.opcoesBloqueadas}
                >
                  {alt}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    )
  }
}

export default Quiz;