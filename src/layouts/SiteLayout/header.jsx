import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import krotraLightLogo from '../../assets/logo/krotra-light-logo.svg';
import krotraDarkLogo from '../../assets/logo/krotra-dark-logo.svg';
import krotraMobileLogo from '../../assets/logo/krotra-mark.svg';
import '../../styles/header.css';

const portalUrl = import.meta.env.VITE_PORTAL_URL || '/login';

const featureItems = [
    ['Personal Loan Calculator', '/loan-products'],
    ['Loan Eligibility', '/eligibility'],
    ['Home Loan Calculator', '/loan-products'],
    ['Home Loan Eligibility', '/eligibility'],
    ['Compare Loan EMI', '/loan-products'],
    ['Monthly Calculator', '/how-it-works'],
];

const links = [
    ['Home', '/'],
    ['About', '/about'],
    // Features handled separately as a dropdown
    ['How it works', '/how-it-works'],
    ['Loan', '/loan-products'],
    ['Contact', '/contact'],
];

export default function Header() {
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);
    const [featuresOpen, setFeaturesOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const featuresRef = useRef(null);
    const drawerRef = useRef(null);

    // Fix header on scroll & hide top-bar
    useEffect(() => {
        function handleScroll() {
            setScrolled(window.scrollY > 10);
        }
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Lock body scroll when drawer open
    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [menuOpen]);

    // Close features dropdown on outside click
    useEffect(() => {
        function handleOutsideClick(e) {
            if (featuresRef.current && !featuresRef.current.contains(e.target)) {
                setFeaturesOpen(false);
            }
        }
        if (featuresOpen) {
            document.addEventListener('mousedown', handleOutsideClick);
        }
        return () => document.removeEventListener('mousedown', handleOutsideClick);
    }, [featuresOpen]);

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

    // Close drawer on route change
    useEffect(() => {
        setMenuOpen(false);
        setFeaturesOpen(false);
    }, [location.pathname]);

    const desktopLogo = theme === 'dark' ? krotraDarkLogo : krotraLightLogo;
    const closeDrawer = () => { setMenuOpen(false); setFeaturesOpen(false); };

    return (
        <header className={`site-header-wrap${scrolled ? ' scrolled' : ''}`}>
            {/* ── Top bar ─────────────────────────────── */}
            <div className={`top-bar py-2 py-md-0${scrolled ? ' top-bar-hidden' : ''}`}>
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

            {/* ── Navbar ──────────────────────────────── */}
            <div className="site-header-navbar">
                <nav className="navbar py-2 py-lg-0" aria-label="Main navigation">
                    <div className="container-xl">
                        {/* Logo */}
                        <NavLink className="my-brand d-inline-flex align-items-center gap-2 m-0 text-decoration-none" to="/" aria-label="Krotra home">
                            <img
                                className="brand-logo-desktop d-none d-md-block w-100 h-100 object-fit-contain"
                                src={desktopLogo}
                                alt="Krotra Micro Service Foundation"
                            />
                            <img
                                className="brand-logo-mobile d-block d-md-none object-fit-contain"
                                src={krotraMobileLogo}
                                alt="Krotra"
                            />
                        </NavLink>

                        {/* Desktop nav links — hidden on mobile */}
                        <div className="d-none d-lg-flex align-items-center gap-3 mx-auto">
                            <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink>
                            <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>About</NavLink>

                            {/* Features dropdown — desktop only */}
                            <div className={`features-dropdown${featuresOpen ? ' open' : ''}`} ref={featuresRef}>
                                <button
                                    type="button"
                                    className="nav-link features-toggle d-inline-flex align-items-center gap-1"
                                    onClick={() => setFeaturesOpen((o) => !o)}
                                    aria-expanded={featuresOpen}
                                >
                                    Features
                                    <svg className="features-caret" viewBox="0 0 10 6" width="10" height="6" aria-hidden="true">
                                        <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                                    </svg>
                                </button>
                                <ul className={`features-menu${featuresOpen ? ' show' : ''}`}>
                                    {featureItems.map(([label, to]) => (
                                        <li key={label}>
                                            <NavLink to={to} className="features-menu-link" onClick={() => setFeaturesOpen(false)}>
                                                {label}
                                            </NavLink>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {links.filter(([, to]) => to !== '/' && to !== '/about').map(([label, to]) => (
                                <NavLink key={to} to={to} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                                    {label}
                                </NavLink>
                            ))}
                        </div>

                        {/* Desktop CTA */}
                        <NavLink className="button button-primary header-cta d-none d-lg-inline-flex" to="/contact">
                            Apply now <span aria-hidden="true">↗</span>
                        </NavLink>

                        {/* Hamburger — mobile only */}
                        <button
                            className="drawer-toggle d-flex d-lg-none ms-auto"
                            type="button"
                            aria-controls="mobile-drawer"
                            aria-expanded={menuOpen}
                            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                            onClick={() => setMenuOpen((o) => !o)}
                        >
                            <span /><span /><span />
                        </button>
                    </div>
                </nav>
            </div>

            {/* ── Mobile drawer overlay ────────────────── */}
            <div
                className={`drawer-overlay${menuOpen ? ' visible' : ''}`}
                aria-hidden="true"
                onClick={closeDrawer}
            />

            {/* ── Mobile drawer panel ──────────────────── */}
            <nav
                id="mobile-drawer"
                className={`mobile-drawer${menuOpen ? ' open' : ''}`}
                aria-label="Mobile navigation"
                ref={drawerRef}
            >
                {/* Drawer header */}
                <div className="drawer-head">
                    <NavLink to="/" onClick={closeDrawer} aria-label="Krotra home">
                        <img src={krotraMobileLogo} width="36" height="36" alt="Krotra" />
                    </NavLink>
                    <button className="drawer-close" type="button" onClick={closeDrawer} aria-label="Close menu">
                        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                            <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                    </button>
                </div>

                {/* Drawer links */}
                <ul className="drawer-nav">
                    <li><NavLink to="/" onClick={closeDrawer} className={({ isActive }) => isActive ? 'drawer-link active' : 'drawer-link'}>Home</NavLink></li>
                    <li><NavLink to="/about" onClick={closeDrawer} className={({ isActive }) => isActive ? 'drawer-link active' : 'drawer-link'}>About</NavLink></li>

                    {/* Features accordion */}
                    <li className="drawer-accordion">
                        <button
                            type="button"
                            className={`drawer-link drawer-accordion-toggle${featuresOpen ? ' open' : ''}`}
                            onClick={() => setFeaturesOpen((o) => !o)}
                            aria-expanded={featuresOpen}
                        >
                            Features
                            <svg className="features-caret" viewBox="0 0 10 6" width="10" height="6" aria-hidden="true">
                                <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                            </svg>
                        </button>
                        <ul className={`drawer-sub${featuresOpen ? ' open' : ''}`}>
                            {featureItems.map(([label, to]) => (
                                <li key={label}>
                                    <NavLink to={to} className="drawer-sub-link" onClick={closeDrawer}>{label}</NavLink>
                                </li>
                            ))}
                        </ul>
                    </li>

                    {links.filter(([, to]) => to !== '/' && to !== '/about').map(([label, to]) => (
                        <li key={to}>
                            <NavLink to={to} onClick={closeDrawer} className={({ isActive }) => isActive ? 'drawer-link active' : 'drawer-link'}>
                                {label}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                {/* Drawer footer */}
                <div className="drawer-footer">
                    <NavLink className="button button-primary w-100 justify-content-center" to="/contact" onClick={closeDrawer}>
                        Apply now <span aria-hidden="true">↗</span>
                    </NavLink>
                    <div className="drawer-contacts">
                        <a href="tel:+919888891465">📞 9888891465</a>
                        <a href="mailto:help@krotramicroservices.com">✉ help@krotramicroservices.com</a>
                    </div>
                </div>
            </nav>
        </header>
    );
}
