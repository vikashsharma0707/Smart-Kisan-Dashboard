// src/components/FertilizerInfo.jsx
import React, { useState, useEffect, useRef } from 'react';
import './FertilizerInfo.css';
import { fertilizerTypes } from '../data/cropData';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';

const FertilizerInfo = () => {
  const { t } = useTranslation();
  const [selectedType, setSelectedType] = useState(null);
  const detailsRef = useRef(null);

  // Animate only when the details card appears
  useEffect(() => {
    if (selectedType && detailsRef.current) {
      gsap.fromTo(
        detailsRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
      );
    }
  }, [selectedType]);

  const handleSelect = (fert) => {
    // Toggle: if already selected, close it
    if (selectedType?.name === fert.name) {
      setSelectedType(null);
    } else {
      setSelectedType(fert);
    }
  };

  return (
    <div className="fertilizer-info-card">
      <h2 className="info-title">{t('Fertilizer Types & Uses')}</h2>
      
      <p className="intro-text">
        {t('Different types of fertilizers, their nutrients, and where to use them')}
      </p>

      <div className="types-grid">
        {fertilizerTypes.map((fert) => (
          <div
            key={fert.name}
            className={`type-card ${selectedType?.name === fert.name ? 'active' : ''}`}
            onClick={() => handleSelect(fert)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') handleSelect(fert);
            }}
          >
            <h3 className="fert-name">{fert.name}</h3>
            <p className="fert-nutrient">{fert.nutrient}</p>
            
            <span
              className={`soluble-tag ${
                fert.waterSoluble.includes('100%') ? 'full' :
                fert.waterSoluble.includes('Yes') ? 'yes' :
                'partial'
              }`}
            >
              {fert.waterSoluble}
            </span>
          </div>
        ))}
      </div>

      {selectedType && (
        <div className="details-card" ref={detailsRef}>
          <h3>
            {selectedType.name} <small>({selectedType.nutrient})</small>
          </h3>
          
          <div className="detail-row">
            <strong>{t('Uses')}:</strong>
            <span>{selectedType.uses}</span>
          </div>
          
          <div className="detail-row">
            <strong>{t('Best For Crops')}:</strong>
            <span>{selectedType.bestForCrops.join(', ')}</span>
          </div>
          
          <div className="detail-row">
            <strong>{t('How to Apply')}:</strong>
            <span>{selectedType.application}</span>
          </div>
          
          <div className="detail-row">
            <strong>{t('Important Notes')}:</strong>
            <span>{selectedType.notes}</span>
          </div>
        </div>
      )}

      {!selectedType && (
        <div className="no-selection">
          <p>{t('Click on any fertilizer to see detailed information')}</p>
        </div>
      )}
    </div>
  );
};

export default FertilizerInfo;