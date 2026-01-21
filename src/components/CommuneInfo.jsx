import { communeIndicators } from "../data/communeIndicators";

export default function CommuneInfo({ commune }) {
  if (!commune) {
    return <p>Sélectionnez une commune</p>;
  }

  const data = communeIndicators[commune.id];

  return (
    <div>
      <h3>{commune.name}</h3>

      {data ? (
        <ul>
          <li>Population : {data.population.toLocaleString()}</li>
          <li>Densité : {data.densite} hab/km²</li>
          <li>Température moy. : {data.temperature} °C</li>
          <li>Précipitations : {data.precipitation} mm</li>
          <li>Vulnérabilité : {data.vulnerabilite}/10</li>
        </ul>
      ) : (
        <p>Données indisponibles</p>
      )}
    </div>
  );
}
