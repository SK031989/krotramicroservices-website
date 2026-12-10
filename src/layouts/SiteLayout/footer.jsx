import { NavLink } from 'react-router-dom';
import krotraLightLogo from '../../assets/logo/krotra-horizontal-light.png';
import krotraDarkLogo from '../../assets/logo/krotra-horizontal-dark.png';

const socialLinks = [
  { name: 'Facebook', icon: 'facebook', href: import.meta.env.VITE_FACEBOOK_URL || 'https://www.facebook.com/' },
  { name: 'Instagram', icon: 'instagram', href: import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/' },
  { name: 'WhatsApp', icon: 'whatsapp', href: import.meta.env.VITE_WHATSAPP_URL || 'https://www.whatsapp.com/' },
  { name: 'YouTube', icon: 'youtube', href: import.meta.env.VITE_YOUTUBE_URL || 'https://www.youtube.com/' },
];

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
            <div className="footer-socials" aria-label="Social media">
              {socialLinks.map(({ name, icon, href }) => href ? (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>
                  <i className={`bi bi-${icon}`} aria-hidden="true" />
                </a>
              ) : (
                <span key={name} aria-label={`${name} link coming soon`} title={`${name} link coming soon`}>
                  <i className={`bi bi-${icon}`} aria-hidden="true" />
                </span>
              ))}
            </div>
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
              Ward No. 06, Near Shaheedi Chowk, New Water Tank, Kathua, Jammu &amp; Kashmir – 184101, India.
            </address><div className="footer-links d-flex flex-column align-items-start gap-2 mt-3"><a href="tel:+917051010122"><i className="bi bi-telephone-fill me-2" aria-hidden="true" />+91 7051010122</a><a href="mailto:help@krotramicroservices.com"><i className="bi bi-envelope-fill me-2" aria-hidden="true" />help@krotramicroservices.com</a></div>
          </div>
        </div>

        <div className="footer-legal mt-4 pt-3">
          General information only; consider your needs and review terms, fees and charges. Credit requires approval.
        </div>

        <div className="footer-bottom d-flex flex-wrap justify-content-between align-items-center gap-2 mt-3 pt-3">
          <span>© {new Date().getFullYear()} Krotra. All rights reserved.</span>
<<<<<<< HEAD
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
=======
          <span>Developed by Meera Info Tech.</span>
>>>>>>> surinder-dev
        </div>
      </div>
    </footer>
  );
}
