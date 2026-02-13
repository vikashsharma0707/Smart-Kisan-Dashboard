import React, { useState, useEffect } from 'react';
import './AreaConverter.css';
import { units } from '../data/cropData';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';

const AreaConverter = () => {
  const { t } = useTranslation();

  const [inputValue, setInputValue] = useState('');
  const [inputUnit, setInputUnit] = useState('decimal');
  const [outputs, setOutputs] = useState({});

  const convert = () => {
    if (!inputValue || isNaN(inputValue) || inputValue <= 0) {
      setOutputs({});
      return;
    }

    const value = Number(inputValue);
    const inAcre = value * (units[inputUnit] || 1);

    const newOutputs = {};
    Object.keys(units).forEach(unit => {
      newOutputs[unit] = (inAcre / units[unit]).toFixed(2);
    });

    setOutputs(newOutputs);

    // Animation on result
    gsap.fromTo(
      '.output-item',
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }
    );
  };

  // Auto convert on change (better UX)
  useEffect(() => {
    convert();
  }, [inputValue, inputUnit]);

  return (
    <div className="area-converter-card">
      <h2 className="converter-title">{t('Land Area Converter')}</h2>

      <div className="input-row">
        <div className="input-group">
          <label htmlFor="area-input">{t('Enter Area')}</label>
          <input
            id="area-input"
            type="number"
            min="0"
            step="0.01"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="10"
            className="area-input"
          />
        </div>

        <div className="input-group">
          <label htmlFor="unit-select">{t('Unit')}</label>
          <select
            id="unit-select"
            value={inputUnit}
            onChange={(e) => setInputUnit(e.target.value)}
            className="unit-select"
          >
            {Object.keys(units).map((unit) => (
              <option key={unit} value={unit}>
                {unit.charAt(0).toUpperCase() + unit.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="output-container">
        {Object.keys(outputs).length > 0 ? (
          <div className="output-grid">
            {Object.entries(outputs).map(([unit, value]) => (
              <div key={unit} className="output-item">
                <span className="output-unit">
                  {unit.charAt(0).toUpperCase() + unit.slice(1)}
                </span>
                <span className="output-value">{value}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>{t('Enter area to see conversions')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AreaConverter;