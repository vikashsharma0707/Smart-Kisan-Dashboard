import React, { useState, useEffect } from 'react';
import './SeedCalculator.css';
import { crops, units } from '../data/cropData';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';

const SeedCalculator = () => {
  const { t } = useTranslation();

  const [area, setArea] = useState('');
  const [unit, setUnit] = useState('decimal');
  const [cropName, setCropName] = useState('Wheat');
  const [result, setResult] = useState(null);

  const calculateSeed = () => {
    if (!area || isNaN(area) || Number(area) <= 0) {
      setResult(null);
      return;
    }

    const value = Number(area);
    const areaInAcre = value * (units[unit] || 1);

    const selectedCrop = crops.find(c => c.name === cropName);
    if (!selectedCrop) return;

    const seedKg = (selectedCrop.seedRate * areaInAcre).toFixed(2);
    setResult(seedKg);

    // animation
    gsap.fromTo(
      '.result-card',
      { opacity: 0, y: 20, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.2)' }
    );
  };

  // auto calculate on change (better UX)
  useEffect(() => {
    calculateSeed();
  }, [area, unit, cropName]);

  const selectedCrop = crops.find(c => c.name === cropName);

  return (
    <div className="seed-calculator-card">
      <h2 className="calculator-title">{t('Seed Requirement Calculator')}</h2>

      <div className="form-grid">
        <div className="input-group">
          <label htmlFor="area">{t('Land Area')}</label>
          <input
            id="area"
            type="number"
            min="0"
            step="0.01"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder="10"
            className="area-input"
          />
        </div>

        <div className="input-group">
          <label htmlFor="unit">{t('Unit')}</label>
          <select
            id="unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            className="unit-select"
          >
            {Object.keys(units).map((u) => (
              <option key={u} value={u}>
                {u.charAt(0).toUpperCase() + u.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="input-group full-width">
          <label htmlFor="crop">{t('Crop')}</label>
          <select
            id="crop"
            value={cropName}
            onChange={(e) => setCropName(e.target.value)}
            className="crop-select"
          >
            {crops.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="result-area">
        {result !== null && selectedCrop ? (
          <div className="result-card">
            <div className="result-main">
              <span className="result-value">{result}</span>
              <span className="result-unit">kg</span>
            </div>
            <div className="result-subtitle">
              {t('Seed required for')} {area} {unit} {t('of')} {cropName}
            </div>
            <div className="seed-rate-info">
              {t('Standard seed rate')}: {selectedCrop.seedRate} kg/acre
            </div>
          </div>
        ) : (
          <div className="empty-result">
            <p>{t('Enter land area to see seed requirement')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SeedCalculator;