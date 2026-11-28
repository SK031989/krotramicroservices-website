import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles/index.css';
import './styles/responsive.css';
import PublicRoutes from './routes/PublicRoutes.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PublicRoutes />
  </React.StrictMode>,
);
