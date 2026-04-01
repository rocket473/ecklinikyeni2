import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import './NotFoundPage.css';

const NotFoundPage = () => {
  const { t } = useTranslation();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    // Parallax için ekranın merkezine göre fare pozisyonunu hesaplıyoruz
    const x = (e.clientX / window.innerWidth - 0.5) * 30; // Max dönüş açısı
    const y = (e.clientY / window.innerHeight - 0.5) * 30;
    setMousePos({ x, y });
  };
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.15,
        duration: 0.5,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } },
  };

  return (
    <div className="not-found-wrapper" onMouseMove={handleMouseMove}>
      <div className="not-found-ambient-glow" style={{ transform: `translate(calc(-50% + ${-mousePos.x * 2}px), calc(-50% + ${-mousePos.y * 2}px))` }}></div>
      
      {/* Floating Particles in Background */}
      <div className="nf-particles">
        {[...Array(6)].map((_, i) => (
          <motion.div 
            key={i} 
            className={`nf-particle nf-particle-${i + 1}`}
            animate={{ 
              y: [0, -20, 0], 
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
          />
        ))}
      </div>

      <motion.div
        className="not-found-container"
        style={{
          transform: `perspective(1000px) rotateX(${-mousePos.y}deg) rotateY(${mousePos.x}deg)`
        }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Animated illustration */}
        <motion.div className="not-found-illustration-wrapper" variants={itemVariants}>
           <div className="tooth-illustration">
             <div className="tooth">
               <div className="tooth-eye left"></div>
               <div className="tooth-eye right"></div>
               <div className="tooth-mouth"></div>
             </div>
             <div className="magnifying-glass">
               <div className="glass"></div>
               <div className="handle"></div>
             </div>
             <motion.div 
               className="floating-question-mark p1"
               animate={{ y: [-15, 15, -15], rotate: [-10, 10, -10] }}
               transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
             >?</motion.div>
             <motion.div 
               className="floating-question-mark p2"
               animate={{ y: [15, -15, 15], rotate: [10, -10, 10] }}
               transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
             >?</motion.div>
             <motion.div 
               className="floating-question-mark p3"
               animate={{ y: [-10, 10, -10], rotate: [-20, 20, -20] }}
               transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
             >!</motion.div>
           </div>
        </motion.div>

        <motion.div className="not-found-content" variants={itemVariants} style={{ transform: 'translateZ(50px)' }}>
          <h1 className="not-found-title">
            <span className="digit">4</span>
            <span className="digit ">0</span>
            <br />
            <span className="digit">4</span>
          </h1>
          <h2 className="not-found-subtitle">{t('notfound.subtitle', 'Oops! Sayfa Bulunamadı')}</h2>
          <p className="not-found-message">
            {t('notfound.message', 'Aradığınız tedavi veya sayfa taşınmış ya da silinmiş olabilir. Endişelenmeyin, sizi en kısa sürede doğru yere yönlendirelim.')}
          </p>
        </motion.div>

        <motion.div className="not-found-actions" variants={itemVariants} style={{ transform: 'translateZ(30px)' }}>
          <Link to="/" className="nf-btn nf-btn-primary">
            <i className="fas fa-home"></i> Ana Sayfaya Dön
          </Link>
          <Link to="/iletisim" className="nf-btn nf-btn-secondary">
            <i className="fas fa-envelope"></i> Bize Ulaşın
          </Link>
        </motion.div>
        
        <motion.div className="not-found-quick-links" variants={itemVariants} style={{ transform: 'translateZ(20px)' }}>
           <span className="quick-links-title">Hızlı Bağlantılar:</span>
           <div className="quick-links-list">
             <Link to="/hizmetler">Hizmetlerimiz</Link>
             <span className="dot">•</span>
             <Link to="/hakkimizda">Hakkımızda</Link>
             <span className="dot">•</span>
             <Link to="/iletisim">İletişim</Link>
           </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NotFoundPage;