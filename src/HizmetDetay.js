import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { hizmetler } from './hizmetlerData';
import SEOMeta from './components/SEOMeta';
import './HizmetDetay.css';

const HizmetDetay = () => {
  const { slug } = useParams();
  const { t } = useTranslation(['translation', 'services']);
  const hizmetImage = hizmetler.find(h => h.id === slug);

  if (!hizmetImage) {
    return (
      <div className="hizmet-detay-container not-found">
        <h2>{t('serviceDetail.notFound')}</h2>
        <p>{t('serviceDetail.notFoundMsg')}</p>
        <Link to="/hizmetler" className="cta-button">{t('serviceDetail.allServices')}</Link>
      </div>
    );
  }

  const hizmet = {
    image: hizmetImage.image,
    title: t(`services:${slug}.title`),
    detay: t(`services:${slug}.detay`),
    benefits: t(`services:${slug}.benefits`, { returnObjects: true }),
    benefitsDescription: t(`services:${slug}.benefitsDescription`)
  };

  return (
    <motion.div
      className="hizmet-detay-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <SEOMeta title={hizmet.title} description={hizmet.detay ? hizmet.detay.substring(0, 150) + '...' : ''} />
      <div className="hizmet-detay-banner" style={{ backgroundImage: `url(${hizmet.image})` }}>
        <div className="hizmet-detay-banner-overlay"></div>
        <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
        >
            {hizmet.title}
        </motion.h1>
      </div>

      <div className="hizmet-detay-container">
        <div className="hizmet-detay-content">
            <motion.div 
                className="detay-kutu"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.4 }}
            >
                <h2>{t('serviceDetail.treatmentInfo')}</h2>
                <p>{hizmet.detay}</p>
            </motion.div>

            <motion.div 
                className="fayda-kutu"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.6 }}
            >
                <h3>{t('serviceDetail.benefits')}</h3>
                <ul>
                    {Array.isArray(hizmet.benefits) && hizmet.benefits.map((benefit, index) => (
                        <li key={index}>{benefit}</li>
                    ))}
                </ul>
            </motion.div>

            {hizmet.benefitsDescription && (
                <motion.div 
                    className="benefits-description-kutu"
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.7 }}
                >
                    <h2>{t('serviceDetail.benefitsDesc')}</h2>
                    <p>{hizmet.benefitsDescription}</p>
                </motion.div>
            )}
        </div>
        <motion.div 
            className="hizmet-detay-cta"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.8 }}
        >
            <div className="cta-buttons-container">
                <Link to="/hizmetler" className="cta-button secondary">{t('serviceDetail.back')}</Link>
            </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default HizmetDetay;