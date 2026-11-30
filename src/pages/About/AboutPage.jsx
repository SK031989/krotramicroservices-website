import { Link } from 'react-router-dom';
import facilityImage from '../../assets/about/facility.png';
import teamImage from '../../assets/about/team.png';
import supportWomanImage from '../../assets/home/support-woman.png';
import '../../styles/about-page.css';

const storyHighlights = [
  { icon: 'people', title: 'People First', secondLine: 'Approach' },
  { icon: 'shield', title: 'Transparent', secondLine: 'Information' },
  { icon: 'chart', title: 'Growing', secondLine: 'Network' },
];

const values = [
  {
    icon: 'target',
    title: 'Our Mission',
    copy: 'To simplify access to financial services through technology, guidance and a customer-focused approach.',
    tone: 'mission',
  },
  {
    icon: 'eye',
    title: 'Our Vision',
    copy: 'To be a reliable and preferred digital platform for financial solutions across individuals and businesses.',
    tone: 'vision',
  },
  {
    icon: 'gem',
    title: 'Our Values',
    copy: 'Trust, transparency, customer care and responsible financial guidance in everything we do.',
    tone: 'values',
  },
];

const impact = [
  { icon: 'people', number: '10,000+', label: 'Customers Guided' },
  { icon: 'handshake', number: '15+', label: 'Financial Partners' },
  { icon: 'settings', number: '50+', label: 'Service Options' },
  { icon: 'calendar', number: '5+', label: 'Years of Experience' },
];

const benefits = [
  { icon: 'bolt', title: 'Simple & Guided Process', copy: 'Easy-to-understand steps from start to finish.' },
  { icon: 'layers', title: 'Wide Range of Options', copy: 'Multiple financial solutions for different needs.' },
  { icon: 'headset', title: 'Support When You Need It', copy: 'Responsive and helpful customer support.' },
  { icon: 'shield', title: 'Trusted & Transparent', copy: 'Clear information for better decisions.' },
];

const icons = {
  people: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
  chart: <><path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-5 5" /><path d="M15 9h4v4" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /><path d="m16 8 4-4" /></>,
  eye: <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
  gem: <><path d="M6 3h12l4 6-10 12L2 9l4-6Z" /><path d="m2 9 20 0M6 3l6 18 6-18M8 9l4-6 4 6" /></>,
  handshake: <><path d="m11 17 2 2a2 2 0 0 0 3-3l-3-3" /><path d="m14 14 2 2a2 2 0 0 0 3-3l-4-4-3-2-3 2-3-2-4 4a2 2 0 0 0 3 3l2-2" /><path d="m8 14 5 5a2 2 0 0 1-3 3l-4-4" /><path d="m16 8 2-2 4 4-2 2" /><path d="m8 8-2-2-4 4 2 2" /></>,
  settings: <><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.7-1.4-2.4 1.4-1.1a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.7 1.4 2.4-1.4 1.1a8 8 0 0 1 0 2Z" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18M8 15h.01M12 15h.01M16 15h.01M8 18h.01M12 18h.01" /></>,
  bolt: <><path d="m13 2-3 9h7L8 22l3-9H4l9-11Z" /></>,
  layers: <><path d="m12 2 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 17l9 5 9-5" /></>,
  headset: <><path d="M3 14v-3a9 9 0 0 1 18 0v3" /><path d="M5 14h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2ZM17 14h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2Z" /></>,
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-hero" aria-labelledby="about-title">
        <img className="about-hero-image" src={facilityImage} alt="Krotra Micro Service Foundation office building" />
        <div className="container about-container about-hero-content">
          <nav className="about-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span aria-hidden="true">/</span><span>About Us</span>
          </nav>
          <div className="about-hero-copy">
            <p className="about-pill">About Us</p>
            <h1 id="about-title">Know More<br />About <span>Krotra</span></h1>
            <p>A trusted digital platform that helps individuals and businesses find suitable financial solutions with clarity and confidence.</p>
            <span className="about-title-accent" aria-hidden="true" />
          </div>
        </div>
      </section>

      <div className="container about-container about-content">
        <section className="about-story" aria-labelledby="about-story-title">
          <div className="about-story-visual">
            <img src={teamImage} alt="Krotra team members discussing financial solutions together" />
          </div>
          <div className="about-story-copy">
            <p className="about-kicker">Our Story</p>
            <h2 id="about-story-title">Building Financial Access for Everyone</h2>
            <p className="about-story-description">Krotra Micro Service Foundation is a technology-driven platform dedicated to making financial information, services and options more accessible. We help individuals, families and businesses make informed and confident financial decisions.</p>
            <ul className="about-highlights">
              {storyHighlights.map((item) => (
                <li key={item.title}>
                  <Icon name={item.icon} />
                  <span>{item.title}<br />{item.secondLine}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="about-values" aria-label="Our mission, vision and values">
          {values.map((item) => (
            <article className={`about-value-card about-value-${item.tone}`} key={item.title}>
              <span className="about-card-icon"><Icon name={item.icon} /></span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </section>

        <section className="about-impact" aria-labelledby="about-impact-title">
          <div className="about-impact-heading">
            <p className="about-kicker">Our Impact</p>
            <h2 id="about-impact-title">Our Journey<br />in Numbers</h2>
          </div>
          {impact.map((item) => (
            <div className="about-impact-item" key={item.label}>
              <Icon name={item.icon} />
              <strong>{item.number}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </section>

        <section className="about-benefits" aria-labelledby="about-benefits-title">
          <p className="about-kicker">Why Choose Krotra</p>
          <h2 id="about-benefits-title">A Partner You Can Rely On</h2>
          <div className="about-benefit-grid">
            {benefits.map((item) => (
              <article className="about-benefit" key={item.title}>
                <span className="about-benefit-icon"><Icon name={item.icon} /></span>
                <div><h3>{item.title}</h3><p>{item.copy}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-cta" aria-labelledby="about-cta-title">
          <div className="about-cta-copy">
            <h2 id="about-cta-title">Let’s Plan Your<br />Financial Journey Together.</h2>
            <Link className="about-cta-button" to="/contact">Get in Touch <span aria-hidden="true">›</span></Link>
          </div>
          <img src={supportWomanImage} alt="Krotra customer support representative" />
        </section>
      </div>
    </main>
  );
}
