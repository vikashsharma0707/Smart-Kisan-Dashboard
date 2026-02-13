import React, { useState, useEffect } from 'react';
import './CostCalculator.css';
import { crops, units } from '../data/cropData';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';

const CostCalculator = () => {
  const { t } = useTranslation();

  // Input states
  const [area, setArea] = useState('');
  const [unit, setUnit] = useState('decimal');
  const [cropName, setCropName] = useState('Wheat');

  // Price inputs (user can change)
  const [seedPrice, setSeedPrice] = useState(50);      // ₹ per kg
  const [ureaPrice, setUreaPrice] = useState(6.5);     // ₹ per kg
  const [dapPrice, setDapPrice] = useState(28);        // ₹ per kg
  const [mopPrice, setMopPrice] = useState(25);        // ₹ per kg

  // Results
  const [result, setResult] = useState(null);

  const calculateCost = () => {
    if (!area || Number(area) <= 0) {
      setResult(null);
      return;
    }

    const areaValue = Number(area);
    const areaInAcre = areaValue * (units[unit] || 1);

    const selectedCrop = crops.find(c => c.name === cropName);
    if (!selectedCrop) return;

    // Seed cost
    const seedKg = selectedCrop.seedRate * areaInAcre;
    const seedCost = seedKg * seedPrice;

    // Fertilizer quantities & cost
    const ureaKg = selectedCrop.fertilizers.urea * areaInAcre;
    const dapKg = selectedCrop.fertilizers.dap * areaInAcre;
    const mopKg = selectedCrop.fertilizers.mop * areaInAcre;

    const ureaCost = ureaKg * ureaPrice;
    const dapCost = dapKg * dapPrice;
    const mopCost = mopKg * mopPrice;

    const totalFertCost = ureaCost + dapCost + mopCost;
    const grandTotal = seedCost + totalFertCost;

    // Per decimal cost (assuming 1 decimal = 0.01 acre)
    const perDecimal = grandTotal / (areaInAcre / 0.01);

    setResult({
      seedKg: seedKg.toFixed(2),
      seedCost: seedCost.toFixed(0),
      ureaKg: ureaKg.toFixed(2),
      ureaCost: ureaCost.toFixed(0),
      dapKg: dapKg.toFixed(2),
      dapCost: dapCost.toFixed(0),
      mopKg: mopKg.toFixed(2),
      mopCost: mopCost.toFixed(0),
      totalFert: totalFertCost.toFixed(0),
      grandTotal: grandTotal.toFixed(0),
      perDecimal: perDecimal.toFixed(2),
    });

    // Animation
    gsap.fromTo('.result-box', { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 0.6 });
  };

  // Auto calculate when inputs change
  useEffect(() => {
    calculateCost();
  }, [area, unit, cropName, seedPrice, ureaPrice, dapPrice, mopPrice]);

  return (
    <div className="cost-calculator">
      <h2>{t('Cost Estimator')}</h2>

      <div className="input-section">
        <div className="input-row">
          <div className="input-group">
            <label>{t('Land Area')}</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={area}
              onChange={e => setArea(e.target.value)}
              placeholder="10"
            />
          </div>

          <div className="input-group">
            <label>{t('Unit')}</label>
            <select value={unit} onChange={e => setUnit(e.target.value)}>
              {Object.keys(units).map(u => (
                <option key={u} value={u}>{u.charAt(0).toUpperCase() + u.slice(1)}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="input-group full">
          <label>{t('Crop')}</label>
          <select value={cropName} onChange={e => setCropName(e.target.value)}>
            {crops.map(c => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Prices Section */}
      <div className="prices-section">
        <h3>{t('Current Prices (₹/kg)')}</h3>
        <div className="price-grid">
          <div className="price-item">
            <label>Seed</label>
            <input type="number" step="0.1" value={seedPrice} onChange={e => setSeedPrice(Number(e.target.value))} />
          </div>
          <div className="price-item">
            <label>Urea</label>
            <input type="number" step="0.1" value={ureaPrice} onChange={e => setUreaPrice(Number(e.target.value))} />
          </div>
          <div className="price-item">
            <label>DAP</label>
            <input type="number" step="0.1" value={dapPrice} onChange={e => setDapPrice(Number(e.target.value))} />
          </div>
          <div className="price-item">
            <label>MOP</label>
            <input type="number" step="0.1" value={mopPrice} onChange={e => setMopPrice(Number(e.target.value))} />
          </div>
        </div>
      </div>

      {/* Result */}
      {result && (
        <div className="result-box">
          <h3>{cropName} के लिए कुल लागत ({area} {unit})</h3>

          <div className="cost-summary">
            <div className="cost-row">
              <span>बीज लागत:</span>
              <strong>₹ {result.seedCost}</strong>
              <small>({result.seedKg} kg)</small>
            </div>

            <div className="cost-row">
              <span>Urea:</span>
              <strong>₹ {result.ureaCost}</strong>
              <small>({result.ureaKg} kg)</small>
            </div>

            <div className="cost-row">
              <span>DAP:</span>
              <strong>₹ {result.dapCost}</strong>
              <small>({result.dapKg} kg)</small>
            </div>

            <div className="cost-row">
              <span>MOP:</span>
              <strong>₹ {result.mopCost}</strong>
              <small>({result.mopKg} kg)</small>
            </div>

            <div className="cost-row total-fertilizer">
              <span>खाद कुल:</span>
              <strong>₹ {result.totalFert}</strong>
            </div>

            <div className="cost-row grand-total">
              <span>कुल लागत:</span>
              <strong>₹ {result.grandTotal}</strong>
            </div>

            <div className="cost-row per-unit">
              <span>प्रति डेसिमल लागत:</span>
              <strong>₹ {result.perDecimal}</strong>
            </div>
          </div>

          <p className="note">
            {t('Note: Prices are approximate – actual may vary by market')}
          </p>
        </div>
      )}

      {!result && (
        <div className="empty-state">
          <p>{t('Enter area to calculate cost')}</p>
        </div>
      )}
    </div>
  );
};

export default CostCalculator;