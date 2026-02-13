import { useState } from "react";
import "./FertilizerGuide.css";

function FertilizerGuide() {

  const fertilizerData = [
    {
      crop: "Wheat",
      npk: "120:60:40",
      fertilizers: [
        { name: "Urea", dose: "110 kg / acre", stage: "After first irrigation" },
        { name: "DAP", dose: "50 kg / acre", stage: "At sowing time" },
        { name: "MOP", dose: "20 kg / acre", stage: "Before sowing" }
      ],
      tip: "Nitrogen ko 2-3 parts me daale — yield badhega."
    },
    {
      crop: "Rice",
      npk: "100:50:50",
      fertilizers: [
        { name: "Urea", dose: "90 kg / acre", stage: "Tillering stage" },
        { name: "DAP", dose: "45 kg / acre", stage: "Basal dose" },
        { name: "Potash", dose: "25 kg / acre", stage: "Panicle initiation" }
      ],
      tip: "Standing water me fertilizer directly na daale."
    },
    {
      crop: "Maize",
      npk: "120:60:60",
      fertilizers: [
        { name: "Urea", dose: "100 kg / acre", stage: "Knee-high stage" },
        { name: "DAP", dose: "50 kg / acre", stage: "At sowing" }
      ],
      tip: "Zinc deficiency avoid karne ke liye Zinc sulphate use kare."
    },
    {
      crop: "Mustard",
      npk: "80:40:40",
      fertilizers: [
        { name: "Urea", dose: "70 kg / acre", stage: "30 days after sowing" },
        { name: "DAP", dose: "40 kg / acre", stage: "Before sowing" }
      ],
      tip: "Sulphur dena na bhoole — oil content badhta hai."
    }
  ];

  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState(null);

  const filtered = fertilizerData.filter((item) =>
    item.crop.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="guide-container">

      <h2>🌿 Fertilizer Guide</h2>

      <input
        className="search-box"
        placeholder="Search crop (ex: Wheat)"
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.map((crop, index) => (
        <div key={index} className="crop-card">

          <div
            className="crop-header"
            onClick={() =>
              setOpenIndex(openIndex === index ? null : index)
            }
          >
            <h3>{crop.crop}</h3>
            <span>NPK: {crop.npk}</span>
          </div>

          {openIndex === index && (
            <div className="crop-details">

              {crop.fertilizers.map((f, i) => (
                <div key={i} className="fert-row">
                  <p><b>{f.name}</b></p>
                  <p>Dose: {f.dose}</p>
                  <p>Stage: {f.stage}</p>
                </div>
              ))}

              <div className="tip">
                👉 {crop.tip}
              </div>

            </div>
          )}

        </div>
      ))}

    </div>
  );
}

export default FertilizerGuide;
