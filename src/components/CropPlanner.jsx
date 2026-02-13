import { useState } from "react";
import "./CropPlanner.css";

function CropPlanner() {

  const cropData = {
    Wheat: {
      sowing: "Oct - Nov",
      season: "Rabi",
      seedRate: "40-50 kg / acre",
      yield: "18-22 quintal / acre",
      fertilizer: "DAP + Urea",
      tip: "Thandi climate me best growth hoti hai."
    },
    Rice: {
      sowing: "Jun - Jul",
      season: "Kharif",
      seedRate: "8-10 kg / acre",
      yield: "20-25 quintal / acre",
      fertilizer: "NPK + Urea",
      tip: "Standing water zaroori hai."
    },
    Maize: {
      sowing: "Feb - Mar",
      season: "Zaid",
      seedRate: "8 kg / acre",
      yield: "15-20 quintal / acre",
      fertilizer: "Nitrogen rich fertilizer",
      tip: "Well-drained soil best hai."
    },
    Mustard: {
      sowing: "Sep - Oct",
      season: "Rabi",
      seedRate: "2 kg / acre",
      yield: "7-10 quintal / acre",
      fertilizer: "DAP + Potash",
      tip: "Zyada pani se damage hota hai."
    }
  };

  const [crop, setCrop] = useState("Wheat");

  const data = cropData[crop];

  return (
    <div className="planner-card">

      <h2>🌱 Smart Crop Planner</h2>

      <select
        className="planner-select"
        value={crop}
        onChange={(e)=>setCrop(e.target.value)}
      >
        {Object.keys(cropData).map((c)=>(
          <option key={c}>{c}</option>
        ))}
      </select>

      {/* INFO GRID */}
      <div className="planner-grid">

        <div className="planner-box">
          <span>📅 Season</span>
          <h3>{data.season}</h3>
        </div>

        <div className="planner-box">
          <span>🌾 Sowing Time</span>
          <h3>{data.sowing}</h3>
        </div>

        <div className="planner-box">
          <span>🌱 Seed Rate</span>
          <h3>{data.seedRate}</h3>
        </div>

        <div className="planner-box">
          <span>📦 Expected Yield</span>
          <h3>{data.yield}</h3>
        </div>

        <div className="planner-box">
          <span>🧪 Fertilizer</span>
          <h3>{data.fertilizer}</h3>
        </div>

      </div>

      <div className="planner-tip">
        👉 {data.tip}
      </div>

    </div>
  );
}

export default CropPlanner;
