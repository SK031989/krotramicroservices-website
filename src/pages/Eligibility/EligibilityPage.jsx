import { Link } from 'react-router-dom';
import teamImage from '../../assets/about/team.webp';
import supportWoman from '../../assets/home/support-woman.webp';
import '../../styles/eligibility-page.css';

const criteria = [
  {
    title: 'Age',
    description: 'Age requirements vary depending on the lender and type of loan.',
    icon: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
  },
  {
    title: 'Income',
    description: 'A regular income may be considered, whether salaried or self-employed.',
    icon: 'M3 7h18v13H3zM7 7V4h10v3M3 12h18M10 12v2h4v-2',
  },
  {
    title: 'Credit Profile',
    description: 'A lender may review your credit history during its assessment.',
    icon: 'M3 14a9 9 0 1 1 18 0M5 14h14M12 14l4-5',
  },
  {
    title: 'Residence',
    description: 'Proof of a current residential address may be requested.',
    icon: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM12 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  },
];

const documents = [
  ['Identity Proof', 'Aadhaar, PAN, Voter ID, etc.'],
  ['Address Proof', 'Aadhaar, utility bill, rent agreement, etc.'],
  ['Income Proof', 'Salary slip, bank statement, ITR, etc.'],
  ['Photograph', 'Recent passport-size photo.'],
  ['Additional Documents', 'As required for the loan type and lender.'],
];

const steps = [
  ['Check Eligibility', 'Review the basic criteria and required documents.', 'M4 4h16v16H4zM8 8h2m3 0h5M8 12h2m3 0h5M8 16h2m3 0h5'],
  ['Share Details', 'Share information through the lender’s secure process.', 'M12 16V4m0 0L7 9m5-5 5 5M5 15v4h14v-4'],
  ['Review by Lender', 'The lender assesses details and next steps.', 'M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14ZM16 16l5 5'],
  ['Get Updates', 'Stay informed about progress and next actions.', 'M20 6 9 17l-5-5'],
];

export default function EligibilityPage() {
  return (
    <main className="eligibility-page">
      <section className="eligibility-hero responsive-banner-hero">
        <div className="container eligibility-hero-inner">
          <nav className="eligibility-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Eligibility</span>
          </nav>

          <div className="eligibility-hero-copy">
            <p className="eligibility-pill">Eligibility</p>
            <h1>Check Your Eligibility <span>with Krotra</span></h1>
            <p className="eligibility-hero-intro">
              Review key eligibility considerations, required documents and the simple process before you proceed with a loan inquiry.
            </p>
            <span className="eligibility-title-accent" aria-hidden="true" />
            <div className="eligibility-hero-actions">
              <a className="eligibility-button eligibility-button-primary" href="#eligibility-criteria">
                Check Eligibility <span aria-hidden="true">›</span>
              </a>
              <Link className="eligibility-button eligibility-button-secondary" to="/contact">
                Contact Us <span aria-hidden="true">›</span>
              </Link>
            </div>
          </div>

          <div className="eligibility-hero-art">
            <img decoding="async" src={teamImage} alt="People reviewing information together on a laptop" />
            <div className="eligibility-hero-checklist" aria-hidden="true">
              <span><b>✓</b> Basic Criteria</span>
              <span><b>✓</b> Documents</span>
              <span><b>✓</b> Next Steps</span>
            </div>
          </div>
        </div>
      </section>

      <section className="eligibility-criteria-section" id="eligibility-criteria">
        <div className="container">
          <div className="eligibility-section-heading">
            <p className="eligibility-eyebrow">Eligibility Criteria</p>
            <h2><span>General Eligibility Requirements</span></h2>
            <p>Eligibility may vary based on the type of loan, lender and other factors.</p>
          </div>
          <div className="eligibility-criteria-grid">
            {criteria.map((criterion) => (
              <article className="eligibility-criteria-card" key={criterion.title}>
                <span className="eligibility-icon-circle" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d={criterion.icon} /></svg>
                </span>
                <div>
                  <h3>{criterion.title}</h3>
                  <p>{criterion.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="eligibility-documents-section">
        <div className="container">
          <div className="eligibility-documents-panel">
            <div className="eligibility-documents-copy">
              <p className="eligibility-eyebrow">Documentation</p>
              <h2>Required<br />Documents</h2>
              <p>Keep these common documents ready to make the process smoother.</p>
            </div>
            <div className="eligibility-document-art" aria-hidden="true">
              <svg viewBox="0 0 250 190">
                <path className="document-leaf" d="M37 145C13 111 25 78 54 62c5 31-1 57-17 83Zm15 10c3-34 25-58 52-59-5 32-22 52-52 59Zm-23 4c-9-28-2-50 17-64" />
                <g transform="rotate(-6 105 81)">
                  <rect x="64" y="24" width="93" height="122" rx="8" className="document-sheet" />
                  <rect x="77" y="38" width="29" height="28" rx="5" className="document-photo" />
                  <path d="M114 43h28M114 53h21M78 80h61M78 91h53M78 102h45" className="document-lines" />
                  <path d="m79 120 6 6 11-13" className="document-check" />
                </g>
                <g transform="rotate(7 159 99)">
                  <rect x="132" y="42" width="71" height="100" rx="8" className="document-clipboard" />
                  <rect x="151" y="35" width="34" height="14" rx="5" className="document-clip" />
                  <path d="m145 68 5 5 9-10m-14 26 5 5 9-10m-14 26 5 5 9-10" className="document-check" />
                  <path d="M166 70h23m-23 26h23m-23 26h23" className="document-lines" />
                </g>
                <path className="document-folder" d="m42 135 45 4 13-13h72l17 15-11 34H44l-9-26a10 10 0 0 1 7-14Z" />
              </svg>
            </div>
            <ul className="eligibility-document-list">
              {documents.map(([title, detail]) => (
                <li key={title}>
                  <span aria-hidden="true">✓</span>
                  <p><strong>{title}</strong> ({detail})</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="eligibility-process-section">
        <div className="container">
          <div className="eligibility-section-heading">
            <p className="eligibility-eyebrow">How It Works</p>
            <h2>A Simple &amp; Clear Process</h2>
            <p>Follow a few easy steps to move forward.</p>
          </div>
          <ol className="eligibility-process-list">
            {steps.map(([title, detail, icon], index) => (
              <li className="eligibility-process-step" key={title}>
                <span className="eligibility-icon-circle" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d={icon} /></svg>
                </span>
                <div>
                  <h3>{index + 1}. {title}</h3>
                  <p>{detail}</p>
                </div>
                {index < steps.length - 1 && <span className="eligibility-process-arrow" aria-hidden="true">→</span>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="eligibility-note-section">
        <div className="container">
          <div className="eligibility-note">
            <span className="eligibility-note-icon" aria-hidden="true">i</span>
            <p><strong>Please Note:</strong> The eligibility information here is general in nature. Final eligibility and loan terms are confirmed by the lender during its application process.</p>
          </div>
        </div>
      </section>

      <section className="eligibility-contact-section">
        <div className="container">
          <div className="eligibility-contact-panel">
            <div className="eligibility-contact-copy">
              <p className="eligibility-eyebrow">Need a little help?</p>
              <h2><span>Still Have Questions<br />About Eligibility?</span></h2>  
              <p>Our team is here to guide you with the right information and next steps.</p>
            </div>
            <div className="eligibility-contact-details">
              <a href="tel:+917051010122">
                <span aria-hidden="true">☎</span>
                <span><strong>Call Us</strong><br />+91 7051010122</span>
              </a>
              <a href="tel:+919055710122">
                <span aria-hidden="true">☎</span>
                <span><strong>Call Us</strong><br />+91 9055710122</span>
              </a>
              <a href="mailto:help@krotramicroservices.com">
                <span aria-hidden="true">✉</span>
                <span><strong>Email Us</strong><br />help@krotramicroservices.com</span>
              </a>
              <Link className="eligibility-contact-button" to="/contact">Contact Krotra <span aria-hidden="true">›</span></Link>
            </div>
            <img loading="lazy" decoding="async" className="eligibility-contact-image" src={supportWoman} alt="" />
          </div>
        </div>
      </section>
    </main>
  );
}
