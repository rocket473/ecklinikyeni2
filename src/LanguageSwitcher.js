import React from 'react';
import { useTranslation } from 'react-i18next';
import turkFlag from './resimler/türkbayragı2.png';
import englishFlag from './resimler/ingiliz2.png';
import './LanguageSwitcher.css';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const handleLanguageChange = (langCode) => {
    i18n.changeLanguage(langCode);
    localStorage.setItem('language', langCode);
    document.documentElement.lang = langCode;
    document.documentElement.dir = 'ltr';
    window.scrollTo(0, 0);
  };

  return (
    <div className="lang-switcher-container">
      <div className="lang-switcher-premium">
        <button
          onClick={() => handleLanguageChange('tr')}
          className={`flag-btn tr ${i18n.language === 'tr' ? 'active' : ''}`}
          title="Türkçe"
          aria-label="Turkish"
        >
          <img src={turkFlag} alt="Türkçe" className="flag-image" />
        </button>
        <button
          onClick={() => handleLanguageChange('en')}
          className={`flag-btn en ${i18n.language === 'en' ? 'active' : ''}`}
          title="English"
          aria-label="English"
        >
          <img src={englishFlag} alt="English" className="flag-image" />
        </button>
      </div>
    </div>
  );
}
