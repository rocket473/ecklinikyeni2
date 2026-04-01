import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import './FloatingContact.css';

const FloatingContact = ({ isOpen, setIsOpen }) => {
    const { t } = useTranslation();

    const contactOptions = [
        {
            id: 'whatsapp',
            icon: 'fab fa-whatsapp',
            label: t('floatingContact.whatsapp'),
            href: `https://wa.me/905013455511?text=${encodeURIComponent(t('whatsapp.message'))}`,
            color: '#25D366'
        },
        {
            id: 'phone',
            icon: 'fas fa-phone-alt',
            label: t('floatingContact.phone'),
            href: 'tel:+905013455511',
            color: '#07b4b4'
        },
        {
            id: 'map',
            icon: 'fas fa-map-marker-alt',
            label: t('floatingContact.map'),
            href: 'https://www.google.com/maps/place/Di%C5%9F+Hekimi+Engin+%C3%87etin/@36.8608559,30.7296069,17z/data=!4m8!3m7!1s0x14c39b46db45220f:0xd12a5f46ffcb27a1!8m2!3d36.8603538!4d30.7321818!9m1!1b1!16s%2Fg%2F11xn_w1d9p',
            color: '#EA4335'
        },
        {
            id: 'contact',
            icon: 'fas fa-info-circle',
            label: t('floatingContact.contact'),
            to: '/iletisim',
            color: '#4285F4'
        }
    ];

    return (
        <div className="floating-contact-wrapper">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="contact-options-list"
                        initial={{ opacity: 0, x: 20, scale: 0.8 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 20, scale: 0.8 }}
                        transition={{ duration: 0.3, staggerChildren: 0.1 }}
                    >
                        {contactOptions.map((option, index) => (
                            <motion.div
                                key={option.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                {option.to ? (
                                    <Link to={option.to} className="contact-option-item" onClick={() => setIsOpen(false)}>
                                        <span className="option-label">{option.label}</span>
                                        <div className="option-icon" style={{ backgroundColor: option.color }}>
                                            <i className={option.icon}></i>
                                        </div>
                                    </Link>
                                ) : (
                                    <a
                                        href={option.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="contact-option-item"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        <span className="option-label">{option.label}</span>
                                        <div className="option-icon" style={{ backgroundColor: option.color }}>
                                            <i className={option.icon}></i>
                                        </div>
                                    </a>
                                )}
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                className={`main-contact-btn ${isOpen ? 'is-open' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                <div className="btn-content">
                    <AnimatePresence mode="wait">
                        {isOpen ? (
                            <motion.i
                                key="close"
                                className="fas fa-times"
                                initial={{ rotate: -90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: 90, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            />
                        ) : (
                            <motion.div
                                key="chat"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="chat-icon-wrapper"
                            >
                                <i className="fas fa-comment-dots" />
                                <span className="pulse-dot"></span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
                {!isOpen && (
                    <span className="main-btn-label">{t('floatingContact.open')}</span>
                )}
            </motion.button>
        </div>
    );
};

export default FloatingContact;
