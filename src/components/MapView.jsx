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

export default function MapView({features}) {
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
                style:(feature) => ({
                    fillColor: ZONE_COLORS[feature.properties.zone] || '#999',
                    weight: 1.5,
                    opacity: 1, 
                    color: '#fffffff',
                    fillOpacity: 0.65
                }),
            }
        ).addTo(map);

        geoLayerRef.current = layer;

        if (features.length > 0) {
            map.fitBounds(layer.getBounds(), {padding: [20, 20]});
        }
    }, [features]);

    return (
        <div 
            ref={mapContainerRef}
            style={{height: '500px', width: '100%', border: '1px solid #ccc'}}
        />
    );
}