import { Link } from 'react-router-dom';
import weddingImage from '../../assets/hero/wedding-loan-photo.jpg';
import businessImage from '../../assets/home/service-business.png';
import homeImage from '../../assets/home/home-card.png';
import educationImage from '../../assets/home/service-education.png';
import agricultureImage from '../../assets/home/service-rural.jpg';
import womenImage from '../../assets/home/review-deepika.jpg';
import '../../styles/services-page.css';

const products = [
  ['Wedding Loan', weddingImage, 'Plan your special day with flexible financial support.', '♡'],
  ['Business Loan', businessImage, 'Grow your business with working capital and expansion support.', '▣'],
  ['Home Loan', homeImage, 'Financial support to build, buy or renovate your home.', '⌂'],
  ['Education Loan', educationImage, 'Support for quality education, skill development and a brighter future.', '▤'],
  ['Agriculture Loan', agricultureImage, 'Financial support for farming, allied activities and rural livelihoods.', '⌁'],
  ['Women Empowerment Loan', womenImage, 'Enable women to start, grow and manage their own businesses.', '♧'],
];

const processSteps = [
  ['1', 'Apply Online', 'Share basic details', '▤'],
  ['2', 'Verification', 'Quick and secure review', '♙'],
  ['3', 'Approval', 'Get approval with clear terms', '✓'],
  ['4', 'Disbursement', 'Receive funds in your account', '♨'],
];

const highlights = [
  ['ϟ', 'Simple Process', 'Hassle-free application'],
  ['♢', 'Transparent Terms', 'Clear and fair conditions'],
  ['▦', 'Flexible Repayment', 'Weekly / Monthly options'],
  ['◉', 'Dedicated Support', 'Guidance at every step'],
];

export default function ServicesPage() {
  return (
    <main className="services-design">
      <section className="services-hero" aria-labelledby="services-title">
        <div className="services-container services-hero-inner">
          <div className="services-hero-copy">
            <span className="services-pill">Our Services</span>
            <h1 id="services-title">Our Services<br /><span>Financial Solutions for</span><strong>Your Every Need</strong></h1>
            <p>A range of responsible and flexible financial products designed to support individuals, families, women and small businesses.</p>
            <div className="services-actions">
              <Link className="services-button services-button-primary" to="/contact">Loan Enquiry <span aria-hidden="true">→</span></Link>
              <Link className="services-button services-button-secondary" to="/loan-products">Compare Loans</Link>
            </div>
          </div>
          <div className="services-hero-image-wrap"><img src={weddingImage} alt="Couple planning their future together" /></div>
        </div>
      </section>

      <section className="services-highlights" aria-label="Our service benefits"><div className="services-container services-highlights-grid">
        {highlights.map(([icon, title, copy]) => <article className="services-highlight" key={title}><span className="services-highlight-icon" aria-hidden="true">{icon}</span><span><strong>{title}</strong><small>{copy}</small></span></article>)}
      </div></section>

      <section className="services-products" aria-labelledby="services-products-title"><div className="services-container">
        <div className="services-section-heading"><div><p className="services-eyebrow">Our Loan Products</p><h2 id="services-products-title">Choose the Right Financial Support for You</h2></div><Link className="services-view-link" to="/loan-products">View All Services <span aria-hidden="true">→</span></Link></div>
        <div className="services-product-grid">{products.map(([title, image, copy, icon]) => <article className="services-product-card" key={title}><img src={image} alt="" /><div className="services-product-body"><span className="services-product-icon" aria-hidden="true">{icon}</span><h3>{title}</h3><p>{copy}</p><Link to="/apply-loan">Apply Now <span aria-hidden="true">→</span></Link></div></article>)}</div>
      </div></section>

      <section className="services-process" aria-labelledby="services-process-title"><div className="services-container services-process-inner">
        <div className="services-process-intro"><p className="services-eyebrow">How It Works</p><h2 id="services-process-title">How Our Services Work</h2><p>A simple, transparent and quick process to get financial support.</p></div>
        <div className="services-process-grid">{processSteps.map(([number, title, copy, icon], index) => <div className="services-process-step" key={number}><span className="services-step-icon" aria-hidden="true">{icon}</span><strong>{number}. {title}</strong><small>{copy}</small>{index < processSteps.length - 1 && <b aria-hidden="true">→</b>}</div>)}</div>
      </div></section>

      <section className="services-trust" aria-label="Krotra commitments"><div className="services-container services-trust-grid">
        <div><b>▣</b><span><strong>Flexible Tenure</strong><small>As per your need</small></span></div><div><b>%</b><span><strong>Competitive Terms</strong><small>Fair and transparent</small></span></div><div><b>✓</b><span><strong>Responsible Lending</strong><small>Customer first approach</small></span></div><div><b>▮</b><span><strong>Community Focused</strong><small>Support for real growth</small></span></div>
      </div></section>

      <section className="services-cta services-container"><div className="services-cta-icon" aria-hidden="true">♧</div><div><h2>Ready to Get Financial Support?</h2><p>Tell us your requirement and our team will guide you with the right option.</p></div><Link className="services-button services-button-gold" to="/contact">Loan Enquiry <span aria-hidden="true">→</span></Link></section>
    </main>
  );
}
