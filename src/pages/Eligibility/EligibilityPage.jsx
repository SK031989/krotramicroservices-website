import { Link } from 'react-router-dom';
import ContentPage from '../../components/ContentPage.jsx';

const checks = [
  ['The lender', 'Check which organisation is providing the credit and who makes the lending decision.'],
  ['The requirements', 'Read the lender’s current eligibility rules and the documents it may ask you to provide.'],
  ['The repayments', 'Consider the complete cost and whether the repayments fit your budget over the full term.'],
];

export default function EligibilityPage() {
  return (
    <ContentPage eyebrow="Before you apply" title="Know what to check first." intro="Eligibility depends on the lender, product and information in an application. Krotra does not have confirmed eligibility rules to publish yet.">
      <section className="eligibility-status"><span className="status-dot" /><div><p className="eyebrow">Current status</p><h2>There is no eligibility check on this website.</h2><p>Using the calculator or contacting Krotra does not check your credit, create an application or guarantee approval.</p></div></section>
      <section className="content-section"><div className="content-section-heading"><p className="eyebrow">When offers are available</p><h2>Take time to review the details.</h2></div><div className="content-card-grid three">{checks.map(([title, copy], index) => <article className="content-card" key={title}><span className="content-card-index">0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
      <section className="content-note"><span className="note-icon">!</span><div><h3>Protect your personal information</h3><p>Do not email identity documents, bank details or other sensitive information to Krotra. If an application process becomes available, its secure submission steps will be explained first.</p></div></section>
      <div className="content-cta"><div><p className="eyebrow">Need more information?</p><h2>Ask us a question.</h2></div><Link className="button button-primary" to="/contact">Contact Krotra <span aria-hidden="true">↗</span></Link></div>
    </ContentPage>
  );
}
