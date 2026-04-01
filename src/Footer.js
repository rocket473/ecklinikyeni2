import React from "react";
import "./Footer.css";
import { useLocation, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import logo from './resimler/eç-logo.png';

function Footer() {
  const { t } = useTranslation();
  const location = useLocation();

  // Belirli sayfalarda footer gizleme
  const noFooterPaths = ["/", "/anasayfa"];
  if (noFooterPaths.includes(location.pathname)) return null;

  return (
    <>
      <div className="desktop-footer">
        <footer className="footer">
      <div className="footer-top-accent"></div>
      <div className="footer-container">

        <div className="footer-section brand-section">
          <div className="footer-logo-wrapper">
            <img src={logo} alt="EÇ Logo" className="footer-logo" />
          </div>
          <p className="footer-brand-desc">{t('about.bannerSubtitle')}</p>
          <div className="social-icons">
            <a href="https://www.instagram.com/dtengincetin/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href={`https://wa.me/905013455511?text=${encodeURIComponent(t('whatsapp.message'))}`} target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <i className="fa-brands fa-whatsapp"></i>
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h3>{t('footer.services')}</h3>
          <ul className="footer-links">
            <li><Link to="/hizmet/implant-tedavisi"><i className="fas fa-chevron-right"></i> {t('footer.implant')}</Link></li>
            <li><Link to="/hizmet/protez-uygulamalari"><i className="fas fa-chevron-right"></i> {t('footer.zirkonyum')}</Link></li>
            <li><Link to="/hizmet/dis-teli-uygulamasi"><i className="fas fa-chevron-right"></i> {t('footer.ortodonti')}</Link></li>
            <li><Link to="/hizmet/dis-beyazlatma"><i className="fas fa-chevron-right"></i> {t('footer.beyazlatma')}</Link></li>
            <li><Link to="/hizmet/dis-cekimi"><i className="fas fa-chevron-right"></i> {t('footer.disCekimi')}</Link></li>
            <li><Link to="/hizmet/dis-dolgusu"><i className="fas fa-chevron-right"></i> {t('footer.dolgu')}</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>{t('footer.workingHours')}</h3>
          <div className="working-hours-list">
            <div className="hour-item">
              <span className="day">{t('footer.monFri')}</span>
            </div>
            <div className="hour-item">
              <span className="day">{t('footer.saturday')}</span>
            </div>
            <div className="hour-item closed">
              <span className="day">{t('footer.sunday')}</span>
            </div>
          </div>
        </div>

        <div className="footer-section">
          <h3>{t('footer.contact')}</h3>
          <ul className="footer-contact-info">
            <li>
              <div className="contact-icon"><i className="fas fa-map-marker-alt"></i></div>
              <div className="contact-text">{t('footer.address')}<br />{t('footer.city')}</div>
            </li>
            <li>
              <div className="contact-icon"><i className="fas fa-phone-alt"></i></div>
              <div className="contact-text"><a href="tel:+905013455511">0501 345 55 11</a></div>
            </li>
            <li>
              <div className="contact-icon"><i className="fas fa-envelope"></i></div>
              <div className="contact-text"><a href="mailto:info@ecklinik.com">{t('contact.emailAddress')}</a></div>
            </li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>{t('footer.rights')}</p>
          <div className="developer">{t('footer.developers')} <a href="" style={{ textDecoration: "none" }}>Harun & Rafet</a></div>
        </div>
        </div>
      </footer>
      </div>

      <div className="mobile-footer">
        <footer className="footer mobile-only-footer">
          <div className="footer-top-accent"></div>
          <div className="mobile-footer-content">
            <div className="m-brand-section">
              <img src={logo} alt="EÇ Logo" className="m-footer-logo" />
              <p className="m-brand-desc">{t('about.bannerSubtitle')}</p>
              <div className="m-social-icons">
                <a href="https://www.instagram.com/dtengincetin/" target="_blank" rel="noreferrer" aria-label="Instagram">
                  <i className="fa-brands fa-instagram"></i>
                </a>
                <a href={`https://wa.me/905013455511?text=${encodeURIComponent(t('whatsapp.message'))}`} target="_blank" rel="noreferrer" aria-label="WhatsApp">
                  <i className="fa-brands fa-whatsapp"></i>
                </a>
              </div>
            </div>

            <div className="m-accordion">
              <details className="m-details">
                <summary>{t('footer.services')}</summary>
                <div className="m-details-content">
                  <ul className="m-footer-links">
                    <li><Link to="/hizmet/implant-tedavisi"><i className="fas fa-chevron-right"></i> {t('footer.implant')}</Link></li>
                    <li><Link to="/hizmet/protez-uygulamalari"><i className="fas fa-chevron-right"></i> {t('footer.zirkonyum')}</Link></li>
                    <li><Link to="/hizmet/dis-teli-uygulamasi"><i className="fas fa-chevron-right"></i> {t('footer.ortodonti')}</Link></li>
                    <li><Link to="/hizmet/dis-beyazlatma"><i className="fas fa-chevron-right"></i> {t('footer.beyazlatma')}</Link></li>
                    <li><Link to="/hizmet/dis-cekimi"><i className="fas fa-chevron-right"></i> {t('footer.disCekimi')}</Link></li>
                    <li><Link to="/hizmet/dis-dolgusu"><i className="fas fa-chevron-right"></i> {t('footer.dolgu')}</Link></li>
                  </ul>
                </div>
              </details>

              <details className="m-details">
                <summary>{t('footer.workingHours')}</summary>
                <div className="m-details-content">
                  <div className="m-working-hours">
                    <div className="m-hour-item"><i className="fas fa-clock"></i> <span>{t('footer.monFri')}</span></div>
                    <div className="m-hour-item"><i className="fas fa-clock"></i> <span>{t('footer.saturday')}</span></div>
                    <div className="m-hour-item closed"><i className="fas fa-door-closed"></i> <span>{t('footer.sunday')}</span></div>
                  </div>
                </div>
              </details>
            </div>

            <div className="m-contact-section">
              <h3>{t('footer.contact')}</h3>
              <ul className="m-contact-info">
                <li>
                  <div className="m-icon-circle"><i className="fas fa-map-marker-alt"></i></div>
                  <div className="m-contact-text">
                    <p>{t('footer.address')}</p>
                    <p>{t('footer.city')}</p>
                  </div>
                </li>
                <li>
                  <div className="m-icon-circle"><i className="fas fa-phone-alt"></i></div>
                  <div className="m-contact-text">
                    <a href="tel:+905013455511">0501 345 55 11</a>
                  </div>
                </li>
                <li>
                  <div className="m-icon-circle"><i className="fas fa-envelope"></i></div>
                  <div className="m-contact-text">
                    <a href="mailto:info@ecklinik.com">{t('contact.emailAddress')}</a>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="m-footer-bottom">
            <p>{t('footer.rights')}</p>
            <div className="m-developer">{t('footer.developers')} <a href="https://wa.me/905322965681" target="_blank" rel="noreferrer" style={{ textDecoration: "none", color:"#07b4b4", marginLeft: "5px" }}>Harun & Rafet</a></div>
          </div>
        </footer>
      </div>
    </>
  );
}

export default Footer;
