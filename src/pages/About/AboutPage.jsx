import { Link } from 'react-router-dom';
import ContentPage from '../../components/ContentPage.jsx';

const principles = [
  ['Clarity before commitment', 'People should be able to understand the important details before deciding what to do next.'],
  ['Responsible by design', 'Financial products and customer journeys need the right operating, legal and compliance foundations.'],
  ['Technology with a human touch', 'Digital tools should make information easier to reach and support easier to find.'],
];

export default function AboutPage() {
  return (
    <ContentPage eyebrow="About Krotra" title="A clearer way to take the next step." intro="Krotra Micro Service Foundation is developing a digital platform to make financial information and customer journeys easier to navigate.">
      <section className="content-panel content-panel-lead"><div className="panel-symbol">✳</div><div><p className="eyebrow">Where we are today</p><h2>Building carefully, with people in mind.</h2><p>Krotra’s public website and portal are early parts of a larger platform. The business model, products and partner responsibilities are still being established. We’ll publish clear details as they are confirmed.</p></div></section>
      <section className="content-section"><div className="content-section-heading"><p className="eyebrow">What guides us</p><h2>Good finance starts with good information.</h2></div><div className="content-card-grid three">{principles.map(([title, copy], index) => <article className="content-card" key={title}><span className="content-card-index">0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
      <section className="content-note"><span className="note-icon">i</span><div><h3>Our role and any future providers</h3><p>Krotra’s permitted role and any regulated lender or service partner must be confirmed before lending services are offered. This site does not represent that Krotra currently provides credit or makes lending decisions.</p></div></section>
      <div className="content-cta"><div><p className="eyebrow">Have a question?</p><h2>We’re easy to reach.</h2></div><Link className="button button-primary" to="/contact">Contact Krotra <span aria-hidden="true">↗</span></Link></div>
    </ContentPage>
  );
}
