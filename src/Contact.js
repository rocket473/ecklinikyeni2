import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import SEOMeta from './components/SEOMeta';
import './Contact.css';

function Contact() {
  const { t } = useTranslation();

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="contact-page-wrapper">
      <SEOMeta title={t('nav.contact') === 'Contact' ? 'Contact' : 'İletişim'} description={t('contact.subtitle')} />
      <div className="contact-hero">
        <motion.div
          className="contact-hero-bg"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
        />
        <div className="contact-hero-overlay" />
        <div className="contact-hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {t('contact.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {t('contact.subtitle')}
          </motion.p>
        </div>
      </div>

      <div className="contact-container">
        <div className="contact-grid">
          <motion.div className="contact-info-cards" {...fadeInUp}>
            <div className="info-card-modern">
              <div className="icon-wrapper">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <div className="info-details">
                <h3>{t('contact.addressTitle')}</h3>
                <address>{t('footer.address')} <br /> {t('footer.city')}</address>
              </div>
            </div>

            <div className="info-card-modern">
              <div className="icon-wrapper">
                <i className="fas fa-phone-alt"></i>
              </div>
              <div className="info-details">
                <h3>{t('contact.phone')}</h3>
                <a href="tel:+905013455511" className="contact-link">0501 345 55 11</a>
              </div>
            </div>

            <div className="info-card-modern">
              <div className="icon-wrapper">
                <i className="fas fa-envelope"></i>
              </div>
              <div className="info-details">
                <h3>{t('contact.email')}</h3>
                <a href="mailto:info@ecklinik.com" className="contact-link">info@ecklinik.com</a>
              </div>
            </div>

            <div className="info-card-modern">
              <div className="icon-wrapper">
                <i className="fas fa-clock"></i>
              </div>
              <div className="info-details">
                <h3>{t('footer.workingHours')}</h3>
                <div className="working-hours-mini">
                  <p><span>{t('contact.monSat')}:</span> {t('contact.hoursMonSat')}</p>
                  <p><span>{t('contact.sunday')}:</span> {t('contact.closed')}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="contact-map-wrapper"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <iframe
              className="google-map"
              src="https://maps.google.com/maps?q=Di%C5%9F+Hekimi+Engin+%C3%87etin,+Antalya&t=&z=17&ie=UTF8&iwloc=&output=embed"
              allowFullScreen=""
              loading="lazy"
              title={t('contact.mapTitle')}
            ></iframe>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
