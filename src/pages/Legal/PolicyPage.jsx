import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import heroImage from '../../assets/about/about-hero-banner.webp';
import '../../styles/legal-page.css';
import '../../styles/policy-page.css';

const policies = {
  terms: {
    title: 'Terms & Conditions',
    eyebrow: 'Transparency & Trust',
    intro: 'Understand how to use the Krotra website, send enquiries and review financial information.',
    icon: 'bi-file-earmark-text',
    sections: [
      { id: 'website-purpose', title: 'About This Website', copy: 'This website provides information about Krotra Micro Service Foundation, our work and financial support options. You can use it to explore services, estimate repayments and contact our team.' },
      { id: 'enquiries', title: 'Enquiries & Applications', copy: 'Sending an enquiry or submitting a form does not guarantee loan approval, an interest rate or disbursement. Eligibility, documents, fees and repayment terms must be confirmed through the relevant lender process before you accept a financial arrangement.' },
      { id: 'estimates', title: 'Calculator Estimates', copy: 'EMI calculators provide illustrations based on the values you enter. Results are not a confirmed loan offer or repayment quotation. Check the repayment frequency, interest rate, total cost and applicable charges with the team.' },
      { id: 'responsible-use', title: 'Responsible Website Use', copy: 'Provide accurate information that you are authorised to share. Do not misuse the forms, impersonate another person or attempt to interfere with the website. Do not include passwords, PINs or OTPs in your messages.' },
      { id: 'external-links', title: 'External Links & Services', copy: 'Links to social media, maps and other external services take you to services with their own terms and privacy practices. Review those terms before using the service or sharing personal information.' },
      { id: 'changes', title: 'Updates & Questions', copy: 'Website information and these terms may be updated as services change. Review the current information before proceeding. Contact our team if you need clarification about these terms or a service listed on the website.' },
    ],
    relatedTitle: 'Read Our Privacy Policy', relatedPath: '/privacy-policy',
  },
  privacy: {
    title: 'Privacy Policy',
    eyebrow: 'Enquiries & Personal Information',
    intro: 'Learn about the information you share through this website and how to contact us about it.',
    icon: 'bi-shield-lock',
    sections: [
      { id: 'information', title: 'Information You Share', copy: 'When you send an enquiry or loan request, the website sends the details entered in the form to Krotra. These may include your name, phone number, email address, enquiry topic, loan purpose, requested amount, message and consent confirmation. Share only information relevant to your request.' },
      { id: 'use', title: 'How Your Enquiry Is Used', copy: 'The information you submit helps our team understand your request, respond to your questions and follow up using the contact details you provide. A website enquiry does not itself confirm a loan application, approval or credit check.' },
      { id: 'preferences', title: 'Language & Theme Preferences', copy: 'This website uses your browser’s local storage to remember your selected language and light or dark theme. You can change these preferences using the header controls or remove them by clearing this website’s browser storage.' },
      { id: 'third-parties', title: 'Maps, Links & External Services', copy: 'The Contact page includes an embedded Google Map. Loading the map can connect your browser to Google. Website fonts are also loaded from Google Fonts. Social media and other external links open services with their own privacy policies. Review the relevant provider’s policy when using those services.' },
      { id: 'safe-sharing', title: 'Share Information Carefully', copy: 'Do not enter passwords, PINs, OTPs or bank account credentials in enquiry messages. Before sending identity documents or financial records, ask our team to confirm the appropriate submission process and who will receive them.' },
      { id: 'privacy-contact', title: 'Questions About Your Information', copy: 'Contact us if you have questions about information you submitted, need to correct your contact details, or want to ask about access, sharing, retention or deletion. Tell us enough to identify your enquiry without sending sensitive documents in your initial message.' },
    ],
    relatedTitle: 'Read Our Terms & Conditions', relatedPath: '/terms-and-conditions',
  },
};

export default function PolicyPage({ type }) {
  const policy = policies[type];
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }, [type]);
  return (
    <main className="legal-page policy-page">
      <section className="legal-hero responsive-banner-hero" style={{ backgroundImage: `url(${heroImage})` }} aria-labelledby="policy-page-title">
        <div className="container"><div className="legal-hero-copy">
          <span className="legal-pill">{policy.eyebrow}</span>
          <h1 id="policy-page-title">{policy.title}</h1>
          <p>{policy.intro}</p>
          <a className="legal-button" href="#policy-content">Read This Policy <i className="bi bi-arrow-down" aria-hidden="true" /></a>
        </div></div>
      </section>

      <section className="policy-content-section" id="policy-content" aria-label={policy.title}>
        <div className="container"><div className="policy-layout">
          <aside className="policy-sidebar">
            <span className="legal-card-icon"><i className={`bi ${policy.icon}`} aria-hidden="true" /></span>
            <h2>On This Page</h2>
            <nav aria-label="Policy sections">{policy.sections.map((section, index) => <a key={section.id} href={`#${section.id}`}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{section.title}</a>)}</nav>
            <Link className="policy-related-link" to={policy.relatedPath}>{policy.relatedTitle}<i className="bi bi-arrow-right" aria-hidden="true" /></Link>
          </aside>
          <div className="policy-sections">
            {policy.sections.map((section, index) => <article className="policy-section" id={section.id} key={section.id}>
              <span className="policy-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <div><h2>{section.title}</h2><p>{section.copy}</p></div>
            </article>)}
          </div>
        </div></div>
      </section>

      <section className="legal-contact-section"><div className="container"><div className="legal-contact">
        <div><h2>Need Clarification?</h2><p>Contact our team about these policies or information you have shared.</p>
          <a href="mailto:help@krotramicroservices.com">help@krotramicroservices.com</a>
          <a href="tel:+917051010122">+91 7051010122</a><a href="tel:+919055710122">+91 9055710122</a>
        </div>
        <Link className="legal-button" to="/contact">Contact Krotra <i className="bi bi-arrow-right" aria-hidden="true" /></Link>
      </div></div></section>
    </main>
  );
}
