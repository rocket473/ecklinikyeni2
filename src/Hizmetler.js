import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { hizmetler } from './hizmetlerData';
import yanok from './resimler/yanok.png';
import './Hizmetler.css';
import SEOMeta from './components/SEOMeta';

const Hizmetler = () => {
  const { t } = useTranslation(['translation', 'services']);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showProgressBar, setShowProgressBar] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    // YouTube API yüklendiğinde çalışacak fonksiyon
    const onPlayerStateChange = (event) => {
      // event.data === 1 means playing
      if (event.data === 1) {
        setVideoLoaded(true);
      }
    };

    const onPlayerReady = (event) => {
      event.target.setPlaybackRate(1.5); // 1.5x hız
      event.target.playVideo();
    };

    const initPlayer = () => {
      if (window.YT && window.YT.Player) {
        new window.YT.Player('hizmetler-player', {
          events: {
            'onReady': onPlayerReady,
            'onStateChange': onPlayerStateChange
          }
        });
      }
    };

    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
      window.onYouTubeIframeAPIReady = initPlayer;
    } else {
      initPlayer();
    }

    const handleScrollProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (docHeight > 0) ? (scrollTop / docHeight) * 100 : 0;

      setScrollProgress(progress);
      setShowProgressBar(scrollTop > window.innerHeight * 0.1);
    };

    window.addEventListener('scroll', handleScrollProgress);
    document.body.classList.add('hizmetler-page');

    return () => {
      window.removeEventListener('scroll', handleScrollProgress);
      document.body.classList.remove('hizmetler-page');
    };
  }, []);

  const handleScroll = () => {
    const hizmetlerListBackground = document.querySelector('.hizmetler-list-background');
    if (hizmetlerListBackground) {
      window.scrollTo({
        top: hizmetlerListBackground.offsetTop,
        behavior: 'smooth'
      });
    }
  };

  const features = [
    {
      icon: "M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
      title: t('services.feature1Title'),
      description: t('services.feature1Desc')
    },
    {
      icon: "M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c.251.038.502.069.75.069h.008c.348 0 .686-.042 1.024-.124a2.25 2.25 0 0 1 1.59 2.118v5.714a2.25 2.25 0 0 1-.659 1.591L14.25 14.5",
      title: t('services.feature2Title'),
      description: t('services.feature2Desc')
    },
    {
      icon: "M9 12.75L11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
      title: t('services.feature3Title'),
      description: t('services.feature3Desc')
    }
  ];

  return (
    <>
    <SEOMeta title={t('nav.services') === 'Services' ? 'Services' : 'Hizmetlerimiz'} description={t('services.subtitle')} />
    <motion.div
      className="hizmetler-page-fixed-container"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="hizmetler-fixed-wrapper" style={{ backgroundColor: '#000' }}>
        <div style={{
          opacity: videoLoaded ? 1 : 0,
          transition: 'opacity 1.5s ease-in-out',
          width: '100%',
          height: '100%'
        }}>
          <iframe
            id="hizmetler-player"
            src="https://www.youtube.com/embed/jRpyveBhMbo?autoplay=1&mute=1&loop=1&playlist=jRpyveBhMbo&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1"
            title="Hizmetler Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="hizmetler-image-fixed"
          ></iframe>
        </div>
        <div className="hizmetler-overlay-fixed"></div>
        <div className="hizmetler-text-fixed">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {t('services.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {t('services.subtitle')}
          </motion.p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '70px', alignItems: 'center' }}>
            <button className="scroll-down-button-fixed" onClick={handleScroll}>
              <p>{t('services.scrollDown')}</p>
              <img style={{ height: '40px', transform: 'rotate(90deg)' }} src={yanok} alt="Aşağı Ok" />
            </button>
          </div>
        </div>
      </div>

      <div className="hizmetler-list-background">
        <motion.div
          className="progress-bar-vertical-fixed"
          style={{ height: `${scrollProgress}%`, opacity: showProgressBar ? 1 : 0 }}
        ></motion.div>

        <div className="hizmetler-list-scrollable">
          <motion.div
            className="hizmetler-intro-section"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="intro-icon">
              <i className="fas fa-clinic-medical"></i>
            </div>
            <h2>{t('services.whyChooseTitle')}</h2>
            <p>{t('services.whyChooseDesc')}</p>
          </motion.div>



          <div className="hizmetler-features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <div className="feature-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d={feature.icon} />
                  </svg>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </div>

          <h2 className="list-title">{t('services.allServices')}</h2>

          <div className="hizmetler-timeline-wrapper">
          {hizmetler.map((hizmet, index) => {
            const translatedHizmet = {
              title: t(`services:${hizmet.id}.title`),
              description: t(`services:${hizmet.id}.description`),
              benefits: t(`services:${hizmet.id}.benefits`, { returnObjects: true })
            };
            return (
              <motion.div
                key={index}
                className={`hizmetler-item-card ${index % 2 === 0 ? 'left' : 'right'}`}
                initial={{ opacity: 0, y: 70, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.05 }}
                viewport={{ once: true, amount: 0.15, margin: "0px 0px -50px 0px" }}
              >
                <img src={hizmet.image} alt={translatedHizmet.title} className="hizmetler-item-image-card" />
                <div className="hizmetler-item-content">
                  <h2>{translatedHizmet.title}</h2>
                  <p>{translatedHizmet.description}</p>
                  <div className="hizmet-benefits">
                    <h4>{t('services.benefits')}:</h4>
                    <ul>
                      {Array.isArray(translatedHizmet.benefits) && translatedHizmet.benefits.map((benefit, i) => (
                        <li key={i}>{benefit}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="hizmet-button-container">
                    <Link to={`/hizmet/${hizmet.id}`} className="hizmet-detay-button">
                      {t('services.detail')}
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
          </div>
        </div>
      </div>
    </motion.div>
    </>
  );
};

export default Hizmetler;