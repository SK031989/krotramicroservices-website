import { Link } from 'react-router-dom';
import ContentPage from '../../components/ContentPage.jsx';

const notices = [
  ['Website information', 'This website provides general information about Krotra and its developing platform. It is not personal financial, legal or tax advice, and it is not an offer or recommendation to borrow.'],
  ['Illustrative calculator', 'The homepage calculator divides a chosen amount evenly across a chosen period. It excludes interest, fees and charges, so it is not a repayment quote or an offer of credit.'],
  ['Products and decisions', 'Product categories on this website are examples only. No loan products, rates, fees or terms are confirmed here. Any future credit decision would be made by the relevant lender under its own requirements.'],
  ['Enquiries and personal information', 'The contact form prepares a draft in your device’s email application; it does not send or store the message. You must review and send it from that application. Phone and email links also open your device’s calling or email application. Do not send passwords, identity documents, bank details or other sensitive information by email.'],
];

export default function LegalPage() {
  return (
    <ContentPage eyebrow="Important information" title="Clear information matters." intro="Please read these notes when using the Krotra public website. They explain the limits of the information currently available here.">
      <div className="legal-updated"><span className="status-dot" /> Current website information <span>•</span> Updated 28 November 2026</div>
      <div className="legal-sections">{notices.map(([title, copy], index) => <section className="legal-section" key={title}><span className="legal-index">0{index + 1}</span><div><h2>{title}</h2><p>{copy}</p></div></section>)}</div>
      <section className="content-note"><span className="note-icon">i</span><div><h3>Formal policies and product terms</h3><p>Full privacy information, terms and any product disclosures must be provided and reviewed before online applications or financial services become available through Krotra.</p></div></section>
      <div className="content-cta"><div><p className="eyebrow">Need clarification?</p><h2>Contact Krotra.</h2></div><Link className="button button-primary" to="/contact">Get in touch <span aria-hidden="true">↗</span></Link></div>
    </ContentPage>
  );
}
