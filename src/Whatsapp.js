import React from 'react';
import { useTranslation } from 'react-i18next';
import './Whatsapp.css';

function Whatsapp() {
  const { t } = useTranslation();
  const phoneNumber = "905013455511"; // Uluslararası formatta, + olmadan
  const message = t('whatsapp.message');

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('whatsapp.aria')}
    >
      <i className="fab fa-whatsapp"></i>
    </a>
  );
}

export default Whatsapp;