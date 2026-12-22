import { useEffect, useRef } from 'react';
import L from'leaflet';
import 'leaflet/dist/leaflet.css';

export default function MapView() {
    const mapContainerRef = useRef(null);
    const mapInstanceRef = useRef(null);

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

    return (
        <div 
            ref={mapContainerRef}
            style={{height: '500px', width: '100%', border: '1px solid #ccc'}}
        />
    );
}