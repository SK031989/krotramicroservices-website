import { Link } from 'react-router-dom';
import ContentPage from '../../components/ContentPage.jsx';

const categories = [
  ['Personal finance', 'Funding for personal needs and planned purchases.'],
  ['Vehicle finance', 'Finance for a car or another eligible vehicle.'],
  ['Debt consolidation', 'A possible way to combine existing borrowing into one facility.'],
  ['Home projects', 'Finance for repairs, upgrades or other home improvements.'],
];

export default function LoanProductsPage() {
  return (
    <ContentPage eyebrow="Loan information" title="Explore the possibilities." intro="Different needs call for different kinds of finance. These categories are examples to help explain what the platform is being designed to support.">
      <div className="content-banner"><span className="banner-mark">✳</span><div><p className="eyebrow">Please note</p><h2>These are areas under consideration, not available loan offers.</h2><p>No loan products, rates, fees, limits, terms or lenders have been confirmed for application through this website.</p></div></div>
      <section className="content-section"><div className="content-section-heading"><p className="eyebrow">Examples of finance needs</p><h2>Start with what you’re looking for.</h2></div><div className="content-card-grid two">{categories.map(([title, copy], index) => <article className="content-card product-card" key={title}><span className="product-card-icon" aria-hidden="true">{['↗', '⌁', '↻', '⌂'][index]}</span><div><h3>{title}</h3><p>{copy}</p></div><span className="product-card-arrow" aria-hidden="true">↗</span></article>)}</div></section>
      <section className="content-note"><span className="note-icon">i</span><div><h3>Compare the full cost before borrowing</h3><p>When products become available, check the lender, interest rate, fees, repayment schedule, total amount repayable and any conditions. Only proceed when you understand the offer and can manage the repayments.</p><Link className="inline-link" to="/eligibility">Read about eligibility <span aria-hidden="true">→</span></Link></div></section>
      <div className="content-cta"><div><p className="eyebrow">Stay up to date</p><h2>Ask us what’s available.</h2></div><Link className="button button-primary" to="/contact">Contact Krotra <span aria-hidden="true">↗</span></Link></div>
    </ContentPage>
  );
}
