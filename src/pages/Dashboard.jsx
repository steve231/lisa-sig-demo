import { useState } from "react";
import MapView from "../components/MapView";
import CommuneInfo from "../components/CommuneInfo";
import IndicatorSelector from "../components/IndicatorSelector";
import Legend from "../components/Legend";


export default function Dashboard() {
  const [selectedCommune, setSelectedCommune] = useState(null);
  const [indicator, setIndicator] = useState("population");

  return (
    <div style={{ display: "flex" }}>
      <div style={{ flex: 3 }}>
        <MapView
          indicator={indicator}
          onSelectCommune={setSelectedCommune}
        />
      </div>

      <div style={{ flex: 1, padding: "10px" }}>
        <IndicatorSelector
          indicator={indicator}
          setIndicator={setIndicator}
        />
        <CommuneInfo commune={selectedCommune} />
        <Legend indicator={indicator} />

      </div>
    </div>
  );
}
