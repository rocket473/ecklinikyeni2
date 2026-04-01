import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import './Hakkimizda.css';
import hizmetlerbanner from './resimler/hizmetlerimiz.png';
import founderPhotoDark from './resimler/vpkspkj.png';
import founderPhotoLight from './resimler/tt3nwqk.png'; // Assuming this is the light mode image since vpkspkj was specified twice
import SEOMeta from './components/SEOMeta';


import klinik2 from './resimler/klinik_2.jpg';

import klinik4 from './resimler/klinik_4.jpg';
import klinik5 from './resimler/klinik_5.jpg';
import giris from './resimler/giriş.jpg';
import giris2 from './resimler/giriş2.jpg';
import islemOdasi2 from './resimler/işlemodası2.jpg';
import islemOdasi4 from './resimler/işlemodası4.jpg';


const Hakkimizda = () => {
  const { t } = useTranslation();
  const [activeValueIndex, setActiveValueIndex] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const coreValues = [
    {
      icon: 'fas fa-users',
      title: t('about.value1Title'),
      description: t('about.value1Desc'),
    },
    {
      icon: 'fas fa-microchip',
      title: t('about.value2Title'),
      description: t('about.value2Desc'),
    },
    {
      icon: 'fas fa-shield-alt',
      title: t('about.value3Title'),
      description: t('about.value3Desc'),
    },
    {
      icon: 'fas fa-pump-medical',
      title: t('about.value4Title'),
      description: t('about.value4Desc'),
    }
  ];

  const galleryImages = [
   
    { src: klinik2, alt: t('about.galleryAlt2') },
    { src: klinik4, alt: t('about.galleryAlt4') },
    { src: klinik5, alt: t('about.galleryAlt5') },

 { src: giris, alt: "Engin Çetin Klinik Giriş" },
    { src: giris2, alt: "Engin Çetin Klinik Bekleme Alanı" },
    { src: islemOdasi2, alt: "İşlem Odası" },
    { src: islemOdasi4, alt: "Tedavi Odası" }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % galleryImages.length);
    }, 4000);
    return () => clearTimeout(timer);
  }, [currentImageIndex, galleryImages.length]);

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + galleryImages.length) % galleryImages.length);
  };

  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <motion.div className="hakkimizda-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
      <SEOMeta title={t('nav.about') === 'About Us' ? 'About Us' : 'Hakkımızda'} description={t('about.bannerSubtitle')} />

      {/* --- Banner --- */}
      <div className="hakkimizda-hero">
        <motion.img
          className="hakkimizda-hero-bg"
          src={hizmetlerbanner}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ objectFit: 'cover', width: '100%', height: '100%' }}
        />
        <div className="hakkimizda-hero-overlay" />
        <div className="hakkimizda-hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {t('about.bannerTitle')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {t('about.bannerSubtitle')}
          </motion.p>
        </div>
      </div>

      <div className="hakkimizda-content-section">

        {/* Kurucu */}
        <motion.section
          className="hakkimizda-layout-wrapper"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <div className="founder-left-col">
            <div className="hakkimizda-image-container">
              <img src={founderPhotoLight} className="founder-photo-light" alt="Engin Çetin" />
              <img src={founderPhotoDark} className="founder-photo-dark" alt="Engin Çetin" />
            </div>

            <div className="cv-section mt-4" style={{ marginBottom: '0' }}>
              <h4 className="cv-subtitle">{t('about.skillsTitle')}</h4>
              <div className="expertise-list">
                <motion.div className="expertise-item" variants={fadeInUp}><i className="fas fa-notes-medical"></i><span>{t('about.skill1')}</span></motion.div>
                <motion.div className="expertise-item" variants={fadeInUp}><i className="fas fa-tooth"></i><span>{t('about.skill2')}</span></motion.div>
                <motion.div className="expertise-item" variants={fadeInUp}><i className="fas fa-teeth"></i><span>{t('about.skill3')}</span></motion.div>
                <motion.div className="expertise-item" variants={fadeInUp}><i className="fas fa-syringe"></i><span>{t('about.skill4')}</span></motion.div>
                <motion.div className="expertise-item" variants={fadeInUp}><i className="fas fa-grin-stars"></i><span>{t('about.skill5')}</span></motion.div>
              </div>
            </div>

            <div className="cv-section mt-4" style={{ marginTop: '-15px' }}>
              <h4 className="cv-subtitle">{t('about.languagesTitle')}</h4>
              <ul className="cv-list-simple">
                <li><i className="fas fa-globe" style={{ color: 'var(--primary)', marginRight: '8px' }}></i>{t('about.langEn')}</li>
              </ul>
            </div>
          </div>

          <motion.div className="hakkimizda-text-container" variants={staggerContainer}>
            <h2 className="hakkimizda-title">Dt. Engin Çetin</h2>

            <div className="founder-cv">
              <div className="cv-section">
                <h4 className="cv-subtitle">{t('about.educationTitle')}</h4>
                <p>{t('about.education1')}</p>
              </div>

              <div className="cv-section mt-4">
                <h4 className="cv-subtitle">{t('about.experienceTitleCV')}</h4>
                <ul className="cv-list">
                  <li><strong>{t('about.job1')}</strong> <span>{t('about.job1Date')}</span></li>
                  <li><strong>{t('about.job2')}</strong> <span>{t('about.job2Date')}</span></li>
                  <li><strong>{t('about.job3')}</strong> <span>{t('about.job3Date')}</span></li>
                  <li><strong>{t('about.job4')}</strong> <span>{t('about.job4Date')}</span></li>
                  <li><strong>{t('about.job5')}</strong> <span>{t('about.job5Date')}</span></li>
                  <li><strong>{t('about.job6')}</strong> <span>{t('about.job6Date')}</span></li>
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* Galeri */}
        <motion.div
          className="gallery-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <h2 className="hakkimizda-title">{t('about.galleryTitle')}</h2>

          <div className="gallery-container">
            <div className="gallery-carousel">
              {galleryImages.map((image, index) => {
                let position = index - currentImageIndex;
                if (position < -Math.floor(galleryImages.length / 2)) position += galleryImages.length;
                if (position > Math.floor(galleryImages.length / 2)) position -= galleryImages.length;

                const isActive = position === 0;
                const isVisible = Math.abs(position) <= 1;

                return (
                  <motion.div
                    key={index}
                    className={`gallery-item ${isActive ? 'active' : ''}`}
                    initial={false}
                    animate={{
                      scale: isActive ? 1.1 : 0.7,
                      x: position * 450,
                      rotateY: position * -25,
                      zIndex: 10 - Math.abs(position),
                      opacity: isVisible ? 1 : 0,
                      filter: isActive ? 'blur(0)' : 'blur(3px)',
                    }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    onClick={() => setCurrentImageIndex(index)}
                  >
                    <img src={image.src} alt={image.alt} />
                  </motion.div>
                );
              })}
            </div>
            <div className="gallery-controls-new">
              <button className="gallery-nav-btn" onClick={prevImage}>
                <i className="fas fa-chevron-left"></i>
              </button>
              <div className="gallery-dots">
                {galleryImages.map((_, index) => (
                  <span
                    key={index}
                    className={`gallery-dot ${currentImageIndex === index ? 'active' : ''}`}
                    onClick={() => setCurrentImageIndex(index)}
                  />
                ))}
              </div>
              <button className="gallery-nav-btn" onClick={nextImage}>
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>
          </div>

          <div className="mobile-gallery-stack">
            <div className="mobile-gallery-stack-image">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentImageIndex}
                  src={galleryImages[currentImageIndex].src}
                  alt={galleryImages[currentImageIndex].alt}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                />
              </AnimatePresence>
            </div>
            <div className="mobile-gallery-stack-controls">
              <button onClick={prevImage} className="mobile-nav-btn"><i className="fas fa-chevron-left"></i></button>
              <div className="mobile-gallery-stack-dots">
                {galleryImages.map((_, index) => (
                  <span
                    key={index}
                    className={`mobile-dot ${currentImageIndex === index ? 'active' : ''}`}
                    onClick={() => setCurrentImageIndex(index)}
                  />
                ))}
              </div>
              <button onClick={nextImage} className="mobile-nav-btn"><i className="fas fa-chevron-right"></i></button>
            </div>
          </div>
        </motion.div>

        {/* Değerler */}
        <motion.div
          className="hakkimizda-fullwidth-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
        >
          <h2 className="hakkimizda-title">{t('about.valuesTitle')}</h2>
          <div className="values-tabs-container">
            <div className="values-tabs-nav">
              {coreValues.map((value, index) => (
                <button key={index} className={`value-tab-button ${activeValueIndex === index ? 'active' : ''}`} onClick={() => setActiveValueIndex(index)}>
                  <i className={value.icon}></i>
                  <span>{value.title}</span>
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeValueIndex}
                className="value-content-card"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
              >
                <div className="value-content-icon-wrapper">
                  <i className={coreValues[activeValueIndex].icon}></i>
                </div>
                <div className="value-content-text">
                  <h3>{coreValues[activeValueIndex].title}</h3>
                  <p>{coreValues[activeValueIndex].description}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Klinik Deneyimi */}
        <motion.div
          className="experience-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <h2 className="hakkimizda-title">{t('about.experienceTitle')}</h2>
          <div className="experience-grid">
            {[
              { icon: "fas fa-coffee", text: t('about.exp1') },
              { icon: "fas fa-user-md", text: t('about.exp2') },
              { icon: "fas fa-handshake", text: t('about.exp3') }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="experience-card"
                variants={fadeInUp}
                whileHover={{ y: -10, boxShadow: "0 15px 30px rgba(7, 180, 180, 0.2)" }}
              >
                <div className="experience-icon-wrapper"><i className={item.icon}></i></div>
                <h3>{item.text}</h3>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Google Yorumları */}
        <motion.div
          className="reviews-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <h2 className="hakkimizda-title">
            <span style={{ color: '#4285F4' }}>G</span>
            <span style={{ color: '#EA4335' }}>o</span>
            <span style={{ color: '#FBBC05' }}>o</span>
            <span style={{ color: '#4285F4' }}>g</span>
            <span style={{ color: '#34A853' }}>l</span>
            <span style={{ color: '#EA4335' }}>e</span> {t('testimonials.googleReviews')} <i className="fas fa-comments" style={{ marginLeft: '10px', color: '#07b4b4' }}></i>
          </h2>

          <motion.div className="reviews-container" variants={staggerContainer}>
            {[
              { name: "Melisa Güda", text: t('about.reviewMelisa'), color: "#4285F4" },
              { name: "Salih Ünalan", text: t('about.reviewSalih'), color: "#e91e63" },
              { name: "Velican CİGER", text: t('about.reviewVelican'), color: "#34A853" }
            ].map((review, index) => (
              <motion.div
                key={index}
                className="review-card"
                variants={fadeInUp}
                whileHover={{ scale: 1.02 }}
              >
                <div className="review-header">
                  <div className="reviewer-avatar-wrapper">
                    <div className="reviewer-img" style={{ backgroundColor: review.color || 'var(--primary)' }}>{review.name.charAt(0)}</div>
                    <div className="reviewer-badge">
                      <i className="fab fa-google"></i>
                    </div>
                  </div>
                  <div className="reviewer-info">
                    <h4>{review.name} <i className="fas fa-check-circle" style={{ color: '#4caf50', fontSize: '0.8rem', marginLeft: '5px' }}></i></h4>
                    <div className="stars">
                      ★★★★★ <i className="fas fa-comment-dots" style={{ color: '#94a3b8', fontSize: '0.8rem', marginLeft: '8px', opacity: 0.6 }}></i>
                    </div>
                  </div>
                </div>
                <p className="review-text">
                  <i className="fas fa-quote-left" style={{ color: 'var(--primary)', opacity: 0.3, marginRight: '10px' }}></i>
                  {review.text}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="google-btn-wrapper" variants={fadeInUp}>
            <a href="https://www.google.com/maps/place/Di%C5%9F+Hekimi+Engin+%C3%87etin/@36.8608559,30.7296069,17z/data=!4m8!3m7!1s0x14c39b46db45220f:0xd12a5f46ffcb27a1!8m2!3d36.8603538!4d30.7321818!9m1!1b1!16s%2Fg%2F11xn_w1d9p?entry=ttu&g_ep=EgoyMDI2MDIxOC4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" className="google-all-reviews-btn">
              {t('about.allReviews')}
            </a>
          </motion.div>
        </motion.div>

      </div>
    </motion.div>
  );
};

export default Hakkimizda;
