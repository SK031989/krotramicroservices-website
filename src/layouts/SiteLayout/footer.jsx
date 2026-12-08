import { NavLink } from 'react-router-dom';
import krotraLightLogo from '../../assets/logo/krotra-horizontal-light.png';
import krotraDarkLogo from '../../assets/logo/krotra-horizontal-dark.png';

export default function Footer() {
  return (
    <footer className="site-footer mt-auto">
      <div className="container">
        <div className="row g-4">
          <div className="col-12 col-md-6 col-lg-4 footer-branding">
            <NavLink className="footer-brand d-inline-flex align-items-center gap-2 text-decoration-none" to="/" aria-label="Krotra Micro Service Foundation home">
              <img className="footer-logo theme-logo-light" src={krotraLightLogo} alt="" />
              <img className="footer-logo theme-logo-dark" src={krotraDarkLogo} alt="" />
            </NavLink>
            <p className="footer-blurb">A little more room to move. Get in touch.</p>
          </div>

          <div className="col-6 col-md-6 col-lg-2">
            <p className="footer-heading">Explore</p>
            <div className="footer-links d-flex flex-column align-items-start gap-2">
              <NavLink to="/loan-products">Loan options</NavLink>
              <NavLink to="/how-it-works">How It Works</NavLink>
              <NavLink to="/faq">FAQs</NavLink>
              <NavLink to="/eligibility">Eligibility</NavLink>
              <NavLink to="/legal">Legal information</NavLink>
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
              Postal address to be confirmed.
            </address>
          </div>
        </div>

        <div className="footer-legal mt-4 pt-3">
          General information only; consider your needs and review terms, fees and charges. Credit requires approval.
        </div>

        <div className="footer-bottom d-flex flex-wrap justify-content-between align-items-center gap-2 mt-3 pt-3">
          <span>© {new Date().getFullYear()} Krotra. All rights reserved.</span>
          <div className="d-flex flex-wrap align-items-center gap-1">
            <a
              href="https://sk031989.github.io/portfolio/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Developed by Sandeep Kumar
            </a>
            <span>|</span>
            <a href="tel:+919888891465">9888891465</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
