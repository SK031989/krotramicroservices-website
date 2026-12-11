import React from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './styles/common.css';
import './styles/index.css';
import './styles/responsive.css';
import PublicRoutes from './routes/PublicRoutes.jsx';
import './styles/site-container.css';
import './styles/site-wide.css';
import './styles/non-final-pages.css';
import './styles/cta-section.css';
import { LanguageProvider } from './i18n/LanguageContext.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LanguageProvider><PublicRoutes /></LanguageProvider>
  </React.StrictMode>,
);
import './styles/responsive-hero.css';
