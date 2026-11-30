import { BrowserRouter, Route, Routes } from 'react-router-dom';
import SiteLayout from '../layouts/SiteLayout/SiteLayout.jsx';
import HomePage from '../pages/Home/HomePage.jsx';
import AboutPage from '../pages/About/AboutPage.jsx';
import ServicesPage from '../pages/Services/ServicesPage.jsx';
import LoanProductsPage from '../pages/LoanProducts/LoanProductsPage.jsx';
import EligibilityPage from '../pages/Eligibility/EligibilityPage.jsx';
import HowItWorksPage from '../pages/HowItWorks/HowItWorksPage.jsx';
import ContactPage from '../pages/Contact/ContactPage.jsx';
import FAQPage from '../pages/FAQ/FAQPage.jsx';
import LegalPage from '../pages/Legal/LegalPage.jsx';

export default function PublicRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="loan-products" element={<LoanProductsPage />} />
          <Route path="eligibility" element={<EligibilityPage />} />
          <Route path="how-it-works" element={<HowItWorksPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="faq" element={<FAQPage />} />
          <Route path="legal" element={<LegalPage />} />
          <Route path="*" element={<main className="container page"><h1>Page not found</h1><p>The page you requested is not available.</p></main>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}