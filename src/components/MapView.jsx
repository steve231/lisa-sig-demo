import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import communesData from "../data/communes.json";
import { communeIndicators } from "../data/communeIndicators";


const getColorByIndicator = (value, indicator) => {
  if (indicator === "population") {
    return value > 500000 ? "#800026"
         : value > 200000 ? "#BD0026"
         : value > 100000 ? "#E31A1C"
         : "#FED976";
  }

  if (indicator === "temperature") {
    return value > 30 ? "#67000D"
         : value > 28 ? "#CB181D"
         : "#FC9272";
  }

  if (indicator === "vulnerabilite") {
    return value > 7 ? "#084081"
         : value > 5 ? "#0868AC"
         : "#7BCCC4";
  }

  return "#CCCCCC";
};

const styleFeature = (feature) => {
  const id = feature.properties.shapeID;
  const data = communeIndicators[id];
  const value = data ? data[indicator] : null;

  return {
    fillColor: value ? getColorByIndicator(value, indicator) : "#EEE",
    weight: 1,
    color: "#333",
    fillOpacity: 0.75,
  };
};


const onEachFeature = (feature, layer) => {
  layer.on({
    click: () => {
      onSelectCommune({
        id: feature.properties.shapeID,
        name: feature.properties.shapeName,
        geometry: feature.geometry,
      });

      layer._map.fitBounds(layer.getBounds());
    },
  });

  layer.bindTooltip(feature.properties.shapeName);
};


const getColor = (value) => {
  if (value > 80) return "#800026";
  if (value > 60) return "#BD0026";
  if (value > 40) return "#E31A1C";
  if (value > 20) return "#FD8D3C";
  return "#FED976";
};

export default function MapView({ indicator, onSelectCommune }) {

  const styleFeature = (feature) => {
    const mockValue = Math.random() * 100; // provisoire
    return {
      fillColor: getColor(mockValue),
      weight: 1,
      color: "#555",
      fillOpacity: 0.7,
    };
  };

  const onEachFeature = (feature, layer) => {
    layer.on({
      click: () => {
        onSelectCommune({
          id: feature.properties.shapeID,
          name: feature.properties.shapeName,
        });
      },
    });

    layer.bindTooltip(feature.properties.shapeName);
  };

  return (
    <MapContainer center={[9.5, 2.3]} zoom={7} style={{ height: "100vh" }}>
      <TileLayer
        attribution="© OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <GeoJSON
        data={communesData}
        style={styleFeature}
        onEachFeature={onEachFeature}
      />
    </MapContainer>
  );
}
