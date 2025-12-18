import MapDisplay from './components/MapaDisplay';
import LocationPicker from './components/LocationPicker';

function App() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial' }}>
      <h1 style={{ color: '#00684A' }}>Integração React + OpenStreetMap</h1>
      
      <section>
        <h2>1. Visualizacao (Lista de Pontos)</h2>
        <p>Este mapa renderiza um array de dados fixo (simulando o GET da API).</p>
        <MapDisplay />
      </section>

      <hr style={{ margin: '40px 0' }} />

      <section>
        <h2>2. Cadastro (Picker de localizacao)</h2>
        <p>Este mapa captura o evento de clique e retorna a latitude/longitude.</p>
        <LocationPicker />
      </section>
    </div>
  );
}

export default App;