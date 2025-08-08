import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  
  const sendform = (event) => {
    event.preventDefault(); // Prevent the default form submission behavior

    const especialidade = document.getElementById('especialidade').value;
    if (especialidade) {
      alert(`Exame marcado com sucesso : ${especialidade}`);
    } else {
      alert('Por favor, selecione uma especialidade.');
    }
  }

  // Render the main application component

  return (
    <>

    
      <div className="container mt-5">
        <div className="text-center mb-4">
          <h1 className="text-primary">Bem-vindo à DHF</h1>
          <h2 className="text-secondary">Marque sua consulta de forma rápida e descomplicada</h2>
        </div>

        <div className="card p-4 shadow-lg mx-auto" style={{ maxWidth: '500px' }}>
          <form onSubmit={sendform}>
            <div className="mb-3">
              <label htmlFor="nome" id='nome'>Digite seu nome </label>
              <input type="text" className="form-control" id="nome" placeholder="Digite seu nome" required />
           <label htmlFor="cpf">Digite seu CPF</label>
              <input type="text" className="form-control" id="cpf" placeholder="Digite seu CPF" required />
            
              <label htmlFor="especialidade" className="form-label fw-semibold">Especialidade</label>
              <select className="form-select" id="especialidade" required>
                <option value="">Selecione uma especialidade</option>
                <option value="Cardiologista">Cardiologista</option>
                <option value="Pediatra">Pediatra</option>
                <option value="Oncologista">Oncologista</option>
                <option value="Ortopedista">Ortopedista</option>
                <option value="Pneumologista">Pneumologista</option>
              </select>
            </div>

            <div className="text-center">
              <button type="submit" className="btn btn-success px-4">
                Enviar
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default App;
