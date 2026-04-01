import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './ScrollToTopButton.css';

const ScrollToTopButton = () => {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);

  // Sayfa kaydırıldığında düğmenin görünürlüğünü kontrol et
  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Sayfanın en üstüne yumuşak bir şekilde kaydır
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  return (
    <button 
      onClick={scrollToTop} 
      className={`scroll-top-btn ${isVisible ? 'visible' : ''}`} 
      title={t('scroll.title')}
      aria-label={t('scroll.alt')}
    >
      <i className="fas fa-arrow-up"></i>
    </button>
  );
};

export default ScrollToTopButton;