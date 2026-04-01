import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import './FastFaq.css';

function FastFaq({ hide }) {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [currentFaqIndex, setCurrentFaqIndex] = useState(0);
  const faqRef = React.useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (faqRef.current && !faqRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);


  const faqs = [
    {
      question: t('faq.q1'),
      answer: t('faq.a1')
    },
    {
      question: t('faq.q2'),
      answer: t('faq.a2')
    },
    {
      question: t('faq.q3'),
      answer: t('faq.a3')
    },
    {
      question: t('faq.q4'),
      answer: t('faq.a4')
    },
    {
      question: t('faq.q5'),
      answer: t('faq.a5')
    },
    {
      question: t('faq.q6'),
      answer: t('faq.a6')
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
        setIsOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isVisible && !isOpen) {
      const interval = setInterval(() => {
        setCurrentFaqIndex((prevIndex) => (prevIndex + 1) % faqs.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isVisible, isOpen, faqs.length]);

  const nextFaq = () => {
    setCurrentFaqIndex((prevIndex) => (prevIndex + 1) % faqs.length);
  };

  const prevFaq = () => {
    setCurrentFaqIndex((prevIndex) => (prevIndex - 1 + faqs.length) % faqs.length);
  };

  const currentFaq = faqs[currentFaqIndex];

  if (hide) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          ref={faqRef}
          className={`fast-faq-container ${isOpen ? 'open' : ''}`}
          initial={{ opacity: 0, scale: 0.8, x: 100 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0.8, x: 100 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          onClick={() => !isOpen && setIsOpen(true)}
        >
          <motion.div
            className="fast-faq-header"
            layout
          >
            <span className="faq-icon">?</span>
            <div className="faq-text-content">
              <p className="faq-label">{t('faq.label') || 'Quick FAQ'}</p>
              <motion.p
                className="fast-faq-question"
                key={currentFaqIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {currentFaq.question}
              </motion.p>
            </div>
            <motion.button
              className={`faq-toggle-btn ${isOpen ? 'open' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(!isOpen);
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {isOpen ? '−' : '+'}
            </motion.button>
          </motion.div>

          <AnimatePresence mode="wait">
            {isOpen && (
              <motion.div
                className="fast-faq-answer"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <motion.p
                  key={`answer-${currentFaqIndex}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  {currentFaq.answer}
                </motion.p>

                <div className="faq-nav-buttons">
                  <motion.button
                    className="faq-nav-btn prev"
                    onClick={() => prevFaq()}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    ‹ {t('geri') || 'Previous'}
                  </motion.button>
                  <div className="faq-counter">
                    {currentFaqIndex + 1} / {faqs.length}
                  </div>
                  <motion.button
                    className="faq-nav-btn next"
                    onClick={() => nextFaq()}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {t('ileri') || 'Next'} ›
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default FastFaq;