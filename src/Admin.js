import React, { Component } from 'react'
import { db } from "./firebase";
import { collection, addDoc, getDoc, deleteDoc, doc, getDocs } from "firebase/firestore"
import "./Admin.css";

class Admin extends Component {
  state = {
    pergunta: "",
    alternativas: ["", "", "", ""],
    correta: 0,
    perguntas: []
  }

  componentDidMount() {
    this.carregarPerguntas();
  }

  carregarPerguntas = async() => {
    const snapshot = await getDocs(collection(db, "perguntasquizweb3"))
    const perguntas = snapshot.docs.map(doc => ({
        id: doc.id, 
        ...doc.data()
    }));
    this.setState({perguntas});
  }

  adicionarPerguntas = async ()=> {
    const{pergunta, alternativas, correta} = this.state;

    await addDoc(collection(db,"perguntasquizweb3"),{
      pergunta,
      alternativas,
      correta: Number(correta)
    });

    this.setState({
      pergunta: "",
      alternativas: ["", "", "", ""],
      correta: 0
    });
    this.carregarPerguntas()
  };

  deletarPerguntas = async (id)=> {
    await deleteDoc(doc(db,"perguntasquizweb3",id));
    this.carregarPerguntas();
  }

  render() {
    return (
      <div className="admin-container mt-5">
        <div className="container-sm mt-5 mb-5">
          <div className="row g-4">
            {/* Card de Nova Pergunta */}
            <div className="col-lg-5">
              <div className="admin-card card h-100 shadow-lg border-0">
                <div className="card-header admin-card-header">
                  <h2 className="card-title mb-0">Nova Pergunta</h2>
                </div>
                <div className="card-body">
                  <div className="form-group mb-3">
                    <label className="form-label fw-bold">Pergunta</label>
                    <textarea
                      className="form-control form-control-lg"
                      placeholder="Digite a pergunta"
                      rows="3"
                      value={this.state.pergunta}
                      onChange={e => this.setState({pergunta: e.target.value})}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-bold">Alternativas</label>
                    {this.state.alternativas.map((alt, index) => (
                      <div key={index} className="input-group mb-2">
                        <span className="input-group-text fw-bold">Alt {index + 1}</span>
                        <input
                          type="text"
                          className="form-control"
                          placeholder={`Alternativa ${index + 1}`}
                          value={alt}
                          onChange={e => {
                            let arr = [...this.state.alternativas];
                            arr[index] = e.target.value;
                            this.setState({alternativas: arr});
                          }}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="form-group mb-4">
                    <label className="form-label fw-bold">Resposta Correta (0-3)</label>
                    <select
                      className="form-select form-select-lg"
                      value={this.state.correta}
                      onChange={e => this.setState({correta: e.target.value})}
                    >
                      {[0, 1, 2, 3].map(num => (
                        <option key={num} value={num}>Alternativa {num + 1}</option>
                      ))}
                    </select>
                  </div>

                  <button 
                    onClick={this.adicionarPerguntas}
                    className="btn btn-lg btn-success w-100 fw-bold"
                  >
                    💾 Salvar Pergunta
                  </button>
                </div>
              </div>
            </div>

            {/* Card de Perguntas */}
            <div className="col-lg-7">
              <div className="admin-card card shadow-lg border-0">
                <div className="card-header admin-card-header">
                  <h2 className="card-title mb-0">Perguntas Cadastradas ({this.state.perguntas.length})</h2>
                </div>
                <div className="card-body admin-questions-body">
                  {this.state.perguntas.length > 0 ? (
                    <div className="questions-list">
                      {this.state.perguntas.map(p => (
                        <div
                          key={p.id}
                          className="question-item card mb-3 border-start border-4 border-primary"
                        >
                          <div className="card-body d-flex justify-content-between align-items-start">
                            <div className="flex-grow-1">
                              <p className="card-text mb-0 fw-normal">
                                {p.pergunta}
                              </p>
                              <small className="text-muted d-block mt-2">
                                ✓ Resposta: Alternativa {p.correta + 1}
                              </small>
                            </div>
                            <button 
                              onClick={() => this.deletarPerguntas(p.id)}
                              className="btn btn-sm btn-danger ms-3 flex-shrink-0"
                            >
                              🗑️ Excluir
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="alert alert-info text-center" role="alert">
                      <p className="mb-0">📭 Nenhuma pergunta cadastrada ainda.</p>
                      <small>Comece adicionando uma nova pergunta!</small>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default Admin;
