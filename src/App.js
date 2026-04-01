import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import { HelmetProvider } from 'react-helmet-async';
import i18n from './i18n/config';

import Layout from './components/Layout';
import ErrorBoundary from './components/ErrorBoundary';
import Loader from './components/Loader';

// Lazy loaded components (Code Splitting)
const Anasayfa = lazy(() => import('./Anasayfa'));
const Hizmetler = lazy(() => import('./Hizmetler'));
const Hakkimizda = lazy(() => import('./Hakkimizda'));
const Contact = lazy(() => import('./Contact'));
const HizmetDetay = lazy(() => import('./HizmetDetay'));
const NotFoundPage = lazy(() => import('./NotFoundPage'));

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <HelmetProvider>
      <I18nextProvider i18n={i18n}>
        <ErrorBoundary>
          <BrowserRouter>
            <ScrollToTop />
            <Suspense fallback={<Loader />}>
              <Routes>
                {/* Routes with Layout (Navbar, Footer, etc.) */}
                <Route path="/" element={<Layout />}>
                  <Route index element={<Anasayfa />} />
                  <Route path="anasayfa" element={<Anasayfa />} />
                  <Route path="hizmetler" element={<Hizmetler />} />
                  <Route path="hakkimizda" element={<Hakkimizda />} />
                  <Route path="hizmet/:slug" element={<HizmetDetay />} />
                  <Route path="iletisim" element={<Contact />} />
                </Route>

                {/* 404 Route outside the Layout so it doesn't show Navbar/Footer */}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </ErrorBoundary>
      </I18nextProvider>
    </HelmetProvider>
  );
}

export default App;
