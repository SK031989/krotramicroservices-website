import { Link } from 'react-router-dom';
import teamImage from '../../assets/about/team.png';
import supportWomanImage from '../../assets/home/support-woman.png';
import '../../styles/how-it-works-page.css';

const steps = [
  ['01', 'Check Eligibility', 'Review the provider’s criteria and make sure the product suits your circumstances.'],
  ['02', 'Submit Documents', 'Share the documents requested by the provider through its verified channel.'],
  ['03', 'Review & Approval', 'The provider reviews your information and confirms any decision and terms.'],
  ['04', 'Get Support', 'Ask questions and get help understanding the next steps before you decide.'],
];

export default function HowItWorksPage() {
  return (
    <main className="how-design">
      <section className="how-hero">
        <div className="how-hero-inner">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><span>How It Works</span></nav>
          <div className="how-hero-copy">
            <span className="how-title-pill">How It Works</span>
            <h1>How It Works</h1>
            <p>A simple, transparent step-by-step guide to help you understand the process and move closer to your financial goal.</p>
            <span className="how-title-rule" />
            <div className="how-hero-actions"><Link className="button button-primary" to="/contact">Talk to Our Team <span aria-hidden="true">›</span></Link><Link className="button button-secondary" to="/eligibility">Check Eligibility <span aria-hidden="true">›</span></Link></div>
          </div>
          <div className="how-hero-art">
            <img src={teamImage} alt="Krotra team reviewing information together" />
            <div className="how-checklist"><span><b aria-hidden="true">✓</b> Check Eligibility</span><span><b aria-hidden="true">✓</b> Submit Documents</span><span><b aria-hidden="true">✓</b> Review &amp; Approval</span><span><b aria-hidden="true">✓</b> Get Support</span></div>
          </div>
        </div>
      </section>

      
        <section className="how-process-section" aria-labelledby="how-process-title">
          <div className="container">
            <div className="how-process-inner">
                <p className="eyebrow">Our loan process</p>
                <h2 id="how-process-title">A Simple 4-Step Process</h2>
                <p className="how-section-intro">A general guide to the steps a finance provider may follow.</p>
                <div className="how-steps-grid">{steps.map(([number, title, copy], index) => <article className="how-step-card" key={number}><span className="how-step-number">{number}</span><span className={`how-step-icon how-step-icon-${index + 1}`} aria-hidden="true">{['⌕', '⇧', '▤', '↗'][index]}</span><h3>{title}</h3><p>{copy}</p>{index < steps.length - 1 && <span className="how-step-arrow" aria-hidden="true">→</span>}</article>)}</div>
                <p className="how-disclaimer"><strong>For now:</strong> This website is informational and online applications are not open. Contacting Krotra does not submit an application or trigger a credit check.</p>
              
            </div>
          </div>
          </section>  
         

        <section className="how-info-grid" aria-label="General eligibility criteria and document examples">
          <article className="how-info-panel how-eligibility-panel"><p className="eyebrow">Eligibility criteria</p><h2>Basic Eligibility</h2><p className="how-info-intro">General criteria may vary by loan type and lender.</p><ul><li><b aria-hidden="true">✓</b><span><strong>Age:</strong> Set by the finance provider.</span></li><li><b aria-hidden="true">✓</b><span><strong>Income:</strong> A regular source of income may be required.</span></li><li><b aria-hidden="true">✓</b><span><strong>Credit profile:</strong> Reviewed by the provider.</span></li><li><b aria-hidden="true">✓</b><span><strong>Residence:</strong> Valid address and residency proof may be requested.</span></li></ul><span className="how-panel-illustration" aria-hidden="true">✓</span></article>
          <article className="how-info-panel how-documents-panel"><p className="eyebrow">Required documents</p><h2>Keep These Ready</h2><p className="how-info-intro">Common examples; requirements differ by provider.</p><ul><li><b aria-hidden="true">✓</b><span><strong>Identity proof</strong> (Aadhaar, PAN, voter ID, etc.)</span></li><li><b aria-hidden="true">✓</b><span><strong>Address proof</strong> (Aadhaar, utility bill, rent agreement)</span></li><li><b aria-hidden="true">✓</b><span><strong>Income proof</strong> (salary slip, bank statement, ITR)</span></li><li><b aria-hidden="true">✓</b><span><strong>Photograph</strong> and any additional documents requested</span></li></ul><span className="how-panel-illustration" aria-hidden="true">▤</span></article>
        </section>

        <section className="how-loans-section" aria-labelledby="how-loans-title">
          <div className="how-loans-heading"><p className="eyebrow">Explore loan options</p><h2 id="how-loans-title">Find a Loan That Fits Your Need</h2><p>Browse illustrative categories and learn what to consider before making a decision.</p><Link className="how-loans-link" to="/loan-products">View loan options <span aria-hidden="true">›</span></Link></div>
          <div className="how-loan-types">{[['⌂', 'Vehicle Loan', 'For a car or bike purchase.'], ['⌂', 'Home Loan', 'For home purchase or renovation.'], ['▣', 'Business Loan', 'For business growth and working capital.'], ['↯', 'Personal Loan', 'For your personal financial needs.']].map(([icon, title, copy]) => <article className="how-loan-card" key={title}><span aria-hidden="true">{icon}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
        </section>

        <section className="how-contact-cta">
          <div className="how-cta-copy"><h2>Ready to Get Started?</h2><p>Contact our team with your questions and we’ll help you understand the information available.</p></div>
          <div className="how-cta-contact"><a href="tel:+919888891465"><span aria-hidden="true">☎</span><span><strong>Call Us</strong><small>9888891465</small></span></a><a href="mailto:help@krotramicroservices.com"><span aria-hidden="true">✉</span><span><strong>Email Us</strong><small>help@krotramicroservices.com</small></span></a><Link className="button button-gold" to="/contact">Contact Krotra <span aria-hidden="true">›</span></Link></div>
          <img src={supportWomanImage} alt="Krotra support team member" />
        </section>
     
    </main>
  );
}
