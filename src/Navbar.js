import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import logo from './resimler/eç-logo.png';
import LanguageSwitcher from './LanguageSwitcher';
import { Link } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Tema yükleme
  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'dark') {
      setIsDarkMode(true);
      document.body.classList.add('dark-mode');
    }
  }, []);

  const toggleDarkMode = () => {
    if (isDarkMode) {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
    } else {
      document.body.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
    }
  };

  const ThemeToggleBtn = ({ className }) => (
    <button className={`theme-toggle-btn ${className}`} onClick={toggleDarkMode} aria-label="Toggle Theme">
      <i className={isDarkMode ? "fas fa-sun" : "fas fa-moon"}></i>
    </button>
  );

  // Keep menu open on desktop (>=769px) and closed on mobile by default.
  useEffect(() => {
    const handleResize = () => {
      // Only update isMobile on resize. Do NOT auto-close/open the menu
      // so that when the user opens the desktop menu it stays open until they close it.
      setIsMobile(window.innerWidth < 769);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    document.addEventListener('scroll', handleScroll, { passive: true });

    return () => document.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const carouselRef = useRef(null);
  const boxRef = useRef(null);
  const navLinksRef = useRef(null);
  const timeouts = useRef([]);

  // animate items staggered when menuOpen changes
  useEffect(() => {
    // Mobil menü açıkken scroll'u engelle
    if (menuOpen && window.innerWidth < 769) {
      // Only disable page scrolling. Avoid position:fixed on body because it
      // can change layout/offset and make the mobile panel disappear on some devices.
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    // clear previous timeouts
    timeouts.current.forEach(t => clearTimeout(t));
    timeouts.current = [];

    const isDesktop = window.innerWidth >= 769;

    if (menuOpen) {
      // Desktop: stagger nav-links (appear left -> right)
      if (isDesktop && navLinksRef.current) {
        const links = navLinksRef.current.querySelectorAll('a');
        links.forEach((a, i) => {
          a.classList.remove('enter');
          const t = setTimeout(() => a.classList.add('enter'), i * 80);
          timeouts.current.push(t);
        });
      }

      // Desktop carousel animation (if present)
      if (isDesktop && carouselRef.current) {
        const pages = carouselRef.current.querySelectorAll('.carousel-page');
        pages.forEach((p, i) => {
          p.classList.remove('enter');
          const t = setTimeout(() => p.classList.add('enter'), i * 60); // faster stagger
          timeouts.current.push(t);
        });
      }

      // Mobile: stagger box items when using the small box
      if (!isDesktop && boxRef.current) {
        const items = boxRef.current.querySelectorAll('.box-item');
        items.forEach((it, i) => {
          it.classList.remove('enter');
          const t = setTimeout(() => it.classList.add('enter'), i * 60); // faster stagger
          timeouts.current.push(t);
        });
      }
    } else {
      // remove enter classes when closing so next open will animate again
      if (carouselRef.current) {
        carouselRef.current.querySelectorAll('.carousel-page.enter').forEach(p => p.classList.remove('enter'));
      }
      if (boxRef.current) {
        boxRef.current.querySelectorAll('.box-item.enter').forEach(p => p.classList.remove('enter'));
      }
      if (navLinksRef.current) {
        navLinksRef.current.querySelectorAll('a.enter').forEach(a => a.classList.remove('enter'));
      }
    }

    return () => {
      timeouts.current.forEach(t => clearTimeout(t));
      timeouts.current = [];
    };
  }, [menuOpen]);

  const navContainerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navContainerRef.current && !navContainerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const handleLinkClick = () => {
    // Only auto-close the menu when on mobile.
    if (isMobile) setMenuOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`} ref={navContainerRef}>
      <div className="navbar-container">
        <div className="nav-left">
          <button className={`hamburger ${menuOpen ? 'is-open' : ''}`} onClick={toggleMenu} aria-label="Menu">
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
          <nav ref={navLinksRef} className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <Link to="/" onClick={handleLinkClick}>{t('nav.home')}</Link>
            <Link to="/hakkimizda" onClick={handleLinkClick}>{t('nav.about')}</Link>
            <Link to="/hizmetler" onClick={handleLinkClick}>{t('nav.services')}</Link>
            <Link to="/iletisim" onClick={handleLinkClick}>{t('nav.contact')}</Link>

          </nav>
        </div>

        <div className="brand">
          <div className="logo-wrapper">
            <Link to="/">
              <img src={logo} alt="EÇ Logo" className="brand-logo" />
            </Link>
          </div>
        </div>

        <div className="nav-right">
          <ThemeToggleBtn className="desktop-theme-toggle" />
          <LanguageSwitcher />
          <a className="phone-button" href="tel:+905013455511">
            <i className="fas fa-phone-alt phone-icon"></i>
            <span className="phone-text">0501 345 55 11</span>
          </a>
        </div>
      </div>

      {/* Dikey açılan menü (JSX her zaman render edilir; CSS gizler/ gösterir masaüstüne göre) */}
      <div className={`mobile-panel ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-header-actions">
          <ThemeToggleBtn className="mobile-theme-toggle" />
          <span className="mobile-theme-label" onClick={toggleDarkMode}>
            {isDarkMode ? t('theme.light', 'Açık Tema') : t('theme.dark', 'Koyu Tema')}
          </span>
        </div>
        <nav className="mobile-nav">
          <Link to="/" onClick={handleLinkClick}>{t('nav.home')}</Link>
          <Link to="/hakkimizda" onClick={handleLinkClick}>{t('nav.about')}</Link>
          <Link to="/hizmetler" onClick={handleLinkClick}>{t('nav.services')}</Link>
          <Link to="/iletisim" onClick={handleLinkClick}>{t('nav.contact')}</Link>

        </nav>
        <div className="contact-info">

        </div>
      </div>
    </header>
  );
}