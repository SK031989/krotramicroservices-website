import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import krotraMark from '../../assets/logo/krotra-light-logo.svg';
import "../../styles/header.css";
const portalUrl = import.meta.env.VITE_PORTAL_URL || '/login';

const links = [
    ['Home', '/'],
    ['About', '/about'],
    ['Loan options', '/loan-products'],
    ['How it works', '/how-it-works'],
    ['FAQ', '/faq'],
    ['Contact', '/contact'],
];

export default function Header() {
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);
    const [theme, setTheme] = useState(() => {
        try {
            return window.localStorage.getItem('krotra-theme') === 'dark' ? 'dark' : 'light';
        } catch {
            return 'light';
        }
    });

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        document.documentElement.dataset.bsTheme = theme;
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#14221c' : '#fbfaf7');
        try {
            window.localStorage.setItem('krotra-theme', theme);
        } catch {
            // The toggle still works for this page when storage is unavailable.
        }
    }, [theme]);

    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);

    return (
        <header>
            <div className="top-bar py-2 py-md-0">
                <div className="container-xl top-bar-inner d-flex flex-wrap align-items-center justify-content-between gap-2">
                    <div className="top-bar-contact d-flex flex-wrap align-items-center">
                        <a href="tel:+919888891465" className="d-inline-flex align-items-center gap-2 text-decoration-none">
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.8 9.4 8l-1.7 1.7a14 14 0 0 0 6.6 6.6l1.7-1.7 4.2 2.4-.7 3.1a2 2 0 0 1-2 1.5A17.7 17.7 0 0 1 2.4 6.8a2 2 0 0 1 1.5-2L7 3.8Z" /></svg>
                            <span>9888891465</span>
                        </a>
                        <a href="mailto:help@krotramicroservices.com" className="d-inline-flex align-items-center gap-2 text-decoration-none">
                            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
                            <span>help@krotramicroservices.com</span>
                        </a>
                    </div>
                    <div className="top-bar-links d-flex align-items-center gap-3">
                        <NavLink to="/eligibility">Eligibility</NavLink>
                        <NavLink to="/legal">Legal information</NavLink>
                        <a href={portalUrl}>Login <span aria-hidden="true">↗</span></a>
                        <button
                            className="theme-toggle d-inline-flex align-items-center justify-content-center"
                            type="button"
                            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                        >
                            {theme === 'light' ? (
                                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.2 8.2 0 0 1 8.6 3.8 8.4 8.4 0 1 0 20.2 15.4Z" /></svg>
                            ) : (
                                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            <div className="site-header sticky-top">
                <nav className="navbar navbar-expand-lg py-2 py-lg-0" aria-label="Main navigation">
                    <div className="container-xl">
                        <NavLink className="my-brand d-inline-flex align-items-center gap-2 m-0" to="/" aria-label="Krotra home">
                            <img className="w-100 h-100 object-cover" src={krotraMark} alt="brand-name" />

                        </NavLink>

                        <button
                            className="navbar-toggler"
                            type="button"
                            aria-controls="primary-navigation"
                            aria-expanded={menuOpen}
                            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                            onClick={() => setMenuOpen((open) => !open)}
                        >
                            <span className="navbar-toggler-icon" />
                        </button>

                        <div className={`collapse navbar-collapse${menuOpen ? ' show' : ''}`} id="primary-navigation">
                            <ul className="navbar-nav mx-lg-auto mb-2 mb-lg-0 gap-lg-3">
                                {links.map(([label, to]) => (
                                    <li className="nav-item" key={to}>
                                        <NavLink
                                            to={to}
                                            onClick={() => setMenuOpen(false)}
                                            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                                        >
                                            {label}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>

                            <div className="d-grid d-lg-flex mt-2 mt-lg-0 ms-lg-3">
                                <NavLink className="button button-primary header-cta" to="/contact" onClick={() => setMenuOpen(false)}>
                                    Apply now <span aria-hidden="true">↗</span>
                                </NavLink>
                            </div>
                        </div>
                    </div>
                </nav>
            </div>
        </header>
    );
}
