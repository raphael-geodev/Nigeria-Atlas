const map = L.map('map').setView([9.0765, 7.3986], 6);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
	maxZoom: 19,
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
const loadStates = async () => {
  try {
    const response = await fetch("nigeria-states.geojson");
    const data = await response.json();

    L.geoJSON(data, {
      onEachFeature: (feature, layer) => {
        layer.bindPopup(feature.properties.NAME_1);
      }
    }).addTo(map);
  } catch (error) {
    console.log("Could not load states:", error);
  }
};

loadStates();