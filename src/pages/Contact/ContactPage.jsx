import { useState } from 'react';
import ContentPage from '../../components/ContentPage.jsx';

export default function ContactPage() {
  const [status, setStatus] = useState({ state: 'idle', message: '', reference: '' });

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const apiBase = (import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV
      ? 'http://localhost:8000/api/v1'
      : 'https://api.krotramicroservices.com/api/v1')).replace(/\/$/, '');
    setStatus({ state: 'sending', message: '', reference: '' });

    try {
      const response = await fetch(`${apiBase}/contact/enquiries`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name').trim(),
          email: formData.get('email').trim(),
          phone: formData.get('phone').trim() || null,
          topic: formData.get('topic'),
          message: formData.get('message').trim(),
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        const firstError = Object.values(result.errors || {}).flat()[0];
        throw new Error(firstError || result.message || 'We could not submit your enquiry. Please try again.');
      }
      form.reset();
      setStatus({ state: 'sent', message: result.message || 'Your enquiry has been received.', reference: result.data?.reference || '' });
    } catch (error) {
      setStatus({ state: 'error', message: error.message || 'We could not reach the enquiry service. Please try again or email suport@krotramicroservices.com.', reference: '' });
    }
  }

  return (
    <ContentPage eyebrow="Get in touch" title="We’re here to help." intro="Have a question about Krotra or the information on this website? Send us a message or reach us by phone.">
      <div className="contact-card-grid">
        <a className="contact-card" href="tel:+919888891465"><span className="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 3.8 9.4 8l-1.7 1.7a14 14 0 0 0 6.6 6.6l1.7-1.7 4.2 2.4-.7 3.1a2 2 0 0 1-2 1.5A17.7 17.7 0 0 1 2.4 6.8a2 2 0 0 1 1.5-2L7 3.8Z" /></svg></span><span className="eyebrow">Call us</span><strong>+91-9888891465</strong><span className="contact-card-foot">Tap to call <span aria-hidden="true">↗</span></span></a>
        <a className="contact-card" href="mailto:suport@krotramicroservices.com"><span className="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg></span><span className="eyebrow">Email us</span><strong>suport@krotramicroservices.com</strong><span className="contact-card-foot">Write an email <span aria-hidden="true">↗</span></span></a>
      </div>

      <div className="contact-form-layout">
        <aside className="contact-form-aside"><span className="aside-mark" aria-hidden="true">✳</span><p className="eyebrow">Before you send</p><h3>A quick heads-up</h3><p>Your enquiry is sent to Krotra for follow-up. This form does not submit a loan application.</p><hr /><p>Please don’t include passwords, identity documents, bank details or other sensitive information.</p></aside>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-heading"><p className="eyebrow">Send an enquiry</p><h2>How can we help?</h2><p>Fill in the details below and we’ll get back to you.</p></div>
          <div className="form-fields">
            <label className="form-field">Name <span aria-hidden="true">*</span><input name="name" type="text" autoComplete="name" maxLength="120" required /></label>
            <label className="form-field">Email address <span aria-hidden="true">*</span><input name="email" type="email" autoComplete="email" maxLength="254" required /></label>
            <label className="form-field">Phone number <small>Optional</small><input name="phone" type="tel" autoComplete="tel" maxLength="30" /></label>
            <label className="form-field">What is your enquiry about? <span aria-hidden="true">*</span><select name="topic" defaultValue="general" required><option value="general">General enquiry</option><option value="loan_information">Loan information</option><option value="website_feedback">Website feedback</option><option value="other">Other</option></select></label>
            <label className="form-field form-field-full">Message <span aria-hidden="true">*</span><textarea name="message" rows="5" maxLength="2000" required /></label>
          </div>
          <p className="form-privacy">By submitting, you agree that Krotra may use these details to respond to your enquiry. Please don’t include passwords, identity documents, bank details or other sensitive information.</p>
          <button className="button button-primary form-submit" type="submit" disabled={status.state === 'sending'}>{status.state === 'sending' ? 'Sending…' : 'Send enquiry'} <span aria-hidden="true">→</span></button>
          {status.message && <p className="form-status" role={status.state === 'error' ? 'alert' : 'status'}>{status.message}{status.reference && <> Reference: <strong>{status.reference}</strong></>}{status.state === 'error' && <> You can also <a href="mailto:suport@krotramicroservices.com">email us</a>.</>}</p>}
        </form>
      </div>
    </ContentPage>
  );
}
