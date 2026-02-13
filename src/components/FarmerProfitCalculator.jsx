import { useState } from "react";
import "./FarmerProfitCalculator.css";

function FarmerProfitCalculator() {

  const [form, setForm] = useState({
    crop: "Wheat",
    land: "",
    landUnit: "Acre",
    seedQty: "",
    seedCostPerUnit: "",
    fertilizer: "",
    tractor: "",
    diesel: "",
    labour: "",
    irrigation: "",
    other: "",
    yield: "",
    price: ""
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const calculateProfit = () => {

    const seedTotal =
      (Number(form.seedQty) || 0) *
      (Number(form.seedCostPerUnit) || 0);

    const totalCost =
      seedTotal +
      (Number(form.fertilizer) || 0) +
      (Number(form.tractor) || 0) +
      (Number(form.diesel) || 0) +
      (Number(form.labour) || 0) +
      (Number(form.irrigation) || 0) +
      (Number(form.other) || 0);

    const income =
      (Number(form.yield) || 0) *
      (Number(form.price) || 0);

    const profit = income - totalCost;

    const profitPercent =
      totalCost > 0
        ? ((profit / totalCost) * 100).toFixed(1)
        : 0;

    setResult({
      seedTotal,
      totalCost,
      income,
      profit,
      profitPercent
    });
  };

  return (
    <div className="calculator-card">

      <h2>🌾 Smart Farmer Profit Calculator</h2>

      <div className="form-grid">

        <input
          name="crop"
          value={form.crop}
          onChange={handleChange}
          placeholder="Crop (Wheat, Rice)"
        />

        {/* Land */}
        <input
          name="land"
          onChange={handleChange}
          placeholder="Land Size"
        />

        <select name="landUnit" onChange={handleChange}>
          <option>Acre</option>
          <option>Decimal</option>
          <option>Hectare</option>
        </select>

        {/* Seed */}
        <input
          name="seedQty"
          onChange={handleChange}
          placeholder="Seed Quantity (kg)"
        />

        <input
          name="seedCostPerUnit"
          onChange={handleChange}
          placeholder="Seed Price ₹ / kg"
        />

        {/* Expenses */}
        <input name="fertilizer" onChange={handleChange} placeholder="Fertilizer Cost ₹" />

        <input name="tractor" onChange={handleChange} placeholder="Tractor Cost ₹" />

        <input name="diesel" onChange={handleChange} placeholder="Diesel Cost ₹" />

        <input name="labour" onChange={handleChange} placeholder="Labour Cost ₹" />

        <input name="irrigation" onChange={handleChange} placeholder="Irrigation ₹" />

        <input name="other" onChange={handleChange} placeholder="Other Expenses ₹" />

        {/* Income */}
        <input name="yield" onChange={handleChange} placeholder="Expected Yield (Quintal)" />

        <input name="price" onChange={handleChange} placeholder="Market Price ₹ / Quintal" />

      </div>

      <button className="calculate-btn" onClick={calculateProfit}>
        Calculate Profit
      </button>

      {result && (
        <div className="result-box">

          <h3>📊 Farming Report</h3>

          <p>🌱 Seed Cost: <b>₹{result.seedTotal}</b></p>

          <p>💸 Total Cost: <b>₹{result.totalCost}</b></p>

          <p>💰 Income: <b>₹{result.income}</b></p>

          <h2 className={result.profit >= 0 ? "profit" : "loss"}>
            {result.profit >= 0
              ? `✅ Net Profit: ₹${result.profit}`
              : `❌ Loss: ₹${Math.abs(result.profit)}`}
          </h2>

          <p>📈 Profit %: {result.profitPercent}%</p>

          <div className="farmer-tip">
            {result.profit > 0
              ? "👍 Is crop se accha profit ho sakta hai!"
              : "⚠ Cost kam kare ya better market dhunde."}
          </div>

        </div>
      )}

    </div>
  );
}

export default FarmerProfitCalculator;
