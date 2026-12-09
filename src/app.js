import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './styles.css';


const map = L.map('map').setView([9.0765, 7.3986], 6);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
	maxZoom: 19,
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

const regionColors = {
  "South West": "#008000",
  "South South": "#05bffd",
  "South East": "#FFFF00",
  "North East": "#FF0000",
  "North Central": "#FFA500",
  "North West": "#DB7093"
};

const loadStates = async () => {
  try {
    const response = await fetch("/data/nigeria-states.geojson");
    const data = await response.json();

    const adminUnitsLayer = L.geoJSON(data, {
      style: (feature) => {
        const zone = feature.properties.zone;
        const color = regionColors[zone];
        const isFct = feature.properties.admin_type === "fct";

        if (isFct) {
          return {
            weight: 3.0,
            color: "#333333",
            fillColor: color,
            fillOpacity: 0.6
          };
        } else {
          return {
            fillColor: color,
            color: "#333333",
            weight: 1,
            fillOpacity: 0.6
          };
        }
      },

      onEachFeature: (feature, layer) => {
        const { name, admin_type, zone, capital } = feature.properties;
        const isFct = admin_type === "fct";

        const unitLabel = isFct ? "Federal Capital Territory" : "State";
        const badge = isFct ? `<span class="badge-fct">FCT</span>` : "";

        layer.bindPopup(`
          <div>
            <strong>${name}</strong> ${badge}
            <br><strong>Unit Type:</strong> ${unitLabel}
            <br><strong>Zone:</strong> ${zone}
            <br><strong>Capital:</strong> ${capital}
          </div>
        `);

        layer.on("mouseover", () => {
          layer.setStyle({ weight: 1.5, fillColor: "black", fillOpacity: 0.4 });
        });
        layer.on("mouseout", () => {
          adminUnitsLayer.resetStyle(layer);
        });
      }
    }).addTo(map);
  } catch (error) {
    console.log("Could not load states:", error);
  }
};

loadStates();
