import { Link } from 'react-router-dom';
import heroImage from '../../assets/hero/our-loan-mockup-hero.webp';
import weddingImage from '../../assets/hero/our-loan-mockup-wedding.webp';
import businessImage from '../../assets/hero/our-loan-mockup-business.webp';
import homeImage from '../../assets/hero/our-loan-mockup-home.webp';
import educationImage from '../../assets/hero/our-loan-mockup-education.webp';
import agricultureImage from '../../assets/hero/our-loan-mockup-agriculture.webp';
import womenImage from '../../assets/hero/our-loan-mockup-women.webp';
import '../../styles/services-page.css';

const products = [
  ['Wedding Loan', weddingImage, 'Plan your special day with flexible financial support.', 'bi-heart'],
  ['Business Loan', businessImage, 'Grow your business with working capital and expansion support.', 'bi-briefcase'],
  ['Home Loan', homeImage, 'Financial support to build, buy or renovate your home.', 'bi-house'],
  ['Education Loan', educationImage, 'Support for quality education, skill development and a brighter future.', 'bi-mortarboard'],
  ['Agriculture Loan', agricultureImage, 'Financial support for farming, allied activities and rural livelihoods.', 'bi-leaf'],
  ['Women Empowerment Loan', womenImage, 'Enable women to start, grow and manage their own businesses.', 'bi-people'],
];

const processSteps = [
  ['bi-pencil-square', 'Apply Online', 'Share basic details'],
  ['bi-people', 'Verification', 'Quick and secure verification'],
  ['bi-shield-check', 'Approval', 'Get approval with clear terms'],
  ['bi-cash-coin', 'Disbursement', 'Receive funds in your account'],
];

const highlights = [
  ['bi-lightning-charge', 'Simple Process', 'Hassle-free application'],
  ['bi-shield-check', 'Transparent Terms', 'Clear and fair conditions'],
  ['bi-database', 'Flexible Repayment', 'Weekly / Monthly options'],
  ['bi-headset', 'Dedicated Support', 'Guidance at every step'],
];

const commitments = [
  ['bi-calendar3', 'Flexible Tenure', 'As per your need'],
  ['bi-percent', 'Competitive Terms', 'Fair and transparent'],
  ['bi-shield-check', 'Responsible Lending', 'Customer first approach'],
  ['bi-bar-chart-fill', 'Community Focused', 'Support for real growth'],
];

export default function ServicesPage() {
  return (
    <main className="services-design">
      <section className="services-hero responsive-banner-hero" aria-labelledby="services-title">
        <img decoding="async" className="services-hero-art" src={heroImage} alt="Couple smiling as they look at a phone" fetchPriority="high" />
        <div className="container">
          <div className="services-hero-copy">
            <span className="services-pill">Our Loan</span>
            <h1 id="services-title">Our Loan</h1>
            <p className="services-hero-tagline">Financial Solutions for <strong>Your Every Need</strong></p>
            <p className="services-hero-description">A range of responsible and flexible financial products designed to support individuals, families, women and small businesses.</p>
            <div className="services-actions">
              <Link className="services-button services-button-primary" to="/contact">Loan Enquiry <Icon name="bi-arrow-right" /></Link>
              <Link className="services-button services-button-outline" to="/loan-products">Compare Loans</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="services-highlights" aria-label="Our service benefits">
        <div className="container">
          <FeatureList items={highlights} className="services-highlights-grid" />
        </div>
      </section>

      <section className="services-section" aria-labelledby="services-products-title">
        <div className="container">
          <div className="services-section-heading">
            <div>
              <p className="services-eyebrow">Our Loan Products</p>
              <h2 id="services-products-title">Choose the Right Financial Support for You</h2>
            </div>
            <Link className="services-button services-button-outline" to="/loan-products">View All Services <Icon name="bi-arrow-right" /></Link>
          </div>
          <div className="services-product-grid">
            {products.map(([title, image, copy, icon]) => (
              <article className="services-product-card" key={title}>
                <img decoding="async" src={image} alt="" loading="lazy" />
                <div className="services-product-body">
                  <Icon name={icon} />
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  <Link className="services-button services-button-tint" to="/apply-loan">Apply Now <Icon name="bi-arrow-right" /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-section" aria-labelledby="services-process-title">
        <div className="container">
          <div className="services-process">
            <div className="services-process-intro">
              <p className="services-eyebrow">How It Works</p>
              <h2 id="services-process-title">How Our Services Work</h2>
              <p>A simple, transparent and quick process to get financial support.</p>
            </div>
            <ol className="services-process-grid">
              {processSteps.map(([icon, title, copy], index) => (
                <li key={title}>
                  <Icon name={icon} />
                  <h3>{index + 1}. {title}</h3>
                  <p>{copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="services-section" aria-label="Krotra commitments">
        <div className="container">
          <FeatureList items={commitments} className="services-trust-grid" />
        </div>
      </section>

      <section className="services-section services-cta-section" aria-labelledby="services-cta-title">
        <div className="container">
          <div className="services-cta">
            <Icon name="bi-cash-coin" />
            <div>
              <h2 id="services-cta-title">Ready to Get Financial Support?</h2>
              <p>Tell us your requirement and our team will guide you with the right option.</p>
            </div>
            <Link className="services-button services-button-gold" to="/contact">Loan Enquiry <Icon name="bi-arrow-right" /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function FeatureList({ items, className }) {
  return (
    <ul className={className}>
      {items.map(([icon, title, copy]) => (
        <li key={title}><Icon name={icon} /><div><h3>{title}</h3><p>{copy}</p></div></li>
      ))}
    </ul>
  );
}

function Icon({ name }) {
  return <i className={`bi ${name}`} aria-hidden="true" />;
}
