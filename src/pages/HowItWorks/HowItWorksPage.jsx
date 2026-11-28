import { Link } from 'react-router-dom';
import ContentPage from '../../components/ContentPage.jsx';

const steps = [
  ['01', 'Explore the information', 'Review the service and product information currently published on this website. Categories shown are examples, not live offers.'],
  ['02', 'Contact the team', 'Call or email Krotra with general questions. Please do not send identity documents or bank details.'],
  ['03', 'Wait for confirmed details', 'If a service becomes available, the provider, process, costs and requirements will be explained before you decide whether to continue.'],
];

export default function HowItWorksPage() {
  return (
    <ContentPage eyebrow="The process" title="Clear steps, from the start." intro="We want the path forward to be easy to understand. Here is what you can do on this website today, and what to expect if services are introduced in future.">
      <div className="content-banner"><span className="banner-mark">i</span><div><p className="eyebrow">For now</p><h2>This site is informational. Online applications are not open.</h2><p>Contacting Krotra does not submit a loan application or trigger a credit check.</p></div></div>
      <div className="process-list">{steps.map(([number, title, copy]) => <article className="process-step" key={number}><span className="process-number">{number}</span><div><h2>{title}</h2><p>{copy}</p></div><span className="process-check" aria-hidden="true">✓</span></article>)}</div>
      <section className="content-note"><span className="note-icon">i</span><div><h3>Before agreeing to any finance</h3><p>Read the provider’s documents carefully. Make sure you understand the interest, fees, repayment dates, total repayment amount and what happens if a payment is late.</p><Link className="inline-link" to="/loan-products">Explore example finance categories <span aria-hidden="true">→</span></Link></div></section>
      <div className="content-cta"><div><p className="eyebrow">Questions about Krotra?</p><h2>We’re happy to hear from you.</h2></div><Link className="button button-primary" to="/contact">Get in touch <span aria-hidden="true">↗</span></Link></div>
    </ContentPage>
  );
}
