const map = L.map('map').setView([9.0765, 7.3986], 6);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
	maxZoom: 19,
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
const loadStates = async () => {
  try {
    const response = await fetch("nigeria-states.geojson");
    const data = await response.json();
const citiesLayer = L.geoJSON(data, {
  style: (feature) => {
    return{
      fillColor: "grey",
      color: "#333333",
      weight: 1,
      fillOpacity: 0.6
    };
  },
 onEachFeature: (feature, layer) => {
    layer.on("mouseover", () => {
      layer.setStyle({weight: 1.5, fillColor: "black", fillOpacity: 0.4})
  });
    layer.on("mouseout", () => {
      citiesLayer.resetStyle(layer)
  })
    layer.bindTooltip(feature.properties.NAME_1)
  }
 
 
 

}).addTo(map);
  } catch (error) {
    console.log("Could not load states:", error);
  }
};

loadStates();