import React, { useState } from 'react';
import './CropCalendar.css';
import { crops } from '../data/cropData';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';

const CropCalendar = () => {
  const { t } = useTranslation();
  const [selectedCrop, setSelectedCrop] = useState(crops[0]?.name || 'Wheat');

  const crop = crops.find(c => c.name === selectedCrop);

  // Simple animation on crop change
  React.useEffect(() => {
    gsap.fromTo(
      '.calendar-card',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    );
  }, [selectedCrop]);

  if (!crop) {
    return <div className="text-center p-4">No crop data available</div>;
  }

  return (
    <div className="crop-calendar">
      <h2 className="calendar-title">{t('Crop Calendar')}</h2>

      <div className="crop-selector">
        <label>{t('Select Crop')}: </label>
        <select
          value={selectedCrop}
          onChange={(e) => setSelectedCrop(e.target.value)}
        >
          {crops.map((c) => (
            <option key={c.name} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="calendar-card">
        <div className="calendar-item">
          <span className="label">{t('Sowing Time')}:</span>
          <span className="value">{crop.calendar.sowing}</span>
        </div>

        <div className="calendar-item">
          <span className="label">{t('First Irrigation')}:</span>
          <span className="value">{crop.calendar.firstIrrigation}</span>
        </div>

        <div className="calendar-item">
          <span className="label">{t('Fertilizer Schedule')}:</span>
          <span className="value">{crop.calendar.fertilizerSchedule}</span>
        </div>

        <div className="calendar-item">
          <span className="label">{t('Harvest Time')}:</span>
          <span className="value">{crop.calendar.harvest}</span>
        </div>
      </div>

      <p className="note">
        {t('Note')}: {t('Timings are approximate and may vary by region and weather.')}
      </p>
    </div>
  );
};

export default CropCalendar;