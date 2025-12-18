import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';

// mock para testar o mapa
const PONTOS_MOCK = [
  { id: 1, nome: "Ponto DB", endereco: "Av. Ipiranga, 100", lat: -30.0346, lng: -51.2177 },
  { id: 2, nome: "Ponto coleta aleatorio", endereco: "Rua, 50", lat: -30.0200, lng: -51.2100 },
];

export default function MapDisplay() {
  return (
    <div style={{ height: '400px', width: '100%', marginBottom: '20px', border: '1px solid #ccc' }}>
      <MapContainer center={[-30.0346, -51.2177]} zoom={13} style={{ height: '100%', width: '100%' }}>
        
        {/* visualizacao do OpenStreetMap */}
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* renderiza os marcadores da lista */}
        {PONTOS_MOCK.map((ponto) => (
          <Marker key={ponto.id} position={[ponto.lat, ponto.lng]}>
            <Popup>
              <strong>{ponto.nome}</strong><br />
              {ponto.endereco}
            </Popup>
          </Marker>
        ))}

      </MapContainer>
    </div>
  );
}