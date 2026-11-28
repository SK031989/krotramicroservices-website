import { useState } from 'react';
import ContentPage from '../../components/ContentPage.jsx';

export default function ContactPage() {
  const [prepared, setPrepared] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const phone = formData.get('phone').trim() || 'Not provided';
    const topic = formData.get('topic');
    const message = formData.get('message').trim();
    const subject = encodeURIComponent(`Website enquiry: ${topic}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nTopic: ${topic}\n\n${message}`);
    setPrepared(true);
    window.location.href = `mailto:help@krotramicroservices.com?subject=${subject}&body=${body}`;
  }

  return (
    <ContentPage eyebrow="Get in touch" title="We’re here to help." intro="Have a question about Krotra or the information on this website? Send us a message or reach us by phone.">
      <div className="contact-card-grid">
        <a className="contact-card" href="tel:+919888891465"><span className="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 3.8 9.4 8l-1.7 1.7a14 14 0 0 0 6.6 6.6l1.7-1.7 4.2 2.4-.7 3.1a2 2 0 0 1-2 1.5A17.7 17.7 0 0 1 2.4 6.8a2 2 0 0 1 1.5-2L7 3.8Z" /></svg></span><span className="eyebrow">Call us</span><strong>9888891465</strong><span className="contact-card-foot">Tap to call <span aria-hidden="true">↗</span></span></a>
        <a className="contact-card" href="mailto:help@krotramicroservices.com"><span className="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg></span><span className="eyebrow">Email us</span><strong>help@krotramicroservices.com</strong><span className="contact-card-foot">Write an email <span aria-hidden="true">↗</span></span></a>
      </div>

      <div className="contact-form-layout">
        <aside className="contact-form-aside"><span className="aside-mark" aria-hidden="true">✳</span><p className="eyebrow">Before you send</p><h3>A quick heads-up</h3><p>This form prepares an email on your device. It doesn’t submit an application or save your details on this website.</p><hr /><p>Online loan applications aren’t open yet. We can answer general questions and share updates as services are confirmed.</p></aside>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-heading"><p className="eyebrow">Send an enquiry</p><h2>How can we help?</h2><p>Fill in the details below. Your email app will open so you can review and send your message.</p></div>
          <div className="form-fields">
            <label className="form-field">Name <span aria-hidden="true">*</span><input name="name" type="text" autoComplete="name" maxLength="120" required /></label>
            <label className="form-field">Email address <span aria-hidden="true">*</span><input name="email" type="email" autoComplete="email" maxLength="254" required /></label>
            <label className="form-field">Phone number <small>Optional</small><input name="phone" type="tel" autoComplete="tel" maxLength="30" /></label>
            <label className="form-field">What is your enquiry about? <span aria-hidden="true">*</span><select name="topic" defaultValue="General enquiry" required><option>General enquiry</option><option>Loan information</option><option>Website feedback</option><option>Other</option></select></label>
            <label className="form-field form-field-full">Message <span aria-hidden="true">*</span><textarea name="message" rows="5" maxLength="2000" required /></label>
          </div>
          <p className="form-privacy">Please don’t include passwords, identity documents, bank details or other sensitive information.</p>
          <button className="button button-primary form-submit" type="submit">Open email to send <span aria-hidden="true">↗</span></button>
          {prepared && <p className="form-status" role="status">Your email app should open with your message ready. Please send it there to complete your enquiry.</p>}
        </form>
      </div>
    </ContentPage>
  );
}
