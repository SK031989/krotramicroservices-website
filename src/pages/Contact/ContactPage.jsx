import { useState } from 'react';
import { Link } from 'react-router-dom';
import supportWomanImage from '../../assets/home/support-woman.png';
import facilityImage from '../../assets/about/facility.png';
import '../../styles/contact-page.css';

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
      setStatus({ state: 'error', message: error.message || 'We could not reach the enquiry service. Please try again or email help@krotramicroservices.com.', reference: '' });
    }
  }

  return (
    <main className="contact-design">
      <section className="contact-hero">
        <div className="contact-hero-inner">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><span>Contact Us</span></nav>
          <div className="contact-hero-copy">
            <p className="eyebrow">Contact us</p>
            <h1>We’re Here to <em>Help</em></h1>
            <p>Have a question about our loan options, eligibility or process?<br className="contact-desktop-break" /> Get in touch with our team - we’re happy to assist you.</p>
            <div className="contact-hero-actions">
              <a className="button button-primary" href="#contact-form">Get in Touch <span aria-hidden="true">›</span></a>
              <a className="button button-secondary" href="tel:+919888891465"><span aria-hidden="true">☎</span> Call Now</a>
            </div>
          </div>
          <div className="contact-hero-image-wrap" aria-hidden="true"><span className="contact-hero-swoop" /><img src={supportWomanImage} alt="" /></div>
        </div>
      </section>

      <div className="contact-content">
        <section className="contact-message-section" aria-labelledby="contact-message-title">
          <div className="contact-section-heading">
            <p className="eyebrow">Get in touch</p>
            <h2 id="contact-message-title">Send Us a Message</h2>
            <p>Fill out the form below and our team will get back to you shortly.</p>
          </div>
          <div className="contact-main-grid">
            <form className="contact-form" id="contact-form" onSubmit={handleSubmit}>
              <div className="form-fields">
                <label className="form-field contact-field"><span className="visually-hidden">Your Name <b aria-hidden="true">*</b></span><input name="name" type="text" autoComplete="name" maxLength="120" placeholder="Your Name *" required /></label>
                <label className="form-field contact-field"><span className="visually-hidden">Your Email <b aria-hidden="true">*</b></span><input name="email" type="email" autoComplete="email" maxLength="254" placeholder="Your Email *" required /></label>
                <label className="form-field contact-field"><span className="visually-hidden">Phone Number <b aria-hidden="true">*</b></span><input name="phone" type="tel" autoComplete="tel" maxLength="30" placeholder="Phone Number *" required /></label>
                <label className="form-field contact-field"><span className="visually-hidden">Select enquiry topic</span><select name="topic" defaultValue="general" aria-label="Select enquiry topic"><option value="general">General enquiry</option><option value="loan_information">Loan information</option><option value="website_feedback">Website feedback</option><option value="other">Other</option></select></label>
                <label className="form-field contact-field form-field-full"><span className="visually-hidden">Your Message <b aria-hidden="true">*</b></span><textarea name="message" rows="3" maxLength="2000" placeholder="Your Message *" required /></label>
              </div>
              <p className="form-privacy">Please don’t share passwords, ID documents or bank details.</p>
              <button className="button button-primary form-submit" type="submit" disabled={status.state === 'sending'}>{status.state === 'sending' ? 'Sending...' : 'Send Message'} <span aria-hidden="true">›</span></button>
              {status.message && <p className="form-status" role={status.state === 'error' ? 'alert' : 'status'}>{status.message}{status.reference && <> Reference: <strong>{status.reference}</strong></>}{status.state === 'error' && <> You can also <a href="mailto:help@krotramicroservices.com">email us</a>.</>}</p>}
            </form>

            <aside className="contact-connect-panel">
              <div className="contact-connect-photo"><img src={facilityImage} alt="Krotra Micro Service Foundation office" /></div>
              <div className="contact-connect-copy">
                <p className="eyebrow">Our contact details</p>
                <h3>Let’s Connect</h3>
                <a className="contact-detail" href="tel:+919888891465"><span className="contact-detail-icon" aria-hidden="true">☎</span><span><strong>Call Us</strong><small>9888891465</small></span></a>
                <a className="contact-detail" href="mailto:help@krotramicroservices.com"><span className="contact-detail-icon" aria-hidden="true">✉</span><span><strong>Email Us</strong><small>help@krotramicroservices.com</small></span></a>
                <div className="contact-detail"><span className="contact-detail-icon" aria-hidden="true">◷</span><span><strong>Working Hours</strong><small>Mon - Sat: 9:30 AM - 6:30 PM<br />Sunday: Closed</small></span></div>
              </div>
            </aside>
          </div>
        </section>

        <section className="contact-location-section" aria-label="Our address and location">
          <div className="contact-location-heading"><p className="eyebrow">Our address</p><h2>Find Us Here</h2></div>
          <div className="contact-location-heading contact-map-heading"><p className="eyebrow">Location map</p><h2>Our Office Location</h2></div>
          <div className="contact-address-card"><span className="contact-address-pin" aria-hidden="true">⌖</span><div><strong>Krotra Micro Service Foundation</strong><p>Manimajra, Chandigarh - 160101<br />India</p><a className="button button-secondary" href="https://maps.google.com/?q=Krotra+Micro+Service+Foundation+Manimajra+Chandigarh" target="_blank" rel="noreferrer">Get Directions <span aria-hidden="true">›</span></a></div></div>
          <div className="contact-map-frame"><iframe title="Map showing Manimajra, Chandigarh" src="https://maps.google.com/maps?q=Manimajra%2C%20Chandigarh%20160101&t=&z=14&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
        </section>
      </div>
    </main>
  );
}
