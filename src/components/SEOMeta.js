import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEOMeta = ({ title, description, keywords }) => {
  return (
    <Helmet>
      <title>{title ? `${title} | EC Klinik` : 'EC Klinik - Antalya Diş Kliniği'}</title>
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
      {title && <meta property="og:title" content={`${title} | EC Klinik`} />}
      {description && <meta property="og:description" content={description} />}
    </Helmet>
  );
};

export default SEOMeta;
