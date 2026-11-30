import { Outlet, useLocation } from 'react-router-dom';
import Footer from './footer.jsx';
import Header from './header.jsx';

export default function SiteLayout() {
  const { pathname } = useLocation();
  const isLoanProductsPage = pathname === '/loan-products';

  return (
    <div className={`site-shell${isLoanProductsPage ? ' site-shell-loan-products' : ''}`}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <div id="main-content"><Outlet /></div>
      <Footer />
    </div>
  );
}
