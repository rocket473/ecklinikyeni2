import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../Navbar';
import Footer from '../Footer';
import FastFaq from '../FastFaq';
import FloatingContact from '../FloatingContact';
import Whatsapp from '../Whatsapp';
import ScrollToTopButton from '../ScrollToTopButton';

const Layout = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const location = useLocation();
  const anasayfaMi = location.pathname === '/' || location.pathname === '/anasayfa';

  return (
    <>
      <Navbar />
      
      {!anasayfaMi && <ScrollToTopButton />}
      
      <main>
        <Outlet />
      </main>

      <Footer />
      <FastFaq hide={isContactOpen} />
      
      {!anasayfaMi && (
        <FloatingContact isOpen={isContactOpen} setIsOpen={setIsContactOpen} />
      )}
      {!anasayfaMi && <Whatsapp />}
    </>
  );
};

export default Layout;
