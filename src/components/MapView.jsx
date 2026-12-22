import { useEffect, useRef } from 'react';
import L from'leaflet';
import 'leaflet/dist/leaflet.css';

const ZONE_COLORS = {
  'North Central': '#1f77b4',
  'North East': '#ff7f0e',
  'North West': '#2ca02c',
  'South East': '#d62728',
  'South South': '#9467bd',
  'South West': '#8c564b',
};

export default function MapView({features, selectedUnit, onSelectUnit}) {
    const mapContainerRef = useRef(null);
    const mapInstanceRef = useRef(null);
    const geoLayerRef = useRef(null);

    // Create the map instance once when the component mounts 
    useEffect(() => {
       const map = L.map(mapContainerRef.current).setView([9.082, 8.6753], 6);

       L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
       }).addTo(map);

       mapInstanceRef.current = map;

       return () => {
        map.remove();
        mapInstanceRef.current = null;
       };
    }, []);

    useEffect(() => {
        const map = mapInstanceRef.current;
        if (!map) return;

        if (geoLayerRef.current) {
            geoLayerRef.current.remove();
        }

        const layer = L.geoJSON(
            {type: 'FeatureCollection', features },
            {
                style:(feature) => {
                    const isSelected = selectedUnit?.name === feature.properties.name;
                    return {
                    fillColor: ZONE_COLORS[feature.properties.zone] || '#999',
                    weight: isSelected ? 3 : 1.5,
                    opacity: 1, 
                    color: isSelected ? '#000000' : '#ffffff',
                    fillOpacity: isSelected ? 0.9 : 0.65
                    };
                },
                onEachFeature: (feature, polygonLayer) => {
                    polygonLayer.bindTooltip(feature.properties.name, {sticky: true});
                    polygonLayer.on('click', () => {
                        onSelectUnit(features.properties);
                    });
                }
            }
        ).addTo(map);

        geoLayerRef.current = layer;

        if (features.length > 0) {
            map.fitBounds(layer.getBounds(), {padding: [20, 20]});
        }
    }, [features, selectedUnit, onSelectUnit]);

    return (
        <div 
            ref={mapContainerRef}
            style={{height: '100vh', width: '100%', border: '1px solid #ccc'}}
        />
    );
}