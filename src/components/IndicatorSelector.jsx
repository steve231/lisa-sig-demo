export default function IndicatorSelector({ indicator, setIndicator }) {
  return (
    <select value={indicator} onChange={(e) => setIndicator(e.target.value)}>
      <option value="population">Population</option>
      <option value="densite">Densité</option>
      <option value="temperature">Température</option>
      <option value="precipitation">Précipitations</option>
      <option value="vulnerabilite">Vulnérabilité</option>
    </select>
  );
}
