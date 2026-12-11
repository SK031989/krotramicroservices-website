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
import PolicyPage from '../pages/Legal/PolicyPage.jsx';
import EMICalculatorPage from '../pages/EMICalculator/EMICalculatorPage.jsx';
import ApplyLoanPage from '../pages/ApplyLoan/ApplyLoanPage.jsx';
import BusinessLoanPage from '../pages/BusinessLoan/BusinessLoanPage.jsx';
import HomeLoanPage from '../pages/HomeLoan/HomeLoanPage.jsx';
import PersonalLoanPage from '../pages/PersonalLoan/PersonalLoanPage.jsx';
import VehicleLoanPage from '../pages/VehicleLoan/VehicleLoanPage.jsx';
import WeddingLoanPage from '../pages/WeddingLoan/WeddingLoanPage.jsx';
import EducationLoanPage from '../pages/EducationLoan/EducationLoanPage.jsx';
import AgricultureLoanPage from '../pages/AgricultureLoan/AgricultureLoanPage.jsx';
import WomenLoanPage from '../pages/WomenLoan/WomenLoanPage.jsx';
import BlogPage from '../pages/Blog/BlogPage.jsx';
import BlogDetailPage from '../pages/Blog/BlogDetailPage.jsx';

export default function PublicRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="loan" element={<ServicesPage />} />
          <Route path="emi-calculator" element={<EMICalculatorPage />} />
          <Route path="apply-loan" element={<ApplyLoanPage />} />
          <Route path="business-loan" element={<BusinessLoanPage />} />
          <Route path="home-loan" element={<HomeLoanPage />} />
          <Route path="personal-loan" element={<PersonalLoanPage />} />
          <Route path="vehicle-loan" element={<VehicleLoanPage />} />
          <Route path="wedding-loan" element={<WeddingLoanPage />} />
          <Route path="education-loan" element={<EducationLoanPage />} />
          <Route path="agriculture-loan" element={<AgricultureLoanPage />} />
          <Route path="women-loan" element={<WomenLoanPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog/:slug" element={<BlogDetailPage />} />
          <Route path="loan-products" element={<LoanProductsPage />} />
          <Route path="eligibility" element={<EligibilityPage />} />
          <Route path="how-it-works" element={<HowItWorksPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="faq" element={<FAQPage />} />
          <Route path="legal" element={<LegalPage />} />
          <Route path="terms-and-conditions" element={<PolicyPage type="terms" />} />
          <Route path="privacy-policy" element={<PolicyPage type="privacy" />} />
          <Route path="*" element={<main className="container page"><h1>Page not found</h1><p>The page you requested is not available.</p></main>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
