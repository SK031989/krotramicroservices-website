import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import krotraLightLogo from '../../assets/logo/krotra-horizontal-light.png';
import krotraDarkLogo from '../../assets/logo/krotra-horizontal-dark.png';
import krotraMark from '../../assets/logo/krotra-mark.svg';
import '../../styles/header.css';

const portalUrl = import.meta.env.VITE_PORTAL_URL || '/login';

const serviceItems = [
    ['Business Loan', '/business-loan'],
    ['Home Loan', '/home-loan'],
    ['Personal Loan', '/personal-loan'],
    ['Car/Bike Loan', '/vehicle-loan'],
    ['Wedding Loan', '/wedding-loan'],
    ['Education Loan', '/education-loan'],
    ['Agriculture Loan', '/agriculture-loan'],
    ['Women Loan', '/women-loan'],
];

const links = [
    ['Home', '/'],
    ['About', '/about'],
    ['Services', '/services'],
    ['Blog', '/blog'],
    ['Loan', '/loan'],
    ['Contact', '/contact'],
];

export default function Header() {
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);
    const [servicesOpen, setServicesOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const drawerRef = useRef(null);
    const desktopServicesRef = useRef(null);
    const mobileServicesRef = useRef(null);

    useEffect(() => {
        if (!servicesOpen) return;

        const services = menuOpen ? mobileServicesRef : desktopServicesRef;
        function handleOutsideClick(event) {
            if (!services.current?.contains(event.target)) {
                setServicesOpen(false);
            }
        }

        document.addEventListener('click', handleOutsideClick, true);
        return () => document.removeEventListener('click', handleOutsideClick, true);
    }, [servicesOpen, menuOpen]);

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
        setServicesOpen(false);
    }, [location.pathname]);

    const brandLogo = theme === 'dark' ? krotraDarkLogo : krotraLightLogo;
    const closeDrawer = () => { setMenuOpen(false); setServicesOpen(false); };

    return (
        <header className={`site-header-wrap${scrolled ? ' scrolled' : ''}`}>
            {/* ── Top bar ─────────────────────────────── */}
            <div className={`top-bar  py-md-0${scrolled ? ' top-bar-hidden' : ''}`}>
                <div className='container'>
                    <div className="top-bar-inner d-flex flex-wrap align-items-center justify-content-between gap-2">
                        <div className="top-bar-contact d-flex flex-wrap align-items-center w-auto">
                            <a href="tel:+917051010122" className="d-inline-flex align-items-center gap-2 text-decoration-none">
                                <i className="bi bi-telephone" aria-hidden="true" />
                                <span>+91 7051010122</span>
                            </a>
                            <a href="mailto:help@krotramicroservices.com" className="d-inline-flex align-items-center gap-2 text-decoration-none">
                                <i className="bi bi-envelope" aria-hidden="true" />
                                <span>help@krotramicroservices.com</span>
                            </a>
                        </div>
                        <div className="top-bar-tools ms-0">
                            <button
                                className="theme-toggle"
                                type="button"
                                onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                                title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                            >
                                <i className={`bi ${theme === 'light' ? 'bi-moon' : 'bi-sun'}`} aria-hidden="true" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Navbar ──────────────────────────────── */}
            <div className="site-header-navbar">
                <nav className="navbar py-2" aria-label="Main navigation">
                    <div className="container">
                        {/* Logo */}
                        <NavLink className="my-brand d-inline-flex align-items-center gap-2 m-0 text-decoration-none" to="/" aria-label="Krotra home">
                            <img
                                className="brand-logo brand-logo-full w-100 h-100 object-fit-contain"
                                src={brandLogo}
                                alt="Krotra Micro Service Foundation"
                            />
                            <img className="brand-logo brand-logo-mark" src={krotraMark} alt="Krotra" />
                        </NavLink>

                        {/* Desktop nav links — hidden on mobile */}
                        <div className="d-none d-lg-flex align-items-center gap-3 mx-auto">
                            <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink>
                            <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>About</NavLink>

                            {/* Features dropdown — desktop only */}
                            <div className={`features-dropdown${servicesOpen ? ' open' : ''}`} ref={desktopServicesRef}>
                                <button
                                    type="button"
                                    className="nav-link features-toggle d-inline-flex align-items-center gap-1"
                                    onClick={() => setServicesOpen((open) => !open)}
                                    aria-expanded={servicesOpen}
                                >
                                    Services
                                    <i className="bi bi-chevron-down features-caret" aria-hidden="true" />
                                </button>
                                <ul className={`features-menu${servicesOpen ? ' show' : ''}`}>
                                    {serviceItems.map(([label, to]) => (
                                        <li key={label}><NavLink to={to} className="features-menu-link" onClick={() => setServicesOpen(false)}>{label}</NavLink></li>
                                    ))}
                                </ul>
                            </div>
                            <NavLink to="/emi-calculator" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>EMI Calculator</NavLink>
                            {/*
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
                            </div> */}

                            {links.filter(([, to]) => !['/', '/about', '/services'].includes(to)).map(([label, to]) => (
                                <NavLink key={to} to={to} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                                    {label}
                                </NavLink>
                            ))}
                        </div>

                        {/* Account and theme actions */}
                        <div className="header-controls d-flex align-items-center gap-2 ms-auto">
                            <div className="header-actions d-flex align-items-center gap-2">
                                <NavLink className="button button-secondary header-apply" to="/apply-loan">
                                    Apply Loan
                                </NavLink>
                                <a className="button button-primary header-login" href={portalUrl}>
                                    Login <i className="bi bi-arrow-up-right" aria-hidden="true" />
                                </a>
                            </div>

                            {/* Hamburger — mobile and tablet */}
                            <button
                                className="drawer-toggle d-flex d-lg-none"
                                type="button"
                                aria-controls="mobile-drawer"
                                aria-expanded={menuOpen}
                                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                                onClick={() => setMenuOpen((o) => !o)}
                            >
                                <span /><span /><span />
                            </button>
                        </div>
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
                        <img className="drawer-brand-logo drawer-brand-logo-full" src={brandLogo} alt="Krotra Micro Service Foundation" />
                        <img className="drawer-brand-logo drawer-brand-logo-mark" src={krotraMark} alt="Krotra" />
                    </NavLink>
                    <button className="drawer-close" type="button" onClick={closeDrawer} aria-label="Close menu">
                        <i className="bi bi-x-lg" aria-hidden="true" />
                    </button>
                </div>

                {/* Drawer links */}
                <ul className="drawer-nav">
                    <li><NavLink to="/" onClick={closeDrawer} className={({ isActive }) => isActive ? 'drawer-link active' : 'drawer-link'}>Home</NavLink></li>
                    <li><NavLink to="/about" onClick={closeDrawer} className={({ isActive }) => isActive ? 'drawer-link active' : 'drawer-link'}>About</NavLink></li>

                    <li className="drawer-accordion" ref={mobileServicesRef}>
                        <button
                            type="button"
                            className={`drawer-link drawer-accordion-toggle${servicesOpen ? ' open' : ''}`}
                            onClick={() => setServicesOpen((open) => !open)}
                            aria-expanded={servicesOpen}
                        >
                            Services
                            <svg className="features-caret" viewBox="0 0 10 6" width="10" height="6" aria-hidden="true">
                                <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                            </svg>
                        </button>
                        <ul className={`drawer-sub${servicesOpen ? ' open' : ''}`}>
                            {serviceItems.map(([label, to]) => <li key={label}><NavLink to={to} className="drawer-sub-link" onClick={closeDrawer}>{label}</NavLink></li>)}
                        </ul>
                    </li>

                    <li><NavLink to="/emi-calculator" onClick={closeDrawer} className={({ isActive }) => isActive ? 'drawer-link active' : 'drawer-link'}>EMI Calculator</NavLink></li>

                    {links.filter(([, to]) => !['/', '/about', '/services'].includes(to)).map(([label, to]) => (
                        <li key={to}>
                            <NavLink to={to} onClick={closeDrawer} className={({ isActive }) => isActive ? 'drawer-link active' : 'drawer-link'}>
                                {label}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                {/* Drawer footer */}
                <div className="drawer-footer">
                    <div className="drawer-contacts">
                        <a href="tel:+917051010122">📞 +91 7051010122</a>
                        <a href="mailto:help@krotramicroservices.com">✉ help@krotramicroservices.com</a>
                    </div>
                </div>
            </nav>
        </header>
    );
}
