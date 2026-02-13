// src/components/Footer.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import './Footer.css';

// We use <a> instead of <Link> to avoid crash if no Router is set up yet
// Once routing is ready, you can change back to <Link>

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="app-footer">
      <div className="footer-container">
        {/* Left - App Info */}
        <div className="footer-section about">
          <h3 className="footer-logo">Smart Kisan</h3>
          <p className="tagline">
            {t('आसान गणना, बेहतर खेती – आपके लिए डिज़ाइन किया गया')}
          </p>
        </div>

        {/* Middle - Quick Links */}
        <div className="footer-section links">
          <h4>{t('Quick Links')}</h4>
          <ul>
            <li><a href="/" target="_self">{t('Home')}</a></li>
            <li><a href="/about" target="_self">{t('About Us')}</a></li>
            <li><a href="/contact" target="_self">{t('Contact')}</a></li>
            <li><a href="/privacy" target="_self">{t('Privacy Policy')}</a></li>
          </ul>
        </div>

        {/* Right - Social + Contact */}
        <div className="footer-section social">
          <h4>{t('Follow Us')}</h4>
          <div className="social-icons">
            <a href="https://facebook.com/smartkisanapp" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://twitter.com/smartkisan" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://instagram.com/smartkisan" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://youtube.com/@smartkisan" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <i className="fab fa-youtube"></i>
            </a>
          </div>

          <div className="contact-info">
            <p>{t('Satna, Madhya Pradesh')}</p>
            <p>Email: smartkisan@example.com</p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Smart Kisan. {t('All rights reserved.')}
        </p>
        <p className="made-with">
          {t('Made with ❤️ for Indian Farmers')}
        </p>
      </div>
    </footer>
  );
};

export default Footer;