import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Footer from './footer.jsx';
import Header from './header.jsx';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

const pageTitles = {
  '/': 'Krotra | Financial Inclusion & Loan Support',
  '/about': 'About Us | Krotra',
  '/services': 'Services | Krotra',
  '/loan': 'Loans | Krotra',
  '/loan-products': 'Loan Products | Krotra',
  '/emi-calculator': 'EMI Calculator | Krotra',
  '/apply-loan': 'Apply for a Loan | Krotra',
  '/business-loan': 'Business Loan | Krotra',
  '/home-loan': 'Home Loan | Krotra',
  '/personal-loan': 'Personal Loan | Krotra',
  '/vehicle-loan': 'Car & Bike Loan | Krotra',
  '/wedding-loan': 'Wedding Loan | Krotra',
  '/education-loan': 'Education Loan | Krotra',
  '/agriculture-loan': 'Agriculture Loan | Krotra',
  '/women-loan': 'Women Loan | Krotra',
  '/blog': 'Blog | Krotra',
  '/eligibility': 'Eligibility | Krotra',
  '/how-it-works': 'How It Works | Krotra',
  '/contact': 'Contact Us | Krotra',
  '/faq': 'FAQs | Krotra',
  '/legal': 'Legal Information | Krotra',
  '/terms-and-conditions': 'Terms & Conditions | Krotra',
  '/privacy-policy': 'Privacy Policy | Krotra',
};

export default function SiteLayout() {
  const { language, t } = useLanguage();
  const { pathname } = useLocation();
  const isLoanProductsPage = pathname === '/loan-products';

  useEffect(() => {
    if (pathname.startsWith('/blog/')) return;
    document.title = t(pageTitles[pathname] || 'Page Not Found | Krotra');
  }, [pathname, language]);

  return (
    <div className={`site-shell${isLoanProductsPage ? ' site-shell-loan-products' : ''}`}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <div id="main-content"><Outlet /></div>
      <Footer />
    </div>
  );
}
