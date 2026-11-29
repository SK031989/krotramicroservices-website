import { NavLink } from 'react-router-dom';
import krotraLightLogo from '../../assets/logo/krotra-horizontal-light.svg';
import krotraDarkLogo from '../../assets/logo/krotra-horizontal-dark.svg';

export default function Footer() {
  return (
    <footer className="site-footer mt-auto">
      <div className="container-xl">
        <div className="row g-4">
          <div className="col-12 col-md-6 col-lg-4 footer-branding">
            <NavLink className="footer-brand d-inline-flex align-items-center gap-2 text-decoration-none" to="/" aria-label="Krotra Micro Service Foundation home">
              <img className="footer-logo theme-logo-light" src={krotraLightLogo} alt="" />
              <img className="footer-logo theme-logo-dark" src={krotraDarkLogo} alt="" />
            </NavLink>
            <p className="footer-blurb">A little more room to move. Get in touch to explore your next step.</p>
          </div>

          <div className="col-6 col-md-6 col-lg-2">
            <p className="footer-heading">Explore</p>
            <div className="footer-links d-flex flex-column align-items-start gap-2">
              <NavLink to="/loan-products">Loan options</NavLink>
              <NavLink to="/how-it-works">How it works</NavLink>
              <NavLink to="/faq">FAQs</NavLink>
            </div>
          </div>

          <div className="col-6 col-md-6 col-lg-3">
            <p className="footer-heading">Get in touch</p>
            <div className="footer-links d-flex flex-column align-items-start gap-2">
              <NavLink to="/">Home</NavLink>
              <NavLink to="/about">About</NavLink>
              <NavLink to="/contact">Contact Krotra</NavLink>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-3">
            <p className="footer-heading">Address</p>
            <address className="footer-address mb-0">
              Krotra Micro Service Foundation<br />
              Postal address to be confirmed.
            </address>
          </div>
        </div>

        <div className="footer-legal mt-4 pt-3">
          Information on this website is general in nature and does not take into account your objectives, financial situation or needs. Consider whether it is appropriate for you and review any applicable product terms, conditions, fees and charges before making a decision. Credit is subject to assessment and approval.
        </div>

        <div className="footer-bottom d-flex flex-wrap justify-content-between align-items-center gap-2 mt-3 pt-3">
          <span>© {new Date().getFullYear()} Krotra. All rights reserved.</span>
          <a href="tel:+919888891465">Powered by 9888891465</a>
        </div>
      </div>
    </footer>
  );
}
