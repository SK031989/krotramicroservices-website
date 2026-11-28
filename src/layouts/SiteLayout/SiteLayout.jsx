import { Outlet } from 'react-router-dom';
import Footer from './footer.jsx';
import Header from './header.jsx';

export default function SiteLayout() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <div id="main-content"><Outlet /></div>
      <Footer />
    </div>
  );
}
