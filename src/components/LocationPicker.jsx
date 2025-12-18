import { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';

// componente para capturar cliques no mapa
function MapClickHandler({ onLocationSelect }) {
    useMapEvents({
        click(e) {
            onLocationSelect(e.latlng); // retorna latitude e longitude do clique
        },
    });
    return null;
}

export default function LocationPicker() {
    const [selectedPos, setSelectedPos] = useState(null);

    return (
        <div>
            <h3>clique no mapa para definir uma localizacao:</h3>
            <div style={{ height: '300px', width: '100%', border: '2px dashed #00684A' }}>
                <MapContainer center={[-30.0346, -51.2177]} zoom={13} style={{ height: '100%', width: '100%' }}>
                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                    
                    {/* componente que detecta o clique */}
                    <MapClickHandler onLocationSelect={setSelectedPos} />

                    {/* mostrando onde o user clicou */}
                    {selectedPos && <Marker position={selectedPos} />}
                </MapContainer>
            </div>
            
            {/* Exibe as coordenadas capturadas */}
            {selectedPos ? (
                <p style={{ color: 'green', fontWeight: 'bold' }}>
                    Latitude: {selectedPos.lat.toFixed(4)} | Longitude: {selectedPos.lng.toFixed(4)}
                </p>
            ) : (
                <p style={{ color: 'gray' }}>Nenhum local selecionado.</p>
            )}
        </div>
    );
}