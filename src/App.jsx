import { useState, useEffect } from 'react'
import SidePanel from './components/SidePanel.jsx'
import MapView from './components/MapView.jsx'


export default function  App() {
  const [geoData, setGeoData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,setError] = useState(null);
  const [query, setQuery] = useState('');
  const [selectedZone, setSelectedZone] = useState('All');
  const [selectedUnit, setSelectedUnit] = useState('null');

  useEffect (() => {
    async function loadStates() {
      try {
        const response = await fetch("/data/nigeria-states.geojson");
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        setGeoData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadStates();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  const uniqueZones = ['All', ...new Set(geoData.features.map(feature => feature.properties.zone))].sort()
  const filteredFeatures = geoData.features.filter(feature => feature.properties.name.toLowerCase().includes(query.toLowerCase()) && (selectedZone === 'All' || feature.properties.zone === selectedZone))
  
  return (
    <div style={{ display: 'flex', gap: '24px', padding: '16px' }}>
      <div style={{ flex: 1 }}>
        <input
          type="text"
          placeholder="Search state..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          value={selectedZone}
          onChange={(e) => setSelectedZone(e.target.value)}
        >
          {uniqueZones.map((zone) => (
            <option key={zone} value={zone}>{zone}</option>
          ))}
        </select>
       
        <ul>
          {filteredFeatures.map((feature) => (
            <li
              key={feature.properties.name}
              onClick={() => setSelectedUnit(feature.properties)}
              style={
                selectedUnit?.name === feature.properties.name
                  ? { backgroundColor: 'yellow' }
                  : undefined
              }
            >
              {feature.properties.name} — {feature.properties.zone}
            </li>
          ))}
        </ul>
      </div>
      <MapView features={filteredFeatures} selectedUnit={selectedUnit} onSelectUnit={setSelectedUnit}/>
      <SidePanel unit={selectedUnit} onClose={() => setSelectedUnit(null)} />
    </div>
  );
}
