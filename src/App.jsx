import { useState, useEffect } from 'react'


export default function  App() {
  const [geoData, setGeoData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,setError] = useState(null);
  const [query, setQuery] = useState('');
  const [selectedZone, setSelectedZone] = useState('All');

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
    <div>
      <input type="text" placeholder="Search states..." value={query} onChange={(e) => setQuery(e.target.value)} />
      <select value={selectedZone} onChange={(e) => setSelectedZone(e.target.value)}>
        {uniqueZones.map((zone) => (
          <option key={zone} value={zone}>
            {zone}
          </option>
        ))}
      </select>
      <p>Showing {filteredFeatures.length} of {geoData.features.length} features</p>
      <ul>
        {filteredFeatures.map((feature) => (
          <li key={feature.properties.id}><strong>{feature.properties.name}</strong> -{feature.properties.zone}</li>
        ))}
      </ul>
    </div>
  );
}
