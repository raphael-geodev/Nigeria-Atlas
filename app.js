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
const stateZones = {
  "Abia": "South East",
  "Adamawa": "North East",
  "Akwa Ibom": "South South",
  "Anambra": "South East",
  "Bauchi": "North East",
  "Bayelsa": "South South",
  "Benue": "North Central",
  "Borno": "North East",
  "Cross River": "South South",
  "Delta": "South South",
  "Ebonyi": "South East",
  "Edo": "South South",
  "Ekiti": "South West",
  "Enugu": "South East",
  "Federal Capital Territory": "North Central",
  "Gombe": "North East",
  "Imo": "South East",
  "Jigawa": "North West",
  "Kaduna": "North West",
  "Kano": "North West",
  "Katsina": "North West",
  "Kebbi": "North West",
  "Kogi": "North Central",
  "Kwara": "North Central",
  "Lagos": "South West",
  "Nasarawa": "North Central",
  "Niger": "North Central",
  "Ogun": "South West",
  "Ondo": "South West",
  "Osun": "South West",
  "Oyo": "South West",
  "Plateau": "North Central",
  "Rivers": "South South",
  "Sokoto": "North West",
  "Taraba": "North East",
  "Yobe": "North East",
  "Zamfara": "North West"
};
const loadStates = async () => {
  try {
    const response = await fetch("nigeria-states.geojson");
    const data = await response.json();
    data.features.filter((feature) => {
    console.log(feature.properties.NAME_1);
});
const citiesLayer = L.geoJSON(data, {
  style: (feature) => {
   const name = feature.properties.NAME_1
   const zone = stateZones[name]
   const color = regionColors[zone]
   return {
    fillColor: color,
    color:  "#333333",
    weight: 1,
    fillOpacity:0.6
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
