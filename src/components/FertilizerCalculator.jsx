import React, { useState } from 'react';
import './FertilizerCalculator.css';
import { crops, units } from '../data/cropData';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';

const FertilizerCalculator = () => {
  const { t } = useTranslation();

  const [area, setArea] = useState('');
  const [unit, setUnit] = useState('decimal');
  const [cropName, setCropName] = useState('Wheat');

  const [result, setResult] = useState(null);

  const calculateFertilizer = () => {
    if (!area || area <= 0) {
      alert(t('Please enter valid area'));
      return;
    }

    const selectedCrop = crops.find(c => c.name === cropName);
    if (!selectedCrop) return;

    const areaInAcre = Number(area) * units[unit];

    const urea = (selectedCrop.fertilizers.urea * areaInAcre).toFixed(2);
    const dap = (selectedCrop.fertilizers.dap * areaInAcre).toFixed(2);
    const mop = (selectedCrop.fertilizers.mop * areaInAcre).toFixed(2);

    setResult({ urea, dap, mop });

    // Simple animation
    gsap.fromTo(
      '.result-box',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5 }
    );
  };

  return (
    <div className="fertilizer-calculator">
      <h2>{t('Fertilizer Calculator')}</h2>

      <div className="input-group">
        <label>{t('Land Area')}:</label>
        <input
          type="number"
          min="0"
          step="0.01"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          placeholder="e.g. 10"
        />
      </div>

      <div className="input-group">
        <label>{t('Unit')}:</label>
        <select value={unit} onChange={(e) => setUnit(e.target.value)}>
          {Object.keys(units).map((u) => (
            <option key={u} value={u}>
              {u.charAt(0).toUpperCase() + u.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="input-group">
        <label>{t('Crop')}:</label>
        <select value={cropName} onChange={(e) => setCropName(e.target.value)}>
          {crops.map((c) => (
            <option key={c.name} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <button onClick={calculateFertilizer} className="calculate-btn">
        {t('Calculate')}
      </button>

      {result && (
        <div className="result-box">
          <h3>
            {t('Fertilizer Requirement for')} {cropName} ({area} {unit})
          </h3>
          <p>
            <strong>Urea:</strong> {result.urea} kg
          </p>
          <p>
            <strong>DAP:</strong> {result.dap} kg
          </p>
          <p>
            <strong>MOP (Potash):</strong> {result.mop} kg
          </p>
          <small>{t('Quantities are approximate – consult local agriculture expert')}</small>
        </div>
      )}
    </div>
  );
};

export default FertilizerCalculator;