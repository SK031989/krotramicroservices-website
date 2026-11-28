import { Link } from 'react-router-dom';
import ContentPage from '../../components/ContentPage.jsx';

const services = [
  ['Public information', 'A place to learn about Krotra’s developing platform and find current contact details.'],
  ['Customer enquiries', 'A contact form that securely sends general enquiries to Krotra for follow-up, plus direct phone and email links.'],
  ['Digital customer journeys', 'Customer and staff portals are in development. Account access and application workflows are not available yet.'],
];

export default function ServicesPage() {
  return (
    <ContentPage eyebrow="What we do" title="A digital platform in development." intro="Krotra is building the foundations for a clear, secure way to explore financial services. Here’s what this website can help you with right now.">
      <div className="content-card-grid three">{services.map(([title, copy], index) => <article className="content-card service-card" key={title}><span className="content-card-index">0{index + 1}</span><h2>{title}</h2><p>{copy}</p></article>)}</div>
      <section className="content-note"><span className="note-icon">i</span><div><h3>What you can do here</h3><p>Read general information and contact the team. This website does not accept credit applications, verify identity, collect repayments or arrange a loan at this time.</p></div></section>
      <div className="content-cta"><div><p className="eyebrow">Explore the information</p><h2>See what’s being planned.</h2></div><Link className="button button-primary" to="/loan-products">View loan information <span aria-hidden="true">→</span></Link></div>
    </ContentPage>
  );
}
