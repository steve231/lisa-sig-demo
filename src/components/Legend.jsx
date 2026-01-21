export default function Legend({ indicator }) {
  const legends = {
    population: [
      { color: "#800026", label: "> 500 000 hab" },
      { color: "#BD0026", label: "200k – 500k" },
      { color: "#E31A1C", label: "100k – 200k" },
      { color: "#FED976", label: "< 100k" },
    ],
    vulnerabilite: [
      { color: "#084081", label: "Élevée" },
      { color: "#0868AC", label: "Moyenne" },
      { color: "#7BCCC4", label: "Faible" },
    ],
  };

  return (
    <div style={{ background: "#fff", padding: "10px" }}>
      <strong>Légende</strong>
      {legends[indicator]?.map((l, i) => (
        <div key={i}>
          <span
            style={{
              background: l.color,
              display: "inline-block",
              width: 20,
              height: 10,
              marginRight: 8,
            }}
          />
          {l.label}
        </div>
      ))}
    </div>
  );
}
